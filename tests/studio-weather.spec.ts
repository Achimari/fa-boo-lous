import { expect, test } from "@playwright/test";

import { openBlock, showExtras } from "./studio-helpers";

const W = "/#/lessons/final-weather-report";

test("forecast bluff: find the report, point to the sentence, repair it; the reaction unlocks only after the repair", async ({
  page: p,
}) => {
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.setViewportSize({ width: 1366, height: 768 });
  await p.goto(W + "/lesson");
  await expect(
    p.getByRole("heading", { name: "Forecast bluff" }),
  ).toBeVisible();
  const first = p
    .getByRole("button", { name: "This one doesn’t match" })
    .first();
  expect((await first.boundingBox())!.y).toBeLessThan(768);
  await expect(p.getByRole("img", { name: /Surprised Pikachu/ })).toHaveCount(
    0,
  );
  await first.click();
  await expect(p.getByRole("status")).toContainText("matches the map");
  await p
    .locator(".wx-report", { hasText: "Tom · Hilltop" })
    .getByRole("button", { name: "This one doesn’t match" })
    .click();
  await p
    .getByRole("button", { name: "Here is the mountain forecast." })
    .click();
  await expect(p.getByRole("status")).toContainText("agrees with the map");
  await p
    .getByRole("button", { name: /it is raining and the temperature is 3°C/ })
    .click();
  await p
    .getByRole("button", {
      name: /it snows and the temperature is three degrees\.$/,
    })
    .click();
  await expect(p.getByRole("status")).toContainText("Closer");
  await p
    .getByRole("button", { name: /minus three degrees: below zero/ })
    .click();
  await expect(p.getByRole("status")).toContainText("is snowing");
  await showExtras(p);
  await expect(
    p.getByRole("img", { name: /Surprised Pikachu.*Gets rain/ }),
  ).toBeVisible();
  await expect(p.getByRole("tab", { name: "Round 1 ✓" })).toBeVisible();
  // The group worksheet stays one click away in the lesson's Resources menu.
  await p.getByRole("navigation", { name: "Lesson navigation" }).locator("summary").click();
  await expect(
    p.getByRole("link", { name: "Weather Report worksheet", exact: true }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});

test("editor's desk: 'is cloudy' is a state; reasons stay hidden until revealed", async ({
  page: p,
}) => {
  await p.goto(`${W}/lesson/editor`);
  await p
    .getByRole("group", { name: "Sort: It is cloudy in Lakeside." })
    .getByRole("button", { name: "Action now" })
    .click();
  await openBlock(p, 2);
  await p
    .getByRole("group", {
      name: "Sort: There will definitely be a storm tomorrow.",
    })
    .getByRole("button", { name: "Overclaiming ✗" })
    .click();
  await p.getByRole("button", { name: "Check" }).click();
  await expect(p.getByRole("status")).toContainText("1 / 10");
  await expect(p.locator(".st-sort .st-why")).toHaveCount(0);
  await p.getByRole("button", { name: "Reveal reasons" }).click();
  await openBlock(p, 0);
  await expect(
    p.locator(".st-sort li", { hasText: "It is cloudy" }),
  ).toContainText("not an action");
});

test("forecast desk: tap, keyboard, table and drag all update one shared forecast", async ({
  page: p,
}) => {
  await p.goto(`${W}/lesson/desk`);
  await expect(p.getByText("Invented classroom data")).toBeVisible();
  await p.getByRole("button", { name: /^Hilltop: snow/ }).click();
  await p
    .getByRole("group", { name: /Sky/ })
    .getByRole("button", { name: /sunny/ })
    .click();
  await p.getByRole("button", { name: "Raise Temperature" }).focus();
  for (let i = 0; i < 3; i++) await p.keyboard.press("Enter");
  await expect(
    p.getByRole("button", { name: /^Hilltop: sunny, 0°C/ }),
  ).toBeVisible();
  await expect(p.getByLabel("Hilltop sky")).toHaveValue("sunny");
  await expect(p.getByLabel("Hilltop temperature")).toHaveValue("0");
  await expect(p.locator(".wx-cues")).toContainText("In Hilltop, it is sunny.");
  await expect(p.locator(".wx-cues")).toContainText(
    "Present Simple: a state now",
  );
  await p.getByLabel("Eastcliff sky").selectOption("snow");
  await p.getByLabel("Eastcliff temperature").fill("12");
  await expect(
    p.getByRole("button", { name: /^Eastcliff: snow, 12°C/ }),
  ).toBeVisible();
  await expect(p.locator(".wx-notes")).toContainText(
    "Snow at 12°C in Eastcliff?",
  );
  await p
    .getByRole("group", { name: /Sky/ })
    .getByRole("button", { name: /storm/ })
    .dragTo(p.getByRole("button", { name: /^Lakeside: cloudy/ }));
  await expect(
    p.getByRole("button", { name: /^Lakeside: storm/ }),
  ).toBeVisible();
  await expect(p.locator(".wx-notes")).toContainText(
    "Thunderstorm in Lakeside: add a warning",
  );
  await p.getByLabel("Lakeside warning").check();
  await expect(p.locator(".wx-notes")).not.toContainText(
    "Thunderstorm in Lakeside",
  );
  await p.reload();
  await expect(p.getByLabel("Eastcliff temperature")).toHaveValue("12");
});

test("pack the bag: limited slots, a forecast update and a recorded revision", async ({
  page: p,
}) => {
  await p.goto(`${W}/lesson/pack`);
  const item = (name: string) =>
    p
      .locator(".st-items > button")
      .filter({ has: p.locator("b", { hasText: name }) });
  for (const name of [
    "Waterproof jacket",
    "Umbrella",
    "Sunglasses",
    "Warm hat and gloves",
  ])
    await item(name).click();
  await expect(p.locator(".st-meter")).toContainText("5 / 6 slots");
  await expect(item("Torch")).toBeEnabled();
  await item("Torch").click();
  await expect(item("Extra socks")).toContainText("You already have 5");
  await p.getByRole("button", { name: /Reveal the update/ }).click();
  await expect(item("Umbrella")).toContainText("umbrellas break");
  await item("Umbrella").click();
  await item("Sunglasses").click();
  await item("Extra socks").click();
  await expect(p.locator(".st-twist")).toContainText(
    "you added Extra socks and removed Umbrella, Sunglasses",
  );
});

test("newsroom: secret cards, combined questions, a logical report order", async ({
  page: p,
}) => {
  await p.goto(`${W}/lesson/newsroom`);
  await expect(p.locator(".st-roles")).not.toContainText(
    "rarely fall below zero",
  );
  await openBlock(p, 5);
  for (const id of ["a1", "a2", "c1", "s1", "s2", "a3"]) {
    const text = {
      a1: "Good evening from Port Amber!",
      a2: "Right now, it is raining lightly",
      c1: "Winters here are usually mild",
      s1: "Tonight, heavy rain may cause",
      s2: "Please avoid floodwater",
      a3: "That’s all from the weather desk",
    }[id]!;
    await p.locator(".st-strip", { hasText: text }).click();
  }
  await p.getByRole("button", { name: "Check the order" }).click();
  await expect(p.locator(".st-order").getByRole("status")).toContainText(
    "6 / 6",
  );
});

test("breaking weather changes the group's map; the broadcast clock pauses and resets; checklist is editable", async ({
  page: p,
}) => {
  await p.clock.install();
  await p.goto(`${W}/lesson/breaking`);
  await p.getByRole("button", { name: "Raise Group number" }).click();
  await p.getByRole("button", { name: /Reveal breaking weather/ }).click();
  await expect(p.locator(".st-breaking")).toContainText(
    "Heavy rain in Port Amber",
  );
  await expect(p.getByRole("img", { name: /This Is Fine/ })).toHaveCount(0);
  await p
    .getByLabel(/Updated sentence 1/)
    .fill("Right now, it is raining heavily in Port Amber.");
  await p
    .getByLabel(/Updated sentence 2/)
    .fill("Flooding may occur on the coast road.");
  await p.getByLabel(/Recommendation/).fill("People should avoid floodwater.");
  await expect(p.locator(".st-surprise .st-chips .is-on")).toHaveCount(3);
  await showExtras(p);
  await expect(p.getByRole("img", { name: /This Is Fine/ })).toBeVisible();
  await p.goto(`${W}/lesson/broadcast`);
  await expect(
    p.getByRole("img", {
      name: /^Port Amber: rain, 9°C, wind from W, warning/,
    }),
  ).toBeVisible();
  await expect(p.locator(".wx-cuecards")).toContainText(
    "Flooding may occur on the coast road.",
  );
  await p.getByRole("button", { name: "Start", exact: true }).click();
  await p.clock.runFor(5000);
  await expect(p.getByLabel("Time")).toHaveText("0:55");
  await p.getByRole("button", { name: "Pause", exact: true }).click();
  await p.clock.runFor(5000);
  await expect(p.getByLabel("Time")).toHaveText("0:55");
  await p.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(p.getByLabel("Time")).toHaveText("1:00");
  await p.goto(`${W}/lesson/peer`);
  await p.getByRole("button", { name: "Teacher", exact: true }).click();
  await p
    .getByLabel("New checklist item")
    .fill("They name one place on the map.");
  await p.getByRole("button", { name: "Add", exact: true }).click();
  await expect(p.locator(".st-checklist")).toContainText(
    "They name one place on the map.",
  );
  await p
    .getByLabel("A tense example you heard")
    .fill("The wind is blowing from the west.");
  await p.getByLabel("Which form is it?").selectOption("Present Simple");
  await expect(p.locator(".st-peer [role=status]")).toContainText(
    "Present Continuous",
  );
  for (const w of [320, 390, 768]) {
    await p.setViewportSize({ width: w, height: 800 });
    await p.goto(`${W}/lesson/desk`);
    expect(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `${w}px`,
    ).toBe(true);
  }
});
