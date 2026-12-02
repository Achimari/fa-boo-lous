import { expect, test } from "@playwright/test";

const episodes = [
  { id: "peppa-whistling", title: "Whistling", answers: [0, 1, 2, 0, 1, 2, 1, 0, 1], pairs: ["D", "C", "F", "B", "E", "A"], video: "unYgayV27N4" },
  { id: "peppa-potato-city", title: "Potato City", answers: [1, 0, 2, 1, 0, 2, 1, 0, 1], pairs: ["C", "A", "E", "B", "F", "D"], video: "glWtqpaRFkQ" },
  { id: "peppa-mister-skinnylegs", title: "Mister Skinnylegs", answers: [1, 0, 2, 1, 0, 2, 1, 0, 1], pairs: ["F", "A", "E", "B", "D", "C"], video: "2aKqBrtlWLY" },
  { id: "peppa-pancakes", title: "Pancakes", answers: [1, 0, 2, 1, 0, 2, 0, 1, 0], pairs: ["E", "F", "A", "D", "C", "B"], video: "Q6dd3EyuJsM" },
  { id: "peppa-muddy-puddles", title: "Muddy Puddles", answers: [0, 2, 1, 0, 1, 2, 0, 1, 0], pairs: ["D", "A", "F", "B", "E", "C"], video: "WdvGYRaRHUs" },
  { id: "peppa-daddy-loses-his-glasses", title: "Daddy Loses His Glasses", answers: [0, 2, 0, 1, 0, 1, 0, 1, 1], pairs: ["B", "C", "F", "A", "D", "E"], video: "Izul_xs5dWo" },
];
const warmUp: Record<string, string> = { "peppa-whistling": "Can you whistle?", "peppa-potato-city": "Do you like theme parks?", "peppa-mister-skinnylegs": "Do you like spiders?", "peppa-pancakes": "Do you like pancakes?", "peppa-muddy-puddles": "What’s the weather like today?", "peppa-daddy-loses-his-glasses": "Who wears glasses in your family?" };

for (const episode of episodes) {
  test(`${episode.title}: student quiz, answers, presentation, conversation and print`, async ({ page: p }) => {
    const errors: string[] = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.route("https://www.youtube-nocookie.com/**", (route) => route.fulfill({ body: "Video embed placeholder for offline UI test" }));
    const root = `/#/lessons/${episode.id}`;
    await p.goto("/#/lessons");
    await p.getByRole("link", { name: new RegExp(`Peppa Pig: ${episode.title}`) }).first().click();
    await expect(p).toHaveURL(new RegExp(`${episode.id}$`));
    await expect(p.getByRole("heading", { name: new RegExp(`^Peppa Pig: ${episode.title}`) })).toBeVisible();
    await p.getByRole("link", { name: "Worksheet", exact: true }).click();
    await expect(p.locator("iframe.eq-video")).toHaveAttribute("src", new RegExp(episode.video));
    await expect(p.locator("fieldset")).toHaveCount(9);
    for (let i = 0; i < episode.answers.length; i++) await p.locator("fieldset").nth(i).getByRole("radio").nth(episode.answers[i]).check();
    for (let i = 0; i < episode.pairs.length; i++) await p.locator(".eq-match select").nth(i).selectOption(episode.pairs[i]);
    await expect(p.locator(".eq-question .eq-why")).toHaveCount(0);
    await p.getByRole("button", { name: "Check my answers" }).click();
    await expect(p.getByRole("status")).toContainText("Everything is correct");
    await p.getByRole("button", { name: "Show answers" }).click();
    await expect(p.locator(".eq-question .eq-why")).toHaveCount(9);
    await p.getByRole("button", { name: "Start again" }).click();
    await expect(p.locator('input[type="radio"]:checked')).toHaveCount(0);
    await expect(p.locator(".eq-question .eq-why")).toHaveCount(0);
    await p.goto(`${root}/presentation/s1`);
    await expect(p.locator("iframe.lx-video")).toHaveAttribute("src", new RegExp(episode.video));
    await expect(p.locator(".lx-fallback")).not.toContainText("pause at 0:00");
    await p.goto(`${root}/conversation`);
    await expect(p.locator(".lx-big")).toContainText(warmUp[episode.id]);
    await p.goto(`${root}/presentation/intro`);
    await expect(p.locator(".lx-meme img")).toHaveJSProperty("complete", true);
    expect(await p.locator(".lx-meme img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    await p.screenshot({ path: `test-results/${episode.id}.png`, fullPage: true });
    await p.emulateMedia({ media: "print" });
    await p.goto(`${root}/activity`);
    await expect(p.locator(".lx-form-page")).toHaveCount(2);
    await expect(p.getByText("3. Match the words and meanings")).toBeVisible();
    await expect(p.locator(".lx-noprint").first()).toBeHidden();
    await p.goto(`${root}/key`);
    await expect(p.locator(".lx-key").first().locator("li")).toHaveCount(10);
    expect(errors).toEqual([]);
  });
}

test("episode team scores and lesson links stay separate", async ({ page: p }) => {
  await p.goto("/#/lessons/peppa-whistling/quiz/s2q0");
  await p.locator(".lx-award").getByRole("button", { name: "Team A" }).click();
  await expect(p.locator(".lx-total").first()).toHaveText("1");
  await p.goto("/#/lessons/peppa-potato-city/quiz/s2q0");
  await expect(p.locator(".lx-total").first()).toHaveText("0");
  await p.goto("/#/lessons/peppa-whistling");
  await p.getByRole("link", { name: "Next episode: Potato City" }).click();
  await expect(p).toHaveURL(/peppa-potato-city$/);
  await p.goto("/#/lessons/peppa-pancakes");
  await p.getByRole("link", { name: "Next episode: Muddy Puddles" }).click();
  await p.getByRole("link", { name: "Next episode: Daddy Loses His Glasses" }).click();
  await expect(p).toHaveURL(/peppa-daddy-loses-his-glasses$/);
});
