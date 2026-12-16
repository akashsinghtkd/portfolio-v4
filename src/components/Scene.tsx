"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { personalInfo, projects, skillGroups } from "@/lib/data";

/**
 * A solid 3D workstation that follows the visitor down the page. Its screen
 * is a live canvas that plays whatever the current section is about: code in
 * the hero, client countries, a browser cycling through shipped projects, a
 * deploy log, the stack, a message being composed — and at the end, whatever
 * word the visitor types.
 *
 * It turns to face the cursor, spins round to change screens, and hops when
 * clicked (or on `boom` in the terminal). Decorative: content never depends
 * on it.
 */

const C = {
  navy: "#0b1226",
  panel: "#131d3d",
  blue: "#5b8cff",
  lime: "#c6f432",
  text: "#eef2ff",
  dim: "#8291bd",
};
const MONO = 'ui-monospace, Menlo, Consolas, monospace';
const SANS = 'system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif';
const W = 1024;
const H = 640;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/** Page elements each screen belongs to, in scroll order. */
const ANCHORS = ["#top", "#about", ".interlude", ".pin-spacer, .reel", "#experience", "#experience ~ .interlude", "#skills", "#contact", ".outro"];
type Place = "stage" | "off" | "centre";
/** stage: beside a headline · off: out of the way while reading · centre: the finale */
const PLACE: Place[] = ["stage", "off", "stage", "off", "off", "stage", "off", "off", "centre"];
const TYPING = new Set([0, 4, 7, 8]);

const featured = projects.filter((p) => p.featured);
const skills = skillGroups.flatMap((g) => g.skills.slice(0, 2)).slice(0, 12);
const CODE = [
  "const akash = {",
  '  role: "Senior Full Stack Developer",',
  '  stack: ["Laravel", "Node.js", "React"],',
  "  shipped: 50,",
  "  countries: 7,",
  "  available: true,",
  "};",
  "",
  "export default build(akash);",
];
const LOG = [
  ["$ git push origin main", C.text],
  ["✓ 248 tests passed", C.lime],
  ["✓ build finished in 2m 14s", C.lime],
  ["✓ migrated 1,000,000 rows", C.lime],
  ["✓ deployed to production in 9m 42s", C.lime],
  ["$ uptime — all systems normal", C.text],
];
const COUNTRIES = ["Singapore", "Malaysia", "Australia", "Germany", "Italy", "North America", "India"];
const PINS = [[0.55, 0.1], [0.42, 0.02], [0.62, -0.5], [-0.25, 0.48], [-0.12, 0.3], [-0.72, 0.36], [0.2, 0.18]];

function rr(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
}

function chrome(g: CanvasRenderingContext2D, title: string) {
  g.fillStyle = C.navy;
  g.fillRect(0, 0, W, H);
  g.fillStyle = C.panel;
  g.fillRect(0, 0, W, 58);
  ["#ff6b6b", "#ffd166", C.lime].forEach((c, i) => {
    g.fillStyle = c;
    g.beginPath();
    g.arc(34 + i * 30, 29, 9, 0, 7);
    g.fill();
  });
  g.fillStyle = C.dim;
  g.font = `500 22px ${MONO}`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(title, W / 2, 30);
  g.textAlign = "left";
}

