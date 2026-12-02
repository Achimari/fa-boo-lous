import type { Lesson, Meme, Step } from "../lesson";
import {
  OFFERS,
  PRODUCTS,
  SHOPS,
  type Basket,
  type ProductId,
  cheaperShop,
  euro,
  fewestCoins,
  coinLabel,
  lines,
  mixedTotal,
  price,
  product,
  shopTotal,
  total,
  MISSIONS,
} from "../shop";
import { memes as shared } from "./beauty";

/**
 * Supermarket Challenge: the second maths lesson. Every number shown to students, every hint and
 * every answer in the teacher key is derived from PRODUCTS / SHOPS / OFFERS in src/shop.ts.
 */
export type Ask =
  | { kind: "total"; q?: string }
  | { kind: "change"; from: number; q?: string }
  /** The story gives qty × price; students find the price of one. */
  | { kind: "unit"; id: ProductId; qty: number }
  /** The story gives the amount spent; students find how many. */
  | { kind: "count"; id: ProductId; qty: number }
  /** The case basket is shown as a receipt with this line printed wrongly. */
  | { kind: "fix"; id: ProductId; wrong: number }
  | { kind: "money"; q: string; cents: number; hints: string[]; working: string[] };
export type Case = { id: string; title: string; story: string; basket: Basket; build?: boolean; asks: Ask[]; optional?: boolean; meme?: Meme };

export const answerOf = (c: Case, a: Ask): number =>
  a.kind === "total" ? total(c.basket)
  : a.kind === "change" ? a.from - total(c.basket)
  : a.kind === "unit" ? price(a.id)
  : a.kind === "count" ? a.qty
  : a.kind === "fix" ? price(a.id) * (c.basket[a.id] ?? 0)
  : a.cents;

const times = (b: Basket) => lines(b).map((l) => `${l.qty} × ${euro(l.p.cents)}`).join(" + ");
export function questionOf(c: Case, a: Ask) {
  switch (a.kind) {
    case "total": return a.q ?? "What is the total?";
    case "change": return a.q ?? `How much change from ${euro(a.from)}?`;
    case "unit": return `What does one ${product(a.id).one}${product(a.id).of ?? ""} cost?`;
    case "count": return `How many ${product(a.id).many} did you buy?`;
    case "fix": return `What should the ${product(a.id).name.toLowerCase()} line say?`;
    case "money": return a.q;
  }
}
/** Two hints: a strategy, then the calculation to do. Neither states the answer. */
export function hintsOf(c: Case, a: Ask): string[] {
  const spent = total(c.basket);
  switch (a.kind) {
    case "total": return ["Work out each line: unit price × quantity. Then add the lines.", `${times(c.basket)} = ?`];
    case "change": return [`First find the spending, then subtract it from ${euro(a.from)}.`, `${euro(a.from)} − ${euro(spent)} = ?`];
    case "unit": return [`All ${a.qty} ${product(a.id).many} cost the same. Share the total equally.`, `${euro(a.qty * price(a.id))} ÷ ${a.qty} = ?`];
    case "count": return [`One ${product(a.id).one} costs ${euro(price(a.id))}. How many lots of ${euro(price(a.id))} make ${euro(a.qty * price(a.id))}?`, `Count up: ${[1, 2, 3].map((k) => euro(k * price(a.id))).join(", ")}, … until you reach ${euro(a.qty * price(a.id))}.`];
    case "fix": return ["Check each line: quantity × unit price.", `Look closely at the ${product(a.id).name.toLowerCase()} line.`];
    case "money": return a.hints;
  }
}
/** Full working for the receipt reveal and the teacher key. */
export function workingOf(c: Case, a: Ask): string[] {
  const spent = total(c.basket);
  switch (a.kind) {
    case "total": return [...lines(c.basket).map((l) => `${product(l.p.id).name}: ${l.qty} × ${euro(l.p.cents)} = ${euro(l.cents)}`), `Total: ${euro(spent)}`];
    case "change": return [`${euro(a.from)} − ${euro(spent)} = ${euro(a.from - spent)}`, `Fewest coins: ${fewestCoins(a.from - spent).map(coinLabel).join(" + ")} (other combinations are fine)`];
    case "unit": return [`${euro(a.qty * price(a.id))} ÷ ${a.qty} = ${euro(price(a.id))}`, `Check: ${a.qty} × ${euro(price(a.id))} = ${euro(a.qty * price(a.id))}`];
    case "count": return [`${euro(a.qty * price(a.id))} ÷ ${euro(price(a.id))} = ${a.qty}`, `Check: ${a.qty} × ${euro(price(a.id))} = ${euro(a.qty * price(a.id))}`];
    case "fix": return [`${c.basket[a.id]} × ${euro(price(a.id))} = ${euro(answerOf(c, a))}, not ${euro(a.wrong)}`];
    case "money": return a.working;
  }
}

