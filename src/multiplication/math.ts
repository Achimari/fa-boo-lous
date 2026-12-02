export type Cue = "number" | "whizz" | "bang" | "both";
export function classify(n: number, a: number, b: number): Cue {
  return n % a === 0 && n % b === 0 ? "both" : n % a === 0 ? "whizz" : n % b === 0 ? "bang" : "number";
}
export const commonMultiples = (a: number, b: number, limit = 60) => Array.from({ length: limit }, (_, i) => i + 1).filter(n => classify(n, a, b) === "both");
export function arrangements(cards: number[]) {
  const out: { number: number; factor: number; product: number; indices: number[] }[] = [];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (i !== j) {
    const k = 3 - i - j, number = 10 * cards[i] + cards[j];
    out.push({ number, factor: cards[k], product: number * cards[k], indices: [i, j, k] });
  }
  return out;
}
export function makeDeck(random = Math.random) {
  const cards = Array.from({ length: 36 }, (_, i) => i % 9 + 1);
  for (let i = cards.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [cards[i], cards[j]] = [cards[j], cards[i]]; }
  return cards;
}
export const drawRound = (deck: number[]) => deck.length < 6 ? { cards: [], remaining: [...deck] } : { cards: deck.slice(0, 6), remaining: deck.slice(6) };
export function missingProducts() {
  const out: { a: number; b: number; unitsRow: number; tensRow: number; total: number }[] = [];
  for (let a = 14; a <= 94; a += 10) for (let b = 30; b <= 39; b++) {
    const unitsRow = a * (b % 10), tensRow = a * 30, total = a * b;
    if (/^4\d6$/.test(String(unitsRow)) && /^1\d20$/.test(String(tensRow)) && /^21\d6$/.test(String(total))) out.push({ a, b, unitsRow, tensRow, total });
  }
  return out;
}
export const riddleCandidates = () => Array.from({ length: 90 }, (_, i) => i + 10).filter(n => n % 9 === 0 && Math.floor(n / 10) * (n % 10) === 18 && Math.floor(n / 10) < n % 10);
export const VAULT_CODE = "9556";
export function vaultDigit(clue: number, answer: number) {
  return [Math.floor(answer / 100) % 10, Math.floor(answer / 10) % 10, answer % 10, answer % 10][clue];
}