function drawScreen(g: CanvasRenderingContext2D, scene: number, t: number, word: string) {
  switch (scene) {
    case 0: {
      chrome(g, "akash.ts");
      const total = CODE.join("").length;
      let budget = Math.floor(t * 26) % (total + 90);
      g.font = `500 30px ${MONO}`;
      CODE.forEach((line, n) => {
        const y = 112 + n * 52;
        g.fillStyle = "#3d4b7a";
        g.fillText(String(n + 1).padStart(2, " "), 28, y);
        const shown = line.slice(0, Math.max(0, budget));
        budget -= line.length;
        const colon = shown.indexOf(":");
        if (line.startsWith("  ") && colon > 0) {
          g.fillStyle = C.blue;
          g.fillText(shown.slice(0, colon + 1), 96, y);
          g.fillStyle = C.lime;
          g.fillText(shown.slice(colon + 1), 96 + g.measureText(shown.slice(0, colon + 1)).width, y);
        } else {
          g.fillStyle = C.text;
          g.fillText(shown, 96, y);
        }
      });
      break;
    }
    case 1: {
      chrome(g, "about");
      personalInfo.stats.forEach((s, n) => {
        const x = 40 + (n % 2) * 482;
        const y = 92 + Math.floor(n / 2) * 264;
        g.fillStyle = C.panel;
        rr(g, x, y, 462, 244, 22);
        g.fill();
        g.fillStyle = n === 0 ? C.lime : C.text;
        g.font = `800 120px ${SANS}`;
        g.fillText(s.value, x + 34, y + 110);
        g.fillStyle = C.dim;
        g.font = `500 28px ${SANS}`;
        g.fillText(s.label, x + 36, y + 200);
      });
      break;
    }
    case 2: {
      chrome(g, "clients.map");
      const cx = 320, cy = 350, r = 220;
      g.strokeStyle = C.blue;
      g.lineWidth = 3;
      g.beginPath();
      g.arc(cx, cy, r, 0, 7);
      g.stroke();
      g.globalAlpha = 0.45;
      for (let k = 1; k < 4; k++) {
        g.beginPath();
        g.ellipse(cx, cy, r * Math.abs(Math.cos(k * 0.75 + t * 0.25)), r, 0, 0, 7);
        g.stroke();
        g.beginPath();
        g.ellipse(cx, cy, r, r * (k / 4), 0, 0, 7);
        g.stroke();
      }
      g.globalAlpha = 1;
      PINS.forEach(([px, py], n) => {
        const pulse = (Math.sin(t * 3 + n) + 1) / 2;
        g.fillStyle = C.lime;
        g.globalAlpha = 0.25;
        g.beginPath();
        g.arc(cx + px * r, cy - py * r, 12 + pulse * 14, 0, 7);
        g.fill();
        g.globalAlpha = 1;
        g.beginPath();
        g.arc(cx + px * r, cy - py * r, 9, 0, 7);
        g.fill();
      });
      g.font = `600 30px ${SANS}`;
      COUNTRIES.forEach((c, n) => {
        g.fillStyle = C.lime;
        g.fillRect(620, 122 + n * 68, 12, 12);
        g.fillStyle = C.text;
        g.fillText(c, 650, 128 + n * 68);
      });
      break;
    }
    case 3: {
      const p = featured[Math.floor(t / 2.6) % featured.length];
      chrome(g, "production");
      g.fillStyle = C.panel;
      rr(g, 40, 84, W - 80, 56, 28);
      g.fill();
      g.fillStyle = C.lime;
      g.beginPath();
      g.arc(72, 112, 8, 0, 7);
      g.fill();
      g.fillStyle = C.text;
      g.font = `500 26px ${MONO}`;
      g.fillText(p.url ? new URL(p.url).hostname : p.title, 96, 113);
      g.fillStyle = C.text;
      g.font = `800 92px ${SANS}`;
      g.fillText(p.title, 44, 250);
      g.fillStyle = C.blue;
      g.font = `600 32px ${SANS}`;
      g.fillText(`${p.subtitle} · ${p.region}`, 46, 330);
      p.technologies.slice(0, 3).forEach((tech, n) => {
        g.fillStyle = C.panel;
        rr(g, 44 + n * 316, 400, 296, 180, 20);
        g.fill();
        g.fillStyle = n === 0 ? C.lime : C.blue;
        g.fillRect(70 + n * 316, 428, 56, 8);
        g.fillStyle = C.text;
        g.font = `700 32px ${SANS}`;
        g.fillText(tech, 70 + n * 316, 500);
      });
      break;
    }
    case 4: {
      chrome(g, "deploy — zsh");
      const step = Math.floor(t * 1.6) % (LOG.length + 3);
      g.font = `500 32px ${MONO}`;
      LOG.slice(0, step + 1).forEach(([line, color], n) => {
        g.fillStyle = color;
        g.fillText(line, 40, 118 + n * 62);
      });
      if (Math.floor(t * 2) % 2) {
        g.fillStyle = C.lime;
        g.fillRect(40, 96 + Math.min(step + 1, LOG.length) * 62, 18, 40);
      }
      break;
    }
    case 5: {
      chrome(g, "performance");
      g.fillStyle = C.lime;
      g.font = `800 230px ${SANS}`;
      g.fillText("45%", 40, 250);
      g.fillStyle = C.text;
      g.font = `600 40px ${SANS}`;
      g.fillText("faster page loads", 48, 396);
      for (let n = 0; n < 9; n++) {
        const grow = clamp((t * 1.4) % 4 - n * 0.12);
        const h = (60 + n * 36) * grow;
        g.fillStyle = n === 8 ? C.lime : C.blue;
        rr(g, 560 + n * 48, 590 - h, 34, h, 8);
        g.fill();
      }
      g.fillStyle = C.dim;
      g.font = `500 28px ${MONO}`;
      g.fillText("deploys < 10 min · 1M+ rows migrated", 48, 560);
      break;
    }
    case 6: {
      chrome(g, "stack");
      g.font = `600 28px ${SANS}`;
      skills.forEach((s, n) => {
        const x = 40 + (n % 3) * 320;
        const y = 96 + Math.floor(n / 3) * 132;
        const on = Math.floor(t * 2) % skills.length === n;
        g.fillStyle = on ? C.lime : C.panel;
        rr(g, x, y, 300, 108, 18);
        g.fill();
        g.fillStyle = on ? C.navy : C.text;
        g.fillText(s.length > 17 ? s.slice(0, 16) + "…" : s, x + 24, y + 56);
      });
      break;
    }
    case 7: {
      chrome(g, "new message");
      g.font = `500 30px ${MONO}`;
      g.fillStyle = C.dim;
      g.fillText("to:", 40, 112);
      g.fillText("subject:", 40, 172);
      g.fillStyle = C.text;
      g.fillText("akash", 110, 112);
      g.fillText("let's build something", 196, 172);
      g.fillStyle = C.panel;
      g.fillRect(40, 208, W - 80, 2);
      const body = "Hi Akash — we have a project that needs a senior pair of hands.";
      const shown = body.slice(0, Math.floor(t * 14) % (body.length + 40));
      g.fillStyle = C.text;
      g.font = `500 32px ${SANS}`;
      const words = shown.split(" ");
      let line = "";
      let y = 270;
      words.forEach((w) => {
        if (g.measureText(line + w).width > W - 100) {
          g.fillText(line, 40, y);
          line = "";
          y += 50;
        }
        line += w + " ";
      });
      g.fillText(line, 40, y);
      g.fillStyle = C.lime;
      rr(g, 40, 510, 220, 80, 16);
      g.fill();
      g.fillStyle = C.navy;
      g.font = `800 34px ${SANS}`;
      g.fillText("Send →", 76, 552);
      break;
    }
    default: {
      g.fillStyle = C.navy;
      g.fillRect(0, 0, W, H);
      g.textAlign = "center";
      g.textBaseline = "middle";
      let size = 260;
      g.font = `800 ${size}px ${SANS}`;
      const width = g.measureText(word).width;
      if (width > W - 120) size = Math.floor((size * (W - 120)) / width);
      g.font = `800 ${size}px ${SANS}`;
      g.fillStyle = C.lime;
      g.fillText(word, W / 2, H / 2);
      if (Math.floor(t * 2) % 2) {
        const tw = g.measureText(word).width;
        g.fillRect(W / 2 + tw / 2 + 14, H / 2 - size * 0.4, size * 0.08, size * 0.8);
      }
      g.textAlign = "left";
    }
  }
}

