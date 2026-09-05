"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <motion.p
          className="section-label"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Skills &amp; Expertise
        </motion.p>

        <motion.h2
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          The <span className="text-gradient-gold">Stack</span>
        </motion.h2>

        <motion.p
          className="text-base md:text-lg max-w-2xl mb-16 md:mb-20 leading-relaxed"
          style={{ color: "var(--muted)" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Everything listed here has shipped to production on a paid client project.
          No percentages — those numbers mean nothing. Ask me about any of them.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, i) => (
            <motion.article
              key={group.category}
              className="glass-card p-6 md:p-7 flex flex-col"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                delay: Math.min(i, 3) * 0.08,
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div className="flex items-baseline gap-3 mb-2">
                <span
                  className="text-[10px] font-mono tracking-[0.2em] px-2 py-1 rounded"
                  style={{
                    color: "var(--accent)",
                    background: "color-mix(in srgb, var(--accent) 10%, transparent)",
                  }}
                >
                  {group.icon}
                </span>
                <h3 className="text-lg font-semibold">{group.category}</h3>
              </div>

              <p
                className="text-sm mb-6 leading-relaxed"
                style={{ color: "var(--muted)" }}
              >
                {group.summary}
              </p>

              <ul className="flex flex-wrap gap-2 mt-auto">
                {group.skills.map((skill) => (
                  <li key={skill} className="skill-tag">
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
