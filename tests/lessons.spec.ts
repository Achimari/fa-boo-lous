import { test, expect } from "@playwright/test";

const B = "/#/lessons/beauty-around-the-world";

test("direct links, refresh, Back/Forward and unknown routes", async ({ page: p }) => {
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(`${B}/presentation/proverb`);
  await expect(p.getByText("BEAUTY IS IN THE EYE OF THE BEHOLDER.")).toBeVisible();
  await p.reload();
  await expect(p.getByText("BEAUTY IS IN THE EYE OF THE BEHOLDER.")).toBeVisible();
  await p.keyboard.press("ArrowRight");
  await expect(p).toHaveURL(/presentation\/proverb-meaning$/);
  await p.goBack();
  await expect(p).toHaveURL(/presentation\/proverb$/);
  await p.goForward();
  await expect(p).toHaveURL(/proverb-meaning$/);
  await p.goto(`${B}/presentation/nope`);
  await expect(p.getByText("Slide “nope” doesn't exist")).toBeVisible();
  await p.goto("/#/lessons/no-such-lesson");
  await expect(p.getByRole("heading", { name: "Not found" })).toBeVisible();
  await p.goto(`${B}/banana`);
  await expect(p.getByText("“banana” is not a lesson view.")).toBeVisible();
  // Unsupported view for this lesson: a clear message, not an unrelated screen.
  await p.goto("/#/lessons/supermarket-challenge/quiz");
  await expect(p.getByText("This lesson has no team quiz.")).toBeVisible();
  // A clean visit opens the library; the maths game is a lesson in it.
  await p.goto("/");
  await expect(p).toHaveURL(/#\/lessons$/);
  await expect(p.getByRole("heading", { name: "Open a lesson. Open a world.", level: 1 })).toBeVisible();
  await p.getByRole("group", { name: "Subject" }).getByRole("button", { name: /^Maths/ }).click();
  await expect(p).toHaveURL(/#\/lessons\?subject=maths$/);
  await p.getByRole("link", { name: /Fa-Boo-Lous Food Adventure/ }).first().click();
  await p.getByRole("link", { name: "Start lesson" }).click();
  await expect(p.getByRole("button", { name: "Let’s get this party started" })).toBeVisible();
  // Brand returns to the library with the teacher's filter still applied.
  await p.getByRole("link", { name: "Curioport: lesson library" }).click();
  await expect(p).toHaveURL(/subject=maths$/);
  await expect(p.getByRole("button", { name: /^Maths/ })).toHaveAttribute("aria-pressed", "true");
  expect(errors).toEqual([]);
});

test("notes hidden by default and on slide change; reveals are deliberate", async ({ page: p }) => {
  await p.goto(`${B}/presentation/photo-2`);
  await expect(p.locator(".lx-notes")).toHaveCount(0);
  await expect(p.locator(".lx-main")).not.toContainText("Apatani");
  await p.keyboard.press("n");
  await expect(p.locator(".lx-notes")).toContainText("Apatani");
  await p.keyboard.press("ArrowRight");
  await expect(p.locator(".lx-notes")).toHaveCount(0);
  await p.goto(`${B}/presentation/check-2`);
  await expect(p.locator(".lx-main")).not.toContainText("Ziro");
  await expect(p.locator(".lx-why")).toHaveCount(0);
  await p.getByRole("button", { name: "Reveal the facts" }).click();
  await expect(p.locator(".lx-main")).toContainText("Ziro Valley");
  await expect(p.locator(".lx-why")).toHaveCount(0); // quick-check answer has its own reveal
  await p.getByRole("button", { name: "Reveal answer" }).click();
  await expect(p.locator(".lx-why")).toContainText("1:50");
  await p.keyboard.press("ArrowRight");
  await p.keyboard.press("ArrowLeft");
  await expect(p.locator(".lx-main")).not.toContainText("Ziro"); // coming back starts hidden again
});

test("every slide's images load", async ({ page: p }) => {
  await p.goto(`${B}/presentation/intro`);
  const n = Number((await p.locator(".lx-nav span").textContent())!.split("/")[1]);
  for (let i = 0; i < n; i++) {
    await expect(p.locator(".lx-nav span")).toHaveText(`${i + 1} / ${n}`);
    for (const img of await p.locator(".lx-slide img").all()) {
      await expect(img).toHaveJSProperty("complete", true);
      expect(await img.evaluate((e: HTMLImageElement) => e.naturalWidth), await img.getAttribute("src")!).toBeGreaterThan(0);
    }
    await expect(p.locator(".lx-missing")).toHaveCount(0);
    if (i < n - 1) await p.getByRole("button", { name: "Next slide" }).click();
  }
});

test("team scoring: award, correct, persist, isolate, reset with confirmation", async ({ page: p }) => {
  await p.goto("/");
  const maths = JSON.stringify({ results: { 0: { stars: 3, points: 120, attempts: 1, hints: 0 } }, difficulty: "hard", sound: false, prices: [3, 2, 5], budgetWon: false });
  await p.evaluate((v) => localStorage.setItem("faboolous-v1", v), maths);
  await p.goto(`${B}/quiz/q1`);
  await p.getByRole("button", { name: "Reset scores" }).click();
  await p.getByRole("button", { name: "Yes, clear scores" }).click();
  const total = (k: number) => p.locator(".lx-total").nth(k);
  await p.getByLabel("Team 1 name").fill("Owls");
  const award = p.locator(".lx-award").getByRole("button", { name: "Owls" });
  await award.click();
  await expect(award).toHaveAttribute("aria-pressed", "true");
  await expect(total(0)).toHaveText("1");
  await award.click(); // correction
  await expect(total(0)).toHaveText("0");
  await award.click();
  await p.keyboard.press("ArrowRight");
  await expect(p).toHaveURL(/quiz\/q2$/);
  await p.locator(".lx-award").getByRole("button", { name: "Team B" }).click();
  await p.reload();
  await expect(total(0)).toHaveText("1");
  await expect(total(1)).toHaveText("1");
  // Another lesson's quiz has its own scores.
  await p.goto("/#/lessons/airbnb/quiz");
  await expect(p.locator(".lx-total").first()).toHaveText("0");
  // Reset needs confirmation and only clears this lesson.
  await p.goto(`${B}/quiz/results`);
  await expect(p.locator(".lx-podium li").first()).toContainText("1");
  await p.goto(`${B}/quiz/q1`);
  await p.getByRole("button", { name: "Reset scores" }).click();
  await p.getByRole("button", { name: "Cancel" }).click();
  await expect(total(0)).toHaveText("1");
  await p.getByRole("button", { name: "Reset scores" }).click();
  await p.getByRole("button", { name: "Yes, clear scores" }).click();
  await expect(total(0)).toHaveText("0");
  expect(JSON.parse((await p.evaluate(() => localStorage.getItem("faboolous-v1")))!)).toMatchObject({ difficulty: "hard", results: { 0: { points: 120 } } });
});

test("matching works by keyboard and reveals per pair", async ({ page: p }) => {
  await p.goto(`${B}/quiz/q6`);
  await p.getByLabel("Meaning for Afar").selectOption("D");
  await p.getByLabel("Meaning for Bodi").selectOption("A");
  await p.getByRole("button", { name: "Reveal answer" }).click();
  await expect(p.locator(".lx-match li").nth(0).locator(".ok")).toBeVisible();
  await expect(p.locator(".lx-match li").nth(2).locator(".bad")).toBeVisible();
});

test("conversation view and an existing lesson use the shared tools", async ({ page: p }) => {
  await p.goto(`${B}/conversation`);
  await expect(p.locator(".lx-big")).toHaveText("Who decides what is beautiful?");
  await expect(p.getByLabel("Word bank")).toContainText("subjective");
  await p.goto("/#/lessons/airbnb/presentation/s1");
  await expect(p.locator("iframe.lx-video")).toHaveAttribute("src", /aVi6iMZeRC4/);
  await p.goto("/#/lessons/amazon-tribes/worksheet");
  await expect(p.getByRole("button", { name: "Check my answers" })).toBeVisible();
});

test("print: worksheet keeps every column; handout hides notes and answers", async ({ page: p }) => {
  await p.emulateMedia({ media: "print" });
  await p.goto(`${B}/worksheet`);
  await expect(p.getByRole("columnheader", { name: "How is it achieved?" })).toBeVisible();
  await expect(p.getByText("One assumption I reconsidered.")).toBeVisible();
  await expect(p.locator("header").first()).toBeHidden();
  await p.goto(`${B}/handout`);
  await expect(p.locator(".lx-handout-slide")).toHaveCount(32);
  const text = await p.locator(".lx-handout").innerText();
  for (const secret of ["Ziro", "Teacher only", "Kunene", "otjize is butterfat"]) expect(text).not.toContain(secret);
  await expect(p.locator(".lx-meme")).toHaveCount(0);
});
