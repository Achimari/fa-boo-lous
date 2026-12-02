import { test, expect, type Page } from "@playwright/test";
import { lessons } from "../src/lesson";

const errorsOf = (p: Page) => {
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  return errors;
};

test("Curioport identity: titles, description, theme colour, favicon, headline, mark and footer", async ({ page: p }) => {
  const errors = errorsOf(p);
  await p.goto("/");
  await expect(p).toHaveTitle("Curioport · Open a lesson. Open a world.");
  await expect(p.locator('meta[name="description"]')).toHaveAttribute("content", /^Interactive English and maths lessons/);
  await expect(p.locator('meta[name="theme-color"]')).toHaveAttribute("content", "#12634A");
  const icon = await p.locator('link[rel="icon"]').getAttribute("href");
  expect((await p.request.get("/" + icon)).headers()["content-type"]).toContain("svg");
  await expect(p.getByRole("heading", { level: 1 })).toHaveText("Open a lesson. Open a world.");
  await expect(p.getByText("Stories, challenges and conversations for curious classrooms.", { exact: false })).toBeVisible();
  await expect(p.getByRole("link", { name: "Curioport: lesson library" }).locator(".cp-mark")).toBeVisible();
  await expect(p.locator("footer")).toContainText("Good questions go a long way.");
  // No invented public URLs, social accounts or adoption claims in the page metadata.
  expect(await p.locator('meta[property^="og:"], link[rel="canonical"]').count()).toBe(0);
  // Each page names itself, then Curioport.
  await p.goto("/#/lessons/school-of-rock");
  await expect(p).toHaveTitle("School of Rock · Curioport");
  await p.goto("/#/lessons/food-adventure/lesson");
  await expect(p).toHaveTitle("Maths Part 1: Fa-Boo-Lous Food Adventure · Curioport");
  await p.goto("/#/teachers");
  await expect(p).toHaveTitle("For teachers · Curioport");
  expect(errors).toEqual([]);
});

test("For teachers lists every lesson's teacher resources from the same registry", async ({ page: p }) => {
  await p.goto("/#/teachers");
  const nav = p.getByRole("navigation", { name: "Main navigation" });
  await expect(nav.getByRole("link", { name: "For teachers" })).toHaveAttribute("aria-current", "page");
  await expect(nav.getByRole("link", { name: "Lessons" })).not.toHaveAttribute("aria-current", "page");
  const rows = p.locator(".cp-resources tbody tr");
  await expect(rows).toHaveCount(lessons.length);
  for (const l of lessons) {
    const row = rows.filter({ has: p.locator(`a.cp-res-title[href="#/lessons/${l.id}"]`) });
    await expect(row.getByRole("link", { name: "Teacher notes & answers" })).toHaveAttribute("href", `#/lessons/${l.id}/key`);
  }
  await expect(p.getByText("Saved on this device.")).toBeVisible();
  await rows.filter({ hasText: "Food Adventure" }).getByRole("link", { name: "Teacher notes & answers" }).click();
  await expect(p).toHaveURL(/food-adventure\/key$/);
  await expect(p.getByRole("heading", { name: "Not found" })).toHaveCount(0);
});

test("Continue lesson appears only with real saved progress", async ({ page: p }) => {
  await p.goto("/#/lessons/food-adventure");
  await expect(p.getByRole("link", { name: "Start lesson" })).toBeVisible();
  await expect(p.getByRole("link", { name: "Continue lesson" })).toHaveCount(0);
  await p.evaluate(() =>
    localStorage.setItem("faboolous-v1", JSON.stringify({ results: { 0: { stars: 2, points: 60, attempts: 1, hints: 0 } }, difficulty: "medium", sound: false, prices: [4, 2, 6], budgetWon: false })),
  );
  await p.reload();
  await expect(p.getByRole("link", { name: "Continue lesson" })).toHaveAttribute("href", "#/lessons/food-adventure/lesson");
  // Saved maths progress does not change other lessons.
  await p.goto("/#/lessons/school-of-rock");
  await expect(p.getByRole("link", { name: "Start lesson" })).toBeVisible();
});

/** WCAG contrast of the colours the browser actually renders. */
const contrastOf = (p: Page, selector: string) =>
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

test("rendered text meets contrast: actions, labels, muted copy, navigation", async ({ page: p }) => {
  await p.goto("/");
  for (const s of [".cp-intro p", ".lx-chip-english", ".lx-chip-maths", ".lx-card-sub", ".lx-card-meta", ".cp-shelf-head p", ".cp-header nav a[aria-current]", ".cp-header nav a:not([aria-current])", ".lx-subjects button[aria-pressed='false']", "footer"])
    expect(await contrastOf(p, s), s).toBeGreaterThanOrEqual(4.5);
  await p.goto("/#/lessons/school-of-rock");
  for (const s of [".lx-start", ".cp-ov-modes b", ".cp-ov-modes small", ".cp-ov-res a", ".lx-series a small", ".back-link"]) expect(await contrastOf(p, s), s).toBeGreaterThanOrEqual(4.5);
  // Focus is visible in the focus colour.
  await p.locator(".lx-start").focus();
  await p.keyboard.press("Shift+Tab");
  await p.keyboard.press("Tab");
  expect(await p.locator(".lx-start").evaluate((el) => getComputedStyle(el).outlineColor)).toBe("rgb(41, 84, 205)");
});

test("printables carry a quiet Curioport line and no site chrome", async ({ page: p }) => {
  await p.goto("/#/lessons/luck-and-success/handout");
  await p.emulateMedia({ media: "print" });
  await expect(p.locator(".cp-print-brand")).toBeVisible();
  await expect(p.locator(".cp-header")).toBeHidden();
  await expect(p.locator(".lx-bar")).toBeHidden();
  await expect(p.locator("footer.cp-footer")).toBeHidden();
});
