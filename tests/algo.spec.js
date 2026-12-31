// @ts-check
/*
 * Informatics extras: solved problems (ticks + Codeforces, informatics-progress.js), the topic map on /informatics, and
 * the algorithm lab (algo.html + algo.js). The Codeforces API is faked (page.route), so nothing leaves the machine.
 *
 *     npx playwright test tests/algo.spec.js --project=chromium --reporter=list
 */
import { test, expect } from '@playwright/test';
import http from 'http';
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(__dirname, '..');
const infoRows = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/informatics-theory.json'), 'utf8'));
function progressText(topic, solved) {
  const row = infoRows.find(r => r.id === topic);
  return `${solved}/${row.practice.length + row.exercises.length}`;
}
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
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('login-gate', 'off'));
  // a made-up Codeforces account: "The Lakes" (1829E, on the BFS page) accepted, another one only tried
  await page.route('https://codeforces.com/api/**', route => {
    const handle = new URL(route.request().url()).searchParams.get('handle');
    if (handle !== 'student1') return route.fulfill({ status: 400, contentType: 'application/json', body: JSON.stringify({ status: 'FAILED', comment: `handle: User with handle ${handle} not found` }) });
    return route.fulfill({ contentType: 'application/json', body: JSON.stringify({ status: 'OK', result: [
      { verdict: 'OK', problem: { contestId: 1829, index: 'E' } },
      { verdict: 'WRONG_ANSWER', problem: { contestId: 520, index: 'B' } },
    ] }) });
  });
});

function watchErrors(page) {
  const errors = [];
  // status=2152398850: Firefox cancelled a font download because the test left the page (NS_BINDING_ABORTED)
  page.on('console', m => { if (m.type() === 'error' && !/_vercel|downloadable font: download failed.*status=2152398850|supabase|Failed to load resource/i.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push(String(e)));
  return errors;
}
const noSideways = page => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);

// ================================================================ progress
test('topic page: tick by hand, Codeforces ticks by itself, the list counts both', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto(`${base}/informatics.html?topic=bfs`);
  const items = page.locator('.inf-practice li');
  await expect(items).toHaveCount(infoRows.find(r => r.id === 'bfs').practice.length);
  // CSES "Labyrinth" by hand
  const cses = items.filter({ hasText: 'Labyrinth' });
  await cses.locator('.inf-tick').click();
  await expect(cses.locator('.inf-tick')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.inf-solved-pill')).toContainText(progressText('bfs', 1));
  // a wrong handle says so
  await page.locator('#infCf').fill('nobody_here');
  await page.locator('.inf-cf-form button').click();
  await expect(page.locator('.inf-cf-state.is-error')).toContainText('ვერ მოიძებნა');
  await page.locator('[data-cf="off"]').click();
  // the right one ticks 1829E and only that
  await page.locator('#infCf').fill('student1');
  await page.locator('.inf-cf-form button').click();
  const lakes = items.filter({ hasText: 'The Lakes' });
  await expect(lakes.locator('.inf-tick')).toHaveClass(/is-auto/);
  await expect(items.filter({ hasText: 'Two Buttons' }).locator('.inf-tick')).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('.inf-solved-pill')).toContainText(progressText('bfs', 2));
  // the list: opened + two solved on the BFS card, totals at the top
  await page.goto(`${base}/informatics.html?view=list`);
  const card = page.locator('a.th-topic[data-id="bfs"]');
  await expect(card).toHaveClass(/is-read/);
  await expect(card.locator('small')).toContainText(progressText('bfs', 2));
  await expect(page.locator('.inf-totals')).toContainText(`1/${infoRows.length} თემა`);
  expect(errors).toEqual([]);
});

