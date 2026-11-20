import { expect, test } from "vitest";
import {
  BUDGET, MISSIONS, OFFERS, PRODUCTS, SHOPS, add, basketFeedback, budgetCheck, changeFeedback, cheaperShop, cleanBasket, euro,
  fewestCoins, lines, mixedTotal, parseCount, parseMoney, price, setQty, shopTotal, sum, topLine, topUnit, total, totalFeedback,
} from "./shop";
import supermarket, { answerOf, coreItems, hintsOf, hunts, workingOf } from "./lessons/supermarket";
import { findLesson } from "./lesson";

const shop = supermarket.shop!;
const answers = (cases: typeof shop.scan) => cases.map((c) => c.asks.map((a) => (a.kind === "count" ? answerOf(c, a) : euro(answerOf(c, a)))));

test("price list is the worksheet's, exactly, with what one price buys", () => {
  expect(PRODUCTS.map((p) => `${p.name}, ${p.buys}: ${euro(p.cents)}`)).toEqual([
    "Bread, one loaf: €1.50", "Milk, 1-litre carton: €1.20", "Apple, each: €0.50", "Banana, each: €0.30",
    "Eggs, pack of 6: €2.40", "Cheese, one pack: €2.80", "Cereal, one box: €2.20", "Juice, 1-litre carton: €1.80",
    "Potatoes, 1-kilogram bag: €1.60", "Pasta, one pack: €1.30", "Chocolate, one bar: €1.10", "Water, 1-litre bottle: €0.80",
  ]);
  expect(PRODUCTS.every((p) => Number.isInteger(p.cents))).toBe(true);
});

test("Task 1: the five original answers", () => {
  expect(shop.scan.map((c) => c.title)).toEqual(["Five bananas", "Three apples", "Four cartons of milk", "Two boxes of cereal", "Three chocolate bars"]);
  expect(answers(shop.scan).flat()).toEqual(["€1.50", "€1.50", "€4.80", "€4.40", "€3.30"]);
});

test("Task 2: three original stories and six added cases", () => {
  expect(answers(shop.stories)).toEqual([["€4.50"], ["€4.60", "€5.40"], ["€1.20"], ["€9.00"], ["€5.40"], ["€7.00"], ["€9.90", "€0.10"], [8], ["€4.80"]]);
  const fix = shop.stories[8];
  expect(fix.asks[0]).toMatchObject({ kind: "fix", id: "milk", wrong: 420 });
  expect(workingOf(fix, fix.asks[0])).toEqual(["4 × €1.20 = €4.80, not €4.20"]);
  expect(shop.stories[7].story).toBe("You spend €2.40 on bananas.");
  expect(shop.stories[2].story).toBe("Four cartons of milk cost €4.80.");
  // Hints show the calculation to do, never the answer.
  for (const c of [...shop.scan, ...shop.stories]) for (const a of c.asks) for (const h of hintsOf(c, a)) expect(h).not.toContain(euro(answerOf(c, a)).replace("€", "= €"));
});

test("money parsing: accepted formats, blank, invalid and negative answers", () => {
  for (const s of ["1.5", "1.50", "1,50", "€1.50", "€ 1,5", "1.50€", " 1.50 "]) expect(parseMoney(s)).toEqual({ ok: true, value: 150 });
  expect(parseMoney("10")).toEqual({ ok: true, value: 1000 });
  expect(parseMoney(".3")).toEqual({ ok: true, value: 30 });
  expect(parseMoney("0.1")).toEqual({ ok: true, value: 10 });
  for (const s of ["", "  ", "abc", "1.2.3", "1,5,0", "€", "one euro"]) expect(parseMoney(s).ok).toBe(false);
  expect(parseMoney("-1.50")).toMatchObject({ ok: false, error: expect.stringContaining("negative") });
  expect(parseMoney("−€1.50")).toMatchObject({ ok: false, error: expect.stringContaining("negative") });
  expect(parseMoney("1.505")).toMatchObject({ ok: false, error: expect.stringContaining("two digits") });
  expect(parseCount("8")).toEqual({ ok: true, value: 8 });
  for (const s of ["", "8.5", "-2", "eight"]) expect(parseCount(s).ok).toBe(false);
});