/* ───────── Memes: re-captioned public-domain / openly licensed reaction images (credits in beauty.ts) ───────── */
const memes = {
  price: { ...shared.vocab, caption: "Me reading the price tag: one egg… or a pack of six?" },
  mistake: { ...shared.wrong, caption: "When the receipt says four cartons of milk cost €4.20." },
  compare: { ...shared.suspicious, caption: "Shop B: cheaper bread. Also Shop B: dearer milk. Suspicious." },
  over: { ...shared.quizTime, caption: "When the basket comes to €20.10 and the budget is €20." },
  mission: { ...shared.confident, caption: "Me leaving the shop with my mission complete." },
  party: { ...shared.party, caption: "Everyone after a perfect shop. Receipts checked, change counted." },
};

/* ───────── Task 1 · Scan and calculate (the original five) ───────── */
const scan: Case[] = [
  { id: "t1-bananas", title: "Five bananas", story: "Scan five bananas.", basket: { banana: 5 } },
  { id: "t1-apples", title: "Three apples", story: "Scan three apples.", basket: { apple: 3 } },
  { id: "t1-milk", title: "Four cartons of milk", story: "Scan four cartons of milk.", basket: { milk: 4 } },
  { id: "t1-cereal", title: "Two boxes of cereal", story: "Scan two boxes of cereal.", basket: { cereal: 2 } },
  { id: "t1-chocolate", title: "Three chocolate bars", story: "Scan three chocolate bars.", basket: { chocolate: 3 } },
].map((c) => ({ ...c, build: true, asks: [{ kind: "total", q: "Predict the total, then check it." }] }));

/* ───────── Task 2 · Shopping stories (three originals + six added) ───────── */
const stories: Case[] = [
  { id: "t2-emma", title: "Emma's bread", story: "Emma buys three loaves of bread. How much does she pay?", basket: { bread: 3 }, build: true, asks: [{ kind: "total", q: "How much does Emma pay?" }] },
  {
    id: "t2-tom",
    title: "Tom's €10",
    story: "Tom starts with €10. He buys one pack of cheese and one carton of juice.",
    basket: { cheese: 1, juice: 1 },
    build: true,
    asks: [{ kind: "total", q: "How much does Tom spend?" }, { kind: "change", from: 1000, q: "How much money does Tom have left?" }],
  },
  { id: "t2-carton", title: "One carton", story: `Four cartons of milk cost ${euro(4 * price("milk"))}.`, basket: { milk: 4 }, asks: [{ kind: "unit", id: "milk", qty: 4 }] },
  { id: "t2-breakfast", title: "Breakfast shopping", story: "Two loaves of bread, three cartons of milk and one pack of eggs.", basket: { bread: 2, milk: 3, eggs: 1 }, build: true, asks: [{ kind: "total" }], optional: true },
  { id: "t2-fruit", title: "Fruit for friends", story: "Six apples and eight bananas to share.", basket: { apple: 6, banana: 8 }, build: true, asks: [{ kind: "total" }], optional: true },
  { id: "t2-pasta", title: "Pasta night", story: "Two packs of pasta, one pack of cheese and two bottles of water.", basket: { pasta: 2, cheese: 1, water: 2 }, build: true, asks: [{ kind: "total" }], optional: true },
  {
    id: "t2-picnic",
    title: "Picnic with €10",
    story: "You have €10 for a picnic: one loaf of bread, one pack of cheese, two cartons of juice and four apples.",
    basket: { bread: 1, cheese: 1, juice: 2, apple: 4 },
    build: true,
    asks: [{ kind: "total", q: "How much does the picnic cost?" }, { kind: "change", from: 1000, q: "How much money is left from €10?" }],
  },
  { id: "t2-backwards", title: "Work backwards", story: `You spend ${euro(8 * price("banana"))} on bananas.`, basket: { banana: 8 }, asks: [{ kind: "count", id: "banana", qty: 8 }] },
  {
    id: "t2-mistake",
    title: "Spot the mistake",
    story: "This receipt has one wrong line. Find it, then fix it.",
    basket: { bread: 1, milk: 4, apple: 2 },
    asks: [{ kind: "fix", id: "milk", wrong: 420 }],
    meme: memes.mistake,
  },
];

