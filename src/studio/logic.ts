import type { Block, BudgetItem } from "./types";

type Budget = Extract<Block, { kind: "budget" }>;

/* ───────── Constrained choices ───────── */

/** Live budget: discounts and exclusions from current picks change what the remaining options cost or allow. */
export function budgetState(block: Budget, picked: string[], stretch = false) {
  const byId = (id: string) => block.items.find((i) => i.id === id);
  const valid = picked.filter((id) => byId(id));
  const budget = stretch && block.stretch ? block.stretch.budget : block.budget;
  const cost = (item: BudgetItem) => Math.max(0, item.cost - valid.reduce((sum, p) => sum + (p !== item.id ? byId(p)!.discounts?.[item.id] ?? 0 : 0), 0));
  const used = valid.reduce((sum, id) => sum + cost(byId(id)!), 0);
  const blockedBy = (item: BudgetItem) => valid.find((p) => p !== item.id && (byId(p)!.excludes?.includes(item.id) || item.excludes?.includes(p)));
  const reason = (item: BudgetItem): string | null => {
    if (valid.includes(item.id)) return null;
    const b = blockedBy(item);
    if (b) return `Not with ${byId(b)!.label}`;
    if (valid.length >= block.picks) return `You already have ${block.picks}`;
    if (used + cost(item) > budget) return `Needs ${cost(item)} ${block.unit}; ${budget - used} left`;
    return null;
  };
  const warnings = (block.limits ?? []).filter((l) => valid.filter((id) => byId(id)!.tags.includes(l.tag)).length > l.max).map((l) => l.warning);
  const gained = [...new Set(valid.flatMap((id) => byId(id)!.tags))];
  const sacrificed = [...new Set(block.items.flatMap((i) => i.tags))].filter((t) => !gained.includes(t));
  return { picked: valid, budget, used, left: budget - used, over: used > budget, full: valid.length === block.picks, cost, reason, warnings, gained, sacrificed };
}

/* ───────── "You versus the algorithm": a transparent classroom simulation ───────── */

export const STYLES = [
  { id: "neon", name: "Neon street", color: "#ff3d7f", posts: ["Glow laces", "Neon puffer", "Night-bus fit", "Reflective cap"] },
  { id: "thrift", name: "Vintage thrift", color: "#c08b4f", posts: ["Charity-shop jacket", "Grandad cardigan", "Patched jeans", "Old-school badge"] },
  { id: "sport", name: "Sporty", color: "#22a06b", posts: ["Matching tracksuit", "Trainer rotation", "Team shirt", "Running cap"] },
  { id: "minimal", name: "All black", color: "#2b2b2b", posts: ["Plain black tee", "Black-on-black", "One silver ring", "Clean white trainers"] },
  { id: "craft", name: "Handmade", color: "#7a5cff", posts: ["Knitted scarf", "Painted denim", "Beaded bracelet", "Upcycled tote"] },
  { id: "pastel", name: "Soft pastel", color: "#8fc8ff", posts: ["Mint hoodie", "Lilac socks", "Cloud print", "Peach bucket hat"] },
] as const;
export type StyleId = (typeof STYLES)[number]["id"];
export type FeedRule = "same" | "diverse";
export const FEED_SIZE = 6;

/**
 * Rule "same": every like doubles that style's weight; slots go to the heaviest styles (largest remainder, ties by list order).
 * Rule "diverse": the same weights, but no style may fill more than two slots.
 * Deterministic, so the class can predict and inspect it.
 */
export function feedOf(likes: Partial<Record<StyleId, number>>, rule: FeedRule): StyleId[] {
  const weights = STYLES.map((s) => 2 ** (likes[s.id] ?? 0));
  const total = weights.reduce((a, b) => a + b, 0);
  const cap = rule === "diverse" ? 2 : FEED_SIZE;
  const share = weights.map((w) => (w / total) * FEED_SIZE);
  const slots = share.map((x) => Math.min(cap, Math.floor(x)));
  const order = STYLES.map((_, i) => i).sort((a, b) => (share[b] - Math.floor(share[b])) - (share[a] - Math.floor(share[a])) || weights[b] - weights[a] || a - b);
  const byWeight = STYLES.map((_, i) => i).sort((a, b) => weights[b] - weights[a] || a - b);
  let left = FEED_SIZE - slots.reduce((a, b) => a + b, 0);
  for (const list of [order, byWeight, byWeight]) for (const i of list) if (left > 0 && slots[i] < cap) { slots[i]++; left--; }
  // Interleave so repeated styles are visible as repetition, not hidden in a block.
  const out: StyleId[] = [];
  for (let round = 0; out.length < FEED_SIZE; round++) for (const i of byWeight) if (slots[i] > round && out.length < FEED_SIZE) out.push(STYLES[i].id);
  return out;
}
export const variety = (feed: StyleId[]) => new Set(feed).size;

/* ───────── Weather desk ───────── */

export const SKIES = ["sunny", "cloudy", "fog", "rain", "snow", "storm"] as const;
export type Sky = (typeof SKIES)[number];
export const DIRS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"] as const;
export type Dir = (typeof DIRS)[number];
export type PlaceWeather = { sky: Sky; temp: number; wind: Dir; warning: boolean };
const DIR_NAME: Record<Dir, string> = { N: "north", NE: "north-east", E: "east", SE: "south-east", S: "south", SW: "south-west", W: "west", NW: "north-west" };
export const SKY_ICON: Record<Sky, string> = { sunny: "☀️", cloudy: "☁️", fog: "🌫️", rain: "🌧️", snow: "❄️", storm: "⛈️" };

