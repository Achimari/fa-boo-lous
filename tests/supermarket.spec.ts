import { expect, test, type Page } from "@playwright/test";

const S = "/#/lessons/supermarket-challenge";
const KEY = "faboolous-lesson-v1:supermarket-challenge:shop";
const add = (p: Page, name: string, times = 1) => (async () => { for (let i = 0; i < times; i++) await p.getByRole("button", { name: new RegExp(`^Add ${name},`) }).click(); })();
const msg = (p: Page) => p.locator(".sm-msg").filter({ hasText: /\S/ }).first();
const saved = (p: Page) => p.evaluate((k) => JSON.parse(localStorage.getItem(k) || "{}"), KEY);
const countHorns = (p: Page) =>
  p.addInitScript(() => {
    const w = window as Window & { __horns: number };
    w.__horns = 0;
    const Native = window.AudioContext;
    window.AudioContext = class extends Native { constructor() { super(); w.__horns++; } };
  });

test("library entry, direct links, journey and unknown step", async ({ page: p }) => {
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto("/#/lessons");
  await p.getByLabel("Search lessons").fill("supermarket");
  await expect(p.locator(".lx-card")).toHaveCount(1);
  await expect(p.locator(".lx-card")).toContainText("Maths");
  await p.getByRole("link", { name: "Open lesson" }).click();
  await expect(p).toHaveURL(/lessons\/supermarket-challenge$/);
  // Shared overview: series place, real tools only (no team quiz: this lesson has no quiz questions).
  await expect(p.getByRole("navigation", { name: "Maths series" })).toContainText("Maths Part 1: Fa-Boo-Lous Food Adventure");
  await expect(p.getByRole("link", { name: "Team quiz" })).toHaveCount(0);
  await expect(p.getByRole("link", { name: "Worksheet", exact: true })).toBeVisible();
  await p.getByRole("link", { name: "Start lesson" }).click();
  await expect(p).toHaveURL(/supermarket-challenge\/lesson$/);
  await expect(p.getByRole("heading", { name: "Supermarket Challenge" })).toBeVisible();
  await p.getByRole("link", { name: /Start shopping/ }).click();
  await expect(p).toHaveURL(/lesson\/prices$/);
  await p.reload();
  await expect(p.getByRole("heading", { name: "Learn the prices" })).toBeVisible();
  for (const img of await p.locator("img").all()) await expect.poll(() => img.evaluate((e: HTMLImageElement) => e.complete && e.naturalWidth > 0), {message: "Product image finishes loading"}).toBe(true);
  await p.getByRole("link", { name: /Next step: Scan and calculate/ }).click();
  await p.goBack();
  await expect(p).toHaveURL(/lesson\/prices$/);
  await p.goto(`${S}/lesson/checkout`);
  await expect(p.getByRole("heading", { name: "That step doesn't exist" })).toBeVisible();
  await p.goto(`${S}/presentation/prices`);
  await expect(p.locator(".lx-slide")).toContainText("Eggs, pack of 6");
  expect(errors).toEqual([]);
});

test("price hunt: wrong taps explain what one price buys", async ({ page: p }) => {
  await p.goto(`${S}/lesson/prices`);
  await p.getByRole("button", { name: /^Bread,/ }).click();
  await expect(msg(p)).toContainText("Bread: €1.50 for one loaf.");
  await p.getByRole("button", { name: /^Banana,/ }).click();
  await expect(p.locator(".sm-good")).toContainText("Banana: €0.30 for one.");
  await p.getByRole("button", { name: "Next hunt" }).click();
  await p.getByRole("button", { name: /^Cheese,/ }).click();
  await p.getByRole("button", { name: "Next hunt" }).click();
  await p.getByRole("button", { name: /^Apple,/ }).click();
  await expect(msg(p)).toContainText("Read what each price buys");
  await p.getByRole("button", { name: /^Eggs,/ }).click();
  await expect(p.locator(".sm-good")).toContainText("€2.40 for pack of 6");
  expect((await saved(p)).done).toMatchObject({ "p-cheap": { stars: 1 }, "p-dear": { stars: 3 }, "p-six": { stars: 1 } });
});

