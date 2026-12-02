import { expect, test } from "@playwright/test";
import { findLesson, href } from "../src/lesson";
import { activityFrames, frameAddress } from "../src/studio/frames";
import { openBlock } from "./studio-helpers";
const B = "/#/lessons/beauty-beyond-appearances";
test("readable story opening, retry without points, deliberate reveal and meme reward", async ({
  page: p,
}) => {
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.setViewportSize({ width: 1366, height: 768 });
  await p.goto(B + "/lesson");
  await expect(
    p.getByRole("heading", { name: "The invitation", exact: true }),
  ).toBeVisible();
  await expect(p.getByLabel("Story scene")).toContainText("Show the real you.");
  const options = p.locator(".lx-options>button");
  expect((await options.first().boundingBox())!.y).toBeLessThan(768);
  await expect(
    p.getByRole("button", { name: "Check my answer", exact: true }),
  ).toBeDisabled();
  await options.nth(0).click();
  await p.getByRole("button", { name: "Check my answer", exact: true }).click();
  await expect(p.locator(".bs-quiz [role=status]")).toContainText("Not yet");
  await expect(p.locator(".bs-meme")).toHaveCount(0);
  await p.getByRole("button", { name: "Show answer", exact: true }).click();
  await expect(options.nth(1)).toHaveClass("ok");
  const saved = () =>
    p.evaluate(() =>
      JSON.parse(
        localStorage.getItem(
          "faboolous-lesson-v1:beauty-beyond-appearances:studio-v1",
        )!,
      ),
    );
  expect((await saved()).solved).toEqual([]);
  await p.getByRole("button", { name: "Hide answer", exact: true }).click();
  await options.nth(1).click();
  await p.getByRole("button", { name: "Check my answer", exact: true }).click();
  await expect(p.locator(".bs-meme")).toContainText("photo is at 8 a.m.");
  await expect
    .poll(() =>
      p
        .locator(".bs-meme img")
        .evaluate((e: HTMLImageElement) => e.complete && e.naturalWidth > 0),
    )
    .toBe(true);
  await p.getByRole("switch", { name: /Block World/ }).click();
  await expect(options.nth(1)).toHaveAttribute("aria-pressed", "true");
  await p.reload();
  await expect(p.locator(".bs-meme")).toBeVisible();
  await p.getByRole("button", { name: "Next block", exact: true }).click();
  await options.nth(0).click();
  await p.getByRole("button", { name: "Check my answer", exact: true }).click();
  await expect(p.locator(".gw-taskbar")).toContainText(
    "1/9 objectives · 100 XP",
  );
  await p.getByRole("button", { name: "Check my answer", exact: true }).click();
  await expect(p.locator(".gw-taskbar")).toContainText(
    "1/9 objectives · 100 XP",
  );
  await p.getByRole("button", { name: "Previous block", exact: true }).click();
  await expect(options.nth(1)).toHaveAttribute("aria-pressed", "true");
  expect(errors).toEqual([]);
});
test("all eighteen story answers, chapter progress, meme images and a complete ending", async ({
  page: p,
}) => {
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  const lesson = findLesson("beauty-beyond-appearances")!;
  await p.goto(B + "/lesson");
  await p.getByRole("switch", { name: /Block World/ }).click();
  for (const a of lesson.studio!.activities) {
    for (const f of activityFrames(a, lesson)) {
      const b = f.block;
      if (b.kind !== "story-quiz") continue;
      await p.goto("/" + href(lesson.id, "lesson", frameAddress(a, f)));
      await expect(p.locator(".bs-scene")).toHaveCount(1);
      await expect(p.locator(".bs-question h2")).toHaveText(b.question.q);
      await p.locator(".lx-options>button").nth(b.question.answer).click();
      await p
        .getByRole("button", { name: "Check my answer", exact: true })
        .click();
      await expect(p.locator(".st-ok")).toContainText(b.question.why);
      if (b.question.meme) {
        await expect(p.locator(".bs-meme")).toBeVisible();
        await expect
          .poll(() =>
            p
              .locator(".bs-meme img")
              .evaluate(
                (e: HTMLImageElement) => e.complete && e.naturalWidth > 0,
              ),
          )
          .toBe(true);
      }
    }
  }
  await expect(p.locator(".bs-ending")).toContainText("Story complete!");
  await expect(p.locator(".bs-ending")).toContainText("everyone belongs");
  await expect(p.locator(".gw-taskbar")).toContainText(
    "9/9 objectives · 900 XP",
  );
  await p.reload();
  await expect(p.locator(".bs-ending")).toBeVisible();
  await p.getByRole("link", { name: "Mission board", exact: true }).click();
  await expect(p.locator(".gw-board .is-done")).toHaveCount(9);
  expect(errors).toEqual([]);
});
test("optional gallery clips keep boundaries; story worksheets and key contain the same answers", async ({
  page: p,
}) => {
  await p.route("https://www.youtube-nocookie.com/**", (r) =>
    r.fulfill({ body: "Optional gallery video test frame" }),
  );
  await p.goto(`${B}/lesson/story-gallery`);
  await openBlock(p, 2);
  await expect(p.locator("iframe")).toHaveAttribute("src", /start=285&end=319/);
  await p.getByRole("tab", { name: "Yanomami", exact: true }).click();
  await expect(p.locator("iframe")).toHaveAttribute("src", /start=524&end=557/);
  await p.goto(`${B}/activity`);
  await p.getByLabel(/^What is the class getting ready for/).fill("B");
  await p.reload();
  await expect(
    p.getByLabel(/^What is the class getting ready for/),
  ).toHaveValue("B");
  await p.emulateMedia({ media: "print" });
  await expect(p.locator(".lx-form-page")).toHaveCount(3);
  await expect(
    p.getByRole("button", { name: "Print blank copy" }),
  ).toBeHidden();
  await p.goto(`${B}/pack`);
  await expect(p.locator(".sp-key")).toContainText("B) A class photo");
  await expect(p.locator(".sp-key")).toContainText(
    "Friends can like different things",
  );
  await expect(p.locator(".sp-page").first()).toContainText("MirrorMix");
  await expect(p.locator(".sp-page").first().locator(".bs-meme")).toHaveCount(
    0,
  );
});
test("short quizzes fit phones and old complex tasks are absent from the lesson", async ({
  page: p,
}) => {
  for (const width of [320, 390, 768, 1366]) {
    await p.setViewportSize({ width, height: 844 });
    await p.goto(`${B}/lesson/story-invite`);
    expect(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `${width}px`,
    ).toBe(true);
    const controls = await p.locator(".bs-actions").boundingBox(),
      footer = await p.locator(".st-foot").boundingBox();
    expect(footer!.y).toBeGreaterThanOrEqual(controls!.y + controls!.height);
  }
  await expect(
    p.locator(".st-budget,.st-negotiate,.st-make,.st-sort"),
  ).toHaveCount(0);
  await expect(
    p
      .getByRole("navigation", { name: "Activities", exact: true })
      .getByRole("link"),
  ).toHaveCount(9);
});
