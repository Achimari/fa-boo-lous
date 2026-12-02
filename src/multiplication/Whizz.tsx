import { useState } from "react";
import { classify, commonMultiples, type Cue } from "./math";
import { Feedback, Talk, type Completion } from "./ui";

export default function Whizz({ onDone }: { onDone: Completion }) {
  const [a, setA] = useState(4), [b, setB] = useState(6), [n, setN] = useState(1), [streak, setStreak] = useState(0), [elimination, setElimination] = useState(true), [grid, setGrid] = useState(false), [feedback, setFeedback] = useState("Say it before you tap. Both triggers mean Whizz-Bang!");
  const limit = Math.max(72, a * b), common = commonMultiples(a, b, limit);
  function answer(cue: Cue) {
    const expected = classify(n, a, b);
    if (cue === expected) { setN(n + 1); setStreak(streak + 1); setFeedback(`${n}: ${expected === "both" ? "Whizz-Bang! Both divide it." : expected === "number" ? "Say the number." : expected === "whizz" ? `Whizz! A multiple of ${a}.` : `Bang! A multiple of ${b}.`} Next person!`); if (expected === "both") onDone("whizz"); }
    else { setFeedback(`${n} needs ${expected === "both" ? "WHIZZ-BANG: both triggers" : expected === "number" ? "the number itself" : expected.toUpperCase()}. ${elimination ? "Next person starts at 1; use your circle's sit-out rule." : "Try this number again."}`); if (elimination) { setN(1); setStreak(0); } }
  }
  return <>
    <p className="mh-eyebrow">01 / pulse check · 6 min</p><h2>Whizz. Bang. Think fast.</h2><p>Stand in a circle, or use a seated clap. Count in turns. Replace trigger multiples; jump or raise both hands for a common multiple.</p>
    <div className="mh-controls">{[[a, setA, "Whizz trigger"], [b, setB, "Bang trigger"]].map(([v, setter, label]) => <label key={String(label)}>{String(label)}<select aria-label={String(label)} value={v as number} onChange={e => { (setter as (n: number) => void)(Number(e.target.value)); setN(1); setStreak(0); }}>{Array.from({ length: 11 }, (_, i) => i + 2).map(x => <option key={x} disabled={x === (label === "Whizz trigger" ? b : a)}>{x}</option>)}</select></label>)}<label className="mh-check"><input type="checkbox" checked={elimination} onChange={e => setElimination(e.target.checked)} />Circle elimination: a miss restarts at 1</label></div>
    <div className="mh-pulse"><div><span>Current number</span><strong aria-label="Current number">{n}</strong><small>{streak} correct in this run</small></div><div className="mh-cues"><button onClick={() => answer("number")}>Say {n}</button><button onClick={() => answer("whizz")}>Whizz! <small>multiple of {a}</small></button><button onClick={() => answer("bang")}>Bang! <small>multiple of {b}</small></button><button onClick={() => answer("both")}>Whizz-Bang! <small>both · jump / hands up</small></button></div></div>
    <Feedback>{feedback}</Feedback><div className="mh-controls"><button className="mh-secondary" onClick={() => setGrid(!grid)} aria-expanded={grid}>{grid ? "Hide" : "Explore"} the multiples map</button><button className="mh-secondary" onClick={() => { setN(1); setStreak(0); setFeedback("New circle. Start at 1."); }}>Restart the count</button></div>
    {grid && <><div className="mh-legend"><span>W = Whizz</span><span>B = Bang</span><span>WB = both</span></div><div className="mh-multiples">{Array.from({ length: limit }, (_, i) => i + 1).map(x => { const c = classify(x, a, b); return <div key={x} className={c}><b>{x}</b><small>{c === "both" ? "WB" : c === "number" ? "·" : c === "whizz" ? "W" : "B"}</small></div>; })}</div><p>Common multiples up to {limit}: <b>{common.join(", ")}</b>. The first is the least common multiple.</p></>}
    <Talk>Why does {common[0]} trigger both words? Can you find a number that triggers neither?</Talk>
  </>;
}