test("Task 1: scan a basket, quantities, no total before checking, parse answers, receipt", async ({ page: p }) => {
  await p.goto(`${S}/lesson/scan`);
  await expect(p.getByRole("heading", { name: "Five bananas" })).toBeVisible();
  await p.getByRole("button", { name: "Check my basket" }).click();
  await expect(msg(p)).toContainText("empty");
  await add(p, "Banana", 6);
  await add(p, "Milk");
  await p.getByRole("button", { name: "Check my basket" }).click();
  await expect(msg(p)).toHaveText("Remove milk: not on the list.");
  await p.getByRole("button", { name: "Remove Milk" }).click();
  await p.getByRole("button", { name: "Check my basket" }).click();
  await expect(msg(p)).toHaveText("Your products are right. Check how many bananas you added.");
  await p.getByRole("button", { name: "One fewer banana" }).click();
  await expect(p.getByLabel("Banana quantity")).toHaveText("5");
  // Assessed: the basket never shows line totals or a running total.
  await expect(p.locator(".sm-line-total, .sm-running")).toHaveCount(0);
  await p.getByRole("button", { name: "Check my basket" }).click();
  const answer = p.getByLabel("Predict the total, then check it.");
  await expect(p.locator(".sm-line-total, .sm-running, .sm-receipt")).toHaveCount(0);
  await answer.fill("");
  await p.getByRole("button", { name: "Check my total" }).click();
  await expect(msg(p)).toContainText("Type an amount first");
  await answer.fill("one fifty");
  await p.getByRole("button", { name: "Check my total" }).click();
  await expect(msg(p)).toContainText("Write the amount in euros");
  await answer.fill("-1.50");
  await p.getByRole("button", { name: "Check my total" }).click();
  await expect(msg(p)).toContainText("never negative");
  await answer.fill("1.20");
  await p.getByRole("button", { name: "Check my total" }).click();
  await expect(msg(p)).toContainText("Check the banana line");
  await p.getByRole("button", { name: "Hint" }).click();
  await expect(p.locator(".sm-hints")).toContainText("unit price × quantity");
  await p.getByRole("button", { name: "Another hint" }).click();
  await expect(p.locator(".sm-hints")).toContainText("5 × €0.30 = ?");
  await answer.fill("€1,5");
  await answer.press("Enter");
  await expect(p.locator(".sm-receipt tfoot")).toContainText("€1.50");
  expect((await saved(p)).done["t1-bananas"]).toEqual({ stars: 1 });
  await p.getByRole("button", { name: "Next question" }).click();
  await expect(p.getByRole("heading", { name: "Three apples" })).toBeVisible();
  // Keyboard and drag both add to the basket.
  await p.getByRole("button", { name: /^Add Apple,/ }).focus();
  await p.keyboard.press("Enter");
  await p.getByRole("button", { name: /^Add Apple,/ }).dragTo(p.getByLabel("Your basket"));
  await expect(p.getByLabel("Apple quantity")).toHaveText("2");
  await expect(p.getByRole("button", { name: /^Add Apple, each, €0.50, 2 in basket/ })).toBeVisible();
});

