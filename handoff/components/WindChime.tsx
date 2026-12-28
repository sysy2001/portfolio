"use client";

import { useCallback, useEffect, useRef } from "react";

/**
 * Glass wind chime with a fluttering paper strip.
 *
 * Layers, back to front: bell shadow (image) / canvas (thread, clapper, paper and
 * its shadow) / glass bell (image with real transparency).
 * All numbers are in a 400 x 640 design space. The canvas is 600 x 680 in the same
 * units, offset by -100 so the paper can swing outside the box.
 */

type Strip = { word: string; dye: string; end: string };

const STRIPS: Strip[] = [
  { word: "(websites)", dye: "#8CC8E2", end: "#8CC8E2" },
  { word: "(games)", dye: "#9AD3A8", end: "#9AD3A8" },
  { word: "(odd clocks)", dye: "#FFA6CC", end: "#FFE88F" },
];

const INK = "#2A1712";
const THREAD = "#8D6A58";
const PAPER_W = 96;
const PAPER_H = 268;
const PAPER_TOP = 338;
const SLICES = 134;
const CX = 300; // thread x in canvas units
const TEX = 3; // texture pixels per unit
const NOTES = [1568, 1760, 2093];

type Props = {
  /** Folder that holds bell.webp and bell-shadow.webp */
  assetBase?: string;
  className?: string;
};

export function WindChime({ assetBase = "/chime", className }: Props) {
  const swingRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<AudioContext | null>(null);
  const ringRef = useRef<() => void>(() => {});

  useEffect(() => {
    const swing = swingRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!swing || !canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sheets: (HTMLCanvasElement | undefined)[] = [];
    let raf = 0;
    let onScreen = true;
    let ang = 0, vel = 0; // bell
    let ang2 = 0, vel2 = 0; // paper, relative to the bell
    let gust = 0, flip = 1, target = 0, shown = 0;
    let lastX: number | null = null;

    const paint = (t: number) => {
      const font = getComputedStyle(canvas).fontFamily;
      const sheet = (sheets[shown] ??= drawSheet(STRIPS[shown], shown, font));
      drawPaper(ctx, sheet, t, gust, flip);
    };

    const rest = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      shown = target;
      flip = 1;
      gust = 0;
      swing.style.transform = "none";
      canvas.style.transform = "none";
      paint(1.4);
    };

    const tick = (now: number) => {
      raf = 0;
      if (reduced.matches) return rest();
      if (!onScreen) return;
      const s = now / 1000;
      const wind =
        Math.sin(s * 1.1) * 0.0018 +
        Math.max(0, Math.sin(s * 0.37)) * Math.sin(s * 2.3) * 0.004;

      vel = (vel - ang * 0.0035 + wind) * 0.975;
      ang = clamp(ang + vel, -16, 16);
      vel2 = (vel2 - ang2 * 0.006 - vel * 0.09 + wind * 3) * 0.97;
      ang2 = clamp(ang2 + vel2, -9, 9);
      gust *= 0.988;
      flip = Math.min(1, flip + 0.028);
      if (flip >= 0.5) shown = target; // swap the strip while it is edge-on

      swing.style.transform = `rotate(${ang.toFixed(2)}deg)`;
      canvas.style.transform = `rotate(${ang2.toFixed(2)}deg)`;
      paint(s);
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (reduced.matches) rest();
      else if (!raf && onScreen) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (lastX !== null) {
        const r = swing.getBoundingClientRect();
        const near =
          e.clientX > r.left - 30 && e.clientX < r.right + 30 &&
          e.clientY > r.top && e.clientY < r.bottom;
        if (near) {
          const dx = clamp(e.clientX - lastX, -40, 40);
          vel -= dx * 0.012;
          gust = Math.min(1, gust + Math.abs(dx) * 0.012);
        }
      }
      lastX = e.clientX;
    };

    ringRef.current = () => {
      target = (target + 1) % STRIPS.length;
      audioRef.current = playChime(audioRef.current, NOTES[target]);
      if (reduced.matches) return rest();
      vel += 0.35;
      vel2 -= 0.7;
      flip = 0;
      gust = 1;
    };

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      start();
    });
    io.observe(swing);
    window.addEventListener("pointermove", onMove, { passive: true });
    reduced.addEventListener("change", start);

    // Canvas text needs the web font, so redraw the strips once it is ready.
    let alive = true;
    document.fonts.ready.then(() => {
      if (!alive) return;
      sheets.length = 0;
      if (reduced.matches) rest();
    });
    start();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      reduced.removeEventListener("change", start);
      void audioRef.current?.close();
      audioRef.current = null;
    };
  }, []);

  const ring = useCallback(() => ringRef.current(), []);
  const layer = { position: "absolute", inset: 0, width: "100%", height: "100%" } as const;

  return (
    <button
      type="button"
      onClick={ring}
      aria-label="Ring the wind chime"
      className={className}
      style={{ display: "block", width: "100%", maxWidth: 400, padding: 0, border: 0, background: "none", color: "inherit", font: "inherit", cursor: "pointer" }}
    >
      <span ref={swingRef} style={{ display: "block", position: "relative", aspectRatio: "400 / 640", transformOrigin: "50% 0", willChange: "transform" }}>
        <img src={`${assetBase}/bell-shadow.webp`} alt="" draggable={false} style={layer} />
        <canvas
          ref={canvasRef}
          width={1200}
          height={1360}
          style={{ position: "absolute", left: "-25%", top: 0, width: "150%", height: "106.25%", transformOrigin: "50% 11%", willChange: "transform" }}
        />
        <img src={`${assetBase}/bell.webp`} alt="" draggable={false} fetchPriority="high" style={layer} />
      </span>
      <span style={{ display: "block", textAlign: "center", paddingBottom: 24 }}>(ring me)</span>
    </button>
  );
}

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

