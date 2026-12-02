import { expect, test } from "@playwright/test";
import { findLesson } from "../src/lesson";
const B = "/#/lessons/beauty-beyond-appearances";
test("Part 2 links to Part 1; presentation follows the same characters, questions and ending", async ({
  page: p,
}) => {
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.route("https://www.youtube-nocookie.com/**", (r) =>
    r.fulfill({ body: "Optional gallery frame" }),
  );
  await p.goto(B);
  await p
    .getByRole("link", { name: /Part 1: Beauty Around the World/ })
    .click();
  await expect(
    p.getByRole("link", { name: /Continue with Beauty, Part 2/ }),
  ).toBeVisible();
  await p.goto(`${B}/presentation/intro`);
  await expect(p.locator(".lx-slide")).toContainText("The Photo Day Mystery");
  const n = Number(
    (await p.locator(".lx-nav span").textContent())!.split("/")[1],
  );
  for (let i = 0; i < n; i++) {
    await expect(p.locator(".lx-nav span")).toHaveText(`${i + 1} / ${n}`);
    for (const img of await p.locator(".lx-slide img").all())
      await expect
        .poll(() =>
          img.evaluate(
            (e: HTMLImageElement) => e.complete && e.naturalWidth > 0,
          ),
        )
        .toBe(true);
    if (i < n - 1)
      await p.getByRole("button", { name: "Next slide", exact: true }).click();
  }
  await p.goto(`${B}/presentation/ending`);
  await expect(p.locator(".lx-slide")).toContainText(
    "Different looks. Same team.",
  );
  await p.goto(`${B}/presentation/video-5`);
  await expect(p.locator("iframe")).toHaveAttribute(
    "src",
    /start=524.*end=557/,
  );
  await p.goto(`${B}/conversation`);
  await expect(p.locator(".lx-big")).toContainText("class photo");
  await p.goto(`${B}/sources`);
  await expect(p.locator(".lx-print")).toContainText(
    "Original fictional story",
  );
  await p.goto(`${B}/handout`);
  await expect(p.locator(".lx-meme,.lx-why")).toHaveCount(0);
  expect(errors).toEqual([]);
});
test("the review quiz has eighteen story questions with factual keys and no required abstract speech", async ({
  page: p,
}) => {
  const lesson = findLesson("beauty-beyond-appearances")!;
  await p.goto(`${B}/quiz/${lesson.quiz[0].id}`);
  await p.getByRole("button", { name: "Reveal answer", exact: true }).click();
  await expect(p.locator(".lx-q")).toContainText("Photo Day on Friday");
  await p.goto(`${B}/key`);
  await expect(p.locator(".lx-key").first().locator("li")).toHaveCount(18);
  await expect(p.locator(".lx-key").first()).toContainText(
    "Friends can like different things",
  );
});

test("opening a later story quiz in Block World keeps the same scene", async ({
  page: p,
}) => {
  await p.goto(`${B}/presentation/photo-day-7a`);
  await p
    .getByRole("button", { name: "Open in Block World", exact: true })
    .click();
  await expect(
    p.getByRole("heading", { name: "The mystery message", exact: true }),
  ).toBeVisible();
  await expect(p.getByLabel("Story scene")).toContainText(
    "MirrorMix automatic message",
  );
});
