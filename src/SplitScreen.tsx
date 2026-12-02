import { useEffect, useRef, useState } from "react";
import { Pause, Play, Smartphone, X } from "lucide-react";
import { load, save } from "./lesson";
import { youtubeId } from "./practice";
import "./split-screen.css";

/**
 * TikTok-style split screen: the lesson stays in front, a looping "satisfying" clip plays beside it.
 * Built-in clips are original canvas animations (no game footage). Teachers can add their own
 * TikTok/YouTube link (muted embed) or a video file from their computer (never uploaded).
 */
type Source = "runner" | "soap" | "sand" | "link" | "file";
const KEY = "faboolous-split-v1";
const SOURCES: { id: Source; label: string }[] = [
  { id: "runner", label: "🏃 Runner" }, { id: "soap", label: "🧼 Soap" }, { id: "sand", label: "🏖️ Sand" }, { id: "link", label: "🔗 Link" }, { id: "file", label: "📁 File" },
];

/** TikTok or YouTube link → muted, looping, control-free embed URL. */
export function embedUrl(input: string): string | null {
  const tiktok = input.trim().match(/^https:\/\/(?:www\.|m\.)?tiktok\.com\/.*?(?:video|player\/v1)\/(\d{8,25})/);
  if (tiktok) return `https://www.tiktok.com/player/v1/${tiktok[1]}?autoplay=1&loop=1&muted=1&controls=0&progress_bar=0&play_button=0&volume_control=0&fullscreen_button=0&timestamp=0&music_info=0&description=0&rel=0&native_context_menu=0`;
  const yt = youtubeId(input);
  return yt ? `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&mute=1&loop=1&playlist=${yt}&controls=0&rel=0&playsinline=1` : null;
}

export default function SplitScreen() {
  const [s, setRaw] = useState<{ on: boolean; source: Source; link: string }>(() => {
    const d = load(KEY, { on: false, source: "runner" as Source, link: "" });
    const source: Source = SOURCES.some((x) => x.id === d.source) && d.source !== "file" ? d.source : "runner";
    return { on: d.on === true, source, link: typeof d.link === "string" ? d.link : "" };
  });
  // Saved only when the teacher uses it, so lessons that never open it store nothing.
  const setS = (next: typeof s) => { setRaw(next); save(KEY, next); };
  const [paused, setPaused] = useState(false), [file, setFile] = useState(""), [draft, setDraft] = useState(s.link), [error, setError] = useState("");
  useEffect(() => { document.documentElement.classList.toggle("split-on", s.on); }, [s.on]);
  useEffect(() => () => { document.documentElement.classList.remove("split-on"); }, []);
  useEffect(() => () => { if (file) URL.revokeObjectURL(file); }, [file]);

  if (!s.on) return <button className="split-toggle" aria-label="Split screen" onClick={() => setS({ ...s, on: true })}><Smartphone size={16} aria-hidden="true" /><span className="split-label">Split screen</span></button>;
  const embed = s.source === "link" ? embedUrl(s.link) : null;
  const clip = s.source === "runner" || s.source === "soap" || s.source === "sand";
  return <aside className="split-panel" aria-label="Split-screen video">
    <div className="split-bar">
      <div className="split-tabs" role="group" aria-label="Video">{SOURCES.map((x) => <button key={x.id} aria-pressed={s.source === x.id} onClick={() => { setS({ ...s, source: x.id }); setPaused(false); }}>{x.label}</button>)}</div>
      {(clip || s.source === "file") && <button className="split-icon" onClick={() => setPaused(!paused)} aria-label={paused ? "Play video" : "Pause video"}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>}
      <button className="split-icon" onClick={() => setS({ ...s, on: false })} aria-label="Close split screen"><X size={16} /></button>
    </div>
    <div className="split-screen">
      {clip && <SatisfyingClip kind={s.source as "runner" | "soap" | "sand"} paused={paused} />}
      {s.source === "link" && (embed ? <iframe key={embed} src={embed} title="Split-screen video" allow="autoplay; encrypted-media; picture-in-picture" /> :
        <form className="split-form" onSubmit={(e) => { e.preventDefault(); if (embedUrl(draft)) { setS({ ...s, link: draft.trim() }); setError(""); } else setError("Paste a full TikTok video link (…tiktok.com/@name/video/123…) or a YouTube link."); }}>
          <label>TikTok or YouTube link<input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="https://www.tiktok.com/@…/video/…" /></label>
          <button type="submit">Play muted on a loop</button>{error && <p role="alert">{error}</p>}
          <small>Short vm.tiktok.com links: open them first, then copy the full address.</small>
        </form>)}
      {s.source === "link" && embed && <button className="split-change" onClick={() => setS({ ...s, link: "" })}>Change link</button>}
      {s.source === "file" && (file ? <FileVideo src={file} paused={paused} /> :
        <label className="split-form">Choose a video from this computer<input type="file" accept="video/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) { if (file) URL.revokeObjectURL(file); setFile(URL.createObjectURL(f)); } }} /><small>It plays here only. Nothing is uploaded; choose it again after a refresh.</small></label>)}
    </div>
  </aside>;
}

function FileVideo({ src, paused }: { src: string; paused: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => { if (paused) ref.current?.pause(); else ref.current?.play().catch(() => {}); }, [paused, src]);
  return <video ref={ref} src={src} autoPlay muted loop playsInline />;
}

/* ---------- Original canvas clips ---------- */
type Draw = (c: CanvasRenderingContext2D, w: number, h: number, dt: number) => void;

function SatisfyingClip({ kind, paused }: { kind: "runner" | "soap" | "sand"; paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null), pausedRef = useRef(paused);
  pausedRef.current = paused;
  useEffect(() => {
    const canvas = ref.current!, c = canvas.getContext("2d")!;
    const draw = kind === "runner" ? runner() : cutter(kind === "sand");
    let raf = 0, last = performance.now();
    const fit = () => { const r = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2); canvas.width = r.width * dpr; canvas.height = r.height * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const ro = new ResizeObserver(fit); ro.observe(canvas); fit();
    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      const r = canvas.getBoundingClientRect();
      if (!pausedRef.current || !c.canvas.dataset.drawn) { draw(c, r.width, r.height, pausedRef.current ? 0 : dt); c.canvas.dataset.drawn = "1"; }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); delete canvas.dataset.drawn; };
  }, [kind]);
  return <canvas ref={ref} aria-hidden="true" />;
}

