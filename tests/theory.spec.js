// @ts-check
/*
 * Theory pages in a real browser: every page in data/theory.json, data/physics-theory.json and
 * data/informatics-theory.json renders with no
 * KaTeX errors, no console errors and no sideways scrolling, on a phone (390 px) and a desktop (1280 px).
 *
 *     npx playwright test tests/theory.spec.js --project=chromium --reporter=list
 *     THEORY_SHOTS=quadratic-eq,vieta npx playwright test tests/theory.spec.js --project=chromium
 *       → also saves screenshots to test-results/theory-shots/
 *     THEORY_ONLY=algebra (area, group or topic ids, comma-separated; or "physics" / "informatics") → check only those pages
 *
 * It serves the repo itself on 127.0.0.1 (drafts are shown on localhost).
 */
import { test, expect } from '@playwright/test';
import http from 'http';
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(__dirname, '..');
const read = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const rows = read('data/theory.json');
const physicsRows = read('data/physics-theory.json');
const infoRows = read('data/informatics-theory.json');
const all = rows.map(r => ({ ...r, subject: 'math' })).concat(physicsRows.map(r => ({ ...r, subject: 'physics' })),
  infoRows.map(r => ({ ...r, subject: 'informatics' })));
const only = (process.env.THEORY_ONLY || '').split(',').filter(Boolean);
const pages = all.filter(r => !only.length || only.some(o => o === r.id || o === r.area || o === r.group || o === r.subject));
/** theory.html of a subject, with extra query parameters */
const theoryPage = (subject, q) => subject === 'informatics' ? `${base}/informatics.html?${new URLSearchParams(q)}` : `${base}/theory.html?${new URLSearchParams({ ...(subject === 'physics' ? { subject } : {}), ...q })}`;
const shots = new Set((process.env.THEORY_SHOTS || '').split(',').filter(Boolean));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.md': 'text/markdown; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml' };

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
// theory needs a login (gate.js); the tests switch that wall off (localhost only)
test.beforeEach(async ({ page }) => { await page.addInitScript(() => localStorage.setItem('login-gate', 'off')); });

/** Console errors, ignoring things that only fail because this is not the real site (analytics, login). */
function watchErrors(page) {
  const errors = [];
  page.on('console', m => {
    if (m.type() !== 'error' && !(m.type() === 'warning' && m.text().startsWith('KaTeX'))) return;
    // status=2152398850: Firefox cancelled a font download because the test left the page (NS_BINDING_ABORTED)
    if (/_vercel|downloadable font: download failed.*status=2152398850|supabase|Failed to load resource/i.test(m.text())) return;
    errors.push(m.text());
  });
  page.on('pageerror', e => errors.push(String(e)));
  return errors;
}

