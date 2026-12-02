import { expect, test } from "@playwright/test";

const base = "/#/lessons/inventors-and-inventions";

test("picture memory hides one object and gives feedback without revealing it early", async ({ page }) => {
  await page.goto(`${base}/presentation/picture-detective`);
  await expect(page.getByRole("img", { name: /rotary telephone/i })).toBeVisible();
  await page.getByRole("button", { name: "Hide one picture" }).click();
  await expect(page.locator(".pg-missing")).toHaveText("?");
  const missing = await page.locator(".pg-card").evaluateAll(cards => cards.findIndex(c => c.querySelector(".pg-missing")));
  const answers = ["telephone", "light bulb", "airplane", "computer"];
  await page.getByRole("button", { name: answers[(missing + 1) % 4], exact: true }).click();
  await expect(page.getByRole("status")).toContainText("Try again");
  await page.getByRole("button", { name: answers[missing], exact: true }).click();
  await expect(page.getByRole("status")).toContainText("Yes!");
  await page.getByRole("button", { name: "Show all pictures" }).click();
  await expect(page.locator(".pg-missing")).toHaveCount(0);
});

test("a spoken vocabulary word shows its local meme, caption and word; manual taps work too", async ({ page }) => {
  await page.addInitScript(() => {
    (window as unknown as Record<string, unknown>).SpeechRecognition = class {
      onresult: ((e: unknown) => void) | null = null; onend = null; onerror = null;
      start() { setTimeout(() => this.onresult?.({ resultIndex: 0, results: [[{ transcript: "She invented a robot." }]] }), 100); }
      stop() {}
    };
  });
  await page.goto(`${base}/presentation/word-invent`);
  await page.getByRole("button", { name: /^Tools/ }).click();
  await page.getByRole("button", { name: /^Voice memes/ }).click();
  await page.getByRole("button", { name: /Turn the microphone on/ }).click();
  await expect(page.locator(".vm-pop")).toContainText("invent");
  await expect(page.locator(".vm-pop")).toContainText("NEW idea");
  await expect(page.locator(".vm-pop img")).toHaveJSProperty("complete", true);
  expect(await page.locator(".vm-pop img").evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
  await page.getByRole("button", { name: /Listening/ }).click();
  await page.locator(".vm-words button").filter({ hasText: "light bulb" }).click();
  await expect(page.locator(".vm-pop")).toContainText("light bulb");
  await expect(page.locator(".vm-pop")).toContainText("BRIGHT");
});

test("grammar answers stay hidden until revealed; the project and media sources are available", async ({ page }) => {
  await page.goto(`${base}/presentation/did-invent`);
  await expect(page.locator(".lx-why")).toHaveCount(0);
  await page.getByRole("button", { name: "invent", exact: true }).click();
  await page.getByRole("button", { name: "Reveal answer", exact: true }).click();
  await expect(page.locator(".lx-why")).toContainText("did + invent");
  await page.goto(`${base}/activity`);
  await expect(page.getByLabel("I invented…", { exact: true })).toBeVisible();
  await page.goto(`${base}/sources`);
  await expect(page.getByRole("link", { name: /Who Invented Telephone/ })).toHaveAttribute("href", /VNbFLCZ9KEY/);
});

test("all teaching slides load their images without runtime errors; memory answers work on mobile", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error" && m.text().includes("same key")) errors.push(m.text()); });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${base}/presentation/intro`);
  const total = Number((await page.locator(".lx-nav span").innerText()).split("/")[1]);
  for (let i = 0; i < total; i++) {
    await expect(page.locator(".lx-nav span")).toHaveText(`${i + 1} / ${total}`);
    for (const image of await page.locator(".lx-slide img").all()) {
      await expect(image).toHaveJSProperty("complete", true);
      expect(await image.evaluate((e: HTMLImageElement) => e.naturalWidth), await image.getAttribute("src") || "").toBeGreaterThan(0);
    }
    if (i < total - 1) await page.getByRole("button", { name: "Next slide", exact: true }).click();
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${base}/presentation/picture-detective`);
  await page.getByRole("button", { name: "Hide one picture" }).click();
  await page.getByRole("button", { name: "computer", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("Try again");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});
