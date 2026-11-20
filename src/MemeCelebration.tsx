import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import type { Media } from "./lesson";

/** Original, short MLG-style airhorn + bass impact. Runs only from a check/replay click. */
export function playMlgSound() {
  try {
    const ctx = new AudioContext();
    void ctx.resume();
    const master = ctx.createGain();
    master.gain.value = 0.12;
    master.connect(ctx.destination);
    for (const start of [0, 0.17, 0.34]) {
      for (const frequency of [440, 554.37, 659.25]) {
        const horn = ctx.createOscillator(), envelope = ctx.createGain();
        horn.type = "sawtooth";
        horn.frequency.value = frequency;
        envelope.gain.setValueAtTime(0, ctx.currentTime + start);
        envelope.gain.linearRampToValueAtTime(0.28, ctx.currentTime + start + 0.015);
        envelope.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + 0.16);
        horn.connect(envelope); envelope.connect(master);
        horn.start(ctx.currentTime + start); horn.stop(ctx.currentTime + start + 0.18);
      }
    }
    const bass = ctx.createOscillator(), gain = ctx.createGain();
    bass.frequency.setValueAtTime(120, ctx.currentTime);
    bass.frequency.exponentialRampToValueAtTime(35, ctx.currentTime + 0.6);
    gain.gain.setValueAtTime(0.8, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.7);
    bass.connect(gain); gain.connect(master); bass.start(); bass.stop(ctx.currentTime + 0.72);
    return () => { if (ctx.state !== "closed") void ctx.close(); };
  } catch { return () => {}; }
}

export default function MemeCelebration({ score, video, onClose }: { score: number; video?: Media; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const d = dialog.current;
    d?.showModal();
    return () => { d?.close(); previous?.focus(); };
  }, []);
  return <dialog ref={dialog} className={`rs-celebration${reduced ? " rs-still" : ""}`} aria-labelledby="rs-win-title" onCancel={(e) => { e.preventDefault(); onClose(); }}>
    <div className="rs-burst" aria-hidden="true">{Array.from({ length: 28 }, (_, i) => <span key={i} style={{ "--x": `${((i * 37) % 100) - 50}vw`, "--y": `${((i * 23) % 80) - 40}vh`, "--r": `${i * 53}deg`, "--delay": `${(i % 5) * 35}ms`, "--particle": ["#d5ff70", "#4167eb", "#ff8a61", "#fff"][i % 4] } as CSSProperties}>{i % 4 === 0 ? "67" : "✦"}</span>)}</div>
    <div className="rs-win-content">
      <span className="rs-label">ALL ANSWERS CORRECT</span>
      <h2 id="rs-win-title">Absolute<br /><em>cinema.</em></h2>
      <div className="rs-win-score">{score}<span>/{score}</span> <b>+1,000 aura</b></div>
      {video && !reduced && <video className="rs-win-video" src={video.src} autoPlay muted playsInline aria-label="Six-seven celebration gesture" />}
      <p>Word bank. Nailed it. Quiz. Nailed it.<br />Your band is ready for the stage.</p>
      <button className="rs-primary" onClick={onClose}>Back to the lesson <span>↗</span></button>
    </div>
  </dialog>;
}