/** One strip of dyed paper, drawn flat. drawPaper() bends it. */
function drawSheet({ word, dye, end }: Strip, seed: number, font: string) {
  const c = document.createElement("canvas");
  c.width = PAPER_W * TEX;
  c.height = PAPER_H * TEX;
  const g = c.getContext("2d")!;
  g.scale(TEX, TEX);

  g.fillStyle = "#FFFDF7";
  g.fillRect(0, 0, PAPER_W, PAPER_H);
  const wash = g.createLinearGradient(0, 0, 0, PAPER_H);
  wash.addColorStop(0, `${dye}4D`);
  wash.addColorStop(0.5, `${dye}70`);
  wash.addColorStop(1, `${end}A6`);
  g.fillStyle = wash;
  g.fillRect(0, 0, PAPER_W, PAPER_H);

  // paper fibres
  let r = 7 + seed * 31;
  const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  g.lineWidth = 0.5;
  for (let i = 0; i < 150; i++) {
    const x = rnd() * PAPER_W, y = rnd() * PAPER_H, a = rnd() * 6.3, l = 5 + rnd() * 15;
    g.strokeStyle = i % 3 ? "rgba(255,255,255,.6)" : "rgba(120,95,75,.16)";
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + rnd() * 5, y + Math.sin(a) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l);
    g.stroke();
  }

  g.fillStyle = INK;
  g.beginPath();
  g.arc(PAPER_W / 2, 12, 3.4, 0, 7);
  g.fill();
  g.textBaseline = "middle";
  g.textAlign = "center";
  g.translate(PAPER_W / 2, PAPER_H / 2 + 8);
  g.rotate(Math.PI / 2);
  g.font = `500 40px ${font}`;
  g.fillText(word, 0, 8);
  g.font = `400 16px ${font}`;
  g.fillText("sangyu chen makes", 0, -28);
  return c;
}