/* ───────── Task 3 · Which shop is cheaper? (one of each of the four products) ───────── */
const A = shopTotal("a"), B = shopTotal("b"), MIX = mixedTotal();
export const compareChecks = {
  totals: [
    { q: "One of each product in Shop A", cents: A },
    { q: "One of each product in Shop B", cents: B },
  ],
  cheaper: A < B ? "a" : "b",
  difference: Math.abs(A - B),
};
const shopLine = (s: "a" | "b") => SHOPS.map((r) => euro(r[s])).join(" + ");
const mixed: Case = {
  id: "t3-mixed",
  title: "Mix and match",
  story: "Buy each product from whichever shop sells it for less. (This ignores the cost and time of travelling to both shops.)",
  basket: {},
  optional: true,
  asks: [
    { kind: "money", q: "Cheapest mixed basket (one of each)", cents: MIX, hints: ["Take the lower price for each product.", `${SHOPS.map((r) => euro(Math.min(r.a, r.b))).join(" + ")} = ?`], working: [`${SHOPS.map((r) => `${product(r.id).name} ${euro(Math.min(r.a, r.b))} (Shop ${cheaperShop(r).toUpperCase()})`).join(" + ")} = ${euro(MIX)}`] },
    { kind: "money", q: "Saving compared with buying everything in Shop A", cents: A - MIX, hints: ["Saving = Shop A total − mixed total.", `${euro(A)} − ${euro(MIX)} = ?`], working: [`${euro(A)} − ${euro(MIX)} = ${euro(A - MIX)}`] },
    { kind: "money", q: "Saving compared with buying everything in Shop B", cents: B - MIX, hints: ["Saving = Shop B total − mixed total.", `${euro(B)} − ${euro(MIX)} = ?`], working: [`${euro(B)} − ${euro(MIX)} = ${euro(B - MIX)}`] },
  ],
};
export const compareWorking = [`Shop A: ${shopLine("a")} = ${euro(A)}`, `Shop B: ${shopLine("b")} = ${euro(B)}`, `Shop ${compareChecks.cheaper.toUpperCase()} is cheaper by ${euro(Math.abs(A - B))}.`];

