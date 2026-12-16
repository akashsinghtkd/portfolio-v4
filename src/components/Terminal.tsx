"use client";

import { useEffect, useRef, useState } from "react";
import { experiences, personalInfo, projects, skillGroups } from "@/lib/data";

type Line = { kind: "cmd" | "out" | "head"; text: string };

const HELP = "commands: whoami · experience · skills · work · contact · cv · boom · say <word> · clear";

function run(input: string): Line[] | "clear" {
  const cmd = input.trim().toLowerCase();
  const out = (text: string): Line => ({ kind: "out", text });
  if (cmd.startsWith("say ")) {
    const word = input.trim().slice(4, 16);
    location.hash = "#play";
    window.setTimeout(() => window.dispatchEvent(new CustomEvent("scene:say", { detail: word })), 1200);
    return [out(`putting "${word}" on the big screen…`)];
  }
  switch (cmd) {
    case "":
      return [];
    case "help":
    case "?":
      return [out(HELP)];
    case "whoami":
      return [out(`${personalInfo.name} — ${personalInfo.title}`), out(personalInfo.location)];
    case "experience":
    case "ls":
      return experiences.flatMap((e) => [
        { kind: "head" as const, text: `${e.period}  ${e.title} @ ${e.company}` },
        out(e.summary),
      ]);
    case "skills":
      return skillGroups.map((g) => out(`${g.category.padEnd(16)} ${g.skills.slice(0, 5).join(", ")}`));
    case "work":
    case "projects":
      return projects
        .filter((p) => p.featured)
        .map((p) => out(`${p.title.padEnd(20)} ${p.region.padEnd(14)} ${p.technologies.join(" / ")}`));
    case "contact":
      return [out(personalInfo.email), out(personalInfo.phone), out(personalInfo.linkedin)];
    case "cv":
    case "resume":
      window.open(personalInfo.resume, "_blank", "noopener");
      return [out("opening CV…")];
    case "sudo hire akash":
      location.hash = "#contact";
      return [out("permission granted. scrolling to contact.")];
    case "boom":
    case "explode":
      window.dispatchEvent(new Event("scene:boom"));
      return [out("gave the machine a spin.")];
    case "clear":
      return "clear";
    default:
      return [out(`command not found: ${cmd}`), out(HELP)];
  }
}

/**
 * The experience section, shown on a CRT. The log itself is server-rendered
 * HTML (children); this wrapper adds the boot reveal and a working prompt.
 */
export default function Terminal({ children }: { children: React.ReactNode }) {
  const screen = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const [value, setValue] = useState("");

  // Boot: reveal the log a row at a time the first time it scrolls into view.
  useEffect(() => {
    const el = screen.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rows = Array.from(el.querySelectorAll<HTMLElement>("[data-row]"));
    rows.forEach((r) => (r.style.visibility = "hidden"));
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        let i = 0;
        timer = window.setInterval(() => {
          if (i >= rows.length) return window.clearInterval(timer);
          rows[i++].style.visibility = "";
        }, 90);
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
      rows.forEach((r) => (r.style.visibility = ""));
    };
  }, []);

  useEffect(() => {
    const el = screen.current;
    if (el && lines.length) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = run(value);
    setLines((prev) =>
      result === "clear" ? [] : [...prev, { kind: "cmd", text: value }, ...result]
    );
    setValue("");
  };

  return (
    <div className="crt">
      <div className="crt-screen" ref={screen} data-lenis-prevent>
        {children}
        <div aria-live="polite">
          {lines.map((l, i) => (
            <p key={i} className={`crt-${l.kind}`}>
              {l.kind === "cmd" ? `$ ${l.text}` : l.text}
            </p>
          ))}
        </div>
        <form onSubmit={submit} className="crt-prompt">
          <label htmlFor="crt-input">$</label>
          <input
            id="crt-input"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="type help"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-label="Terminal command. Type help for a list."
          />
        </form>
      </div>
      <div className="crt-bezel" aria-hidden="true">
        <span>AS-14 · PHOSPHOR</span>
        <i />
      </div>
    </div>
  );
}
