import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on('pageerror', error => errors.push(error.message));
page.on('console', message => { if (message.type() === 'error') errors.push(`console: ${message.text()}`); });
try {
  await page.goto(process.env.GAME_URL || 'http://127.0.0.1:4173/?test=1', { waitUntil: 'networkidle' });
  await page.waitForSelector('#loading', { state: 'detached', timeout: 10000 });
  await page.waitForSelector('#main-menu:not(.hidden)');
  await page.waitForSelector('#game');
  await page.locator('#settings-open').click();
  assert.equal(await page.locator('#settings').evaluate(e => !e.classList.contains('hidden')), true);
  await page.locator('#quality').selectOption('medium');
  await page.locator('#settings-save').click();
  await page.locator('#new-game').click();
  await page.waitForSelector('#hud:not(.hidden)');
  await page.keyboard.press('Escape');
  await page.waitForSelector('#pause:not(.hidden)');
  await page.locator('#resume').click({ timeout: 10000 });
  await page.waitForSelector('#pause.hidden');
  await page.waitForTimeout(600);
  assert.equal(await page.locator('#hud').evaluate(e => !e.classList.contains('hidden')), true);
  await page.evaluate(() => { window.__VICE_TEST__.setCarPosition(0, 920); window.__VICE_TEST__.enterVehicle(); });
  await page.waitForFunction(() => window.__VICE_TEST__.missionStage === 2);
  assert.equal(await page.locator('#cash').textContent(), '$2,500');
  assert.deepEqual(errors, [], 'browser runtime errors');
  console.log('Browser smoke passed: menu, settings, start, HUD, pause, resume; no page errors.');
} catch (error) {
  console.error('Browser smoke failed:', error.message);
  console.error('Captured browser errors:', errors);
  throw error;
} finally { await browser.close(); }