/** Exact fractions for algebra, with bounded integer arithmetic. No expression evaluation. */
export type Rational = { n: number; d: number };
const gcd = (a: number, b: number): number => b ? gcd(b, a % b) : a;
export function rational(n: number, d = 1): Rational {
  if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d) || d === 0) throw new RangeError("Use smaller numbers and a nonzero denominator.");
  const g = gcd(Math.abs(n), Math.abs(d)), sign = d < 0 ? -1 : 1;
  return { n: sign * n / g, d: Math.abs(d) / g };
}
export const add = (a: Rational, b: Rational) => rational(a.n * b.d + b.n * a.d, a.d * b.d);
export const multiply = (a: Rational, b: Rational) => rational(a.n * b.n, a.d * b.d);
export const negative = (a: Rational) => rational(-a.n, a.d);
export const divide = (a: Rational, b: Rational) => multiply(a, rational(b.d, b.n));
export const equal = (a: Rational, b: Rational) => a.n === b.n && a.d === b.d;
export const value = (a: Rational) => a.n / a.d;
export const format = (a: Rational) => a.d === 1 ? String(a.n) : `${a.n}/${a.d}`;
export function parseRational(raw: string): Rational | null {
  const s = raw.trim().replaceAll("−", "-");
  if (s.length > 14) return null;
  const bounded = (q: Rational) => Math.abs(q.n) <= 1_000_000 && q.d <= 1_000_000 ? q : null;
  try {
    if (/^[+-]?\d+(\/[+-]?\d+)?$/.test(s)) { const [n, d = "1"] = s.split("/"); return bounded(rational(Number(n), Number(d))); }
    if (/^[+-]?\d+\.\d{1,6}$/.test(s)) { const digits = s.split(".")[1].length; return bounded(rational(Math.round(Number(s) * 10 ** digits), 10 ** digits)); }
  } catch { return null; }
  return null;
}
export type Linear = { a: Rational; b: Rational; c: Rational; d: Rational };
export type LinearId = "brackets" | "fraction" | "expert";
export const LINEAR_TASKS: { id: LinearId; label: string; original: string; expansion: string; hint: string }[] = [
  { id: "brackets", label: "Brackets", original: "4(x + 3) = 3x + 31", expansion: "4x + 12 = 3x + 31", hint: "Subtract 3x from both sides. Then subtract 12." },
  { id: "fraction", label: "Fraction challenge", original: "3(2x − 5)/4 = (x + 7)/2", expansion: "(3/2)x − 15/4 = (1/2)x + 7/2", hint: "Multiply both sides by 4 first. After collecting terms: 4x = 29." },
  { id: "expert", label: "Double brackets", original: "5(2x − 3) − 2(x + 4) = 3(x + 7) + 6", expansion: "8x − 23 = 3x + 27", hint: "Distribute the minus sign: −2(x + 4) = −2x − 8. Collect x terms on one side." },
];
export function initialEquation(id: LinearId): Linear {
  const numbers = id === "fraction" ? [rational(3, 2), rational(-15, 4), rational(1, 2), rational(7, 2)] : (id === "expert" ? [8, -23, 3, 27] : [4, 12, 3, 31]).map(n => rational(n));
  return { a: numbers[0], b: numbers[1], c: numbers[2], d: numbers[3] };
}
export function solveLinear(e: Linear): Rational | null {
  const coefficient = add(e.a, negative(e.c));
  return coefficient.n ? divide(add(e.d, negative(e.b)), coefficient) : null;
}
export type Operation = "x" | "constant" | "multiply" | "divide";
export function operate(e: Linear, operation: Operation, amount: Rational): Linear {
  if ((operation === "multiply" || operation === "divide") && amount.n === 0) throw new RangeError("Use a nonzero number: multiplying by zero loses the equation; dividing by zero is undefined.");
  if (operation === "x") return { ...e, a: add(e.a, amount), c: add(e.c, amount) };
  if (operation === "constant") return { ...e, b: add(e.b, amount), d: add(e.d, amount) };
  const factor = operation === "divide" ? rational(amount.d, amount.n) : amount;
  return { a: multiply(e.a, factor), b: multiply(e.b, factor), c: multiply(e.c, factor), d: multiply(e.d, factor) };
}
export function sideText(a: Rational, b: Rational) {
  const x = a.n === 0 ? "" : `${a.n === a.d ? "" : a.n === -a.d ? "−" : format(a)}x`;
  return x ? b.n ? `${x} ${b.n < 0 ? "−" : "+"} ${format(rational(Math.abs(b.n), b.d))}` : x : format(b);
}
export const equationText = (e: Linear) => `${sideText(e.a, e.b)} = ${sideText(e.c, e.d)}`;
export const isolated = (e: Linear) => (e.a.n === e.a.d && e.b.n === 0 && e.c.n === 0) || (e.c.n === e.c.d && e.d.n === 0 && e.a.n === 0);
export const QUADRATICS = { core: { a: 1, b: -7, c: 12, text: "x² − 7x + 12 = 0" }, expert: { a: 2, b: -7, c: 3, text: "2x² − 7x + 3 = 0" } };
export function quadraticCorrect(id: keyof typeof QUADRATICS, r: Rational, s: Rational) {
  const { a, b, c } = QUADRATICS[id];
  return equal(multiply(rational(-a), add(r, s)), rational(b)) && equal(multiply(rational(a), multiply(r, s)), rational(c));
}
export const systemCorrect = (x: Rational, y: Rational) => equal(add(multiply(rational(3), x), multiply(rational(2), y)), rational(23)) && equal(add(multiply(rational(2), x), negative(y)), rational(6));
export const combineRows = (k: Rational) => ({ x: add(rational(3), multiply(rational(2), k)), y: add(rational(2), negative(k)), total: add(rational(23), multiply(rational(6), k)) });
