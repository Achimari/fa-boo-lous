import { expect, test, type Page } from "@playwright/test";

const R = "/#/lessons/school-rock-band-2/lesson";
const words = [" DISTRACTING ", "fabulous", "style", "wrote", "memorise", "lyrics"];
const choices = [0, 1, 0, 2, 1, 1];
async function fillWords(p: Page) {
  for (let i = 0; i < words.length; i++) await p.getByLabel(`Missing word ${i + 1}`, { exact: true }).fill(words[i]);
}
async function chooseAnswers(p: Page) {
  for (let i = 0; i < choices.length; i++) await p.locator('.rs-questions fieldset').nth(i).getByRole('radio').nth(choices[i]).check();
}

test("one lesson, two tasks, conversation breaks and links to part one", async ({ page: p }) => {
  const errors: string[] = [];
  p.on("pageerror", e => errors.push(e.message));
  await p.goto('/#/lessons');
  await p.getByLabel("Search lessons").fill('School Rock');
  await expect(p.locator('.lx-card')).toHaveCount(1);
  await p.getByRole('link', {name:/School Rock Band 2 Finding Their Sound/}).click();
  await expect(p).toHaveURL(/school-rock-band-2$/);
  // The overview names its place in the series and offers no conversation view (the session has its own talk breaks).
  await expect(p.getByRole('navigation', {name:'School of Rock series'})).toContainText('School of Rock 3');
  await p.getByRole('link', {name:'Start lesson'}).click();
  await expect(p.locator('.rs-task')).toHaveCount(2);
  await expect(p.getByLabel('Conversation break')).toHaveCount(3);
  await expect(p.locator('.rs-gaps input')).toHaveCount(6);
  await expect(p.locator('.rs-questions fieldset')).toHaveCount(6);
  await expect(p.getByRole('link', {name:'Conversation',exact:true})).toHaveCount(0);
  await p.goto('/#/lessons/school-rock-band-2');
  await p.getByRole('navigation', {name:'School of Rock series'}).getByRole('link',{name:/School of Rock$/}).click();
  await expect(p.getByRole('heading',{name:/School of Rock The Battle/})).toBeVisible();
  await p.getByRole('navigation', {name:'School of Rock series'}).getByRole('link',{name:/Next in this series/}).click();
  await p.getByRole('link', {name:'Start lesson'}).click();
  await expect(p.locator('.rs-session')).toBeVisible();
  expect(errors).toEqual([]);
});

test("both tasks must be correct; real celebration, sound once, replay and refresh", async ({ page: p }) => {
  await p.addInitScript(() => {
    const state = window as Window & { __horns: number };
    state.__horns = 0;
    const NativeAudio = window.AudioContext;
    window.AudioContext = class extends NativeAudio { constructor() { super(); state.__horns++; } };
  });
  await p.goto(R);
  await p.getByRole('button',{name:'Check all answers ↗',exact:true}).click();
  await expect(p.getByRole('dialog')).toHaveCount(0);
  await expect(p.locator('.rs-final-check [role=status]')).toHaveText('0 / 12 correct across both tasks.');
  await fillWords(p);
  await p.getByRole('button',{name:'Check word bank'}).click();
  await expect(p.locator('.rs-task-footer [role=status]')).toContainText('6 of 6 correct');
  await expect(p.getByRole('dialog')).toHaveCount(0);
  await chooseAnswers(p);
  await p.locator('.rs-questions fieldset').nth(0).getByRole('radio').nth(1).check();
  await p.getByRole('button',{name:'Check all answers ↗',exact:true}).click();
  await expect(p.getByRole('dialog')).toHaveCount(0);
  await expect(p.locator('.rs-final-check [role=status]')).toContainText('11 / 12');
  await p.locator('.rs-questions fieldset').nth(0).getByRole('radio').nth(0).check();
  await p.getByRole('button',{name:'Check all answers ↗',exact:true}).click();
  await expect(p.getByRole('dialog')).toBeVisible();
  await expect(p.getByRole('heading',{name:/Absolute cinema/})).toBeVisible();
  await expect(p.locator('.rs-win-video')).toHaveJSProperty('readyState',4);
  expect(await p.evaluate(() => (window as Window & { __horns: number }).__horns)).toBe(1);
  await p.screenshot({path:'test-results/rock-band-celebration.png',fullPage:false});
  await p.keyboard.press('Escape');
  await expect(p.getByRole('dialog')).toHaveCount(0);
  await expect(p.getByRole('button',{name:'Check all answers ↗',exact:true})).toBeFocused();
  await p.getByRole('button',{name:'Check all answers ↗',exact:true}).click();
  await expect(p.getByRole('dialog')).toHaveCount(0);
  expect(await p.evaluate(() => (window as Window & { __horns: number }).__horns)).toBe(1);
  await p.getByRole('button',{name:/Replay the meme drop/}).click();
  await expect(p.getByRole('dialog')).toBeVisible();
  await p.getByRole('button',{name:/Back to the lesson/}).click();
  await p.reload();
  await expect(p.getByRole('dialog')).toHaveCount(0);
  await expect(p.getByLabel('Missing word 5')).toHaveValue('memorise');
});