// ================================================================ map
for (const [device, width, height] of [['mobile', 390, 844], ['desktop', 1280, 900]]) {
  test(`map (${device}): every topic under its prerequisites, hover traces the chain`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    const errors = watchErrors(page);
    await page.addInitScript(() => localStorage.setItem('inf-read', JSON.stringify({ 'input-output': 1, variables: 1 })));
    await page.goto(`${base}/informatics.html?view=map`);
    await expect(page.locator('.inf-node')).toHaveCount(infoRows.length);
    const tops = await page.locator('.inf-node').evaluateAll(ns => Object.fromEntries(ns.map(n => [n.dataset.id, n.offsetTop])));
    for (const r of infoRows) for (const p of r.pre) expect(tops[r.id], `${r.id} below ${p}`).toBeGreaterThan(tops[p]);
    // no two cards on top of each other
    const boxes = await page.locator('.inf-node').evaluateAll(ns => ns.map(n => [n.offsetLeft, n.offsetTop, n.offsetWidth, n.offsetHeight]));
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
      const [a, b] = [boxes[i], boxes[j]];
      expect(a[0] + a[2] <= b[0] || b[0] + b[2] <= a[0] || a[1] + a[3] <= b[1] || b[1] + b[3] <= a[1]).toBe(true);
    }
    await expect(page.locator('.inf-node[data-id="conditions"]')).toHaveAttribute('data-status', 'next');
    await expect(page.locator('.inf-node[data-id="variables"]')).toHaveAttribute('data-status', 'read');
    expect(await noSideways(page)).toBe(true);
    if (device === 'desktop') {
      await page.locator('.inf-node[data-id="dijkstra"]').hover();
      await expect(page.locator('.inf-map')).toHaveClass(/is-tracing/);
      await expect(page.locator('.inf-node[data-id="queue"]')).toHaveClass(/is-on/);
      await expect(page.locator('.inf-node[data-id="knapsack"]')).not.toHaveClass(/is-on/);
    }
    // the switch remembers the view
    await page.locator('.inf-views [data-view="list"]').click();
    await expect(page.locator('a.th-topic')).toHaveCount(infoRows.length);
    await page.goto(`${base}/informatics.html`);
    await expect(page.locator('a.th-topic')).toHaveCount(infoRows.length);
    expect(errors).toEqual([]);
  });
}

// ================================================================ the lab: algorithms
test('lab: the algorithms give the right answers', async ({ page }) => {
  await page.goto(`${base}/algo.html?sim=graph-bfs`);
  await page.waitForFunction(() => window.AlgoLab);
  const r = await page.evaluate(() => {
    const { runGraph, knapFrames, lcsFrames } = window.AlgoLab;
    // the example graph (algo.js GRAPH_DEFAULT): 1-2:4 1-3:2 2-4:5 3-4:8 3-8:3 2-5:10 4-5:2 4-6:6 8-6:1 6-7:3 5-7:4
    const E = [[0, 1, 4], [0, 2, 2], [1, 3, 5], [2, 3, 8], [2, 7, 3], [1, 4, 10], [3, 4, 2], [3, 5, 6], [7, 5, 1], [5, 6, 3], [4, 6, 4]];
    const adj = Array.from({ length: 8 }, () => []);
    E.forEach(([a, b, w]) => { adj[a].push({ v: b, w }); adj[b].push({ v: a, w }); });
    adj.forEach(l => l.sort((x, y) => x.v - y.v));
    const L = u => String(u + 1), last = f => f[f.length - 1];
    const bfs = last(runGraph('bfs', 8, adj, 0, 6, L)), dij = last(runGraph('dijkstra', 8, adj, 0, 6, L));
    const dfs = last(runGraph('dfs', 8, adj, 0, 6, L)), all = last(runGraph('bfs', 8, adj, 0, -1, L));
    const k = last(knapFrames({ cap: 7, items: [[1, 1], [3, 4], [4, 5], [5, 7]] }));
    const l = last(lcsFrames({ a: 'ABCBDAB', b: 'BDCABA' }));
    return { bfsD: bfs.d[6], bfsPath: bfs.path, dijD: dij.d[6], dijPath: dij.path, dfsEnd: dfs.path[dfs.path.length - 1],
      allD: all.d, knap: k.dp[4][7], take: k.take, lcs: l.dp[7][6], letters: l.letters.join('') };
  });
  expect(r.bfsD).toBe(3);
  expect(r.bfsPath).toEqual([0, 1, 4, 6]);
  expect(r.dijD).toBe(9);
  expect(r.dijPath).toEqual([0, 2, 7, 5, 6]);
  expect(r.dfsEnd).toBe(6);
  expect(r.allD).toEqual([0, 1, 1, 2, 2, 3, 3, 2]);
  expect(r.knap).toBe(9);
  expect(r.take).toEqual([2, 3]);
  expect(r.lcs).toBe(4);
  expect(r.letters).toHaveLength(4);
});

