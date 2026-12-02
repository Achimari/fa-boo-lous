import { useState } from "react";
import { equationText, initialEquation, isolated, LINEAR_TASKS, operate, parseRational, equal, solveLinear, format, type LinearId, type Operation } from "./math";
import { BalanceModel } from "./Models";
import { Feedback, Hint, NumberAnswer, Talk, type Completion } from "./ui";

export default function Balance({ onDone }: { onDone: Completion }) {
  const [id, setId] = useState<LinearId>("brackets"), [history, setHistory] = useState(() => [initialEquation("brackets")]), [expanded, setExpanded] = useState(false), [op, setOp] = useState<Operation>("x"), [amount, setAmount] = useState("-3"), [probe, setProbe] = useState(0), [message, setMessage] = useState("First expand the brackets. Then perform equivalent operations on both sides.");
  const task = LINEAR_TASKS.find(t => t.id === id)!, e = history.at(-1)!;
  function select(next: LinearId) { setId(next); setHistory([initialEquation(next)]); setExpanded(false); setProbe(0); setMessage("New equation. Expand, isolate x, then check your exact value."); }
  return <>
    <div className="mh-controls">{LINEAR_TASKS.map(t => <button className="mh-secondary" key={t.id} aria-pressed={id === t.id} onClick={() => select(t.id)}>{t.label}</button>)}</div>
    <div className="mh-original">{task.original}</div><p>Distribute over every term, including minus signs. Keep the two sides equivalent at every move.</p>
    {!expanded ? <button onClick={() => { setExpanded(true); setMessage(`Expanded: ${task.expansion}. Now choose operations that isolate x.`); }}>Expand brackets</button> : <>
      <div className="mh-equation mh-exact" aria-label="Current equivalent equation">{equationText(e)}</div>
      <form className="mh-controls" onSubmit={event => { event.preventDefault(); const q = parseRational(amount); if (!q) { setMessage("Enter an integer, decimal or fraction, for example −3, 0.5 or 1/2."); return; } try { const next = operate(e, op, q); setHistory([...history, next]); setMessage(`${equationText(next)}. ${isolated(next) ? "x is isolated. Submit its exact value." : "The same valid operation was applied to both sides."}`); } catch (error) { setMessage(error instanceof Error ? error.message : "That operation is not available."); } }}>
        <label>Operation<select aria-label="Operation" value={op} onChange={ev => setOp(ev.target.value as Operation)}><option value="x">Add this many x to both sides</option><option value="constant">Add this number to both sides</option><option value="multiply">Multiply both sides by</option><option value="divide">Divide both sides by</option></select></label><label>Amount<input aria-label="Operation amount" value={amount} onChange={ev => setAmount(ev.target.value)} autoComplete="off" /></label><button>Apply to both sides</button>
      </form><p className="mh-small">To subtract, add a negative amount. Fractions stay exact; zero cannot multiply or divide the whole equation.</p><button className="mh-secondary" disabled={history.length < 2} onClick={() => { setHistory(history.slice(0, -1)); setMessage("Last operation undone."); }}>Undo algebra move</button>
      <ol className="mh-history">{history.map((state, i) => <li key={i}>{equationText(state)}</li>)}</ol>
    </>}
    <div className="mh-two"><BalanceModel equation={e} probe={probe} /><div><label>Try a value of x: {probe}<input aria-label="Balance trial x" type="range" min="-12" max="24" step="0.25" value={probe} onChange={ev => setProbe(Number(ev.target.value))} /></label><p>The beam compares the two expression values at your trial x. Equal values suggest a solution. Use algebra to prove it exactly.</p><NumberAnswer key={id} label="Your exact x" onCheck={raw => { const q = parseRational(raw), solution = solveLinear(initialEquation(id)); if (!q || !solution || !equal(q, solution)) setMessage("Not yet. Substitute into the original equation and check both sides."); else if (!expanded || !isolated(e)) setMessage("That value works. Now use equivalent operations to isolate x; a guessed value alone does not complete this challenge."); else { onDone(`linear-${id}`); setMessage(`Solved exactly: x = ${format(solution)}. Your equivalent operations preserve the original solution.`); } }} /></div></div>
    <Feedback>{message}</Feedback><Hint>{task.hint}</Hint><Talk>Why is doing the same valid operation to both sides essential? What information would multiplying the equation by zero destroy?</Talk>
  </>;
}