/* ───────── Optional bonus · offers (separate scenarios; the price list never changes) ───────── */
const choc = price("chocolate"), ban = price("banana"), egg6 = price("eggs");
const offers: Case[] = [
  {
    id: "o-bananas",
    title: OFFERS.bananas.label,
    story: `Offer: ${OFFERS.bananas.label}. Normal price: ${euro(ban)} each.`,
    basket: {},
    optional: true,
    asks: [
      { kind: "money", q: "What do 5 bananas cost with the offer?", cents: OFFERS.bananas.cost(5), hints: ["You pay for 4 bananas and get 5.", `4 × ${euro(ban)} = ?`], working: [`Pay for 4: 4 × ${euro(ban)} = ${euro(OFFERS.bananas.cost(5))}`] },
      { kind: "money", q: "How much do you save?", cents: 5 * ban - OFFERS.bananas.cost(5), hints: ["Saving = normal price − offer price.", `5 × ${euro(ban)} − ${euro(OFFERS.bananas.cost(5))} = ?`], working: [`${euro(5 * ban)} − ${euro(OFFERS.bananas.cost(5))} = ${euro(5 * ban - OFFERS.bananas.cost(5))}: one free banana`] },
    ],
  },
  {
    id: "o-chocolate",
    title: OFFERS.chocolate.label,
    story: `Offer: ${OFFERS.chocolate.label}. Normal price: ${euro(choc)} a bar.`,
    basket: {},
    optional: true,
    asks: [
      { kind: "money", q: "What do 2 bars cost at the normal price?", cents: 2 * choc, hints: ["Normal price × 2."], working: [`2 × ${euro(choc)} = ${euro(2 * choc)}`] },
      { kind: "money", q: "How much does the offer save on 2 bars?", cents: 2 * choc - OFFERS.chocolate.cost(2), hints: ["Saving = normal price − offer price."], working: [`${euro(2 * choc)} − ${euro(OFFERS.chocolate.cost(2))} = ${euro(2 * choc - OFFERS.chocolate.cost(2))}`] },
      { kind: "money", q: "What do 3 bars cost? (The offer applies to one pair.)", cents: OFFERS.chocolate.cost(3), hints: ["Three bars = one pair on offer + one bar at the normal price.", `${euro(OFFERS.chocolate.cost(2))} + ${euro(choc)} = ?`], working: [`One pair ${euro(OFFERS.chocolate.cost(2))} + one bar ${euro(choc)} = ${euro(OFFERS.chocolate.cost(3))}`] },
    ],
  },
  {
    id: "o-eggs",
    title: "Six or twelve eggs?",
    story: `A pack of 6 eggs costs ${euro(egg6)}. A pack of 12 eggs costs ${euro(OFFERS.eggs12.cents)}. You need 12 eggs.`,
    basket: {},
    optional: true,
    asks: [
      { kind: "money", q: "What do two packs of 6 cost?", cents: 2 * egg6, hints: ["Two packs of 6 make 12 eggs.", `2 × ${euro(egg6)} = ?`], working: [`2 × ${euro(egg6)} = ${euro(2 * egg6)}`] },
      { kind: "money", q: "How much do you save by buying the pack of 12?", cents: 2 * egg6 - OFFERS.eggs12.cents, hints: ["Compare the cost of 12 eggs both ways."], working: [`${euro(2 * egg6)} − ${euro(OFFERS.eggs12.cents)} = ${euro(2 * egg6 - OFFERS.eggs12.cents)}`, "Per egg: about 40c in the small pack, a little under 38c in the big pack. Explanations don't need fractions of a cent."] },
    ],
  },
];

/* ───────── Learn the prices: quick price hunts on the shelf ───────── */
const byPrice = [...PRODUCTS].sort((a, b) => a.cents - b.cents);
export const hunts: { id: string; q: string; answer: ProductId; hint: string }[] = [
  { id: "p-cheap", q: "Tap the cheapest item on the shelf.", answer: byPrice[0].id, hint: "Look for the smallest price. Cents count too." },
  { id: "p-dear", q: "Tap the most expensive item.", answer: byPrice[byPrice.length - 1].id, hint: "Compare the euros first, then the cents." },
  { id: "p-six", q: "One price buys six of something. Tap it.", answer: "eggs", hint: "Read what each price buys, under the name." },
  { id: "p-bag", q: "One price buys a whole kilogram bag. Tap it.", answer: "potatoes", hint: "Read what each price buys, under the name." },
];

export const explainPrompts = [
  { id: "budget", q: "How did you stay within your budget?", starter: "I checked…" },
  { id: "unit", q: "Which product has the highest unit price in your basket?", starter: "The unit price is…" },
  { id: "line", q: "Which line on your receipt cost the most after multiplying by quantity?", starter: "The line total is…" },
  { id: "ten", q: "What would you change if you had only €10?", starter: "I changed…" },
  { id: "two", q: "When might buying from two shops be worth it?", starter: "I chose… because…" },
];

