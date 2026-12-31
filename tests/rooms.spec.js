// @ts-check
/*
 * Board rooms (room.js) with two people in two tabs: Nino creates a room, Luka joins with the link, and each
 * sees the other's problem, drawing, graphs and geometry. Runs in room.js's local test mode (?roomtest=<name>,
 * localhost only): the login is faked, the "database" is localStorage and live messages go over a
 * BroadcastChannel, so no Supabase project or Google account is needed.
 *
 *     npx playwright test tests/rooms.spec.js --project=chromium --reporter=list
 */
import { test, expect } from '@playwright/test';
import http from 'http';
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(__dirname, '..');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
// a problem from a quiz that has a next one
const problem = (() => {
  const rows = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/problems.json'), 'utf8'));
  const p = rows.find(r => r.n === 1 && rows.some(q => q.g === r.g && q.y === r.y && q.q === r.q && q.n === 2));
  return `${p.g}-${p.y}-${p.q}-${p.n}`;
})();

let server, base;
test.beforeAll(async () => {
  server = http.createServer((req, res) => {
    const file = path.join(ROOT, decodeURIComponent((req.url || '/').split('?')[0]));
    if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
    fs.readFile(file, (err, data) => {
      if (err) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
      res.end(data);
    });
  });
  await new Promise(r => server.listen(0, '127.0.0.1', () => r(null)));
  // @ts-ignore
  base = `http://127.0.0.1:${server.address().port}`;
});
test.afterAll(() => server && server.close());

function watchErrors(page) {
  const errors = [];
  page.on('console', m => {
    if (m.type() !== 'error') return;
    // status=2152398850: Firefox cancelled a font download because the test left the page (NS_BINDING_ABORTED)
    if (/_vercel|downloadable font: download failed.*status=2152398850|supabase|Failed to load resource/i.test(m.text())) return;
    errors.push(m.text());
  });
  page.on('pageerror', e => errors.push(String(e)));
  return errors;
}

const inked = page => page.evaluate(() => {
  const c = /** @type {HTMLCanvasElement} */ (document.getElementById('drawCanvas'));
  return c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some((v, i) => i % 4 === 3 && v > 0);
});
async function stroke(page, dx) {
  const box = await page.locator('#drawCanvas').boundingBox();
  const x = box.x + box.width * 0.62 + dx, y = box.y + box.height * 0.55;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 80, y + 40, { steps: 8 });
  await page.mouse.up();
}
const db = page => page.evaluate(() => JSON.parse(localStorage.getItem('roomtest:db') || '{}'));