// ================================================================ the lab: pages
for (const [device, width, height] of [['mobile', 390, 844], ['desktop', 1280, 900]]) {
  test.describe(`lab (${device})`, () => {
    test.use({ viewport: { width, height } });

    test('graph: build a graph by clicking, run BFS to the end', async ({ page }) => {
      const errors = watchErrors(page);
      await page.goto(`${base}/algo.html?sim=graph-bfs`);
      await page.locator('[data-act="clear"]').click();
      await expect(page.locator('.al-v')).toHaveCount(0);
      const svg = page.locator('.al-graph');
      const b = await svg.boundingBox();
      if (!b) throw new Error('no board');
      // three vertices (the "clear" button switched to the vertex tool), then edges 1–2 and 2–3
      for (const [fx, fy] of [[.2, .5], [.5, .3], [.8, .6]]) await page.mouse.click(b.x + b.width * fx, b.y + b.height * fy);
      await expect(page.locator('.al-v')).toHaveCount(3);
      await page.locator('[data-tool="edge"]').click();
      const centre = async v => { const c = await page.locator(`.al-v[data-v="${v}"] circle`).last().boundingBox(); return [c.x + c.width / 2, c.y + c.height / 2]; };
      for (const [a, c] of [[0, 1], [1, 2]]) {
        await page.mouse.click(...await centre(a));
        await page.mouse.click(...await centre(c));
      }
      await expect(page.locator('.al-graph line')).toHaveCount(2);
      await page.locator('#alSpeed').selectOption('10');
      await page.locator('#alPlay').click();
      await expect(page.locator('#alSay')).toContainText('რიგი დაცარიელდა', { timeout: 8000 });
      await expect(page.locator('.al-v[data-v="2"] .al-d')).toHaveText('2');
      // step back works
      await page.locator('#alBack1').click();
      await expect(page.locator('#alCount')).not.toContainText(/^(\d+) \/ \1$/);
      expect(await noSideways(page)).toBe(true);
      expect(errors).toEqual([]);
    });

    test('maze: a new maze, Dijkstra reaches the target', async ({ page }) => {
      const errors = watchErrors(page);
      await page.goto(`${base}/algo.html?sim=maze`);
      await page.locator('[data-act="maze"]').click();
      await page.locator('#alAlg').selectOption('dijkstra');
      await expect(page.locator('#alTitle')).toContainText('დეიქსტრა');
      await page.evaluate(() => { const p = window.AlgoLab.player; p.show(p.frames.length - 1); });
      await expect(page.locator('#alSay')).toContainText('მივედით');
      await expect(page.locator('.al-route')).toHaveCount(1);
      expect(await noSideways(page)).toBe(true);
      expect(errors).toEqual([]);
    });

    test('dp: knapsack and LCS tables, a click on a cell shows how it was computed', async ({ page }) => {
      const errors = watchErrors(page);
      await page.goto(`${base}/algo.html?sim=knapsack`);
      await page.evaluate(() => { const p = window.AlgoLab.player; p.show(p.frames.length - 1); });
      await expect(page.locator('.al-answer')).toContainText('2');
      await page.locator('td[data-i="3"][data-j="7"]').click();
      await expect(page.locator('td.is-cur')).toHaveAttribute('data-i', '3');
      await expect(page.locator('#alSay')).toContainText('dp[3][7]');
      await expect(page.locator('.al-arrows path:not(marker path)')).toHaveCount(2);
      // a heavier capacity → a wider table
      await page.locator('#alCap').fill('10');
      await expect(page.locator('.al-dp thead th')).toHaveCount(12);
      // LCS from the picker
      await page.locator('#alPickOpen').click();
      await page.locator('[data-sim="lcs"]').click();
      await expect(page).toHaveURL(/sim=lcs/);
      await page.locator('#alA').fill('KOMAROVI');
      await page.locator('#alB').fill('OLYMPIAD');
      await page.evaluate(() => { const p = window.AlgoLab.player; p.show(p.frames.length - 1); });
      await expect(page.locator('.al-answer b')).toHaveText(/^[A-Z]{3}$/);   // OMA (OMI is as long)
      expect(await noSideways(page)).toBe(true);
      expect(errors).toEqual([]);
    });
  });
}

test('the lab is linked from /informatics and the topic pages', async ({ page }) => {
  await page.goto(`${base}/informatics.html`);
  await expect(page.locator('.inf-cta a[href="algo.html"]')).toBeVisible();
  await expect(page.locator('.inf-lab-tile')).toHaveCount(5);
  // the hero's main button starts at the introduction (number 00) ...
  await expect(page.locator('#infGo')).toHaveAttribute('href', /getting-started/);
  await expect(page.locator('a.th-topic[data-id="getting-started"] .inf-num')).toHaveText('00');
  await expect(page.locator('a.th-topic[data-id="input-output"] .inf-num')).toHaveText('01');
  // ... but a student who has already begun is not sent back to it
  await page.evaluate(() => localStorage.setItem('inf-read', JSON.stringify({ 'input-output': 1 })));
  await page.reload();
  await expect(page.locator('#infGo')).toHaveAttribute('href', /variables/);
  await page.goto(`${base}/informatics.html?topic=dijkstra`);
  await expect(page.locator('.inf-lab-btn')).toHaveAttribute('href', 'algo.html?sim=graph-dijkstra');
  await page.locator('.inf-lab-btn').click();
  await expect(page.locator('#alTitle')).toContainText('დეიქსტრა');
  await expect(page.locator('#alTheory a')).toHaveAttribute('href', '/informatics/dijkstra.html');
});

