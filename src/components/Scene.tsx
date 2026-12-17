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
 * It never leaves: beside a headline it is full size, and while there is text
 * to read it shrinks into the bottom-right corner. Some sections change it —
 * extra monitors rise out of it, or solid pieces stream out of the screen.
 *
 * It turns to face the cursor and hops when clicked. When the section changes
 * its screen wipes to the next one, and the machine nods, pops or — twice only —
 * turns right round (or on `boom` in the terminal). Decorative: content never depends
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
type Place = "stage" | "dock" | "centre";
/** stage: beside a headline · dock: small, bottom right, while reading · centre: the finale */
const PLACE: Place[] = ["stage", "dock", "stage", "dock", "dock", "stage", "dock", "dock", "centre"];
const TYPING = new Set([0, 4, 7, 8]);
/** Sections where two more monitors rise out of the main one, each with another project. */
const FLEET = new Set([2, 3]);
/** Sections where solid pieces stream out of the screen. */
const EMIT = new Set([1, 5, 6]);
const BITS = 14;
const CONTACT = 7;
/**
 * How the machine itself moves when its screen changes to each section. The
 * screen always wipes; a full turn is kept for two moments only.
 */
type Move = "spin" | "nod" | "pop" | "wipe";
const MOVE: Move[] = ["spin", "wipe", "pop", "wipe", "nod", "spin", "wipe", "nod", "pop"];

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

