import spec from "./spec.json";
export const levels = spec.levels;
export const icons = ["🧁", "🥐", "🧀", "🍿", "🥪", "🍍", "🥕", "🍕"];
export const objectives = [
  "Divide and round up whole packs",
  "Divide into equal groups",
  "Measure mass and divide",
  "Multiply and divide servings",
  "Plan purchases and calculate leftovers",
  "Match one-to-one and multiply mass",
  "Identify a shortage and round up",
  "Use fractions, multiply and distribute",
];
export type Difficulty = "easy" | "medium" | "hard";
export type RecordResult = {
  points: number;
  stars: number;
  attempts: number;
  hints: number;
};
export type Progress = {
  results: Record<string, RecordResult>;
  difficulty: Difficulty;
  sound: boolean;
  prices: number[];
  budgetWon: boolean;
};
export const initial: Progress = {
  results: {},
  difficulty: "medium",
  sound: false,
  prices: [3, 2, 5],
  budgetWon: false,
};
export function load(): Progress {
  try {
    const p = JSON.parse(localStorage.getItem("faboolous-v1") || "null");
    if (!p || !["easy", "medium", "hard"].includes(p.difficulty) || !p.results)
      return initial;
    const results = Object.fromEntries(
      Object.entries(p.results).filter(
        ([k, v]) =>
          /^[0-7]$/.test(k) &&
          !!v &&
          ["points", "stars", "attempts", "hints"].every((f) =>
            Number.isFinite((v as Record<string, number>)[f]),
          ),
      ),
    );
    return {
      ...initial,
      ...p,
      results,
      prices:
        Array.isArray(p.prices) &&
        p.prices.length === 3 &&
        p.prices.every((v: number) => Number.isFinite(v) && v >= 1 && v <= 20)
          ? p.prices
          : initial.prices,
    };
  } catch {
    return initial;
  }
}
export function parameters(i: number, practice = false) {
  const originals = [32, 36, 300, 24, 30, 24, 30, 5];
  const choices = [
    [25, 38, 49],
    [28, 40, 48],
    [180, 240, 360],
    [16, 32, 40],
    [20, 40, 50],
    [12, 18, 30],
    [29, 33, 36],
    [6, 10, 17],
  ];
  return practice ? choices[i][Math.floor(Math.random() * 3)] : originals[i];
}
export function expected(i: number, n: number, stage = 0) {
  return [
    Math.ceil(n / 12),
    n / 4,
    n / 15,
    Math.ceil(n / 8),
    n / 10,
    n * 15,
    Math.ceil(n / 7),
    Math.ceil(([5, 8, 13, 21][stage] * 2) / 8),
  ][i];
}
export function reward(attempts: number, hints: number) {
  return {
    points: (attempts > 1 ? 40 : hints ? 60 : 100) + (hints ? 0 : 20),
    stars: attempts > 1 ? 1 : hints ? 2 : 3,
  };
}
export function solutions(
  i: number,
  n: number,
  stage = 0,
  practice = false,
): string[] {
  const guests = practice ? n : [5, 8, 13, 21][stage];
  return [
    [
      `${n} ÷ 12 = ${Math.floor(n / 12)} remainder ${n % 12}.`,
      `Buy ${Math.ceil(n / 12)} whole packs: ${Math.ceil(n / 12) * 12} cakes.`,
      `${Math.ceil(n / 12) * 12 - n} cakes left after every guest gets one.`,
    ],
    [
      `${n} small rolls ÷ 4 pieces per large roll = ${n / 4} large rolls.`,
      `Check: ${n / 4} × 4 = ${n}. No pieces left over.`,
    ],
    [
      `${n}g ÷ 15g per cube = ${n / 15} cubes.`,
      `Check: ${n / 15} × 15g = ${n}g.`,
    ],
    [
      `${n} guests ÷ 8 servings = ${n / 8} packs.`,
      `Buy ${Math.ceil(n / 8)} packs. Spare servings: ${Math.ceil(n / 8) * 8 - n}.`,
    ],
    [
      `${n} ÷ 10 = ${n / 10} loaves.`,
      `35 ÷ 6 = 5 remainder 5, so buy 6 packs.`,
      `6 × 6 = 36 rolls; 36 − 35 = 1 left over.`,
    ],
    [
      `${n} chunks need ${n} matching cheese cubes.`,
      `${n} × 15g = ${n * 15}g of cheese.`,
    ],
    [
      `4 × 7 = 28 guests served. ${n} − 28 = ${n - 28} guests without carrots.`,
      `${n} ÷ 7 = ${(n / 7).toFixed(2)}. Round up to ${Math.ceil(n / 7)} packs.`,
      `${Math.ceil(n / 7) * 7 - n} spare servings.`,
    ],
    [
      `${guests} guests × 2 slices = ${guests * 2} slices.`,
      `${guests * 2} ÷ 8 = ${guests / 4}. Buy ${Math.ceil(guests / 4)} whole pizzas.`,
      `${Math.ceil(guests / 4) * 8 - guests * 2} slices left. Two slices are 2/8 = 1/4 of a pizza.`,
    ],
  ][i];
}
export function budgetPlan(guests: number, prices: number[]) {
  const quantities = [
    Math.ceil(guests / 12),
    Math.ceil(guests / 8),
    Math.ceil((guests * 2) / 8),
  ];
  return {
    quantities,
    cost: quantities.reduce((s, q, i) => s + q * prices[i], 0),
  };
}
