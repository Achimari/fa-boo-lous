import { test, expect, type Page } from "@playwright/test";
import { lessons } from "../src/lesson";

const quietVideos = (p: Page) => p.route("https://www.youtube-nocookie.com/**", (r) => r.fulfill({ body: "video placeholder" }));
const errorsOf = (p: Page) => {
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  return errors;
};
/** What "real content" looks like for each kind of lesson engine. */
const engine = (l: (typeof lessons)[number]) =>
  l.adventure ? ".level-grid" : l.studio ? ".st" : l.numberLab ? ".nl-workshop" : l.multiplicationLab ? ".mh-workshop" : l.shop ? ".sm-intro" : l.session ? ".rs-session" : ".lx-slide";

for (const l of lessons) {
  test(`${l.id}: card → shared overview → Start lesson → every advertised tool`, async ({ page: p }) => {
    const errors = errorsOf(p);
    await quietVideos(p);
    await p.goto("/#/lessons");
    const card = p.locator(".lx-card").filter({ has: p.locator(`a[href="#/lessons/${l.id}"]`) });
    await expect(card).toHaveCount(1);
    // One destination per card, named by the lesson title and announced as a heading.
    await expect(card.getByRole("link")).toHaveCount(1);
    await expect(card.getByRole("heading", { level: 3 })).toHaveText(l.title);
    await expect(card.locator(".lx-chip").first()).toHaveText(l.subject === "maths" ? "Maths" : "English");
    await card.getByRole("link", { name: l.title, exact: true }).click();
    await expect(p).toHaveURL(new RegExp(`#/lessons/${l.id}$`));
    await expect(p.locator("h1")).toContainText(l.title);
    const start = p.getByRole("link", { name: "Start lesson" });
    await expect(start).toHaveCount(1);
    const tools = await p.locator(".cp-ov-modes a, .cp-ov-teacher a").evaluateAll((as) => as.map((a) => [a.getAttribute("aria-label") ?? a.textContent!.trim(), a.getAttribute("href")!, a.getAttribute("target")]));
    await start.click();
    await expect(p.locator(engine(l)).first()).toBeVisible();
    await expect(p.getByRole("heading", { name: "Not found" })).toHaveCount(0);
    // Back to the overview from the learning view, then to the library.
    await p.locator(".lx-bar-overview, .lx-home").first().click();
    await expect(p).toHaveURL(new RegExp(`#/lessons/${l.id}$`));
    await p.getByRole("link", { name: "All lessons", exact: true }).click();
    await expect(p.getByRole("heading", { name: "Open a lesson. Open a world.", level: 1 })).toBeVisible();
    for (const [name, href, target] of tools) {
      if (target === "_blank") {
        expect((await p.request.get("/" + href)).status(), name).toBe(200);
        continue;
      }
      await p.goto("/" + href);
      await expect(p.locator(".lx-bar, .lx-stage").first(), `${name} has the shared lesson header`).toBeVisible();
      await expect(p.getByRole("heading", { name: "Not found" }), name).toHaveCount(0);
      await expect(p.getByText(/This lesson has no/), name).toHaveCount(0);
    }
    expect(errors).toEqual([]);
  });
}

test("filters and search share one registry; empty results recover; All shows everything", async ({ page: p }) => {
  await p.goto("/");
  await expect(p.locator(".lx-card")).toHaveCount(lessons.length);
  const subjects = p.getByRole("group", { name: "Subject" });
  await subjects.getByRole("button", { name: /^Maths/ }).click();
  await expect(p).toHaveURL(/\?subject=maths$/);
  const titles = await p.locator(".lx-card h3").allTextContents();
  expect(titles.sort()).toEqual(["Maths Part 1: Fa-Boo-Lous Food Adventure", "Maths Part 3: Number Explorers", "Supermarket Challenge", "The Multiplication Heist"]);
  await p.getByLabel("Search lessons").fill("peppa");
  await expect(p.locator(".lx-card")).toHaveCount(0);
  await expect(p.getByRole("status")).toHaveText(/No lessons found\. Try another word or clear your filters\./);
  await subjects.getByRole("button", { name: /^English/ }).click();
  await expect(p.locator(".lx-card")).toHaveCount(7);
  // Open a lesson and come back: the filter and search survive Back and the "All lessons" link.
  await p.locator(".lx-card").first().getByRole("link").click();
  await p.goBack();
  await expect(p.getByLabel("Search lessons")).toHaveValue("peppa");
  await expect(subjects.getByRole("button", { name: /^English/ })).toHaveAttribute("aria-pressed", "true");
  await p.locator(".lx-card").first().getByRole("link").click();
  await p.getByRole("link", { name: "All lessons", exact: true }).click();
  await expect(p).toHaveURL(/subject=english&q=peppa$/);
  await expect(p.locator(".lx-card")).toHaveCount(7);
  await p.getByLabel("Search lessons").fill("zzzz");
  await expect(p.getByRole("status")).toContainText("No lessons found.");
  // "Show all lessons" clears both the search and the subject.
  await p.getByRole("button", { name: "Show all lessons" }).click();
  await expect(p.getByLabel("Search lessons")).toHaveValue("");
  await expect(subjects.getByRole("button", { name: /^All/ })).toHaveAttribute("aria-pressed", "true");
  await expect(p.locator(".lx-card")).toHaveCount(lessons.length);
  await subjects.getByRole("button", { name: /^English/ }).click();
  await expect(p.locator(".lx-card")).toHaveCount(lessons.filter((l) => l.subject === "english").length);
  // Global navigation: Lessons keeps the filter; For teachers is its own page.
  await p.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "For teachers" }).click();
  await expect(p).toHaveURL(/#\/teachers$/);
  await p.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Lessons" }).click();
  await expect(p).toHaveURL(/subject=english$/);
  // There is no separate English picker any more: old roots land in the library.
  await p.goto("/#english");
  await expect(p).toHaveURL(/#\/lessons$/);
});

