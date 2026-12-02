import { test, expect } from "@playwright/test";

const C = "/#/lessons/understanding-climate";

test("library, direct links, navigation and the warm-up reveal", async ({ page: p }) => {
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto("/#/lessons");
  await p.getByRole("link", { name: /Understanding Climate/ }).first().click();
  await expect(p).toHaveURL(/lessons\/understanding-climate$/);
  await expect(p.getByRole("heading", { name: /Understanding Climate/ })).toBeVisible();
  for (const label of ["Presentation", "Conversation", "Team quiz", "Climate Experts worksheet", "Groups & research cards", "Teacher notes & answers"])
    await expect(p.getByRole("link", { name: label, exact: true })).toBeVisible();
  await p.goto(`${C}/presentation/warmup`);
  await p.reload();
  await p.getByLabel("Meaning for The temperature is 25 °C right now.").selectOption("A");
  await p.getByLabel("Meaning for It often rains in tropical regions.").selectOption("A");
  await expect(p.locator(".lx-item-why")).toHaveCount(0);
  await p.getByRole("button", { name: "Reveal answer" }).click();
  await expect(p.locator(".lx-match li").nth(2).locator(".ok")).toBeVisible();
  await expect(p.locator(".lx-match li").nth(4).locator(".bad")).toBeVisible();
  await expect(p.locator(".lx-match li").nth(2)).toContainText("Present Simple, but still weather");
  await p.keyboard.press("ArrowRight");
  await expect(p).toHaveURL(/presentation\/difference$/);
  await p.goBack();
  await expect(p).toHaveURL(/presentation\/warmup$/);
  expect(errors).toEqual([]);
});

test("every slide's images load; the map has a text legend and labelled pins", async ({ page: p }) => {
  await p.goto(`${C}/presentation/intro`);
  const n = Number((await p.locator(".lx-nav span").textContent())!.split("/")[1]);
  for (let i = 0; i < n; i++) {
    await expect(p.locator(".lx-nav span")).toHaveText(`${i + 1} / ${n}`);
    for (const img of await p.locator(".lx-slide img").all()) {
      await expect(img).toHaveJSProperty("complete", true);
      expect(await img.evaluate((e: HTMLImageElement) => e.naturalWidth), (await img.getAttribute("src"))!).toBeGreaterThan(0);
    }
    await expect(p.locator(".lx-missing")).toHaveCount(0);
    if (i < n - 1) await p.getByRole("button", { name: "Next slide" }).click();
  }
  await p.goto(`${C}/presentation/map`);
  await expect(p.getByRole("list", { name: "Map legend" })).toContainText("Continental cold winters, warm summers");
  await expect(p.locator(".lx-pin")).toHaveCount(8);
  await expect(p.locator(".lx-pin span", { hasText: "Riga" })).toBeVisible();
});

test("quiz scoring is per lesson; typed worksheet and group list are stored separately", async ({ page: p }) => {
  await p.goto("/");
  const maths = JSON.stringify({ results: { 0: { stars: 2, points: 80, attempts: 1, hints: 0 } }, difficulty: "easy", sound: false, prices: [3, 2, 5], budgetWon: false });
  await p.evaluate((v) => {
    localStorage.clear();
    localStorage.setItem("faboolous-v1", v);
  }, maths);
  await p.goto(`${C}/quiz/q7`);
  await expect(p.getByText("all pairs = 1 point")).toBeVisible();
  const award = p.locator(".lx-award").getByRole("button", { name: "Team A" });
  await award.click();
  await award.click(); // correction: no duplicate point
  await award.click();
  await expect(p.locator(".lx-total").first()).toHaveText("1");
  await p.goto("/#/lessons/beauty-around-the-world/quiz/q1");
  await expect(p.locator(".lx-total").first()).toHaveText("0");

  await p.goto(`${C}/activity`);
  await p.getByLabel("Climate zone or country:").fill("Singapore");
  await p.getByLabel("FACT 1").fill("It rains in every month.");
  await p.getByLabel("We use the Present Simple.").check();
  await p.goto(`${C}/research`);
  await p.getByLabel("Group 1 members").fill("Anna, Ben");
  await p.reload();
  await expect(p.getByLabel("Group 1 members")).toHaveValue("Anna, Ben");
  await p.goto(`${C}/activity`);
  await expect(p.getByLabel("FACT 1")).toHaveValue("It rains in every month.");
  await expect(p.getByLabel("We use the Present Simple.")).toBeChecked();

  const store = await p.evaluate(() => Object.fromEntries(Object.keys(localStorage).map((k) => [k, localStorage.getItem(k)!])));
  expect(Object.keys(store).sort()).toEqual(
    ["faboolous-lesson-v1:understanding-climate", "faboolous-lesson-v1:understanding-climate:form", "faboolous-lesson-v1:understanding-climate:groups", "faboolous-v1"].concat(
      store["faboolous-lesson-v1:beauty-around-the-world"] ? ["faboolous-lesson-v1:beauty-around-the-world"] : [],
    ).sort(),
  );
  expect(JSON.parse(store["faboolous-lesson-v1:understanding-climate"]).awards).toEqual({ q7: [0] });
  expect(store["faboolous-lesson-v1:understanding-climate"]).not.toContain("Singapore");
  expect(JSON.parse(store["faboolous-v1"])).toMatchObject({ difficulty: "easy", results: { 0: { points: 80 } } });

  // Clearing the worksheet needs confirmation and leaves quiz scores alone.
  await p.getByRole("button", { name: "Clear" }).click();
  await p.getByRole("button", { name: "Yes, clear typed answers" }).click();
  await expect(p.getByLabel("FACT 1")).toHaveValue("");
  await p.goto(`${C}/quiz/q7`);
  await expect(p.locator(".lx-total").first()).toHaveText("1");
});

test("print: two-page worksheet keeps its writing columns; cards and key print without controls", async ({ page: p }) => {
  await p.emulateMedia({ media: "print" });
  await p.goto(`${C}/activity`);
  await expect(p.locator(".lx-form-page")).toHaveCount(2);
  await expect(p.getByRole("button", { name: "Print blank copy" })).toBeHidden();
  await expect(p.locator(".lx-form-help")).toBeHidden();
  await expect(p.getByLabel("Team members:")).toBeVisible(); // the global print CSS must not hide the answer column
  await expect(p.getByLabel("FACT 3")).toBeVisible();
  await expect(p.locator(".lx-form-page").nth(1)).toHaveCSS("break-before", "page");
  await p.goto(`${C}/research`);
  await expect(p.locator(".lx-rcard")).toHaveCount(6);
  await expect(p.getByRole("button", { name: /Remove group/ }).first()).toBeHidden();
  await p.goto(`${C}/key`);
  await expect(p.getByText("Evidence: 2:13–2:20")).toBeVisible();
  await p.goto(`${C}/handout`);
  const text = await p.locator(".lx-handout").innerText();
  for (const secret of ["Teacher only", "Kalvāne", "Model answer"]) expect(text).not.toContain(secret);
  await expect(p.locator(".lx-meme")).toHaveCount(0);
});