test("exact cent arithmetic (no floating-point drift)", () => {
  expect(total({ banana: 3 })).toBe(90); // 0.1 + 0.2-style sums stay exact
  expect(euro(total({ water: 7, banana: 1 }))).toBe("€5.90");
  expect(euro(5)).toBe("€0.05");
  expect(euro(-15)).toBe("−€0.15");
  expect(sum(Array(10).fill(10))).toBe(100);
});

test("baskets: whole quantities only, removal, and untrusted saved data", () => {
  let b = add(add({}, "eggs"), "eggs");
  expect(b).toEqual({ eggs: 2 });
  expect(setQty(b, "eggs", 1.7)).toEqual({ eggs: 1 });
  expect(setQty(b, "eggs", -3)).toEqual({});
  expect(setQty(b, "eggs", 0)).toEqual({});
  expect(setQty(b, "eggs", 999)).toEqual({ eggs: 20 });
  expect(setQty(b, "eggs", NaN)).toEqual({});
  b = setQty(add(b, "milk"), "eggs", 0);
  expect(lines(b).map((l) => l.p.id)).toEqual(["milk"]);
  expect(cleanBasket({ milk: 2.5, eggs: -1, rocks: 3, bread: "2", cheese: 1 })).toEqual({ milk: 2, cheese: 1 });
  expect(cleanBasket("nope")).toEqual({});
});

test("basket feedback points at what to revisit", () => {
  expect(basketFeedback({ milk: 4 }, {})).toMatch(/empty/);
  expect(basketFeedback({ milk: 4 }, { milk: 3 })).toBe("Your products are right. Check how many cartons of milk you added.");
  expect(basketFeedback({ milk: 4 }, { milk: 4, juice: 1 })).toBe("Remove juice: not on the list.");
  expect(basketFeedback({ cheese: 1, juice: 1 }, { cheese: 1 })).toBe("Something is missing: add juice.");
  expect(basketFeedback({ milk: 4 }, { milk: 4 })).toBeNull();
  expect(totalFeedback({ milk: 4 }, 120)).toMatch(/one of each|Multiply/);
  expect(totalFeedback({ bread: 2, milk: 3, eggs: 1 }, 900 - 120)).toMatch(/milk line/);
  expect(totalFeedback({ milk: 4 }, 48000)).toMatch(/cents/);
});

test("change: any coin combination that makes the amount; helpful wrong-answer feedback", () => {
  const tom = shop.stories[1];
  const change = answerOf(tom, tom.asks[1]);
  expect(change).toBe(540);
  for (const coins of [[500, 20, 20], [200, 200, 100, 20, 20], [100, 100, 100, 100, 100, 10, 10, 10, 10]]) expect(sum(coins)).toBe(change);
  expect(fewestCoins(540)).toEqual([500, 20, 20]);
  expect(fewestCoins(10)).toEqual([10]);
  expect(changeFeedback(1000, 460, 460)).toBe("That's the spending. Now subtract it from €10.00.");
  expect(changeFeedback(1000, 460, 300)).toBe("First find the spending, then subtract it from €10.00.");
});

test("Task 3: two shops, one of each product, and the mixed basket", () => {
  expect(cheaperShop(SHOPS.find((r) => r.id === "milk")!)).toBe("a");
  expect(cheaperShop(SHOPS.find((r) => r.id === "bread")!)).toBe("b");
  expect([shopTotal("a"), shopTotal("b")].map(euro)).toEqual(["€6.70", "€6.85"]);
  expect(euro(shopTotal("b") - shopTotal("a"))).toBe("€0.15");
  expect(euro(mixedTotal())).toBe("€6.40");
  expect(shop.mixed.asks.map((a) => euro(answerOf(shop.mixed, a)))).toEqual(["€6.40", "€0.30", "€0.45"]);
  // Comparison prices stay separate from the standard list.
  expect(price("bread")).toBe(150);
});