for (const [device, width, height] of [['mobile', 390, 844], ['desktop', 1280, 900]]) {
  test.describe(device, () => {
    test.use({ viewport: { width, height } });

    test('theory list', async ({ page }) => {
      const errors = watchErrors(page);
      await page.goto(`${base}/theory.html`);
      await expect(page.locator('a.th-topic').first()).toBeVisible();
      expect(await page.locator('a.th-topic').count()).toBe(rows.length);
      await page.locator('.th-grades button[data-grade="11"]').click();
      await expect(page).toHaveURL(/grade=11/);
      expect(await page.evaluate(() => document.querySelector('.th-wrap').scrollWidth)).toBeLessThanOrEqual(width);
      expect(errors).toEqual([]);
    });

    test('physics theory list', async ({ page }) => {
      test.skip(!physicsRows.length, 'no physics theory pages yet');
      const errors = watchErrors(page);
      await page.goto(`${base}/theory.html`);
      await page.locator('.th-subjects a[href="theory.html?subject=physics"]').click();
      await expect(page.locator('a.th-topic').first()).toBeVisible();
      expect(await page.locator('a.th-topic').count()).toBe(physicsRows.length);
      await expect(page.locator('html')).toHaveAttribute('data-subject', 'physics');
      await page.locator('.th-grades button[data-grade="8"]').click();
      await expect(page).toHaveURL(/subject=physics&grade=8/);
      expect(await page.evaluate(() => document.querySelector('.th-wrap').scrollWidth)).toBeLessThanOrEqual(width);
      expect(errors).toEqual([]);
    });

    for (const row of pages) {
      test(`topic ${row.subject === 'math' ? '' : row.subject + ' '}${row.id}`, async ({ page }) => {
        const errors = watchErrors(page);
        await page.goto(theoryPage(row.subject, { topic: row.id }));
        await page.waitForSelector('body[data-theory-ready]');
        await expect(page.locator('.th-math-error')).toHaveCount(0);
        await expect(page.locator('.katex-error')).toHaveCount(0);
        await expect(page.locator('.th-example')).toHaveCount(row.intro ? 1 : 3);
        await expect(page.locator('.th-check')).toHaveCount(row.intro ? 0 : 3);
        if (row.subject === 'informatics') {
          const exercises = page.locator('.inf-exercise');
          expect(row.exercises.length).toBeGreaterThanOrEqual(2);
          await expect(exercises).toHaveCount(row.exercises.length);
          for (const [i, task] of row.exercises.entries()) {
            const form = exercises.nth(i);
            await form.locator('input').fill(String(task.answer));
            await form.locator('button').click();
            await expect(form.locator('[role=status]')).toHaveText('✓ სწორია!');
            await expect(form.locator('.th-reveal-body')).toContainText(task.explanation);
            await form.locator('summary').click();
          }
        }
        // no formula needs sideways scrolling (checked with all solutions open)
        const wide = await page.evaluate(() => {
          const open = [...document.querySelectorAll('details')].filter(d => !d.open);
          open.forEach(d => { d.open = true; });
          const out = [...document.querySelectorAll('.th-dpiece')].filter(e => e.scrollWidth > e.clientWidth + 1)
            .map(e => ((e.querySelector('annotation') || {}).textContent || '').slice(0, 80));
          open.forEach(d => { d.open = false; });
          return out;
        });
        expect(wide, 'formulas wider than the screen').toEqual([]);
        // solutions start hidden and open on click
        const first = page.locator('details.th-reveal').first();
        await expect(first).not.toHaveAttribute('open', '');
        await first.locator('summary').click();
        await expect(first).toHaveAttribute('open', '');
        expect(await page.evaluate(() => document.querySelector('.th-wrap').scrollWidth)).toBeLessThanOrEqual(width);
        expect(errors).toEqual([]);
        if (shots.has(row.id)) {
          const dir = path.join(ROOT, 'test-results/theory-shots');
          fs.mkdirSync(dir, { recursive: true });
          // the site scrolls inside <body> (html, body { height: 100% }), which full-page screenshots can't capture
          await page.addStyleTag({ content: 'html, body { height: auto !important; overflow: visible !important; }' });
          await page.waitForTimeout(300);
          await page.screenshot({ path: path.join(dir, `${row.id}-${device}.png`), fullPage: true });
        }
      });
    }
  });
}

test('the contents list stays in view and marks the section being read', async ({ page }) => {
  await page.setViewportSize({ width: 1470, height: 690 });
  for (const [subject, topic] of [['informatics', 'binary-search'], ['math', rows[0].id]]) {
    await page.goto(theoryPage(subject, { topic }));
    await page.waitForSelector('body[data-theory-ready]');
    const heads = page.locator('.th-content h2'), active = page.locator('.th-toc a.is-active');
    for (let i = 0; i < await heads.count() - 1; i++) {
      await page.evaluate(n => document.querySelectorAll('.th-content h2')[n].scrollIntoView(), i);
      const scrollable = await page.evaluate(n => Math.abs(document.querySelectorAll('.th-content h2')[n].getBoundingClientRect().top - 84) < 3
        && document.documentElement.scrollHeight - innerHeight - scrollY > innerHeight, i);
      if (scrollable) await expect(active).toHaveText(await heads.nth(i).innerText());
      expect(await page.evaluate(() => document.querySelector('.th-toc').getBoundingClientRect().top)).toBeGreaterThan(60);
    }
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expect(active).toHaveText(await heads.last().innerText());
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(active).toHaveText(await heads.first().innerText());
  }
});

test('informatics: list by level, published', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto(`${base}/theory.html`);
  await page.locator('.th-subjects a[href="/informatics.html"]').click();
  await expect(page.locator('a.th-topic')).toHaveCount(infoRows.length);
  await expect(page.locator('.th-area')).toHaveCount(4);
  await expect(page.locator('.th-grades')).toHaveCount(0);
  await expect(page.locator('html')).toHaveAttribute('data-subject', 'informatics');
  // published: indexed, with its canonical address (`unlisted` in tools/build-theory-index.js would hide it again)
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://www.komaroviqvizebi.ge/informatics');
  expect(errors).toEqual([]);
});

test('informatics: the binary search picture steps to the answer', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto(theoryPage('informatics', { topic: 'binary-search' }));
  const viz = page.locator('.inf-viz');
  const next = viz.locator('[data-act="next"]');
  const finish = async () => { while (await next.isEnabled()) await next.click(); };
  await viz.locator('[data-i="2"]').click();
  await finish();
  await expect(viz.locator('[data-i="2"]')).toHaveClass(/is-found/);
  await expect(viz.locator('.inf-line.is-now')).toContainText('return mid');
  await viz.locator('input').fill('46');
  await finish();
  await expect(viz.locator('.inf-line.is-now')).toContainText('return -1');
  expect(errors).toEqual([]);
});

