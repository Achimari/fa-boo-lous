import { useState, type ReactNode } from "react";
import { Eye } from "lucide-react";
import type { Step } from "./lesson";
import { PLACES, REFERENCE, SEASONS, rank, seasons, show } from "./luck";
import "./luck-lab.css";

type Lab = Extract<Step, { kind: "lab" }>;

/** Simple pictures for the Luck & Success lesson: one idea and at most one or two buttons each. Each has a print version. */
export default function LuckLab({ step, print }: { step: Lab; print?: boolean }) {
  switch (step.lab) {
    case "credit": return <Credit print={print} />;
    case "words": return <Words words={step.words ?? []} print={print} />;
    case "iceberg": return <Iceberg print={print} />;
    case "loop": return <Loop print={print} />;
    case "race": return <Race print={print} />;
    case "feed": return <Feed print={print} />;
    case "line": return <Line print={print} />;
  }
}

function Reveal({ shown, onClick, children }: { shown: boolean; onClick: () => void; children: ReactNode }) {
  return <button className="lx-reveal" aria-expanded={shown} onClick={onClick}><Eye size={18} /> {shown ? "Hide" : children}</button>;
}
const Note = ({ children }: { children: ReactNode }) => <p className="ll-note">{children}</p>;

/* ───────── Who did the group project? ───────── */
const SHARES = [["Mia", 60], ["Leo", 35], ["Sam", 45]] as const;
function Credit({ print }: { print?: boolean }) {
  const [shown, setShown] = useState(false);
  return <div className="ll-credit">
    <p className="lx-instruction">Three friends did one project. Each says how much <b>they</b> did.</p>
    <ul className="ll-shares">{SHARES.map(([n, p]) => <li key={n}><b>{n}:</b> “I did {p}%.”</li>)}</ul>
    <div className="ll-overflow" aria-hidden="true">
      <div className="ll-track">{SHARES.map(([n, p], i) => <span key={n} className={`ll-seg ll-seg-${i}`} style={{ width: `${(p / 150) * 100}%` }}>{n} {p}%</span>)}</div>
      <i className="ll-whole" style={{ left: `${(100 / 150) * 100}%` }}><span>100% = the whole project</span></i>
    </div>
    {print ? <p>Total: ________ %</p> : <div className="ll-row"><Reveal shown={shown} onClick={() => setShown(!shown)}>Add them up</Reveal>
      {shown && <span role="status">140%! That’s more than the whole project.</span>}</div>}
  </div>;
}

/* ───────── Eight words, eight memes ───────── */
function Words({ words, print }: { words: NonNullable<Lab["words"]>; print?: boolean }) {
  const [i, setI] = useState(0);
  if (print) return <dl className="lx-words">{words.map((w) => <div key={w.word}><dt>{w.word}</dt><dd>{w.meaning}<span className="lx-eg">“{w.example}”</span></dd></div>)}</dl>;
  const w = words[i];
  return <div className="ll-words">
    <div className="ll-word-list" role="group" aria-label="Lesson words: tap to see the meaning and meme">
      {words.map((x, k) => <button key={x.word} aria-pressed={k === i} onClick={() => setI(k)}>{x.word}</button>)}
    </div>
    <div className="ll-word-card" aria-live="polite">
      <h3>{w.word}</h3>
      <p>{w.meaning}</p>
      <p className="lx-eg">“{w.example}”</p>
      <figure className="ll-word-meme">
        <picture><source media="(prefers-reduced-motion: reduce)" srcSet={w.meme.still} /><img src={w.meme.src} alt={w.meme.alt} /></picture>
        <figcaption>{w.meme.caption} <a href={w.meme.source} target="_blank" rel="noreferrer">{w.meme.credit}</a></figcaption>
      </figure>
    </div>
  </div>;
}

/* ───────── The success iceberg ───────── */
const SEEN = ["The trophy", "Hours of practice"];
const HIDDEN = ["A coach who gave extra time", "Someone who lent equipment", "Being the right age at the right time", "Failed attempts nobody saw", "A teammate’s perfect pass", "Staying healthy", "Someone who drove them to training", "A lucky break"];
function Iceberg({ print }: { print?: boolean }) {
  const [k, setK] = useState(0);
  return <div className="ll-ice-wrap">
    <div className="ll-ice">
      <div className="ll-ice-sky"><span className="ll-ice-label">What people see</span><ul className="ll-ice-tip">{SEEN.map((t) => <li key={t}>{t}</li>)}</ul></div>
      <div className="ll-ice-water"><span className="ll-ice-label">What people don’t see</span>
        <ul className="ll-ice-body">{HIDDEN.map((t, i) => print ? <li key={t} className="is-hidden">__________</li> : i < k ? <li key={t}>{t}</li> : <li key={t} className="is-hidden" aria-label="Hidden card">?</li>)}</ul>
      </div>
    </div>
    {!print && <button className="lx-reveal" onClick={() => setK(k + 1)} disabled={k >= HIDDEN.length}><Eye size={18} /> Reveal one more</button>}
  </div>;
}

