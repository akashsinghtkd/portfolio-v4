"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo } from "@/lib/data";

type Status = "idle" | "sending" | "sent" | "error";

function FloatingInput({
  label,
  name,
  type = "text",
  textarea = false,
  required = false,
  value,
  onChange,
  delay,
}: {
  label: string;
  name: string;
  type?: string;
  textarea?: boolean;
  required?: boolean;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  delay: number;
}) {
  const Tag = textarea ? "textarea" : "input";
  const id = `contact-${name}`;

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <Tag
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        placeholder=" "
        className={`floating-input ${textarea ? "min-h-[140px] resize-none pt-6" : ""}`}
        rows={textarea ? 5 : undefined}
      />
      <label
        htmlFor={id}
        className={`floating-label ${textarea ? "top-6 -translate-y-0" : ""}`}
      >
        {label}
      </label>
    </motion.div>
  );
}

const SOCIAL_ICON =
  "w-10 h-10 rounded-full border border-[var(--border-subtle)] flex items-center justify-center hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    project: "",
    message: "",
    company: "", // honeypot
  });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    },
    []
  );

  const openMailClient = useCallback(() => {
    const subject = encodeURIComponent(
      `Portfolio enquiry${formData.project ? ` — ${formData.project}` : ""}`
    );
    const body = encodeURIComponent(
      `Hi Akash,\n\nI'm ${formData.name}.\n\n${formData.message}\n\n${formData.email}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  }, [formData]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (status === "sending") return;

      setStatus("sending");
      setError("");

      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        const data = await res.json().catch(() => ({}));

        if (res.ok && data.ok) {
          setStatus("sent");
          setFormData({ name: "", email: "", project: "", message: "", company: "" });
          return;
        }

        // Provider not wired up yet — hand the message to the user's mail app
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
    },
    [formData, status, openMailClient]
  );

  const details = [
    { label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { label: "Phone", value: personalInfo.phone, href: personalInfo.phoneHref },
    { label: "WhatsApp", value: "Message me", href: personalInfo.whatsapp },
    { label: "Location", value: personalInfo.location },
  ];

  return (
    <section id="contact" className="section-padding relative">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 80%, rgba(196,163,90,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: info */}
          <div>
            <motion.p
              className="section-label"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Get In Touch
            </motion.p>

            <motion.h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              Let&apos;s Build <span className="text-gradient-gold">Together</span>
            </motion.h2>

            <motion.p
              className="text-base leading-relaxed mb-10"
              style={{ color: "var(--muted)" }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              {personalInfo.availability}. Hiring, or have a project that needs a
              senior pair of hands? Tell me what you are building.
            </motion.p>

            <div className="space-y-6">
              {details.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
                >
                  <div
                    className="text-xs tracking-[0.2em] uppercase mb-1"
                    style={{ color: "var(--accent)" }}
                  >
                    {item.label}
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-base hover:text-[var(--accent)] transition-colors"
                      data-cursor-expand
                      {...(item.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-base">{item.value}</span>
                  )}
                </motion.div>
              ))}

              <motion.div
                className="flex items-center gap-4 pt-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={SOCIAL_ICON}
                  aria-label="GitHub profile"
                  data-magnetic
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={SOCIAL_ICON}
                  aria-label="LinkedIn profile"
                  data-magnetic
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a
                  href={personalInfo.resume}
                  download
                  className="text-sm tracking-[0.1em] uppercase hover:text-[var(--accent)] transition-colors"
                  style={{ color: "var(--muted)" }}
                  data-cursor-expand
                >
                  Download CV ↓
                </a>
              </motion.div>
            </div>
          </div>

          {/* Right: form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <FloatingInput
                label="Your Name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                delay={0.2}
              />
              <FloatingInput
                label="Email Address"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                delay={0.3}
              />
              <FloatingInput
                label="Role or Project Type"
                name="project"
                value={formData.project}
                onChange={handleChange}
                delay={0.4}
              />
              <FloatingInput
                label="Your Message"
                name="message"
                textarea
                required
                value={formData.message}
                onChange={handleChange}
                delay={0.5}
              />

              {/* Honeypot — hidden from people, irresistible to bots */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-company">Company</label>
                <input
                  id="contact-company"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                <button
                  type="submit"
                  className="magnetic-btn w-full rounded-sm disabled:opacity-60"
                  disabled={status === "sending"}
                  data-magnetic
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={status}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                    >
                      {status === "sending"
                        ? "Sending…"
                        : status === "sent"
                          ? "Message sent ✓"
                          : "Send Message"}
                    </motion.span>
                  </AnimatePresence>
                </button>
              </motion.div>

              <p
                role="status"
                aria-live="polite"
                className="text-sm min-h-[1.25rem]"
                style={{ color: status === "error" ? "#e07a5f" : "var(--muted)" }}
              >
                {status === "sent"
                  ? "Thanks — I'll get back to you within a day."
                  : status === "error"
                    ? error
                    : ""}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