/** Generic three-lane endless runner: original shapes and colours, auto-dodging, collects coins. */
function runner(): Draw {
  type Thing = { lane: number; z: number; kind: "train" | "barrier" | "coin"; color: string };
  const things: Thing[] = [], trainColors = ["#e8553e", "#2f7de1", "#f2b632", "#3fae6a"];
  let t = 0, spawn = 0, lane = 0, x = 0, jump = 0, coins = 0;
  const free = (l: number) => !things.some((o) => o.lane === l && o.kind === "train" && o.z < 9);
  return (c, w, h, dt) => {
    t += dt; spawn -= dt;
    const speed = 9, hy = h * 0.3, cx = w / 2, laneW = w * 0.34, P = (l: number, z: number) => ({ x: cx + l * laneW / z, y: hy + (h - hy) * 0.92 / z, s: 1 / z });
    if (spawn <= 0) {
      spawn = 0.55 + Math.random() * 0.5;
      const l = Math.floor(Math.random() * 3) - 1, r = Math.random();
      if (r < 0.35) things.push({ lane: l, z: 32, kind: "train", color: trainColors[Math.floor(Math.random() * 4)] });
      else if (r < 0.6) things.push({ lane: l, z: 32, kind: "barrier", color: "#fff" });
      else for (let k = 0; k < 4; k++) things.push({ lane: l, z: 32 + k * 1.4, kind: "coin", color: "#ffd23f" });
    }
    for (const o of things) o.z -= speed * dt * (o.z / 6 + 0.35);
    // Dodge trains by changing lane; hop over barriers.
    const ahead = things.filter((o) => o.lane === lane && o.z > 1.4 && o.z < 7);
    if (ahead.some((o) => o.kind === "train")) { const options = [-1, 0, 1].filter((l) => l !== lane && Math.abs(l - lane) === 1 && free(l)); if (options.length) lane = options[Math.floor(Math.random() * options.length)]; }
    if (jump <= 0 && ahead.some((o) => o.kind === "barrier" && o.z < 3)) jump = 0.55;
    jump = Math.max(0, jump - dt); x += (lane - x) * Math.min(1, dt * 9);
    for (let i = things.length - 1; i >= 0; i--) { const o = things[i]; if (o.kind === "coin" && o.z < 1.7 && Math.abs(o.lane - x) < 0.4) { coins++; things.splice(i, 1); } else if (o.z < 0.7) things.splice(i, 1); }
    // Sky, city, ground.
    const sky = c.createLinearGradient(0, 0, 0, hy); sky.addColorStop(0, "#5ec8f5"); sky.addColorStop(1, "#c9f0ff"); c.fillStyle = sky; c.fillRect(0, 0, w, hy + 1);
    for (let i = 0; i < 9; i++) { const bw = w / 9, bh = hy * (0.35 + ((i * 37) % 10) / 22); c.fillStyle = i % 2 ? "#8fb3d9" : "#a9c7e6"; c.fillRect(i * bw, hy - bh, bw - 2, bh); }
    c.fillStyle = "#c2a378"; c.fillRect(0, hy, w, h - hy);
    c.fillStyle = "#8f7b63"; c.beginPath(); const a = P(-1.6, 40), b = P(1.6, 40), d = P(1.6, 0.95), e = P(-1.6, 0.95); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.lineTo(d.x, d.y); c.lineTo(e.x, e.y); c.fill();
    c.strokeStyle = "#5e4a36"; for (let i = 0; i < 40; i++) { const z = 0.95 + ((i * 0.9 - t * speed * 0.35) % 36 + 36) % 36; const l = P(-1.55, z), r2 = P(1.55, z); c.lineWidth = Math.max(1, 6 / z); c.beginPath(); c.moveTo(l.x, l.y); c.lineTo(r2.x, r2.y); c.stroke(); }
    c.strokeStyle = "#d9dde3"; for (const l of [-1.25, -0.75, -0.25, 0.25, 0.75, 1.25]) { const p1 = P(l, 40), p2 = P(l, 0.95); c.lineWidth = 2; c.beginPath(); c.moveTo(p1.x, p1.y); c.lineTo(p2.x, p2.y); c.stroke(); }
    // Far to near, with the runner placed at depth 1.6.
    const drawRunner = () => {
      const p = P(x, 1.6), u = laneW * 0.5 * p.s, lift = Math.sin((jump / 0.55) * Math.PI) * u * 1.6, swing = Math.sin(t * 16) * u * 0.25, y = p.y - lift;
      c.fillStyle = "#00000030"; c.beginPath(); c.ellipse(p.x, p.y, u * 0.45, u * 0.12, 0, 0, 7); c.fill();
      c.strokeStyle = "#2b3a67"; c.lineWidth = u * 0.22; c.lineCap = "round";
      c.beginPath(); c.moveTo(p.x - u * 0.15, y - u * 0.9); c.lineTo(p.x - u * 0.15 + swing, y - u * 0.05); c.moveTo(p.x + u * 0.15, y - u * 0.9); c.lineTo(p.x + u * 0.15 - swing, y - u * 0.05); c.stroke();
      c.fillStyle = "#7c4dff"; c.beginPath(); c.roundRect(p.x - u * 0.38, y - u * 1.75, u * 0.76, u * 0.95, u * 0.2); c.fill();
      c.fillStyle = "#f2c9a0"; c.beginPath(); c.arc(p.x, y - u * 2.05, u * 0.3, 0, 7); c.fill();
      c.fillStyle = "#ff4f8b"; c.beginPath(); c.arc(p.x, y - u * 2.12, u * 0.31, Math.PI, 0); c.fill(); c.fillRect(p.x - u * 0.05, y - u * 2.16, u * 0.45, u * 0.08);
    };
    let drawn = false;
    for (const o of [...things].sort((m, n) => n.z - m.z)) {
      if (!drawn && o.z < 1.6) { drawRunner(); drawn = true; }
      const p = P(o.lane, o.z), lw = laneW * 0.46 * p.s;
      if (o.kind === "train") { const th = lw * 2.3; c.fillStyle = o.color; c.beginPath(); c.roundRect(p.x - lw, p.y - th, lw * 2, th, lw * 0.25); c.fill(); c.fillStyle = "#ffffffcc"; c.fillRect(p.x - lw * 0.7, p.y - th * 0.85, lw * 1.4, th * 0.3); c.fillStyle = "#ffe66d"; c.beginPath(); c.arc(p.x - lw * 0.55, p.y - th * 0.3, lw * 0.12, 0, 7); c.arc(p.x + lw * 0.55, p.y - th * 0.3, lw * 0.12, 0, 7); c.fill(); }
      else if (o.kind === "barrier") { c.fillStyle = "#fff"; c.fillRect(p.x - lw * 0.9, p.y - lw * 0.75, lw * 1.8, lw * 0.4); c.fillStyle = "#e8553e"; for (let k = 0; k < 4; k++) c.fillRect(p.x - lw * 0.9 + k * lw * 0.45, p.y - lw * 0.75, lw * 0.22, lw * 0.4); c.fillStyle = "#555"; c.fillRect(p.x - lw * 0.8, p.y - lw * 0.35, lw * 0.1, lw * 0.35); c.fillRect(p.x + lw * 0.7, p.y - lw * 0.35, lw * 0.1, lw * 0.35); }
      else { const r = lw * 0.28, spin = Math.abs(Math.cos(t * 5 + o.z)); c.fillStyle = o.color; c.beginPath(); c.ellipse(p.x, p.y - lw * 0.8, r * spin + 1, r, 0, 0, 7); c.fill(); }
    }
    if (!drawn) drawRunner();
    c.fillStyle = "#00000055"; c.beginPath(); c.roundRect(12, 12, 96, 34, 17); c.fill();
    c.fillStyle = "#ffd23f"; c.font = "bold 17px system-ui, sans-serif"; c.fillText(`🪙 ${coins}`, 24, 35);
  };
}

