import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
test('index loads game module and stylesheet', async () => {
 const html = await readFile(new URL('index.html', root), 'utf8');
 assert.match(html, /src="\.\/src\/main\.js"/);
 assert.match(html, /href="\.\/src\/style\.css"/);
});
test('game source exposes core controls and gameplay systems', async () => {
 const js = await readFile(new URL('src/main.js', root), 'utf8');
 for (const token of ['PointerLockControls','WebGLRenderer','KeyW','KeyE','Space','requestAnimationFrame']) assert.ok(js.includes(token), 'missing '+token);
});