/* ───────── A head start that grows (invented numbers) ───────── */
function Loop({ print }: { print?: boolean }) {
  const [n, setN] = useState(print ? SEASONS : 1), [rotate, setRotate] = useState(false);
  const rows = seasons(rotate).slice(0, n);
  return <div className="ll-loopviz">
    <p className="ll-legend"><span className="ll-key-j">Jonas, born in January</span> <span className="ll-key-d">Dana, born in December</span></p>
    <div className="ll-seasons">
      {rows.map(([j, d], i) => <div key={i} className="ll-season">
        <b>Season {i + 1}</b>
        <span className="ll-pair">
          <span className="ll-bar ll-j"><i style={{ width: `${(j / 80) * 100}%` }} aria-hidden="true" /><b>{j}</b></span>
          <span className="ll-bar ll-d"><i style={{ width: `${(d / 80) * 100}%` }} aria-hidden="true" /><b>{d}</b></span>
        </span>
        <span className="ll-gapnum">gap {j - d}</span>
      </div>)}
    </div>
    {!print && <div className="ll-row">
      <button className="lx-reveal" onClick={() => setN(n + 1)} disabled={n >= SEASONS}>Next season ▶</button>
      <label className="ll-switch"><input type="checkbox" checked={rotate} onChange={(e) => setRotate(e.target.checked)} /> Coach rotates who gets picked</label>
    </div>}
    <Note>The child who gets picked gets more practice and coaching. Invented numbers.</Note>
  </div>;
}

/* ───────── Close race: six good candidates, two places ───────── */
function Race({ print }: { print?: boolean }) {
  const [luck, setLuck] = useState(false);
  const rows = rank(REFERENCE, luck ? 0.05 : 0);
  return <div className="ll-race">
    <p className="lx-instruction">{luck ? "Now luck counts a tiny bit (5%)." : "Only skill counts. The top two get the places."}</p>
    <ol className="ll-race-list">{rows.map((r) => <li key={r.id} className={r.rank <= PLACES ? "is-in" : ""}>
      <b className="ll-race-id">{r.id}</b>
      <span className="ll-bar ll-skill"><i style={{ width: `${r.skill}%` }} aria-hidden="true" /><b>skill {r.skill}</b></span>
      {luck && <span className="ll-luck-chip">luck {r.luck}</span>}
      <span className="ll-race-score">{luck ? show(r.score) : r.skill}</span>
      {r.rank <= PLACES && <span className="ll-badge">✓ place {r.rank}</span>}
    </li>)}</ol>
    {!print && <div className="ll-row">
      <button className="lx-reveal" aria-pressed={luck} onClick={() => setLuck(!luck)}>{luck ? "Back to skill only" : "Add 5% luck"}</button>
      {luck && <span role="status">A has the most skill but misses out. D gets in.</span>}
    </div>}
    <Note>Invented candidates, like the video’s made-up model. Not how NASA really chooses.</Note>
  </div>;
}

/* ───────── The highlight feed (24 invented bands) ───────── */
const WINNERS: Record<number, string> = { 7: "🎉 Signed by a record label!", 19: "🏆 Won the national final!" };
const FATES = ["practised 3 years · split up", "great demo · nobody heard it", "singer got ill before the audition", "still plays for fun", "moved to another city", "lost the final by one vote", "chose to study instead", "couldn’t travel to the auditions", "played to empty rooms", "drummer joined another band", "same songs, a different judge"];
function Feed({ print }: { print?: boolean }) {
  const [all, setAll] = useState(false);
  let f = 0;
  return <div className="ll-feed">
    <p className="lx-instruction">{all ? "Everyone who started a band this year." : "Your feed this year. Is starting a band easy?"}</p>
    {!all && <div className="ll-posts">{Object.entries(WINNERS).map(([n, t]) => <article key={n} className="ll-post"><b>Band {n}</b><p>{t}</p><small>♥ 12.4k · “Hard work pays off!”</small></article>)}</div>}
    {all && <ul className="ll-crowd" aria-label="All 24 bands">{Array.from({ length: 24 }, (_, i) => i + 1).map((n) => WINNERS[n]
      ? <li key={n} className="is-win"><b>Band {n}</b> {WINNERS[n]}</li>
      : <li key={n}><b>Band {n}</b> {FATES[f++ % FATES.length]}</li>)}</ul>}
    {print ? <p>How many bands do you think tried? ______</p>
      : <div className="ll-row"><Reveal shown={all} onClick={() => setAll(!all)}>Show everyone who tried</Reveal>{all && <span role="status">2 of 24 made the feed.</span>}</div>}
  </div>;
}

/* ───────── Stand on the line (opinions, never scored) ───────── */
const STATEMENTS = ["If you work hard enough, you will succeed.", "Talent matters more than practice.", "Successful people should help others get a chance."];
const STOPS = ["Disagree", "Not sure", "Agree"];
function Line({ print }: { print?: boolean }) {
  const [i, setI] = useState(0);
  if (print) return <ol className="ll-prompts">{STATEMENTS.map((t) => <li key={t}>{t} Disagree ☐ Not sure ☐ Agree ☐</li>)}</ol>;
  return <div className="ll-line">
    <p className="ll-statement" aria-live="polite">“{STATEMENTS[i]}”</p>
    <div className="ll-track-line" aria-hidden="true">{STOPS.map((s) => <span key={s}><small>{s}</small></span>)}</div>
    <div className="ll-row">
      {i < STATEMENTS.length - 1 && <button className="lx-reveal" onClick={() => setI(i + 1)}>Next statement →</button>}
      <span className="ll-note">{i + 1} of {STATEMENTS.length} · Ask one person from each end: why?</span>
    </div>
  </div>;
}
