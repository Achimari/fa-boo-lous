import type { MemeFormat, MemeMoment } from "./types";

/** The format each layout recreates, and where the original template is documented. No template image is used. */
export const FORMAT_INFO: Record<MemeFormat, { name: string; source: string }> = {
  chart: { name: "Jack Black School of Rock (chalkboard chart)", source: "https://imgflip.com/memetemplate/124241367/Jack-Black-School-of-Rock" },
  pointing: { name: "Spider-Man pointing at Spider-Man", source: "https://imgflip.com/memetemplate/110133729/spiderman-pointing-at-spiderman" },
  plan: { name: "Gru's Plan", source: "https://imgflip.com/memetemplate/131940431/grus-plan" },
  choice: { name: "Drake Hotline Bling (no / yes)", source: "https://imgflip.com/memetemplate/181913649/drake-hotline-bling" },
  buttons: { name: "Two Buttons", source: "https://imgflip.com/memetemplate/87743020/two-buttons" },
  surprised: { name: "Surprised Pikachu", source: "https://imgflip.com/memetemplate/155067746/surprised-pikachu" },
  fine: { name: "This Is Fine", source: "https://imgflip.com/memetemplate/55311130/this-is-fine" },
  distracted: { name: "Distracted Boyfriend", source: "https://imgflip.com/memetemplate/112126428/distracted-boyfriend" },
  brain: { name: "Expanding Brain", source: "https://imgflip.com/memetemplate/93895088/expanding-brain" },
};

type Props = { meme: MemeMoment; values?: string[]; onChange?: (panels: string[]) => void };

/** Original redraw of a meme format; captions are HTML text. In a caption challenge, panels become inputs. */
export default function MemeFrame({ meme, values, onChange }: Props) {
  const edit = meme.challenge && onChange;
  const panels = meme.panels.map((p, i) => (edit ? values?.[i] ?? "" : p));
  const T = ({ i, className }: { i: number; className?: string }) => edit
    ? <input className={`mf-in ${className ?? ""}`} aria-label={`Caption ${i + 1}: ${meme.panels[i]}`} placeholder={meme.panels[i]} value={panels[i]} maxLength={90} onChange={(e) => onChange!(meme.panels.map((_, k) => (k === i ? e.target.value : values?.[k] ?? "")))} />
    : <span className={className}>{panels[i]}</span>;
  const label = `${FORMAT_INFO[meme.format].name} format, redrawn: ${meme.panels.join(" / ")}`;
  const art = (() => {
    switch (meme.format) {
      case "chart": return <div className="mf-chart"><div className="mf-board"><b>THE PLAN</b><span>🎸 → 🎤 → 🥁</span><span>SOLO?! ➜ 12 MIN</span><span>⏰ ❓</span></div><div className="mf-teacher"><span aria-hidden="true">🧑‍🏫</span><i className="mf-stick" /></div><T i={0} className="mf-cap" /></div>;
      case "pointing": return <div className="mf-point"><figure><span aria-hidden="true">🧑‍🎤👉</span><T i={0} /></figure><figure><span aria-hidden="true" className="mf-flip">🧑‍🎤👉</span><T i={1} /></figure></div>;
      case "plan": return <div className="mf-plan">{[0, 1, 2, 3].map((i) => <div key={i} className={i === 3 ? "is-uh-oh" : ""}><span aria-hidden="true">{["😏", "😁", "🤓", "😳"][i]}</span><T i={i} className="mf-easel" /></div>)}</div>;
      case "choice": return <div className="mf-choice"><div><span aria-hidden="true">🙅</span><T i={0} /></div><div><span aria-hidden="true">😌👉</span><T i={1} /></div></div>;
      case "buttons": return <div className="mf-buttons"><div className="mf-panel"><span className="mf-btn"><T i={0} /></span><span className="mf-btn"><T i={1} /></span></div><div className="mf-sweat"><span aria-hidden="true">😰💦</span>{panels[2] !== undefined && <T i={2} />}</div></div>;
      case "surprised": return <div className="mf-surprised"><T i={0} className="mf-top" /><span aria-hidden="true">😮</span></div>;
      case "fine": return <div className="mf-fine"><div className="mf-room" aria-hidden="true"><span>⛈️</span><span>🌪️</span><span>🌊</span><b>🧑‍💼☕</b></div><p className="mf-bubble">This is fine.</p><T i={0} className="mf-cap" /></div>;
      case "distracted": return <div className="mf-distracted"><figure><span aria-hidden="true">✨🧥</span><T i={2} /></figure><figure><span aria-hidden="true">👀</span><T i={0} /></figure><figure><span aria-hidden="true">😤</span><T i={1} /></figure></div>;
      case "brain": return <div className="mf-brain">{panels.map((_, i) => <div key={i} style={{ "--glow": i } as React.CSSProperties}><T i={i} /><span aria-hidden="true">🧠</span></div>)}</div>;
    }
  })();
  return <figure className={`mf mf--${meme.format}${edit ? " is-challenge" : ""}`} role={edit ? undefined : "img"} aria-label={edit ? undefined : label}>
    {art}
    <figcaption><small>Format: {FORMAT_INFO[meme.format].name} · original redraw, no template image used</small></figcaption>
  </figure>;
}