test("Task 2: change with any coins, receipt repair, working backwards", async ({ page: p }) => {
  await p.goto(`${S}/lesson/stories`);
  await p.getByRole("button", { name: "2. Tom's €10" }).click();
  await add(p, "Cheese");
  await add(p, "Juice");
  await p.getByRole("button", { name: "Check my basket" }).click();
  await p.getByLabel("How much does Tom spend?").fill("4.60");
  await p.getByRole("button", { name: "Check my total" }).click();
  await expect(p.locator(".sm-solved-line")).toContainText("€4.60");
  const left = p.getByLabel("How much money does Tom have left?");
  await left.fill("4.60");
  await p.getByRole("button", { name: "Check typed amount" }).click();
  await expect(msg(p)).toHaveText("That's the spending. Now subtract it from €10.00.");
  for (const c of ["€2", "€2", "€1", "20c", "20c"]) await p.getByRole("button", { name: `Add ${c}`, exact: true }).click();
  await expect(p.locator(".sm-tray-sum")).toHaveText("= €5.40");
  await p.getByRole("button", { name: "Check my coins" }).click();
  await expect(p.locator(".sm-receipt tfoot")).toContainText("Change");
  await expect(p.locator(".sm-receipt tfoot")).toContainText("€5.40");

  await p.getByRole("button", { name: "7. Picnic with €10" }).click();
  await add(p, "Bread"); await add(p, "Cheese"); await add(p, "Juice", 2); await add(p, "Apple", 4);
  await p.getByRole("button", { name: "Check my basket" }).click();
  await p.getByLabel("How much does the picnic cost?").fill("9.9");
  await p.getByRole("button", { name: "Check my total" }).click();
  await p.getByRole("button", { name: "Add 5c", exact: true }).click();
  await p.getByRole("button", { name: "Add 5c", exact: true }).click();
  await p.getByRole("button", { name: "Check my coins" }).click();
  await expect(p.locator(".sm-receipt tfoot")).toContainText("€0.10");

  await p.getByRole("button", { name: "8. Work backwards" }).click();
  await p.getByLabel("How many bananas did you buy?").fill("8.5");
  await p.getByRole("button", { name: "Check", exact: true }).click();
  await expect(msg(p)).toContainText("whole");
  await p.getByLabel("How many bananas did you buy?").fill("8");
  await p.getByRole("button", { name: "Check", exact: true }).click();
  await expect(p.locator(".sm-workings")).toContainText("€2.40 ÷ €0.30 = 8");

  await p.getByRole("button", { name: "9. Spot the mistake" }).click();
  await expect(p.locator(".sm-receipt")).toContainText("€4.20");
  await p.locator(".sm-receipt").getByRole("button", { name: "Bread" }).click();
  await expect(msg(p)).toContainText("That line is right");
  await p.locator(".sm-receipt").getByRole("button", { name: "Milk" }).click();
  const fix = p.getByLabel("What should the milk line say?");
  await fix.fill("4.20");
  await p.getByRole("button", { name: "Check my total" }).click();
  await expect(msg(p)).toContainText("already says");
  await fix.fill("4.80");
  await p.getByRole("button", { name: "Check my total" }).click();
  await expect(p.locator(".sm-workings")).toContainText("4 × €1.20 = €4.80, not €4.20");
  await expect(p.locator(".sm-meme img")).toBeVisible();
});

test("Task 3: sort into shops, totals, cheaper basket, optional mix and match", async ({ page: p }) => {
  await p.goto(`${S}/lesson/shops`);
  await p.getByRole("button", { name: "Check my columns" }).click();
  await expect(msg(p)).toContainText("Place every product first");
  for (const [name, s] of [["Milk", "A"], ["Bread", "B"], ["Juice", "B"], ["Cereal", "B"]]) await p.getByRole("button", { name: `Put ${name} in Shop ${s}` }).click();
  await p.getByRole("button", { name: "Check my columns" }).click();
  await expect(msg(p)).toHaveText("Cereal: compare €2.20 and €2.50. Which is less?");
  await p.getByRole("button", { name: "Put Cereal in Shop A" }).click();
  await p.getByRole("button", { name: "Check my columns" }).click();
  await p.getByRole("button", { name: "Next question" }).click();
  await p.getByLabel("One of each product in Shop A").fill("6.85");
  await p.getByRole("button", { name: "Check my total" }).first().click();
  await expect(msg(p)).toHaveText("That's the other shop's total.");
  await p.getByLabel("One of each product in Shop A").fill("6.70");
  await p.getByRole("button", { name: "Check my total" }).first().click();
  await p.getByLabel("One of each product in Shop B").fill("6.85");
  await p.getByRole("button", { name: "Check my total" }).click();
  await p.getByRole("button", { name: "Next question" }).click();
  await p.getByRole("button", { name: "Shop B" }).click();
  await expect(msg(p)).toContainText("Which one is smaller");
  await p.getByRole("button", { name: "Shop A" }).click();
  await p.getByLabel("How much cheaper is it?").fill("0.15");
  await p.getByRole("button", { name: "Check my total" }).click();
  await expect(p.locator(".sm-good")).toContainText("Shop A, by €0.15");
  await p.getByRole("button", { name: /mix and match/ }).click();
  await expect(p.locator(".sm-story")).toContainText("ignores the cost and time of travelling");
  await p.getByLabel("Cheapest mixed basket (one of each)").fill("6.40");
  await p.getByRole("button", { name: "Check my total" }).click();
  await p.getByLabel("Saving compared with buying everything in Shop A").fill("0.30");
  await p.getByRole("button", { name: "Check my total" }).click();
  await p.getByLabel("Saving compared with buying everything in Shop B").fill("0.45");
  await p.getByRole("button", { name: "Check my total" }).click();
  await expect(p.locator(".sm-good")).toContainText("Correct");
});

