import { expect, test, type Page } from "@playwright/test";

const B = "/#/lessons/luck-and-success";
const CLIPS = [[9, 78], [78, 146], [175, 309], [444, 495], [570, 589], [608, 658]];

async function walk(p: Page) {
  await p.goto(`${B}/presentation/intro`);
  const n = Number((await p.locator(".lx-nav span").textContent())!.split("/")[1]);
  const videos: string[] = [];
  let memes = 0;
  for (let i = 0; i < n; i++) {
    await expect(p.locator(".lx-nav span")).toHaveText(`${i + 1} / ${n}`);
    for (const img of await p.locator(".lx-slide img").all()) {
      await expect(img).toHaveJSProperty("complete", true);
      expect(await img.evaluate((e: HTMLImageElement) => e.naturalWidth)).toBeGreaterThan(0);
      memes++;
    }
    for (const f of await p.locator(".lx-slide iframe").all()) videos.push((await f.getAttribute("src"))!);
    expect(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `slide ${i + 1}`).toBe(true);
    if (i < n - 1) await p.getByRole("button", { name: "Next slide" }).click();
  }
  return { n, videos, memes };
}

test("simple route at projector and phone sizes: 23 slides, six bounded clips, memes load, no errors or overflow", async ({ page: p }) => {
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto("/#/lessons");
  await expect(p.getByText("Luck, Effort & the Success Myth").first()).toBeVisible();
  await p.goto(B);
  for (const name of ["Presentation", "Team quiz", "Luck & Success worksheet", "Teacher notes & answers", "Sources & credits", "Slide handout"]) await expect(p.getByRole("link", { name })).toBeVisible();
  for (const [w, h] of [[1366, 768], [390, 844]]) {
    await p.setViewportSize({ width: w, height: h });
    const { n, videos, memes } = await walk(p);
    expect(n).toBe(23);
    expect(memes).toBeGreaterThanOrEqual(10);
    expect(videos).toEqual(CLIPS.map(([s, e]) => `https://www.youtube-nocookie.com/embed/3LopI4YeC4I?rel=0&start=${s}&end=${e}`));
    expect(videos.join()).not.toMatch(/autoplay/);
  }
  await p.goto(`${B}/presentation/clip-3`);
  await expect(p.locator(".lx-fallback a")).toHaveAttribute("href", "https://www.youtube.com/watch?v=3LopI4YeC4I&t=175s");
  await expect(p.locator(".lx-instruction")).toContainText("Pause at 5:09");
  expect(errors).toEqual([]);
});

test("one-button pictures: credit total, iceberg, head start, close race, feed, opinion line", async ({ page: p }) => {
  await p.goto(`${B}/presentation/credit`);
  await p.getByRole("button", { name: "Add them up" }).click();
  await expect(p.getByRole("status")).toContainText("140%");
  await p.goto(`${B}/presentation/iceberg`);
  await expect(p.locator(".ll-ice-body .is-hidden")).toHaveCount(8);
  for (let i = 0; i < 8; i++) await p.getByRole("button", { name: "Reveal one more" }).click();
  await expect(p.locator(".ll-ice-body .is-hidden")).toHaveCount(0);
  await expect(p.getByRole("button", { name: "Reveal one more" })).toBeDisabled();
  await p.goto(`${B}/presentation/loop`);
  for (let i = 0; i < 4; i++) await p.getByRole("button", { name: /Next season/ }).click();
  await expect(p.locator(".ll-gapnum")).toHaveText(["gap 2", "gap 5", "gap 8", "gap 11", "gap 14"]);
  await p.getByLabel("Coach rotates who gets picked").check();
  await expect(p.locator(".ll-gapnum")).toHaveText(Array(5).fill("gap 2"));
  await p.goto(`${B}/presentation/race`);
  const order = () => p.locator(".ll-race-id").allTextContents();
  expect(await order()).toEqual(["A", "B", "C", "D", "E", "F"]);
  await p.getByRole("button", { name: "Add 5% luck" }).click();
  expect(await order()).toEqual(["B", "D", "C", "A", "F", "E"]);
  await expect(p.locator(".ll-race-score")).toHaveText(["96.65", "95.25", "93.70", "93.60", "92.35", "90.30"]);
  await expect(p.locator(".is-in .ll-race-id")).toHaveText(["B", "D"]);
  await p.getByRole("button", { name: "Back to skill only" }).click();
  await expect(p.locator(".is-in .ll-race-id")).toHaveText(["A", "B"]);
  await p.goto(`${B}/presentation/feed`);
  await expect(p.locator(".ll-post")).toHaveCount(2);
  await p.getByRole("button", { name: "Show everyone who tried" }).click();
  await expect(p.locator(".ll-crowd li")).toHaveCount(24);
  await p.goto(`${B}/presentation/line`);
  await expect(p.locator(".ll-statement")).toContainText("If you work hard enough");
  await p.getByRole("button", { name: "Next statement →" }).click();
  await expect(p.locator(".ll-statement")).toContainText("Talent matters more than practice.");
});