/** Satisfying cutting: a layered soap bar or a grainy kinetic-sand block, sliced slice by slice. */
function cutter(sand: boolean): Draw {
  const palettes = sand ? [["#f4a7b9", "#f8c8d4"], ["#9ad0f5", "#c3e4fa"], ["#b8e6a1", "#d6f2c9"], ["#f7d488", "#fae5b5"]] : [["#ff9ec7", "#ffd1e6", "#c9a7ff"], ["#8fe3cf", "#d3f8ee", "#ffe08a"], ["#ffc48f", "#ffe4c9", "#ff8fa3"], ["#a9b8ff", "#e0e6ff", "#8fd6ff"]];
  const grains = Array.from({ length: 160 }, () => [Math.random(), Math.random(), Math.random()]);
  type Slice = { x: number; w: number; angle: number; drop: number; colors: string[] };
  let pal = 0, start = 0, phase = 0, t = 0;
  const pile: Slice[] = [], SLICE = 0.08;
  return (c, w, h, dt) => {
    t += dt; phase += dt;
    const bh = Math.min(h * 0.2, w * 0.3), bx = bh + w * 0.08, bw = w * 0.92 - bx, by = h * 0.55 - bh, colors = palettes[pal];
    // Knife down (0–0.7s), slice falls (0.7–1.2s), then next cut.
    if (phase > 1.2) { pile.push({ x: start, w: SLICE, angle: 0, drop: 0, colors }); start += SLICE; phase = 0; if (start >= 1 - 1e-6) { start = 0; pal = (pal + 1) % palettes.length; pile.length = 0; } }
    const bg = c.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, "#fdf6ee"); bg.addColorStop(1, "#efe2d1"); c.fillStyle = bg; c.fillRect(0, 0, w, h);
    c.fillStyle = "#c79a6b"; c.beginPath(); c.roundRect(w * 0.04, by + bh - 4, w * 0.92, h * 0.07, 10); c.fill();
    const block = (x: number, width: number, cols: string[]) => {
      if (sand) { c.fillStyle = cols[0]; c.fillRect(x, by, width, bh); c.fillStyle = cols[1]; for (const [gx, gy, gr] of grains) { const px = bx + gx * bw; if (px >= x && px <= x + width) { c.globalAlpha = 0.7; c.fillRect(px, by + gy * bh, 1.5 + gr * 2, 1.5 + gr * 2); } } c.globalAlpha = 1; }
      else { cols.forEach((col, i) => { c.fillStyle = col; c.fillRect(x, by + (bh / cols.length) * i, width, bh / cols.length + 0.5); }); c.fillStyle = "#ffffff55"; c.fillRect(x, by + 4, width, bh * 0.08); }
    };
    // Fallen slices, lying on their side to the left.
    // Same rotation as a falling slice, pivoted at the bar's left edge and stacked upwards.
    pile.forEach((p, i) => { const sx = bx + p.x * bw; c.save(); c.translate(bx - 6, by + bh - i * p.w * bw); c.rotate(-Math.PI / 2); c.translate(-sx, -(by + bh)); block(sx, p.w * bw, p.colors); c.restore(); });
    const cutX = bx + (start + SLICE) * bw, rest = bx + start * bw;
    // The slice being cut: it tilts and falls after the knife reaches the board.
    const f = Math.max(0, (phase - 0.7) / 0.5);
    c.save(); c.translate(rest, by + bh); c.rotate(-f * f * Math.PI / 2); c.translate(-rest, -(by + bh)); block(rest, SLICE * bw, colors); c.restore();
    block(cutX, bx + bw - cutX, colors);
    // Knife.
    const k = Math.min(1, phase / 0.7), ky = by - h * 0.22 + (h * 0.22 + bh) * (k * k * (3 - 2 * k));
    c.fillStyle = "#3b3b3b"; c.beginPath(); c.roundRect(cutX - 7, ky - h * 0.16, 14, h * 0.1, 4); c.fill();
    const blade = c.createLinearGradient(cutX - 3, 0, cutX + 3, 0); blade.addColorStop(0, "#c9ced6"); blade.addColorStop(1, "#f4f6f9"); c.fillStyle = blade;
    c.beginPath(); c.moveTo(cutX - 3, ky - h * 0.06); c.lineTo(cutX + 3, ky - h * 0.06); c.lineTo(cutX + 3, ky); c.lineTo(cutX - 3, ky - 6); c.fill();
    if (sand && phase > 0.6 && phase < 1.1) { c.fillStyle = colors[0]; for (let i = 0; i < 12; i++) { const g = grains[i]; c.fillRect(cutX - 6 + g[0] * 12, by + bh - (phase - 0.6) * 20 * g[1], 2, 2); } }
  };
}
