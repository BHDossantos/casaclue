import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { spawn } from 'node:child_process';

test('real entry point serves only app assets with proper headers and no write endpoint', { timeout: 10000 }, async () => {
  const server = spawn(process.execPath, ['serve.mjs'], { env: {...process.env, PORT:'0'}, stdio:['ignore','pipe','inherit'] });
  try {
    const [line] = await Promise.race([
      once(server.stdout, 'data'), once(server,'exit').then(()=>{ throw new Error('Server failed to start'); })
    ]);
    const base = String(line).match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
    assert.ok(base, 'Recognize actual local app URL');
    const page = await fetch(base);
    assert.equal(page.status,200);
    assert.match(page.headers.get('content-security-policy'), /form-action 'none'/);
    assert.match(await page.text(), /Load fictional example/);
    const [app, model, css, hidden, post] = await Promise.all([fetch(base+'/app.mjs'), fetch(base+'/model.mjs'), fetch(base+'/style.css'),fetch(base+'/.git/config'), fetch(base,{method:'POST'})]);
    assert.match(app.headers.get('content-type'), /javascript/);
    assert.match(await app.text(), /from '\.\/model\.mjs'/);
    assert.match(await model.text(), /export function analyze/);
    assert.match(css.headers.get('content-type'), /text\/css/);
    assert.equal(hidden.status,404);
    assert.equal(post.status,405);
  } finally { server.kill(); }
});