test("School of Rock 1: library → English → overview → slides → worksheet; refresh and Back/Forward stay in the lesson", async ({ page: p }) => {
  const errors = errorsOf(p);
  await quietVideos(p);
  await p.goto("/");
  await p.getByRole("group", { name: "Subject" }).getByRole("button", { name: /^English/ }).click();
  await p.locator('.lx-card:has(a[href="#/lessons/school-of-rock"])').getByRole("link").click();
  await expect(p.getByRole("navigation", { name: "School of Rock series" })).toContainText("School of Rock 3");
  await p.getByRole("link", { name: "Start lesson" }).click();
  await expect(p).toHaveURL(/school-of-rock\/presentation$/);
  await expect(p.locator(".lx-slide")).toContainText("School of Rock");
  await p.keyboard.press("ArrowRight");
  await expect(p).toHaveURL(/school-of-rock\/presentation\/[\w-]+$/);
  const second = p.url();
  await p.reload();
  await expect(p).toHaveURL(second);
  await expect(p.locator(".lx-stage")).toBeVisible();
  await p.locator(".lx-tools summary").click();
  await p.getByRole("link", { name: "Worksheet" }).click();
  await expect(p).toHaveURL(/school-of-rock\/worksheet$/);
  await p.getByRole("button", { name: "Check my answers" }).click();
  await expect(p.locator(".feedback")).toContainText("correct");
  await p.getByRole("button", { name: "Show answers" }).click();
  await expect(p.locator(".eq-why").first()).toBeVisible();
  await p.reload();
  await expect(p.getByRole("button", { name: "Check my answers" })).toBeVisible();
  await p.goBack();
  await expect(p).toHaveURL(second);
  await p.goBack();
  await expect(p).toHaveURL(/school-of-rock\/presentation$/);
  await p.goBack();
  await expect(p).toHaveURL(/lessons\/school-of-rock$/);
  await p.goForward();
  await expect(p).toHaveURL(/school-of-rock\/presentation$/);
  await expect(p.getByRole("button", { name: "Let’s get this party started" })).toHaveCount(0);
  await expect(p.getByRole("link", { name: "Team quiz" })).toHaveCount(0); // in the closed menu only
  expect(errors).toEqual([]);
});