test("€20 challenge: empty, over and exact baskets; missions award once; progress isolation and reset", async ({ page: p }) => {
  await p.goto("/");
  await p.evaluate(() => {
    localStorage.clear();
    localStorage.setItem("faboolous-v1", JSON.stringify({ results: { 0: { stars: 3, points: 120, attempts: 1, hints: 0 } }, difficulty: "hard", sound: false, prices: [3, 2, 5], budgetWon: false }));
    localStorage.setItem("faboolous-lesson-v1:understanding-climate", JSON.stringify({ teams: ["A"], awards: { q1: [0] } }));
  });
  await p.goto(`${S}/lesson/budget`);
  await p.getByRole("button", { name: "Submit my basket" }).click();
  await expect(msg(p)).toContainText("empty basket doesn't complete");
  await p.getByRole("button", { name: "Load a basket to repair" }).click();
  await expect(p.locator(".sm-running")).toContainText("Over by €2.10");
  await expect(p.locator(".sm-basket .sm-meme")).toBeVisible();
  await p.getByRole("button", { name: "Submit my basket" }).click();
  await expect(msg(p)).toContainText("Over budget by €2.10");
  await p.getByRole("button", { name: "One fewer pack of cheese" }).click();
  await expect(p.locator(".sm-running")).toContainText("€19.30");
  await p.getByRole("button", { name: "Submit my basket" }).click();
  await expect(msg(p)).toContainText("Within budget: €19.30 spent, €0.70 left.");
  await p.getByRole("radio", { name: /Nearly spent/ }).click();
  await p.getByRole("button", { name: "Check this mission" }).click();
  await p.getByRole("button", { name: "Check this mission" }).click();
  await expect(p.locator(".sm-cheer")).toContainText("1/5 missions done");
  await p.getByRole("radio", { name: /Tight budget/ }).click();
  await p.getByRole("button", { name: "Check this mission" }).click();
  await expect(p.locator(".sm-missions .sm-msg")).toContainText("€9.30 too much");
  await p.getByRole("button", { name: "Empty basket" }).click();
  await add(p, "Cheese", 5); await add(p, "Cereal", 2); await add(p, "Potatoes");
  await expect(p.locator(".sm-running")).toContainText("€20.00");
  await p.getByRole("radio", { name: /Exactly €20/ }).click();
  await p.getByRole("button", { name: "Check this mission" }).click();
  await expect(p.locator(".sm-cheer")).toContainText("2/5 missions done");
  const s = await saved(p);
  expect(s.missions).toEqual(["close", "exact"]);
  expect(s.done["t4-budget"]).toEqual({ stars: 3 });

  // Only this lesson's keys; the maths game and other lessons are untouched.
  const keys = await p.evaluate(() => Object.keys(localStorage).sort());
  expect(keys).toEqual(["faboolous-lesson-v1:supermarket-challenge:shop", "faboolous-lesson-v1:supermarket-challenge:shop:settings", "faboolous-lesson-v1:understanding-climate", "faboolous-v1"]);
  await p.goto(`${S}/lesson`);
  await p.getByText("Teacher tools").click();
  await p.getByRole("button", { name: "Reset this lesson" }).click();
  await p.getByRole("button", { name: "Yes, reset this lesson" }).click();
  await expect(p.locator(".sm-progress-note")).toContainText("0 of 22");
  const after = await p.evaluate(() => Object.fromEntries(Object.keys(localStorage).map((k) => [k, localStorage.getItem(k)])));
  expect(JSON.parse(after["faboolous-v1"]!)).toMatchObject({ difficulty: "hard", results: { 0: { points: 120 } } });
  expect(JSON.parse(after["faboolous-lesson-v1:understanding-climate"]!).awards).toEqual({ q1: [0] });
  expect(JSON.parse(after[KEY]!)).toMatchObject({ done: {}, missions: [], basket: {} });
});

