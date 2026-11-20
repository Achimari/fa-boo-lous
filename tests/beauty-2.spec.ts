import { test, expect } from '@playwright/test';
const B='/#/lessons/beauty-beyond-appearances';
test('Part 2 links to Part 1, full opening is in notes, excerpts stop before problematic narration',async({page:p})=>{
 await p.route('https://www.youtube-nocookie.com/**',r=>r.fulfill({body:'Video test frame'}));
 await p.goto(B);
 await p.getByRole('link',{name:/Part 1: Beauty Around the World/}).click();
 await expect(p.getByRole('link',{name:/Continue with Beauty, Part 2/})).toBeVisible();
 await p.goto(`${B}/presentation/opening-1`);
 await expect(p.locator('.lx-notes')).toHaveCount(0);
 await p.getByRole('button',{name:'Notes',exact:true}).click();
 await expect(p.locator('.lx-notes')).toContainText('There are ideas to test');
 await p.goto(`${B}/presentation/video-5`);
 await expect(p.locator('iframe')).toHaveAttribute('src',/start=524.*end=557/);
 await p.goto(`${B}/presentation/source-check`);
 await expect(p.locator('.lx-slide')).toContainText('Mursi Online challenges');
});
test('every slide loads, dilemmas and speech are readable, discussion work persists and prints',async({page:p})=>{
 const errors:string[]=[];p.on('pageerror',e=>errors.push(e.message));
 await p.route('https://www.youtube-nocookie.com/**',r=>r.fulfill({body:'Video test frame'}));
 await p.setViewportSize({width:1366,height:768});
 await p.goto(`${B}/presentation/intro`);
 const n=Number((await p.locator('.lx-nav span').textContent())!.split('/')[1]);
 for(let i=0;i<n;i++){
  for(const img of await p.locator('.lx-slide img').all()){
   await expect(img).toHaveJSProperty('complete',true);
   expect(await img.evaluate((e:HTMLImageElement)=>e.naturalWidth)).toBeGreaterThan(0);
  }
  if(i<n-1)await p.getByRole('button',{name:'Next slide'}).click();
 }
 await p.goto(`${B}/presentation/memory`);
 await expect(p.locator('.lx-slide')).toContainText('chipped cup');
 await p.screenshot({path:'test-results/beauty-two-discussion.png'});
 await p.goto(`${B}/activity`);
 await p.getByLabel('My big question:',{exact:true}).fill('Can beauty belong to a memory?');
 await p.reload();
 await expect(p.getByLabel('My big question:',{exact:true})).toHaveValue('Can beauty belong to a memory?');
 await p.setViewportSize({width:390,height:844});
 expect(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await p.emulateMedia({media:'print'});
 await expect(p.locator('.lx-form-page')).toHaveCount(2);
 await expect(p.getByRole('button',{name:'Print blank copy'})).toBeHidden();
 await p.goto(`${B}/handout`);
 await expect(p.locator('.lx-why')).toHaveCount(0);
 await expect(p.locator('.lx-meme')).toHaveCount(0);
 expect(errors).toEqual([]);
});
