// @ts-check
/*
 * Training section in a real browser: the hub (train.html) and the formula sheet (formulas.html) load with no console
 * errors, no KaTeX errors and no sideways scrolling, on a phone (390 px) and a desktop (1280 px); the nav shows five
 * sections; the grade filter and the search narrow the formula list.
 *
 *     npx playwright test tests/train.spec.js --project=chromium --reporter=list
 *
 * It serves the repo itself on 127.0.0.1 (drafts are shown on localhost).
 */
import { test, expect } from '@playwright/test';
import http from 'http';
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(__dirname, '..');
const theory = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/theory.json'), 'utf8'));
const formulas = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/formulas.json'), 'utf8'));
// a math problem with answer options, so the board can show its answer
const withOptions = (() => {
  const p = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/problems.json'), 'utf8')).find(r => r.o && r.o.length);
  return `${p.g}-${p.y}-${p.q}-${p.n}`;
})();
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.md': 'text/markdown; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml' };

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
// the training pages need a login (gate.js); the tests switch that wall off (localhost only)
test.beforeEach(async ({ page }) => { await page.addInitScript(() => localStorage.setItem('login-gate', 'off')); });

/** Console errors, ignoring things that only fail because this is not the real site (analytics, login). */
function watchErrors(page) {
  const errors = [];
  page.on('console', m => {
    if (m.type() !== 'error' && !(m.type() === 'warning' && m.text().startsWith('KaTeX'))) return;
    if (/_vercel|supabase|Failed to load resource/i.test(m.text())) return;
    errors.push(m.text());
  });
  page.on('pageerror', e => errors.push(String(e)));
  return errors;
}

