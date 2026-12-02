import { expect, test } from "@playwright/test";
import lesson from "../src/lessons/science-of-thinking";

const ID = "science-of-thinking";
const B = "/#/lessons/" + ID;

test.beforeEach(async ({ page: p }) => {
  await p.route("https://www.youtube-nocookie.com/**", (r) => r.fulfill({ body: "video test frame" }));
});

test("library card and lesson page offer the shared views; no story mode", async ({ page: p }) => {
  await p.goto("/#/lessons");
  await expect(p.getByText("The Science of Thinking").first()).toBeVisible();
  await p.goto(B);
  for (const name of ["Presentation", "Conversation", "Team quiz", "Worksheet", "Teacher notes & answers", "Slide handout", "Sources & credits"])
    await expect(p.getByRole("link", { name, exact: true })).toBeVisible();
  // No custom engine: Start lesson opens the slides at their first step (an alias, so Back returns to the overview).
  await p.getByRole("link", { name: "Start lesson" }).click();
  await expect(p).toHaveURL(/science-of-thinking\/presentation$/);
  await expect(p.locator(".lx-nav span")).toHaveText(/^1 \//);
  await p.goBack();
  await expect(p).toHaveURL(/lessons\/science-of-thinking$/);
});

test("every slide loads: GIF memes render, clips keep their boundaries with a YouTube fallback", async ({ page: p }) => {
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.setViewportSize({ width: 1366, height: 768 });
  await p.goto(`${B}/presentation/intro`);
  const n = Number((await p.locator(".lx-nav span").textContent())!.split("/")[1]);
  let gifs = 0, videos = 0;
  for (let i = 0; i < n; i++) {
    await expect(p.locator(".lx-nav span")).toHaveText(`${i + 1} / ${n}`);
    for (const img of await p.locator(".lx-slide img").all()) {
      await expect(img).toHaveJSProperty("complete", true);
      expect(await img.evaluate((e: HTMLImageElement) => e.naturalWidth), await img.getAttribute("src")!).toBeGreaterThan(0);
      if ((await img.getAttribute("src"))!.endsWith(".webp")) gifs++;
    }
    const frame = p.locator(".lx-slide iframe");
    if (await frame.count()) {
      videos++;
      await expect(frame).toHaveAttribute("src", /youtube-nocookie\.com\/embed\/UBVV8pch1dM\?rel=0&start=\d+&end=\d+$/);
      await expect(p.getByRole("link", { name: /Open it on YouTube/ })).toHaveAttribute("href", /UBVV8pch1dM/);
    }
    await expect(p.locator(".lx-missing")).toHaveCount(0);
    expect(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if (i < n - 1) await p.getByRole("button", { name: "Next slide" }).click();
  }
  expect(videos).toBe(5);
  expect(gifs).toBeGreaterThanOrEqual(15);
  expect(errors).toEqual([]);
});

test("reduced motion shows the still frame instead of the animated GIF", async ({ page: p }) => {
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.goto(`${B}/presentation/intro`);
  const img = p.locator(".lx-meme img");
  await expect.poll(() => img.evaluate((e: HTMLImageElement) => e.currentSrc)).toMatch(/intro-still\.jpg$/);
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await p.reload();
  await expect.poll(() => img.evaluate((e: HTMLImageElement) => e.currentSrc)).toMatch(/intro\.webp$/);
});

test("quick checks reveal on demand; talk slides follow each clip", async ({ page: p }) => {
  await p.goto(`${B}/presentation/q-eraser`);
  await expect(p.locator(".lx-options .ok")).toHaveCount(0);
  await p.getByRole("button", { name: "Reveal answer" }).click();
  await expect(p.locator(".lx-options .ok")).toContainText("15 cents");
  await expect(p.locator(".lx-slide")).toContainText("€1.15 + eraser €0.15 = €1.30");
  await p.goto(`${B}/presentation/clip-4`);
  await p.getByRole("button", { name: "Next slide" }).click();
  await expect(p.locator(".lx-slide")).toContainText("What happened with the light switches?");
  await expect(p.locator(".lx-meme figcaption")).toContainText("using the switch the old way");
});

test("team quiz, key, conversation, sources and handout use the same answers", async ({ page: p }) => {
  await p.goto(`${B}/quiz`);
  await expect(p.locator("body")).toContainText("How much is the eraser?");
  await p.goto(`${B}/key`);
  for (const q of lesson.quiz) if (q.type === "choice") await expect(p.locator("body")).toContainText(q.why);
  await expect(p.locator("body")).toContainText("11:23–11:27");
  await p.goto(`${B}/conversation`);
  await expect(p.locator("body")).toContainText("What was your first answer?");
  await p.goto(`${B}/sources`);
  await expect(p.getByRole("link", { name: /Veritasium/ })).toHaveAttribute("href", /UBVV8pch1dM/);
  await expect(p.locator("body")).toContainText("GIPHY");
  await expect(p.locator('a[href^="https://giphy.com/gifs/"]').first()).toBeVisible();
  await p.goto(`${B}/handout`);
  await expect(p.locator(".lx-meme")).toHaveCount(0);
});

test("phones and laptop: no horizontal overflow; question and GIF stack on phones", async ({ page: p }) => {
  for (const [width, height] of [[320, 640], [390, 844], [1366, 768]]) {
    await p.setViewportSize({ width, height });
    for (const s of ["intro", "q-switch", "talk-clip-2", "words", "clip-3"]) {
      await p.goto(`${B}/presentation/${s}`);
      expect(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}px ${s}`).toBe(true);
    }
    await p.goto(`${B}/presentation/q-switch`);
    const q = await p.locator(".lx-options").boundingBox(), m = await p.locator(".lx-meme").boundingBox();
    if (width < 700) expect(m!.y, `${width}px`).toBeGreaterThanOrEqual(q!.y + q!.height - 1);
    else expect(m!.x).toBeGreaterThan(q!.x + q!.width - 1);
  }
});

test("other lessons still open", async ({ page: p }) => {
  for (const id of ["beauty-beyond-appearances", "addition-adventure", "peppa-whistling", "kikoriki-the-bench", "beauty-around-the-world"]) {
    await p.goto(`/#/lessons/${id}`);
    await expect(p.locator("h1").first()).toBeVisible();
  }
});