test('informatics: the BFS picture finds the distances from the clicked vertex', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto(theoryPage('informatics', { topic: 'bfs' }));
  const viz = page.locator('.inf-viz');
  const next = viz.locator('[data-act="next"]');
  const finish = async () => { while (await next.isEnabled()) await next.click(); };
  await finish();
  await expect(viz.locator('[data-v] .d')).toHaveText(['0', '1', '1', '2', '2', '3', '3', '4']);
  await viz.locator('[data-v="7"]').click();
  await expect(viz.locator('.inf-count')).toHaveText(/^1 \//);
  await finish();
  await expect(viz.locator('[data-v] .d')).toHaveText(['4', '3', '3', '2', '2', '1', '1', '0']);
  await viz.locator('.inf-speed select').selectOption('700');
  await viz.locator('.inf-play').click();
  await expect(viz.locator('.inf-count')).toHaveText(/^3 \//);
  expect(errors).toEqual([]);
});

// every picture: the last frame's line and one thing the picture must show by then (a wrong `at` logs a console error)
const PICTURES = [
  ['bubble-sort', 'simple-sorts', async viz => expect(viz.locator('.inf-array b')).toHaveText(['1', '2', '3', '4', '5', '8'])],
  ['sieve', 'primes-sieve', async viz => expect(viz.locator('.is-found b')).toHaveText(['2', '3', '5', '7', '11', '13', '17', '19', '23', '29'])],
  ['two-pointers', 'two-pointers', async viz => {
    const best = viz.locator('.inf-vars div', { hasText: 'best' }).locator('dd');
    await expect(best).toHaveText('4');
    return async finish => { await viz.locator('input').fill('0'); await finish(); await expect(best).toHaveText('0'); };
  }],
  ['prefix-sums', 'prefix-sums', async viz => {
    await expect(viz.locator('.inf-array').last().locator('b')).toHaveText(['0', '3', '4', '8', '9', '14', '23']);
    await expect(viz.locator('.inf-say')).toContainText('9 − 8 = 1');
  }],
  ['lis', 'lis', async viz => {
    await expect(viz.locator('.inf-array').last().locator('b')).toHaveText(['2', '4', '5', '7', '·', '·', '·']);
    await expect(viz.locator('.inf-vars dd')).toHaveText('4');
  }],
  ['stack', 'stack', async viz => {
    await expect(viz.locator('.inf-line.is-now')).toContainText('return st.empty()');
    return async finish => { await viz.locator('input').fill('([)]'); await finish(); await expect(viz.locator('.inf-line.is-now')).toContainText('return false'); };
  }],
  ['dfs', 'dfs', async viz => expect(viz.locator('[data-v] .d')).toHaveText(['1', '2', '3', '5', '4', '6', '8', '7'])],
  ['segment-tree', 'segment-tree', async viz => {
    await expect(viz.locator('.inf-say')).toContainText('9 + 11 + 2 = 22');
    return async finish => { await viz.locator('[data-v="10"]').click(); await finish(); await expect(viz.locator('[data-v="1"] text').first()).toHaveText('38'); };
  }],
  ['dijkstra', 'dijkstra', async viz => expect(viz.locator('[data-v] .d')).toHaveText(['0', '3', '1', '8', '9', '11', '11', '14'])],
];
for (const [id, topic, check] of PICTURES) {
  test(`informatics: the ${id} picture runs to the end`, async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto(theoryPage('informatics', { topic }));
    const viz = page.locator(`.inf-viz[data-viz="${id}"]`);
    const next = viz.locator('[data-act="next"]');
    const finish = async () => { while (await next.isEnabled()) await next.click(); };
    await finish();
    const again = await check(viz);
    if (typeof again === 'function') await again(finish);
    expect(errors).toEqual([]);
  });
}

test('physics "ივარჯიშე" opens the topic\'s problems as a practice quiz', async ({ page }) => {
  const row = physicsRows.find(r => r.n > 0);
  test.skip(!row, 'no physics theory page with problems yet');
  await page.goto(theoryPage('physics', { topic: row.id }));
  await page.waitForSelector('body[data-theory-ready]');
  await page.locator('.th-meta [data-practice]').click();
  await page.waitForURL(/random-quiz\.html\?subject=physics/);
  await expect(page.locator('#quiz-title')).toContainText(`(${row.n} ამოცანა)`);
  expect(await page.evaluate(() => window.PRACTICE_TOPIC)).toBe(row.id);
});

test('problem cards link to the theory page', async ({ page }) => {
  const withProblems = rows.find(r => r.n > 0 && r.reviewed);   // drafts link to theory.html?topic=, not to a static page
  test.skip(!withProblems, 'no theory page with problems yet');
  await page.goto(`${base}/problems.html?topic=${withProblems.id}`);
  const link = page.locator(`a.tag-theory[href="/theory/${withProblems.id}.html"]`).first();
  await expect(link).toBeVisible();
});
