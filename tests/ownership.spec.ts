import { expect, test } from "@playwright/test";

const O = "/#/lessons/psychology-of-ownership";
test("ownership lesson connects to Airbnb, presents the supplied video and checks answers", async ({ page: p }) => {
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.route("https://www.youtube-nocookie.com/**", (route) => route.fulfill({ body: "Video placeholder for local UI test" }));
  await p.goto("/#/lessons");
  await p.locator(".lx-card").getByRole("link", { name: "The Psychology of Ownership", exact: true }).click();
  await expect(p.getByRole("link", { name: "Pair investigation", exact: true })).toBeVisible();
  await p.getByRole("link", { name: /Previous lesson: Airbnb/ }).click();
  await expect(p.getByRole("heading", { name: /Airbnb From Three/ })).toBeVisible();
  await p.getByRole("link", { name: /Continue with The Psychology of Ownership/ }).click();
  await expect(p).toHaveURL(/psychology-of-ownership$/);
  await p.goto(`${O}/presentation/video`);
  await p.reload();
  await expect(p.locator("iframe")).toHaveAttribute("src", /LEiLOvXoo28.*end=202/);
  await p.goto(`${O}/quiz/wtp`);
  await expect(p.locator(".lx-why")).toHaveCount(0);
  await p.getByRole("button", { name: "the maximum a buyer is prepared to pay", exact: true }).click();
  await p.getByRole("button", { name: "Reveal answer", exact: true }).click();
  await expect(p.locator(".lx-why")).toContainText("buyer’s upper limit");
  await p.locator(".lx-award").getByRole("button", { name: "Team A" }).click();
  await expect(p.locator(".lx-total").first()).toHaveText("1");
  await p.goto("/#/lessons/airbnb/quiz");
  await expect(p.locator(".lx-total").first()).toHaveText("0");
  expect(errors).toEqual([]);
});

test("thirteen cases, maximum three choices, ranking, reasoning, persistence and isolated reset", async ({ page: p }) => {
  await p.goto(`${O}/investigation`);
  await expect(p.locator(".oi-case")).toHaveCount(13);
  for (const name of ["Car test drives", "A streaming free trial", "Your favourite jacket"]) await p.getByRole("button", { name: `Select ${name}`, exact: true }).click();
  await expect(p.getByRole("status")).toContainText("3 / 3");
  await expect(p.getByRole("button", { name: "Select The Airbnb apartment", exact: true })).toBeDisabled();
  await p.getByLabel("Reason for Car test drives", { exact: true }).fill("The car starts to feel like mine, but trying it also gives useful information.");
  await p.getByLabel("Possible influence for Car test drives").selectOption("Several influences / unsure");
  await p.getByRole("button", { name: "Move A streaming free trial up", exact: true }).click();
  await expect(p.locator(".oi-rank").first()).toContainText("1. A streaming free trial");
  await p.reload();
  await expect(p.getByLabel("Reason for Car test drives", { exact: true })).toHaveValue(/starts to feel like mine/);
  const mathBefore = await p.evaluate(() => localStorage.getItem("faboolous-v1"));
  await p.getByRole("button", { name: "Reset investigation", exact: true }).click();
  await p.getByRole("button", { name: "Cancel", exact: true }).click();
  await expect(p.locator(".oi-rank")).toHaveCount(3);
  await p.getByRole("button", { name: "Reset investigation", exact: true }).click();
  await p.getByRole("button", { name: "Yes, clear investigation", exact: true }).click();
  await expect(p.locator(".oi-rank")).toHaveCount(0);
  expect(await p.evaluate(() => localStorage.getItem("faboolous-v1"))).toBe(mathBefore);
});

test("print worksheets, teacher explanations and mobile layout", async ({ page: p }) => {
  await p.setViewportSize({ width: 1366, height: 768 });
  await p.goto(`${O}/investigation`);
  await p.screenshot({ path: "test-results/ownership-investigation.png", fullPage: true });
  await p.setViewportSize({ width: 390, height: 844 });
  expect(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await p.emulateMedia({ media: "print" });
  await p.goto(`${O}/activity`);
  await expect(p.locator(".lx-form-page")).toHaveCount(3);
  await expect(p.getByText("7. How might ownership influence a house’s asking price?")).toBeVisible();
  await expect(p.getByRole("button", { name: "Print", exact: true })).toBeHidden();
  await p.goto(`${O}/key`);
  await expect(p.getByText("Pair investigation · discussion guide", { exact: true })).toBeVisible();
  await expect(p.locator(".lx-key").first().locator("li")).toHaveCount(10);
  await expect(p.getByText(/Hypothetical offer, not a current Netflix policy/)).toBeVisible();
});

test("brief recap leads to new material and book/biology memes load", async ({ page: p }) => {
  await p.goto(`${O}/presentation/airbnb-recap`);
  await p.getByRole("button", { name: "Next slide", exact: true }).click();
  await expect(p).toHaveURL(/presentation\/key-words$/);
  for (const slide of ["case-book", "case-app", "case-unread", "biology-break"]) {
    await p.goto(`${O}/presentation/${slide}`);
    const picture = p.locator(".lx-meme img");
    await expect(picture).toBeVisible();
    await expect.poll(() => picture.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    await expect(p.locator(".lx-meme figcaption")).not.toBeEmpty();
  }
});
