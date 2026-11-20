import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Check, Printer } from "lucide-react";
import type { Lesson } from "./lesson";
import { href, load, save, storageKey } from "./lesson";
import "./case-investigation.css";

export default function CaseInvestigation({ lesson }: { lesson: Lesson }) {
  const investigation = lesson.investigation!;
  const key = `${storageKey(lesson.id)}:investigation-v1`;
  const [work, setWork] = useState(() => {
    const saved = load(key, { selected: [] as string[], reasons: {} as Record<string, string>, mechanisms: {} as Record<string, string> });
    return { selected: Array.isArray(saved.selected) ? [...new Set(saved.selected.filter((id) => investigation.cases.some((c) => c.id === id)))].slice(0, 3) : [], reasons: saved.reasons || {}, mechanisms: saved.mechanisms || {} };
  });
  const [stored, setStored] = useState(true), [reset, setReset] = useState(false);
  useEffect(() => setStored(save(key, work)), [key, work]);
  function select(id: string) {
    setWork({ ...work, selected: work.selected.includes(id) ? work.selected.filter((x) => x !== id) : work.selected.length < 3 ? [...work.selected, id] : work.selected });
  }
  function move(index: number, direction: number) {
    const next = [...work.selected], target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setWork({ ...work, selected: next });
  }
  return <section className="oi-investigation">
    <div className="oi-toolbar"><a href={href(lesson.id)}>← {lesson.title}</a><button onClick={() => print()}><Printer size={16} /> Print pair report</button></div>
    <span className="oi-kicker">PAIR INVESTIGATION / NO SINGLE CORRECT RANKING</span>
    <h1>When does it start<br />to feel like yours?</h1>
    <p className="oi-intro">{investigation.instructions}</p>
    <p className="oi-note">These are classroom scenarios, not claims that every customer reacts the same way. Talk about what would make you stay, buy or walk away.</p>
    <div className="oi-grid">{investigation.cases.map((c, i) => {
      const selected = work.selected.includes(c.id);
      return <article className={`oi-case${selected ? " is-selected" : ""}`} key={c.id}>
        <div className="oi-case-top"><span>{c.icon}</span><small>CASE {String(i + 1).padStart(2, "0")}</small><button aria-pressed={selected} disabled={!selected && work.selected.length === 3} onClick={() => select(c.id)} aria-label={`${selected ? "Remove" : "Select"} ${c.title}`}>{selected ? <><Check size={15} /> Selected</> : "+ Top three"}</button></div>
        <h2>{c.title}</h2><p>{c.scenario}</p>
        <details className="oi-prompts"><summary>Talk about it</summary><ul><li>What makes this feel like yours?</li><li>What would be hard to give up?</li><li>Are you attached to it, or is keeping it just easier?</li></ul></details>
      </article>;
    })}</div>
    <section className="oi-shortlist" aria-label="Your top three"><div><span className="oi-kicker">YOUR ARGUMENT</span><h2>Choose. Rank. Explain.</h2><p role="status">{work.selected.length} / 3 cases selected. {work.selected.length === 3 ? "Explain your choices below." : "Select cases above to build your shortlist."}</p></div>
      {work.selected.map((id, index) => {
        const c = investigation.cases.find((c) => c.id === id)!;
        return <article key={id} className="oi-rank"><div className="oi-rank-title"><b>{index + 1}. {c.title}</b><div className="oi-reorder"><button disabled={index === 0} onClick={() => move(index, -1)} aria-label={`Move ${c.title} up`}><ArrowUp size={16} /></button><button disabled={index === work.selected.length - 1} onClick={() => move(index, 1)} aria-label={`Move ${c.title} down`}><ArrowDown size={16} /></button><button onClick={() => select(id)} aria-label={`Remove ${c.title} from ranking`}>Remove</button></div></div>
          <label>What do you think is happening?<select value={work.mechanisms[id] || ""} onChange={(e) => setWork({ ...work, mechanisms: { ...work.mechanisms, [id]: e.target.value } })} aria-label={`Possible influence for ${c.title}`}><option value="">Choose a starting point…</option>{["Feeling of ownership / loss", "Habit / switching effort", "Effort already invested", "Progress towards a reward", "Several influences / unsure"].map((m) => <option key={m}>{m}</option>)}</select></label>
          <label>Would this work on you? Why—or why not?<textarea rows={3} value={work.reasons[id] || ""} onChange={(e) => setWork({ ...work, reasons: { ...work.reasons, [id]: e.target.value } })} aria-label={`Reason for ${c.title}`} placeholder="I’d find this hard to give up because… Or maybe it’s just…" /></label>
        </article>;
      })}
      <p className="oi-sentence">Tell your partner: “We picked … because … But … might matter too.”</p>
    </section>
    <section className="oi-ethics"><h2>Clever marketing or manipulation?</h2><ol><li>Which example feels most familiar to you?</li><li>Would it bother you if cancelling or returning it was difficult?</li><li>What would make it easier to say no?</li><li>Have you seen an offer like this before?</li></ol></section>
    <details className="oi-teacher"><summary>Teacher discussion notes · possible explanations</summary>{investigation.cases.map((c) => <p key={c.id}><b>{c.title}:</b> {c.teacherNote}</p>)}</details>
    <div className="oi-toolbar oi-bottom">{reset ? <><span>Clear only this pair investigation?</span><button onClick={() => { setWork({ selected: [], reasons: {}, mechanisms: {} }); setReset(false); }}>Yes, clear investigation</button><button onClick={() => setReset(false)}>Cancel</button></> : <button onClick={() => setReset(true)}>Reset investigation</button>}<a href={href(lesson.id, "activity")}>Open printable worksheet ↗</a></div>
    {!stored && <p role="status">Storage is unavailable. Your work is usable for this visit but will not survive a refresh.</p>}
  </section>;
}
