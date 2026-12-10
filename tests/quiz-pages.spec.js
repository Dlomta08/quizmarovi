// @ts-check
/*
 * Generated grade and quiz pages (tools/build-quiz-pages.js) in a real browser: they show the right quiz,
 * keep their own title, save answers under the same ids as quiz.html, and link to each other.
 *
 *     npx playwright test tests/quiz-pages.spec.js --project=chromium --reporter=list
 *
 * It serves the repo itself on 127.0.0.1, so links use the .html file names (QuizSite.quizUrl).
 */
import { test, expect } from '@playwright/test';
import http from 'http';
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(__dirname, '..');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg' };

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
    if (m.type() === 'error' && !/_vercel|supabase|Failed to load resource|web3forms/i.test(m.text())) errors.push(m.text());
  });
  page.on('pageerror', e => errors.push(String(e)));
  return errors;
}

test('a quiz page shows its quiz, keeps its title and saves answers like quiz.html', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto(`${base}/quiz/9/2024-25/3.html`);
  await expect(page.locator('#quiz-title')).toHaveText('მათემატიკის მე-3 ქვიზი — 9 კლასი, 2024/25 წელი.');
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://www.komaroviqvizebi.ge/quiz/9/2024-25/3');
  await expect(page.locator('.quiz-static li')).toHaveCount(25);
  await expect(page.locator('#back-link')).toHaveAttribute('href', '/quiz/9.html');
  const start = page.locator('#mode-selection .mode-btn').first();
  await expect(start).toBeEnabled();
  expect(await page.title()).toBe('მათემატიკა · 9 კლასი · 2024–25 · ქვიზი 3 — ამოხსნებით');

  await start.click();
  await expect(page.locator('.quiz-static')).toBeHidden();
  await page.locator('#quizForm fieldset').first().locator('label').first().click();
  await expect.poll(() => page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('problem-progress') || '{}'))))
    .toContain('9-2024-25-3-1');
  expect(await page.title()).toBe('მათემატიკა · 9 კლასი · 2024–25 · ქვიზი 3 — ამოხსნებით');
  expect(errors).toEqual([]);
});

test('guests answer, but hints and solutions ask for a login (lock shown); with the switch off they open', async ({ page }) => {
  await page.goto(`${base}/quiz/9/2024-25/3.html`);
  await page.locator('#mode-selection .mode-btn').first().click();
  const first = page.locator('#quizForm fieldset').first();
  await expect.poll(() => page.evaluate(() => document.documentElement.classList.contains('quiz-guest')), { timeout: 20000 }).toBe(true);
  await expect(first.locator('.tag-hint-btn .help-lock')).toBeVisible();
  // count login requests instead of going to Google
  await page.evaluate(() => { window.__signIns = 0; window.QuizAuth.signIn = () => { window.__signIns++; }; });
  const signIns = () => page.evaluate(() => window.__signIns);
  // the hint: login window, no chips
  await first.locator('.tag-hint-btn:not(.board-btn)').click();
  await expect.poll(signIns).toBe(1);
  await expect(first.locator('.tag-hint')).toHaveAttribute('data-level', '0');
  // answering still works; the solution stays closed
  await first.locator('label').first().click();
  await first.locator('.solution summary').click();
  await expect.poll(signIns).toBe(2);
  expect(await first.locator('.solution').evaluate(d => d.open)).toBe(false);

  // tests' switch (localhost only): no lock, hint and solution open
  await page.evaluate(() => localStorage.setItem('login-gate', 'off'));
  await page.reload();
  await page.locator('#mode-selection .mode-btn').first().click();
  const f = page.locator('#quizForm fieldset').first();
  await expect(f.locator('.help-lock').first()).toBeHidden();
  await f.locator('.tag-hint-btn:not(.board-btn)').click();
  await expect(f.locator('.tag-hint')).toHaveAttribute('data-level', '1');
  await f.locator('label').first().click();
  await f.locator('.solution summary').click();
  expect(await f.locator('.solution').evaluate(d => d.open)).toBe(true);
});

test('a grade page keeps its title and links to the quiz pages', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto(`${base}/quiz/9.html`);
  const index = JSON.parse(fs.readFileSync(path.join(ROOT, 'quizzes.json'), 'utf8')).math['9'];
  const count = Object.values(index).reduce((n, a) => n + a.length, 0);
  // the cards drawn by class-quizzes.html replace the ones in the HTML (none left twice)
  await expect(page.locator('.quiz-card[data-keyprefix]')).toHaveCount(count);
  await expect(page.locator('.quiz-card')).toHaveCount(count);
  await expect(page.locator('a.quiz-card[href="/quiz/9/2024-25/3.html"]')).toHaveCount(1);
  await expect(page.locator('.stick a[href="/quiz/10.html"]')).toHaveCount(1);
  expect(await page.title()).toBe('მათემატიკის ქვიზები · 9 კლასი — კომაროვის ქვიზები');
  expect(errors).toEqual([]);
});

test('the HTML of a grade page already lists every quiz (for search engines)', async () => {
  const html = fs.readFileSync(path.join(ROOT, 'quiz/9.html'), 'utf8');
  expect(html).toContain('href="quiz/9/2024-25/3"');
  expect(html).toContain('<link rel="canonical" href="https://www.komaroviqvizebi.ge/quiz/9">');
});

test('a running simulation shows on its ticket on the grade page', async ({ page }) => {
  await page.goto(`${base}/quiz/9/2024-25/3.html`);
  await page.locator('#mode-selection .mode-btn').nth(1).click();
  await page.locator('#quizForm fieldset').first().locator('label').first().click();
  await page.goto(`${base}/quiz/9.html`);
  await expect(page.locator('a.quiz-card[data-year="2024-25"][data-q="3"]')).toHaveAttribute('data-state', 'started');
});

test('physics pages load physics', async ({ page }) => {
  const errors = watchErrors(page);
  const index = JSON.parse(fs.readFileSync(path.join(ROOT, 'quizzes.json'), 'utf8')).physics;
  const g = Object.keys(index)[0], y = Object.keys(index[g])[0], n = index[g][y][0];
  await page.goto(`${base}/quiz/physics/${g}/${y}/${n}.html`);
  await expect(page.locator('html')).toHaveAttribute('data-subject', 'physics');
  await expect(page.locator('#mode-selection .mode-btn').first()).toBeEnabled();
  await expect(page.locator('#back-link')).toHaveAttribute('href', `/quiz/physics/${g}.html`);
  await page.goto(`${base}/quiz/physics/${g}.html`);
  await expect(page.locator(`a.quiz-card[href="/quiz/physics/${g}/${y}/${n}.html"]`)).toHaveCount(1);
  expect(errors).toEqual([]);
});

test('old quiz.html links still work', async ({ page }) => {
  await page.goto(`${base}/quiz.html?class=9&year=2024-25&number=3`);
  await expect(page.locator('#mode-selection .mode-btn').first()).toBeEnabled();
  await expect(page.locator('#back-link')).toHaveAttribute('href', '/quiz/9.html');
  await page.goto(`${base}/class-quizzes.html?class=9`);
  await expect(page.locator('a.quiz-card[href="/quiz/9/2024-25/3.html"]')).toHaveCount(1);
});

test('phones: no tab bar on a quiz page, tab bar on a grade page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${base}/quiz/9/2024-25/3.html`);
  await expect(page.locator('#mode-selection .mode-btn').first()).toBeEnabled();
  await expect(page.locator('.tabbar')).toHaveCount(0);
  await page.goto(`${base}/quiz/9.html`);
  await expect(page.locator('.tabbar')).toHaveCount(1);
});
