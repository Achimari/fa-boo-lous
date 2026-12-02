/**
 * Numbers behind the Luck & Success pictures. All invented classroom examples.
 * Close race: score = (1 − w) × skill + w × luck, w a fraction (5% → 0.05). The video's made-up model, NOT NASA's scoring.
 */
export type Candidate = { id: string; skill: number; luck: number };
export type Ranked = Candidate & { score: number; rank: number };

export const REFERENCE: readonly Candidate[] = Object.freeze([
  { id: "A", skill: 98, luck: 10 },
  { id: "B", skill: 97, luck: 90 },
  { id: "C", skill: 96, luck: 50 },
  { id: "D", skill: 95, luck: 100 },
  { id: "E", skill: 94, luck: 20 },
  { id: "F", skill: 93, luck: 80 },
]);
export const PLACES = 2;

export const score = (c: Candidate, w: number) => (1 - w) * c.skill + w * c.luck;
/** Highest score first at full precision; exact ties go to the earlier letter. */
export const rank = (cands: readonly Candidate[], w: number): Ranked[] =>
  cands.map((c) => ({ ...c, score: score(c, w) })).sort((a, b) => b.score - a.score || a.id.localeCompare(b.id)).map((c, i) => ({ ...c, rank: i + 1 }));
/** Two decimals for display: 96.65, 93.60. */
export const show = (n: number) => n.toFixed(2);

/**
 * “A head start that grows”: Jonas starts at 52, Dana at 50. Each season the higher one is picked
 * and gains 6 (practice + coaching), the other gains 3. If the coach rotates, both gain 4.5.
 */
export const SEASONS = 5;
export function seasons(rotate: boolean) {
  const out: [number, number][] = [[52, 50]];
  for (let i = 1; i < SEASONS; i++) {
    const [j, d] = out[i - 1];
    out.push(rotate ? [j + 4.5, d + 4.5] : j >= d ? [j + 6, d + 3] : [j + 3, d + 6]);
  }
  return out;
}
