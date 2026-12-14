import assert from 'node:assert/strict';
import test from 'node:test';
import {chromium,firefox,webkit} from 'playwright';
import {asciiDigits} from './digits.js';
import {resolve} from 'node:path';

test('both numeral sets, preserving punctuation and words',()=>{
  assert.equal(asciiDigits('س = ٠١٢٣٤٥٦٧٨٩، ۰۱۲۳۴۵۶۷۸۹.'),'س = 0123456789، 0123456789.');
});

for(const engine of (process.env.ALL_BROWSERS ? [chromium,firefox,webkit] : [chromium]))
test(engine.name()+' inline reading order and display overflow',async t=>{
  const browser=await engine.launch();
  t.after(()=>browser.close());
  const page=await browser.newPage({viewport:{width:390,height:844}});
  await page.route('**/*',route=>{
    const url=new URL(route.request().url());
    return url.origin==='https://demo.test'
      ? route.fulfill({path:resolve('docs'+url.pathname)}) : route.abort();
  });
  await page.goto('https://demo.test/index.html');
  await page.evaluate(()=>document.fonts.ready);
  const positions=selector=>page.locator(selector+' .katex-html > .base')
    .evaluateAll(nodes=>nodes.map(node=>node.getBoundingClientRect().left));
  const before=await positions('section:first-of-type');
  const after=await positions('.arabic-math');
  assert.ok(after.length>=3);
  assert.deepEqual(before, before.toSorted((a,b)=>b-a));
  assert.deepEqual(after, after.toSorted((a,b)=>a-b));
  if(process.env.PREVIEW && engine===chromium) await page.screenshot({path:process.env.PREVIEW,fullPage:true});
  await page.click('#digits');
  assert.match(await page.locator('.arabic-math .katex-html').textContent(),/12.*24/);
  await page.click('#long');
  assert.ok(await page.locator('.arabic-math .katex-display').evaluate(el=>{
    el.scrollLeft=100;
    return el.scrollLeft>0 && el.getBoundingClientRect().right<=innerWidth;
  }));
  await page.fill('input','{');
  assert.ok(await page.locator('output').textContent());
  await page.click('#reset');
  assert.deepEqual(await positions('.arabic-math'),after);
});