test("voice memes: tapped words show their own captioned meme; mocked listening pauses while a video is on screen", async ({ page: p }) => {
  await p.addInitScript(() => {
    const w = window as unknown as Record<string, unknown>;
    w.__starts = 0;
    w.SpeechRecognition = w.webkitSpeechRecognition = class {
      onresult: ((e: unknown) => void) | null = null; onend = null; onerror = null;
      start() { (w.__starts as number)++; setTimeout(() => this.onresult?.({ resultIndex: 0, results: [[{ transcript: "that was pure luck" }]] }), 50); }
      stop() {}
    };
  });
  const starts = () => p.evaluate(() => (window as unknown as { __starts: number }).__starts);
  await p.goto(`${B}/presentation/words`);
  await p.getByRole("button", { name: "perseverance" }).first().click();
  await expect(p.locator(".ll-word-card")).toContainText("PERSEVERANCE: attempt 7");
  await p.getByRole("button", { name: /^Tools/ }).click();
  await p.getByRole("button", { name: /^Voice memes/ }).click();
  await p.getByRole("button", { name: /Turn the microphone on/ }).click();
  await expect(p.locator(".vm-pop")).toContainText("LUCK: the random number generator"); // mocked speech, not a real microphone
  await p.locator(".vm-words button", { hasText: "grateful" }).click();
  await expect(p.locator(".vm-pop")).toContainText("GRATEFUL: I did it. Also: thanks, team.");
  await expect(p.locator(".vm-pop img")).toHaveAttribute("src", "lessons/luck/thank-you.webp");
  await p.getByRole("button", { name: "Next slide" }).click(); // → clip 2
  await expect(p.locator(".vm-status")).toContainText("Paused while a video is on screen");
  const before = await starts();
  await p.waitForTimeout(600);
  expect(await starts()).toBe(before);
  await p.getByRole("button", { name: "Next slide" }).click();
  await expect.poll(starts).toBeGreaterThan(before);
});

test("print: student views carry no answers; key has the plan and all 6 answers; quiz reset is isolated", async ({ page: p }) => {
  await p.emulateMedia({ media: "print" });
  for (const v of ["activity", "handout", "worksheet"]) {
    await p.goto(`${B}/${v}`);
    expect(await p.locator("body").innerText(), v).not.toMatch(/96\.65|95\.25|140%!|2 of 24 made/);
  }
  await p.goto(`${B}/activity`);
  await expect(p.locator(".lx-form-page")).toHaveCount(2);
  await p.goto(`${B}/key`);
  for (const t of ["How to run it", "2 → 5 → 8 → 11 → 14", "With 5% luck → B and D win", "Clip 3: 2:55–5:09", "not NASA’s formula"]) await expect(p.locator("body")).toContainText(t);
  await expect(p.locator(".lx-key").filter({ hasText: "Why might somebody overestimate" }).locator("> li")).toHaveCount(6);
  await p.goto(`${B}/sources`);
  await expect(p.locator('a[href^="https://www.nasa.gov/"]')).toHaveCount(2);
  await expect(p.locator('a[href^="https://giphy.com/gifs/"]')).toHaveCount(16);
  await p.emulateMedia({ media: "screen" });

  await p.evaluate(() => { localStorage.setItem("faboolous-v1", "maths"); localStorage.setItem("faboolous-lesson-v1:science-of-thinking", '{"awards":{"q-fast":[1]}}'); });
  await p.goto(`${B}/quiz/q1`);
  await p.locator(".lx-award").getByRole("button", { name: "Team A" }).click();
  await expect(p.locator(".lx-total").first()).toHaveText("1");
  await p.getByRole("button", { name: /Reset scores/ }).click();
  await p.getByRole("button", { name: /Yes/ }).click();
  await expect(p.locator(".lx-total").first()).toHaveText("0");
  expect(await p.evaluate(() => [localStorage.getItem("faboolous-v1"), localStorage.getItem("faboolous-lesson-v1:science-of-thinking")])).toEqual(["maths", '{"awards":{"q-fast":[1]}}']);
});
