/**
 * Supermarket Challenge maths engine. Money is always integer cents; only `euro()` formats it.
 * PRODUCTS is the one source of truth for the standard prices: tasks, hints, receipts and the
 * teacher key are all derived from it.
 */
export type ProductId = "bread" | "milk" | "apple" | "banana" | "eggs" | "cheese" | "cereal" | "juice" | "potatoes" | "pasta" | "chocolate" | "water";
/** `buys` = exactly what one price buys. `one`/`many` count that unit, so eggs are packs, not eggs. */
export type Product = { id: ProductId; name: string; buys: string; one: string; many: string; of?: string; cents: number; fruit?: boolean };

/** Fictional teaching prices from the worksheet. Edit a price here and everything else follows. */
export const PRODUCTS: Product[] = [
  { id: "bread", name: "Bread", buys: "one loaf", one: "loaf", many: "loaves", of: " of bread", cents: 150 },
  { id: "milk", name: "Milk", buys: "1-litre carton", one: "carton", many: "cartons", of: " of milk", cents: 120 },
  { id: "apple", name: "Apple", buys: "each", one: "apple", many: "apples", cents: 50, fruit: true },
  { id: "banana", name: "Banana", buys: "each", one: "banana", many: "bananas", cents: 30, fruit: true },
  { id: "eggs", name: "Eggs", buys: "pack of 6", one: "pack", many: "packs", of: " of eggs", cents: 240 },
  { id: "cheese", name: "Cheese", buys: "one pack", one: "pack", many: "packs", of: " of cheese", cents: 280 },
  { id: "cereal", name: "Cereal", buys: "one box", one: "box", many: "boxes", of: " of cereal", cents: 220 },
  { id: "juice", name: "Juice", buys: "1-litre carton", one: "carton", many: "cartons", of: " of juice", cents: 180 },
  { id: "potatoes", name: "Potatoes", buys: "1-kilogram bag", one: "bag", many: "bags", of: " of potatoes", cents: 160 },
  { id: "pasta", name: "Pasta", buys: "one pack", one: "pack", many: "packs", of: " of pasta", cents: 130 },
  { id: "chocolate", name: "Chocolate", buys: "one bar", one: "bar", many: "bars", of: " of chocolate", cents: 110 },
  { id: "water", name: "Water", buys: "1-litre bottle", one: "bottle", many: "bottles", of: " of water", cents: 80 },
];
const BY_ID = Object.fromEntries(PRODUCTS.map((p) => [p.id, p])) as Record<ProductId, Product>;
export const product = (id: ProductId) => BY_ID[id];
export const price = (id: ProductId) => BY_ID[id].cents;
export const isProduct = (id: string): id is ProductId => id in BY_ID;

/* ───────── Money ───────── */

export function euro(cents: number) {
  const c = Math.abs(Math.round(cents));
  return `${cents < 0 ? "−" : ""}€${Math.floor(c / 100)}.${String(c % 100).padStart(2, "0")}`;
}
export type Parsed = { ok: true; value: number } | { ok: false; error: string };
/** Accepts 1.5, 1.50, 1,50, €1.50, 1.50 € → cents. Never uses floating point. */
export function parseMoney(input: string): Parsed {
  const s = input.replace(/\s+/g, "").replace(/^([-−]?)€/, "$1").replace(/€$/, "").replace(",", ".");
  if (!s) return { ok: false, error: "Type an amount first, for example 1.50." };
  if (/^[-−]/.test(s)) return { ok: false, error: "Prices and change are never negative. Check your subtraction." };
  if (/^\d*\.\d{3,}$/.test(s)) return { ok: false, error: "Euros have two digits for cents, like 1.50." };
  if (!/^(\d+(\.\d{0,2})?|\.\d{1,2})$/.test(s)) return { ok: false, error: "Write the amount in euros, like 1.50 or €1,50." };
  const [whole, cents = ""] = s.split(".");
  return { ok: true, value: Number(whole || 0) * 100 + Number(cents.padEnd(2, "0")) };
}
/** Whole-number answers ("how many bananas?"). */
export function parseCount(input: string): Parsed {
  const s = input.trim();
  if (!s) return { ok: false, error: "Type a number first." };
  if (/^[-−]/.test(s)) return { ok: false, error: "You can't buy a negative number of things." };
  if (/^\d+[.,]\d+$/.test(s)) return { ok: false, error: "Shops sell whole items here. Use a whole number." };
  if (!/^\d+$/.test(s)) return { ok: false, error: "Use digits, like 8." };
  return { ok: true, value: Number(s) };
}

/* ───────── Baskets ───────── */