// ---- geometry builder helpers: clicks go where the shapes really are on the screen
const BOARD = `JXG.boards[Object.keys(JXG.boards).find(k => JXG.boards[k].container === 'geoBox')]`;
async function geoOpen(page, task) {
  await page.goto(`${base}/board.html?tool=geometry`);
  await expect(page.locator('#geoBox svg').first()).toBeVisible({ timeout: 20000 });
  if (task) await page.locator('#geoTask').selectOption(task);
}
/** Picks a tool: clicks its group in the toolbar, then the tool in the group's menu when the group has variants. */
async function geoTool(page, id) {
  await page.locator(`#geoTools [data-tools~="${id}"]`).click();
  if (await page.locator('#geoDrop').isVisible()) await page.locator(`#geoDrop [data-tool="${id}"]`).click();
  await expect(page.locator('#geoDrop')).toBeHidden();
}
/** True when nothing floats over the board at screen point (x, y) (notes, toolbar, hint, zoom buttons). */
const ON_BOARD = `(x, y) => { const el = document.elementFromPoint(x, y); return !!el && document.getElementById('geoBox').contains(el) && !el.closest('.JXG_navigation'); }`;
/** Waits until the board has resized to its container (the page layout shifts when hint text changes). */
async function geoSettle(page) {
  await page.locator('#geoBox').evaluate(el => el.scrollIntoView({ block: 'center' }));
  await page.waitForFunction(src => {
    const b = new Function('return ' + src)();
    return Math.abs(b.canvasWidth - b.containerObj.clientWidth) <= 1 && Math.abs(b.canvasHeight - b.containerObj.clientHeight) <= 1;
  }, BOARD);
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
}
/** Clicks the board at user coordinates (x, y). */
async function geoClick(page, [x, y]) {
  await geoSettle(page);
  const pos = await page.evaluate(([x, y, src]) => {
    const b = new Function('return ' + src)();
    const s = new JXG.Coords(JXG.COORDS_BY_USER, [x, y], b).scrCoords, r = b.containerObj.getBoundingClientRect();
    return [r.left + s[1], r.top + s[2]];
  }, [x, y, BOARD]);
  expect(await page.evaluate(([p, on]) => new Function('return ' + on)()(p[0], p[1]), [pos, ON_BOARD]), `(${x}; ${y}) is not covered`).toBe(true);
  await page.mouse.click(pos[0], pos[1]);
}
/** Clicks a spot on the nth circle / line (in creation order) that is not close to any other shape. */
async function geoClickOn(page, kind, nth) {
  await geoSettle(page);
  const pos = await page.evaluate(([kind, nth, src, on]) => {
    const b = new Function('return ' + src)();
    const onBoard = new Function('return ' + on)();
    const isCircle = o => o.elementClass === JXG.OBJECT_CLASS_CIRCLE, isLine = o => o.elementClass === JXG.OBJECT_CLASS_LINE;
    const shapes = b.objectsList.filter(o => isCircle(o) || isLine(o));
    const target = shapes.filter(kind === 'circle' ? isCircle : isLine)[nth];
    const points = b.objectsList.filter(o => o.elementClass === JXG.OBJECT_CLASS_POINT && isFinite(o.X()));
    const r = b.containerObj.getBoundingClientRect(), u = b.unitX;
    const px = (c, d) => d * u;                                   // distance in user units -> pixels
    const lineDist = (o, c) => {
      const p = o.point1, q = o.point2, dx = q.X() - p.X(), dy = q.Y() - p.Y();
      return Math.abs(dy * (c[0] - p.X()) - dx * (c[1] - p.Y())) / Math.hypot(dx, dy);
    };
    const cands = [];
    if (isCircle(target)) {
      const cx = target.center.X(), cy = target.center.Y(), R = target.Radius();
      for (let k = 0; k < 360; k++) cands.push([cx + R * Math.cos(k * Math.PI / 180), cy + R * Math.sin(k * Math.PI / 180)]);
    } else {
      const p = target.point1, q = target.point2;
      for (let t = -4; t <= 5; t += 0.01) cands.push([p.X() + t * (q.X() - p.X()), p.Y() + t * (q.Y() - p.Y())]);
    }
    for (const c of cands) {
      const s = new JXG.Coords(JXG.COORDS_BY_USER, c, b).scrCoords;
      const x = r.left + s[1], y = r.top + s[2];
      if (s[1] < 25 || s[2] < 25 || s[1] > r.width - 25 || s[2] > r.height - 25) continue;
      if (!onBoard(x, y) || !onBoard(x - 12, y) || !onBoard(x + 12, y) || !onBoard(x, y - 12) || !onBoard(x, y + 12)) continue;
      // a line target must really be hit inside its own extent (segments end at their points)
      if (isLine(target) && target.visProp.straightfirst === false) {
        const p = target.point1, q = target.point2, dx = q.X() - p.X(), dy = q.Y() - p.Y();
        const t = ((c[0] - p.X()) * dx + (c[1] - p.Y()) * dy) / (dx * dx + dy * dy);
        if (t < 0.03 || t > 0.97) continue;
      }
      const crowded =
        points.some(p => px(0, Math.hypot(p.X() - c[0], p.Y() - c[1])) < 16) ||
        shapes.some(o => o !== target && (isCircle(o) ? px(0, Math.abs(Math.hypot(o.center.X() - c[0], o.center.Y() - c[1]) - o.Radius())) < 12 : px(0, lineDist(o, c)) < 12));
      if (!crowded) return [x, y];
    }
    return null;
  }, [kind, nth, BOARD, ON_BOARD]);
  expect(pos, `a free spot on ${kind} ${nth}`).not.toBeNull();
  await page.mouse.click(pos[0], pos[1]);
}
/** The two points where two circles (x, y, r) meet. */
function circles([x1, y1, r1], [x2, y2, r2]) {
  const d = Math.hypot(x2 - x1, y2 - y1), a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(r1 * r1 - a * a);
  const mx = x1 + a * (x2 - x1) / d, my = y1 + a * (y2 - y1) / d;
  return [[mx + h * (y2 - y1) / d, my - h * (x2 - x1) / d], [mx - h * (y2 - y1) / d, my + h * (x2 - x1) / d]];
}
const dist2 = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const visible = p => Math.abs(p[0]) < 7.5 && Math.abs(p[1]) < 5.2;