test("perfect finish: one celebration with one airhorn, replay, mute, reduced motion", async ({ page: p }) => {
  await countHorns(p);
  await p.goto("/");
  const core = ["p-cheap", "p-dear", "p-six", "p-bag", "t1-bananas", "t1-apples", "t1-milk", "t1-cereal", "t1-chocolate", "t2-emma", "t2-tom", "t2-carton", "t2-picnic", "t2-backwards", "t2-mistake", "t3-sort", "t3-totals", "t3-choose", "t4-budget", "t5-unit", "t5-line"];
  await p.evaluate(([k, ids]) => {
    localStorage.clear();
    localStorage.setItem(k as string, JSON.stringify({ done: Object.fromEntries((ids as string[]).map((id) => [id, { stars: 3 }])), basket: { cheese: 1, banana: 10 } }));
  }, [KEY, core]);
  await p.goto(`${S}/lesson/explain`);
  await expect(p.locator(".sm-defs")).toContainText("Line total");
  await p.getByRole("button", { name: "We've talked it through" }).click();
  const dialog = p.getByRole("dialog", { name: /Every basket scanned/ });
  await expect(dialog).toBeVisible();
  await expect(dialog.locator(".sm-confetti")).toHaveCount(1);
  await expect(dialog.locator("img")).toHaveJSProperty("complete", true);
  expect(await p.evaluate(() => (window as unknown as { __horns: number }).__horns)).toBe(1);
  await dialog.getByRole("button", { name: "Back to the shop" }).click();
  await expect(dialog).toBeHidden();
  await p.reload(); // a new page: the horn counter restarts at 0
  await expect(dialog).toBeHidden();
  await expect(p.getByText("Thinking shared.")).toBeVisible();
  await p.goto(`${S}/lesson`);
  await p.getByRole("button", { name: "Replay the celebration" }).click();
  await expect(dialog).toBeVisible();
  await p.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  expect(await p.evaluate(() => (window as unknown as { __horns: number }).__horns)).toBe(1);
  await p.getByRole("button", { name: "Mute celebration sound" }).click();
  await p.getByRole("button", { name: "Reduce motion" }).click();
  await p.getByRole("button", { name: "Replay the celebration" }).click();
  await expect(dialog).toBeVisible();
  await expect(dialog.locator(".sm-confetti")).toHaveCount(0);
  expect(await p.evaluate(() => (window as unknown as { __horns: number }).__horns)).toBe(1);
});

test("system reduced motion hides confetti", async ({ page: p }) => {
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.goto(`${S}/lesson/budget`);
  await add(p, "Bread");
  await p.getByRole("radio", { name: /Tight budget/ }).click();
  await p.getByRole("button", { name: "Check this mission" }).click();
  await expect(p.locator(".sm-cheer")).toBeVisible();
  await expect(p.locator(".sm-confetti")).toHaveCount(0);
  await expect(p.getByRole("button", { name: "Reduce motion" })).toBeDisabled();
});

test("print: worksheet has blanks but no answers; key has answers and working", async ({ page: p }) => {
  await p.emulateMedia({ media: "print" });
  await p.goto(`${S}/worksheet`);
  await expect(p.locator(".lx-print-bar")).toBeHidden();
  const sheet = await p.locator(".lx-print").innerText();
  for (const t of ["Bread", "one loaf", "€1.50", "Five bananas", "Spot the mistake", "€4.20", "Shop A", "Name (optional)"]) expect(sheet).toContain(t);
  for (const answer of ["€6.70", "€9.90", "€5.40 ", "Fewest coins"]) expect(sheet).not.toContain(answer);
  await p.goto(`${S}/key`);
  const key = await p.locator(".lx-print").innerText();
  for (const t of ["€4.80", "€4.40", "€3.30", "€9.00", "€7.00", "€9.90", "€0.10", "€6.70", "€6.85", "€0.15", "€6.40", "€0.45", "€3.10", "4 × €1.20 = €4.80, not €4.20", "Pacing", "src/shop.ts"]) expect(key).toContain(t);
  await p.goto(`${S}/sources`);
  await expect(p.locator(".lx-credits")).toContainText("Me leaving the shop");
});