export const MAX_QTY = 20;
export type Basket = Partial<Record<ProductId, number>>;
/** Whole, non-negative, capped quantities only: no half packs, no negative baskets. */
export function setQty(b: Basket, id: ProductId, qty: number): Basket {
  const n = Number.isFinite(qty) ? Math.max(0, Math.min(MAX_QTY, Math.trunc(qty))) : 0;
  const next = { ...b };
  if (n) next[id] = n;
  else delete next[id];
  return next;
}
export const add = (b: Basket, id: ProductId, by = 1) => setQty(b, id, (b[id] ?? 0) + by);
export const lines = (b: Basket) => PRODUCTS.filter((p) => (b[p.id] ?? 0) > 0).map((p) => ({ p, qty: b[p.id]!, cents: p.cents * b[p.id]! }));
export const total = (b: Basket) => lines(b).reduce((s, l) => s + l.cents, 0);
export const itemCount = (b: Basket) => lines(b).reduce((s, l) => s + l.qty, 0);
export const howMany = (id: ProductId, n: number) => {
  const p = product(id);
  return `${n} ${n === 1 ? p.one : p.many}${p.of ?? ""}`;
};
/** Saved baskets are untrusted: keep only known products with whole quantities. */
export function cleanBasket(raw: unknown): Basket {
  let b: Basket = {};
  if (raw && typeof raw === "object") for (const [k, v] of Object.entries(raw)) if (isProduct(k) && typeof v === "number") b = setQty(b, k, v);
  return b;
}

