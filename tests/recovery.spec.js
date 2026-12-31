// Offline browser checks. Load the site's real HTML and scripts without contacting login, analytics or CDNs.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(__dirname, '..');
const base = 'http://127.0.0.1';
const quiz = '/quiz/9/2024-25/3.html';

test.beforeEach(async ({ page }) => {
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== base || url.pathname.startsWith('/_vercel/')) return route.abort();
    const file = path.resolve(root, '.' + decodeURIComponent(url.pathname));
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) return route.fulfill({ status: 404 });
    return route.fulfill({ path: file });
  });
  await page.addInitScript(() => { try { localStorage.setItem('login-gate', 'off'); } catch {} });
});

test('grade 12 random quizzes include numbers 6 and 7 and reject fractional sizes', async ({ page }) => {
  await page.goto(base + '/random-quiz-generator.html');
  await page.locator('input[name=class][value="12"]').check();
  await expect(page.locator('input[name=quiz]:enabled')).toHaveCount(7);
  await page.locator('input[name=class][value="7"]').uncheck();
  await page.locator('.select-all-btn').last().click();
  await page.locator('input[name=quiz][value="7"]').check();
  await page.locator('#problemCount').fill('1.5');
  await page.locator('.generate-btn').click();
  await expect(page.locator('#errorMessage')).toBeVisible();
  await page.locator('#problemCount').fill('2');
  await page.locator('.generate-btn').click();
  await expect(page).toHaveURL(base + '/random-quiz.html');
  await page.locator('.mode-btn').first().click();
  await expect(page.locator('#quizForm fieldset')).toHaveCount(2);
  expect(await page.evaluate(() => window.quizData.every(p => p.origin.class === '12' && p.origin.quiz === '7'))).toBe(true);
  await page.goto(base + '/random-quiz-generator.html?subject=physics');
  await expect(page.locator('input[name=quiz]')).toHaveCount(5);
});

test('a simulation resumes across link formats and can only be graded once', async ({ page }) => {
  await page.goto(base + '/quiz.html?year=2024-25&number=3&class=9');
  await page.locator('.mode-btn').last().click();
  await page.locator('#quizForm label').first().click();
  await page.goto(base + quiz);
  const first = page.locator('#quizForm fieldset').first();
  await expect(first.locator('input:checked')).toHaveValue('0');
  await page.evaluate(() => { window.QuizCloud.recordAttempt = () => { window.saved = (window.saved || 0) + 1; }; });
  await page.locator('#quizForm button[type=submit]').click();
  await first.locator('label').nth(1).click();
  await page.evaluate(() => document.querySelector('#quizForm').requestSubmit());
  await expect(first.locator('input:checked')).toHaveValue('0');
  expect(await page.evaluate(() => window.saved)).toBe(1);
  await expect(page.locator('#floating-timer')).toHaveCount(0);
});

test('older browsers: pages load and each quiz keeps its own simulation', async ({ page }) => {
  await page.addInitScript(() => { delete URLSearchParams.prototype.size; delete Object.hasOwn; });
  await page.goto(base + quiz);
  await page.locator('.mode-btn').last().click();
  await page.locator('#quizForm label').first().click();
  await page.goto(base + '/quiz/7/2024-25/1.html');
  await expect(page.locator('.mode-btn').first()).toBeEnabled();
  await expect(page.locator('#quizForm')).toBeHidden();
  await page.goto(base + quiz);
  await expect(page.locator('#quizForm fieldset').first().locator('input:checked')).toHaveValue('0');
});

test('blocked local storage still allows answering and finishing a quiz', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', {
    get() { throw new DOMException('blocked', 'SecurityError'); },
  }));
  await page.goto(base + quiz);
  await page.locator('.mode-btn').first().click();
  await page.locator('#quizForm label').first().click();
  await page.locator('#quizForm button[type=submit]').click();
  await expect(page.locator('#result strong')).toContainText('/ 25');
});

test('an incomplete saved quiz displays the recovery message', async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem('randomQuizConfig', '{"subject":"math"}');
    sessionStorage.setItem('randomQuizData', '[null]');
  });
  await page.goto(base + '/random-quiz.html');
  await expect(page.locator('#error-container')).toBeVisible();
  await expect(page.locator('#mode-selection')).toBeHidden();
});

test('comparisons stay visible in generated previews, questions and solutions', async ({ page }) => {
  await page.goto(base + '/quiz/8/2018-19/1.html');
  await expect(page.locator('.quiz-static li').nth(8)).toContainText('$4<a<5$');
  await page.locator('.mode-btn').first().click();
  const fieldset = page.locator('#quizForm fieldset').nth(8);
  await expect(fieldset.locator('legend')).toContainText('$4<a<5$');
  await expect(fieldset.locator('.solution-body')).toContainText('$1<a-3<2$');
});

test('teacher preview preserves typed comparisons, renumbers and recovers from failed export', async ({ page }) => {
  await page.goto(base + '/teacher-tool.html');
  for (const question of ['first', '$a<b$ and $c>d$']) {
    await page.locator('#questionInput').fill(question);
    await expect(page.locator('#live-preview')).toHaveText(question);
    await page.locator('.add-btn').click();
  }
  await page.locator('.delete-btn').first().click();
  await expect(page.locator('.test-question')).toHaveText('1. $a<b$ and $c>d$');
  page.once('dialog', dialog => dialog.dismiss());
  await page.locator('.download-btn').click();
  await expect(page.locator('.download-btn')).toBeEnabled();
  await expect(page.locator('.delete-btn')).toBeVisible();
});