function buildRig(screen: THREE.Texture) {
  const rig = new THREE.Group();
  const mat = (color: string, roughness = 0.5) => new THREE.MeshStandardMaterial({ color, roughness });
  const shell = mat("#eef2ff");
  const dark = mat("#1a2550", 0.7);
  const blue = mat(C.blue, 0.4);
  const lime = mat(C.lime, 0.45);
  const add = (geo: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0, parent: THREE.Object3D = rig) => {
    const mesh = new THREE.Mesh(geo, m);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };

  // monitor
  add(new RoundedBoxGeometry(4.4, 2.95, 0.3, 6, 0.16), shell, 0, 0.55, 0);
  add(new RoundedBoxGeometry(4.1, 2.62, 0.06, 4, 0.05), dark, 0, 0.6, 0.14);
  add(
    new THREE.PlaneGeometry(3.96, 2.475),
    new THREE.MeshBasicMaterial({ map: screen, toneMapped: false }),
    0, 0.6, 0.175
  );
  add(new THREE.CircleGeometry(0.34, 40), lime, 0, 0.6, -0.153).rotation.y = Math.PI;
  // stand
  add(new RoundedBoxGeometry(0.42, 1.0, 0.22, 4, 0.08), shell, 0, -1.2, -0.12);
  add(new RoundedBoxGeometry(1.9, 0.14, 1.15, 4, 0.07), shell, 0, -1.72, 0);
  // keyboard, with real keys
  const kb = new THREE.Group();
  kb.position.set(-0.25, -1.71, 1.75);
  kb.rotation.x = 0.07;
  rig.add(kb);
  add(new RoundedBoxGeometry(3.1, 0.16, 1.15, 4, 0.07), blue, 0, 0, 0, kb);
  const COLS = 14;
  const ROWS = 5;
  const keys = new THREE.InstancedMesh(new RoundedBoxGeometry(0.17, 0.08, 0.17, 2, 0.03), shell, COLS * ROWS);
  kb.add(keys);
  // mouse
  add(new RoundedBoxGeometry(0.42, 0.2, 0.66, 5, 0.1), shell, 1.95, -1.69, 1.8);

  // things that float around it: a database, a stack of layers, a package, a ring
  const props: THREE.Object3D[] = [];
  const db = new THREE.Group();
  for (let k = 0; k < 3; k++) add(new THREE.CylinderGeometry(0.48, 0.48, 0.26, 40), k === 1 ? shell : lime, 0, (k - 1) * 0.33, 0, db);
  db.position.set(-2.75, 1.6, -0.3);
  const layers = new THREE.Group();
  for (let k = 0; k < 3; k++) add(new RoundedBoxGeometry(1.05, 0.14, 1.05, 3, 0.06), k === 2 ? shell : blue, 0, (k - 1) * 0.3, 0, layers);
  layers.position.set(2.7, 1.85, -0.2);
  const pkg = new THREE.Mesh(new RoundedBoxGeometry(0.72, 0.72, 0.72, 4, 0.12), blue);
  pkg.position.set(-2.8, -0.55, 0.9);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.15, 20, 48), lime);
  ring.position.set(2.75, -0.3, 0.8);
  [db, layers, pkg, ring].forEach((o) => {
    o.userData.home = o.position.clone();
    rig.add(o);
    props.push(o);
  });

  return { rig, keys, props, COLS, ROWS };
}

