// @ts-check
/*
 * Physics lab (lab.html) in a real browser: every built simulation opens, runs and redraws with no console errors on a
 * desktop (1440 px) and a phone (390 px); the picker lists the whole catalogue; a few results are checked against
 * the formulas (fall time, range, momentum, the loop's minimum height, heat balance, gas laws, Carnot efficiency,
 * Ohm's law in the circuit builder, the Wheatstone bridge, C = εε₀S/d, RC charging, the field's work, charge conservation,
 * the field of a wire and a loop, the Lorentz circle, the Ampère force, induction and self-induction).
 *
 *     npx playwright test tests/lab.spec.js --project=chromium --reporter=list
 *
 * It serves the repo itself on 127.0.0.1.
 */
import { test, expect } from '@playwright/test';
import http from 'http';
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(__dirname, '..');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp' };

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

function watchErrors(page) {
  const errors = [];
  // status=2152398850: Firefox cancelled a font download because the test left the page (NS_BINDING_ABORTED)
  page.on('console', m => { if (m.type() === 'error' && !/_vercel|downloadable font: download failed.*status=2152398850|Failed to load resource/i.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push(String(e)));
  return errors;
}

/** Run a simulation with the given parameters (in sim seconds) until it stops or `max` seconds pass; returns the state. */
async function run(page, id, params, max = 60) {
  await page.goto(`${base}/lab.html?sim=${id}`);
  await page.waitForFunction(() => window.Lab && window.Lab.app.s);
  return page.evaluate(([params, max]) => {
    const app = window.Lab.app;
    Object.assign(app.p, params); app.reset();
    const ts = app.timeScale();
    for (let t = 0; t < max && !app.s.done; t += .5) app.advance(.5 / ts);
    return JSON.parse(JSON.stringify(app.s));
  }, [params, max]);
}

for (const vp of [{ name: 'desktop', width: 1440, height: 900 }, { name: 'phone', width: 390, height: 844 }]) {
  test(`every simulation runs (${vp.name})`, async ({ page }) => {
    await page.setViewportSize(vp);
    const errors = watchErrors(page);
    await page.goto(`${base}/lab.html`);
    await page.waitForFunction(() => window.Lab && window.Lab.app.s);
    const ids = await page.evaluate(() => Object.keys(window.Lab.sims));
    expect(ids.length).toBeGreaterThanOrEqual(43);
    for (const id of ids) {
      await page.goto(`${base}/lab.html?sim=${id}`);
      await page.waitForFunction(() => window.Lab && window.Lab.app.s);
      // every option of every select, so each mode draws at least once
      const modes = await page.evaluate(() => window.Lab.app.sim.params.filter(q => q.type === 'select').map(q => [q.id, q.options.map(o => o[0])]));
      const combos = [{}].concat(...modes.map(([k, vals]) => vals.map(v => ({ [k]: v }))));
      for (const c of combos) {
        await page.evaluate(c => { const app = window.Lab.app; Object.assign(app.p, c); app.reset(); app.advance(1.2); app.refresh(); app.advance(1.2); app.refresh(); }, c);
      }
      await page.evaluate(() => localStorage.clear());
      // nothing sideways off the screen
      const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(over, id).toBeLessThanOrEqual(0);
      expect(errors, id).toEqual([]);
    }
  });
}

test('the picker lists the whole catalogue and opens a simulation', async ({ page }) => {
  await page.goto(`${base}/lab.html?sim=free-fall`);
  await page.click('#labPickOpen');
  await expect(page.locator('.lab-pick-item')).toHaveCount(43);
  await page.locator('button.lab-pick-item', { hasText: 'დაჯახებები' }).click();
  await expect(page).toHaveURL(/sim=collisions/);
  await expect(page.locator('#labTitle')).toHaveText('დაჯახებები');
  await page.click('#labPlay');
  await expect(page.locator('#labPlay')).toHaveText(/პაუზა/);
});

test('results agree with the formulas', async ({ page }) => {
  // free fall from 45 m: t = √(2h/g) = 3,03 s, v = √(2gh) = 29,7 m/s
  let s = await run(page, 'free-fall', { h: 45, v0: 0, g: '9.8', drag: '0' });
  expect(s.t).toBeCloseTo(Math.sqrt(90 / 9.8), 2);
  expect(Math.abs(s.impact)).toBeCloseTo(Math.sqrt(2 * 9.8 * 45), 1);
  // projectile from the ground: L = v²·sin 2α / g
  s = await run(page, 'projectile', { v0: 20, angle: 30, h: 0, g: '10', drag: '0' });
  expect(s.x).toBeCloseTo(400 * Math.sin(Math.PI / 3) / 10, 1);
  // collision: momentum is kept, kinetic energy too when elastic
  s = await run(page, 'collisions', { m1: 1, v1: 3, m2: 2, v2: -1, e: 1 }, 4);
  expect(1 * s.v1 + 2 * s.v2).toBeCloseTo(1, 5);
  expect(s.v1 ** 2 / 2 + 2 * s.v2 ** 2 / 2).toBeCloseTo(4.5 + 1, 4);
  // the loop: just above 2,5R it goes round, just below it leaves the rails
  s = await run(page, 'coaster', { h: 10.4, R: 4, mu: 0 });
  expect(s.free).toBeNull();
  s = await run(page, 'coaster', { h: 9.6, R: 4, mu: 0 });
  expect(s.free).not.toBeNull();
  // connected bodies on a table: a = (m₂ − μm₁)g / (m₁ + m₂)
  await run(page, 'connected', { mode: 'table', m1: 2, m2: 1, mu: .2 }, .1);
  const a = await page.evaluate(() => { const app = window.Lab.app; app.advance(.5); return app.s.v / app.s.t; });
  expect(a).toBeCloseTo((1 - .4) * 9.8 / 3, 3);
});

test('heat results agree with the formulas', async ({ page }) => {
  // 0,2 kg water at 80 °C + 0,5 kg iron at 20 °C: θ = Σcmt / Σcm
  let s = await run(page, 'calorimeter', { mode: 'mix', m1: .2, T1: 80, b2: 'iron', m2: .5, T2: 20 }, 120);
  expect(s.Tf).toBeCloseTo((4200 * .2 * 80 + 460 * .5 * 20) / (4200 * .2 + 460 * .5), 2);
  expect(s.done).toBe(true);
  // 0,1 kg ice at −10 °C into 0,2 kg water at 40 °C: not all of it melts, everything ends at 0 °C
  s = await run(page, 'calorimeter', { mode: 'mix', m1: .2, T1: 40, b2: 'ice', m2: .1, T2: -10 }, 120);
  expect(s.Tf).toBeCloseTo(0, 3);
  const melted = (4200 * .2 * 40 - 2100 * .1 * 10) / 334000;      // kg of ice that melts
  expect(s.b[1].H).toBeCloseTo(melted * 334000, -2);
  // isothermal: halve the volume, the pressure doubles; Q = A
  await page.goto(`${base}/lab.html?sim=gas`);
  await page.waitForFunction(() => window.Lab && window.Lab.app.s);
  const g = await page.evaluate(() => {
    const app = window.Lab.app; Object.assign(app.p, { proc: 'T', nu: .4, M: '28' }); app.reset();
    const p0 = app.s.P; app.p.V = 5; app.advance(8); return { p0, p1: app.s.P, V: app.s.V, A: app.s.A };
  });
  expect(g.V).toBeCloseTo(5, 2);
  expect(g.p1 / g.p0).toBeCloseTo(2, 2);
  expect(g.A).toBeCloseTo(.4 * 8.314 * 300 * Math.log(.5), 0);
  // Carnot cycle: η = 1 − Tc/Th
  await page.goto(`${base}/lab.html?sim=heat-engine`);
  await page.waitForFunction(() => window.Lab && window.Lab.app.s);
  const eta = await page.evaluate(() => { const app = window.Lab.app; Object.assign(app.p, { cyc: 'carnot', Th: 800, Tc: 300 }); app.reset(); return app.sim.readouts(app.s, app.p).find(r => r[0] === 'η')[1]; });
  expect(eta).toBe('62,5');
});

test('electricity results agree with the formulas', async ({ page }) => {
  await page.goto(`${base}/lab.html?sim=circuit`);
  await page.waitForFunction(() => window.Lab && window.Lab.app.s);
  // the ready circuits, solved with r = 0: series 6 / (10 + 20), parallel bulbs 6 / (12 || 12), mixed 6 / (4 + 12 || 6), the balanced bridge
  const c = await page.evaluate(() => {
    const { solve, CIRCUITS } = window.Lab.elec, key = e => e.i + ',' + e.j + e.d, opt = { r: 0, meters: 'ideal' };
    const cur = (name, type) => { const els = CIRCUITS[name](), sol = solve(els, opt), e = els.find(x => x.type === type); return Math.abs(sol.el[key(e)].I); };
    const m = CIRCUITS.meters(), ms = solve(m, opt), volt = Math.abs(ms.el[key(m.find(x => x.type === 'voltmeter'))].U);
    return { series: cur('series', 'ammeter'), parallel: cur('parallel', 'battery'), mixed: cur('mixed', 'battery'), branch: cur('mixed', 'ammeter'), bridge: cur('bridge', 'ammeter'), volt };
  });
  expect(c.series).toBeCloseTo(6 / 30, 3);
  expect(c.parallel).toBeCloseTo(6 / 6, 3);
  expect(c.mixed).toBeCloseTo(6 / 8, 3);
  expect(c.branch).toBeCloseTo(3 / 6, 3);        // the ammeter is in the 6 Ω branch: 3 V across the parallel part
  expect(c.bridge).toBeCloseTo(0, 6);
  expect(c.volt).toBeCloseTo(6 * 10 / 15, 3);   // 10 Ω and 5 Ω in series: U on the 10 Ω
  // the plate capacitor: C = εε₀S/d; cut off from the battery, doubling d doubles U
  await page.goto(`${base}/lab.html?sim=capacitor`);
  await page.waitForFunction(() => window.Lab && window.Lab.app.s);
  const cap = await page.evaluate(() => {
    const app = window.Lab.app, r = () => Object.fromEntries(app.sim.readouts(app.s, app.p, app).map(x => [x[0], x[1]]));
    Object.assign(app.p, { mode: 'plate', S: 200, d: 4, eps: '1', conn: 'battery', U: 100 }); app.reset();
    const a = r(); app.p.conn = 'isolated'; app.sim.onLive(app, 'conn'); app.p.d = 8; app.sim.onLive(app, 'd');
    return { C: a.C, U: a.U, U2: r().U };
  });
  expect(cap.C).toBe('44,3');
  expect(cap.U).toBe('100');
  expect(cap.U2).toBe('200');
  // RC charging: after one τ the capacitor holds 1 − 1/e of the battery's voltage
  const uc = await page.evaluate(() => {
    const app = window.Lab.app; Object.assign(app.p, { mode: 'rc', C: 100, R: 10, Ub: 10 }); app.reset();
    app.advance(1 / app.timeScale()); return app.s.q / 100e-6;
  });
  expect(uc).toBeCloseTo(10 * (1 - Math.exp(-1)), 2);
  // the field's work on the test charge equals its kinetic energy
  await page.goto(`${base}/lab.html?sim=charges`);
  await page.waitForFunction(() => window.Lab && window.Lab.app.s);
  const w = await page.evaluate(() => {
    const app = window.Lab.app; Object.assign(app.p, { preset: 'two', q1: 2, q2: -2 }); app.reset();
    app.advance(.1 / app.timeScale()); const r = Object.fromEntries(app.sim.readouts(app.s, app.p, app).map(x => [x[0], +x[1].replace(',', '.').replace('−', '-')]));
    return r;
  });
  expect(w.v).toBeGreaterThan(0);
  expect(Math.abs(w.A - w.E_k) / w.E_k).toBeLessThan(.01);
  // rubbing and touching: the charges always add up to zero
  await page.goto(`${base}/lab.html?sim=electroscope`);
  await page.waitForFunction(() => window.Lab && window.Lab.app.s);
  const e = await page.evaluate(() => {
    const app = window.Lab.app, rub = app.sim.actions[0], touch = app.sim.actions[2];
    app.p.rod = 'glass'; app.p.ground = false; app.reset(); rub.run(app); rub.run(app); rub.run(app); app.advance(.5); touch.run(app); app.advance(1);
    const s = app.s; return { qr: s.qr, qc: s.qc, qe: s.qe, sum: s.qr + s.qc + s.qe + s.qg, th: s.th };
  });
  expect(e.qc).toBe(-3);
  expect(e.qe).toBeCloseTo(1.5, 6);
  expect(e.sum).toBeCloseTo(0, 9);
  expect(e.th).toBeGreaterThan(5);
});

test('magnetism results agree with the formulas', async ({ page }) => {
  const MU0 = 4e-7 * Math.PI;
  const open = async id => { await page.goto(`${base}/lab.html?sim=${id}`); await page.waitForFunction(() => window.Lab && window.Lab.app.s); };
  const num = x => +String(x).replace(',', '.').replace('−', '-');
  // a straight wire: B = μ₀I/(2πr); a loop's centre: B = μ₀I/(2R)
  await open('mag-field');
  const f = await page.evaluate(() => {
    const app = window.Lab.app, r = () => Object.fromEntries(app.sim.readouts(app.s, app.p, app).map(x => [x[0], x[1]]));
    Object.assign(app.p, { mode: 'wire', I: 10 }); app.data.probe = { x: .03, y: .04 }; app.reset(); const a = r();
    Object.assign(app.p, { mode: 'loop', I: 10, R: 5 }); app.reset(); const b = r();
    return { wire: a.B, loop: b['B_ცენტრში'] };
  });
  expect(num(f.wire)).toBeCloseTo(MU0 * 10 / (2 * Math.PI * .05) * 1e3, 3);
  expect(Math.abs(num(f.loop) / (MU0 * 10 / (2 * .05) * 1e3) - 1)).toBeLessThan(.01);
  // a proton in a field: after one period it is back where it started, at the same speed; in the spectrometer it comes out 2r away
  await open('lorentz');
  const lz = await page.evaluate(() => {
    const app = window.Lab.app; Object.assign(app.p, { mode: 'circle', part: 'proton', v: 10, B: 100, dir: 'in' }); app.reset();
    const T = 2 * Math.PI * 1.673e-27 / (1.602e-19 * .1), r = 1.673e-27 * 1e6 / (1.602e-19 * .1);
    app.advance(T / app.timeScale()); const a = { x: app.s.x / r, y: app.s.y / r, v: Math.hypot(app.s.vx, app.s.vy) };
    Object.assign(app.p, { mode: 'region' }); app.reset(); for (let k = 0; k < 40 && !app.s.done; k++) app.advance(.25);
    return { ...a, out: Math.abs(app.s.y) / r };
  });
  expect(Math.abs(lz.x)).toBeLessThan(.01);
  expect(Math.abs(lz.y)).toBeLessThan(.01);
  expect(lz.v).toBeCloseTo(1e6, -1);
  expect(lz.out).toBeCloseTo(2, 2);
  // the swinging wire settles at tg α = BIl/(mg)
  await open('motor');
  const sw = await page.evaluate(() => { const app = window.Lab.app; Object.assign(app.p, { mode: 'swing', I: 4, B: .3, Lw: 10, m: 20 }); app.reset(); app.advance(15); return app.s.th; });
  expect(sw).toBeCloseTo(Math.atan(.3 * 4 * .1 / (.02 * 9.8)), 3);
  // induction: a rod pulled by a constant force reaches v = FR/(B²l²); after one τ = L/R the coil's current is (U/R)(1 − 1/e)
  await open('induction');
  const ind = await page.evaluate(() => {
    const app = window.Lab.app; Object.assign(app.p, { mode: 'rail', drive: 'force', B: 1, Lr: .5, Rr: 1, mr: .1, Fr: .1 }); app.reset();
    for (let k = 0; k < 40 && !app.s.done; k++) app.advance(.1); const v = app.s.v;
    Object.assign(app.p, { mode: 'self', Ur: 6, Rs: 10, Lh: 2 }); app.reset(); app.sim.actions[0].run(app); app.advance(1 / app.timeScale() * .2);
    return { v, i2: app.s.i2, t: app.s.t - app.s.t0 };
  });
  expect(ind.v).toBeCloseTo(.1 * 1 / .25, 2);
  expect(ind.i2).toBeCloseTo(.6 * (1 - Math.exp(-ind.t / .2)), 4);
  expect(ind.t).toBeCloseTo(.2, 3);
});

test('oscillation and wave results agree with the formulas', async ({ page }) => {
  const open = async id => { await page.goto(`${base}/lab.html?sim=${id}`); await page.waitForFunction(() => window.Lab && window.Lab.app.s); };
  const num = x => +String(x).replace(',', '.').replace('−', '-');
  // pendulum: T = 2π√(l/g) for small angles, about 18% longer at 90°; spring: T = 2π√(m/k); forced at ν₀: A = F₀/(bω₀)
  await open('oscillator');
  const o = await page.evaluate(() => {
    const app = window.Lab.app, T = p => { Object.assign(app.p, p); app.reset(); app.advance(12 / app.timeScale()); return app.s.Tm; };
    const small = T({ mode: 'pendulum', l: 1, g: '9.8', a0: 2, b: 0 }), big = T({ mode: 'pendulum', a0: 90 }), spring = T({ mode: 'spring', m: .5, k: 50, x0: 15, b: 0 });
    Object.assign(app.p, { mode: 'forced', m: .5, k: 50, bf: .3, F0: .5, fd: 10 / (2 * Math.PI) }); app.reset(); app.advance(40);
    return { small, big, spring, amp: app.s.amp };
  });
  const T0 = 2 * Math.PI * Math.sqrt(1 / 9.8);
  expect(o.small / T0).toBeCloseTo(1, 3);
  expect(o.big / T0).toBeCloseTo(1.1803, 2);
  expect(o.spring).toBeCloseTo(2 * Math.PI * Math.sqrt(.01), 3);
  expect(o.amp).toBeCloseTo(.5 / (.3 * 10), 2);
  // a pulse sent at t = 0,5 s is at x = v(t − 0,5) later
  await open('string-waves');
  const peak = await page.evaluate(() => {
    const app = window.Lab.app; Object.assign(app.p, { src: 'pulse', end: 'open', c: 4, A: 25, damp: 0 }); app.reset(); app.advance(1.5 / app.timeScale());
    const y = Array.from(app.s.y); return { x: y.indexOf(Math.max(...y)) * 10 / 240, t: app.s.t };
  });
  expect(Math.abs(peak.x - 4 * (peak.t - .5))).toBeLessThan(.15);
  // Young: fringes Δx = λL/d apart, bright at y = Δx, dark half way
  await open('interference');
  const y = await page.evaluate(() => {
    const app = window.Lab.app, r = () => Object.fromEntries(app.sim.readouts(app.s, app.p, app).map(x => [x[0], x[1]]));
    Object.assign(app.p, { mode: 'young', nm: 600, d: .3, a: 0, D: 1.5 }); app.reset();
    const dx = 600e-9 * 1.5 / .3e-3; app.data.py = dx; const a = r(); app.data.py = dx / 2; const b = r();
    return { dx: a['Δx'], bright: a.I, dark: b.I };
  });
  expect(num(y.dx)).toBeCloseTo(3, 3);
  expect(num(y.bright)).toBeGreaterThan(.99);
  expect(num(y.dark)).toBeLessThan(.01);
  // Doppler: ν = ν₀/(1 ∓ v/c) in front of and behind the source
  await open('doppler');
  const d = await page.evaluate(() => {
    const app = window.Lab.app, at = x => { Object.assign(app.p, { vs: 120, f: 440 }); app.data.ob = { x, y: .01 }; app.reset(); app.advance(1 / app.timeScale()); return app.s.fh; };
    return { front: at(95), back: at(-95) };
  });
  expect(d.front).toBeCloseTo(440 / (1 - 120 / 340), 1);
  expect(d.back).toBeCloseTo(440 / (1 + 120 / 340), 1);
  // LC circuit: T = 2π√(LC)
  await open('lc');
  const lc = await page.evaluate(() => { const app = window.Lab.app; Object.assign(app.p, { C: 10, L: 100, R: 0, U0: 10 }); app.reset(); app.advance(9); return app.s.Tm; });
  expect(lc / (2 * Math.PI * Math.sqrt(.1 * 1e-5))).toBeCloseTo(1, 3);
  // AC: Z = √(R² + (X_L − X_C)²), Z = R at ν₀
  await open('ac');
  const ac = await page.evaluate(() => {
    const app = window.Lab.app, r = () => Object.fromEntries(app.sim.readouts(app.s, app.p, app).map(x => [x[0], x[1]]));
    Object.assign(app.p, { Um: 20, f: 100, R: 20, useL: true, L: 100, useC: true, C: 20 }); app.reset(); const a = r();
    app.p.f = 1 / (2 * Math.PI * Math.sqrt(.1 * 20e-6)); const b = r(); return { Z: a.Z, Z0: b.Z, phi0: b['φ'] };
  });
  expect(num(ac.Z)).toBeCloseTo(Math.hypot(20, 2 * Math.PI * 100 * .1 - 1 / (2 * Math.PI * 100 * 20e-6)), 1);
  expect(num(ac.Z0)).toBeCloseTo(20, 2);
  expect(Math.abs(num(ac.phi0))).toBeLessThan(.01);
  // transformer: U₂ = U₁N₂/N₁, U₁I₁ = U₂I₂; power line: ΔP = (P/U)²r
  await open('transformer');
  const tr = await page.evaluate(() => {
    const app = window.Lab.app, r = () => Object.fromEntries(app.sim.readouts(app.s, app.p, app).map(x => [x[0], x[1]]));
    Object.assign(app.p, { mode: 'single', N1: 1000, N2: 100, U1: 220, Rl: 50 }); app.reset(); const a = r();
    Object.assign(app.p, { mode: 'line', P: 20, Ul: '10000', r: 2 }); app.reset(); const b = r(); return { U2: a.U_2, I1: a.I_1, loss: b['ΔP'] };
  });
  expect(num(tr.U2)).toBeCloseTo(22, 3);
  expect(num(tr.I1)).toBeCloseTo(.044, 4);
  expect(num(tr.loss)).toBeCloseTo((20000 / 10000) ** 2 * 2 / 1000, 4);
});

test('optics results agree with the formulas', async ({ page }) => {
  const open = async id => { await page.goto(`${base}/lab.html?sim=${id}`); await page.waitForFunction(() => window.Lab && window.Lab.app.s); };
  const num = x => +String(x).replace(',', '.').replace('−', '-');
  const read = (id, sets) => page.evaluate(([id, sets]) => {
    const app = window.Lab.app; return sets.map(p => { Object.assign(app.p, p); app.reset(); return Object.fromEntries(app.sim.readouts(app.s, app.p, app).map(x => [x[0], x[1]])); });
  }, [id, sets]);
  // lens and mirror formula: 1/d + 1/f = 1/F (F < 0 for a diverging lens or a convex mirror); a plane mirror: f = −d
  await open('lens');
  const l = await read('lens', [{ mode: 'conv', F: 15, d: 35, h: 6 }, { mode: 'div', F: 15, d: 35 }, { mode: 'concave', F: 10, d: 5 }, { mode: 'plane', d: 20 }]);
  expect(Math.abs(num(l[0].f) - 26.25)).toBeLessThan(.06);
  expect(num(l[0]['Γ'])).toBeCloseTo(.75, 2);
  expect(num(l[1].f)).toBeCloseTo(-10.5, 1);
  expect(num(l[2].f)).toBeCloseTo(-10, 1);
  expect(num(l[2]['Γ'])).toBeCloseTo(2, 2);
  expect(num(l[3].f)).toBeCloseTo(-20, 1);
  // Snell's law, the critical angle, the plate's sideways shift
  await open('refraction');
  const r = await read('refraction', [{ mode: 'boundary', n1: '1', n2: '1.5', a: 40 }, { mode: 'boundary', n1: '1.5', n2: '1', a: 45 }, { mode: 'plate', a: 40, n: 1.5, T: 5 }]);
  const b = Math.asin(Math.sin(40 * Math.PI / 180) / 1.5);
  expect(num(r[0]['β'])).toBeCloseTo(b * 180 / Math.PI, 1);
  expect(r[1]['β']).toBe('—');
  expect(num(r[1]['α_კრ'])).toBeCloseTo(Math.asin(1 / 1.5) * 180 / Math.PI, 1);
  expect(num(r[2]['Δx'])).toBeCloseTo(5 * Math.sin(40 * Math.PI / 180 - b) / Math.cos(b), 2);
  // the prism traced ray: its smallest deviation over all angles is δ_min = 2 arcsin(n sin(φ/2)) − φ
  const pr = await page.evaluate(() => {
    const app = window.Lab.app; let lo = 1e9; Object.assign(app.p, { mode: 'prism', n: 1.5, phi: 60 }); app.reset();
    for (let ai = 20; ai <= 89; ai += .5) { app.p.ai = ai; const row = app.sim.readouts(app.s, app.p, app).find(x => x[0] === 'δ'); const v = +row[1].replace(',', '.'); if (v < lo) lo = v; }
    return lo;
  });
  expect(pr).toBeCloseTo(2 * Math.asin(1.5 * .5) * 180 / Math.PI - 60, 1);
  // shadows by similar triangles
  await open('shadow');
  const s = await read('shadow', [{ mode: 'point', r: 4, a: 30, Ls: 90 }, { mode: 'ext', Rs: 5, r: 4, a: 30, Ls: 90 }]);
  expect(num(s[0]['R_ჩრდ'])).toBeCloseTo(12, 2);
  expect(num(s[1]['R_ჩრდ'])).toBeCloseTo(5 + (4 - 5) * 3, 2);
  expect(num(s[1]['R_ნახ'])).toBeCloseTo((4 + 5) * 3 - 5, 2);
});

test('atom and nucleus results agree with the formulas', async ({ page }) => {
  const open = async id => { await page.goto(`${base}/lab.html?sim=${id}`); await page.waitForFunction(() => window.Lab && window.Lab.app.s); };
  const num = x => +String(x).replace(',', '.').replace('−', '-');
  // photoelectric effect: hν = A + Eₖ, the current stops at U = −Eₖ/e, nothing below the red limit; an electron against a field turns at Eₖ = e|U|
  await open('photoeffect');
  const ph = await page.evaluate(() => {
    const app = window.Lab.app, r = () => Object.fromEntries(app.sim.readouts(app.s, app.p, app).map(x => [x[0], x[1]]));
    Object.assign(app.p, { A: '2.3', lam: 300, I: 100, U: 0 }); app.reset(); const a = r();
    const Ek = 1239.84 / 300 - 2.3; app.p.U = -Ek - .01; const stop = r().I; app.p.U = -Ek + .1; const some = r().I;
    Object.assign(app.p, { A: '4.2', lam: 400, U: 2 }); const none = r().I;
    Object.assign(app.p, { A: '1.9', lam: 500, I: 0, U: -1 }); app.reset(); app.s.el = [{ x: 0, y: .5, E0: .8, dir: 1, lost: false, a: 1 }];
    let xmax = 0; for (let k = 0; k < 600 && app.s.el.length; k++) { app.advance(1 / 120); if (app.s.el[0]) xmax = Math.max(xmax, app.s.el[0].x); }
    return { a, stop, some, none, xmax };
  });
  expect(num(ph.a.E_ფ)).toBeCloseTo(4.133, 2);
  expect(num(ph.a.E_k)).toBeCloseTo(4.133 - 2.3, 2);
  expect(num(ph.a['λ_წ'])).toBeCloseTo(539, -1);
  expect(num(ph.stop)).toBe(0);
  expect(num(ph.some)).toBeGreaterThan(0);
  expect(num(ph.none)).toBe(0);
  expect(ph.xmax).toBeCloseTo(.8, 1);
  // Bohr: 12,09 eV takes hydrogen from n = 1 to n = 3, 11 eV does nothing, 14 eV ionises; 3 → 2 gives the red line 656 nm
  await open('bohr');
  const b = await page.evaluate(() => {
    const app = window.Lab.app, fire = E => { Object.assign(app.p, { mode: 'photon' }); app.reset(); app.s.inc = { E, u: 0 }; app.advance(1.05); return app.s; };
    const up = fire(13.6 - 13.6 / 9).n, stay = fire(11).n, ion = fire(14).last.kind;
    app.reset(); app.s.n = 3; app.s.wait = 0; const rnd = Math.random; Math.random = () => .6; app.advance(1 / 60); Math.random = rnd;
    return { up, stay, ion, red: app.s.last.nm, to: app.s.n };
  });
  expect(b.up).toBe(3);
  expect(b.stay).toBe(1);
  expect(b.ion).toBe('ion');
  expect(b.to).toBe(2);
  expect(b.red).toBeCloseTo(656.5, 0);
  // decay: after one half-life about half of 1600 nuclei are left, after three about an eighth
  await open('decay');
  const d = await page.evaluate(() => {
    const app = window.Lab.app; Object.assign(app.p, { iso: 'i131', N0: '1600' }); app.reset();
    const T = 8.02, ts = app.timeScale(); app.advance(T / ts); const n1 = app.s.N, t1 = app.s.t; app.advance(2 * T / ts); return { n1, t1, n3: app.s.N, t3: app.s.t };
  });
  expect(Math.abs(d.n1 - 1600 * 2 ** (-d.t1 / 8.02))).toBeLessThan(100);
  expect(Math.abs(d.n3 - 1600 * 2 ** (-d.t3 / 8.02))).toBeLessThan(60);
});
