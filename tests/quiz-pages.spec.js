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
    // status=2152398850: Firefox cancelled a font download because the test left the page (NS_BINDING_ABORTED)
    if (m.type() === 'error' && !/_vercel|downloadable font: download failed.*status=2152398850|supabase|Failed to load resource|web3forms/i.test(m.text())) errors.push(m.text());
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
  await expect(page.locator('.main-nav .logo')).toHaveAttribute('href', '/');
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
  // a live quiz whose first question has options (some physics quizzes start with open questions)
  const rows = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'physics-problems.json'), 'utf8'));
  const first = rows.find(r => r.n === 1 && ((index[r.g] || {})[r.y] || []).includes(r.q));
  const g = String(first.g), y = first.y, n = first.q;
  await page.goto(`${base}/quiz/physics/${g}/${y}/${n}.html`);
  await expect(page.locator('html')).toHaveAttribute('data-subject', 'physics');
  await expect(page.locator('#mode-selection .mode-btn').first()).toBeEnabled();
  // answers are saved under "physics-…" ids (progress.js), never under the math id with the same numbers
  await page.locator('#mode-selection .mode-btn').first().click();
  await page.locator('#quizForm fieldset').first().locator('label').first().click();
  await expect.poll(() => page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('problem-progress') || '{}'))))
    .toContain(`physics-${g}-${y}-${n}-1`);
  // "დაფაზე" opens the physics problem on the board
  await expect(page.locator('.board-btn').first()).toHaveAttribute('href', `board.html?p=physics-${g}-${y}-${n}-1`);
  const keys = await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('problem-progress') || '{}')));
  expect(keys).not.toContain(`${g}-${y}-${n}-1`);
  await page.goto(`${base}/quiz/physics/${g}.html`);
  await expect(page.locator(`a.quiz-card[href="/quiz/physics/${g}/${y}/${n}.html"]`)).toHaveCount(1);
  await expect(page.locator(`a.quiz-card[href="/quiz/physics/${g}/${y}/${n}.html"]`)).toHaveAttribute('data-state', 'started');
  // ...and the math grade page doesn't count it
  await page.goto(`${base}/quiz/${g}.html`);
  await expect(page.locator(`a.quiz-card[data-year="${y}"][data-q="${n}"]`).first()).not.toHaveAttribute('data-state', 'started');
  expect(errors).toEqual([]);
});

test('physics problem browser: physics rows, physics links, quiz from filters', async ({ page }) => {
  const errors = watchErrors(page);
  await page.addInitScript(() => localStorage.setItem('login-gate', 'off'));
  await page.goto(`${base}/problems.html?subject=physics`);
  await expect(page.locator('html')).toHaveAttribute('data-subject', 'physics');
  await expect(page.locator('#subjectSwitch a[data-subject="physics"]')).toHaveAttribute('aria-current', 'page');
  const card = page.locator('.pb-card').first();
  await expect(card).toBeVisible();
  await expect(card.locator('a.pb-open')).toHaveCount(2);   // დაფაზე + ქვიზში გახსნა
  await expect(card.locator('a.pb-open').first()).toHaveAttribute('href', /^board\.html\?p=physics-\d+-\d{4}-\d{2}-\d+-\d+$/);
  await expect(card.locator('a.pb-open').last()).toHaveAttribute('href', /^\/quiz\/physics\/\d+\/\d{4}-\d{2}\/\d+\.html$/);
  // a topic chip filters, and the subject stays in the URL
  const chip = card.locator('a.tag-chip--topic').first();
  await expect(chip).toHaveAttribute('href', /^problems\.html\?subject=physics&topic=/);
  await chip.click();
  await expect.poll(() => new URL(page.url()).searchParams.get('topic')).toBeTruthy();
  expect(new URL(page.url()).searchParams.get('subject')).toBe('physics');
  // the math page is still math
  await page.goto(`${base}/problems.html?topic=linear-eq`);
  await expect(page.locator('#subjectSwitch a[data-subject="math"]')).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('.pb-card').first().locator('a.pb-open')).toHaveCount(2);
  // physics quiz from the current results
  await page.goto(`${base}/problems.html?subject=physics&grade=9`);
  await expect(page.locator('#makeQuiz')).toBeEnabled();
  await page.locator('#makeQuiz').click();
  await page.waitForURL(/random-quiz\.html\?subject=physics/);
  expect(errors).toEqual([]);
});

