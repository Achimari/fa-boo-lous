import { expect, test } from "@playwright/test";
import lesson, { claims } from "../src/lessons/weird-laws";
const base = "/#/lessons/weird-american-laws";

test.beforeEach(async ({ page }) => {
  await page.route("https://www.youtube-nocookie.com/**", route => route.fulfill({ body: "Video playback stub: embed parameters tested separately." }));
});

test("photo predictions hide the narrator's claim until deliberately revealed", async ({ page }) => {
  await page.goto(`${base}/presentation/photo-donkey`);
  await expect(page.locator(".lx-main")).not.toContainText("Video claim");
  await expect(page.locator(".lx-main")).not.toContainText("bathtub");
  await expect(page.locator(".lx-slide img")).toHaveAttribute("alt", "A donkey outdoors.");
  await page.getByRole("button", { name: "Reveal video claim" }).click();
  await expect(page.locator(".lx-main")).toContainText("Video claim");
  await expect(page.locator(".lx-main")).toContainText("bathtub");
  await expect(page.locator(".lx-main")).toContainText("Narrator’s explanation");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator(".lx-main")).not.toContainText("Video claim");
});

test("all fifteen video checkpoints retain the supplied ID, scoped timings and fallback", async ({ page }) => {
  for (const c of claims) {
    await page.goto(`${base}/presentation/clip-${c.id}`);
    const suffix = `${c.start ? `&start=${c.start}` : ""}&end=${c.end}`;
    await expect(page.locator(".lx-slide iframe")).toHaveAttribute("src", `https://www.youtube-nocookie.com/embed/NQ2Zvd4Qn1U?rel=0${suffix}`);
    await expect(page.getByRole("link", { name: /Open it on YouTube/ })).toHaveAttribute("href", `https://www.youtube.com/watch?v=NQ2Zvd4Qn1U&t=${c.start}s`);
  }
  await expect(page.locator(".lx-slide iframe")).toHaveAttribute("src", /end=317$/);
});

test("evidence checks explain the conflict; worksheet saves work; vocabulary memes load locally", async ({ page }) => {
  await page.goto(`${base}/presentation/source-pickle`);
  await expect(page.locator(".lx-why")).toHaveCount(0);
  await page.getByRole("button", { name: "The library contradicts this claim", exact: true }).click();
  await page.getByRole("button", { name: "Reveal answer", exact: true }).click();
  await expect(page.locator(".lx-why")).toContainText("myth");
  await page.goto(`${base}/activity`);
  await page.getByLabel("Our proposed rule", { exact: true }).fill("No surprise tests on Mondays.");
  await page.reload();
  await expect(page.getByLabel("Our proposed rule", { exact: true })).toHaveValue("No surprise tests on Mondays.");
  await page.getByRole("button", { name: /^Tools/ }).click();
  await page.getByRole("button", { name: /^Voice memes/ }).click();
  await page.locator(".vm-words button").filter({ hasText: "evidence" }).click();
  await expect(page.locator(".vm-pop")).toContainText("trust me, bro");
  await expect(page.locator(".vm-pop img")).toHaveJSProperty("complete", true);
  expect(await page.locator(".vm-pop img").evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
});

test("every lesson photo and meme loads, with no page errors or horizontal overflow", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const size of [{ width: 1366, height: 768 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(size);
    for (const s of lesson.steps.filter(s => s.meme || s.kind === "photo")) {
      await page.goto(`${base}/presentation/${s.id}`);
      await expect(page.locator(".lx-slide")).toHaveAttribute("aria-label", s.title);
      for (const img of await page.locator(".lx-slide img").all()) {
        await expect(img).toHaveJSProperty("complete", true);
        expect(await img.evaluate((e: HTMLImageElement) => e.naturalWidth)).toBeGreaterThan(0);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
  }
  expect(errors).toEqual([]);
});
