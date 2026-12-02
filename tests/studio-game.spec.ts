import { expect, test, type Page } from "@playwright/test";

import { showMap, showExtras } from "./studio-helpers";

const L = "/#/lessons";
const PREFS = "faboolous-studio-prefs-v1";
const gameOn = (p: Page) =>
  p.evaluate(
    (k) =>
      localStorage.setItem(
        k,
        JSON.stringify({ game: true, sound: false, memes: true, walk: true }),
      ),
    PREFS,
  );
const sw = (p: Page) => p.getByRole("switch", { name: /Block World/ });

test("switching Block World on and off keeps the same activity, answers and progress; the preference survives a refresh", async ({
  page: p,
}) => {
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.setViewportSize({ width: 1366, height: 768 });
  await p.goto(`${L}/school-of-rock-3/lesson/set-list`);
  const item = (name: string) =>
    p
      .locator(".st-items > button")
      .filter({ has: p.locator("b", { hasText: name }) });
  await item("Permanent Record").click();
  await item("Pushover Polka").click();
  await expect(sw(p)).toHaveAttribute("aria-checked", "false");
  await sw(p).click();
  await expect(
    p.getByRole("img", { name: /Save the Show campus/ }),
  ).toBeHidden();
  await expect(item("Pushover Polka")).toHaveAttribute("aria-pressed", "true");
  expect((await item("Permanent Record").boundingBox())!.y).toBeLessThan(768);
  await showMap(p);
  await expect(
    p.getByRole("img", { name: /Save the Show campus/ }),
  ).toBeVisible();
  await expect(
    p.getByRole("heading", { name: "Set-list showdown" }),
  ).toBeVisible();
  await expect(item("Pushover Polka")).toHaveAttribute("aria-pressed", "true");
  await expect(p.locator(".gw-quest")).toContainText("C. Set-list showdown");
  await p.getByRole("button", { name: "Hide world map", exact: true }).click();
  await p.reload();
  await expect(sw(p)).toHaveAttribute("aria-checked", "true");
  const stored = await p.evaluate(
    (k) => [
      localStorage.getItem(k),
      localStorage.getItem("faboolous-lesson-v1:school-of-rock-3:studio-v1"),
    ],
    PREFS,
  );
  expect(JSON.parse(stored[0]!).game).toBe(true);
  expect(stored[1]).not.toContain('"game"');
  await sw(p).click();
  await expect(p.locator(".gw")).toHaveCount(0);
  await expect(
    p.getByRole("heading", { name: "Set-list showdown" }),
  ).toBeVisible();
  await expect(p.locator(".st-meter")).toContainText("8 / 14 min");
  expect(errors).toEqual([]);
});

test("mission board, world locations and keyboard all open working activities", async ({
  page: p,
}) => {
  await p.goto(L);
  await gameOn(p);
  await p.goto(`${L}/school-of-rock-3/lesson`);
  const board = p.getByRole("navigation", { name: "Mission board" });
  await expect(board.getByRole("link")).toHaveCount(7);
  await board.getByRole("link", { name: /B\. Backstage briefing/ }).click();
  await expect(
    p.getByRole("heading", { name: "Backstage briefing" }),
  ).toBeVisible();
  await p.getByRole("button", { name: "Pairs" }).click();
  await p
    .getByLabel("Leo · guitar card")
    .getByRole("button", { name: /Read privately/ })
    .click();
  await expect(p.getByLabel("Leo · guitar card")).toContainText(
    "I never learned",
  );
  await p.getByRole("link", { name: "Mission board" }).click();
  await p.getByRole("link", { name: /^Main stage: F\. Make the show/ }).click();
  await expect(p.getByRole("heading", { name: "Make the show" })).toBeVisible();
  await p.getByRole("link", { name: "Mission board" }).click();
  await expect(
    p.getByRole("navigation", { name: "Mission board", exact: true }),
  ).toBeVisible();
  const world = p.getByLabel(/Arrow keys move your avatar/);
  await world.focus();
  // The avatar is still at the last location (Main stage); two steps back along the route is the Green room.
  await p.keyboard.press("ArrowLeft");
  await p.keyboard.press("ArrowLeft");
  await p.keyboard.press("Enter");
  await expect(p).toHaveURL(/lesson\/info-gap$/);
  await expect(
    p.getByRole("heading", { name: "Backstage briefing" }),
  ).toBeVisible();
});

