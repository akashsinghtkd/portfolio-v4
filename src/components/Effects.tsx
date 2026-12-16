"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "!<>-_\\/[]{}=+*^?#01";

/** Decode a label: random glyphs resolve left to right into the real text. */
function scramble(el: HTMLElement) {
  const nodes: Text[] = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  const original = nodes.map((n) => n.data);
  const start = performance.now();
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / 900);
    nodes.forEach((n, k) => {
      const s = original[k];
      const done = Math.floor(s.length * t);
      let out = s.slice(0, done);
      for (let i = done; i < s.length; i++)
        out += s[i] === " " ? " " : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      n.data = out;
    });
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function countUp(el: HTMLElement) {
  const match = el.textContent?.match(/^(\d+)(.*)$/);
  if (!match) return;
  const target = Number(match[1]);
  const start = performance.now();
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / 1400);
    el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3))) + match[2];
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/**
 * Interface-level interaction: a cursor ring, cards that tilt and light up
 * under the pointer, labels that decode and numbers that count as they enter.
 * All of it is skipped for reduced-motion visitors.
 */
export default function Effects() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          const el = e.target as HTMLElement;
          if (el.matches(".stats dd")) countUp(el);
          else scramble(el);
        }),
      { threshold: 0.6 }
    );
    document
      .querySelectorAll(".label, .sub, .interlude-note, .stats dd, .stats dt")
      .forEach((el) => io.observe(el));

    const fine = window.matchMedia("(pointer: fine)").matches;
    let lit: HTMLElement | null = null;
    const pos = { x: -100, y: -100, cx: -100, cy: -100 };
    const onMove = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      const target = e.target as HTMLElement;
      ring.current?.classList.toggle("on", !!target.closest?.("a, button, input, textarea, .slide"));

      const card = target.closest?.<HTMLElement>(".slide, .form, .index li, .services li") ?? null;
      if (lit && lit !== card) {
        lit.style.removeProperty("--rx");
        lit.style.removeProperty("--ry");
        lit.style.setProperty("--mx", "-999px");
      }
      lit = card;
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      if (card.classList.contains("slide")) {
        card.style.setProperty("--ry", String((x / r.width - 0.5) * 7));
        card.style.setProperty("--rx", String((0.5 - y / r.height) * 7));
      }
    };
    let raf = 0;
    const follow = () => {
      pos.cx += (pos.x - pos.cx) * 0.2;
      pos.cy += (pos.y - pos.cy) * 0.2;
      if (ring.current) ring.current.style.transform = `translate(${pos.cx}px, ${pos.cy}px)`;
      raf = requestAnimationFrame(follow);
    };
    if (fine) {
      window.addEventListener("pointermove", onMove, { passive: true });
      raf = requestAnimationFrame(follow);
    }
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <div ref={ring} className="cursor" aria-hidden="true" />;
}

/** The last screen: whatever the visitor types appears on the 3D monitor. */
export function Playground() {
  const [value, setValue] = useState("");
  const timer = useRef(0);

  const change = (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value;
    setValue(text);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(
      () => window.dispatchEvent(new CustomEvent("scene:say", { detail: text })),
      280
    );
  };

  return (
    <div className="play">
      <label htmlFor="play-input">Your turn — type a word and it goes up on the screen</label>
      <input
        id="play-input"
        value={value}
        onChange={change}
        maxLength={12}
        placeholder="your name"
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
      />
      <p>Then click anywhere to give it a spin.</p>
    </div>
  );
}