export const shopLesson = { scan, stories, mixed, offers, memes };
export type ShopLesson = typeof shopLesson;

/** Core-route item ids: all must be solved (not revealed) for the perfect-finish celebration. */
export const coreItems = [
  ...hunts.map((h) => h.id),
  ...scan.map((c) => c.id),
  ...stories.filter((c) => !c.optional).map((c) => c.id),
  "t3-sort",
  "t3-totals",
  "t3-choose",
  "t4-budget",
  "t5-unit",
  "t5-line",
  "t5-talk",
];

const steps: Step[] = [
  {
    id: "intro",
    phase: "Start",
    kind: "big",
    title: "Supermarket Challenge",
    text: "Fill your basket. Check the price. Make smart choices.",
    list: ["Learn the prices", "Build and calculate baskets", "Solve shopping problems", "Compare two shops", "The €20 challenge", "Explain a decision"],
    notes: "Core route about 45 minutes: prices 5 · baskets 8 · stories 12 · shops 8 · €20 challenge 8 · explain 5. Optional: three extra stories, mix-and-match shops, missions and the offers bonus.",
  },
  {
    id: "prices",
    phase: "Prices",
    kind: "big",
    title: "The price list",
    sub: "Fictional teaching prices. Always check what one price buys: a pack of eggs is six eggs, a bag of potatoes is one kilogram.",
    facts: PRODUCTS.map((p) => ({ label: `${p.name}, ${p.buys}`, text: euro(p.cents) })),
    meme: memes.price,
  },
  {
    id: "scan",
    phase: "Task 1",
    kind: "big",
    title: "Scan and calculate",
    text: "Tap products into the basket. Predict the total, then check it.",
    list: scan.map((c) => c.title),
    notes: `Answers: ${scan.map((c) => euro(total(c.basket))).join(", ")}.`,
  },
  {
    id: "stories",
    phase: "Task 2",
    kind: "big",
    title: "Shopping stories",
    text: "Build the basket, find the spending, count the change, work backwards and fix a receipt.",
    list: stories.map((c) => `${c.title}${c.optional ? " (extra practice)" : ""}`),
  },
  {
    id: "shops",
    phase: "Task 3",
    kind: "big",
    title: "Which shop is cheaper?",
    sub: "Totals are for one of each of the four products. These shop prices are separate from the standard price list.",
    facts: SHOPS.map((r) => ({ label: product(r.id).name, text: `Shop A ${euro(r.a)} · Shop B ${euro(r.b)}` })),
    meme: memes.compare,
    notes: compareWorking.join(" "),
  },
  {
    id: "budget",
    phase: "Task 4",
    kind: "big",
    title: "The €20 challenge",
    text: "Build any basket that costs no more than €20. Then try a mission.",
    list: MISSIONS.map((m) => m.rule),
  },
  {
    id: "explain",
    phase: "Task 5",
    kind: "discuss",
    title: "Explain your thinking",
    prompts: explainPrompts.map((p) => p.q),
    starters: ["I checked…", "I chose… because…", "I changed…", "The unit price is…", "The line total is…"],
    followUps: ["Unit price = the price of one.", "Line total = unit price × quantity."],
    notes: "Not graded: accept any reasoning that is mathematically sound.",
  },
];

const supermarket: Lesson = {
  id: "supermarket-challenge", subject: "maths", series: { name: "Maths", part: 2 },
  icon: "🛒", cover: { art: "basket" },
  kicker: "MATHS · MONEY",
  title: "Supermarket Challenge",
  subtitle: "Fill your basket. Check the price. Make smart choices.",
  summary: "A shopping adventure: learn the prices, scan baskets, solve shopping stories, compare two shops, plan a €20 basket and explain your choices.",
  meta: "Maths · money and decimals · core route 40–50 min + optional extensions",
  theme: { "--accent": "#1d7a4c" },
  steps,
  quiz: [],
  celebration: memes.party,
  credits: ["Prices are fictional teaching prices. Product illustrations: drawn for this lesson."],
  shop: shopLesson,
};
export default supermarket;
