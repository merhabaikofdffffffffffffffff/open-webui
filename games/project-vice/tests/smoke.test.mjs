import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const root = new URL('../', import.meta.url);

test('index loads the game module and stylesheet', async () => {
 const html = await readFile(new URL('index.html', root), 'utf8');
 assert.match(html, /src="\.\/src\/main\.js"/);
 assert.match(html, /href="\.\/src\/style\.css"/);
 assert.match(html, /id="cash"/);
});

test('game source includes core controls and runtime loop', async () => {
 const js = await readFile(new URL('src/main.js', root), 'utf8');
 for (const token of ['PointerLockControls','WebGLRenderer','KeyW','KeyE','Space','requestAnimationFrame','CapsuleGeometry']) {
  assert.ok(js.includes(token), 'missing '+token);
 }
});

test('world simulation includes traffic and collision handling', async () => {
 const js = await readFile(new URL('src/main.js', root), 'utf8');
 for (const token of ['buildingColliders','makeTrafficCar','Traffic collision','vehicle damaged']) {
  assert.ok(js.includes(token), 'missing '+token);
 }
});

test('first mission has a checkpoint and cash reward', async () => {
 const js = await readFile(new URL('src/main.js', root), 'utf8');
 assert.match(js, /missionStage===1/);
 assert.match(js, /money\+=2500/);
 assert.match(js, /checkpoint\.visible=false/);
 assert.match(js, /Drive to the marina checkpoint/);
});

test('deterministic browser hook is gated behind test query parameter', async () => {
 const js = await readFile(new URL('src/main.js', root), 'utf8');
 assert.match(js, /new URLSearchParams\(location\.search\)\.has\('test'\)/);
 assert.match(js, /window\.__VICE_TEST__/);
});