for (const [device, width, height] of [['mobile', 390, 844], ['desktop', 1280, 900]]) {
  test.describe(device, () => {
    test.use({ viewport: { width, height } });

    test('top-bar links: a named place goes there, "უკან დაბრუნება" goes back', async ({ page }) => {
      // hub -> board -> (back) hub: "მთავარი" must open the home page, not go back to the board
      await page.goto(`${base}/train.html`);
      await page.goto(`${base}/board.html`);
      await page.goBack();
      await expect(page).toHaveURL(/train\.html$/);
      await page.locator('.main-nav a.logo').click();
      await expect(page).toHaveURL(/index\.html$/);
      // drills -> formulas: "ვარჯიში" opens the hub, not the drills page
      await page.goto(`${base}/drills.html`);
      await page.goto(`${base}/formulas.html`);
      await page.locator('.main-nav a.logo').click();
      await expect(page).toHaveURL(/train\.html$/);
      // a "უკან დაბრუნება" link still works like the browser's Back button
      await page.goto(`${base}/train.html`);
      await page.goto(`${base}/problems.html`, { referer: `${base}/train.html` });   // as if a link on the hub was clicked
      await page.locator('.main-nav a.logo').click();
      await expect(page).toHaveURL(/train\.html$/);
    });

    test('login wall: a guest sees the sign-in card everywhere but the quizzes', async ({ browser }) => {
      // a fresh page without the "login-gate = off" switch
      const page = await browser.newPage({ viewport: { width, height } });
      for (const url of ['train.html', 'board.html', 'lab.html', 'drills.html', 'formulas.html', 'problems.html',
                         'theory.html', 'random-quiz-generator.html', 'mistakes.html', 'my-progress.html', 'mastery.html', 'duel.html']) {
        await page.goto(`${base}/${url}`);
        await expect(page.locator('.gate-card'), url).toBeVisible({ timeout: 20000 });
        await expect(page.locator('.gate-go')).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.classList.contains('gate-on'))).toBe(true);
      }
      // quizzes stay open
      for (const url of ['index.html', 'classes.html', 'quiz/9.html']) {
        await page.goto(`${base}/${url}`);
        await page.waitForTimeout(1500);
        await expect(page.locator('.gate-card'), url).toHaveCount(0);
      }
      // the top bar stays usable on the hub
      await page.goto(`${base}/train.html`);
      await expect(page.locator('.gate-card')).toBeVisible({ timeout: 20000 });
      await page.locator('.main-nav a.logo').click();
      await expect(page).toHaveURL(/index\.html$/);
      await page.close();
    });

    test('hub', async ({ page }) => {
      const errors = watchErrors(page);
      await page.goto(`${base}/train.html`);
      await expect(page.locator('.tr-card').first()).toBeVisible();
      await expect(page.locator('a.tr-card[href="formulas.html"]')).toBeVisible();
      expect(await page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth))).toBeLessThanOrEqual(width);
      // five sections in the nav, the training one current
      const links = page.locator(width > 1100 ? '.nav-links a' : '.tabbar .tab');
      await expect(links).toHaveCount(5);
      await expect(links.filter({ hasText: 'ვარჯიში' })).toHaveAttribute('aria-current', 'page');
      if (width <= 1100) {
        // the five tabs sit in one row
        const tops = await page.locator('.tabbar .tab').evaluateAll(els => els.map(e => Math.round(e.getBoundingClientRect().top)));
        expect(new Set(tops).size).toBe(1);
      }
      expect(errors).toEqual([]);
    });

    test('board: problem, drawing', async ({ page }) => {
      const errors = watchErrors(page);
      await page.goto(`${base}/board.html?p=${withOptions}`);
      await page.waitForSelector('body[data-board-ready]');
      await expect(page.locator('.bd-question')).toBeVisible();
      await expect(page.locator('.bd-options li').first()).toBeVisible();
      // the answer and solution load only when opened
      await page.locator('#bdSolBtn').click();
      await expect(page.locator('#bdSolution')).toContainText('სწორი პასუხი');
      // fold the sheet (on a phone it covers the middle of the board), then draw one stroke; it survives a reload; undo removes it
      await page.locator('#bdFold').click();
      await expect(page.locator('#bdProblemBody')).toBeHidden();
      await page.locator('#drawCanvas').scrollIntoViewIfNeeded();
      const box = await page.locator('#drawCanvas').boundingBox();
      const cx = box.x + box.width / 2, cy = box.y + box.height / 2;
      await page.mouse.move(cx - 60, cy - 30);
      await page.mouse.down();
      await page.mouse.move(cx + 40, cy + 30, { steps: 6 });
      await page.mouse.up();
      await expect.poll(() => page.evaluate(k => (JSON.parse(localStorage.getItem(k)) || []).length, `board:${withOptions}`)).toBe(1);
      await page.reload();
      await page.waitForSelector('body[data-board-ready]');
      // the saved stroke is drawn again (the canvas is not empty), "clear" removes it and "undo" brings it back
      const inked = () => page.evaluate(() => {
        const c = document.getElementById('drawCanvas');
        return c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some((v, i) => i % 4 === 3 && v > 0);
      });
      expect(await inked()).toBe(true);
      await page.locator('#drawClear').click();
      await expect.poll(() => page.evaluate(k => (JSON.parse(localStorage.getItem(k)) || []).length, `board:${withOptions}`)).toBe(0);
      expect(await inked()).toBe(false);
      await page.locator('#drawUndo').click();
      expect(await inked()).toBe(true);
      // the board is endless: zoom buttons, the hand moves the stroke off screen, the % button brings the drawing back
      await page.locator('#drawZoomIn').click();
      await expect(page.locator('#drawZoom')).toHaveText('125%');
      await page.locator('#drawZoomOut').click();
      await expect(page.locator('#drawZoom')).toHaveText('100%');
      const grid = () => page.locator('#drawCanvas').evaluate(c => c.style.backgroundPosition);
      const before = await grid();
      await page.locator('[data-draw=hand]').click();
      await page.mouse.move(cx, cy);
      await page.mouse.down();
      await page.mouse.move(cx + 17, cy + 9, { steps: 4 });
      await page.mouse.up();
      expect(await grid()).not.toBe(before);
      await page.mouse.wheel(0, 3000);
      expect(await inked()).toBe(false);
      expect(await page.evaluate(k => (JSON.parse(localStorage.getItem(k)) || []).length, `board:${withOptions}`)).toBe(1);
      await page.locator('#drawZoom').click();
      expect(await inked()).toBe(true);
      expect(await page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth))).toBeLessThanOrEqual(width);
      expect(errors).toEqual([]);
    });

    test('board: no problem chosen, picking one, next / previous', async ({ page }) => {
      const errors = watchErrors(page);
      await page.goto(`${base}/board.html`);
      await page.waitForSelector('body[data-board-ready]');
      await expect(page.locator('#bdProblemTitle')).toContainText('არ არის არჩეული');
      await expect(page.locator('#drawCanvas')).toBeVisible();
      // the picker: grade 9, search, open the first result
      await page.locator('#bdPickOpen').click();
      await expect(page.locator('#bdPick')).toBeVisible();
      await expect(page.locator('.bd-prow').first()).toBeVisible();
      await page.locator('#bdPickGrades [data-g="9"]').click();
      await expect(page.locator('.bd-prow .m').first()).toContainText('მე-9');
      await page.locator('#bdPickQ').fill('სამკუთხედ');
      const first = page.locator('.bd-prow').first();
      const id = await first.getAttribute('data-id');
      await first.click();
      await expect(page.locator('#bdPick')).toBeHidden();
      await expect(page).toHaveURL(new RegExp(`p=${id}`));
      await expect(page.locator('.bd-question')).toBeVisible();
      // ▶ goes to the next problem of the same quiz, ◀ back; each problem keeps its own drawing
      const [g, y1, y2, q, n] = id.split('-');
      const next = `${g}-${y1}-${y2}-${q}-${+n + 1}`;
      if (await page.locator('#bdNext').isEnabled()) {
        await page.locator('#bdNext').click();
        await expect(page).toHaveURL(new RegExp(`p=${next}`));
        await expect(page.locator('#bdProblemTitle')).toContainText(`№${+n + 1}`);
        await page.locator('#bdPrev').click();
        await expect(page.locator('#bdProblemTitle')).toContainText(`№${n}`);
      }
      // Escape closes the picker
      await page.locator('#bdPickOpen').click();
      await expect(page.locator('#bdPick')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.locator('#bdPick')).toBeHidden();
      expect(errors).toEqual([]);
    });

    test('board: a physics problem, and the picker switches subject', async ({ page }) => {
      const errors = watchErrors(page);
      const rows = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'physics-problems.json'), 'utf8'));
      const r = rows.find(x => x.n === 2) || rows[0];
      const id = `physics-${r.g}-${r.y}-${r.q}-${r.n}`;
      await page.goto(`${base}/board.html?p=${id}`);
      await page.waitForSelector('body[data-board-ready]');
      await expect(page.locator('#bdProblemTitle')).toContainText(`№${r.n}`);
      await expect(page.locator('#bdProblemSub')).toContainText('ფიზიკა');
      await expect(page.locator('.bd-options li').first()).toBeVisible();
      await expect(page.locator('.bd-actions a.bd-pill')).toHaveAttribute('href', `/quiz/physics/${r.g}/${r.y}/${r.q}.html`);
      await page.locator('#bdSolBtn').click();
      await expect(page.locator('#bdSolution')).toContainText('სწორი პასუხი');
      // the picker opens on physics; switching to math lists math problems
      await page.locator('#bdPickOpen').click();
      await expect(page.locator('#bdPickSubject [data-s="physics"]')).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('.bd-prow').first()).toHaveAttribute('data-id', /^physics-/);
      await page.locator('#bdPickSubject [data-s="math"]').click();
      await expect(page.locator('.bd-prow').first()).toHaveAttribute('data-id', /^\d+-/);
      expect(errors).toEqual([]);
    });

    test('board: function lab', async ({ page }) => {
      const errors = watchErrors(page);
      await page.goto(`${base}/board.html?tool=graph`);
      await page.waitForSelector('body[data-board-ready]');
      await expect(page.locator('#jxgbox svg')).toBeVisible({ timeout: 20000 });
      // the first visit starts with the parabola template: y = ax² + bx + c and sliders a = 1, b = 0, c = 0
      const line = i => page.locator('.bd-ex').nth(i);
      await expect(line(0).locator('.bd-ex-in')).toHaveValue('y = ax² + bx + c');
      await expect(line(0).locator('.bd-ex-note')).toContainText('მინიმუმი (0; 0)');
      // a slider changes the readout: y = x² - 4 has roots ±2
      await line(3).locator('input[type=range]').fill('-4');
      await expect(line(0).locator('.bd-ex-note')).toContainText('ფესვები: −2, 2');
      await expect(line(3).locator('.bd-ex-in')).toHaveValue('c = -4');
      // a new line: a function in the blank last line, its crossings with the parabola
      const blank = page.locator('.bd-ex.is-blank .bd-ex-in');
      await blank.fill('y = 2x - 4');
      await expect(line(4).locator('.bd-ex-note')).toContainText('კვეთს 1-ს');
      // typing a function name key by key makes no sliders from its letters (s of sin, l of log)
      await page.locator('.bd-ex.is-blank .bd-ex-in').click();
      await page.keyboard.type('y = sin(x) + log(x)', { delay: 20 });
      await page.keyboard.press('Enter');
      const values = await page.locator('.bd-ex-in').evaluateAll(els => els.map(e => e.value));
      expect(values.filter(v => /^[a-z] = -?[\d.]+$/.test(v))).toEqual(['a = 1', 'b = 0', 'c = -4']);
      await page.locator('.bd-ex-in').nth(5).fill('');
      await page.locator('.bd-ex-in').nth(5).press('Backspace');
      // a new letter becomes a slider after Enter
      await line(4).locator('.bd-ex-in').fill('y = 2x - 4 + d');
      await expect(line(4).locator('.bd-ex-note')).toContainText('სლაიდერი: d');
      await line(4).locator('.bd-ex-in').press('Enter');
      await expect(page.locator('.bd-ex-in').nth(5)).toHaveValue('d = 1');
      // errors show under the line; "sin x" without brackets works
      await page.locator('.bd-ex.is-blank .bd-ex-in').fill('2y + 1');
      await expect(page.locator('.bd-ex.is-error .bd-ex-note')).toBeVisible();
      await page.locator('.bd-ex.is-error .bd-ex-in').fill('y = sin x');
      await expect(page.locator('.bd-ex.is-error')).toHaveCount(0);
      // a point
      await page.locator('.bd-ex.is-blank .bd-ex-in').fill('A = (1; 2)');
      await expect(page.locator('.bd-ex.is-error')).toHaveCount(0);
      // hide / delete / undo
      const count = await page.locator('.bd-ex').count();
      await line(0).locator('.bd-dot').click();
      await expect(line(0).locator('.bd-dot')).toHaveClass(/is-off/);
      await line(0).locator('.bd-ex-del').click();
      await expect(page.locator('.bd-ex')).toHaveCount(count - 1);
      await page.locator('#gUndo').click();
      await expect(page.locator('.bd-ex')).toHaveCount(count);
      // the list survives a reload
      await page.reload();
      await page.waitForSelector('body[data-board-ready]');
      await expect(page.locator('.bd-ex-in').first()).toHaveValue('y = ax² + bx + c');
      // challenge (a template): showing the answer solves it
      await page.locator('#gTplBtn').click();
      await page.locator('#gTplMenu [data-tpl="challenge"]').click();
      await expect(page.locator('#gMsg')).toContainText('/3');
      await page.locator('#gShow').click();
      await expect(page.locator('#gMsg')).toContainText('ყოჩაღ');
      expect(await page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth))).toBeLessThanOrEqual(width);
      expect(errors).toEqual([]);
    });

    test('board: geometry, free drawing', async ({ page }) => {
      const errors = watchErrors(page);
      await geoOpen(page);
      const count = what => page.evaluate(([what, src]) => {
        const b = new Function('return ' + src)();
        return b.objectsList.filter(o => (what === 'point' ? o.elementClass === JXG.OBJECT_CLASS_POINT : o.elType === what)).length;
      }, [what, BOARD]);
      await geoTool(page, 'segment');
      await geoClick(page, [-2, 1]);
      await expect(page.locator('#geoHint')).toContainText('მეორე');
      await geoClick(page, [2, -1]);
      expect(await count('segment')).toBe(1);
      expect(await count('point')).toBe(2);
      // a ruler on the same two points shows the length: sqrt(20)
      await geoTool(page, 'ruler');
      await geoClick(page, [-2, 1]);
      await geoClick(page, [2, -1]);
      await expect(page.locator('#geoBox')).toContainText('4.47');
      // undo takes the ruler away, then the segment with its two points
      await page.locator('#geoUndo').click();
      await expect(page.locator('#geoBox')).not.toContainText('4.47');
      await page.locator('#geoUndo').click();
      expect(await count('segment')).toBe(0);
      expect(await count('point')).toBe(0);
      // deleting a point takes the shapes that depend on it
      await geoTool(page, 'segment');
      await geoClick(page, [-2, 1]);
      await geoClick(page, [2, -1]);
      await geoTool(page, 'delete');
      await geoClick(page, [2, -1]);
      expect(await count('segment')).toBe(0);
      expect(await count('point')).toBe(1);
      expect(await page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth))).toBeLessThanOrEqual(width);
      expect(errors).toEqual([]);
    });

    const solved = page => expect(page.locator('#geoMsg')).toContainText('ყოჩაღ');

    test('geometry task: midpoint', async ({ page }) => {
      await geoOpen(page, 'mid');
      const A = [-3, -1], B = [3, 1], r = dist2(A, B);
      await expect(page.locator('#geoTools [data-tools~="midpoint"]')).toHaveCount(0);   // shortcuts are not offered
      await geoTool(page, 'circle'); await geoClick(page, A); await geoClick(page, B);
      await geoTool(page, 'circle'); await geoClick(page, B); await geoClick(page, A);
      await geoTool(page, 'intersect'); await geoClickOn(page, 'circle', 0); await geoClickOn(page, 'circle', 1);
      const [C, D] = circles([...A, r], [...B, r]);
      await geoTool(page, 'line'); await geoClick(page, C); await geoClick(page, D);
      await expect(page.locator('#geoMsg')).not.toContainText('ყოჩაღ');
      await geoTool(page, 'intersect'); await geoClickOn(page, 'line', 1); await geoClickOn(page, 'line', 0);
      await solved(page);
    });

    test('geometry task: equilateral triangle', async ({ page }) => {
      await geoOpen(page, 'equilateral');
      const A = [-3, -2], B = [3, -2];
      await geoTool(page, 'circle'); await geoClick(page, A); await geoClick(page, B);
      await geoTool(page, 'circle'); await geoClick(page, B); await geoClick(page, A);
      await expect(page.locator('#geoMsg')).not.toContainText('ყოჩაღ');
      await geoTool(page, 'intersect'); await geoClickOn(page, 'circle', 0); await geoClickOn(page, 'circle', 1);
      await solved(page);
    });

    test('geometry task: angle bisector', async ({ page }) => {
      await geoOpen(page, 'bisector');
      const B = [-3, -2], A = [4, -2], C = [1, 5], rBA = 7;
      const k = rBA / dist2(B, C), D = [B[0] + k * (C[0] - B[0]), B[1] + k * (C[1] - B[1])];
      await geoTool(page, 'circle'); await geoClick(page, B); await geoClick(page, A);
      await geoTool(page, 'intersect'); await geoClickOn(page, 'circle', 0); await geoClickOn(page, 'line', 1);
      const r = dist2(A, D);
      await geoTool(page, 'circle'); await geoClick(page, A); await geoClick(page, D);
      await geoTool(page, 'circle'); await geoClick(page, D); await geoClick(page, A);
      await geoTool(page, 'intersect'); await geoClickOn(page, 'circle', 1); await geoClickOn(page, 'circle', 2);
      const X = circles([...A, r], [...D, r]).find(visible);
      await geoTool(page, 'line'); await geoClick(page, B); await geoClick(page, X);
      await solved(page);
    });

    test('geometry task: perpendicular from a point', async ({ page }) => {
      await geoOpen(page, 'perp');
      const A = [-5, -1], B = [5, 2], P = [-1, 4];
      const d = [B[0] - A[0], B[1] - A[1]], t = ((P[0] - A[0]) * d[0] + (P[1] - A[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]);
      const F = [A[0] + t * d[0], A[1] + t * d[1]], A2 = [2 * F[0] - A[0], 2 * F[1] - A[1]], P2 = [2 * F[0] - P[0], 2 * F[1] - P[1]];
      await geoTool(page, 'circle'); await geoClick(page, P); await geoClick(page, A);
      await geoTool(page, 'intersect'); await geoClickOn(page, 'circle', 0); await geoClickOn(page, 'line', 0);
      await geoTool(page, 'circle'); await geoClick(page, A); await geoClick(page, P);
      await geoTool(page, 'circle'); await geoClick(page, A2); await geoClick(page, P);
      await geoTool(page, 'intersect'); await geoClickOn(page, 'circle', 1); await geoClickOn(page, 'circle', 2);
      await geoTool(page, 'line'); await geoClick(page, P); await geoClick(page, P2);
      await solved(page);
    });

    test('geometry task: circumscribed circle', async ({ page }) => {
      await geoOpen(page, 'circum');
      const A = [-3, -0.5], B = [3, -0.5], C = [1, 3];
      const rAC = dist2(A, C), rBC = dist2(B, C);
      await geoTool(page, 'circle'); await geoClick(page, A); await geoClick(page, C);
      await geoTool(page, 'circle'); await geoClick(page, C); await geoClick(page, A);
      await geoTool(page, 'intersect'); await geoClickOn(page, 'circle', 0); await geoClickOn(page, 'circle', 1);
      const [P1, P2] = circles([...A, rAC], [...C, rAC]);
      await geoTool(page, 'line'); await geoClick(page, P1); await geoClick(page, P2);
      await geoTool(page, 'circle'); await geoClick(page, B); await geoClick(page, C);
      await geoTool(page, 'circle'); await geoClick(page, C); await geoClick(page, B);
      await geoTool(page, 'intersect'); await geoClickOn(page, 'circle', 2); await geoClickOn(page, 'circle', 3);
      const [Q1, Q2] = circles([...B, rBC], [...C, rBC]);
      await geoTool(page, 'line'); await geoClick(page, Q1); await geoClick(page, Q2);
      await geoTool(page, 'intersect'); await geoClickOn(page, 'line', 3); await geoClickOn(page, 'line', 4);
      await expect(page.locator('#geoMsg')).not.toContainText('ყოჩაღ');
      const O = [0, 0.75 / 7];
      await geoTool(page, 'circle'); await geoClick(page, O); await geoClick(page, A);
      await solved(page);
    });

    test('formula sheet', async ({ page }) => {
      const errors = watchErrors(page);
      await page.goto(`${base}/formulas.html`);
      await page.waitForSelector('body[data-formulas-ready]');
      await expect(page.locator('.th-math-error')).toHaveCount(0);
      await expect(page.locator('.katex-error')).toHaveCount(0);
      const shown = formulas.filter(f => theory.find(t => t.id === f.t)).length;   // localhost shows drafts too
      expect(await page.locator('.th-box').count()).toBe(shown);
      expect(await page.evaluate(() => document.querySelector('.th-wrap').scrollWidth)).toBeLessThanOrEqual(width);
      const wide = await page.evaluate(() => [...document.querySelectorAll('.th-dpiece')]
        .filter(e => e.scrollWidth > e.clientWidth + 1).map(e => ((e.querySelector('annotation') || {}).textContent || '').slice(0, 80)));
      expect(wide, 'formulas wider than the screen').toEqual([]);

      // grade filter narrows the list and goes into the address
      await page.locator('.th-grades button[data-grade="11"]').click();
      await expect(page).toHaveURL(/grade=11/);
      expect(await page.locator('.th-box').count()).toBeLessThan(shown);

      // search by a topic name
      await page.locator('.th-grades button[data-grade="0"]').click();
      const name = theory.find(t => t.reviewed && formulas.some(f => f.t === t.id)).title;
      await page.locator('#fmSearch').fill(name);
      await expect(page).toHaveURL(/q=/);
      await expect(page.locator('.fm-topic h4 a').first()).toContainText(name.slice(0, 6));
      await page.locator('#fmSearch').fill('zzzzzz');
      await expect(page.locator('.th-empty')).toBeVisible();
      expect(errors).toEqual([]);
    });

    test('trainer', async ({ page }) => {
      const errors = watchErrors(page);
      await page.goto(`${base}/drills.html`);
      await expect(page.locator('.dr-card-link')).toHaveCount(10);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);

      // every drill's hardest problems fit the problem sheet
      await page.goto(`${base}/drills.html?d=mult&mode=free`);
      await page.locator('#drGo').click();
      const wide = await page.evaluate(() => {
        const box = document.getElementById('drProblem'), out = [];
        for (const d of QuizDrills.DRILLS) for (let l = 1; l <= 3; l++) for (let i = 0; i < 25; i++) {
          box.innerHTML = d.gen(l).html;
          if (box.scrollWidth > box.clientWidth + 1) out.push(d.id + ' ' + l + ': ' + box.textContent.slice(0, 60));
        }
        return out;
      });
      expect(wide, 'problems wider than the sheet').toEqual([]);

      // a sprint: a right answer counts, a wrong one shows the answer; stopping shows the result and keeps the record
      await page.goto(`${base}/drills.html?d=fractions`);
      await page.locator('#drGo').click();
      await expect(page.locator('#drTime')).toBeVisible();
      const ans = await page.evaluate(() => QuizDrills.current.ans.join('/'));
      await page.locator('#drInput').fill(ans);
      await page.locator('#drInput').press('Enter');
      await expect(page.locator('#drRight')).toHaveText('1');
      await expect(page.locator('#drInput')).toBeEnabled();
      await expect(page.locator('#drInput')).toHaveValue('');
      await page.locator('#drInput').fill('999999');
      await page.locator('#drInput').press('Enter');
      await expect(page.locator('.dr-no')).toBeVisible();
      await page.locator('#drStop').click();
      await expect(page.locator('.dr-score b')).toHaveText('1');
      await expect(page.locator('.dr-mistakes li')).toHaveCount(1);
      expect(await page.evaluate(() => JSON.parse(localStorage.getItem('drills-best')).fractions.sprint)).toBe(1);

      // free mode with choices: number keys answer, a mistake waits for next
      await page.goto(`${base}/drills.html?d=trig&mode=free`);
      await page.locator('#drGo').click();
      const right = await page.evaluate(() => { window.__first = QuizDrills.current; return QuizDrills.current.ans; });
      await page.keyboard.press(String(right + 1));
      await expect(page.locator('#drStreak')).toHaveText('1');
      await page.waitForFunction(() => QuizDrills.current !== window.__first);   // the next problem is up
      const wrong = await page.evaluate(() => (QuizDrills.current.ans + 1) % 6);
      await page.locator(`#drChoices button[data-i="${wrong}"]`).click();
      await expect(page.locator('#drStreak')).toHaveText('0');
      await page.locator('#drNext').click();
      await expect(page.locator('.dr-no')).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      expect(errors).toEqual([]);
    });
  });
}