/** A small static screen for the extra monitors: one shipped project each. */
function miniScreen(p: (typeof featured)[number]) {
  const pad = document.createElement("canvas");
  pad.width = 512;
  pad.height = 320;
  const g = pad.getContext("2d")!;
  g.fillStyle = C.navy;
  g.fillRect(0, 0, 512, 320);
  g.fillStyle = C.panel;
  g.fillRect(0, 0, 512, 34);
  g.fillStyle = C.lime;
  g.beginPath();
  g.arc(22, 17, 6, 0, 7);
  g.fill();
  g.textBaseline = "middle";
  let size = 62;
  g.font = `800 ${size}px ${SANS}`;
  const width = g.measureText(p.title).width;
  if (width > 452) size = Math.floor((size * 452) / width);
  g.font = `800 ${size}px ${SANS}`;
  g.fillStyle = C.text;
  g.fillText(p.title, 30, 120);
  g.fillStyle = C.blue;
  g.font = `600 22px ${SANS}`;
  g.fillText(p.region, 32, 180);
  [C.lime, C.blue, C.blue].forEach((c, n) => {
    g.fillStyle = C.panel;
    rr(g, 30 + n * 154, 220, 142, 70, 12);
    g.fill();
    g.fillStyle = c;
    g.fillRect(46 + n * 154, 238, 40, 6);
  });
  const tex = new THREE.CanvasTexture(pad);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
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

  // two more monitors that rise out of the main one where the story is "many products"
  const extras = [1, 2].map((k, n) => {
    const m = new THREE.Group();
    const tex = miniScreen(featured[k % featured.length]);
    add(new RoundedBoxGeometry(4.4, 2.95, 0.3, 6, 0.16), shell, 0, 0, 0, m);
    add(new RoundedBoxGeometry(4.1, 2.62, 0.06, 4, 0.05), dark, 0, 0.05, 0.14, m);
    add(new THREE.PlaneGeometry(3.96, 2.475), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), 0, 0.05, 0.175, m);
    m.userData.side = n ? 1 : -1;
    m.userData.tex = tex;
    m.visible = false;
    rig.add(m);
    return m;
  });

  // solid pieces that stream out of the screen while something is being explained
  const bitGeo = [new RoundedBoxGeometry(0.34, 0.34, 0.34, 3, 0.07), new THREE.SphereGeometry(0.19, 24, 16), new THREE.TorusGeometry(0.16, 0.07, 14, 28)];
  const bitMat = [blue, lime, shell];
  const bits = Array.from({ length: BITS }, (_, n) => {
    const b = new THREE.Mesh(bitGeo[n % 3], bitMat[(n + Math.floor(n / 3)) % 3]);
    b.visible = false;
    rig.add(b);
    return b;
  });

  return { rig, keys, props, extras, bits, COLS, ROWS };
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

    const { rig, keys, props, extras, bits, COLS, ROWS } = buildRig(screen);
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

    /** On tall screens: where the text under the machine starts, in px from the top of the viewport. */
    let limits: number[] = [];
    /** px between the contact form and the right edge of the window */
    let gutter = 0;
    const placeOf = (idx: number): [number, number, number] => {
      const kind = PLACE[idx];
      const halfW = halfH * aspect;
      const wide = aspect > 1;
      if (kind !== "dock" && !wide) {
        // fit the machine into the free space between the menu and the text, whatever the phone
        const perPx = (2 * halfH) / window.innerHeight;
        const top = 64;
        const bottom = Math.max(top + 70, (limits[idx] || window.innerHeight * 0.45) - 14);
        const up = FLEET.has(idx) ? 3.7 : 2.15; // how far it reaches above and below its origin
        const down = 2.05;
        const s = Math.min(0.62, (2 * halfW) / 7, ((bottom - top) * perPx) / (up + down));
        return [0, halfH - ((top + bottom) / 2) * perPx - ((up - down) / 2) * s, s];
      }
      if (kind === "stage") return [halfW * 0.5, 0.25, 0.7];
      if (kind === "centre") return [0, 1.05, 0.9];
      if (idx === CONTACT && wide && gutter > 0) {
        // beside the contact form: only as big as the margin to its right, so Send stays clear
        const perPx = (2 * halfH) / window.innerHeight;
        const room = gutter * perPx;
        const s = Math.min(0.22, Math.max(0.09, (room - 0.1) / 7.8));
        return [halfW - Math.max(room / 2, 3.9 * s + 0.05), -halfH + 0.25 + 2.3 * s, s];
      }
      // dock: shrunk into the bottom-right corner while there is text to read
      return wide ? [halfW - 0.95, -halfH + 0.8, 0.22] : [halfW - 0.52, -halfH + 0.72, 0.12];
    };

    const pointer = { x: 0, y: 0, cx: 0, cy: 0 };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return; // a scrolling finger is not a cursor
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
    window.addEventListener("click", boom, { passive: true });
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
      const form = document.querySelector("#contact .form");
      gutter = form ? window.innerWidth - form.getBoundingClientRect().right : 0;
      const top = (sel: string) => document.querySelector(sel)?.getBoundingClientRect().top ?? 0;
      limits = ANCHORS.map((sel, n) => {
        if (n === 0) return top(".hero-kicker") + window.scrollY;
        if (PLACE[n] === "stage") return top(`${sel} .interlude-big`) - top(`${sel} .interlude-in`);
        if (PLACE[n] === "centre") return top(".play") + window.scrollY - (document.documentElement.scrollHeight - window.innerHeight);
        return 0;
      });
    };

    let shown = 0; // the screen currently displayed
    let wanted = 0;
    let pressed = -1;
    let fleet = 0;
    let emit = 0;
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
      const leaving = PLACE[i] !== "dock" && PLACE[i + 1] === "dock";
      const arriving = PLACE[i] === "dock" && PLACE[i + 1] !== "dock";
      const mix = smooth(leaving ? 0.08 : arriving ? 0.6 : 0.4, leaving ? 0.42 : arriving ? 0.95 : 0.9, span > 0 ? clamp((y - centers[i]) / span) : 0);

      // changing screens: the machine turns away and comes back with the next one
      // sticky around the halfway point, so a small scroll or a resizing address bar cannot flip it back and forth
      const target = wanted === i + 1 ? (mix < 0.38 ? i : i + 1) : mix > 0.62 ? i + 1 : i;
      if (target !== wanted) {
        wanted = target;
        spin = reduced ? 1 : 0;
      }
      if (spin < 1) spin = Math.min(1, spin + dt / 0.9);
      if (spin >= 0.5) shown = wanted;
      if (hop < 1) hop = Math.min(1, hop + dt / 0.8);
      const move = MOVE[wanted];
      const beat = Math.sin(spin * Math.PI); // 0 → 1 → 0 across a screen change
      const turn = (move === "spin" ? smooth(0, 1, spin) : 0) * Math.PI * 2 + smooth(0, 1, hop) * Math.PI * 2;

      const a = placeOf(i);
      const b = placeOf(i + 1);
      const bob = reduced ? 0 : Math.sin(time * 1.2) * 0.07;
      const s = a[2] + (b[2] - a[2]) * mix;
      rig.position.set(a[0] + (b[0] - a[0]) * mix, a[1] + (b[1] - a[1]) * mix + bob + Math.sin(hop * Math.PI) * 0.7 * s, 0);
      rig.scale.setScalar(s * (1 + Math.sin(hop * Math.PI) * 0.08) * (move === "pop" ? 1 - beat * 0.16 + Math.sin(spin * Math.PI * 2) * -0.05 : 1));

      // it looks at the cursor
      pointer.cx += (pointer.x - pointer.cx) * 0.07;
      pointer.cy += (pointer.y - pointer.cy) * 0.07;
      const lean = clamp(rig.position.x / (halfH * aspect), -1, 1);
      rig.rotation.y = -lean * 0.45 + pointer.cx * 0.9 + turn;
      rig.rotation.x = 0.1 + pointer.cy * 0.5 + (move === "nod" ? beat * 0.5 : 0);

      // what the machine is doing in this section
      const ease = reduced ? 1 : Math.min(1, dt * 3.5);
      fleet += ((FLEET.has(wanted) ? 1 : 0) - fleet) * ease;
      emit += ((EMIT.has(wanted) ? 1 : 0) - emit) * ease;
      extras.forEach((m) => {
        const side = m.userData.side as number;
        const out = smooth(0, 1, fleet);
        m.visible = out > 0.01;
        m.position.set(side * 1.3 * out, 0.6 + 2.3 * out + (reduced ? 0 : Math.sin(time * 1.3 + side) * 0.06), -0.3 + 0.1 * out);
        m.rotation.set(0.12 * out, -side * 0.22 * out, side * 0.05 * out);
        m.scale.setScalar(0.5 * out);
      });
      bits.forEach((b, n) => {
        const p = (time * 0.26 + n / BITS) % 1;
        const a = n * 2.399;
        // they only take shape once clear of the screen, so the screen stays readable
        const size = smooth(0.2, 0.5, p) * smooth(1, 0.8, p) * emit * (0.75 + (n % 4) * 0.15);
        b.visible = size > 0.01;
        b.position.set(Math.cos(a) * 4.3 * p, 0.6 + (Math.sin(a) * 2.5 + 0.6) * p, 0.25 + 1.5 * p);
        b.rotation.set(time * 1.4 + n, time * 1.1 + n * 2, 0);
        b.scale.setScalar(size);
      });

      props.forEach((o, n) => {
        const home = o.userData.home as THREE.Vector3;
        const push = 1 + Math.sin(hop * Math.PI) * 0.45;
        o.position.set(home.x * push, home.y * push + (reduced ? 0 : Math.sin(time * 1.1 + n * 1.7) * 0.16), home.z);
        if (n < 2) o.scale.setScalar(1 - smooth(0, 1, fleet)); // the top two make room for the extra monitors
        if (!reduced) {
          o.rotation.y = time * (0.5 + n * 0.12);
          o.rotation.x = Math.sin(time * 0.6 + n) * 0.35;
        }
      });

      if (frames % 3 === 0 || spin < 1) {
        drawScreen(g, shown, time, word);
        if (spin < 1) {
          // every screen change wipes across the display: lime in from the left, out to the right
          g.fillStyle = C.lime;
          if (spin < 0.5) g.fillRect(0, 0, W * smooth(0, 0.5, spin), H);
          else g.fillRect(W * smooth(0.5, 1, spin), 0, W, H);
        }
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
      window.removeEventListener("click", boom);
      window.removeEventListener("scene:boom", boom);
      window.removeEventListener("scene:say", onSay);
      document.removeEventListener("visibilitychange", onVis);
      scene.traverse((o) => (o as THREE.Mesh).geometry?.dispose());
      screen.dispose();
      extras.forEach((m) => (m.userData.tex as THREE.Texture).dispose());
      renderer.dispose();
    };
  }, []);

  return <canvas ref={ref} className="sky-canvas" aria-hidden="true" />;
}