test('old quiz.html links still work', async ({ page }) => {
  await page.goto(`${base}/quiz.html?class=9&year=2024-25&number=3`);
  await expect(page.locator('#mode-selection .mode-btn').first()).toBeEnabled();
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

test('simulation asks before an answer is changed, unless told not to', async ({ page }) => {
  await page.goto(`${base}/quiz/9/2024-25/3.html`);
  await page.locator('#mode-selection .mode-btn').nth(1).click();
  const q1 = page.locator('#quizForm > fieldset').first();
  const opt = j => q1.locator(`label.option-chip[data-index="${j}"]`);
  const checked = () => q1.evaluate(fs => fs.querySelector('input:checked')?.value ?? null);
  const dialog = page.locator('.ans-change');
  await opt(0).click();
  await expect(dialog).toHaveCount(0);            // the first answer: no question
  await opt(1).click();
  await expect(dialog).toContainText('1-ე ამოცანაში მონიშნული გაქვს ა');
  await page.locator('.ans-change-no').click();
  expect(await checked()).toBe('0');
  await opt(1).click();
  await page.keyboard.press('Escape');
  expect(await checked()).toBe('0');
  await opt(1).focus();
  await page.keyboard.press(' ');                 // the Space's keyup must not press a dialog button
  await expect(dialog).toBeVisible();
  await page.locator('.ans-change-yes').click();
  expect(await checked()).toBe('1');
  await expect(opt(1)).toHaveClass(/selected/);
  await opt(2).click();
  await page.locator('.ans-change-skip input').check();
  await page.locator('.ans-change-yes').click();
  await opt(3).click();                           // "აღარ მკითხო": changes go straight through
  await expect(dialog).toHaveCount(0);
  expect(await checked()).toBe('3');
});

test('standard mode never asks about changing an answer', async ({ page }) => {
  await page.goto(`${base}/quiz/9/2024-25/3.html`);
  await page.locator('#mode-selection .mode-btn').first().click();
  const q1 = page.locator('#quizForm > fieldset').first();
  await q1.locator('label.option-chip').nth(0).click();
  await q1.locator('label.option-chip').nth(1).click();
  await expect(page.locator('.ans-change')).toHaveCount(0);
});

test('mistakes keep math and physics separate when retrying and saving answers', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('login-gate', 'off'));
  const errors = watchErrors(page);
  await page.route('**/auth.js?*', route => route.fulfill({
    contentType: 'application/javascript',
    body: 'window.QuizAuth = { ready: Promise.resolve(), isLoggedIn: () => true, onChange() {} };'
  }));
  await page.route('**/cloud.js?*', route => route.fulfill({
    contentType: 'application/javascript',
    body: `window.QuizCloud = {
      recordAttempt() {},
      fetchAll: async () => [
        { subject: 'physics', problem_id: 'physics-8-2025-26-2-1', attempts: 1, last_attempt_at: '2026-01-02' },
        { subject: 'math', problem_id: '7-2025-26-2-1', attempts: 2, last_attempt_at: '2026-01-01' }
      ]
    };`
  }));
  await page.goto(`${base}/mistakes.html`);
  await expect(page.locator('.mistake')).toHaveCount(2);
  await page.locator('.acc-toolbar button').filter({ hasText: 'ფიზიკა' }).click();
  await expect(page).toHaveURL(`${base}/random-quiz.html?subject=physics`);
  await expect(page.locator('#quizForm fieldset')).toHaveCount(1);
  await page.locator('#quizForm label').first().click();
  expect(await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('problem-progress')))))
    .toEqual(['physics-8-2025-26-2-1']);
  await page.locator('#quiz-info-container a').click();
  await expect(page).toHaveURL(`${base}/mistakes.html`);
  await page.locator('.mistake').last().locator('button').click();
  await expect(page).toHaveURL(`${base}/random-quiz.html`);
  await expect(page.locator('#quizForm fieldset')).toHaveCount(1);
  await page.goto(`${base}/random-quiz.html?subject=physics`);
  await expect(page.locator('#error-container')).toBeVisible();
  await expect(page.locator('#quizForm fieldset')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('broken practice storage shows the recovery message', async ({ page }) => {
  const errors = watchErrors(page);
  await page.addInitScript(() => sessionStorage.setItem('randomQuizData', '['));
  await page.goto(`${base}/random-quiz.html`);
  await expect(page.locator('#error-container')).toBeVisible();
  expect(errors).toEqual([]);
});