/** Draws the thread, the clapper and the paper as thin slices that lean, twist and shade. */
function drawPaper(g: CanvasRenderingContext2D, sheet: HTMLCanvasElement, t: number, gust: number, flip: number) {
  const h = PAPER_H / SLICES;
  const w = 0.42 + 0.3 * Math.sin(t * 0.41) * Math.sin(t * 0.23) + gust * 1.15;
  const turn = flip < 0.5 ? flip * Math.PI : (flip - 1) * Math.PI;
  const rows: { x: number; y: number; lean: number; squash: number; roll: number; bend: number }[] = [];
  let x = CX, y = PAPER_TOP;

  for (let i = 0; i <= SLICES; i++) {
    const u = i / SLICES;
    const e = u * (0.35 + 0.65 * u);
    const lean = w * e * (0.3 * Math.sin(t * 1.5 - u * 2.6) + 0.13 * Math.sin(t * 2.9 - u * 5.2));
    const roll =
      turn + 0.16 * Math.sin(t * 0.7) +
      w * (0.25 + 0.75 * u) * (0.62 * Math.sin(t * 1.15 - u * 2.1) + 0.24 * Math.sin(t * 2.3 - u * 4.4));
    const bend = w * e * 0.75 * Math.sin(t * 1.9 - u * 4.1 + 1);
    rows.push({ x, y, lean, squash: Math.max(0.05, Math.cos(roll)), roll, bend });
    x += Math.sin(lean) * h;
    y += Math.cos(lean) * h * Math.cos(bend);
  }

  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, g.canvas.width, g.canvas.height);
  g.setTransform(2, 0, 0, 2, 0, 0);

  const line = (x1: number, y1: number, x2: number, y2: number) => {
    g.strokeStyle = THREAD;
    g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(x1, y1);
    g.lineTo(x2, y2);
    g.stroke();
  };
  const ball = (cy: number, r: number, mid: string, edge: string) => {
    const q = g.createRadialGradient(CX - r * 0.35, cy - r * 0.4, r * 0.1, CX, cy, r);
    q.addColorStop(0, "#FFFFFF");
    q.addColorStop(0.35, mid);
    q.addColorStop(1, edge);
    g.fillStyle = q;
    g.beginPath();
    g.arc(CX, cy, r, 0, 7);
    g.fill();
  };
  line(CX, 75, CX, PAPER_TOP + 12);
  ball(262, 12, "#FFC6DF", "#F283B2");
  ball(279, 5.5, "#FFFFFF", "#CFE3EA");

  // soft shadow on the wall
  g.save();
  g.shadowColor = "rgba(96,84,70,.30)";
  g.shadowBlur = 26;
  g.shadowOffsetX = 34;
  g.shadowOffsetY = 30;
  g.fillStyle = "#FFFDF7";
  g.beginPath();
  const half = PAPER_W / 2;
  rows.forEach((p, i) => {
    const o = half * p.squash;
    const px = p.x - Math.cos(p.lean) * o, py = p.y + Math.sin(p.lean) * o;
    if (i) g.lineTo(px, py);
    else g.moveTo(px, py);
  });
  for (let i = rows.length - 1; i >= 0; i--) {
    const p = rows[i], o = half * p.squash;
    g.lineTo(p.x + Math.cos(p.lean) * o, p.y - Math.sin(p.lean) * o);
  }
  g.closePath();
  g.fill();
  g.restore();

  for (let i = 0; i < SLICES; i++) {
    const p = rows[i];
    g.save();
    g.translate(p.x, p.y);
    g.rotate(-p.lean);
    g.scale(p.squash, 1);
    g.drawImage(sheet, 0, i * h * TEX, PAPER_W * TEX, h * TEX, -half, 0, PAPER_W, h + 0.7);
    const lit = Math.cos(p.roll + 0.55) * Math.cos(p.bend - 0.35) - 0.8;
    g.fillStyle =
      lit < 0
        ? `rgba(112,88,72,${Math.min(0.26, -lit * 0.34).toFixed(3)})`
        : `rgba(255,255,255,${Math.min(0.5, lit * 2).toFixed(3)})`;
    g.fillRect(-half, 0, PAPER_W, h);
    g.restore();
  }
  line(CX, PAPER_TOP - 14, rows[6].x, rows[6].y);
}

/** Three decaying partials. Only ever called from a click. */
function playChime(existing: AudioContext | null, base: number) {
  try {
    const ac = existing ?? new AudioContext();
    void ac.resume();
    const now = ac.currentTime;
    for (const [ratio, gain, decay] of [[1, 0.05, 1.9], [2.76, 0.018, 0.9], [5.4, 0.006, 0.4]]) {
      const osc = ac.createOscillator();
      const vol = ac.createGain();
      osc.frequency.value = base * ratio;
      vol.gain.setValueAtTime(gain, now);
      vol.gain.exponentialRampToValueAtTime(0.0001, now + decay);
      osc.connect(vol).connect(ac.destination);
      osc.start(now);
      osc.stop(now + decay);
    }
    return ac;
  } catch {
    return existing;
  }
}
