import { personalInfo } from "@/lib/data";

export const runtime = "nodejs";

/** Simple per-IP throttle. Resets with the process; enough to stop casual spam. */
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 3;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Payload = {
  name?: unknown;
  email?: unknown;
  project?: unknown;
  message?: unknown;
  company?: unknown; // honeypot — real users never see this field
};

function validate(body: Payload) {
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const name = str(body.name);
  const email = str(body.email);
  const project = str(body.project);
  const message = str(body.message);

  if (str(body.company)) return { error: "Rejected." };
  if (name.length < 2 || name.length > 100) return { error: "Please enter your name." };
  if (!EMAIL_RE.test(email) || email.length > 200)
    return { error: "Please enter a valid email address." };
  if (message.length < 10 || message.length > 5000)
    return { error: "Please write at least a couple of sentences." };
  if (project.length > 120) return { error: "Project type is too long." };

  return { data: { name, email, project, message } };
}

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!
  );
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (rateLimited(ip)) {
    return Response.json(
      { ok: false, error: "Too many messages. Please try again in a minute." },
      { status: 429 }
    );
  }

  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const result = validate(body);
  if ("error" in result) {
    return Response.json({ ok: false, error: result.error }, { status: 400 });
  }
  const { name, email, project, message } = result.data;

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";

  // No mail provider configured yet — tell the client so it can fall back to
  // a mailto: link rather than silently pretending the message was delivered.
  if (!apiKey) {
    return Response.json(
      { ok: false, code: "not_configured", error: "Email delivery is not configured." },
      { status: 503 }
    );
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [personalInfo.email],
      reply_to: email,
      subject: `Portfolio enquiry${project ? ` — ${project}` : ""} from ${name}`,
      html:
        `<p><strong>Name:</strong> ${esc(name)}</p>` +
        `<p><strong>Email:</strong> ${esc(email)}</p>` +
        (project ? `<p><strong>Project:</strong> ${esc(project)}</p>` : "") +
        `<p><strong>Message:</strong></p><p>${esc(message).replace(/\n/g, "<br>")}</p>`,
    }),
  });

  if (!res.ok) {
    console.error("Resend rejected the message", res.status, await res.text());
    return Response.json(
      { ok: false, error: "Could not send right now. Please email me directly." },
      { status: 502 }
    );
  }

  return Response.json({ ok: true });
}
