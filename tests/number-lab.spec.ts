import { test, expect } from "@playwright/test";
const B = "/#/lessons/addition-adventure/lesson/";
test("counter model checks both groups and saves a station badge without affecting maths", async ({
  page: p,
}) => {
  await p.goto("/");
  await p.evaluate(() =>
    localStorage.setItem(
      "faboolous-v1",
      JSON.stringify({
        results: {},
        difficulty: "hard",
        sound: false,
        prices: [3, 2, 5],
        budgetWon: false,
      }),
    ),
  );
  await p.goto(B + "counters");
  await p
    .getByRole("button", { name: "Build the first group for me", exact: true })
    .click();
  await p.getByRole("button", { name: "Check my model", exact: true }).click();
  await expect(p.getByRole("status")).toContainText("15 blue and 3 orange");
  await p.getByRole("button", { name: "🟠 Add more", exact: true }).click();
  for (const i of [16, 17, 18])
    await p
      .getByRole("button", { name: `Space ${i}: empty`, exact: true })
      .click();
  await p.getByRole("button", { name: "Check my model", exact: true }).click();
  await expect(p.getByRole("status")).toContainText("There are 18 altogether");
  await expect(p.locator(".nl-progress b")).toHaveText("1 / 6");
  await p.reload();
  await expect(p.locator(".nl-progress b")).toHaveText("1 / 6");
  await p
    .getByRole("button", { name: "Reset station badges", exact: true })
    .click();
  await expect(p.locator(".nl-progress b")).toHaveText("1 / 6");
  await p
    .getByRole("button", { name: "Yes, clear workshop progress", exact: true })
    .click();
  await expect(p.locator(".nl-progress b")).toHaveText("0 / 6");
  expect(
    await p.evaluate(
      () => JSON.parse(localStorage.getItem("faboolous-v1")!).difficulty,
    ),
  ).toBe("hard");
});
test("count on, subtraction direction and word problems including two-step stretch", async ({
  page: p,
}) => {
  await p.goto(B + "line");
  await p.getByRole("button", { name: "Land on 8", exact: true }).click();
  await expect(p.getByRole("status")).toContainText(
    "starting number is not a jump",
  );
  for (const n of [9, 10, 11, 12, 13])
    await p.getByRole("button", { name: `Land on ${n}`, exact: true }).click();
  await expect(p.getByRole("status")).toContainText("8 + 5 = 13");
  await p.getByRole("button", { name: "14 − 6", exact: true }).click();
  for (const n of [13, 12, 11, 10, 9, 8])
    await p.getByRole("button", { name: `Land on ${n}`, exact: true }).click();
  await expect(p.getByRole("status")).toContainText("14 − 6 = 8");
  await p.goto(B + "stories");
  await p
    .getByRole("button", { name: "Challenge · to 100", exact: true })
    .click();
  await p
    .getByRole("textbox", { name: /How many stamps does Lauren have/ })
    .fill("45");
  await p
    .getByRole("button", { name: "Check answer", exact: true })
    .nth(0)
    .click();
  await p
    .getByRole("textbox", { name: /How many more stamps fill/ })
    .fill("15");
  await p
    .getByRole("button", { name: "Check answer", exact: true })
    .nth(1)
    .click();
  await expect(p.locator(".nl-solved")).toHaveCount(2);
  await expect(p.locator(".nl-progress b")).toHaveText("2 / 6");
});
test("maze wrong branch stays put; all eight correct branches reach the finish", async ({
  page: p,
}) => {
  await p.goto(B + "maze");
  const wrong = p.locator(".nl-maze-exit").filter({ hasNotText: "13" }).first();
  await wrong.click();
  await expect(p.locator(".nl-maze-progress")).toHaveText(
    "0 / 8 clearings solved",
  );
  await expect(p.getByRole("status")).toContainText("does not match");
  for (const n of [13, 9, 15, 12, 14, 19, 7, 17])
    await p
      .getByRole("button", { name: `Take path ${n}`, exact: true })
      .click();
  await expect(p.locator(".nl-maze-progress")).toHaveText(
    "8 / 8 clearings solved",
  );
  await expect(p.getByRole("status")).toContainText("Treasure found");
  await expect(p.locator(".nl-maze-exit")).toHaveCount(0);
  await p.reload();
  await expect(p.locator(".nl-progress b")).toHaveText("1 / 6");
});
test("more mazes: pick the pumpkin patch, finish it, and its tick survives a refresh", async ({
  page: p,
}) => {
  await p.goto(B + "maze");
  await expect(p.getByRole("group", { name: "Choose a maze" }).getByRole("button")).toHaveCount(5);
  await p.getByRole("button", { name: /Pumpkin patch/ }).click();
  await expect(p.getByRole("heading", { name: /Pumpkin patch/ })).toBeVisible();
  for (const n of [15, 9, 12, 8, 11, 13, 16, 7])
    await p.getByRole("button", { name: `Take path ${n}`, exact: true }).click();
  await expect(p.getByRole("status")).toContainText("Treasure found");
  await expect(p.getByRole("button", { name: /Next maze: .*Owl forest/ })).toBeVisible();
  await p.reload();
  await expect(p.getByRole("button", { name: /Pumpkin patch.*finished/ })).toBeVisible();
  await expect(p.locator(".nl-progress b")).toHaveText("1 / 6");
});
test("counting patterns, keyboard use, responsive layout and original resources", async ({
  page: p,
}) => {
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(B + "count");
  for (const n of Array.from({ length: 20 }, (_, i) => i + 1))
    await p
      .locator(".nl-number-cards")
      .getByRole("button", { name: String(n), exact: true })
      .click();
  await p.getByRole("button", { name: "Back from 20", exact: true }).click();
  for (const n of Array.from({ length: 20 }, (_, i) => 20 - i))
    await p
      .locator(".nl-number-cards")
      .getByRole("button", { name: String(n), exact: true })
      .click();
  await p.getByRole("button", { name: "Count in twos", exact: true }).click();
  for (const n of [2, 4, 6, 8, 10, 12, 14, 16, 18, 20])
    await p
      .locator(".nl-number-cards")
      .getByRole("button", { name: String(n), exact: true })
      .click();
  await expect(p.locator(".nl-progress b")).toHaveText("1 / 6");
  for (const width of [320, 390, 768, 1366]) {
    await p.setViewportSize({ width, height: 844 });
    for (const tab of ["counters", "line", "stories", "maze", "finish"]) {
      await p.goto(B + tab);
      expect(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${width} ${tab}`,
      ).toBe(true);
    }
  }
  await p.goto(B + "counters");
  const cell = p.getByRole("button", { name: "Space 1: empty", exact: true });
  await cell.focus();
  await p.keyboard.press("Enter");
  await expect(
    p.getByRole("button", { name: "Space 1: blue", exact: true }),
  ).toBeVisible();
  for (const name of ["middle", "higher", "maze"]) {
    const r = await p.request.get(`/lessons/addition/original-${name}.pdf`);
    expect((await r.body()).subarray(0, 4).toString()).toBe("%PDF");
  }
  await p.goto("/#/lessons/supermarket-challenge");
  await expect(
    p.locator(".lx-series").getByRole("link", { name: /Maths Part 3: Number Explorers/ }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});
test("quick challenge answers, print pages and teacher key derive from the tasks", async ({
  page: p,
}) => {
  await p.goto(B + "finish");
  for (const [i, n] of [9, 13, 14, 19].entries()) {
    await p.locator(".nl-answer input").nth(i).fill(String(n));
    await p
      .getByRole("button", { name: "Check answer", exact: true })
      .nth(i)
      .click();
  }
  await expect(p.locator(".nl-celebrate")).toContainText("Four solved");
  await p.goto("/#/lessons/addition-adventure/activity");
  await p.emulateMedia({ media: "print" });
  await expect(p.locator(".lx-form-page")).toHaveCount(2);
  await expect(
    p.getByRole("button", { name: "Print blank copy" }),
  ).toBeHidden();
  await p.goto("/#/lessons/addition-adventure/key");
  await expect(p.locator(".lx-print")).toContainText(
    "Stamp collector: 26 + 19 = 45; 60 − 45 = 15",
  );
});
