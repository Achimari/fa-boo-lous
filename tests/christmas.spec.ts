import { expect, test } from "@playwright/test";

const B = "/#/lessons/christmas-chronicles";

test("Christmas Chronicles: all 18 answers correct, memes, quiz and print views", async ({ page: p }) => {
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto("/#/lessons");
  await expect(p.getByText("First 20 minutes: a plan to catch Santa").first()).toBeVisible();
  await p.goto(B);
  await p.getByRole("link", { name: "Worksheet", exact: true }).click();
  const answers = [0, 1, 2, 1, 0, 2, 1, 0, 1, 0, 2, 1];
  for (let i = 0; i < answers.length; i++) await p.locator("fieldset").nth(i).getByRole("radio").nth(answers[i]).check();
  const pairs = ["B", "F", "A", "E", "C", "D"];
  for (let i = 0; i < pairs.length; i++) await p.locator(".eq-match select").nth(i).selectOption(pairs[i]);
  await p.getByRole("button", { name: "Check my answers" }).click();
  await expect(p.getByRole("status")).toContainText("Everything is correct");

  // Every slide renders; there are no film links (the teacher plays the film).
  await p.setViewportSize({ width: 1366, height: 768 });
  await p.goto(`${B}/presentation/intro`);
  const n = Number((await p.locator(".lx-nav span").textContent())!.split("/")[1]);
  let gifs = 0;
  for (let i = 0; i < n; i++) {
    await expect(p.locator(".lx-nav span")).toHaveText(`${i + 1} / ${n}`);
    for (const img of await p.locator(".lx-slide img").all()) {
      await expect(img).toHaveJSProperty("complete", true);
      expect(await img.evaluate((e: HTMLImageElement) => e.naturalWidth)).toBeGreaterThan(0);
      gifs++;
    }
    await expect(p.locator(".lx-slide iframe, .lx-cta")).toHaveCount(0);
    expect(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if (i < n - 1) await p.getByRole("button", { name: "Next slide" }).click();
  }
  expect(gifs).toBeGreaterThanOrEqual(10);

  await p.goto(`${B}/presentation/s3q0`);
  await expect(p.locator(".lx-slide")).toContainText("How do Kate and Teddy try to stay awake?");
  await p.goto(`${B}/conversation`);
  await expect(p.locator("body")).toContainText("How do you usually celebrate Christmas?");
  await p.goto(`${B}/quiz/s1q0`);
  await p.locator(".lx-award").getByRole("button", { name: "Team A" }).click();
  await expect(p.locator(".lx-total").first()).toHaveText("1");
  await p.goto(`${B}/sources`);
  await expect(p.locator('a[href^="https://giphy.com/gifs/"]').first()).toBeVisible();
  await p.goto(`${B}/key`);
  await expect(p.locator("body")).toContainText("Bones Brigade");
  await p.emulateMedia({ media: "print" });
  await p.goto(`${B}/activity`);
  await expect(p.locator(".lx-form-page").first()).toBeVisible();
  expect(errors).toEqual([]);
});

test("phones: Next is never covered by classroom tools; worksheet buttons are readable", async ({ page: p }) => {
  await p.setViewportSize({ width: 320, height: 640 });
  await p.goto(`${B}/presentation/s1q0`);
  await expect(p.locator(".lx-options-tiles")).toBeVisible();
  const next = p.getByRole("button", { name: "Next slide" });
  const box = (await next.boundingBox())!;
  const hit = await p.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest("button")?.getAttribute("aria-label"), [box.x + box.width / 2, box.y + box.height / 2]);
  expect(hit).toBe("Next slide");
  // Split screen opens from Tools and docks below the slide: Next stays uncovered.
  await p.getByRole("button", { name: /^Tools/ }).click();
  await p.getByRole("button", { name: /^Split screen/ }).click();
  await expect(p.locator(".split-panel")).toBeVisible();
  await next.scrollIntoViewIfNeeded();
  const box2 = (await next.boundingBox())!;
  const hit2 = await p.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest("button")?.getAttribute("aria-label"), [box2.x + box2.width / 2, box2.y + box2.height / 2]);
  expect(hit2).toBe("Next slide");
  await p.getByRole("button", { name: "Close split screen" }).click();
  await p.setViewportSize({ width: 1366, height: 768 });
  await p.goto(`${B}/worksheet`);
  for (const name of ["Start again", "Show answers", "Check my answers"]) {
    const [fg, bg] = await p.getByRole("button", { name }).evaluate((e) => [getComputedStyle(e).color, getComputedStyle(e).backgroundColor]);
    const lum = (c: string) => { const [r, g, b] = c.match(/\d+/g)!.map(Number); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
    expect(Math.abs(lum(fg) - lum(bg)), name).toBeGreaterThan(120);
  }
});
