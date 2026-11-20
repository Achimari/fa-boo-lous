import { test, expect } from "@playwright/test";

const W = "/#/lessons/final-weather-report";

test("library, climate connection, direct links and hidden notes", async ({ page: p }) => {
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto("/#/lessons");
  await p.getByRole("link", { name: /Final Project: Weather Report/ }).first().click();
  await expect(p).toHaveURL(/lessons\/final-weather-report$/);
  await expect(p.getByRole("link", { name: "Weather Report worksheet", exact: true })).toBeVisible();
  await p.getByRole("link", { name: /Previous lesson: Understanding Climate/ }).click();
  await expect(p).toHaveURL(/lessons\/understanding-climate$/);
  await expect(p.getByRole("link", { name: /Final Project: Weather Report/ })).toBeVisible();
  await p.goto(`${W}/presentation/forecast-map`);
  await p.reload();
  await expect(p.getByRole("img", { name: /Invented practice forecast/ })).toBeVisible();
  await expect(p.getByRole("list", { name: "Map legend" })).toContainText("Warning triangle");
  await expect(p.locator(".lx-notes")).toHaveCount(0);
  await p.keyboard.press("n");
  await expect(p.locator(".lx-notes")).toContainText("Invented data");
  await p.keyboard.press("ArrowRight");
  await expect(p).toHaveURL(/forecast-talk$/);
  await expect(p.locator(".lx-notes")).toHaveCount(0);
  await p.goBack();
  await expect(p).toHaveURL(/forecast-map$/);
  const pdf = await p.request.get("/lessons/weather/original-weather-report.pdf");
  expect(pdf.status()).toBe(200);
  expect((await pdf.body()).subarray(0, 4).toString()).toBe("%PDF");
  expect(errors).toEqual([]);
});

test("tense sorting, controlled reveals and separate grammar practice", async ({ page: p }) => {
  await p.goto(`${W}/presentation/tense-check`);
  await p.getByLabel("Meaning for The temperature is 5°C.").selectOption("A");
  await p.getByLabel("Meaning for It is raining lightly.").selectOption("B");
  await expect(p.locator(".lx-item-why")).toHaveCount(0);
  await p.getByRole("button", { name: "Reveal answer", exact: true }).click();
  await expect(p.locator(".lx-match li").first().locator(".ok")).toBeVisible();
  await expect(p.locator(".lx-match li").first()).toContainText("Present Simple can describe current weather too");
  await p.goto(`${W}/presentation/grammar-practice`);
  for (const [i, answer] of ["is raining", "are falling", "snows", "is", "may", "should"].entries())
    await p.getByLabel(`Answer ${i + 1}`, { exact: true }).fill(answer);
  await p.getByRole("button", { name: "Check this exercise" }).click();
  await expect(p.getByRole("status")).toContainText("Exercise score: 6 / 6");
  await p.goto(`${W}/quiz/q1`);
  await expect(p.locator(".lx-total").first()).toHaveText("0");
  await p.goto(`${W}/conversation`);
  await expect(p.getByText("What is the difference between weather and climate?", { exact: true })).toBeVisible();
});

