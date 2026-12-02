import { useState } from "react";
import { arrangements, drawRound, makeDeck } from "./math";
import { Feedback, Hint, Talk, whole, type Completion } from "./ui";
type Player = { slots: number[]; answer: string; checked: boolean; message: string };
const players = (): Player[] => [0, 1].map(() => ({ slots: [], answer: "", checked: false, message: "Choose a tens card, then a ones card." }));

export default function War({ onDone }: { onDone: Completion }) {
  const [deal, setDeal] = useState(() => drawRound(makeDeck())), [p, setP] = useState(players), [scores, setScores] = useState([0, 0]), [pot, setPot] = useState(0), [settled, setSettled] = useState(false), [message, setMessage] = useState("Estimate before calculating. Each player uses all three of their own cards once."), [confirm, setConfirm] = useState(false);
  const result = (i: number, state = p) => arrangements(deal.cards.slice(i * 3, i * 3 + 3)).find(a => a.indices[0] === state[i].slots[0] && a.indices[1] === state[i].slots[1]);
  function patch(i: number, change: Partial<Player>) { setP(old => old.map((x, j) => i === j ? { ...x, ...change } : x)); }
  function check(i: number) {
    const r = result(i);
    if (!r) { patch(i, { message: "Choose the tens and ones cards first. The remaining card is the multiplier." }); return; }
    if (whole(p[i].answer) !== r.product) { patch(i, { message: "Not yet. Split the two-digit number into tens and ones; add the two partial products." }); return; }
    const next = p.map((x, j) => i === j ? { ...x, checked: true, message: "Correct. Your arrangement is locked for this round." } : x); setP(next);
    if (next.every(x => x.checked) && !settled) {
      const a = result(0, next)!.product, b = result(1, next)!.product; setSettled(true); onDone("war");
      if (a === b) { setPot(pot + 6); setMessage(`Tie at ${a}. Six cards join the pot. The next winner takes the pot too.`); }
      else { const winner = a > b ? 0 : 1, won = pot + 6; setScores(old => old.map((s, j) => j === winner ? s + won : s)); setPot(0); setMessage(`Player ${winner ? "B" : "A"} wins ${won} cards. Now inspect the arrangements: did you find your maximum?`); }
    }
  }
  function nextRound() { setDeal(drawRound(deal.remaining)); setP(players()); setSettled(false); setMessage("New deal. Estimate, arrange, calculate, explain."); }
  return <>
    <p className="mh-eyebrow">02 / card battle · 10 min</p><h2>Multiplication War. Extreme edition.</h2><p>Tap two cards in order to build a two-digit number. Multiply by the remaining card. Write your calculation before checking. Highest correctly calculated product wins all six cards.</p>
    <div className="mh-score-strip"><span>Player A <b>{scores[0]} cards</b></span><span>Player B <b>{scores[1]} cards</b></span><span>Tie pot <b>{pot}</b></span><span>Undealt <b>{deal.remaining.length}</b></span></div>
    <div className="mh-player-grid">{p.map((player, i) => {
      const hand = deal.cards.slice(i * 3, i * 3 + 3), r = result(i), all = arrangements(hand), best = Math.max(...all.map(a => a.product));
      return <section className="mh-player" key={i} aria-label={`Player ${i ? "B" : "A"}`}>
        <h3>Player {i ? "B" : "A"}</h3><div className="mh-cards">{hand.map((card, j) => <button key={j} disabled={player.checked || player.slots.includes(j) || player.slots.length === 2} aria-label={`Card ${j + 1}: ${card}`} onClick={() => patch(i, { slots: [...player.slots, j], message: player.slots.length ? "Your multiplier is the remaining card. Calculate your product." : "Tens chosen. Now choose the ones card." })}><strong>{card}</strong><small>{player.slots[0] === j ? "TENS" : player.slots[1] === j ? "ONES" : player.slots.length === 2 ? "MULTIPLIER" : "CHOOSE"}</small></button>)}</div>
        <p className="mh-equation" aria-label={`Player ${i ? "B" : "A"} expression`}>{r ? `${r.number} × ${r.factor}` : `${player.slots[0] !== undefined ? hand[player.slots[0]] : "□"}□ × □`}{player.checked ? ` = ${r!.product}` : " = ?"}</p>
        <button className="mh-text-button" disabled={player.checked} onClick={() => patch(i, { slots: [], answer: "", message: "Choose a new arrangement." })}>Clear arrangement</button>
        <form className="mh-answer" onSubmit={e => { e.preventDefault(); check(i); }}><label>Your product<input aria-label={`Player ${i ? "B" : "A"} product`} inputMode="numeric" value={player.answer} disabled={player.checked} onChange={e => patch(i, { answer: e.target.value })} /></label><button disabled={player.checked}>Check Player {i ? "B" : "A"}</button></form><p className="mh-small" role="status">{player.message}</p>
        {settled && <details className="mh-hint"><summary>Compare all six arrangements</summary><p>Maximum possible: <b>{best}</b>. Your choice: <b>{r!.product}</b>.</p><div className="mh-bars">{all.map((a, k) => <div key={k}><span>{a.number} × {a.factor} = {a.product}</span><i style={{ width: `${100 * a.product / best}%` }} /></div>)}</div></details>}
      </section>;
    })}</div>
    <Feedback>{message}</Feedback>{settled && (deal.remaining.length >= 6 ? <button onClick={nextRound}>Deal next round</button> : <p className="mh-success">Deck complete. {pot ? `${pot} tied cards remain unclaimed; record a shared pot rather than inventing a winner.` : "All 36 cards have been awarded."}</p>)}
    <Hint>With 4, 7 and 8, compare 74 × 8 with 84 × 7. The largest-looking two-digit number does not always make the largest product. Use only 1–9 cards: four copies of each; remove face cards and tens, and count aces as 1.</Hint>
    <Talk>What matters more: the tens digit or the multiplier? Test your claim with two arrangements.</Talk>
    <div className="mh-controls">{confirm ? <><span>Start a new deck and clear this card battle?</span><button onClick={() => { setDeal(drawRound(makeDeck())); setP(players()); setScores([0, 0]); setPot(0); setSettled(false); setConfirm(false); setMessage("New 36-card deck ready."); }}>Yes, new deck</button><button className="mh-secondary" onClick={() => setConfirm(false)}>Cancel</button></> : <button className="mh-secondary" onClick={() => setConfirm(true)}>New deck</button>}</div>
  </>;
}
