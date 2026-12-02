import { useState, type ReactNode } from "react";

export type Completion = (id: string) => void;
export function Feedback({ children }: { children: ReactNode }) { return <p className="mh-feedback" role="status">{children}</p>; }
export function NumberAnswer({ label, onCheck, button = "Check" }: { label: string; onCheck: (s: string) => void; button?: string }) {
  const [s, set] = useState("");
  return <form className="mh-answer" onSubmit={e => { e.preventDefault(); onCheck(s); }}><label>{label}<input value={s} onChange={e => set(e.target.value)} autoComplete="off" inputMode="decimal" /></label><button>{button}</button></form>;
}
export function Hint({ children }: { children: ReactNode }) { return <details className="mh-hint"><summary>Give me a hint</summary><div>{children}</div></details>; }
export function Talk({ children }: { children: ReactNode }) { return <aside className="mh-talk"><strong>Explain it.</strong> {children}</aside>; }
export const whole = (s: string) => /^\d+$/.test(s.trim()) && Number.isSafeInteger(Number(s)) ? Number(s.trim()) : null;
