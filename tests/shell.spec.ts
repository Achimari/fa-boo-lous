import { test, expect, type Page } from "@playwright/test";
import { lessons } from "../src/lesson";

/** WCAG contrast of the colours the browser actually renders (text vs. nearest opaque background). */
const contrast = (p: Page, selector: string) =>
  p.locator(selector).first().evaluate((el) => {
    const rgb = (c: string) => c.match(/[\d.]+/g)!.slice(0, 3).map(Number);
    const lum = (c: number[]) => {
      const [r, g, b] = c.map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    let bg = el as Element | null;
    while (bg && getComputedStyle(bg).backgroundColor.match(/[\d.]+/g)?.[3] === "0") bg = bg.parentElement;
    const [a, b] = [lum(rgb(getComputedStyle(el).color)), lum(rgb(getComputedStyle(bg ?? document.body).backgroundColor))];
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  });

test("cascade: the library headline follows its own responsive scale, not the legacy worksheet rule", async ({ page: p }) => {
  const size = () => p.getByRole("heading", { level: 1 }).evaluate((h) => parseFloat(getComputedStyle(h).fontSize));
  await p.setViewportSize({ width: 1366, height: 768 });
  await p.goto("/#/lessons");
  const desktop = await size();
  await p.setViewportSize({ width: 390, height: 844 });
  const phone = await size();
  expect(desktop).toBeGreaterThan(phone);
  expect(phone).toBeLessThan(40);
  // Shared pages no longer borrow the legacy worksheet container.
  for (const url of ["/#/lessons", "/#/lessons/school-of-rock", "/#/teachers", "/#/lessons/nope"]) {
    await p.goto(url);
    await expect(p.locator("main .english-quiz")).toHaveCount(0);
  }
});

test("shared Print and resource actions keep ≥4.5:1 contrast at rest, hover, focus and press", async ({ page: p }) => {
  for (const url of ["/#/lessons/understanding-climate/research", "/#/lessons/luck-and-success/activity", "/#/lessons/school-of-rock-3/pack", "/#/lessons/school-of-rock/key"]) {
    await p.goto(url);
    const print = p.locator(".lx-bar").getByRole("button", { name: "Print", exact: true });
    expect(await contrast(p, ".lx-bar .cp-btn"), `${url} rest`).toBeGreaterThanOrEqual(4.5);
    await print.hover();
    expect(await contrast(p, ".lx-bar .cp-btn"), `${url} hover`).toBeGreaterThanOrEqual(4.5);
    await print.focus();
    expect(await contrast(p, ".lx-bar .cp-btn"), `${url} focus`).toBeGreaterThanOrEqual(4.5);
    await print.hover();
    await p.mouse.down();
    expect(await contrast(p, ".lx-bar .cp-btn"), `${url} pressed`).toBeGreaterThanOrEqual(4.5);
    await p.mouse.up();
    for (const s of [".lx-bar-back", ".lx-bar-title b", ".lx-bar-mode"]) expect(await contrast(p, s), `${url} ${s}`).toBeGreaterThanOrEqual(4.5);
  }
  await p.goto("/#/teachers");
  for (const s of [".cp-res-links a", ".cp-res-title", ".cp-res-count", ".cp-panel p"]) expect(await contrast(p, s), s).toBeGreaterThanOrEqual(4.5);
});

test("no horizontal overflow at 320px on the multiplication passport, research cards and printables", async ({ page: p }) => {
  await p.route("https://www.youtube-nocookie.com/**", (r) => r.fulfill({ body: "video placeholder" }));
  await p.setViewportSize({ width: 320, height: 700 });
  for (const url of ["/#/lessons/multiplication-heist/lesson/equations", "/#/lessons/understanding-climate/research", "/#/lessons/peppa-whistling/activity", "/#/lessons/luck-and-success/sources", "/#/lessons/final-weather-report/pack", "/#/lessons", "/#/teachers", "/#/lessons/food-adventure"]) {
    await p.goto(url);
    await expect(p.locator("main h1, main h2").first()).toBeVisible();
    expect(await p.evaluate(() => document.documentElement.scrollWidth), url).toBe(320);
  }
  // The passport stays inside the page (not hidden): its count is visible.
  await p.goto("/#/lessons/multiplication-heist/lesson/equations");
  const box = (await p.locator(".mh-passport").boundingBox())!;
  expect(box.x + box.width).toBeLessThanOrEqual(320);
  await expect(p.locator(".mh-passport b")).toBeVisible();
});

test("keyboard: skip link reaches main; cards are headed single links with a visible focus ring", async ({ page: p }) => {
  await p.goto("/#/lessons");
  await p.keyboard.press("Tab");
  const skip = p.getByRole("link", { name: "Skip to main content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await p.keyboard.press("Enter");
  await expect(p.locator("main")).toBeFocused();
  await expect(p).toHaveURL(/#\/lessons$/);
  // 30 lessons → 30 card links, each the card's h3 under the collection h2.
  await expect(p.locator(".lx-card a")).toHaveCount(lessons.length);
  await expect(p.getByRole("heading", { level: 3 })).toHaveCount(lessons.length);
  const first = p.locator(".lx-card-link").first();
  await first.focus();
  expect(await p.locator(".lx-card").first().evaluate((c) => getComputedStyle(c).outlineStyle)).toBe("solid");
});

test("overview: one Start action, real itinerary, Copy lesson link with announced result", async ({ page: p, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await p.goto("/#/lessons/final-weather-report");
  await expect(p.locator(".lx-ov .cp-btn:not(.cp-btn-quiet)")).toHaveCount(1);
  // "In this lesson" lists the studio's own activities.
  await expect(p.getByRole("region", { name: "In this lesson" }).getByRole("listitem").first()).toHaveText(/Forecast bluff/);
  await expect(p.getByText(/^Direct link/)).toHaveCount(0);
  await p.getByRole("button", { name: "Copy lesson link" }).click();
  await expect(p.getByRole("status").filter({ hasText: "Link copied." })).toBeVisible();
  expect(await p.evaluate(() => navigator.clipboard.readText())).toMatch(/#\/lessons\/final-weather-report$/);
});

test("teacher directory: search and subject filter the registry; empty search recovers", async ({ page: p }) => {
  await p.goto("/#/teachers");
  const rows = p.locator(".cp-resources tbody tr");
  await expect(rows).toHaveCount(lessons.length);
  await p.getByLabel("Find a lesson").fill("peppa");
  await expect(rows).toHaveCount(lessons.filter((l) => /peppa/i.test(`${l.title} ${l.subtitle}`)).length);
  await p.getByLabel("Find a lesson").fill("");
  await p.getByLabel("Subject").selectOption("maths");
  await expect(rows).toHaveCount(lessons.filter((l) => l.subject === "maths").length);
  await p.getByLabel("Find a lesson").fill("zzzz");
  await expect(rows).toHaveCount(0);
  await p.getByRole("button", { name: "Show every lesson" }).click();
  await expect(rows).toHaveCount(lessons.length);
  await expect(p.getByText(/nothing is sent to a server/)).toHaveCount(0);
});

test("tools: library has none; menu and panels open, close with Escape and return focus; docked split never covers the lesson bar", async ({ page: p }) => {
  await p.setViewportSize({ width: 1366, height: 768 });
  await p.goto("/#/lessons");
  await expect(p.getByRole("button", { name: /^Tools|Split screen/ })).toHaveCount(0);
  await p.goto("/#/lessons/school-of-rock/worksheet");
  const tools = p.getByRole("button", { name: /^Tools/ });
  await tools.click();
  await expect(tools).toHaveAttribute("aria-expanded", "true");
  await p.keyboard.press("Escape");
  await expect(tools).toHaveAttribute("aria-expanded", "false");
  await expect(tools).toBeFocused();
  await tools.click();
  await p.getByRole("button", { name: /^Split screen/ }).click();
  const panel = p.locator(".split-panel");
  await expect(panel).toBeVisible();
  await expect(p.getByRole("button", { name: /Tools \(split screen on\)/ })).toBeVisible();
  const bar = (await p.locator(".lx-bar").boundingBox())!,
    side = (await panel.boundingBox())!;
  expect(bar.x + bar.width).toBeLessThanOrEqual(side.x);
  await panel.getByRole("button", { name: "Close split screen" }).focus();
  await p.keyboard.press("Escape");
  await expect(panel).toHaveCount(0);
  await expect(tools).toBeFocused();
  // Its saved preference stays in its own key.
  expect(await p.evaluate(() => JSON.parse(localStorage.getItem("faboolous-split-v1")!).on)).toBe(false);
});

test("Number Explorers: retry and success feedback differ in wording, icon and treatment", async ({ page: p }) => {
  await p.goto("/#/lessons/addition-adventure/lesson/counters");
  await p.getByRole("button", { name: "Build the first group for me", exact: true }).click();
  await p.getByRole("button", { name: "Check my model", exact: true }).click();
  const say = p.locator(".nl-feedback");
  await expect(say).toHaveClass(/is-retry/);
  await expect(say).toContainText("Not yet");
  await expect(say.locator("svg")).toHaveClass(/rotate-ccw/);
  await p.getByRole("button", { name: "🟠 Add more", exact: true }).click();
  for (const i of [16, 17, 18]) await p.getByRole("button", { name: `Space ${i}: empty`, exact: true }).click();
  await p.getByRole("button", { name: "Check my model", exact: true }).click();
  await expect(say).toHaveClass(/is-ok/);
  await expect(say.locator("svg")).toHaveClass(/check/);
  expect(await contrast(p, ".nl-feedback span")).toBeGreaterThanOrEqual(4.5);
});