export const degrees = (t: number) => t < 0 ? `minus ${-t} degrees` : `${t} degree${t === 1 ? "" : "s"}`;

/** Cue lines generated from the desk data, each labelled with the form it uses. */
export function cueLines(place: string, w: PlaceWeather): { text: string; form: string }[] {
  const sky: Record<Sky, { text: string; form: string }> = {
    sunny: { text: `In ${place}, it is sunny.`, form: "Present Simple: a state now" },
    cloudy: { text: `In ${place}, it is cloudy.`, form: "Present Simple: a state now (not an action)" },
    fog: { text: `In ${place}, it is foggy.`, form: "Present Simple: a state now" },
    rain: { text: `In ${place}, it is raining.`, form: "Present Continuous: an action now" },
    snow: { text: `In ${place}, it is snowing.`, form: "Present Continuous: an action now" },
    storm: { text: `A thunderstorm is moving over ${place}.`, form: "Present Continuous: an action now" },
  };
  const lines = [sky[w.sky], { text: `The temperature is ${w.temp}°C (${degrees(w.temp)}${w.temp < 0 ? ", below zero" : ""}).`, form: "Present Simple: a state now" },
    { text: `The wind is blowing from the ${DIR_NAME[w.wind]}.`, form: "Present Continuous: an action now" }];
  if (w.warning) lines.push({ text: `There is a weather warning for ${place}.`, form: "Present Simple: a fact now" });
  return lines;
}

/** Editor notes flag data that does not make sense together; they never grade the student. */
export function editorNotes(place: string, w: PlaceWeather): string[] {
  const notes: string[] = [];
  if (w.sky === "snow" && w.temp >= 4) notes.push(`Snow at ${w.temp}°C in ${place}? Snow usually needs temperatures near or below 0°C.`);
  if (w.sky === "rain" && w.temp <= -2) notes.push(`Rain at ${w.temp}°C in ${place}? Below zero, rain usually falls as snow or freezing rain.`);
  if (w.sky === "storm" && !w.warning) notes.push(`Thunderstorm in ${place}: add a warning and lightning advice.`);
  if (w.temp >= 30 && !w.warning) notes.push(`${w.temp}°C in ${place} is very hot: add a heat warning and advice.`);
  if (w.warning && (w.sky === "sunny" || w.sky === "cloudy") && w.temp < 30) notes.push(`Warning in ${place}: say what it is for, e.g. strong wind.`);
  return notes;
}
/** CSS rotation for an east-pointing arrow: wind FROM the west travels east (0°); from the north travels south (90°). */
/** Saved forecast data, validated against the starting forecast (used by the desk, the broadcast and the game island). */
export function parseForecast(raw: unknown, start: Record<string, PlaceWeather>): Record<string, PlaceWeather> {
  const d = record(raw);
  return Object.fromEntries(Object.entries(start).map(([id, w]) => {
    const x = record(d[id]);
    return [id, { sky: SKIES.includes(x.sky as Sky) ? x.sky as Sky : w.sky, temp: int(x.temp, -20, 45, w.temp), wind: DIRS.includes(x.wind as Dir) ? x.wind as Dir : w.wind, warning: typeof x.warning === "boolean" ? x.warning : w.warning }];
  }));
}
export const windRotation = (d: Dir) => ((DIRS.indexOf(d) * 45 + 180) % 360) - 90;

/* ───────── Language checks on what students write (form, never opinion) ───────── */

export function formsIn(text: string) {
  const t = ` ${text.toLowerCase().replace(/[’]/g, "'")} `;
  return {
    continuous: /\b(am|is|are|'s|'re)\s+(not\s+)?\w+ing\b/.test(t),
    possibility: /\b(may|might|could|possible|possibly|likely|probably)\b/.test(t),
    advice: /\b(should|shouldn't|must|avoid|stay|keep|don't|do not|never|follow|go indoors)\b/.test(t),
    certainty: /\b(definitely|certainly|100%|guaranteed|for sure)\b/.test(t),
  };
}

const norm = (t: string) => ` ${t.toLowerCase().replace(/[’']/g, "").replace(/[-–]/g, " ").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim()} `;
/** Lesson words found in a text (whole words, simple endings). */
export function wordsUsed(text: string, vocab: string[]) {
  const t = norm(text);
  return vocab.filter((w) => new RegExp(` ${norm(w).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(s|es|ed|d|ing)? `).test(t));
}

/* ───────── Deterministic surprises: the teacher can predict which group gets which card ───────── */
export const surpriseFor = <T,>(cards: T[], group: number) => cards[((Math.max(1, Math.floor(group)) - 1) % cards.length + cards.length) % cards.length];

export const sameSet = (a: number[], b: number[]) => a.length === b.length && a.every((x) => b.includes(x));
export const orderScore = (mine: string[], answer: string[]) => answer.filter((id, i) => mine[i] === id).length;

/* ───────── Saved-state guards: browser data is optional, never trusted ───────── */
export const strings = (v: unknown, allowed?: string[]) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string" && (!allowed || allowed.includes(x))) : []);
export const record = (v: unknown): Record<string, unknown> => (v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : {});
export const text = (v: unknown) => (typeof v === "string" ? v.slice(0, 2000) : "");
export const int = (v: unknown, min: number, max: number, fallback: number) => (typeof v === "number" && Number.isInteger(v) && v >= min && v <= max ? v : fallback);
