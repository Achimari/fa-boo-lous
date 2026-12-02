import { useState } from "react";
import { Feedback, NumberAnswer, Talk, whole, type Completion } from "./ui";

export default function Area({ onDone }: { onDone: Completion }) {
  const [a, setA] = useState(24), [b, setB] = useState(38), [revealed, setRevealed] = useState<number[]>([]), [message, setMessage] = useState("Split each factor into tens and ones. Tap a region's calculation to reveal its partial product.");
  const xs = [a - a % 10, a % 10], ys = [b - b % 10, b % 10];
  const parts = ys.flatMap((y, j) => xs.map((x, i) => ({ x, y, i, j, area: x * y }))).filter(p => p.x && p.y);
  function change(v: number, setter: (v: number) => void) { setter(v); setRevealed([]); setMessage("New rectangle. Estimate its area before revealing the regions."); }
  return <>
    <p className="mh-eyebrow">03 / multiplication engine · 8 min</p><h2>Make the calculation visible.</h2><p>The rectangle's area is {a} × {b}. Move the sliders and watch the four partial products change. The shapes are proportional; the calculation labels sit below so small regions stay readable.</p>
    <div className="mh-controls"><label>First factor: {a}<input aria-label="First factor" type="range" min="12" max="99" value={a} onChange={e => change(Number(e.target.value), setA)} /></label><label>Second factor: {b}<input aria-label="Second factor" type="range" min="12" max="99" value={b} onChange={e => change(Number(e.target.value), setB)} /></label><button className="mh-secondary" onClick={() => { setA(24); setB(38); setRevealed([]); }}>Concert model: 24 × 38</button></div>
    <div className="mh-two"><svg className="mh-diagram" viewBox="0 0 600 390" role="img" aria-label={`Area model: ${a} by ${b}, split into ${xs.join(" and ")} by ${ys.join(" and ")}.`}>
      <text x="290" y="25" textAnchor="middle">{a} = {xs[0]} + {xs[1]}</text><text x="15" y="195" transform="rotate(-90 15 195)" textAnchor="middle">{b} = {ys[0]} + {ys[1]}</text>
      {parts.map((p, k) => <rect key={k} x={60 + (p.i ? 480 * xs[0] / a : 0)} y={50 + (p.j ? 290 * ys[0] / b : 0)} width={480 * p.x / a} height={290 * p.y / b} fill={["#bee1eb", "#ffd399", "#dfd1ee", "#baddac"][p.j * 2 + p.i]} stroke="#23353a" strokeWidth="2" />)}
      <text x="60" y="370">Area = sum of all nonzero regions</text>
    </svg><div className="mh-partials">{parts.map((p, k) => <button key={k} className={`mh-partial mh-part-${p.j * 2 + p.i}`} aria-expanded={revealed.includes(k)} onClick={() => setRevealed(old => old.includes(k) ? old.filter(i => i !== k) : [...old, k])}><span>{p.x} × {p.y}</span><strong>{revealed.includes(k) ? p.area : "?"}</strong></button>)}</div></div>
    <NumberAnswer key={`${a}-${b}`} label="Total area" onCheck={s => { if (whole(s) === a * b) { onDone("area"); setMessage(`Correct: ${a} × ${b} = ${a * b}. The partial products recombine to the same total.`); } else setMessage("Not yet. Find each coloured region's area, then add the partial products."); }} />
    <Feedback>{message}</Feedback><Talk>How does {a}({ys[0]} + {ys[1]}) explain the same area? What changes if one factor ends in zero?</Talk>
  </>;
}
