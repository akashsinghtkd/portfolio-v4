"use client";

import { useState } from "react";
import { personalInfo } from "@/lib/data";

type Status = "idle" | "sending" | "sent" | "error";
const EMPTY = { name: "", email: "", project: "", message: "", company: "" };

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const change = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const openMailClient = () => {
    const subject = encodeURIComponent(
      `Portfolio enquiry${form.project ? ` — ${form.project}` : ""}`
    );
    const body = encodeURIComponent(
      `Hi Akash,\n\nI'm ${form.name}.\n\n${form.message}\n\n${form.email}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus("sent");
        setForm(EMPTY);
        return;
      }
      // Provider not wired up — hand the message to the visitor's mail app
      // instead of losing it.
      if (data.code === "not_configured") {
        openMailClient();
        setStatus("idle");
        return;
      }
      setError(data.error || "Something went wrong. Please email me directly.");
      setStatus("error");
    } catch {
      setError("Network error. Please email me directly.");
      setStatus("error");
    }
  };

  return (
    <form onSubmit={submit} className="form" noValidate>
      <div className="field">
        <label htmlFor="c-name">Your name</label>
        <input id="c-name" name="name" required value={form.name} onChange={change} autoComplete="name" />
      </div>
      <div className="field">
        <label htmlFor="c-email">Email</label>
        <input id="c-email" name="email" type="email" required value={form.email} onChange={change} autoComplete="email" />
      </div>
      <div className="field">
        <label htmlFor="c-project">Role or project type</label>
        <input id="c-project" name="project" value={form.project} onChange={change} />
      </div>
      <div className="field">
        <label htmlFor="c-message">What are you building?</label>
        <textarea id="c-message" name="message" rows={4} required value={form.message} onChange={change} />
      </div>
      {/* Honeypot — hidden from people, irresistible to bots */}
      <div hidden aria-hidden="true">
        <label htmlFor="c-company">Company</label>
        <input id="c-company" name="company" tabIndex={-1} autoComplete="off" value={form.company} onChange={change} />
      </div>
      <button type="submit" className="btn btn-solid" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : status === "sent" ? "Message sent" : "Send message"}
      </button>
      <p role="status" aria-live="polite" className="form-status" data-error={status === "error"}>
        {status === "sent" ? "Thanks — I'll get back to you within a day." : status === "error" ? error : ""}
      </p>
    </form>
  );
}
