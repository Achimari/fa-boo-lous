import { expect, test } from "@playwright/test";

test("The Butterfly: all 15 answers correct, links, print views", async ({ page: p }) => {
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.route("https://www.youtube-nocookie.com/**", (route) => route.fulfill({ body: "Video frame for offline UI check" }));
  await p.goto("/#/lessons/kikoriki-the-bench");
  await p.getByRole("link", { name: /Next episode: The Butterfly/ }).click();
  await expect(p.getByRole("heading", { name: /The Butterfly · KikoRiki/ })).toBeVisible();
  await p.getByRole("link", { name: "Worksheet", exact: true }).click();
  await expect(p.locator("iframe")).toHaveAttribute("src", /8EkiEGc5O0E/);
  const answers = [0, 2, 1, 1, 0, 2, 0, 1, 0];
  for (let i = 0; i < answers.length; i++) await p.locator("fieldset").nth(i).getByRole("radio").nth(answers[i]).check();
  const pairs = ["C", "E", "B", "F", "D", "A"];
  for (let i = 0; i < pairs.length; i++) await p.locator(".eq-match select").nth(i).selectOption(pairs[i]);
  await p.getByRole("button", { name: "Check my answers" }).click();
  await expect(p.getByRole("status")).toContainText("Everything is correct");
  await p.goto("/#/lessons/kikoriki-the-butterfly/conversation");
  await expect(p.locator(".lx-big")).toContainText("any animal");
  await p.emulateMedia({ media: "print" });
  await p.goto("/#/lessons/kikoriki-the-butterfly/activity");
  await expect(p.locator(".lx-form-page")).toHaveCount(2);
  await p.goto("/#/lessons/kikoriki-the-butterfly/key");
  await expect(p.locator(".lx-key").first().locator("li")).toHaveCount(10);
  expect(errors).toEqual([]);
});
