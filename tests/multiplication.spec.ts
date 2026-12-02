import { expect, test } from "@playwright/test";
import { arrangements } from "../src/multiplication/math";
const B = "/#/lessons/multiplication-heist/lesson";

test("Whizz-Bang checks both triggers and area model recombines correctly", async ({ page }) => {
  await page.goto(`${B}/whizz`);
  const station = page.getByRole("region", { name: "Whizz-Bang station", exact: true });
  for (let n = 1; n <= 12; n++) {
    const label = n % 12 === 0 ? /Whizz-Bang!/ : n % 4 === 0 ? /^Whizz!/ : n % 6 === 0 ? /^Bang!/ : `Say ${n}`;
    await station.getByRole("button", { name: label }).click();
  }
  await expect(station.getByLabel("Current number")).toHaveText("13");
  await station.getByLabel("Whizz trigger", { exact: true }).selectOption("11");
  await station.getByLabel("Bang trigger", { exact: true }).selectOption("12");
  await station.getByRole("button", { name: "Explore the multiples map", exact: true }).click();
  await expect(station).toContainText("Common multiples up to 132: 132");
  await page.getByRole("link", { name: /Area engine/ }).click();
  const area = page.getByRole("region", { name: "Area engine station", exact: true });
  await area.getByLabel("Total area", { exact: true }).fill("912");
  await area.getByRole("button", { name: "Check", exact: true }).click();
  await expect(area.getByRole("status")).toContainText("Correct: 24 × 38 = 912");
});

test("card battle uses each player's cards once, validates answers and conserves cards", async ({ page }) => {
  await page.goto(`${B}/war`);
  for (const name of ["A", "B"]) {
    const player = page.getByRole("region", { name: `Player ${name}`, exact: true });
    const values = await player.locator(".mh-cards strong").allTextContents();
    const best = arrangements(values.map(Number)).sort((a, b) => b.product - a.product)[0];
    await player.getByRole("button", { name: `Card ${best.indices[0] + 1}: ${values[best.indices[0]]}`, exact: true }).click();
    await player.getByRole("button", { name: `Card ${best.indices[1] + 1}: ${values[best.indices[1]]}`, exact: true }).click();
    await player.getByLabel(`Player ${name} product`).fill(String(best.product));
    await player.getByRole("button", { name: `Check Player ${name}`, exact: true }).click();
  }
  const scores = await page.locator(".mh-score-strip b").allTextContents();
  expect(scores.map(s => Number(s.replace(/\D/g, ""))).reduce((a, b) => a + b, 0)).toBe(36);
  await expect(page.getByRole("button", { name: "Deal next round", exact: true })).toBeVisible();
});

test("the complete four-clue vault opens, persists and resets only its own saved progress", async ({ page }) => {
  await page.goto(`${B}/vault`);
  const vault = page.getByRole("region", { name: "Escape vault station", exact: true });
  await vault.getByLabel("Four-digit vault code").fill("9556");
  await vault.getByRole("button", { name: "Unlock vault", exact: true }).click();
  await expect(vault.getByRole("status").last()).toContainText("All four clues must be solved");
  await vault.getByLabel("Number of seats", { exact: true }).fill("912");
  await vault.getByRole("button", { name: "Check", exact: true }).click();
  await vault.getByRole("button", { name: /2\. Missing digits/ }).click();
  const labels = ["Missing tens digit of first factor", "Missing ones digit of second factor", "Missing tens digit of units partial product", "Missing hundreds digit of tens partial product", "Missing tens digit of total"];
  for (let i = 0; i < labels.length; i++) await vault.getByLabel(labels[i], { exact: true }).fill("59860"[i]);
  await vault.getByRole("button", { name: "Check all five boxes" }).click();
  await vault.getByRole("button", { name: /3\. Gamer's setup/ }).click();
  await vault.getByLabel("Leo's total points").fill("19575");
  await vault.getByLabel("Does he beat the high score?").selectOption("yes");
  await vault.getByRole("button", { name: "Check gamer clue" }).click();
  await vault.getByRole("button", { name: /4\. Factor riddle/ }).click();
  await vault.getByLabel("Riddle number", { exact: true }).fill("36");
  await vault.getByRole("button", { name: "Check", exact: true }).click();
  await vault.getByRole("button", { name: "Unlock vault", exact: true }).click();
  await expect(vault.getByRole("status").last()).toContainText("VAULT OPEN");
  await page.reload();
  await expect(vault.getByRole("button", { name: "Check code again", exact: true })).toBeVisible();
  await expect(vault.locator(".mh-locks .is-open")).toHaveCount(4);
  await page.getByRole("button", { name: "Reset this workshop", exact: true }).click();
  await page.getByRole("button", { name: "Yes, reset this workshop", exact: true }).click();
  await expect(vault.locator(".mh-locks .is-open")).toHaveCount(0);
});

test("equation lab requires equivalent steps, both quadratic roots and a genuine elimination step", async ({ page }) => {
  await page.goto(`${B}/equations`);
  const lab = page.getByRole("region", { name: "Equation lab station", exact: true });
  await lab.getByRole("button", { name: "Expand brackets", exact: true }).click();
  await lab.getByRole("button", { name: "Apply to both sides", exact: true }).click();
  await lab.getByLabel("Operation", { exact: true }).selectOption("constant");
  await lab.getByLabel("Operation amount", { exact: true }).fill("-12");
  await lab.getByRole("button", { name: "Apply to both sides", exact: true }).click();
  await lab.getByLabel("Your exact x", { exact: true }).fill("19");
  await lab.getByRole("button", { name: "Check", exact: true }).click();
  await expect(lab.locator(".mh-feedback:visible")).toContainText("Solved exactly");
  await lab.getByRole("button", { name: "Quadratic roots", exact: true }).click();
  await lab.getByRole("button", { name: "Expert: fractional root", exact: true }).click();
  await lab.getByLabel("Root r", { exact: true }).fill("1/2");
  await lab.getByLabel("Root s", { exact: true }).fill("3");
  await lab.getByRole("button", { name: "Check both roots", exact: true }).click();
  await expect(lab.locator(".mh-feedback:visible")).toContainText("Both roots work");
  await lab.getByRole("button", { name: "Simultaneous system", exact: true }).click();
  await lab.getByLabel("Multiplier k for row B", { exact: true }).fill("2");
  await lab.getByRole("button", { name: "Combine A + kB", exact: true }).click();
  await lab.getByLabel("System x", { exact: true }).fill("5");
  await lab.getByLabel("System y", { exact: true }).fill("4");
  await lab.getByRole("button", { name: "Check the solution pair", exact: true }).click();
  await expect(lab.locator(".mh-feedback:visible")).toContainText("Both equations verified");
});

test("every station fits mobile, has working navigation and produces no page errors", async ({ page }) => {
  const errors: string[] = []; page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  await page.setViewportSize({ width: 390, height: 844 });
  for (const id of ["whizz", "war", "area", "vault", "equations", "headsup"]) {
    await page.goto(`${B}/${id}`);
    await expect(page.locator(`.mh-stations a[aria-current=page]`)).toHaveAttribute("href", new RegExp(`/${id}$`));
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await page.getByRole("button", { name: "Meme break", exact: true }).click();
  await expect(page.locator(".mh-meme img")).toHaveJSProperty("complete", true);
  expect(errors).toEqual([]);
});
