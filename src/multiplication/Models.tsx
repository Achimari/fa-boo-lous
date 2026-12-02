import { useId } from "react";
import { value, type Linear } from "./math";
export type Curve = { label: string; fn: (x: number) => number; color: string; dashed?: boolean };

export function Graph({ curves, points = [], label, xmin = -1, xmax = 10, ymin = -3, ymax = 16 }: { curves: Curve[]; points?: { x: number; y: number; label: string }[]; label: string; xmin?: number; xmax?: number; ymin?: number; ymax?: number }) {
  const id = useId().replace(/[^a-z0-9]/gi, "");
  const px = (x: number) => 48 + 520 * (x - xmin) / (xmax - xmin), py = (y: number) => 310 - 280 * (y - ymin) / (ymax - ymin);
  const ticks = (lo: number, hi: number, step: number) => Array.from({ length: Math.floor((hi - lo) / step) + 1 }, (_, i) => lo + i * step);
  return <div className="mh-graph"><svg className="mh-diagram" viewBox="0 0 600 355" role="img" aria-label={label}><desc>Solid and dashed curves are labelled below. Axes have numerical labels. An accessible value table follows.</desc><defs><clipPath id={id}><rect x="48" y="30" width="520" height="280" /></clipPath></defs>
    {ticks(xmin, xmax, 1).map(x => <g key={x}><line x1={px(x)} x2={px(x)} y1="30" y2="310" stroke="#d3dddf" /><text x={px(x)} y="332" textAnchor="middle">{x}</text></g>)}
    {ticks(ymin, ymax, 2).map(y => <g key={y}><line x1="48" x2="568" y1={py(y)} y2={py(y)} stroke="#d3dddf" /><text x="36" y={py(y) + 5} textAnchor="end">{y}</text></g>)}
    <line x1="48" x2="568" y1={py(0)} y2={py(0)} stroke="#25383e" strokeWidth="2" /><line x1={px(0)} x2={px(0)} y1="30" y2="310" stroke="#25383e" strokeWidth="2" />
    {!ticks(ymin, ymax, 2).includes(0) && <text x="36" y={py(0) + 5} textAnchor="end">0</text>}
    <g clipPath={`url(#${id})`}>{curves.map(c => <path key={c.label} d={Array.from({ length: 221 }, (_, i) => { const x = xmin + (xmax - xmin) * i / 220; return `${i ? "L" : "M"}${px(x)},${py(c.fn(x))}`; }).join(" ")} fill="none" stroke={c.color} strokeWidth="3" strokeDasharray={c.dashed ? "7 5" : undefined} />)}{points.filter(p => Number.isFinite(p.x) && Number.isFinite(p.y)).map((p, i) => <g key={i}><circle cx={px(p.x)} cy={py(p.y)} r="6" fill="#bd4725" stroke="white" strokeWidth="2" /><text x={px(p.x) + 9} y={py(p.y) - 9}>{p.label}</text></g>)}</g><text x="582" y={py(0) - 6}>x</text><text x={px(0) + 8} y="20">y</text></svg>
    <div className="mh-legend">{curves.map(c => <span key={c.label}><i style={{ borderColor: c.color, borderStyle: c.dashed ? "dashed" : "solid" }} />{c.label}{c.dashed ? " · dashed" : " · solid"}</span>)}</div>
    <details className="mh-hint"><summary>Read the graph as a value table</summary><div className="mh-table-scroll"><table><thead><tr><th>x</th>{curves.map(c => <th key={c.label}>{c.label}</th>)}</tr></thead><tbody>{ticks(Math.ceil(xmin), Math.floor(xmax), 1).map(x => <tr key={x}><th>{x}</th>{curves.map(c => <td key={c.label}>{Number(c.fn(x).toFixed(3))}</td>)}</tr>)}</tbody></table></div></details>
  </div>;
}

export function BalanceModel({ equation: e, probe }: { equation: Linear; probe: number }) {
  const left = value(e.a) * probe + value(e.b), right = value(e.c) * probe + value(e.d), angle = Math.max(-12, Math.min(12, -(left - right) / 3)), offset = 150 * Math.tan(angle * Math.PI / 180);
  const approx = (n: number) => Number(n.toFixed(3));
  return <svg className="mh-diagram mh-balance" viewBox="0 0 600 325" role="img" aria-label={`Trial x equals ${probe}. Left value approximately ${approx(left)}; right value approximately ${approx(right)}.`}><desc>This visual compares signed expression values at a trial x; it is not a physical mass simulation. Exact algebra appears above.</desc>
    <path d="M300 135 L250 295 L350 295 Z" fill="#dae2db" stroke="#28423c" strokeWidth="2" /><line x1="150" x2="450" y1="135" y2="135" transform={`rotate(${angle} 300 135)`} stroke="#28423c" strokeWidth="8" strokeLinecap="round" />
    {[{ x: 150, y: 135 - offset, v: left, name: "LEFT" }, { x: 450, y: 135 + offset, v: right, name: "RIGHT" }].map(p => <g key={p.name}><line x1={p.x} x2={p.x} y1={p.y} y2={p.y + 70} stroke="#28423c" strokeWidth="2" /><path d={`M${p.x - 72} ${p.y + 70} Q${p.x} ${p.y + 122} ${p.x + 72} ${p.y + 70} Z`} fill={p.name === "LEFT" ? "#bee1eb" : "#ffd399"} stroke="#28423c" strokeWidth="2" /><text x={p.x} y={p.y + 55} textAnchor="middle" fontSize="25">≈ {approx(p.v)}</text><text x={p.x} y={p.y + 130} textAnchor="middle">{p.name}</text></g>)}<text x="300" y="32" textAnchor="middle">Trial x = {probe} · {Math.abs(left - right) < 1e-8 ? "equal values" : "different values"}</text>
  </svg>;
}