test('two people in a room share the problem, drawing, graphs and geometry', async ({ browser }) => {
  test.setTimeout(90000);
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 800 } });   // one browser: the tabs can talk
  const nino = await ctx.newPage(), luka = await ctx.newPage();
  const errN = watchErrors(nino), errL = watchErrors(luka);

  // Nino creates a room from her problem
  await nino.goto(`${base}/board.html?roomtest=nino&p=${problem}`);
  await nino.waitForSelector('body[data-board-ready]');
  await nino.locator('#rmOpen').click();
  await nino.locator('#rmCreate').click();
  await expect(nino.locator('#rmPill')).toBeVisible();
  await expect(nino.locator('#rmPop')).toBeVisible();              // the invite card opens at once
  const code = (await nino.locator('#rmPillCode').textContent()) || '';
  expect(code).toMatch(/^[A-Z0-9]{6}$/);
  await expect(nino.locator('#rmPopLink')).toHaveValue(new RegExp(`room=${code}$`));
  await expect(nino).toHaveURL(new RegExp(`room=${code}`));
  await nino.keyboard.press('Escape');

  // Luka opens the link: same problem, and both see two people online
  await luka.goto(`${base}/board.html?roomtest=luka&room=${code}`);
  await luka.waitForSelector('body[data-board-ready]');
  await expect(luka.locator('#rmPill')).toBeVisible();
  await expect(luka.locator('#bdProblemTitle')).toHaveText(await nino.locator('#bdProblemTitle').textContent() || '');
  await expect(nino.locator('#rmPillAv .rm-av.is-on')).toHaveCount(2);
  await expect(luka.locator('#rmPillAv .rm-av.is-on')).toHaveCount(2);
  await expect(nino.locator('#rmToast')).toContainText('luka');

  // drawing: Nino's stroke appears for Luka and is saved; Luka's undo doesn't take it back, Nino's does
  for (const p of [nino, luka]) { await p.locator('#bdFold').click(); }
  expect(await inked(luka)).toBe(false);
  await stroke(nino, 0);
  await expect.poll(() => inked(luka)).toBe(true);
  await expect.poll(async () => ((await db(nino))[code].sheets[problem] || []).length).toBe(1);
  await luka.locator('#drawUndo').click();
  await nino.waitForTimeout(200);
  expect(await inked(luka)).toBe(true);
  await stroke(luka, -200);
  await expect.poll(async () => ((await db(nino))[code].sheets[problem] || []).length).toBe(2);
  await nino.locator('#drawUndo').click();
  await expect.poll(async () => ((await db(nino))[code].sheets[problem] || []).length).toBe(1);
  // Luka's pointer shows on Nino's screen while he draws
  const lbox = await luka.locator('#drawCanvas').boundingBox();
  await luka.mouse.move(lbox.x + 500, lbox.y + 300);
  await luka.mouse.move(lbox.x + 520, lbox.y + 310);
  await expect(nino.locator('.rm-cursor:not([hidden]) b')).toHaveText('luka');

  // problem: Luka goes to the next one, Nino follows; the drawing is per problem
  await luka.locator('#bdFold').click();
  await luka.locator('#bdNext').click();
  await expect(nino.locator('#bdProblemTitle')).toContainText('№2');
  await expect.poll(() => inked(nino)).toBe(false);
  await luka.locator('#bdPrev').click();
  await expect(nino.locator('#bdProblemTitle')).toContainText('№1');
  await expect.poll(() => inked(nino)).toBe(true);

  // graphs: Nino adds a line, Luka sees it; Luka moves a slider, Nino's moves too
  await nino.locator('#tabGraph').click();
  await luka.locator('#tabGraph').click();
  await expect(nino.locator('#jxgbox svg')).toBeVisible({ timeout: 20000 });
  await expect(luka.locator('#jxgbox svg')).toBeVisible({ timeout: 20000 });
  await nino.locator('.bd-ex.is-blank .bd-ex-in').fill('y = 2x - 5');
  await expect(luka.locator('.bd-ex-in').filter({ hasText: '' }).nth(0)).toBeVisible();
  await expect.poll(() => luka.locator('.bd-ex-in').evaluateAll(els => els.map(e => /** @type {HTMLInputElement} */ (e).value))).toContain('y = 2x - 5');
  const slider = p => p.locator('.bd-ex.is-slider').first();
  await slider(luka).locator('input[type=range]').fill('3');
  await expect(slider(nino).locator('.bd-ex-in')).toHaveValue(/= 3$/);
  await expect.poll(async () => JSON.stringify((await db(nino))[code].graph)).toContain('y = 2x - 5');

  // geometry: Nino places two points and Luka sees them; Luka's segment through them shows for Nino
  await nino.locator('#tabGeo').click();
  await luka.locator('#tabGeo').click();
  await expect(nino.locator('#geoBox svg')).toBeVisible({ timeout: 20000 });
  await expect(luka.locator('#geoBox svg')).toBeVisible({ timeout: 20000 });
  await expect(nino.locator('#geoTask')).toBeHidden();               // tasks are for practising alone
  const geo = p => p.evaluate(() => {
    const b = Object.values(window.JXG.boards).find(x => x.container === 'geoBox');
    return b.objectsList.filter(o => o.visProp.visible !== false && ['point', 'segment', 'glider'].includes(o.elType)).map(o => o.elType).sort().join(',');
  });
  const at = async (p, ux, uy) => {
    const xy = await p.evaluate(([x, y]) => {
      const b = Object.values(window.JXG.boards).find(q => q.container === 'geoBox');
      const c = new window.JXG.Coords(window.JXG.COORDS_BY_USER, [x, y], b);
      const r = b.containerObj.getBoundingClientRect();
      return [r.left + c.scrCoords[1], r.top + c.scrCoords[2]];
    }, [ux, uy]);
    await p.mouse.click(xy[0], xy[1]);
  };
  await nino.locator('#geoTools [data-group="point"]').click();
  await nino.locator('#geoDrop [data-tool="point"]').click();
  await at(nino, 2, 1);
  await at(nino, 5, 2);
  await expect.poll(() => geo(luka)).toBe('point,point');
  await luka.locator('#geoTools [data-group="line"]').click();
  await luka.locator('#geoDrop [data-tool="segment"]').click();
  await at(luka, 2, 1);
  await at(luka, 5, 2);
  await expect.poll(() => geo(nino)).toBe('point,point,segment');
  // Nino's undo takes back only her last point, and with it Luka's segment that hung on it
  await nino.locator('#geoUndo').click();
  await expect.poll(() => geo(luka)).toBe('point');

  // coming back later: the room remembers everything
  await luka.reload();
  await luka.waitForSelector('body[data-board-ready]');
  await expect(luka.locator('#rmPill')).toBeVisible();
  await expect(luka.locator('#bdProblemTitle')).toContainText('№1');
  await luka.locator('#tabGeo').click();
  await expect.poll(() => geo(luka), { timeout: 20000 }).toBe('point');
  await luka.locator('#tabGraph').click();
  await expect.poll(() => luka.locator('.bd-ex-in').evaluateAll(els => els.map(e => /** @type {HTMLInputElement} */ (e).value)), { timeout: 20000 }).toContain('y = 2x - 5');

  // "ჩემს დაფაზე" goes back to Luka's own board; the room stays in his list
  await luka.locator('#rmPill').click();
  await luka.locator('#rmHome').click();
  await luka.waitForSelector('body[data-board-ready]');
  await expect(luka.locator('#rmPill')).toBeHidden();
  await luka.locator('#rmOpen').click();
  await expect(luka.locator(`#rmMine [data-code="${code}"]`)).toBeVisible();

  expect(errN).toEqual([]);
  expect(errL).toEqual([]);
  await ctx.close();
});

test('joining without a login asks to log in; a wrong code says so', async ({ page }) => {
  // the board's own login wall (gate.js) would cover the room dialog; this test is about the dialog
  await page.addInitScript(() => localStorage.setItem('login-gate', 'off'));
  await page.goto(`${base}/board.html?room=ABCDEF`);
  await page.waitForSelector('body[data-board-ready]');
  await expect(page.locator('#rmDlg')).toBeVisible();
  await expect(page.locator('#rmLoginBtn')).toBeVisible();
  await expect(page.locator('#rmMsg')).toContainText('ABCDEF');
  // test mode: logged in, but there is no such room
  await page.goto(`${base}/board.html?roomtest=ana&room=ZZZZZZ`);
  await page.waitForSelector('body[data-board-ready]');
  await expect(page.locator('#rmMsg')).toContainText('ვერ მოიძებნა');
  await expect(page.locator('#rmMsg')).toBeVisible();
  await expect(page.locator('#rmCreate')).toBeVisible();             // and the rest of the window, to start a room instead
  await expect(page.locator('#rmPill')).toBeHidden();
});
