"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Smooth scroll, wired into GSAP's ticker so ScrollTrigger stays in sync. */
export function SmoothScroll() {
  useEffect(() => {
    if (reducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.09, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // The hero hands over to the scene as the camera walks through the gate.
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-body, .hero-foot, .hero-gloss", { opacity: 1, y: 0 }, {
        opacity: 0,
        y: -70,
        ease: "none",
        immediateRender: false,
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom 45%", scrub: true },
      });
    });
    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  return null;
}

/**
 * A sentence that lights up word by word as it crosses the viewport.
 * Rendered as plain text on the server; the dimming is applied by JS only.
 */
export function ScrubText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("span"),
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 45%", scrub: true },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i}>{w} </span>
      ))}
    </p>
  );
}

/**
 * A title card: the panels clear, the scene takes the whole screen, and a few
 * lines play across it while the visitor scrolls.
 */
export function Interlude({ lines, note, side }: { lines: string[]; note?: string; side?: boolean }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top 35%", end: "bottom bottom", scrub: 0.5 },
      });
      tl.from(".interlude-line > span", { yPercent: 115, stagger: 0.18, duration: 0.5 })
        .from(".interlude-note", { opacity: 0, y: 20, duration: 0.3 }, ">-0.1")
        .to({}, { duration: 0.5 })
        .to(".interlude-in", { opacity: 0, scale: 1.12, filter: "blur(10px)", duration: 0.5 });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className={side ? "interlude side" : "interlude"} aria-label={lines.join(" ")}>
      <div className="interlude-in">
        <p className="interlude-big">
          {lines.map((l) => (
            <span key={l} className="interlude-line">
              <span>{l}</span>
            </span>
          ))}
        </p>
        {note && <p className="interlude-note">{note}</p>}
      </div>
    </section>
  );
}

/**
 * The featured-work reel: the section pins and vertical scroll drives the
 * slides sideways. Without JS (or with reduced motion) it is a plain
 * horizontally scrollable row.
 */
export function Reel({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const track = el?.querySelector<HTMLElement>(".reel-track");
    if (!el || !track || reducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);
    el.dataset.pinned = "1";
    const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
    const ctx = gsap.context(() => {
      gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          pin: true,
          scrub: 0.6,
          start: "top top",
          end: () => `+=${dist()}`,
          invalidateOnRefresh: true,
        },
      });
    }, el);
    return () => {
      ctx.revert();
      delete el.dataset.pinned;
    };
  }, []);

  return (
    <div ref={ref} className="reel">
      {children}
    </div>
  );
}

/** Scene counter and progress line, like a player's timeline. */
export function Hud({ scenes }: { scenes: { id: string; name: string }[] }) {
  const [i, setI] = useState(0);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      let current = 0;
      scenes.forEach((s, n) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.5) current = n;
      });
      setI(current);
    };
    const onScroll = () => (raf ||= requestAnimationFrame(update));
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [scenes]);

  const n = (v: number) => String(v).padStart(2, "0");
  return (
    <div className="hud" aria-hidden="true">
      <span className="hud-bar" ref={bar} />
      <p>
        <b>Scene {n(i + 1)}</b> / {n(scenes.length)} — {scenes[i].name}
      </p>
    </div>
  );
}
