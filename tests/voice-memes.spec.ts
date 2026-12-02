import { expect, test } from "@playwright/test";

test("voice memes: a heard lesson word pops a saved GIPHY meme with no key or internet; tap words work without a mic", async ({ page: p }) => {
  const errors: string[] = [], outside: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.addInitScript(() => {
    // Fake microphone: "hears" one sentence after starting.
    const w = window as unknown as Record<string, unknown>;
    w.SpeechRecognition = w.webkitSpeechRecognition = class {
      onresult: ((e: unknown) => void) | null = null; onend: (() => void) | null = null; onerror = null;
      start() { setTimeout(() => this.onresult?.({ resultIndex: 0, results: [[{ transcript: "Daddy, there's a spider in my bedroom" }]] }), 100); }
      stop() {}
    };
  });
  p.on("request", (r) => { if (r.url().includes("giphy.com")) outside.push(r.url()); });

  await p.goto("/#/lessons/peppa-pancakes");
  await expect(p.getByRole("button", { name: "Voice memes" })).toBeVisible();
  await p.goto("/#/lessons/peppa-mister-skinnylegs/presentation/intro");
  await p.getByRole("button", { name: "Voice memes" }).click();
  await p.getByRole("button", { name: /Turn the microphone on/ }).click();
  const pop = p.locator(".vm-pop");
  await expect(pop).toContainText("spider");
  await expect(pop.locator("img")).toHaveAttribute("src", /^voice-memes\/\w+\.webp$/);
  await expect(pop.locator("img")).toHaveJSProperty("complete", true);
  expect(await pop.locator("img").evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
  await expect(pop).toContainText("via GIPHY");
  expect(outside).toEqual([]);
  await expect(p.locator(".vm-words .is-caught")).toHaveText(["🕷️ spider"]);
  await p.getByRole("button", { name: /Listening/ }).click();
  await p.locator(".vm-words button", { hasText: "brave" }).click();
  await expect(pop).toContainText("brave");
  await p.goto("/#/lessons/kikoriki-the-bench");
  await expect(p.getByRole("button", { name: "Voice memes" })).toHaveCount(0);
  expect(errors).toEqual([]);
});
