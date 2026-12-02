import { test, expect, Page } from "@playwright/test";
async function add(p: Page, label: string, count: number) {
  for (let i = 0; i < count; i++)
    await p.getByRole("button", { name: `Add ${label}`, exact: true }).click();
}
async function check(p: Page) {
  await p.getByRole("button", { name: "Check my plan" }).click();
}
async function next(p: Page) {
  await expect(p.getByText("MISSION COMPLETE", { exact: true })).toBeVisible();
  await p.getByRole("button", { name: "Next mission" }).click();
}
test("all eight activities, retries, persistence and the budget finale", async ({
  page: p,
}) => {
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  // Root → library → Maths → the original adventure, through its registered lesson.
  await p.goto("/");
  await expect(p).toHaveURL(/#\/lessons$/);
  await p.getByRole("group", { name: "Subject" }).getByRole("button", { name: /^Maths/ }).click();
  await expect(p.locator(".lx-card")).toHaveCount(4);
  await p.getByRole("link", { name: /Maths Part 1: Fa-Boo-Lous Food Adventure/ }).first().click();
  await expect(p).toHaveURL(/lessons\/food-adventure$/);
  await p.getByRole("link", { name: "Start lesson" }).click();
  await expect(p).toHaveURL(/food-adventure\/lesson$/);
  await p.screenshot({ path: "tests/home-desktop.png", fullPage: true });
  await expect(p.getByRole("button", { name: /LEVEL 02/ })).toBeDisabled();
  await p.getByRole("button", { name: "Let’s get this party started" }).click();
  await expect(p).toHaveURL(/lesson\/level-1$/);
  await check(p);
  await expect(p.locator(".feedback")).toContainText("Nearly");
  await p.getByRole("button", { name: /Get a hint/ }).click();
  await add(p, "Cake packs", 3);
  await check(p);
  // Saved at once: a refresh on the mission's address replays it, and level 2 is now open.
  await expect(p.getByText("MISSION COMPLETE", { exact: true })).toBeVisible();
  await p.reload();
  await expect(p.getByRole("button", { name: "Check my plan" })).toBeVisible();
  await p.goto("/#/lessons/food-adventure/lesson");
  await expect(p.getByRole("button", { name: /LEVEL 02/ })).toBeEnabled();
  await expect(p.getByText("1 / 8")).toBeVisible();
  await p.getByRole("button", { name: /LEVEL 02/ }).click();
  await expect(p).toHaveURL(/lesson\/level-2$/);
  await p.goBack();
  await expect(p.getByRole("button", { name: /LEVEL 02/ })).toBeVisible();
  await p.goForward();
  await expect(p).toHaveURL(/lesson\/level-2$/);
  for (let i = 0; i < 9; i++)
    await p.getByRole("button", { name: /Cut one large roll/ }).click();
  await check(p);
  await next(p);
  for (let i = 0; i < 20; i++)
    await p.getByRole("button", { name: "Carve a cube" }).click();
  await check(p);
  await next(p);
  for (let i = 1; i <= 3; i++)
    await p
      .getByRole("button", { name: `Crisp pack ${i}`, exact: true })
      .click();
  await check(p);
  await next(p);
  await add(p, "Bread loaves", 3);
  await add(p, "Roll packs", 6);
  await p.getByLabel("How many rolls will be left over?").fill("1");
  await check(p);
  await next(p);
  for (let i = 1; i <= 24; i++)
    await p
      .getByRole("button", { name: `Pair pineapple chunk ${i}`, exact: true })
      .click();
  await p.getByLabel("Total cheese needed (grams)").fill("360");
  await check(p);
  await next(p);
  await p.getByRole("button", { name: "No, a shortage" }).click();
  await p.getByLabel("Guests served by the original 4 packs").fill("28");
  await add(p, "Total packs to buy", 5);
  await check(p);
  await next(p);
  for (const [guests, pizzas] of [
    [5, 2],
    [8, 2],
    [13, 4],
    [21, 6],
  ]) {
    await add(p, "Whole pizzas", pizzas);
    for (let i = 1; i <= guests; i++)
      await p
        .getByRole("button", { name: `Serve guest ${i}`, exact: true })
        .click();
    await check(p);
  }
  await expect(p.getByText("MISSION COMPLETE", { exact: true })).toBeVisible();
  await p.getByRole("button", { name: "The final party challenge" }).click();
  await add(p, "Cake packs", 2);
  await add(p, "Crisp packs", 3);
  await add(p, "Whole pizzas", 5);
  await p.getByRole("button", { name: "Let’s throw this party!" }).click();
  await expect(
    p.getByRole("heading", { name: "The party is fa-boo-lous!" }),
  ).toBeVisible();
  await expect(p).toHaveURL(/lesson\/finale$/);
  // The finale is addressable because it reads saved progress, not in-memory state.
  await p.reload();
  await expect(
    p.getByRole("heading", { name: "The party is fa-boo-lous!" }),
  ).toBeVisible();
  await p.goto("/#/lessons/food-adventure/lesson");
  await expect(p.getByText("24 stars collected")).not.toBeVisible();
  await expect(p.getByText("22 stars collected")).toBeVisible();
  await p.goto("/#/lessons/food-adventure");
  await p.getByRole("link", { name: "Teacher notes & answers" }).click();
  await expect(p).toHaveURL(/food-adventure\/key$/);
  await expect(p.getByText("8/8", { exact: true })).toBeVisible();
  await p.getByRole("navigation", { name: "Lesson navigation" }).getByRole("link", { name: "All lessons" }).click();
  await expect(p.getByRole("heading", { name: "Open a lesson. Open a world.", level: 1 })).toBeVisible();
  expect(errors).toEqual([]);
});
test("mobile, hard validation, practice and reset", async ({ page: p }) => {
  await p.setViewportSize({ width: 390, height: 844 });
  await p.goto("/#/lessons/food-adventure/lesson");
  await p.screenshot({ path: "tests/home-mobile.png", fullPage: true });
  expect(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  ).toBe(true);
  await p.getByRole("button", { name: /hard/i, exact: false }).first().click();
  await p.getByRole("button", { name: "Let’s get this party started" }).click();
  await add(p, "Cake packs", 3);
  await check(p);
  await expect(p.locator(".feedback")).toContainText("Nearly");
  await p.screenshot({ path: "tests/game-mobile.png", fullPage: true });
  await p.getByLabel("Hard challenge: cakes left over?").fill("4");
  await check(p);
  await expect(p.getByText("MISSION COMPLETE", { exact: true })).toBeVisible();
  await p.getByRole("button", { name: "Back to my adventure" }).click();
  await p.getByRole("button", { name: "Fancy a little practice?" }).click();
  await expect(p.getByText("PRACTICE · NEW NUMBERS")).toBeVisible();
  await expect(p).toHaveURL(/lesson\/practice-2$/); // the next unfinished mission
  await p.getByRole("button", { name: "Back to adventure" }).click();
  await p.locator(".lx-bar summary").click();
  await p.getByRole("link", { name: "Teacher notes & answers" }).click();
  await p.getByRole("button", { name: "Reset all progress" }).click();
  await p.getByRole("button", { name: "Reset and restart" }).click();
  await expect(p.getByText("0 stars collected")).toBeVisible();
});