test('lesson search, opening a found lesson and remembered map view', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${base}/informatics.html`);
  const search = page.getByRole('searchbox');
  await search.fill('binary search');
  await expect(page.locator('.th-topic:visible')).toHaveCount(1);
  await search.fill('Labyrinth');
  await expect(page.locator('.th-topic:visible')).toHaveAttribute('data-id', 'bfs');
  await search.fill('zzzzxyz');
  await expect(page.locator('.inf-search [role=status]')).toContainText('ვერ მოიძებნა');
  await search.fill('მოძრავი ფანჯარა');
  await page.locator('.th-topic:visible').click();
  await expect(page).toHaveURL(/informatics\/sliding-window\.html$/);
  await expect(page.locator('.th-draft')).toHaveCount(0);
  await expect(page.locator('.inf-exercise')).toHaveCount(2);
  await page.goto(`${base}/informatics.html`);
  await page.locator('[data-view=map]').click();
  await page.goto(`${base}/informatics.html`);
  await expect(page.locator('[data-view=map]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.inf-node')).toHaveCount(infoRows.length);
  expect(await noSideways(page)).toBe(true);
});

test('inline practice grades integers, explains answers and keeps progress on reload', async ({ page }) => {
  await page.goto(`${base}/informatics/input-output.html`);
  const first = page.locator('.inf-exercise').first();
  const answer = first.locator('input');
  for (const value of ['abc', '5', '-5.1']) {
    await answer.fill(value);
    await answer.press('Enter');
    await expect(first.locator('[role=status]')).not.toBeEmpty();
    await expect(page.locator('.inf-solved-pill')).toBeHidden();
  }
  await answer.fill('−5');
  await answer.press('Enter');
  await expect(first.locator('details')).toHaveAttribute('open', '');
  await expect(page.locator('.inf-solved-pill')).toContainText(progressText('input-output', 1));
  await page.reload();
  await expect(answer).toHaveValue('-5');
  await expect(page.locator('.inf-solved-pill')).toContainText(progressText('input-output', 1));
  await page.goto(`${base}/informatics.html`);
  await expect(page.locator('.th-topic[data-id=input-output]')).toContainText(progressText('input-output', 1));
});

test('disconnecting a Codeforces handle ignores its pending response', async ({ page }) => {
  let release;
  const delayed = new Promise(resolve => { release = resolve; });
  await page.route('https://codeforces.com/api/**handle=old', async route => {
    await delayed;
    await route.fulfill({ json: { status: 'OK', result: [] } });
  });
  await page.goto(`${base}/informatics.html?topic=bfs`);
  await page.locator('#infCf').fill('old');
  await page.locator('.inf-cf-form button').click();
  await expect(page.locator('[data-cf=sync]')).toBeDisabled();
  await page.locator('[data-cf=off]').click();
  await page.locator('#infCf').fill('student1');
  await page.locator('.inf-cf-form button').click();
  const response = page.waitForResponse(r => r.url().endsWith('handle=old'));
  release();
  await (await response).finished();
  await expect(page.locator('.inf-solved-pill')).toContainText(progressText('bfs', 1));
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('inf-cf-solved')).handle)).toBe('student1');
});

test('new Codeforces exercises sync on the new lessons', async ({ page }) => {
  await page.route('https://codeforces.com/api/**', route => route.fulfill({
    json: { status: 'OK', result: [
      { verdict: 'OK', problem: { contestId: 510, index: 'C' } },
      { verdict: 'WRONG_ANSWER', problem: { contestId: 1385, index: 'E' } },
    ] }
  }));
  await page.goto(`${base}/informatics/topological-sort.html`);
  await page.locator('#infCf').fill('student1');
  await page.locator('.inf-cf-form button').click();
  await expect(page.locator('[data-key="cf:510C"] .inf-tick')).toHaveClass(/is-auto/);
  await expect(page.locator('[data-key="cf:1385E"] .inf-tick')).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('.inf-solved-pill')).toContainText(progressText('topological-sort', 1));
});
