import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { once } from 'node:events';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const listener = createServer().listen(0,'127.0.0.1');
await once(listener,'listening');
const port = listener.address().port;
await new Promise(resolve=>listener.close(resolve));
const server = spawn(process.execPath, ['serve.mjs'], { env: { ...process.env, PORT: String(port) }, stdio: ['ignore','pipe','inherit'] });
let browser;
try {
  await Promise.race([once(server.stdout,'data'), once(server,'exit').then(()=>{ throw new Error('Server failed to start'); })]);
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args:['--no-sandbox'] });
  const page = await browser.newPage({viewport:{width:390,height:844}});
  const errors=[];
  page.on('pageerror', error=>errors.push(error.message));
  await page.goto('http://127.0.0.1:'+port+'/');
  assert.match(await page.locator('h1').innerText(), /Know the price/);
  assert.equal(await page.locator('#offer-result').innerText(), '—');
  await page.getByRole('button',{name:'Load fictional example'}).click();
  assert.equal(await page.locator('#sample-note').isVisible(), true);
  assert.match(await page.locator('#closed-detail').innerText(), /3 eligible/);
  assert.match(await page.locator('#asking-detail').innerText(), /1 eligible/);
  assert.match(await page.locator('#offer-result').innerText(), /€418,200/);
  const copy = await page.locator('fieldset').first().evaluate(panel =>
    Object.fromEntries([...panel.querySelectorAll('[name]')].map(field => [field.name, field.value])));
  await page.locator('#add').click();
  const conflict = page.locator('fieldset').last();
  for (const [name, value] of Object.entries(copy)) {
    const field = conflict.locator('[name=' + name + ']');
    if (name === 'kind') await field.selectOption(value);
    else await field.fill(name === 'price' ? String(Number(value) - 10000) : value);
  }
  assert.match(await conflict.locator('.evidence').innerText(), /Conflicting price or area/);
  assert.equal(await page.locator('#offer-result').innerText(), '—');
  await conflict.getByRole('button',{name:'Remove'}).click();
  assert.match(await page.locator('#offer-result').innerText(), /€418,200/);
  await page.getByRole('button',{name:'Remove'}).first().click();
  assert.equal(await page.locator('#offer-result').innerText(), '—');
  assert.match(await page.locator('#offer-note').innerText(),/three distinct/);
  await page.locator('#add').click();
  const newest=page.locator('fieldset').last();
  await newest.locator('[name=propertyId]').fill('demo-01');
  assert.match(await newest.locator('.evidence').innerText(), /Subject property/);
  await page.getByRole('button',{name:'Clear inputs'}).click();
  assert.equal(await page.locator('#sample-note').isVisible(), false);
  assert.equal(await page.locator('#offer-result').innerText(), '—');
  assert.equal(await page.locator('#ask').inputValue(), '');
  assert.equal(await page.locator('fieldset').count(), 1);
  for (const width of [320,390,1280]) {
    await page.setViewportSize({width,height:850});
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), 'No horizontal overflow at '+width);
  }
  assert.deepEqual(errors,[]);
  console.log('Chromium smoke passed: real entrypoint, sample, offer gate, subject exclusion, reset, and 320/390/1280px layouts.');
} finally { await browser?.close(); server.kill(); }