/** What to revisit when an assembled basket doesn't match the shopping list. null = correct. */
export function basketFeedback(want: Basket, got: Basket): string | null {
  const ids = [...new Set([...Object.keys(want), ...Object.keys(got)])] as ProductId[];
  if (!lines(got).length) return "Your basket is empty. Tap a product to add it.";
  const missing = ids.filter((id) => want[id] && !got[id]).map((id) => product(id).name.toLowerCase());
  const extra = ids.filter((id) => got[id] && !want[id]).map((id) => product(id).name.toLowerCase());
  if (missing.length || extra.length)
    return [missing.length && `Something is missing: add ${list(missing)}.`, extra.length && `Remove ${list(extra)}: not on the list.`].filter(Boolean).join(" ");
  const wrong = ids.find((id) => want[id] !== got[id]);
  if (wrong) return `Your products are right. Check how many ${product(wrong).many}${product(wrong).of ?? ""} you added.`;
  return null;
}
const list = (xs: string[]) => (xs.length < 2 ? xs[0] : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

/** Diagnose a wrong basket total, so feedback points at the step to revisit. */
export function totalFeedback(b: Basket, answer: number): string {
  const right = total(b);
  const ls = lines(b);
  if (answer === right * 100) return "That looks like cents. Write the total in euros, like 1.50.";
  if (ls.some((l) => l.qty > 1) && answer === ls.reduce((s, l) => s + l.p.cents, 0)) return "You added one of each. Multiply each price by how many you buy.";
  const line = ls.find((l) => Math.abs(answer - right) === l.p.cents);
  if (line) return `Nearly! Check the ${line.p.name.toLowerCase()} line: did you count ${howMany(line.p.id, line.qty)}?`;
  if (answer * 10 === right || answer === right * 10) return "Check the decimal point: cents need two digits after the point.";
  return ls.length > 1 ? "Not yet. Work out each line (unit price × quantity), then add the lines." : "Not yet. Multiply the unit price by the quantity.";
}

/* ───────── Coins (change) ───────── */

/** Euro notes and coins used for change, in cents. */
export const COINS = [500, 200, 100, 50, 20, 10, 5, 2, 1];
export const coinLabel = (c: number) => (c >= 100 ? `€${c / 100}` : `${c}c`);
export const sum = (xs: number[]) => xs.reduce((s, x) => s + x, 0);
/** Fewest coins for an amount (greedy is optimal for euro coins). Used in the teacher key. */
export function fewestCoins(cents: number) {
  const out: number[] = [];
  for (const c of COINS) while (cents >= c) (out.push(c), (cents -= c));
  return out;
}
export function changeFeedback(from: number, spent: number, answer: number): string {
  if (answer === spent) return `That's the spending. Now subtract it from ${euro(from)}.`;
  if (answer === from + spent) return "Change is what's left, so subtract instead of adding.";
  if (answer > from) return `The change can't be more than ${euro(from)}.`;
  return `First find the spending, then subtract it from ${euro(from)}.`;
}

/* ───────── Two shops (separate from the standard price list) ───────── */

export type ShopRow = { id: ProductId; a: number; b: number };
export const SHOPS: ShopRow[] = [
  { id: "milk", a: 120, b: 135 },
  { id: "bread", a: 150, b: 140 },
  { id: "juice", a: 180, b: 160 },
  { id: "cereal", a: 220, b: 250 },
];
export type ShopKey = "a" | "b";
export const cheaperShop = (r: ShopRow): ShopKey => (r.a <= r.b ? "a" : "b");
/** One of each of the four products. */
export const shopTotal = (s: ShopKey, rows = SHOPS) => sum(rows.map((r) => r[s]));
export const mixedTotal = (rows = SHOPS) => sum(rows.map((r) => Math.min(r.a, r.b)));

/* ───────── Offers: labelled scenarios, never applied to the standard list ───────── */

/** "size for groupCents": full groups get the offer, the rest pay the normal unit price. */
export const multibuy = (qty: number, unit: number, size: number, groupCents: number) => Math.floor(qty / size) * groupCents + (qty % size) * unit;
export const OFFERS = {
  bananas: { label: "5 bananas for the price of 4", size: 5, group: 4 * price("banana"), cost: (q: number) => multibuy(q, price("banana"), 5, 4 * price("banana")) },
  chocolate: { label: "2 chocolate bars for €2.00", size: 2, group: 200, cost: (q: number) => multibuy(q, price("chocolate"), 2, 200) },
  /** A different pack size, not a discount on the standard 6-pack. */
  eggs12: { label: "12 eggs for €4.50", cents: 450 },
};

/* ───────── €20 challenge ───────── */

export const BUDGET = 2000;
export function budgetCheck(b: Basket, limit = BUDGET): { ok: boolean; message: string } {
  const t = total(b);
  if (!lines(b).length) return { ok: false, message: "An empty basket doesn't complete the challenge. Add at least one product." };
  if (t > limit) {
    const top = [...lines(b)].sort((x, y) => y.cents - x.cents)[0];
    return { ok: false, message: `Over budget by ${euro(t - limit)}. Remove or reduce something. Your biggest line is ${top.p.name.toLowerCase()} at ${euro(top.cents)}.` };
  }
  return { ok: true, message: `Within budget: ${euro(t)} spent, ${euro(limit - t)} left.` };
}
export type Mission = { id: string; title: string; rule: string; check: (b: Basket) => string | null; example: Basket };
const kinds = (b: Basket) => lines(b).length;
const within = (b: Basket, limit: number) => (total(b) > limit ? `Your basket costs ${euro(total(b))}. That is ${euro(total(b) - limit)} too much.` : null);
const nonEmpty = (b: Basket) => (kinds(b) ? null : "Add at least one product first.");
/** Each mission is checked on its own. Any basket meeting its rule passes. */
export const MISSIONS: Mission[] = [
  { id: "ten", title: "Tight budget", rule: "Spend no more than €10.", check: (b) => nonEmpty(b) ?? within(b, 1000), example: { bread: 1, milk: 1, apple: 4 } },
  {
    id: "variety",
    title: "Variety pack",
    rule: "At least five different products, within €20.",
    check: (b) => nonEmpty(b) ?? (kinds(b) < 5 ? `You have ${kinds(b)} different product${kinds(b) === 1 ? "" : "s"}. You need at least 5.` : within(b, BUDGET)),
    example: { bread: 1, milk: 1, apple: 2, pasta: 1, cheese: 1 },
  },
  {
    id: "breakfast",
    title: "Breakfast run",
    rule: "Bread, milk, some fruit and one pack of eggs, within €15.",
    check: (b) => {
      const need = [!b.bread && "bread", !b.milk && "milk", !lines(b).some((l) => l.p.fruit) && "fruit (apples or bananas)", !b.eggs && "one pack of eggs"].filter(Boolean) as string[];
      if (need.length) return `Still needed: ${list(need)}.`;
      if (b.eggs !== 1) return `The mission says one pack of eggs. You have ${b.eggs}.`;
      return within(b, 1500);
    },
    example: { bread: 1, milk: 2, banana: 4, eggs: 1 },
  },
  {
    id: "close",
    title: "Nearly spent",
    rule: "Finish with less than €1 left from €20.",
    check: (b) => nonEmpty(b) ?? within(b, BUDGET) ?? (BUDGET - total(b) >= 100 ? `You still have ${euro(BUDGET - total(b))} left. Get below €1.00.` : null),
    example: { cheese: 2, juice: 2, cereal: 2, bread: 2, milk: 2, banana: 1 },
  },
  {
    id: "exact",
    title: "Exactly €20",
    rule: "Find a basket that costs exactly €20.00.",
    check: (b) => nonEmpty(b) ?? within(b, BUDGET) ?? (total(b) < BUDGET ? `${euro(BUDGET - total(b))} to go. Which prices add up to that?` : null),
    example: { bread: 2, milk: 3, eggs: 1, cheese: 1, juice: 2, apple: 4, pasta: 2 },
  },
];

/** Receipt questions: unit price vs line total. Ties: any of the top lines is right. */
export const topUnit = (b: Basket) => {
  const ls = lines(b), m = Math.max(...ls.map((l) => l.p.cents));
  return ls.filter((l) => l.p.cents === m).map((l) => l.p.id);
};
export const topLine = (b: Basket) => {
  const ls = lines(b), m = Math.max(...ls.map((l) => l.cents));
  return ls.filter((l) => l.cents === m).map((l) => l.p.id);
};