test("muted reduced-motion finish, isolated reset and print resources", async ({ page: p }) => {
  await p.emulateMedia({reducedMotion:'reduce'});
  await p.goto(R);
  await p.getByRole('button',{name:'Mute celebration sound'}).click();
  await fillWords(p); await chooseAnswers(p);
  await p.getByRole('button',{name:'Check all answers ↗',exact:true}).click();
  await expect(p.getByRole('dialog')).toBeVisible();
  await expect(p.locator('.rs-celebration')).toHaveClass(/rs-still/);
  await expect(p.locator('.rs-win-video')).toHaveCount(0);
  await p.getByRole('button',{name:/Back to the lesson/}).click();
  const mathBefore = await p.evaluate(() => localStorage.getItem('faboolous-v1'));
  await p.getByRole('button',{name:'Start again',exact:true}).click();
  await p.getByRole('button',{name:'Cancel',exact:true}).click();
  await expect(p.getByLabel('Missing word 1')).toHaveValue(words[0]);
  await p.getByRole('button',{name:'Start again',exact:true}).click();
  await p.getByRole('button',{name:'Yes, start again',exact:true}).click();
  await expect(p.getByLabel('Missing word 1')).toHaveValue('');
  await expect(p.locator('input[type=radio]:checked')).toHaveCount(0);
  expect(await p.evaluate(() => localStorage.getItem('faboolous-v1'))).toBe(mathBefore);
  await p.emulateMedia({media:'print'});
  await p.goto('/#/lessons/school-rock-band-2/worksheet');
  await expect(p.locator('.lx-gap-list li')).toHaveCount(6);
  await expect(p.locator('.lx-gap-list .lx-why')).toHaveCount(0);
  await expect(p.getByRole('button',{name:'Print',exact:true})).toBeHidden();
  await p.goto('/#/lessons/school-rock-band-2/key');
  await expect(p.getByText('Task 1. Word bank · 6 points')).toBeVisible();
  await expect(p.getByText('Task 2. Pick an answer · 6 points')).toBeVisible();
});

test("video configuration is optional, validates links and persists", async ({ page: p }) => {
  await p.route('https://www.youtube-nocookie.com/**',r=>r.fulfill({body:'Test video frame'}));
  await p.goto(R);
  await p.getByText('Watch the scene',{exact:true}).click();
  await expect(p.getByText(/Correct scene video missing/)).toBeVisible();
  await p.getByLabel('Teacher: correct scene video').fill('https://example.com/not-youtube');
  await p.getByRole('button',{name:'Save clip'}).click();
  await expect(p.getByRole('alert')).toContainText('valid HTTPS YouTube link');
  await p.getByLabel('Teacher: correct scene video').fill('https://youtu.be/EBKT8MegMus');
  await p.getByRole('button',{name:'Save clip'}).click();
  await p.reload();
  await p.getByText('Watch the scene',{exact:true}).click();
  await expect(p.locator('iframe')).toHaveAttribute('src',/EBKT8MegMus/);
  await p.getByRole('button',{name:'Remove clip'}).click();
  await expect(p.locator('iframe')).toHaveCount(0);
});

test("modern layout works on laptop and mobile; no missing media or horizontal scroll", async ({ page: p }) => {
  await p.setViewportSize({width:1366,height:768});
  await p.goto(R);
  await expect(p.locator('.rs-meme img')).toHaveJSProperty('complete',true);
  expect(await p.locator('.rs-meme img').evaluate((i:HTMLImageElement)=>i.naturalWidth)).toBeGreaterThan(0);
  await p.screenshot({path:'test-results/rock-band-desktop.png',fullPage:true});
  for(const width of [390,320]){
    await p.setViewportSize({width,height:844});
    expect(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    await expect(p.getByRole('button',{name:'Check all answers ↗',exact:true})).toBeVisible();
  }
  await p.setViewportSize({width:390,height:844});
  await p.screenshot({path:'test-results/rock-band-mobile.png',fullPage:true});
});
