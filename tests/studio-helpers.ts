import type { Page } from "@playwright/test";
/** Navigate using the same block overview that the teacher sees. Index is zero based. */
export async function openBlock(p: Page, index: number) {
  await p.getByRole("button", { name: /^Blocks ·/ }).click();
  await p
    .getByRole("navigation", { name: "Activity blocks", exact: true })
    .getByRole("button")
    .nth(index)
    .click();
}
export async function showExtras(p: Page) {
  const panel = p.locator(".st-optional");
  if ((await panel.getAttribute("open")) === null)
    await panel.locator("summary").first().click();
}
export async function showMap(p: Page) {
  const button = p.getByRole("button", { name: "Show world map", exact: true });
  if (await button.count()) await button.click();
}
