import { expect, test, type Page } from "@playwright/test";

import { openBlock } from "./studio-helpers";

const R = "/#/lessons/school-of-rock-3";
const noErrors = (p: Page) => {
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  return errors;
};

test("cold open: a decision within the first screen, consequence, rewind; laptop fold", async ({
  page: p,
}) => {
  const errors = noErrors(p);
  await p.setViewportSize({ width: 1366, height: 768 });
  await p.goto(R + "/lesson");
  await expect(p.getByRole("heading", { name: "Cold open" })).toBeVisible();
  const option = p.getByRole("button", { name: /Let Leo improvise/ });
  expect((await option.boundingBox())!.y + 40).toBeLessThan(768);
  await option.click();
  await expect(p.locator(".st-outcome")).toContainText("in jeopardy");
  await expect(
    p.getByRole("button", { name: /Call a 2-minute band huddle/ }),
  ).toBeDisabled();
  await p.getByRole("button", { name: /Rewind/ }).click();
  await p.getByRole("button", { name: /Call a 2-minute band huddle/ }).click();
  await expect(p.locator(".st-outcome")).toContainText("real problem");
  await expect(p.getByText("You have tried 2 of 4 choices")).toBeVisible();
  // The previous part of the series is one click away, via the lesson overview.
  await p.getByRole("navigation", { name: "Lesson navigation" }).getByRole("link", { name: "Lesson overview" }).click();
  await expect(
    p.getByRole("navigation", { name: "School of Rock series" }).getByRole("link", { name: /School Rock Band 2/ }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});

test("information gap: hidden cards in class mode, one private card at a time in pairs, answers hidden until revealed", async ({
  page: p,
}) => {
  await p.goto(`${R}/lesson/info-gap`);
  await expect(p.locator(".st-roles")).not.toContainText("I never learned");
  await expect(p.getByText("Face down")).toHaveCount(4);
  await p.getByRole("button", { name: "Pairs" }).click();
  await p
    .getByLabel("Leo · guitar card")
    .getByRole("button", { name: /Read privately/ })
    .click();
  await expect(p.getByLabel("Leo · guitar card")).toContainText(
    "I never learned",
  );
  await p
    .getByLabel("Jade · singer card")
    .getByRole("button", { name: /Read privately/ })
    .click();
  await expect(p.getByLabel("Jade · singer card")).toContainText(
    "I don’t know the words",
  );
  await expect(p.getByLabel("Leo · guitar card")).not.toContainText(
    "I never learned",
  );
  await openBlock(p, 2);
  const songs = p.locator("fieldset", {
    hasText: "Which songs can the whole band play",
  });
  await songs.getByLabel("“Permanent Record”").check();
  await songs.getByRole("button", { name: "Check" }).click();
  await expect(songs.getByRole("status")).toContainText("Not yet");
  await songs.getByLabel("“Pushover Polka”").check();
  await songs.getByRole("button", { name: "Check" }).click();
  await expect(songs.getByRole("status")).toContainText("Yes");
  await expect(songs.locator(".st-why")).toHaveCount(0);
  await songs.getByRole("button", { name: "Reveal answer" }).click();
  await expect(songs.locator(".st-why")).toContainText(
    "Needs: Jade + Leo + Ms Okafor",
  );
});

test("set-list showdown: live costs, exclusions, pick limit, voice warning, harder budget, keyboard", async ({
  page: p,
}) => {
  await p.goto(`${R}/lesson/set-list`);
  const item = (name: RegExp) =>
    p
      .locator(".st-items > button")
      .filter({ has: p.locator("b", { hasText: name }) });
  await item(/Permanent Record/).click();
  await item(/Pushover Polka/).focus();
  await p.keyboard.press("Enter");
  await expect(item(/Pushover Polka/)).toHaveAttribute("aria-pressed", "true");
  await expect(p.locator(".st-meter")).toContainText("8 / 14 min");
  await expect(item(/sing-along/).locator(".st-cost")).toContainText("1");
  await item(/cut-down solo/).click();
  await expect(item(/Acoustic/)).toContainText("Not with Leo’s cut-down solo");
  await expect(item(/Acoustic/)).toBeDisabled();
  await expect(item(/Acoustic/)).toHaveAttribute("aria-pressed", "false");
  await expect(item(/Dramatic entrance/)).toContainText("You already have 3");
  await expect(p.locator(".st-trade")).toContainText("You give up:");
  await p.getByLabel(/Harder: the organiser cuts your slot/).check();
  await expect(p.locator(".st-meter")).toContainText("Over budget");
  await item(/cut-down solo/).click();
  await item(/Permanent Record/).click();
  await p.getByLabel(/Harder/).uncheck();
  await item(/Teach Jade/).click();
  await expect(item(/Acoustic/)).toContainText("Not with Teach Jade");
  await expect(item(/Acoustic/)).toBeDisabled();
  await expect(p.locator(".st-budget .st-why")).toHaveCount(0);
  await p.getByRole("button", { name: /Show two defensible plans/ }).click();
  await expect(p.locator(".st-budget .st-why")).toContainText("Crowd pleaser");
});

test("fraud, hero or both: decide before each reveal; the timeline records changes of mind", async ({
  page: p,
}) => {
  await p.goto(`${R}/lesson/fraud-hero`);
  const next = p.getByRole("button", { name: /Reveal evidence 1 of 5/ });
  await expect(next).toBeDisabled();
  await p.getByRole("button", { name: "Fraud", exact: true }).click();
  await next.click();
  await expect(p.locator(".st-evcard").first()).toContainText("list was full");
  await p.getByRole("button", { name: "Hero", exact: true }).click();
  await expect(p.locator(".st-timeline li")).toHaveText([
    /Start\s*Fraud/,
    /After 1\s*Hero/,
  ]);
  await expect(p.getByText("Fictional case")).toBeVisible();
});

test("make the show: poster uses the chosen set list, vocabulary is detected, work persists; reset is isolated", async ({
  page: p,
}) => {
  await p.goto("/");
  await p.evaluate(() => {
    localStorage.setItem(
      "faboolous-v1",
      JSON.stringify({
        results: {},
        difficulty: "easy",
        sound: false,
        prices: [3, 2, 5],
        budgetWon: false,
      }),
    );
    localStorage.setItem(
      "faboolous-lesson-v1:school-of-rock-3",
      JSON.stringify({ teams: ["A"], awards: { influence: [0] } }),
    );
  });
  await p.goto(`${R}/lesson/set-list`);
  const item = (name: string) =>
    p
      .locator(".st-items > button")
      .filter({ has: p.locator("b", { hasText: name }) });
  await item("Permanent Record").click();
  await item("Pushover Polka").click();
  await p.goto(`${R}/lesson/make`);
  await p.getByLabel("Band name").fill("The Substitute Teachers");
  await p.getByLabel("Choose one").selectOption("Spoken concert introduction");
  await openBlock(p, 1);
  await p
    .getByLabel(/Spoken introduction/)
    .fill("Tonight was nearly in jeopardy, but we never give up.");
  const poster = p.getByLabel("Gig poster preview");
  await expect(poster).toContainText("The Substitute Teachers");
  await expect(poster).toContainText("“Permanent Record”");
  await expect(poster).toContainText("never give up");
  await expect(p.locator(".st-chips span.is-on")).toHaveText([
    "✓ substitute teacher",
    "✓ give up",
    "✓ in jeopardy",
  ]);
  await p.reload();
  await openBlock(p, 0);
  await expect(p.getByLabel("Band name")).toHaveValue(
    "The Substitute Teachers",
  );
  await p.getByRole("button", { name: /Start the whole lesson again/ }).click();
  await p.getByRole("button", { name: "Yes, start again" }).click();
  await expect(p.getByLabel("Band name")).toHaveValue("");
  const kept = await p.evaluate(() => [
    localStorage.getItem("faboolous-v1"),
    localStorage.getItem("faboolous-lesson-v1:school-of-rock-3"),
  ]);
  expect(JSON.parse(kept[0]!).prices).toEqual([3, 2, 5]);
  expect(JSON.parse(kept[1]!).awards.influence).toEqual([0]);
});

test("printable pack: four different role cards, student sheets, teacher key; old views still work", async ({
  page: p,
}) => {
  await p.goto(`${R}/pack`);
  const cards = p.locator(".sp-card");
  await expect(cards).toHaveCount(4);
  await expect(cards.nth(0)).toContainText("I don’t know the words");
  await expect(cards.nth(1)).toContainText("I never learned");
  await expect(cards.nth(2)).toContainText("exactly 15 minutes");
  await expect(cards.nth(3)).toContainText("longer than 5 minutes");
  await expect(p.locator(".sp-key")).toContainText("Crowd pleaser (9 min)");
  await p.goto(`${R}/quiz/influence`);
  await expect(p.locator(".lx-total").first()).toHaveText("0");
  await p.goto(`${R}/presentation/intro`);
  await expect(p.locator(".lx-slide")).toContainText(
    "Backstage: Save the Show",
  );
  for (const w of [320, 390, 768]) {
    await p.setViewportSize({ width: w, height: 800 });
    await p.goto(`${R}/lesson/set-list`);
    expect(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `${w}px`,
    ).toBe(true);
  }
});