test("existing progress in every namespace survives library, overview, mode and lesson changes; resets stay isolated", async ({ page: p }) => {
  await p.goto("/");
  const maths = { results: { 0: { stars: 3, points: 120, attempts: 1, hints: 0 }, 1: { stars: 2, points: 60, attempts: 1, hints: 1 } }, difficulty: "hard", sound: false, prices: [4, 2, 6], budgetWon: false };
  const seeded: Record<string, unknown> = {
    "faboolous-v1": maths,
    "faboolous-lesson-v1:airbnb": { teams: ["Owls", "Team B"], awards: { s1q0: [0] } },
    "faboolous-lesson-v1:supermarket-challenge:shop": { done: { "p-cheap": { stars: 3, shown: false } }, basket: {}, notes: {}, missions: [], name: "", date: "", celebrated: false },
    "faboolous-lesson-v1:multiplication-heist:workshop": { done: ["whizz"], solved: [], unlocked: false },
    "faboolous-lesson-v1:school-rock-band-2:session-v2": { words: { 0: "distracting" }, choices: {}, celebrated: false },
  };
  await p.evaluate((s) => Object.entries(s).forEach(([k, v]) => localStorage.setItem(k, JSON.stringify(v))), seeded);
  const snapshot = () => p.evaluate((keys) => Object.fromEntries(keys.map((k) => [k, JSON.parse(localStorage.getItem(k)!)])), Object.keys(seeded));
  // Walk across lessons, overviews, modes and refreshes.
  for (const url of ["/#/lessons", "/#/lessons/food-adventure", "/#/lessons/food-adventure/lesson", "/#/lessons/airbnb/quiz", "/#/lessons/supermarket-challenge/lesson", "/#/lessons/multiplication-heist/lesson/war", "/#/lessons/school-rock-band-2/lesson", "/#/lessons/food-adventure/key"]) {
    await p.goto(url);
    await p.reload();
  }
  expect(await snapshot()).toEqual(seeded);
  // Each engine still reads its own saved state.
  await p.goto("/#/lessons/food-adventure/lesson");
  await expect(p.getByText("2 / 8")).toBeVisible();
  await expect(p.getByRole("button", { name: /hard/i }).first()).toHaveAttribute("aria-pressed", "true");
  await p.goto("/#/lessons/food-adventure/key");
  await expect(p.getByLabel("Cake pack")).toHaveValue("4");
  await p.goto("/#/lessons/school-rock-band-2/lesson");
  await expect(p.getByLabel("Missing word 1")).toHaveValue("distracting");
  await p.goto("/#/lessons/multiplication-heist/lesson/whizz");
  await expect(p.locator(".mh-passport b")).toContainText("1");
  // Resetting the maths adventure touches only "faboolous-v1".
  await p.goto("/#/lessons/food-adventure/key");
  await p.getByRole("button", { name: "Reset all progress" }).click();
  await p.getByRole("button", { name: "Keep my progress" }).click();
  expect((await snapshot())["faboolous-v1"]).toEqual(maths);
  await p.getByRole("button", { name: "Reset all progress" }).click();
  await p.getByRole("button", { name: "Reset and restart" }).click();
  await expect(p).toHaveURL(/food-adventure\/lesson$/);
  const after = await snapshot();
  expect(after["faboolous-v1"]).toMatchObject({ results: {}, budgetWon: false });
  for (const k of Object.keys(seeded).filter((k) => k !== "faboolous-v1")) expect(after[k], k).toEqual(seeded[k]);
});

test("original maths routes: locked parts explain themselves; practice, budget and finale are addressable", async ({ page: p }) => {
  await p.goto("/");
  await p.evaluate(() => localStorage.removeItem("faboolous-v1"));
  await p.goto("/#/lessons/food-adventure/lesson/level-4");
  await expect(p.getByRole("heading", { name: "Mission 4 is still locked." })).toBeVisible();
  await p.getByRole("button", { name: "Practise mission 4" }).click();
  await expect(p).toHaveURL(/lesson\/practice-4$/);
  await expect(p.getByText("PRACTICE · NEW NUMBERS")).toBeVisible();
  await p.goto("/#/lessons/food-adventure/lesson/budget");
  await expect(p.getByRole("heading", { name: "The final party challenge is still locked." })).toBeVisible();
  await p.goto("/#/lessons/food-adventure/lesson/finale");
  await expect(p.getByRole("heading", { name: "The party hasn’t started yet." })).toBeVisible();
  await p.goto("/#/lessons/food-adventure/lesson/banana");
  await expect(p.getByRole("heading", { name: "That part of the adventure doesn’t exist." })).toBeVisible();
  await p.goto("/#/lessons/food-adventure/presentation");
  await expect(p.getByText("This lesson has no slides.")).toBeVisible();
  // With all eight missions saved, the budget task opens directly and its win unlocks the finale.
  const results = Object.fromEntries(Array.from({ length: 8 }, (_, i) => [i, { stars: 3, points: 120, attempts: 1, hints: 0 }]));
  await p.evaluate((r) => localStorage.setItem("faboolous-v1", JSON.stringify({ results: r, difficulty: "easy", sound: false, prices: [3, 2, 5], budgetWon: false })), results);
  await p.goto("/#/lessons/food-adventure/lesson/budget");
  await expect(p.getByRole("heading", { name: /Big party/ })).toBeVisible();
  await p.reload();
  await expect(p.getByRole("heading", { name: /Big party/ })).toBeVisible();
});

for (const [w, h] of [[1366, 768], [768, 1024], [390, 844]]) {
  test(`no horizontal overflow at ${w}×${h}: library, overviews and engines`, async ({ page: p }) => {
    await quietVideos(p);
    await p.setViewportSize({ width: w, height: h });
    for (const url of ["/#/lessons", "/#/lessons/food-adventure", "/#/lessons/food-adventure/lesson", "/#/lessons/food-adventure/lesson/level-1", "/#/lessons/school-of-rock", "/#/lessons/school-of-rock/worksheet", "/#/lessons/supermarket-challenge/lesson", "/#/lessons/addition-adventure/lesson", "/#/lessons/multiplication-heist/lesson", "/#/lessons/school-of-rock-3/lesson", "/#/lessons/school-rock-band-2/lesson", "/#/lessons/beauty-around-the-world/key"]) {
      await p.goto(url);
      await expect(p.locator(".lx-bar, .lx-library, .lx-ov").first()).toBeVisible();
      expect(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), url).toBe(true);
    }
  });
}