test("€20 challenge: empty, exact-budget and over-budget baskets", () => {
  expect(budgetCheck({}).ok).toBe(false);
  expect(budgetCheck({ water: 25 })).toMatchObject({ ok: true }); // exactly €20.00
  expect(budgetCheck({ water: 25, banana: 1 })).toMatchObject({ ok: false, message: expect.stringContaining("€0.30") });
  expect(BUDGET).toBe(2000);
});

test("missions: each has a valid example, is checked on its own, and accepts any basket meeting its rule", () => {
  for (const m of MISSIONS) {
    expect(m.check(m.example), m.id).toBeNull();
    expect(m.check({}), m.id).not.toBeNull();
  }
  const [ten, variety, breakfast, close, exact] = MISSIONS;
  expect(total(exact.example)).toBe(2000);
  expect(exact.check({ water: 25 })).toBeNull(); // a different exact basket also passes
  expect(exact.check({ water: 24 })).toMatch(/€0.80 to go/);
  expect(close.check({ water: 24 })).toBeNull(); // €0.80 left
  expect(close.check({ water: 23, banana: 3 })).toBeNull(); // €18.40 + €0.90 = €19.30
  expect(close.check({ water: 23 })).toMatch(/€1.60 left/);
  expect(ten.check({ water: 13 })).toMatch(/too much/); // €10.40
  expect(ten.check({ cheese: 3 })).toBeNull(); // €8.40
  const big = { bread: 1, milk: 1, apple: 1, pasta: 1, cheese: 3 }; // 5 kinds, €12.90
  expect(variety.check(big)).toBeNull();
  expect(ten.check(big)).not.toBeNull();
  expect(breakfast.check({ bread: 1, milk: 1, apple: 1, eggs: 2 })).toMatch(/one pack of eggs/);
  expect(breakfast.check({ bread: 1, milk: 1, banana: 1, eggs: 1 })).toBeNull();
  expect(breakfast.check({ bread: 1, milk: 1, eggs: 1 })).toMatch(/fruit/);
});

test("offers are separate scenarios with correct boundaries", () => {
  const choc = OFFERS.chocolate.cost, ban = OFFERS.bananas.cost;
  expect([1, 2, 3, 4].map(choc).map(euro)).toEqual(["€1.10", "€2.00", "€3.10", "€4.00"]);
  expect([4, 5, 6, 10].map(ban).map(euro)).toEqual(["€1.20", "€1.20", "€1.50", "€2.40"]);
  expect(shop.offers.map((c) => c.asks.map((a) => euro(answerOf(c, a))))).toEqual([["€1.20", "€0.30"], ["€2.20", "€0.20", "€3.10"], ["€4.80", "€0.30"]]);
  expect(price("chocolate")).toBe(110); // the standard list never changes
});

test("unit price and line total are different questions", () => {
  const b = { cheese: 1, banana: 10 };
  expect(topUnit(b)).toEqual(["cheese"]);
  expect(topLine(b)).toEqual(["banana"]);
  expect(topLine({ milk: 1, juice: 1, apple: 0 })).toEqual(["juice"]);
});

test("lesson registry: direct link, unique ids, core route defined", () => {
  expect(findLesson("supermarket-challenge")).toBe(supermarket);
  const ids = [...shop.scan, ...shop.stories, shop.mixed, ...shop.offers].map((c) => c.id).concat(hunts.map((h) => h.id));
  expect(new Set(ids).size).toBe(ids.length);
  expect(new Set(coreItems).size).toBe(coreItems.length);
  expect(hunts.map((h) => h.answer)).toEqual(["banana", "cheese", "eggs", "potatoes"]);
});