export default function Scene() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return; // no WebGL: the page is complete without it
    }
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 9;
    scene.add(new THREE.HemisphereLight(0xffffff, 0x1c2b66, 1.5));
    const key = new THREE.DirectionalLight(0xffffff, 2.4);
    key.position.set(3, 5, 6);
    scene.add(key);
    const rim = new THREE.PointLight(0x5b8cff, 60);
    rim.position.set(-5, 2, 3);
    scene.add(rim);

    const pad = document.createElement("canvas");
    pad.width = W;
    pad.height = H;
    const g = pad.getContext("2d")!;
    g.textBaseline = "middle";
    const screen = new THREE.CanvasTexture(pad);
    screen.colorSpace = THREE.SRGBColorSpace;
    screen.anisotropy = 4;

    const { rig, keys, props, COLS, ROWS } = buildRig(screen);
    scene.add(rig);
    const dummy = new THREE.Object3D();
    const setKey = (n: number, down: boolean) => {
      dummy.position.set(((n % COLS) - (COLS - 1) / 2) * 0.205, down ? 0.07 : 0.11, (Math.floor(n / COLS) - (ROWS - 1) / 2) * 0.205);
      dummy.updateMatrix();
      keys.setMatrixAt(n, dummy.matrix);
    };
    for (let n = 0; n < COLS * ROWS; n++) setKey(n, false);

    let aspect = 1;
    let halfH = 1;
    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h, false);
      aspect = w / h;
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      halfH = Math.tan((45 * Math.PI) / 360) * camera.position.z;
    };
    resize();
    window.addEventListener("resize", resize);

    const placeOf = (kind: Place): [number, number, number] => {
      const halfW = halfH * aspect;
      const wide = aspect > 1;
      if (kind === "stage") return wide ? [halfW * 0.5, 0.25, 0.7] : [0, 1.85, 0.5];
      if (kind === "centre") return wide ? [0, 1.05, 0.9] : [0, 1.5, 0.52];
      // off: parked just outside the right edge while there is text to read
      return [halfW + 3.4, 0.25, 0.5];
    };

    const pointer = { x: 0, y: 0, cx: 0, cy: 0 };
    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX / window.innerWidth - 0.5;
      pointer.y = e.clientY / window.innerHeight - 0.5;
    };
    let hop = 1;
    let spin = 1;
    const boom = () => {
      hop = 0;
      kick();
    };
    let word = "hello.";
    const onSay = (e: Event) => {
      word = String((e as CustomEvent).detail ?? "").trim().slice(0, 12) || "hello.";
      kick();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", boom, { passive: true });
    window.addEventListener("scene:boom", boom);
    window.addEventListener("scene:say", onSay);

    let centers: number[] = [];
    const measure = () => {
      centers = ANCHORS.map((sel) => {
        const el = document.querySelector(sel);
        if (!el) return 0;
        const r = el.getBoundingClientRect();
        return r.top + window.scrollY + r.height / 2;
      });
      centers[0] = window.innerHeight / 2;
    };

    let shown = 0; // the screen currently displayed
    let wanted = 0;
    let pressed = -1;
    let last = performance.now();
    let frames = 0;
    let raf = 0;

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const time = reduced ? 3 : now / 1000;
      if (frames++ % 45 === 0) measure();

      const y = window.scrollY + window.innerHeight / 2;
      let i = 0;
      while (i < centers.length - 2 && y > centers[i + 1]) i++;
      const span = centers[i + 1] - centers[i];
      // leave early when text is coming, arrive late when it has gone
      const leaving = PLACE[i] !== "off" && PLACE[i + 1] === "off";
      const arriving = PLACE[i] === "off" && PLACE[i + 1] !== "off";
      const mix = smooth(leaving ? 0.08 : arriving ? 0.6 : 0.4, leaving ? 0.42 : arriving ? 0.95 : 0.9, span > 0 ? clamp((y - centers[i]) / span) : 0);

      // changing screens: the machine turns away and comes back with the next one
      const target = mix > 0.5 ? i + 1 : i;
      if (target !== wanted) {
        wanted = target;
        spin = reduced ? 1 : 0;
      }
      if (spin < 1) spin = Math.min(1, spin + dt / 0.9);
      if (spin >= 0.5) shown = wanted;
      if (hop < 1) hop = Math.min(1, hop + dt / 0.8);
      const turn = smooth(0, 1, spin) * Math.PI * 2 + smooth(0, 1, hop) * Math.PI * 2;

      const a = placeOf(PLACE[i]);
      const b = placeOf(PLACE[i + 1]);
      const bob = reduced ? 0 : Math.sin(time * 1.2) * 0.07;
      const s = a[2] + (b[2] - a[2]) * mix;
      rig.position.set(a[0] + (b[0] - a[0]) * mix, a[1] + (b[1] - a[1]) * mix + bob + Math.sin(hop * Math.PI) * 0.7 * s, 0);
      rig.scale.setScalar(s * (1 + Math.sin(hop * Math.PI) * 0.08));

      // it looks at the cursor
      pointer.cx += (pointer.x - pointer.cx) * 0.07;
      pointer.cy += (pointer.y - pointer.cy) * 0.07;
      const lean = clamp(rig.position.x / (halfH * aspect), -1, 1);
      rig.rotation.y = -lean * 0.45 + pointer.cx * 0.9 + turn;
      rig.rotation.x = 0.1 + pointer.cy * 0.5;

      props.forEach((o, n) => {
        const home = o.userData.home as THREE.Vector3;
        const push = 1 + Math.sin(hop * Math.PI) * 0.45;
        o.position.set(home.x * push, home.y * push + (reduced ? 0 : Math.sin(time * 1.1 + n * 1.7) * 0.16), home.z);
        if (!reduced) {
          o.rotation.y = time * (0.5 + n * 0.12);
          o.rotation.x = Math.sin(time * 0.6 + n) * 0.35;
        }
      });

      if (frames % 3 === 0) {
        drawScreen(g, shown, time, word);
        screen.needsUpdate = true;
        if (!reduced && TYPING.has(shown) && frames % 6 === 0) {
          if (pressed >= 0) setKey(pressed, false);
          pressed = Math.floor(Math.random() * COLS * ROWS);
          setKey(pressed, true);
          keys.instanceMatrix.needsUpdate = true;
        }
      }

      renderer.render(scene, camera);
      canvas.dataset.ready = "1";
      if (!reduced || hop < 1) raf = requestAnimationFrame(frame);
    };

    function kick() {
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
    const onVis = () => (document.hidden ? cancelAnimationFrame(raf) : kick());
    document.addEventListener("visibilitychange", onVis);
    if (reduced) {
      window.addEventListener("scroll", kick, { passive: true });
      window.addEventListener("resize", kick);
    }
    kick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("resize", kick);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", boom);
      window.removeEventListener("scene:boom", boom);
      window.removeEventListener("scene:say", onSay);
      document.removeEventListener("visibilitychange", onVis);
      scene.traverse((o) => (o as THREE.Mesh).geometry?.dispose());
      screen.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={ref} className="sky-canvas" aria-hidden="true" />;
}
