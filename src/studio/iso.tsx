import type { ReactNode } from "react";
import { record } from "./logic";

/**
 * A tiny isometric renderer: chunky boxes with plastic-like shading.
 * All world art and avatars are original shapes drawn from these boxes.
 */
export const TW = 34, TH = 17, TZ = 20;
export const project = (x: number, y: number, z = 0) => ({ x: (x - y) * TW / 2, y: (x + y) * TH / 2 - z * TZ });
const pts = (list: [number, number, number][]) => list.map(([x, y, z]) => { const p = project(x, y, z); return `${p.x.toFixed(1)},${p.y.toFixed(1)}`; }).join(" ");

/** Lighten (amt > 0) or darken (amt < 0) a #rrggbb colour. */
export function shade(hex: string, amt: number) {
  const n = parseInt(hex.replace("#", ""), 16);
  const f = (c: number) => Math.max(0, Math.min(255, Math.round(c + (amt > 0 ? (255 - c) * amt : c * amt))));
  return `#${[f(n >> 16), f((n >> 8) & 255), f(n & 255)].map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}

export type BoxSpec = { x: number; y: number; z?: number; w: number; d: number; h: number; c: string };
export const depth = (b: BoxSpec) => b.x + b.w / 2 + b.y + b.d / 2 + (b.z ?? 0) * 0.05;

/** One box: top, left (+y) and right (+x) faces, with a highlight edge for the plastic look. */
export function Box({ x, y, z = 0, w, d, h, c }: BoxSpec) {
  const t = z + h;
  return <g className="iso-box">
    <polygon points={pts([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, t], [x, y + d, t]])} fill={shade(c, -0.18)} />
    <polygon points={pts([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, t], [x + w, y, t]])} fill={shade(c, -0.34)} />
    <polygon points={pts([[x, y, t], [x + w, y, t], [x + w, y + d, t], [x, y + d, t]])} fill={shade(c, 0.12)} />
    <polyline points={pts([[x, y + d, t], [x, y, t], [x + w, y, t]])} fill="none" stroke="#ffffff" strokeOpacity={0.45} strokeWidth={1} />
  </g>;
}

/** A pyramid roof on a w×d footprint at height z. */
export function Roof({ x, y, z, w, d, h, c }: { x: number; y: number; z: number; w: number; d: number; h: number; c: string }) {
  const apex: [number, number, number] = [x + w / 2, y + d / 2, z + h];
  return <g>
    <polygon points={pts([[x, y + d, z], [x + w, y + d, z], apex])} fill={shade(c, -0.15)} />
    <polygon points={pts([[x + w, y, z], [x + w, y + d, z], apex])} fill={shade(c, -0.32)} />
  </g>;
}

export const Shadow = ({ x, y, rx = 1, ry = 0.5 }: { x: number; y: number; rx?: number; ry?: number }) => {
  const p = project(x, y);
  return <ellipse cx={p.x} cy={p.y} rx={rx * TW / 2} ry={ry * TH} fill="#000" opacity={0.22} filter="url(#iso-soft)" />;
};

/* ───────── Original chunky avatar ───────── */
export type Look = { tone: string; top: string; style: "hoodie" | "jacket" | "tee"; hat: "none" | "cap" | "beanie" | "headphones"; acc: "none" | "glasses" | "scarf" | "backpack"; pattern: "plain" | "stripes" | "stars"; shoes: string };
export const DEFAULT_LOOK: Look = { tone: "#d9a77a", top: "#ff6b2c", style: "hoodie", hat: "cap", acc: "none", pattern: "plain", shoes: "#2b2b2b" };

/* Wardrobe options (fictional, never scored). */
const TONES = ["#f1c27d", "#d9a77a", "#a0662c", "#6b4423", "#7fd1b9"], COLOURS = ["#ff6b2c", "#e63946", "#ffd166", "#06d6a0", "#118ab2", "#8338ec", "#ff8fab", "#2b2b2b"];
export const AVATAR_OPTIONS = { tone: TONES, top: COLOURS, style: ["hoodie", "jacket", "tee"], hat: ["none", "cap", "beanie", "headphones"], acc: ["none", "glasses", "scarf", "backpack"], pattern: ["plain", "stripes", "stars"], shoes: ["#2b2b2b", "#ffffff", "#e63946", "#118ab2"] } as const;
/** Saved avatar choices → a valid look (unknown values fall back to the default wardrobe). */
export function lookOf(raw: unknown): Look | null {
  const d = record(record(raw).look);
  if (!Object.keys(d).length) return null;
  const pick = <K extends keyof typeof AVATAR_OPTIONS>(k: K) => ((AVATAR_OPTIONS[k] as readonly string[]).includes(d[k] as string) ? d[k] : AVATAR_OPTIONS[k][0]) as string;
  return { tone: pick("tone"), top: pick("top"), style: pick("style") as Look["style"], hat: pick("hat") as Look["hat"], acc: pick("acc") as Look["acc"], pattern: pick("pattern") as Look["pattern"], shoes: pick("shoes") };
}


/** A blocky figure standing at grid point (x, y). Faces the viewer's left (+y side). */
export function Avatar({ x, y, z = 0, look, label, wave }: { x: number; y: number; z?: number; look: Look; label?: string; wave?: boolean }) {
  const legs = look.style === "jacket" ? "#33415c" : "#2f3e5c";
  const parts: BoxSpec[] = [
    { x: x - 0.32, y: y - 0.12, z, w: 0.28, d: 0.26, h: 0.22, c: look.shoes },
    { x: x + 0.04, y: y - 0.12, z, w: 0.28, d: 0.26, h: 0.22, c: look.shoes },
    { x: x - 0.3, y: y - 0.1, z: z + 0.22, w: 0.26, d: 0.22, h: 0.7, c: legs },
    { x: x + 0.04, y: y - 0.1, z: z + 0.22, w: 0.26, d: 0.22, h: 0.7, c: legs },
    { x: x - 0.36, y: y - 0.16, z: z + 0.92, w: 0.72, d: 0.34, h: 0.78, c: look.top },
    { x: x - 0.58, y: y - 0.1, z: z + (wave ? 1.3 : 1.0), w: 0.2, d: 0.22, h: 0.66, c: look.style === "tee" ? look.tone : look.top },
    { x: x + 0.38, y: y - 0.1, z: z + 1.0, w: 0.2, d: 0.22, h: 0.66, c: look.style === "tee" ? look.tone : look.top },
    { x: x - 0.32, y: y - 0.3, z: z + 1.7, w: 0.64, d: 0.62, h: 0.6, c: look.tone },
  ];
  if (look.acc === "backpack") parts.push({ x: x - 0.28, y: y - 0.42, z: z + 1.0, w: 0.56, d: 0.26, h: 0.6, c: "#3f7fd1" });
  if (look.acc === "scarf") parts.push({ x: x - 0.38, y: y - 0.18, z: z + 1.58, w: 0.76, d: 0.38, h: 0.16, c: "#e63b7a" });
  if (look.hat === "cap") parts.push({ x: x - 0.34, y: y - 0.32, z: z + 2.3, w: 0.68, d: 0.66, h: 0.16, c: "#1d3557" }, { x: x - 0.34, y: y + 0.32, z: z + 2.3, w: 0.68, d: 0.3, h: 0.07, c: "#1d3557" });
  if (look.hat === "beanie") parts.push({ x: x - 0.34, y: y - 0.32, z: z + 2.22, w: 0.68, d: 0.66, h: 0.3, c: "#7a5cff" });
  if (look.hat === "headphones") parts.push({ x: x - 0.4, y: y - 0.1, z: z + 1.9, w: 0.1, d: 0.3, h: 0.3, c: "#222" }, { x: x + 0.3, y: y - 0.1, z: z + 1.9, w: 0.1, d: 0.3, h: 0.3, c: "#222" }, { x: x - 0.36, y: y - 0.1, z: z + 2.3, w: 0.72, d: 0.12, h: 0.08, c: "#222" });
  const face = project(x - 0.05, y + 0.32, z + 2.05);
  const sp = project(x, y + 0.18, z + 1.3);
  return <g className="iso-avatar" aria-label={label} role={label ? "img" : undefined}>
    <Shadow x={x} y={y} rx={0.9} ry={0.45} />
    {parts.map((b, i) => <Box key={i} {...b} />)}
    {look.pattern === "stripes" && <path d={`M${sp.x - 9} ${sp.y - 4} h15 M${sp.x - 9} ${sp.y + 2} h15`} stroke="#fff" strokeOpacity={0.7} strokeWidth={2.2} />}
    {look.pattern === "stars" && <text x={sp.x - 4} y={sp.y + 3} fontSize={9} fill="#fff">★</text>}
    <rect x={face.x - 7} y={face.y - 2} width={3} height={4} rx={1} fill="#1b1b1b" />
    <rect x={face.x + 1} y={face.y - 2} width={3} height={4} rx={1} fill="#1b1b1b" />
    {look.acc === "glasses" && <path d={`M${face.x - 9} ${face.y - 3} h7 v6 h-7 z M${face.x - 1} ${face.y - 3} h7 v6 h-7 z`} fill="none" stroke="#111" strokeWidth={1.4} />}
    <path d={`M${face.x - 4} ${face.y + 6} q3 2 6 0`} stroke="#5a2d1a" strokeWidth={1.4} fill="none" />
  </g>;
}

/** The SVG canvas with a soft-shadow filter; children are painted in the order given. */
export function IsoScene({ children, view, label, className }: { children: ReactNode; view: [number, number, number, number]; label: string; className?: string }) {
  return <svg className={`iso ${className ?? ""}`} viewBox={view.join(" ")} role="img" aria-label={label}>
    <defs><filter id="iso-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" /></filter>
      <radialGradient id="iso-glow"><stop offset="0" stopColor="#fff6a8" stopOpacity="0.9" /><stop offset="1" stopColor="#fff6a8" stopOpacity="0" /></radialGradient></defs>
    {children}
  </svg>;
}
