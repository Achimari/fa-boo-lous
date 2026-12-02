import { useEffect, useState } from "react";
import type { Lesson } from "../lesson";
import { href, load, save } from "../lesson";
import { LessonBar } from "../LessonViews";
import { COPY } from "../brand";
import Whizz from "./Whizz";
import War from "./War";
import Area from "./Area";
import Vault from "./Vault";
import Balance from "./Balance";
import { Quadratic, System } from "./Advanced";
import HeadsUp from "./HeadsUp";
import { mathMemes } from "./memes";
import "./workshop.css";

const STATIONS = [["whizz", "Whizz-Bang", "01"], ["war", "Card battle", "02"], ["area", "Area engine", "03"], ["vault", "Escape vault", "04"], ["equations", "Equation lab", "05"], ["headsup", "Heads Up", "06"]] as const;
type Station = typeof STATIONS[number][0];
type Progress = { done: string[]; solved: number[]; unlocked: boolean };
export const WORKSHOP_KEY = "faboolous-lesson-v1:multiplication-heist:workshop";
const fresh = (): Progress => ({ done: [], solved: [], unlocked: false });
const NOTES: Record<Station, string> = {
  whizz: "6 min. Stand in a circle or use a seated clap. Use 4 and 6 first. A missed cue restarts from 1 at the next person; the teacher manages the physical sit-out rule. Practice mode keeps everyone in. First common multiple: 12. Then test 6 and 9: 18.",
  war: "10 min. Use four each of 1–9 (36 cards), no face cards or tens; aces = 1. Each round consumes six undealt cards. Correct calculation is required before scoring. Highest chosen product wins six plus any tie pot. Ties carry forward; an unresolved final pot stays shared/unclaimed. Ask learners to compare all six arrangements after the round. 4,7,8 has maximum 74×8=592.",
  area: "8 min. Begin with 24×38. Partial products are 600,160,120,32; total 912. Students can reveal regions individually. Try a factor ending in zero to discuss zero-area regions. Labels are outside narrow regions for readability.",
  vault: "18 min. Teams of 3–4. Rotate calculator, modeller, checker and code keeper. Answers: 912 seats (digit9); 54×39=486+1620=2106 (missing digits5,9,8,6,0; digit5); 19,575 points, yes, margin75 (digit5); 36, with tens<ones (digit6). Vault code9556; all four clues must be solved. Ticket price is irrelevant to seat count; revenue extension13,680. Minimum daily minutes to beat19,500 over3days at145/min:45 whole minutes.",
  equations: "20 min. Complete a balanced linear equation and at least one quadratic or system. Linear roots:19,29/4,10. Fractions remain exact. Students must isolate x using equivalent operations before completing a linear task. Quadratic roots:3 and4; expert roots1/2 and3. System x5,y4; students must also eliminate a variable. k2 cancels y; k−3/2 cancels x. Graphs are investigations; exact checks establish completion. Extend this station by15–25 min for every expert task.",
  headsup: "6 min. Guesser faces away from screen. Give one clue at a time; optional physical forehead card. Use the reveal only after a guess or for teacher support. Invite2–3 learners. Ask which inverse operation helped. Algebra clues undo addition before multiplication.",
};
function readProgress(): Progress {
  const p = load<Progress>(WORKSHOP_KEY, fresh());
  return { done: Array.isArray(p.done) ? p.done.filter(x => typeof x === "string") : [], solved: Array.isArray(p.solved) ? [...new Set(p.solved.filter(x => Number.isInteger(x) && x >= 0 && x < 4))] : [], unlocked: p.unlocked === true };
}
export default function Workshop({ lesson, item }: { lesson: Lesson; item?: string }) {
  const tab: Station = STATIONS.some(([id]) => id === item) ? item as Station : "whizz";
  const [progress, setProgress] = useState(readProgress), [saved, setSaved] = useState(true), [confirm, setConfirm] = useState(false), [epoch, setEpoch] = useState(0), [reaction, setReaction] = useState(false), [lab, setLab] = useState("balance");
  useEffect(() => setSaved(save(WORKSHOP_KEY, progress)), [progress]);
  useEffect(() => setReaction(false), [tab]);
  const done = (id: string) => setProgress(p => p.done.includes(id) ? p : { ...p, done: [...p.done, id] });
  const complete = (id: Station) => id === "vault" ? progress.unlocked : id === "equations" ? progress.done.some(x => x.startsWith("linear-")) && progress.done.some(x => x.startsWith("quadratic-") || x === "system") : progress.done.includes(id);
  const n = STATIONS.filter(([id]) => complete(id)).length;
  const meme = tab === "whizz" ? mathMemes.multiple : tab === "war" ? mathMemes.product : tab === "area" ? mathMemes.distribute : tab === "vault" ? mathMemes.solution : tab === "equations" ? mathMemes.equation : mathMemes.factor;
  return <section className="mh-workshop">
    <LessonBar lesson={lesson} />
    <header className="mh-header"><div><p className="mh-eyebrow">MULTIPLICATION / LOGIC / ALGEBRA</p><h1>The Multiplication <em>Heist.</em></h1><p>Build it. Outsmart it. Solve it. Prove it.</p></div><div className="mh-passport"><b>{n}<small>/ 6</small></b><span>stations cleared</span><div className="mh-progress"><i style={{ width: `${n / 6 * 100}%` }} /></div></div></header>
    <nav className="mh-stations" aria-label="Multiplication workshop stations">{STATIONS.map(([id, label, tag]) => <a key={id} href={href(lesson.id, "lesson", id)} aria-current={tab === id ? "page" : undefined}><span>{complete(id) ? "✓" : tag}</span>{label}</a>)}</nav>
    {item && !STATIONS.some(([id]) => id === item) && <p role="alert">That station does not exist. Whizz-Bang is open; choose a station above.</p>}
    <div className="mh-stage" key={epoch}>
      <section hidden={tab !== "whizz"} aria-label="Whizz-Bang station"><Whizz onDone={done} /></section>
      <section hidden={tab !== "war"} aria-label="Card battle station"><War onDone={done} /></section>
      <section hidden={tab !== "area"} aria-label="Area engine station"><Area onDone={done} /></section>
      <section hidden={tab !== "vault"} aria-label="Escape vault station"><Vault solved={progress.solved} unlocked={progress.unlocked} onSolve={i => setProgress(p => p.solved.includes(i) ? p : { ...p, solved: [...p.solved, i] })} onUnlock={() => setProgress(p => ({ ...p, unlocked: true }))} /></section>
      <section hidden={tab !== "equations"} aria-label="Equation lab station"><p className="mh-eyebrow">05 / proof lab · 20 min + expert extensions</p><h2>Real equations. Real reasoning.</h2><p>Clear this station with one linear equation and one quadratic or simultaneous system. Use the diagrams to explore and exact arithmetic to verify.</p><nav className="mh-controls" aria-label="Equation lab tools">{[["balance", "Balance & brackets"], ["quadratic", "Quadratic roots"], ["system", "Simultaneous system"]].map(([id, label]) => <button className="mh-secondary" key={id} aria-pressed={lab === id} onClick={() => setLab(id)}>{label}</button>)}</nav><div hidden={lab !== "balance"}><Balance onDone={done} /></div><div hidden={lab !== "quadratic"}><Quadratic onDone={done} /></div><div hidden={lab !== "system"}><System onDone={done} /></div><p className="mh-small">Completed proofs: {progress.done.filter(x => x.startsWith("linear-") || x.startsWith("quadratic-") || x === "system").join(", ") || "None yet"}.</p></section>
      <section hidden={tab !== "headsup"} aria-label="Heads Up station"><HeadsUp onDone={done} /></section>
    </div>
    <footer className="mh-footer"><div className="mh-controls"><button className="mh-secondary" aria-expanded={reaction} onClick={() => setReaction(!reaction)}>Meme break</button><details className="mh-teacher"><summary>Teacher live notes</summary><p>{NOTES[tab]}</p></details></div>{reaction && <figure className="mh-meme"><img src={meme.src} alt={meme.alt} /><figcaption>{meme.caption}<a href={meme.source} target="_blank" rel="noreferrer">Image credit · {meme.credit}</a></figcaption></figure>}
      <p className="mh-small">Station badges, solved locks and vault opening are saved on this device. Current round inputs stay while you switch stations; refreshing starts fresh working.</p>
      {confirm ? <div className="mh-controls"><span>Clear only this workshop's progress and current rounds?</span><button onClick={() => { setProgress(fresh()); setEpoch(epoch + 1); setLab("balance"); setConfirm(false); }}>Yes, reset this workshop</button><button className="mh-secondary" onClick={() => setConfirm(false)}>Cancel</button></div> : <button className="mh-text-button" onClick={() => setConfirm(true)}>Reset this workshop</button>}{!saved && <p role="status">{COPY.saveFailed}</p>}
    </footer>
  </section>;
}
