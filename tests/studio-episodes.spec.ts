import { expect, test } from "@playwright/test";
import { findLesson, href } from "../src/lesson";
import { activityFrames, frameAddress } from "../src/studio/frames";
import { openBlock, showMap } from "./studio-helpers";
const episodes = [
  ["peppa-pancakes", "Pancake Kitchen"],
  ["peppa-mister-skinnylegs", "Spider Garden"],
  ["kikoriki-the-butterfly", "Butterfly Meadow"],
];
for (const [id, world] of episodes) {
  test(`${world}: every original answer works in focused blocks; mode changes and reload keep answers`, async ({
    page: p,
  }) => {
    const errors: string[] = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.route("https://www.youtube-nocookie.com/**", (r) =>
      r.fulfill({ body: "Episode embed for offline UI test" }),
    );
    const lesson = findLesson(id)!;
    const entries = lesson.studio!.activities.flatMap((a) =>
      activityFrames(a, lesson).map((f) => ({ a, f })),
    );
    const questionFrames = entries.filter(
      ({ f }) =>
        f.block.kind === "lesson-step" && f.block.step.kind === "question",
    );
    for (const [i, { a, f }] of questionFrames.entries()) {
      const block = f.block;
      if (block.kind !== "lesson-step" || block.step.kind !== "question")
        throw Error("Expected question");
      const q = block.step.question;
      await p.goto("/" + href(id, "lesson", frameAddress(a, f)));
      await expect(p.locator(".st-single-block")).toHaveCount(1);
      await expect(p.locator(".st-single-block .lx-q-text")).toHaveText(q.q);
      if (q.type === "choice") {
        const buttons = p.locator(".lx-options>button");
        if (i === 0) {
          await buttons.nth((q.answer + 1) % q.options.length).click();
          await p
            .getByRole("button", { name: "Check my answer", exact: true })
            .click();
          await expect(p.locator(".st-episode [role=status]")).toContainText(
            "Try again",
          );
        }
        await buttons.nth(q.answer).click();
        if (i === 0) {
          const sw = p.getByRole("switch", { name: /Block World/ });
          await sw.click();
          await expect(sw).toHaveAttribute("aria-checked", "true");
          await expect(buttons.nth(q.answer)).toHaveAttribute(
            "aria-pressed",
            "true",
          );
          await expect(p.locator(".gw-left")).toBeHidden();
          await p.reload();
          await expect(buttons.nth(q.answer)).toHaveAttribute(
            "aria-pressed",
            "true",
          );
          await showMap(p);
          await expect(
            p.getByRole("img", { name: new RegExp("^" + world + ":") }),
          ).toBeVisible();
          await p
            .getByRole("button", { name: "Hide world map", exact: true })
            .click();
          await sw.click();
        }
      } else if (q.type === "match") {
        for (const [n, item] of q.items.entries())
          await p
            .getByLabel(`Meaning for ${item.expr}`, { exact: true })
            .selectOption("ABCDEFGH"[item.answer]);
      }
      await p
        .getByRole("button", { name: "Check my answer", exact: true })
        .click();
      await expect(p.locator(".st-episode [role=status]")).toContainText(
        "Correct",
      );
      await p.reload();
      await expect(p.locator(".st-episode [role=status]")).toContainText(
        "Correct",
      );
    }
    // Direct links in the existing presentation have an entry into the same game activity.
    const first = lesson.steps.find((s) => s.kind === "question")!;
    await p.goto("/" + href(id, "presentation", first.id));
    await p
      .getByRole("button", { name: "Open in Block World", exact: true })
      .click();
    await expect(p.locator(".st-single-block .lx-q-text")).toHaveText(
      first.kind === "question" ? first.question.q : "",
    );
    await expect(
      p.getByRole("switch", { name: /Block World/ }),
    ).toHaveAttribute("aria-checked", "true");
    await p.goto("/" + href(id, "lesson"));
    const board = p.getByRole("navigation", {
      name: "Mission board",
      exact: true,
    });
    await expect(board.getByRole("link")).toHaveCount(
      lesson.studio!.activities.length,
    );
    for (const width of [320, 390, 768]) {
      await p.setViewportSize({ width, height: 844 });
      expect(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${world} fits ${width}px`,
      ).toBe(true);
    }
    await p.goto("/" + href(id, "pack"));
    await expect(p.locator(".sp-key")).toContainText(lesson.quiz[0].q);
    await expect(p.locator(".sp-page").nth(0)).toContainText(lesson.quiz[0].q);
    expect(errors).toEqual([]);
  });
}
test("question and sorting pages keep their original answers when going forwards, backwards and refreshing", async ({
  page: p,
}) => {
  await p.goto("/#/lessons/final-weather-report/lesson/editor");
  await expect(p.locator(".st-sort li")).toHaveCount(3);
  const item = p
    .getByRole("group", {
      name: "Sort: It is cloudy in Lakeside.",
      exact: true,
    })
    .getByRole("button", { name: "State / usual", exact: true });
  await item.click();
  await p.getByRole("button", { name: "Next block", exact: true }).click();
  await expect(p.locator(".st-sort li")).toHaveCount(3);
  await p.reload();
  await p.getByRole("button", { name: "Previous block", exact: true }).click();
  await expect(item).toHaveAttribute("aria-pressed", "true");
  await p.goto("/#/lessons/final-weather-report/lesson/newsroom");
  await openBlock(p, 1);
  await expect(p.locator(".st-check fieldset")).toHaveCount(1);
  const first = p.locator(".st-check input").first();
  await first.check();
  await p.getByRole("button", { name: "Next block", exact: true }).click();
  await expect(p.locator(".st-check fieldset")).toHaveCount(1);
  await p.getByRole("button", { name: "Previous block", exact: true }).click();
  await expect(first).toBeChecked();
  await p.getByRole("switch", { name: /Block World/ }).click();
  await expect(first).toBeChecked();
});

test("mobile task controls and navigation occupy separate space", async ({
  page: p,
}) => {
  await p.setViewportSize({ width: 390, height: 844 });
  await p.goto("/#/lessons/peppa-pancakes/lesson/story-s2q0");
  await p.getByRole("switch", { name: /Block World/ }).click();
  const check = p.getByRole("button", { name: "Check my answer", exact: true });
  await check.scrollIntoViewIfNeeded();
  const controls = await p.locator(".st-episode .st-row").boundingBox(),
    footer = await p.locator(".st-foot").boundingBox();
  expect(footer!.y).toBeGreaterThanOrEqual(controls!.y + controls!.height);
  expect(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  ).toBe(true);
});