test("project work and checklist persist separately from quiz, climate and maths", async ({ page: p }) => {
  await p.goto("/");
  await p.evaluate(() => {
    localStorage.setItem("faboolous-v1", JSON.stringify({ results: {}, difficulty: "easy", sound: false, prices: [3, 2, 5], budgetWon: false }));
    localStorage.setItem("faboolous-lesson-v1:understanding-climate:form", JSON.stringify({ place: "Singapore" }));
  });
  await p.goto(`${W}/activity`);
  await expect(p.locator(".lx-form-page")).toHaveCount(3);
  await p.getByLabel("Region and location:", { exact: true }).fill("Cloud Island, imaginary Baltic region");
  await p.getByLabel("Our weather report:", { exact: true }).fill("Good morning! It is raining lightly on Cloud Island.");
  await p.getByLabel("We use at least five different weather expressions.").check();
  await p.reload();
  await expect(p.getByLabel("Region and location:", { exact: true })).toHaveValue(/Cloud Island/);
  await expect(p.getByLabel("We use at least five different weather expressions.")).toBeChecked();
  await p.goto(`${W}/quiz/q1`);
  await p.locator(".lx-award").getByRole("button", { name: "Team A", exact: true }).click();
  await expect(p.locator(".lx-total").first()).toHaveText("1");
  await p.goto("/#/lessons/understanding-climate/quiz/q1");
  await expect(p.locator(".lx-total").first()).toHaveText("0");
  await p.goto(`${W}/activity`);
  await p.getByRole("button", { name: "Clear", exact: true }).click();
  await expect(p.getByLabel("Region and location:", { exact: true })).toHaveValue(/Cloud Island/);
  await p.getByRole("button", { name: "Yes, clear typed answers" }).click();
  await expect(p.getByLabel("Region and location:", { exact: true })).toHaveValue("");
  await p.goto(`${W}/quiz/q1`);
  await expect(p.locator(".lx-total").first()).toHaveText("1");
  const state = await p.evaluate(() => ({
    maths: JSON.parse(localStorage.getItem("faboolous-v1")!),
    climate: JSON.parse(localStorage.getItem("faboolous-lesson-v1:understanding-climate:form")!),
  }));
  expect(state.maths.difficulty).toBe("easy");
  expect(state.climate.place).toBe("Singapore");
});

test("every slide loads its images; small laptop and mobile layouts stay within the screen", async ({ page: p }) => {
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.setViewportSize({ width: 1366, height: 768 });
  await p.goto(`${W}/presentation/forecast-map`);
  const map = await p.locator(".lx-map-fig").boundingBox();
  const legend = await p.getByRole("list", { name: "Map legend" }).boundingBox();
  const nav = await p.locator(".lx-stage .lx-nav").boundingBox();
  expect(map!.y + map!.height).toBeLessThanOrEqual(nav!.y);
  expect(legend!.y + legend!.height).toBeLessThanOrEqual(nav!.y);
  await p.goto(`${W}/presentation/intro`);
  const n = Number((await p.locator(".lx-nav span").textContent())!.split("/")[1]);
  for (let i = 0; i < n; i++) {
    await expect(p.locator(".lx-nav span")).toHaveText(`${i + 1} / ${n}`);
    for (const img of await p.locator(".lx-slide img").all()) {
      await expect(img).toHaveJSProperty("complete", true);
      expect(await img.evaluate((e: HTMLImageElement) => e.naturalWidth), (await img.getAttribute("src"))!).toBeGreaterThan(0);
    }
    expect(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if (i < n - 1) await p.getByRole("button", { name: "Next slide" }).click();
  }
  for (const width of [320, 390, 768]) {
    await p.setViewportSize({ width, height: 844 });
    for (const view of ["activity", "presentation/forecast-map", "presentation/tense-check"]) {
      await p.goto(`${W}/${view}`);
      expect(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}: ${view}`).toBe(true);
    }
  }
  expect(errors).toEqual([]);
});

test("printing keeps the planner and answer spaces; teacher key and student handout are separate", async ({ page: p }) => {
  await p.emulateMedia({ media: "print" });
  await p.goto(`${W}/activity`);
  await expect(p.locator(".lx-print")).toHaveCSS("margin-top", "0px");
  await expect(p.locator(".lx-form-page")).toHaveCount(3);
  await expect(p.locator(".lx-form-page").nth(1)).toHaveCSS("break-before", "page");
  await expect(p.getByLabel("Our weather report:", { exact: true })).toBeVisible();
  await expect(p.getByRole("button", { name: "Print blank copy" })).toBeHidden();
  await p.goto(`${W}/key`);
  await expect(p.getByText("In-slide checks (not scored)")).toBeVisible();
  await expect(p.locator(".lx-print")).toContainText("Is 5°C: Present Simple, state now");
  await p.goto(`${W}/handout`);
  await expect(p.locator(".lx-handout")).not.toContainText("Assumed B1–B2");
  await expect(p.locator(".lx-meme")).toHaveCount(0);
  await expect(p.locator(".lx-why")).toHaveCount(0);
});