test("completing a task rewards it exactly once: repeat checks, rewinds, resets and mode switches add nothing", async ({
  page: p,
}) => {
  await p.goto(L);
  await gameOn(p);
  await p.goto(`${L}/school-of-rock-3/lesson/cold-open`);
  const score = p.locator(".gw-taskbar");
  await expect(score).toContainText("0/7 objectives · 0 XP");
  await p.getByRole("button", { name: /Let Leo improvise/ }).click();
  await expect(score).toContainText("1/7 objectives · 100 XP");
  await expect(p.locator(".gw-reward")).toContainText("+100 XP");
  await p.getByRole("button", { name: "Dismiss" }).click();
  await p.getByRole("button", { name: /Rewind/ }).click();
  await p.getByRole("button", { name: /Call a 2-minute band huddle/ }).click();
  await expect(score).toContainText("1/7 objectives · 100 XP");
  await expect(p.locator(".gw-reward")).toHaveCount(0);
  await sw(p).click();
  await sw(p).click();
  await expect(score).toContainText("1/7 objectives · 100 XP");
  await p.getByRole("button", { name: "Reset activity" }).click();
  await p.getByRole("button", { name: "Yes, clear it" }).click();
  await expect(score).toContainText("0/7 objectives · 0 XP");
  await p.getByRole("button", { name: /Cancel\. It’s a disaster/ }).click();
  await expect(score).toContainText("1/7 objectives · 100 XP");
  await expect(p.locator(".gw-reward")).toHaveCount(0);
  await p.getByRole("link", { name: "Mission board" }).click();
  await expect(
    p.getByRole("link", { name: /A\. Cold open.*Done/ }),
  ).toBeVisible();
  await expect(
    p.getByRole("link", { name: /^Stage door: A\. Cold open \(completed\)/ }),
  ).toBeVisible();
});

test("Weather Island shows exactly the forecast data, including a breaking-weather change", async ({
  page: p,
}) => {
  await p.goto(L);
  await gameOn(p);
  await p.goto(`${L}/final-weather-report/lesson/desk`);
  await showMap(p);
  await expect(
    p.getByRole("img", { name: /^Hilltop: snow, -3°C, wind from NW$/ }).first(),
  ).toBeVisible();
  await p.getByLabel("Hilltop sky").selectOption("sunny");
  await p.getByLabel("Hilltop temperature").fill("0");
  await p.getByLabel("Hilltop wind").selectOption("SE");
  await expect(
    p.locator(".gw-place", { has: p.locator("text=Hilltop") }),
  ).toHaveAttribute("aria-label", "Hilltop: sunny, 0°C, wind from SE");
  await expect(p.getByText("Invented classroom data")).toBeVisible();
  await p.getByRole("link", { name: "Mission board" }).click();
  await p
    .getByRole("navigation", { name: "Mission board" })
    .getByRole("link", { name: /F\. Breaking weather/ })
    .click();
  await showMap(p);
  await p.getByRole("button", { name: "Raise Group number" }).click();
  await p.getByRole("button", { name: /Reveal breaking weather/ }).click();
  await expect(
    p.locator(".gw-place", { has: p.locator("text=Port Amber") }),
  ).toHaveAttribute(
    "aria-label",
    "Port Amber: rain, 9°C, wind from W, warning",
  );
});

test("three visibly different worlds with their own guides; touch and controls work; memes and sound stay optional", async ({
  browser,
}) => {
  const ctx = await browser.newContext({
    hasTouch: true,
    viewport: { width: 390, height: 844 },
  });
  const p = await ctx.newPage();
  await p.goto(L);
  await gameOn(p);
  const seen: string[] = [];
  for (const [id, world, guide] of [
    ["school-of-rock-3", "Save the Show campus", "Max"],
    ["final-weather-report", "Weather Island", "Nimbus"],
    ["beauty-beyond-appearances", "Photo Day Studio", "Rio"],
  ]) {
    await p.goto(`${L}/${id}/lesson`);
    await expect(p.getByRole("img", { name: new RegExp(world) })).toBeVisible();
    await expect(p.getByRole("note", { name: `${guide} says` })).toBeVisible();
    seen.push((await p.locator(".gw").getAttribute("class")) ?? "");
    expect(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `${id} fits a phone`,
    ).toBe(true);
  }
  expect(new Set(seen).size).toBe(3);
  await p
    .getByRole("navigation", { name: "Mission board" })
    .getByRole("link", { name: /1\. The invitation/ })
    .tap();
  await p.locator(".lx-options > button").nth(1).tap();
  await p.getByRole("button", { name: "Check my answer", exact: true }).tap();
  await expect(p.locator(".bs-meme")).toBeVisible();
  await p.getByRole("button", { name: "Next block", exact: true }).tap();
  await p.locator(".lx-options > button").nth(0).tap();
  await p.getByRole("button", { name: "Check my answer", exact: true }).tap();
  await expect(p.locator(".gw-taskbar")).toContainText("1/9 objectives");
  await showMap(p);
  const mute = p.getByRole("button", { name: "Turn sound on" });
  await expect(mute).toHaveAttribute("aria-pressed", "false");
  await mute.tap();
  await expect(p.getByRole("button", { name: "Mute sound" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await p.goto(`${L}/beauty-beyond-appearances/lesson/story-invite`);
  await expect(p.locator(".bs-meme")).toBeVisible();
  await p.locator(".st-iconbtn").tap();
  await expect(p.locator(".bs-meme")).toHaveCount(0);
  await p.reload();
  await expect(p.locator(".bs-meme")).toHaveCount(0);
  await ctx.close();
});

test("reduced motion: no walking animation", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const p = await ctx.newPage();
  await p.goto(L);
  await gameOn(p);
  await p.goto(`${L}/final-weather-report/lesson`);
  expect(
    await p
      .locator(".gw-player")
      .evaluate((e) => getComputedStyle(e).transitionDuration),
  ).toBe("0s");
  await ctx.close();
});
