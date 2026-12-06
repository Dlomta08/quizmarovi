/* Physics lab: mechanics simulations (see lab.js for the shape of a simulation). SI units throughout. */
(function () {
  'use strict';
  const L = window.Lab, { fmt, clamp, DEG } = L;
  const reg = L.register;
  const GRAV = [['9.8', 'დედამიწა (9,8 მ/წმ²)'], ['10', 'g = 10 მ/წმ²'], ['1.62', 'მთვარე (1,62 მ/წმ²)'], ['3.71', 'მარსი (3,71 მ/წმ²)'], ['24.8', 'იუპიტერი (24,8 მ/წმ²)']];
  // air resistance as k/m in F/m = −k·v·|v|, chosen by the terminal speed
  const DRAG = [['0', 'არა'], ['30', 'ბურთი (ზღვრული სიჩქარე ≈ 30 მ/წმ)'], ['7', 'ბადმინტონის ბურთულა (≈ 7 მ/წმ)']];
  const dragK = (p, g) => +p.drag ? g / (+p.drag) ** 2 : 0;
  const sgn = x => x > 0 ? 1 : x < 0 ? -1 : 0;
  const F13 = `600 13px "Noto Sans Georgian", sans-serif`;

  /* ===== 1. free fall and vertical throw ===== */
  reg('free-fall', {
    topics: ['free-fall', 'uniform-accel'],
    lead: 'ბურთი ვარდება სიმაღლიდან ან აგდებენ ვერტიკალურად. ყოველ 0,1 წამში მისი მდებარეობა ფერმკრთალი წრით რჩება.',
    try: 'ორჯერ მეტი სიმაღლიდან ვარდნის დრო ორჯერ მეტი არ არის. რამდენჯერ მეტია და რატომ?',
    params: [
      { id: 'h', ka: 'საწყისი სიმაღლე', min: 0, max: 100, step: 1, value: 45, unit: 'მ' },
      { id: 'v0', ka: 'საწყისი სიჩქარე (ზემოთ +)', min: -20, max: 30, step: 1, value: 0, unit: 'მ/წმ' },
      { id: 'g', ka: 'სად ვართ', type: 'select', options: GRAV, value: '9.8' },
      { id: 'drag', ka: 'ჰაერის წინააღმდეგობა', type: 'select', options: DRAG, value: '0' },
    ],
    create: p => ({ t: 0, y: p.h, v: p.v0, marks: [[p.h, p.v0]], nextMark: .1, done: false, top: p.h }),
    step(s, dt, p) {
      const g = +p.g, k = dragK(p, g), a = v => -g - k * v * Math.abs(v);
      const y0 = s.y, v0 = s.v, a0 = a(v0);
      const y = y0 + v0 * dt + a0 * dt * dt / 2, v1 = v0 + a0 * dt, v = v0 + (a0 + a(v1)) / 2 * dt;   // velocity Verlet: exact without drag
      if (y <= 0 && (y0 > 0 || v0 < 0)) { const f = y0 / (y0 - y || 1); s.t += dt * f; s.v = v0 + (v - v0) * f; s.y = 0; s.done = true; s.impact = s.v; return; }
      s.t += dt; s.y = y; s.v = v; s.top = Math.max(s.top, y);
      if (s.t >= s.nextMark - 1e-9) { s.marks.push([s.y, s.v]); s.nextMark += .1; }
    },
    tEnd: p => { const g = +p.g; return (p.v0 + Math.sqrt(p.v0 * p.v0 + 2 * g * p.h)) / g; },
    view(p) {
      const g = +p.g, top = p.h + (p.v0 > 0 ? p.v0 * p.v0 / (2 * g) : 0), H = Math.max(top, 5) * 1.1;
      return { x0: -H * .5, x1: H * .5, y0: -H * .04, y1: H };
    },
    draw(G, s, p) {
      const C = L.C, W = G.vis(), g = +p.g, wT = 28 / G.s, off = 16 / G.s;
      G.ground(W.x0, W.x1);
      if (p.h > 0) G.cliff(-wT * 2.4, -wT * .7, p.h);
      G.yScale(-wT * 3.4, 0, Math.max(s.top, p.h + (p.v0 > 0 ? p.v0 ** 2 / (2 * g) : 0)));
      s.marks.forEach(([y, v]) => G.ball(v > 0 ? -off : off, y, 7, C.ball, .28));
      if (s.top > p.h + .01) { G.line(-off * 3, s.top, off * 3, s.top, C.soft, 1.5, [5, 4]); G.text('h_max', off * 3, s.top, { dx: 6, color: C.soft }); }
      const x = s.done ? off : (s.v > 0 ? -off : off);
      G.ball(x, s.y, 10, C.ball);
      const k = 70 / Math.max(5, Math.abs(p.v0), Math.sqrt(p.v0 * p.v0 + 2 * g * p.h));
      if (Math.abs(s.v) > .05) G.arrow(x + 26 / G.s, s.y, 0, s.v * k, C.vel, 'v');
      G.arrow(x - 26 / G.s, s.y, 0, -36, C.acc, 'g', 2.5);
      if (s.done) G.tag('დაეცა: t = ' + fmt(s.t) + ' წმ, v = ' + fmt(Math.abs(s.impact)) + ' მ/წმ', off, 0, { dx: 24, dy: -24 });
    },
    readouts: s => [['t', fmt(s.t), 'წმ'], ['h', fmt(s.y), 'მ'], ['v', fmt(s.v), 'მ/წმ'], ['h_max', fmt(s.top), 'მ']],
    formula: p => `h = ${fmt(p.h)} ${p.v0 >= 0 ? '+' : '−'} ${fmt(Math.abs(p.v0))}·t − ${fmt(p.g / 2)}·t²` + (+p.drag ? '   (ჰაერის გარეშე)' : ''),
    series: [
      { ka: 'h(t)', unit: 'მ', get: s => s.y },
      { ka: 'v(t)', unit: 'მ/წმ', get: s => s.v },
    ],
  });

  /* ===== 2. projectile: horizontal or at an angle, from a cliff ===== */
  function projPredict(p) {
    const g = +p.g, a = p.angle * DEG, vx = p.v0 * Math.cos(a), vy = p.v0 * Math.sin(a);
    const T = (vy + Math.sqrt(vy * vy + 2 * g * p.h)) / g;
    return { T, L: vx * T, H: p.h + (vy > 0 ? vy * vy / (2 * g) : 0), vx, vy };
  }
  reg('projectile', {
    topics: ['horizontal-launch', 'angled-launch', 'vector-ops'],
    lead: 'ქვემეხი ისვრის ბურთს მოცემული სიჩქარით და კუთხით. ჰორიზონტალური სიჩქარე არ იცვლება, ვერტიკალური კი ისე იცვლება, როგორც თავისუფალი ვარდნისას.',
    try: 'რომელი კუთხით მიფრინავს ყველაზე შორს მიწიდან (h = 0)? შეადარე 30° და 60°. კლდიდან იგივე კუთხე საუკეთესოა?',
    params: [
      { id: 'v0', ka: 'საწყისი სიჩქარე', min: 1, max: 40, step: .5, value: 20, unit: 'მ/წმ' },
      { id: 'angle', ka: 'კუთხე ჰორიზონტთან', min: -45, max: 90, step: 1, value: 45, unit: '°' },
      { id: 'h', ka: 'გასროლის სიმაღლე', min: 0, max: 60, step: 1, value: 0, unit: 'მ' },
      { id: 'g', ka: 'სად ვართ', type: 'select', options: GRAV, value: '9.8' },
      { id: 'drag', ka: 'ჰაერის წინააღმდეგობა', type: 'select', options: DRAG, value: '0' },
      { id: 'parts', ka: 'სიჩქარის მდგენელები', type: 'check', value: true },
    ],
    create(p) {
      const a = p.angle * DEG;
      return { t: 0, x: 0, y: p.h, vx: p.v0 * Math.cos(a), vy: p.v0 * Math.sin(a), path: [[0, p.h]], marks: [], nextMark: .5, top: p.h, done: false };
    },
    step(s, dt, p) {
      const g = +p.g, k = dragK(p, g);
      const acc = (vx, vy) => { const sp = Math.hypot(vx, vy); return [-k * vx * sp, -g - k * vy * sp]; };
      const [ax, ay] = acc(s.vx, s.vy);
      let x = s.x + s.vx * dt + ax * dt * dt / 2, y = s.y + s.vy * dt + ay * dt * dt / 2;
      const [bx, by] = acc(s.vx + ax * dt, s.vy + ay * dt);
      let vx = s.vx + (ax + bx) / 2 * dt, vy = s.vy + (ay + by) / 2 * dt;
      if (y <= 0 && (s.y > 0 || vy < 0)) {
        const f = s.y / (s.y - y || 1); x = s.x + (x - s.x) * f; vx = s.vx + (vx - s.vx) * f; vy = s.vy + (vy - s.vy) * f;
        s.t += dt * f; s.x = x; s.y = 0; s.vx = vx; s.vy = vy; s.done = true; s.path.push([x, 0]); return;
      }
      s.t += dt; s.x = x; s.y = y; s.vx = vx; s.vy = vy; s.top = Math.max(s.top, y);
      const lp = s.path[s.path.length - 1]; if (Math.hypot(x - lp[0], y - lp[1]) > .03) s.path.push([x, y]);
      if (s.t >= s.nextMark - 1e-9) { s.marks.push([x, y]); s.nextMark += .5; }
    },
    tEnd: p => projPredict(p).T,
    view(p, s, app) {
      const pr = projPredict(p), tg = app.data.target, Lx = Math.max(pr.L, tg ? tg.x + 3 : 0, 6), H = Math.max(pr.H, 3);
      return { x0: -Math.max(Lx, H) * .08 - 2, x1: Lx * 1.08, y0: -Math.max(Lx, H) * .04, y1: H * 1.15 };
    },
    draw(G, s, p, app) {
      const C = L.C, W = G.vis(), pr = projPredict(p), ctx = G.ctx, tg = app.data.target;
      G.ground(W.x0, W.x1);
      if (p.h > 0) G.cliff(W.x0 - 1, 0, p.h);
      G.xScale(0, 0, Math.max(pr.L, tg ? tg.x : 0, 4));
      if (tg) {
        const col = tg.hit ? C.ok : C.acc;
        G.line(tg.x - tg.r, 0, tg.x + tg.r, 0, col, 7);
        ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(G.X(tg.x), G.Y(0)); ctx.lineTo(G.X(tg.x), G.Y(0) - 38); ctx.stroke();
        ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(G.X(tg.x), G.Y(0) - 38); ctx.lineTo(G.X(tg.x) + 24, G.Y(0) - 31); ctx.lineTo(G.X(tg.x), G.Y(0) - 24); ctx.fill(); ctx.restore();
      }
      if (+p.drag || s.t === 0) {
        const pts = []; for (let i = 0; i <= 60; i++) { const t = pr.T * i / 60; pts.push([pr.vx * t, p.h + pr.vy * t - p.g * t * t / 2]); }
        G.path(pts, C.ghost, 1.5, [6, 6]);
      }
      G.path(s.path, C.ball, 2.5);
      s.marks.forEach(([x, y]) => G.ball(x, y, 6, C.ball, .3));
      const a = p.angle * DEG, cx = G.X(0), cy = G.Y(p.h);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-a); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.roundRect(-6, -8, 42, 16, 5); ctx.fill(); ctx.restore();
      ctx.save(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(cx, cy + 3, 12, Math.PI, 0); ctx.fill(); ctx.restore();
      if (s.done && s.top > p.h + .05) { G.line(0, s.top, s.x, s.top, C.soft, 1, [4, 5]); G.text('H = ' + fmt(s.top) + ' მ', 0, s.top, { dx: 6, dy: -12, color: C.soft }); }
      G.ball(s.x, s.y, 9, C.ball);
      const k = 90 / Math.max(5, p.v0);
      G.arrow(s.x, s.y, s.vx * k, s.vy * k, C.vel, 'v');
      if (p.parts) { G.arrow(s.x, s.y, s.vx * k, 0, C.vel, 'v_x', 1.6); G.arrow(s.x, s.y, 0, s.vy * k, C.vel, 'v_y', 1.6); }
      if (s.done) G.tag('L = ' + fmt(s.x) + ' მ,  t = ' + fmt(s.t) + ' წმ', s.x, 0, { align: 'center', dy: 34 });
    },
    readouts: s => [['t', fmt(s.t), 'წმ'], ['x', fmt(s.x), 'მ'], ['y', fmt(s.y), 'მ'], ['v_x', fmt(s.vx), 'მ/წმ'], ['v_y', fmt(s.vy), 'მ/წმ'], ['v', fmt(Math.hypot(s.vx, s.vy)), 'მ/წმ']],
    formula: p => { const pr = projPredict(p); return `x = ${fmt(pr.vx)}·t,   y = ${fmt(p.h)} ${pr.vy >= 0 ? '+' : '−'} ${fmt(Math.abs(pr.vy))}·t − ${fmt(p.g / 2)}·t²`; },
    series: [
      { ka: 'y(t)', unit: 'მ', get: s => s.y },
      { ka: 'x(t)', unit: 'მ', get: s => s.x },
      { ka: 'v_y(t)', unit: 'მ/წმ', get: s => s.vy },
      { ka: 'v_x(t)', unit: 'მ/წმ', get: s => s.vx },
    ],
    actions: [{
      ka: 'მიზანში სროლა', icon: 'fa-flag', run(app) {
        const pr = projPredict({ ...app.p, v0: 26, angle: 42 });
        app.data.target = { x: Math.round(8 + Math.random() * pr.L * .85), r: 1, hit: false };
        app.reset();
        app.say('შეარჩიე სიჩქარე და კუთხე ისე, რომ ბურთი დროშასთან (' + fmt(app.data.target.x) + ' მ) დაეცეს.');
      },
    }],
    onReset(app) { if (app.data.target) app.data.target.hit = false; },
    onDone(app) {
      const tg = app.data.target; if (!tg) return;
      const d = app.s.x - tg.x; tg.hit = Math.abs(d) <= tg.r;
      app.say(tg.hit ? 'მოარტყი! 🎯 „მიზანში სროლა“ ახალ დროშას დადგამს.' : (d < 0 ? 'ახლოს დაეცა, ' : 'შორს დაეცა, ') + fmt(Math.abs(d)) + ' მ-ით.', tg.hit ? 'ok' : 'bad');
    },
  });

  /* ===== 3. two cars: x(t), v(t), a(t) ===== */
  function drawCar(G, x, y, dir, color, label) {
    const ctx = G.ctx, px = G.X(x), py = G.Y(y), d = dir < 0 ? -1 : 1;
    ctx.save(); ctx.translate(px, py); ctx.scale(d, 1);
    ctx.fillStyle = color; ctx.strokeStyle = L.C.line; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(-26, -24, 52, 15, 5); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-14, -24); ctx.lineTo(-8, -35); ctx.lineTo(10, -35); ctx.lineTo(17, -24); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = L.C.ink; [-15, 15].forEach(wx => { ctx.beginPath(); ctx.arc(wx, -8, 7, 0, 7); ctx.fill(); });
    ctx.scale(d, 1); ctx.fillStyle = '#25272e'; ctx.font = '700 12px "Noto Sans Georgian", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, 0, -16);
    ctx.restore();
  }
  const carX = (p, w, t) => p['x' + w] + p['v' + w] * t + p['a' + w] * t * t / 2;
  reg('two-cars', {
    topics: ['uniform-motion', 'uniform-accel', 'relative-motion', 'average-speed'],
    lead: 'ორი მანქანა ერთ გზაზე. თითოეულს აქვს საწყისი კოორდინატი, სიჩქარე და აჩქარება (მარჯვნივ +). გრაფიკებზე ჩანს x(t), v(t) და a(t).',
    try: 'სად და როდის შეხვდებიან? იპოვე x_A(t) = x_B(t) და შეამოწმე: გრაფიკზე ეს წრფეების გადაკვეთაა.',
    params: [
      { id: 'xA', ka: 'A: საწყისი კოორდინატი', min: -50, max: 150, step: 5, value: 0, unit: 'მ' },
      { id: 'vA', ka: 'A: საწყისი სიჩქარე', min: -20, max: 30, step: 1, value: 4, unit: 'მ/წმ' },
      { id: 'aA', ka: 'A: აჩქარება', min: -4, max: 4, step: .5, value: 1, unit: 'მ/წმ²' },
      { id: 'xB', ka: 'B: საწყისი კოორდინატი', min: -50, max: 150, step: 5, value: 100, unit: 'მ' },
      { id: 'vB', ka: 'B: საწყისი სიჩქარე', min: -20, max: 30, step: 1, value: -6, unit: 'მ/წმ' },
      { id: 'aB', ka: 'B: აჩქარება', min: -4, max: 4, step: .5, value: 0, unit: 'მ/წმ²' },
      { id: 'T', ka: 'დაკვირვების დრო', min: 4, max: 20, step: 1, value: 10, unit: 'წმ' },
    ],
    dt: 2e-3,
    create: p => ({ t: 0, xA: p.xA, xB: p.xB, vA: p.vA, vB: p.vB, meets: [], done: false }),
    step(s, dt, p) {
      const before = s.xA - s.xB;
      s.t = Math.min(p.T, s.t + dt);
      s.xA = carX(p, 'A', s.t); s.xB = carX(p, 'B', s.t); s.vA = p.vA + p.aA * s.t; s.vB = p.vB + p.aB * s.t;
      const after = s.xA - s.xB;
      if (before !== 0 && sgn(before) !== sgn(after)) s.meets.push([s.t, (s.xA + s.xB) / 2]);
      if (s.t >= p.T) s.done = true;
    },
    tEnd: p => p.T,
    view(p) {
      let lo = Infinity, hi = -Infinity;
      for (let i = 0; i <= 40; i++) { const t = p.T * i / 40; ['A', 'B'].forEach(w => { const x = carX(p, w, t); lo = Math.min(lo, x); hi = Math.max(hi, x); }); }
      const span = Math.max(20, hi - lo);
      return { x0: lo - span * .08, x1: hi + span * .08, y0: -span * .12, y1: span * .2 };
    },
    draw(G, s, p) {
      const C = L.C, W = G.vis(), ctx = G.ctx, y0 = G.Y(0);
      ctx.save(); ctx.fillStyle = L.dark ? '#2a2a2f' : '#d9dbe0'; ctx.fillRect(0, y0, ctx.canvas.clientWidth, 58);
      ctx.strokeStyle = L.dark ? '#77777f' : '#fff'; ctx.lineWidth = 3; ctx.setLineDash([18, 16]); ctx.beginPath(); ctx.moveTo(0, y0 + 29); ctx.lineTo(ctx.canvas.clientWidth, y0 + 29); ctx.stroke(); ctx.restore();
      G.xScale(0, W.x0 + (W.x1 - W.x0) * .05, W.x1 - (W.x1 - W.x0) * .05);
      s.meets.forEach(([t, x]) => { G.line(x, 0, x, (W.y1 - W.y0) * .02 + 70 / G.s, C.ok, 2, [4, 4]); G.tag('შეხვდნენ: t = ' + fmt(t) + ' წმ, x = ' + fmt(x) + ' მ', x, 0, { align: 'center', dy: -92 }); });
      const yA = 0, yB = 0;
      drawCar(G, s.xA, yA, s.vA || p.vA, C.ball, 'A');
      drawCar(G, s.xB, yB, s.vB || p.vB, C.ball2, 'B');
      const k = 4;
      G.arrow(s.xA, 0, s.vA * k, 0, C.vel, 'v_A', 2.5); G.ctx.save();
      G.arrow(s.xB, 0, s.vB * k, 0, C.vel, 'v_B', 2.5);
      G.text('A', s.xA, 0, { align: 'center', dy: 46, color: C.ink, font: F13 }); G.text('B', s.xB, 0, { align: 'center', dy: 46, color: C.ink, font: F13 });
    },
    readouts: s => [['t', fmt(s.t), 'წმ'], ['Δx', fmt(Math.abs(s.xB - s.xA)), 'მ'], ['x_A', fmt(s.xA), 'მ'], ['x_B', fmt(s.xB), 'მ'], ['v_A', fmt(s.vA), 'მ/წმ'], ['v_B', fmt(s.vB), 'მ/წმ']],
    formula: p => ['A', 'B'].map(w => `${w}:  x = ${fmt(p['x' + w])} ${p['v' + w] < 0 ? '−' : '+'} ${fmt(Math.abs(p['v' + w]))}t ${p['a' + w] < 0 ? '−' : '+'} ${fmt(Math.abs(p['a' + w]) / 2)}t²`).join(';    '),
    series: [
      { ka: 'x(t)', unit: 'მ', lines: [{ ka: 'A', get: s => s.xA, color: 'ball' }, { ka: 'B', get: s => s.xB, color: 'ball2' }] },
      { ka: 'v(t)', unit: 'მ/წმ', lines: [{ ka: 'A', get: s => s.vA, color: 'ball' }, { ka: 'B', get: s => s.vB, color: 'ball2' }] },
      { ka: 'a(t)', unit: 'მ/წმ²', lines: [{ ka: 'A', get: (s, p) => p.aA, color: 'ball' }, { ka: 'B', get: (s, p) => p.aB, color: 'ball2' }] },
    ],
  });

  /* ===== 4. boat crossing a river ===== */
  function riverPlan(p) {
    const a = p.angle * DEG, vx = p.u - p.v * Math.sin(a), vy = p.v * Math.cos(a);
    const T = vy > 1e-6 ? p.d / vy : Infinity;
    return { vx, vy, T, drift: vx * T };
  }
  reg('river', {
    topics: ['relative-motion', 'vector-ops'],
    lead: 'ნავის სიჩქარე წყლის მიმართ v-ა, დინების სიჩქარე u. ნაპირიდან ნავის სიჩქარე მათი ვექტორული ჯამია. კუთხე აითვლება პირდაპირ გადასასვლელი მიმართულებიდან, დინების საწინააღმდეგოდ.',
    try: 'რა კუთხით უნდა მიმართო ნავი, რომ ზუსტად მოპირდაპირე წერტილში გავიდეს? (sin α = u / v). რა კუთხით გადავა ყველაზე სწრაფად?',
    params: [
      { id: 'd', ka: 'მდინარის სიგანე', min: 20, max: 200, step: 5, value: 60, unit: 'მ' },
      { id: 'u', ka: 'დინების სიჩქარე u', min: 0, max: 5, step: .1, value: 2, unit: 'მ/წმ' },
      { id: 'v', ka: 'ნავის სიჩქარე წყლის მიმართ v', min: .5, max: 8, step: .1, value: 4, unit: 'მ/წმ' },
      { id: 'angle', ka: 'ნავის მიმართულება α (დინების საწინააღმდეგოდ +)', min: -60, max: 80, step: 1, value: 0, unit: '°' },
      { id: 'frame', ka: 'ვუყურებთ', type: 'select', options: [['bank', 'ნაპირიდან'], ['water', 'წყლიდან (ტივიდან, რომელიც დინებას მიჰყვება)']], value: 'bank', live: true },
    ],
    dt: 5e-3,
    create: p => ({ t: 0, x: 0, y: 0, path: [[0, 0]], done: false }),
    step(s, dt, p) {
      const r = riverPlan(p);
      s.t += dt; s.x += r.vx * dt; s.y += r.vy * dt;
      if (s.y >= p.d) { const over = (s.y - p.d) / r.vy; s.t -= over; s.x -= r.vx * over; s.y = p.d; s.done = true; }
      const lp = s.path[s.path.length - 1]; if (Math.hypot(s.x - lp[0], s.y - lp[1]) > p.d / 200 || s.done) s.path.push([s.x, s.y]);
      if (s.t > 300) s.done = true;
    },
    tEnd: p => Math.min(300, riverPlan(p).T),
    view(p) {
      const r = riverPlan(p), dr = isFinite(r.drift) ? r.drift : p.d * 2, lo = Math.min(0, dr, -p.u * Math.min(r.T, 300) * (p.frame === 'water' ? 1 : 0)), hi = Math.max(0, dr);
      const w = Math.max(p.d * 1.3, hi - lo + p.d * .5), c = (lo + hi) / 2;
      return { x0: c - w / 2, x1: c + w / 2, y0: -p.d * .22, y1: p.d * 1.22 };
    },
    draw(G, s, p) {
      const C = L.C, W = G.vis(), ctx = G.ctx, r = riverPlan(p), water = p.frame === 'water';
      const shift = water ? -p.u * s.t : 0;     // in the water frame the banks drift back
      ctx.save(); ctx.fillStyle = C.water; ctx.fillRect(0, G.Y(p.d), ctx.canvas.clientWidth, G.Y(0) - G.Y(p.d)); ctx.restore();
      G.ground(W.x0, W.x1, -0.0001); G.wall(W.x1, p.d, W.x0, p.d);
      ctx.save(); ctx.fillStyle = C.earth; ctx.fillRect(0, 0, ctx.canvas.clientWidth, G.Y(p.d)); ctx.restore(); G.wall(W.x1, p.d, W.x0, p.d);
      // current: little arrows drifting with the water (still in the water frame)
      const step = p.d / 3;
      for (let j = 1; j <= 2; j++) for (let x = Math.floor(W.x0 / step) * step - step; x < W.x1 + step; x += step) {
        const xx = x + (water ? 0 : (p.u * s.t) % step);
        if (p.u > 0) G.arrow(xx, j * p.d / 3, 26 * Math.min(1.5, p.u / 2 + .3), 0, C.waterLine, null, 2);
      }
      // start and the point straight across (they move in the water frame)
      G.ball(shift, 0, 5, C.ink); G.ball(shift, p.d, 5, C.ink); G.line(shift, 0, shift, p.d, C.soft, 1.2, [5, 5]);
      const pts = water ? s.path.map(([x, y], i) => [x - p.u * (s.t * i / Math.max(1, s.path.length - 1)), y]) : s.path;
      if (water) { const pa = [[0, 0], [-p.v * Math.sin(p.angle * DEG) * s.t, s.y]]; G.path(pa, C.ball, 2.5); }
      else G.path(pts, C.ball, 2.5);
      if (!water && isFinite(r.drift)) G.path([[0, 0], [r.drift, p.d]], C.ghost, 1.3, [6, 6]);
      // the boat: a hull pointing along its heading (velocity relative to water)
      const bx = water ? s.x - p.u * s.t : s.x, hd = Math.atan2(p.v * Math.cos(p.angle * DEG), -p.v * Math.sin(p.angle * DEG));
      ctx.save(); ctx.translate(G.X(bx), G.Y(s.y)); ctx.rotate(-hd); ctx.fillStyle = C.wood; ctx.strokeStyle = C.line; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(18, 0); ctx.quadraticCurveTo(4, 9, -14, 8); ctx.lineTo(-14, -8); ctx.quadraticCurveTo(4, -9, 18, 0); ctx.fill(); ctx.stroke(); ctx.restore();
      const k = 18;
      if (!water) {
        G.arrow(bx, s.y, -p.v * Math.sin(p.angle * DEG) * k, p.v * Math.cos(p.angle * DEG) * k, C.vel, 'v', 2.5);
        G.arrow(bx, s.y, p.u * k, 0, C.waterLine, 'u', 2.5);
        G.arrow(bx, s.y, r.vx * k, r.vy * k, C.acc, 'V', 3);
      } else G.arrow(bx, s.y, -p.v * Math.sin(p.angle * DEG) * k, p.v * Math.cos(p.angle * DEG) * k, C.vel, 'v', 2.5);
      if (s.done && s.y >= p.d) G.tag(`გავიდა: t = ${fmt(s.t)} წმ, დინებამ წაიღო ${fmt(s.x)} მ`, water ? bx : s.x, p.d, { align: 'center', dy: -24 });
      if (r.vy <= 0) G.tag('ნავი ვერასდროს გადავა: კუთხე ძალიან დიდია', (W.x0 + W.x1) / 2, p.d / 2, { align: 'center' });
    },
    readouts: (s, p) => { const r = riverPlan(p); return [['t', fmt(s.t), 'წმ'], ['y', fmt(s.y), 'მ'], ['x', fmt(s.x), 'მ'], ['V', fmt(Math.hypot(r.vx, r.vy)), 'მ/წმ']]; },
    formula: p => { const r = riverPlan(p); return isFinite(r.T) ? `t = d / (v·cos α) = ${fmt(r.T)} წმ,   s = (u − v·sin α)·t = ${fmt(r.drift)} მ` : 'v·cos α ≤ 0: ნავი ნაპირს ვერ მიაღწევს'; },
    series: [
      { ka: 'y(t)', unit: 'მ', get: s => s.y },
      { ka: 'x(t)', unit: 'მ', get: s => s.x },
    ],
  });

  /* ===== 5. circular motion; belt drive ===== */
  reg('circular', {
    topics: ['circular-uniform', 'circular-nonuniform', 'belt-gears'],
    lead: 'წერტილი მოძრაობს წრეწირზე. სიჩქარე მხებზეა მიმართული, ცენტრისკენული აჩქარება ცენტრისკენ. ღვედური გადაცემისას ორივე თვალის ზედაპირის წერტილებს ერთი და იგივე წრფივი სიჩქარე აქვთ.',
    try: 'რადიუსი ორჯერ გაზარდე იმავე პერიოდით: რამდენჯერ გაიზრდება v და a? ღვედურ გადაცემაში რომელი თვალი ბრუნავს უფრო სწრაფად?',
    params: [
      { id: 'mode', ka: 'ცდა', type: 'select', options: [['disk', 'წერტილი წრეწირზე'], ['belt', 'ღვედური გადაცემა']], value: 'disk' },
      { id: 'R', ka: 'რადიუსი R', min: .2, max: 3, step: .1, value: 1, unit: 'მ', show: p => p.mode === 'disk' },
      { id: 'T', ka: 'ბრუნვის პერიოდი T', min: .5, max: 10, step: .1, value: 4, unit: 'წმ' },
      { id: 'eps', ka: 'კუთხური აჩქარება ε', min: -1, max: 1, step: .05, value: 0, unit: 'რად/წმ²', show: p => p.mode === 'disk' },
      { id: 'r1', ka: 'წამყვანი თვალის რადიუსი r₁', min: .1, max: 1, step: .05, value: .3, unit: 'მ', show: p => p.mode === 'belt' },
      { id: 'r2', ka: 'მეორე თვალის რადიუსი r₂', min: .1, max: 1, step: .05, value: .6, unit: 'მ', show: p => p.mode === 'belt' },
      { id: 'proj', ka: 'გეგმილი x ღერძზე', type: 'check', value: true },
    ],
    dt: 2e-3,
    create: p => ({ t: 0, phi: 0, w: 2 * Math.PI / p.T, phi2: 0, done: false }),
    step(s, dt, p) {
      if (p.mode === 'disk') { s.w += p.eps * dt; s.phi += s.w * dt; }
      else { s.phi += s.w * dt; s.phi2 += s.w * p.r1 / p.r2 * dt; }
      s.t += dt; if (s.t > 120) s.done = true;
    },
    view(p) {
      if (p.mode === 'belt') { const D = p.r1 + p.r2 + .6; return { x0: -p.r1 - .3, x1: D + p.r2 + .3, y0: -Math.max(p.r1, p.r2) * 1.9, y1: Math.max(p.r1, p.r2) * 1.4 }; }
      return { x0: -p.R * 1.5, x1: p.R * 1.5, y0: -p.R * (p.proj ? 1.75 : 1.4), y1: p.R * 1.4 };
    },
    draw(G, s, p) {
      const C = L.C;
      if (p.mode === 'belt') {
        const { r1, r2 } = p, D = r1 + r2 + .6, ctx = G.ctx, sb = (r1 - r2) / D, nx = sb, ny = Math.sqrt(1 - sb * sb);
        // belt: two outer tangents + the wheels' rims
        const vb = s.w * r1;
        ctx.save(); ctx.setLineDash([10, 8]); ctx.lineDashOffset = -vb * s.t * G.s;
        G.line(nx * r1, ny * r1, D + nx * r2, ny * r2, C.ink, 4); ctx.lineDashOffset = vb * s.t * G.s; G.line(D + nx * r2, -ny * r2, nx * r1, -ny * r1, C.ink, 4); ctx.restore();
        G.circle(0, 0, r1 + .02, C.ink, null, 4); G.circle(D, 0, r2 + .02, C.ink, null, 4);
        G.wheel(0, 0, r1, s.phi, C.ball); G.wheel(D, 0, r2, s.phi2, C.ball2);
        const k = 60 / Math.max(.1, vb);
        G.arrow(nx * r1, ny * r1, vb * k * ny, -vb * k * nx, C.vel, 'v', 2.5);
        G.text('ω₁ = ' + fmt(s.w) + ' რად/წმ', 0, -Math.max(r1, r2) - .15, { align: 'center', dy: 10, font: F13 });
        G.text('ω₂ = ' + fmt(s.w * r1 / r2) + ' რად/წმ', D, -Math.max(r1, r2) - .15, { align: 'center', dy: 10, font: F13 });
        G.text('წამყვანი', 0, Math.max(r1, r2) + .1, { align: 'center', dy: -12, color: C.soft });
        return;
      }
      const R = p.R, x = R * Math.cos(s.phi), y = R * Math.sin(s.phi), w = s.w, v = w * R, an = w * w * R, at = p.eps * R;
      G.circle(0, 0, R, C.soft, null, 2, [6, 6]); G.ball(0, 0, 4, C.ink); G.line(0, 0, x, y, C.soft, 1.5);
      if (p.proj) {
        const yb = -R * 1.35; G.line(-R, yb, R, yb, C.soft, 1.5); G.line(x, y, x, yb, C.ghost, 1.2, [4, 4]); G.ball(x, yb, 7, C.ball2);
        G.text('x = R·cos φ', R, yb, { dx: 10, color: C.soft });
      }
      G.ball(x, y, 10, C.ball);
      const v0 = 2 * Math.PI / p.T * R, kv = 80 / Math.max(.2, v0, Math.abs(v)), a0 = (2 * Math.PI / p.T) ** 2 * R, ka = 70 / Math.max(.2, a0, an);
      const tx = -Math.sin(s.phi), ty = Math.cos(s.phi);
      G.arrow(x, y, tx * v * kv, ty * v * kv, C.vel, 'v');
      G.arrow(x, y, -Math.cos(s.phi) * an * ka, -Math.sin(s.phi) * an * ka, C.acc, 'a_n');
      if (Math.abs(at) > 1e-6) { G.arrow(x, y, tx * at * ka, ty * at * ka, C.force, 'a_τ', 2.5); G.arrow(x, y, (tx * at - Math.cos(s.phi) * an) * ka, (ty * at - Math.sin(s.phi) * an) * ka, C.acc, 'a', 1.5); }
    },
    readouts: (s, p) => p.mode === 'belt'
      ? [['ω_1', fmt(s.w), 'რად/წმ'], ['ω_2', fmt(s.w * p.r1 / p.r2), 'რად/წმ'], ['v', fmt(s.w * p.r1), 'მ/წმ'], ['T_2', fmt(2 * Math.PI / (s.w * p.r1 / p.r2)), 'წმ']]
      : [['ω', fmt(s.w), 'რად/წმ'], ['v', fmt(s.w * p.R), 'მ/წმ'], ['a_n', fmt(s.w * s.w * p.R), 'მ/წმ²'], ['N', fmt(s.phi / (2 * Math.PI), 1), 'ბრ.'], ['ν', fmt(Math.abs(s.w) / (2 * Math.PI)), 'ჰც'], ['t', fmt(s.t), 'წმ']],
    formula: p => p.mode === 'belt' ? `ω₁r₁ = ω₂r₂,   ω₂ = ω₁·${fmt(p.r1)} / ${fmt(p.r2)}` : `ω = 2π/T,   v = ωR,   aₙ = v²/R = ω²R` + (p.eps ? ',   a_τ = εR' : ''),
    series: p => p.mode === 'belt'
      ? [{ ka: 'N(t)', unit: 'ბრუნი', lines: [{ ka: 'თვალი 1', get: s => s.phi / (2 * Math.PI), color: 'ball' }, { ka: 'თვალი 2', get: s => s.phi2 / (2 * Math.PI), color: 'ball2' }] }]
      : [
        { ka: 'x(t)', unit: 'მ', get: (s, p) => p.R * Math.cos(s.phi), window: 12 },
        { ka: 'ω(t)', unit: 'რად/წმ', get: s => s.w, window: 12 },
        { ka: 'v(t)', unit: 'მ/წმ', get: (s, p) => s.w * p.R, window: 12 },
      ],
  });

  /* ===== 6. block on an incline ===== */
  function inclineForces(p, v) {
    const g = 9.8, a = p.alpha * DEG, m = p.m, N = m * g * Math.cos(a), drive = p.F - m * g * Math.sin(a), fmax = p.mu * N;
    let fr, acc;
    if (Math.abs(v) < 1e-9) {
      if (Math.abs(drive) <= fmax) { fr = -drive; acc = 0; } else { fr = -sgn(drive) * fmax; acc = (drive + fr) / m; }
    } else { fr = -sgn(v) * fmax; acc = (drive + fr) / m; }
    return { N, fr, acc, drive, mg: m * g };
  }
  reg('incline', {
    topics: ['newton-2', 'friction', 'incline-dynamics', 'newton-1'],
    lead: 'ძელაკი დახრილ სიბრტყეზე. მასზე მოქმედებს სიმძიმის ძალა mg, საყრდენის რეაქცია N, ხახუნი და, თუ გინდა, შენი ძალა F სიბრტყის გასწვრივ (ზემოთ +).',
    try: 'F = 0 როდის რჩება ძელაკი უძრავად? შეამოწმე, რომ ეს ხდება, როცა tg α ≤ μ.',
    params: [
      { id: 'alpha', ka: 'დახრის კუთხე α', min: 0, max: 60, step: 1, value: 30, unit: '°' },
      { id: 'm', ka: 'მასა m', min: .5, max: 10, step: .5, value: 2, unit: 'კგ' },
      { id: 'mu', ka: 'ხახუნის კოეფიციენტი μ', min: 0, max: 1, step: .05, value: .3 },
      { id: 'F', ka: 'გამწევი ძალა F (ზემოთ +)', min: -40, max: 60, step: 1, value: 0, unit: 'ნ' },
      { id: 'v0', ka: 'საწყისი სიჩქარე (ზემოთ +)', min: -8, max: 8, step: .5, value: 0, unit: 'მ/წმ' },
    ],
    create: p => ({ t: 0, x: 5, v: p.v0, done: false, still: 0 }),
    step(s, dt, p) {
      const f = inclineForces(p, s.v);
      let v = s.v + f.acc * dt;
      if (s.v !== 0 && sgn(v) !== sgn(s.v)) v = 0;       // friction stops it; next step decides whether it stays
      s.x += (s.v + v) / 2 * dt; s.v = v; s.t += dt;
      s.still = (v === 0 && f.acc === 0) ? s.still + dt : 0;
      if (s.x <= 0 || s.x >= 10) { s.x = clamp(s.x, 0, 10); s.done = true; s.edge = s.x <= 0 ? 'bottom' : 'top'; }
      if (s.still > .4 || s.t > 30) s.done = true;
    },
    view: () => ({ x0: -1.5, x1: 10.5, y0: -1, y1: 7.6 }),
    draw(G, s, p) {
      const C = L.C, a = p.alpha * DEG, c = Math.cos(a), sn = Math.sin(a), W = G.vis(), Lg = 10, sc = 9.6 / Math.max(c, .55);  // incline length on screen
      const Ls = Math.min(Lg, sc), ox = 0, sx = Ls * c, sy = Ls * sn;
      G.ground(W.x0, W.x1);
      G.poly([[ox, 0], [ox + sx, 0], [ox + sx, sy]], C.earth, C.line, 2);
      if (p.alpha > 0) { G.ctx.save(); G.ctx.strokeStyle = C.ink; G.ctx.lineWidth = 1.5; G.ctx.beginPath(); G.ctx.arc(G.X(ox), G.Y(0), 46, -a, 0); G.ctx.stroke(); G.ctx.restore(); G.label('α', G.X(ox) + 54, G.Y(0) - 12, C.ink); }
      const pos = s.x / Lg * Ls, bw = 1.3, bh = .8, nx = -sn, ny = c;
      const cx = ox + pos * c + nx * bh / 2, cy = pos * sn + ny * bh / 2;
      G.box(cx, cy, bw, bh, a, C.block, fmt(p.m) + ' კგ');
      const f = inclineForces(p, s.v), k = 80 / Math.max(f.mg, Math.abs(p.F), 1);
      G.arrow(cx, cy, 0, -f.mg * k, C.acc, 'mg');
      G.arrow(cx, cy, nx * f.N * k, ny * f.N * k, C.vel, 'N');
      if (Math.abs(f.fr) > 1e-6) G.arrow(cx - c * bw * .3, cy - sn * bw * .3 - .0, c * f.fr * k, sn * f.fr * k, C.force, 'F_ხ', 2.5);
      if (Math.abs(p.F) > 1e-6) G.arrow(cx + c * bw * .5, cy + sn * bw * .5, c * p.F * k, sn * p.F * k, C.ok, 'F');
      if (s.done) {
        const msg = s.edge === 'bottom' ? 'ძირამდე ჩავიდა' : s.edge === 'top' ? 'ზევით ავიდა' : s.t > 29.9 ? '' : 'გაჩერდა: ხახუნი აკავებს (' + fmt(Math.abs(f.fr)) + ' ნ)';
        if (msg) G.tag(msg + ', t = ' + fmt(s.t) + ' წმ', cx, cy, { align: 'center', dy: -70 });
      }
    },
    readouts: (s, p) => { const f = inclineForces(p, s.v); return [['a', fmt(f.acc), 'მ/წმ²'], ['v', fmt(s.v), 'მ/წმ'], ['N', fmt(f.N), 'ნ'], ['F_ხ', fmt(Math.abs(f.fr)), 'ნ'], ['mg', fmt(f.mg), 'ნ'], ['t', fmt(s.t), 'წმ']]; },
    formula: p => `ma = F − mg·sin α ∓ μmg·cos α,   μmg·cos α = ${fmt(p.mu * p.m * 9.8 * Math.cos(p.alpha * DEG))} ნ,   mg·sin α = ${fmt(p.m * 9.8 * Math.sin(p.alpha * DEG))} ნ`,
    series: [
      { ka: 'v(t)', unit: 'მ/წმ', get: s => s.v },
      { ka: 's(t)', unit: 'მ', get: s => s.x - 5 },
      { ka: 'ძალები', unit: 'ნ', lines: [{ ka: 'F_ხ', get: (s, p) => inclineForces(p, s.v).fr, color: 'force' }, { ka: 'ma', get: (s, p) => p.m * inclineForces(p, s.v).acc, color: 'acc' }] },
    ],
  });

  /* ===== 7. connected bodies: Atwood machine, block on a table, block on an incline ===== */
  function connPlan(p) {
    const g = 9.8, m1 = p.m1, m2 = p.m2, a = p.alpha * DEG;
    let drive, fmax = 0;
    if (p.mode === 'atwood') drive = (m2 - m1) * g;              // + = m2 goes down
    else if (p.mode === 'table') { drive = m2 * g; fmax = p.mu * m1 * g; }
    else { drive = m2 * g - m1 * g * Math.sin(a); fmax = p.mu * m1 * g * Math.cos(a); }
    let acc = 0, still = false;
    if (Math.abs(drive) <= fmax) still = true; else acc = (drive - sgn(drive) * fmax) / (m1 + m2);
    return { acc, T: m2 * (g - acc), still, drive, fmax };
  }
  reg('connected', {
    topics: ['connected-bodies', 'newton-2', 'pulley', 'friction'],
    lead: 'ორი ტვირთი უჭიმვადი, უწონო ძაფით, ჭოჭონაქზე გადადებული. ორივეს ერთნაირი აჩქარება აქვს, ძაფის დაჭიმულობა T ორივეზე ერთნაირია.',
    try: 'ატვუდის მანქანაში როცა m₁ = m₂, რა ხდება? მაგიდაზე: რა უმცირესი m₂ ამოძრავებს m₁-ს?',
    params: [
      { id: 'mode', ka: 'სისტემა', type: 'select', options: [['atwood', 'ატვუდის მანქანა'], ['table', 'ძელაკი მაგიდაზე + ჩამოკიდებული ტვირთი'], ['incline', 'ძელაკი დახრილ სიბრტყეზე + ტვირთი']], value: 'table' },
      { id: 'm1', ka: 'მასა m₁', min: .2, max: 10, step: .1, value: 2, unit: 'კგ' },
      { id: 'm2', ka: 'მასა m₂', min: .2, max: 10, step: .1, value: 1, unit: 'კგ' },
      { id: 'mu', ka: 'ხახუნის კოეფიციენტი μ', min: 0, max: 1, step: .05, value: .2, show: p => p.mode !== 'atwood' },
      { id: 'alpha', ka: 'დახრის კუთხე α', min: 0, max: 60, step: 1, value: 30, unit: '°', show: p => p.mode === 'incline' },
    ],
    create: p => ({ t: 0, x: 0, v: 0, done: false }),
    step(s, dt, p) {
      const c = connPlan(p);
      s.t += dt; s.v += c.acc * dt; s.x += s.v * dt;
      if (Math.abs(s.x) >= 2.2 || (c.still && s.t > .3)) s.done = true;
    },
    tEnd: p => { const c = connPlan(p); return c.still ? 1 : Math.sqrt(2 * 2.2 / Math.abs(c.acc)); },
    view: p => p.mode === 'atwood' ? { x0: -3, x1: 3, y0: -.5, y1: 6.2 } : p.mode === 'table' ? { x0: -5, x1: 2, y0: -.4, y1: 5.2 } : { x0: -6, x1: 2, y0: -.5, y1: 5.6 },
    draw(G, s, p) {
      const C = L.C, W = G.vis(), c = connPlan(p), sz = m => .45 + .22 * Math.cbrt(m);
      const s1 = sz(p.m1), s2 = sz(p.m2);
      if (p.mode === 'atwood') {
        const py = 5.4, r = .45;
        G.wall(-1.2, 6.05, 1.2, 6.05); G.line(0, 6.05, 0, py, C.ink, 2.5);
        const y1 = 2.6 + s.x, y2 = 2.6 - s.x;     // m2 down when x > 0
        G.line(-r, py, -r, y1 + s1 / 2, C.ink, 2); G.line(r, py, r, y2 + s2 / 2, C.ink, 2);
        G.wheel(0, py, r, -s.x / r);
        G.box(-r, y1, s1, s1, 0, C.ball, 'm₁'); G.box(r, y2, s2, s2, 0, C.ball2, 'm₂');
        const k = 50 / (Math.max(p.m1, p.m2) * 9.8);
        G.arrow(-r - .1, y1 - s1 / 2, 0, -p.m1 * 9.8 * k, C.acc, 'm₁g', 2.5); G.arrow(r + .1, y2 - s2 / 2, 0, -p.m2 * 9.8 * k, C.acc, 'm₂g', 2.5);
        G.arrow(-r, y1 + s1 / 2, 0, c.T * k, C.vel, 'T', 2.5); G.arrow(r, y2 + s2 / 2, 0, c.T * k, C.vel, 'T', 2.5);
        G.ground(W.x0, W.x1);
      } else if (p.mode === 'table') {
        const top = 3.6, px = .35, r = .3;
        G.ground(W.x0, W.x1);
        G.poly([[-4.6, top], [0, top], [0, top - .2], [-4.6, top - .2]], C.wood, C.line, 2);
        G.line(-4.3, top - .2, -4.3, 0, C.line, 6); G.line(-.3, top - .2, -.3, 0, C.line, 6);
        G.line(0, top - .1, px, top - r + .05, C.line, 3);
        const b1 = -3.2 + s.x, y2 = top - .9 - s.x;
        G.line(b1 + s1 / 2, top + s1 / 2, px, top + s1 / 2 - (s1 / 2 - r) * 0, C.ink, 2);
        G.wheel(px, top - r + s1 / 2 - r, r, -s.x / r);
        G.line(px + r, top + s1 / 2 - r, px + r, y2 + s2 / 2, C.ink, 2);
        G.box(b1, top + s1 / 2, s1, s1, 0, C.ball, 'm₁'); G.box(px + r, y2, s2, s2, 0, C.ball2, 'm₂');
        const k = 50 / (Math.max(p.m1, p.m2) * 9.8);
        G.arrow(b1 + s1 / 2, top + s1 / 2, c.T * k, 0, C.vel, 'T', 2.5);
        G.arrow(px + r, y2 + s2 / 2, 0, c.T * k, C.vel, 'T', 2.5);
        G.arrow(px + r + .15, y2 - s2 / 2, 0, -p.m2 * 9.8 * k, C.acc, 'm₂g', 2.5);
        const fr = c.still ? c.drive : c.fmax; if (fr > 1e-6) G.arrow(b1 - s1 / 2, top + .12, -fr * k, 0, C.force, 'F_ხ', 2.5);
      } else {
        const a = p.alpha * DEG, Ls = 5.2, topx = 0, topy = Ls * Math.sin(a), r = .3;
        G.ground(W.x0, W.x1);
        G.poly([[topx - Ls * Math.cos(a), 0], [topx, 0], [topx, topy]], C.earth, C.line, 2);
        const d = 2.6 + s.x, cx = topx - d * Math.cos(a), cy = topy - d * Math.sin(a), nx = -Math.sin(a), ny = Math.cos(a);
        const bx = cx + nx * s1 / 2, by = cy + ny * s1 / 2, wx = topx + r * .2, wy = topy + r;
        G.line(bx + Math.cos(a) * s1 / 2, by + Math.sin(a) * s1 / 2, wx - r * Math.sin(a) * 0, wy, C.ink, 2);
        G.wheel(wx, wy, r, -s.x / r);
        const y2 = topy - 1.4 - s.x; G.line(wx + r, wy, wx + r, y2 + s2 / 2, C.ink, 2);
        G.box(bx, by, s1, s1, a, C.ball, 'm₁'); G.box(wx + r, y2, s2, s2, 0, C.ball2, 'm₂');
        const k = 50 / (Math.max(p.m1, p.m2) * 9.8);
        G.arrow(bx, by, 0, -p.m1 * 9.8 * k, C.acc, 'm₁g', 2.5); G.arrow(wx + r + .15, y2 - s2 / 2, 0, -p.m2 * 9.8 * k, C.acc, 'm₂g', 2.5);
        G.arrow(bx, by, Math.cos(a) * c.T * k, Math.sin(a) * c.T * k, C.vel, 'T', 2.5);
      }
      if (c.still) G.tag('სისტემა უძრავია: ხახუნი აკავებს', (W.x0 + W.x1) / 2, W.y1, { align: 'center', dy: 40 });
    },
    readouts: (s, p) => { const c = connPlan(p); return [['a', fmt(c.acc), 'მ/წმ²'], ['T', fmt(c.T), 'ნ'], ['v', fmt(s.v), 'მ/წმ'], ['t', fmt(s.t), 'წმ']]; },
    formula: p => p.mode === 'atwood' ? 'a = (m₂ − m₁)g / (m₁ + m₂),   T = 2m₁m₂g / (m₁ + m₂)'
      : p.mode === 'table' ? 'a = (m₂g − μm₁g) / (m₁ + m₂),   T = m₂(g − a)' : 'a = (m₂g − m₁g·sin α ∓ μm₁g·cos α) / (m₁ + m₂)',
    series: [
      { ka: 'v(t)', unit: 'მ/წმ', get: s => s.v },
      { ka: 'x(t)', unit: 'მ', get: s => s.x },
    ],
  });

  /* ===== 8. springs: Hooke's law, in series and in parallel ===== */
  const kEq = p => p.mode === 'series' ? p.k1 * p.k2 / (p.k1 + p.k2) : p.mode === 'parallel' ? p.k1 + p.k2 : p.k1;
  reg('springs', {
    topics: ['elastic-force', 'spring-pendulum'],
    lead: 'ტვირთს უშვებენ დაუჭიმავი ზამბარიდან. ის ირხევა და ჩერდება იქ, სადაც kx = mg. ორი ზამბარა შეიძლება შეაერთო მიმდევრობით ან პარალელურად.',
    try: 'ორი ერთნაირი ზამბარა მიმდევრობით: სიხისტე ორჯერ ნაკლებია. პარალელურად: ორჯერ მეტი. შეამოწმე გაჭიმვით.',
    params: [
      { id: 'mode', ka: 'ზამბარები', type: 'select', options: [['one', 'ერთი ზამბარა'], ['series', 'ორი, მიმდევრობით'], ['parallel', 'ორი, პარალელურად']], value: 'one' },
      { id: 'k1', ka: 'სიხისტე k₁', min: 10, max: 200, step: 5, value: 50, unit: 'ნ/მ' },
      { id: 'k2', ka: 'სიხისტე k₂', min: 10, max: 200, step: 5, value: 50, unit: 'ნ/მ', show: p => p.mode !== 'one' },
      { id: 'm', ka: 'ტვირთის მასა m', min: .1, max: 5, step: .1, value: 1, unit: 'კგ' },
      { id: 'b', ka: 'ჩაქრობა (ჰაერი, ხახუნი)', min: 0, max: 3, step: .1, value: .4, unit: 'კგ/წმ' },
    ],
    create: p => ({ t: 0, x: 0, v: 0, done: false }),
    step(s, dt, p) {
      const k = kEq(p), a = 9.8 - k / p.m * s.x - p.b / p.m * s.v;
      s.v += a * dt; s.x += s.v * dt; s.t += dt;
      const x0 = p.m * 9.8 / k;
      if ((Math.abs(s.x - x0) < 2e-4 && Math.abs(s.v) < 2e-3) || s.t > 60) s.done = true;
    },
    view(p) { const x0 = p.m * 9.8 / kEq(p), Ln = p.mode === 'series' ? 1.6 : 1, H = Ln + 2 * x0 + .7; return { x0: -H * .55, x1: H * .55, y0: -H, y1: .25 }; },
    draw(G, s, p) {
      const C = L.C, k = kEq(p), x0 = p.m * 9.8 / k, Ln = p.mode === 'series' ? 1.6 : 1, bs = .18 + .07 * Math.cbrt(p.m);
      const H = Ln + 2 * x0 + .7, wc = H * .35;
      G.wall(wc, 0, -wc, 0);
      const bottom = -(Ln + s.x), F = k * s.x;
      if (p.mode === 'one') G.spring(0, 0, 0, bottom, 12, 11);
      else if (p.mode === 'series') { const mid = -(.8 + F / p.k1); G.spring(0, 0, 0, mid, 8, 11, C.ball); G.ball(0, mid, 4, C.ink); G.spring(0, mid, 0, bottom, 8, 11, C.ball2); }
      else { const dx = .12 + bs * .5; G.spring(-dx, 0, -dx, bottom, 12, 9, C.ball); G.spring(dx, 0, dx, bottom, 12, 9, C.ball2); G.line(-dx - .05, bottom, dx + .05, bottom, C.line, 4); }
      G.box(0, bottom - bs / 2, bs * 2, bs, 0, C.block, fmt(p.m) + ' კგ');
      // equilibrium and unstretched levels
      G.line(-wc * .9, -Ln, -bs * 1.6, -Ln, C.soft, 1.2, [4, 4]); G.text('l₀', -wc * .9, -Ln, { dx: -4, align: 'right', color: C.soft });
      G.line(bs * 1.6, -(Ln + x0), wc * .9, -(Ln + x0), C.ok, 1.5, [6, 4]); G.text('kx = mg', wc * .9, -(Ln + x0), { dx: 6, color: C.ok });
      // the stretch x as a bracket on the left
      if (s.x > .005) { const xl = -wc * .7; G.line(xl, -Ln, xl, bottom, C.ink, 1.5); G.line(xl - .05, -Ln, xl + .05, -Ln, C.ink, 1.5); G.line(xl - .05, bottom, xl + .05, bottom, C.ink, 1.5); G.label('x', G.X(xl) - 20, G.Y((bottom - Ln) / 2), C.ink); }
      const kf = 60 / (p.m * 9.8);
      G.arrow(bs * 1.3, bottom - bs / 2, 0, -p.m * 9.8 * kf, C.acc, 'mg', 2.5);
      if (F > .01) G.arrow(-bs * 1.3, bottom - bs / 2, 0, F * kf, C.vel, 'F_დრ', 2.5);
    },
    readouts: (s, p) => { const k = kEq(p); return [['x', fmt(s.x * 100), 'სმ'], ['F_დრ', fmt(k * s.x), 'ნ'], ['k', fmt(k), 'ნ/მ'], ['x_0', fmt(p.m * 9.8 / k * 100), 'სმ']]; },
    formula: p => (p.mode === 'series' ? '1/k = 1/k₁ + 1/k₂' : p.mode === 'parallel' ? 'k = k₁ + k₂' : 'F = kx') + `,   x₀ = mg/k = ${fmt(p.m * 9.8 / kEq(p) * 100)} სმ,   T = 2π√(m/k) = ${fmt(2 * Math.PI * Math.sqrt(p.m / kEq(p)))} წმ`,
    tEnd: () => 8,
    series: [
      { ka: 'x(t)', unit: 'სმ', get: s => s.x * 100 },
      { ka: 'F(x)', unit: 'ნ', x: { ka: 'x', unit: 'სმ', get: s => s.x * 100 }, get: (s, p) => kEq(p) * s.x },
    ],
  });

  /* ===== 9. elevator: weight, weightlessness, overload ===== */
  function liftAcc(p, t) {
    const a = p.a;
    if (p.mode === 'fall') return t < 1 ? 0 : t < 3 ? -9.8 : 0;
    const sg = p.mode === 'down' ? -1 : 1;
    if (t < 1) return 0; if (t < 3) return sg * a; if (t < 6) return 0; if (t < 8) return -sg * a; return 0;
  }
  reg('elevator', {
    topics: ['weight', 'newton-2', 'inertial-forces'],
    lead: 'კაცი დგას სასწორზე ლიფტში. სასწორი ზომავს წონას, ანუ რა ძალით აწვება კაცი მას: P = m(g + a), სადაც a ლიფტის აჩქარებაა (ზემოთ +).',
    try: 'როდის აჩვენებს სასწორი მეტს, როდის ნაკლებს? რას აჩვენებს თავისუფალი ვარდნისას?',
    params: [
      { id: 'mode', ka: 'მოძრაობა', type: 'select', options: [['up', 'ადის ზემოთ'], ['down', 'ჩადის ქვემოთ'], ['fall', 'თოკი გაწყდა (თავისუფალი ვარდნა)']], value: 'up' },
      { id: 'a', ka: 'აჩქარება გაქანებისას და დამუხრუჭებისას', min: .5, max: 5, step: .1, value: 2, unit: 'მ/წმ²', show: p => p.mode !== 'fall' },
      { id: 'm', ka: 'კაცის მასა', min: 20, max: 120, step: 1, value: 60, unit: 'კგ' },
    ],
    dt: 2e-3,
    create: p => ({ t: 0, y: 0, v: 0, acc: 0, done: false }),
    step(s, dt, p) {
      s.acc = liftAcc(p, s.t); s.v += s.acc * dt; s.y += s.v * dt; s.t += dt;
      if (p.mode === 'fall' && s.t >= 3) { s.v = 0; s.done = true; }
      if (s.t >= 9) { s.v = 0; s.done = true; }
    },
    tEnd: p => p.mode === 'fall' ? 3 : 9,
    view: () => ({ x0: -3.2, x1: 3.2, y0: -.6, y1: 3.4 }),
    draw(G, s, p) {
      const C = L.C, ctx = G.ctx, W = G.vis(), P = p.m * (9.8 + s.acc);
      // floors of the building scroll past (camera follows the cab)
      const fh = 3.2;
      for (let n = Math.floor((s.y + W.y0) / fh) - 1; n <= Math.ceil((s.y + W.y1) / fh) + 1; n++) {
        const y = n * fh - s.y - .15;
        G.line(-3.2, y, -1.3, y, C.soft, 3); G.line(1.3, y, 3.2, y, C.soft, 3);
        G.text(String(n + 1), -2.6, y, { dy: -14, color: C.soft, font: F13 });
      }
      G.line(-1.25, W.y0, -1.25, W.y1, C.soft, 1.5); G.line(1.25, W.y0, 1.25, W.y1, C.soft, 1.5);
      if (p.mode !== 'fall' || s.t < 1) G.line(0, 2.6, 0, W.y1, C.ink, 2.5);
      // the cab
      G.poly([[-1.1, -.1], [1.1, -.1], [1.1, 2.6], [-1.1, 2.6]], L.dark ? 'rgba(255,255,255,.04)' : 'rgba(255,255,255,.75)', C.line, 2.5);
      // scale and person
      G.box(0, .05, .9, .14, 0, C.metal);
      G.text(fmt(P / 9.8, 1) + ' კგ', 0, .05, { align: 'center', dy: 18, font: '700 12px "Noto Sans Georgian", sans-serif', color: C.ink });
      const lx = -.0, sq = clamp(P / (p.m * 9.8), 0, 2);
      ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath();
      const hip = .12 + .75 - (sq - 1) * .06, sh = hip + .62, head = sh + .22;
      ctx.moveTo(G.X(lx - .15), G.Y(.12)); ctx.lineTo(G.X(lx), G.Y(hip)); ctx.lineTo(G.X(lx + .15), G.Y(.12));
      ctx.moveTo(G.X(lx), G.Y(hip)); ctx.lineTo(G.X(lx), G.Y(sh));
      const arm = sq < .2 ? .35 : -.25; ctx.moveTo(G.X(lx - .3), G.Y(sh + arm)); ctx.lineTo(G.X(lx), G.Y(sh - .05)); ctx.lineTo(G.X(lx + .3), G.Y(sh + arm));
      ctx.stroke(); ctx.restore(); G.circle(lx, head, .14, C.ink, L.dark ? '#3a3a40' : '#fff', 3);
      const k = 70 / (p.m * 9.8);
      G.arrow(.55, 1.2, 0, -p.m * 9.8 * k, C.acc, 'mg', 2.5);
      G.arrow(.55, .2, 0, P * k, C.vel, 'N', 2.5);
      if (Math.abs(s.acc) > .01) G.arrow(1.6, 1.3, 0, s.acc * 12, C.force, 'a', 3);
      if (Math.abs(s.v) > .01) G.arrow(2.2, 1.3, 0, s.v * 12, C.vel, 'v', 2);
      if (P < 1) G.tag('უწონობა!', 0, 2.6, { align: 'center', dy: -18 });
    },
    readouts: (s, p) => { const P = p.m * (9.8 + s.acc); return [['P', fmt(P), 'ნ'], ['a', fmt(s.acc), 'მ/წმ²'], ['v', fmt(s.v), 'მ/წმ'], ['P/mg', fmt(P / (p.m * 9.8)), ''], ['t', fmt(s.t), 'წმ']]; },
    formula: p => `P = m(g + a):   ზემოთ აჩქარებისას ${fmt(p.m * (9.8 + (p.mode === 'fall' ? -9.8 : p.a)))} ნ,   უძრავად ${fmt(p.m * 9.8)} ნ`,
    series: [
      { ka: 'P(t)', unit: 'ნ', get: (s, p) => p.m * (9.8 + s.acc) },
      { ka: 'v(t)', unit: 'მ/წმ', get: s => s.v },
      { ka: 'a(t)', unit: 'მ/წმ²', get: s => s.acc },
    ],
  });

  L.mech = { GRAV, DRAG, dragK, sgn, F13 };
})();

/* mechanics, part 2: energy, momentum, gravitation, statics, fluids, rotation */
(function () {
  'use strict';
  const L = window.Lab, { fmt, clamp, DEG } = L, reg = L.register, { sgn, F13 } = L.mech;
  const g0 = 9.8;

  /* ===== 10. roller coaster with a loop: energy ===== */
  // the track: a smooth hill from height h down to 0, a straight bit, a full loop of radius R, a straight exit.
  // Sampled every ~2 cm with arc length, tangent, the supporting normal (left of the tangent) and the curvature.
  function buildTrack(h, R) {
    const X0 = Math.max(h * 1.3, 6), xl = 4, pts = [];
    for (let i = 0; i <= 400; i++) { const u = i / 400; pts.push([-X0 + u * X0, h * (1 + Math.cos(Math.PI * u)) / 2]); }
    for (let i = 1; i <= 40; i++) pts.push([xl * i / 40, 0]);
    const nL = Math.max(200, Math.round(2 * Math.PI * R / .03));
    for (let i = 1; i <= nL; i++) { const th = -Math.PI / 2 + 2 * Math.PI * i / nL; pts.push([xl + R * Math.cos(th) + .0001 * i / nL, R + R * Math.sin(th)]); }
    for (let i = 1; i <= 80; i++) pts.push([xl + 8 * i / 80, 0]);
    const tr = { pts, s: [0], tx: [], ty: [], k: [], X0, xl, R, h };
    for (let i = 1; i < pts.length; i++) tr.s.push(tr.s[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    for (let i = 0; i < pts.length; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      tr.tx.push((b[0] - a[0]) / d); tr.ty.push((b[1] - a[1]) / d);
    }
    for (let i = 0; i < pts.length; i++) {
      const j = Math.max(0, i - 1), l = Math.min(pts.length - 1, i + 1), a1 = Math.atan2(tr.ty[j], tr.tx[j]), a2 = Math.atan2(tr.ty[l], tr.tx[l]);
      let da = a2 - a1; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
      tr.k.push(da / ((tr.s[l] - tr.s[j]) || 1));
    }
    tr.len = tr.s[tr.s.length - 1];
    tr.at = s => {   // interpolated point at arc length s
      let lo = 0, hi = tr.s.length - 1; s = clamp(s, 0, tr.len);
      while (hi - lo > 1) { const m = (lo + hi) >> 1; if (tr.s[m] <= s) lo = m; else hi = m; }
      const f = (s - tr.s[lo]) / ((tr.s[hi] - tr.s[lo]) || 1), P = tr.pts;
      return { x: P[lo][0] + (P[hi][0] - P[lo][0]) * f, y: P[lo][1] + (P[hi][1] - P[lo][1]) * f, tx: tr.tx[lo], ty: tr.ty[lo], k: tr.k[lo], i: lo };
    };
    return tr;
  }
  reg('coaster', {
    topics: ['energy-conservation', 'energy-newton', 'work-energy', 'kinetic-potential', 'circular-dynamics'],
    lead: 'ვაგონი ეშვება h სიმაღლიდან და გადის მკვდარ მარყუჟს. ხახუნის გარეშე სრული ენერგია არ იცვლება: პოტენციური გადადის კინეტიკურში და პირიქით. მარყუჟის თავზე ლიანდაგი ვაგონს მხოლოდ მაშინ იჭერს, თუ v² ≥ gR.',
    try: 'რა უმცირესი სიმაღლიდან გაივლის მარყუჟს ხახუნის გარეშე? შეამოწმე h = 2,5R და ცოტა ნაკლები.',
    params: [
      { id: 'h', ka: 'საწყისი სიმაღლე h', min: 1, max: 30, step: .5, value: 12, unit: 'მ' },
      { id: 'R', ka: 'მარყუჟის რადიუსი R', min: 1, max: 8, step: .5, value: 4, unit: 'მ' },
      { id: 'mu', ka: 'ხახუნის კოეფიციენტი μ', min: 0, max: .2, step: .01, value: 0 },
      { id: 'm', ka: 'ვაგონის მასა', min: 50, max: 1000, step: 50, value: 200, unit: 'კგ' },
    ],
    dt: 5e-4,
    create(p, app) {
      app.data.track = buildTrack(p.h, p.R);
      return { t: 0, s: 0, v: .4, q: 0, free: null, done: false, N: 0, msg: '' };
    },
    step(s, dt, p, app) {
      const tr = app.data.track;
      if (s.free) {    // left the rails: a projectile until it meets the loop again or the ground
        const f = s.free; f.vy -= g0 * dt; f.x += f.vx * dt; f.y += f.vy * dt; s.t += dt;
        const dx = f.x - tr.xl, dy = f.y - tr.R;
        if (f.y <= 0 || Math.hypot(dx, dy) >= tr.R && f.y > .05 && s.t - f.t0 > .05) s.done = true;
        return;
      }
      const P = tr.at(s.s), nY = P.tx;                          // supporting normal = (−ty, tx): its y-part is tx
      const Nm = s.v * s.v * P.k + g0 * nY;                     // N/m
      s.N = Nm * p.m;
      if (Nm < 0 && Math.abs(P.k) > 1e-3) {                     // the track would have to pull: it leaves the rails
        s.free = { x: P.x, y: P.y, vx: s.v * P.tx, vy: s.v * P.ty, t0: s.t }; s.msg = 'ვაგონი მოწყდა ლიანდაგს!'; return;
      }
      const a = -g0 * P.ty - (Math.abs(s.v) > 1e-6 ? sgn(s.v) * p.mu * Math.max(0, Nm) : 0);
      const v2 = s.v + a * dt;
      if (s.v !== 0 && sgn(v2) !== sgn(s.v) && p.mu > 0 && Math.abs(P.ty) < p.mu) { s.v = 0; s.done = true; s.msg = 'გაჩერდა: ხახუნმა ენერგია წაიღო'; return; }
      else s.v = v2;
      s.q += p.mu * Math.max(0, Nm) * p.m * Math.abs(s.v) * dt;
      s.s += s.v * dt; s.t += dt;
      if (s.s >= tr.len) { s.s = tr.len; s.done = true; s.msg = 'გაიარა!'; }
      if (s.s <= 0 && s.v <= 0) { s.s = 0; s.done = true; s.msg = 'უკან დაბრუნდა'; }
      if (s.t > 40) s.done = true;
    },
    view(p) { const X0 = Math.max(p.h * 1.3, 6); return { x0: -X0 - 1, x1: 4 + p.R + 3, y0: -1, y1: Math.max(p.h, 2 * p.R) + 1.5 }; },
    draw(G, s, p, app) {
      const C = L.C, tr = app.data.track, W = G.vis();
      G.ground(W.x0, W.x1);
      G.path(tr.pts.filter((q, i) => i % 3 === 0 || i === tr.pts.length - 1), C.ink, 4);
      // pillars under the hill
      for (let x = -tr.X0 + 1; x < 0; x += 1.5) { const y = p.h * (1 + Math.cos(Math.PI * (x + tr.X0) / tr.X0)) / 2; G.line(x, 0, x, y, C.soft, 1.5); }
      G.line(-tr.X0 - .5, p.h, -tr.X0 + .5, p.h, C.soft, 1, [4, 4]); G.text('h', -tr.X0 - .5, p.h / 2, { color: C.soft, font: 'italic 600 15px "Cambria Math", serif' });
      G.line(tr.xl, tr.R, tr.xl, 2 * tr.R, C.soft, 1, [4, 4]); G.text('R', tr.xl, tr.R * 1.5, { dx: 6, color: C.soft, font: 'italic 600 15px "Cambria Math", serif' });
      let x, y, vx, vy;
      if (s.free) ({ x, y, vx, vy } = s.free); else { const P = tr.at(s.s); x = P.x; y = P.y; vx = s.v * P.tx; vy = s.v * P.ty; }
      const P = s.free ? null : tr.at(s.s), off = 11 / G.s, nx = P ? -P.ty : 0, ny = P ? P.tx : 1;
      G.ball(x + nx * off, y + ny * off, 11, C.ball);
      const k = 60 / Math.max(5, Math.sqrt(2 * g0 * p.h));
      G.arrow(x + nx * off, y + ny * off, vx * k, vy * k, C.vel, 'v', 2.5);
      if (P && s.N > 0) G.arrow(x + nx * off, y + ny * off, nx * s.N / (p.m * g0) * 30, ny * s.N / (p.m * g0) * 30, C.force, 'N', 2);
      // energy bars at the top right of the free area
      const E0 = p.m * g0 * p.h, KE = p.m * (s.free ? (vx * vx + vy * vy) : s.v * s.v) / 2, PE = p.m * g0 * y;
      G.bars(G.area.x + G.area.w - 190, G.area.y + 150, [
        { ka: 'Eₖ', v: KE, color: C.vel }, { ka: 'Eₚ', v: PE, color: C.ok }, { ka: 'Q', v: s.q, color: C.acc }, { ka: 'E', v: KE + PE + s.q, color: C.hl },
      ], E0, 110, 'ენერგია');
      if (s.msg) G.tag(s.msg, x, y, { align: 'center', dy: -40 });
    },
    readouts(s, p, app) {
      const tr = app.data.track, y = s.free ? s.free.y : tr.at(s.s).y, v = s.free ? Math.hypot(s.free.vx, s.free.vy) : Math.abs(s.v);
      return [['v', fmt(v), 'მ/წმ'], ['y', fmt(y), 'მ'], ['N', s.free ? '0' : fmt(s.N / (p.m * g0)) + ' mg', ''], ['E_k', fmt(p.m * v * v / 2000), 'კჯ'], ['E_p', fmt(p.m * g0 * y / 1000), 'კჯ'], ['Q', fmt(s.q / 1000), 'კჯ']];
    },
    formula: p => `mgh = mv²/2 + mgy + Q,   მარყუჟისთვის საჭიროა h ≥ 2,5R = ${fmt(2.5 * p.R)} მ (ხახუნის გარეშე)`,
    series: [
      { ka: 'ენერგია', unit: 'კჯ', lines: [
        { ka: 'Eₖ', get: (s, p, app) => p.m * (s.free ? s.free.vx ** 2 + s.free.vy ** 2 : s.v * s.v) / 2000, color: 'vel' },
        { ka: 'Eₚ', get: (s, p) => p.m * g0 * (s.free ? s.free.y : L.app.data.track.at(s.s).y) / 1000, color: 'ok' },
        { ka: 'Q', get: (s) => s.q / 1000, color: 'acc' },
      ] },
      { ka: 'N(t)', unit: '× mg', get: (s, p) => s.free ? 0 : s.N / (p.m * g0) },
      { ka: 'v(t)', unit: 'მ/წმ', get: s => s.free ? Math.hypot(s.free.vx, s.free.vy) : Math.abs(s.v) },
    ],
  });

  /* ===== 11. collisions on a track ===== */
  const CART = .7;
  reg('collisions', {
    topics: ['momentum', 'energy-momentum', 'center-of-mass'],
    lead: 'ორი ურიკა ერთ ლიანდაგზე. დაჯახებისას სისტემის იმპულსი ყოველთვის ინახება. კინეტიკური ენერგია ინახება მხოლოდ დრეკადი დაჯახებისას (k = 1); k = 0-ზე ურიკები ერთად აგრძელებენ მოძრაობას.',
    try: 'დრეკადი დაჯახება, ტოლი მასები: ურიკები სიჩქარეებს ცვლიან. მასათა ცენტრის სიჩქარე დაჯახებისას არ იცვლება — შეამოწმე.',
    params: [
      { id: 'm1', ka: 'ურიკა 1: მასა', min: .5, max: 5, step: .1, value: 1, unit: 'კგ' },
      { id: 'v1', ka: 'ურიკა 1: სიჩქარე', min: -5, max: 5, step: .1, value: 3, unit: 'მ/წმ' },
      { id: 'm2', ka: 'ურიკა 2: მასა', min: .5, max: 5, step: .1, value: 2, unit: 'კგ' },
      { id: 'v2', ka: 'ურიკა 2: სიჩქარე', min: -5, max: 5, step: .1, value: -1, unit: 'მ/წმ' },
      { id: 'e', ka: 'დრეკადობა k (1 = დრეკადი, 0 = ეწებება)', min: 0, max: 1, step: .05, value: 1 },
      { id: 'cm', ka: 'მასათა ცენტრი', type: 'check', value: true },
    ],
    create: p => ({ t: 0, x1: -3, x2: 1.5, v1: p.v1, v2: p.v2, hit: false, done: false }),
    step(s, dt, p) {
      s.x1 += s.v1 * dt; s.x2 += s.v2 * dt; s.t += dt;
      if (!s.hitNow && s.x2 - s.x1 <= CART && s.v1 > s.v2) {
        const M = p.m1 + p.m2, P = p.m1 * s.v1 + p.m2 * s.v2, d = s.v1 - s.v2;
        s.before = { v1: s.v1, v2: s.v2 };
        s.v1 = (P - p.m2 * p.e * d) / M; s.v2 = (P + p.m1 * p.e * d) / M; s.hit = true; s.hitNow = true; s.tHit = s.t;
      }
      if (s.x2 - s.x1 > CART + .01) s.hitNow = false;
      if (s.t > 8 || (Math.abs(s.x1) > 8 && Math.abs(s.x2) > 8)) s.done = true;
    },
    tEnd: () => 4,
    view: () => ({ x0: -7, x1: 7, y0: -1, y1: 4 }),
    draw(G, s, p) {
      const C = L.C, ctx = G.ctx, W = G.vis();
      G.line(W.x0, 0, W.x1, 0, C.line, 3); G.xScale(0, -6, 6);
      const cart = (x, m, col, label) => {
        const h = .3 + .12 * Math.cbrt(m);
        G.box(x, .12 + h / 2, CART * .95, h, 0, col, label);
        G.ball(x - CART * .28, .06, 5, C.ink); G.ball(x + CART * .28, .06, 5, C.ink);
        return .12 + h;
      };
      const h1 = cart(s.x1, p.m1, C.ball, fmt(p.m1) + ' კგ'), h2 = cart(s.x2, p.m2, C.ball2, fmt(p.m2) + ' კგ');
      const k = 30;
      G.arrow(s.x1, h1 + .25, s.v1 * k, 0, C.vel, 'v_1', 2.5); G.arrow(s.x2, h2 + .25, s.v2 * k, 0, C.vel, 'v_2', 2.5);
      if (p.cm) {
        const M = p.m1 + p.m2, xc = (p.m1 * s.x1 + p.m2 * s.x2) / M, vc = (p.m1 * s.v1 + p.m2 * s.v2) / M;
        G.line(xc, -.15, xc, -.45, C.force, 3); G.ball(xc, -.3, 6, C.force); G.arrow(xc, -.62, vc * k, 0, C.force, 'v_c', 2);
      }
      const P1 = p.m1 * s.v1, P2 = p.m2 * s.v2, K1 = p.m1 * s.v1 ** 2 / 2, K2 = p.m2 * s.v2 ** 2 / 2;
      const Pmax = Math.max(p.m1 * Math.abs(p.v1) + p.m2 * Math.abs(p.v2), 1), Kmax = Math.max(p.m1 * p.v1 ** 2 / 2 + p.m2 * p.v2 ** 2 / 2, .5);
      const bx = G.area.x + G.area.w / 2 - 240, by = G.area.y + 150;
      G.bars(bx, by - 0, [{ ka: 'p₁', v: P1, color: C.ball }, { ka: 'p₂', v: P2, color: C.ball2 }, { ka: 'p', v: P1 + P2, color: C.hl }], Pmax, 60, 'იმპულსი, კგ·მ/წმ');
      G.bars(bx + 250, by, [{ ka: 'K₁', v: K1, color: C.ball }, { ka: 'K₂', v: K2, color: C.ball2 }, { ka: 'K', v: K1 + K2, color: C.hl }], Kmax, 110, 'კინეტიკური ენერგია, ჯ');
      if (s.hit && s.t - s.tHit < .6) G.tag('დაჯახება!', (s.x1 + s.x2) / 2, 1.4, { align: 'center' });
    },
    readouts: (s, p) => [['v_1', fmt(s.v1), 'მ/წმ'], ['v_2', fmt(s.v2), 'მ/წმ'], ['p', fmt(p.m1 * s.v1 + p.m2 * s.v2), 'კგ·მ/წმ'], ['K', fmt(p.m1 * s.v1 ** 2 / 2 + p.m2 * s.v2 ** 2 / 2), 'ჯ'], ['v_c', fmt((p.m1 * s.v1 + p.m2 * s.v2) / (p.m1 + p.m2)), 'მ/წმ']],
    formula: p => `m₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′ = ${fmt(p.m1 * p.v1 + p.m2 * p.v2)} კგ·მ/წმ`,
    series: [
      { ka: 'x(t)', unit: 'მ', lines: [{ ka: '1', get: s => s.x1, color: 'ball' }, { ka: '2', get: s => s.x2, color: 'ball2' }, { ka: 'ცენტრი', get: (s, p) => (p.m1 * s.x1 + p.m2 * s.x2) / (p.m1 + p.m2), color: 'force' }] },
      { ka: 'v(t)', unit: 'მ/წმ', lines: [{ ka: '1', get: s => s.v1, color: 'ball' }, { ka: '2', get: s => s.v2, color: 'ball2' }] },
      { ka: 'p(t)', unit: 'კგ·მ/წმ', lines: [{ ka: 'p₁', get: (s, p) => p.m1 * s.v1, color: 'ball' }, { ka: 'p₂', get: (s, p) => p.m2 * s.v2, color: 'ball2' }, { ka: 'p', get: (s, p) => p.m1 * s.v1 + p.m2 * s.v2, color: 'hl' }] },
    ],
  });

  /* ===== 12. satellite orbits ===== */
  const GM = 3.986e14, RE = 6.371e6;
  function orbitPlan(p) {
    const r = RE + p.h * 1000, v = p.v * 1000, E = v * v / 2 - GM / r;
    const out = { r, v, E, v1: Math.sqrt(GM / r), v2: Math.sqrt(2 * GM / r) };
    if (E < 0) { out.a = -GM / (2 * E); out.T = 2 * Math.PI * Math.sqrt(out.a ** 3 / GM); out.far = 2 * out.a - r; }
    return out;
  }
  reg('orbits', {
    topics: ['satellites', 'universal-gravitation', 'kepler', 'gravitational-energy'],
    lead: 'თანამგზავრს უშვებენ ჰორიზონტალურად h სიმაღლიდან. პირველი კოსმოსური სიჩქარით ის წრეზე მოძრაობს, უფრო სწრაფად ელიფსზე, მეორე კოსმოსური სიჩქარით კი აღარ ბრუნდება. დრო აჩქარებულია: 1 წამში 10 წუთი გადის.',
    try: 'ჩართე „ფართობები“: თანამგზავრი თანაბარ დროში თანაბარ ფართობებს „ხვეტს“ (კეპლერის II კანონი), თუმცა დედამიწასთან უფრო სწრაფად მოძრაობს.',
    params: [
      { id: 'h', ka: 'სიმაღლე დედამიწის ზედაპირიდან', min: 200, max: 36000, step: 100, value: 400, unit: 'კმ' },
      { id: 'v', ka: 'საწყისი სიჩქარე', min: 1, max: 12, step: .05, value: 8.5, unit: 'კმ/წმ' },
      { id: 'areas', ka: 'ფართობები (კეპლერის II კანონი)', type: 'check', value: false },
    ],
    dt: 1, timeScale: 600,
    create(p) { const o = orbitPlan(p); return { t: 0, x: o.r, y: 0, vx: 0, vy: o.v, trail: [[o.r, 0, 0]], done: false, msg: '' }; },
    step(s, dt, p) {
      const acc = (x, y) => { const r3 = Math.pow(x * x + y * y, 1.5); return [-GM * x / r3, -GM * y / r3]; };
      const [ax, ay] = acc(s.x, s.y);
      s.x += s.vx * dt + ax * dt * dt / 2; s.y += s.vy * dt + ay * dt * dt / 2;
      const [bx, by] = acc(s.x, s.y); s.vx += (ax + bx) / 2 * dt; s.vy += (ay + by) / 2 * dt; s.t += dt;
      const lp = s.trail[s.trail.length - 1];
      if (s.t - lp[2] >= 20) { s.trail.push([s.x, s.y, s.t]); const o = orbitPlan(p); if (o.T && s.trail.length > 3) while (s.trail[0][2] < s.t - o.T * .999) s.trail.shift(); }
      const r = Math.hypot(s.x, s.y);
      if (r < RE) { s.done = true; s.msg = 'დაეცა დედამიწაზე'; }
      if (r > 30 * RE) { s.done = true; s.msg = 'გაფრინდა: დედამიწის მიზიდულობას დააღწია'; }
      if (s.t > 3e5) s.done = true;
    },
    view(p) { const o = orbitPlan(p), ext = o.E < 0 ? Math.max(o.r, o.far) : o.r * 3.5; const e = ext * 1.12; const far = o.E < 0 ? o.far : ext; return { x0: -Math.max(e * .8, far * 1.1), x1: o.r * 1.2, y0: -e * .75, y1: e * .75 }; },
    draw(G, s, p) {
      const C = L.C, ctx = G.ctx, o = orbitPlan(p);
      G.circle(0, 0, RE, C.line, L.dark ? '#24456e' : '#a9cdf0', 2);
      G.circle(0, 0, RE * .55, null, L.dark ? 'rgba(120,200,140,.25)' : 'rgba(110,180,110,.35)');
      if (p.areas && s.trail.length > 2) {
        const dT = (o.T || 6000) / 12;
        for (let i = 1; i < s.trail.length; i++) {
          const a = s.trail[i - 1], b = s.trail[i], band = Math.floor(a[2] / dT);
          G.poly([[0, 0], [a[0], a[1]], [b[0], b[1]]], band % 2 ? 'rgba(255,200,60,.35)' : 'rgba(120,160,255,.25)', null);
        }
      }
      G.path(s.trail.map(q => [q[0], q[1]]).concat([[s.x, s.y]]), C.ball, 2);
      if (o.E < 0 && s.t === 0) {   // the predicted ellipse
        const a = o.a, c = a - o.r, b = Math.sqrt(Math.max(0, a * a - c * c)), pts = [];
        const cx = o.r > o.far ? o.r - a : o.r - a;  // centre on the x axis
        for (let i = 0; i <= 100; i++) { const th = 2 * Math.PI * i / 100; pts.push([cx + a * Math.cos(th), b * Math.sin(th)]); }
        G.path(pts, C.ghost, 1.5, [6, 6]);
      }
      G.ball(s.x, s.y, 7, C.ink);
      const sp = Math.hypot(s.vx, s.vy), r = Math.hypot(s.x, s.y), k = 9;
      G.arrow(s.x, s.y, s.vx / 1000 * k, s.vy / 1000 * k, C.vel, 'v', 2.5);
      G.arrow(s.x, s.y, -s.x / r * 36, -s.y / r * 36, C.acc, 'F', 2.5);
      G.text('დედამიწა', 0, 0, { align: 'center', font: F13, color: L.dark ? '#dfe8ff' : '#1d3f6e' });
      if (s.msg) G.tag(s.msg, s.x, s.y, { align: 'center', dy: -26 });
      void sp; void ctx;
    },
    readouts(s, p) {
      const o = orbitPlan(p), r = Math.hypot(s.x, s.y);
      return [['h', fmt((r - RE) / 1000, 0), 'კმ'], ['v', fmt(Math.hypot(s.vx, s.vy) / 1000), 'კმ/წმ'], ['v_1', fmt(o.v1 / 1000), 'კმ/წმ'], ['v_2', fmt(o.v2 / 1000), 'კმ/წმ'], ['T', o.T ? fmt(o.T / 60, 0) : '∞', 'წთ'], ['t', fmt(s.t / 60, 0), 'წთ']];
    },
    formula: p => { const o = orbitPlan(p); return `v₁ = √(GM/r) = ${fmt(o.v1 / 1000)} კმ/წმ,   v₂ = √2·v₁ = ${fmt(o.v2 / 1000)} კმ/წმ`; },
    tEnd: p => { const o = orbitPlan(p); return o.T ? Math.min(o.T, 3e5) : 2e4; },
    series: [
      { ka: 'h(t)', unit: 'ათ. კმ', get: s => (Math.hypot(s.x, s.y) - RE) / 1e6, tScale: 60, tUnit: 'წთ' },
      { ka: 'v(t)', unit: 'კმ/წმ', get: s => Math.hypot(s.vx, s.vy) / 1000, tScale: 60, tUnit: 'წთ' },
    ],
  });

  /* ===== 13. lever and moments ===== */
  function leverTorque(p) {   // counter-clockwise +, about the pivot
    const g = g0; return -(p.m1 * g * (p.x1 - p.f) + p.m2 * g * (p.x2 - p.f) + p.mb * g * (0 - p.f));
  }
  reg('lever', {
    topics: ['torque', 'lever', 'equilibrium', 'center-of-gravity'],
    lead: 'ბერკეტი წონასწორობაშია, როცა საათის ისრის მიმართულებით და საწინააღმდეგოდ მაბრუნებელი მომენტები ტოლია: M = F·d, სადაც d მხარია (მანძილი საყრდენიდან). ტვირთები მაუსით ან თითით გადაათრიე.',
    try: 'დაკიდე 2 კგ 1 მ-ზე: სად უნდა დაკიდო 1 კგ, რომ გაწონასწორდეს? ბერკეტის მასაც ჩართე და საყრდენი გადაწიე.',
    params: [
      { id: 'm1', ka: 'მარცხენა ტვირთი m₁', min: .5, max: 10, step: .5, value: 2, unit: 'კგ', live: true },
      { id: 'x1', ka: 'მისი ადგილი', min: -2, max: 2, step: .1, value: -1, unit: 'მ', live: true },
      { id: 'm2', ka: 'მარჯვენა ტვირთი m₂', min: .5, max: 10, step: .5, value: 1, unit: 'კგ', live: true },
      { id: 'x2', ka: 'მისი ადგილი', min: -2, max: 2, step: .1, value: 1.5, unit: 'მ', live: true },
      { id: 'f', ka: 'საყრდენის ადგილი', min: -1.5, max: 1.5, step: .1, value: 0, unit: 'მ', live: true },
      { id: 'mb', ka: 'ბერკეტის მასა', min: 0, max: 10, step: .5, value: 0, unit: 'კგ', live: true },
    ],
    autoplay: true, dt: 1e-3,
    create: () => ({ t: 0, th: 0, w: 0, done: false }),
    step(s, dt, p) {
      const g = g0, I = p.m1 * (p.x1 - p.f) ** 2 + p.m2 * (p.x2 - p.f) ** 2 + p.mb * (16 / 12 + p.f ** 2) + .2;
      const tau = leverTorque(p) * Math.cos(s.th);
      s.w += (tau / I - 2.2 * s.w) * dt; s.th += s.w * dt; s.t += dt;
      const lim = 14 * DEG; if (Math.abs(s.th) > lim) { s.th = sgn(s.th) * lim; s.w = 0; }
      void g;
    },
    view: () => ({ x0: -2.6, x1: 2.6, y0: -1.6, y1: 1.4 }),
    draw(G, s, p) {
      const C = L.C, ctx = G.ctx, c = Math.cos(s.th), sn = Math.sin(s.th), py = 0;
      const at = x => [p.f + (x - p.f) * c, py + (x - p.f) * sn];
      G.ground(-3, 3, -1.25);
      G.poly([[p.f, py - .02], [p.f - .28, -1.25], [p.f + .28, -1.25]], C.metal, C.line, 2);
      // the beam with metre marks
      const A = at(-2), B = at(2);
      ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(G.X(A[0]), G.Y(A[1])); ctx.lineTo(G.X(B[0]), G.Y(B[1])); ctx.stroke();
      ctx.strokeStyle = C.wood; ctx.lineWidth = 8; ctx.stroke(); ctx.restore();
      for (let x = -2; x <= 2.001; x += .5) { const q = at(x); G.ball(q[0], q[1], Math.abs(x % 1) < .01 ? 2.5 : 1.5, C.ink); }
      const load = (x, m, col, name) => {
        const q = at(x), sz = .22 + .07 * Math.cbrt(m), hy = q[1] - .55;
        G.line(q[0], q[1], q[0], hy, C.ink, 1.5);
        G.box(q[0], hy - sz / 2, sz, sz, 0, col, fmt(m));
        G.text(name, q[0], hy - sz, { align: 'center', dy: 12, color: C.soft, font: F13 });
        return { x: q[0], y: hy - sz / 2, sz };
      };
      app0.loads = [load(p.x1, p.m1, C.ball, 'კგ'), load(p.x2, p.m2, C.ball2, 'კგ')];
      // lever arms
      const d1 = p.x1 - p.f, d2 = p.x2 - p.f;
      G.line(p.f, .45, p.f + d1, .45, C.ball, 2); G.text('d₁ = ' + fmt(Math.abs(d1)) + ' მ', p.f + d1 / 2, .45, { align: 'center', dy: -13, color: C.ink, font: F13 });
      G.line(p.f, .65, p.f + d2, .65, C.ball2, 2); G.text('d₂ = ' + fmt(Math.abs(d2)) + ' მ', p.f + d2 / 2, .65, { align: 'center', dy: -13, color: C.ink, font: F13 });
      G.line(p.f, .35, p.f, .78, C.soft, 1, [3, 3]);
      const tq = leverTorque(p);
      if (Math.abs(tq) < .05) G.tag('წონასწორობა ✓', p.f, 1.1, { align: 'center' });
      else G.text(tq > 0 ? '↺ ბრუნავს საათის ისრის საწინააღმდეგოდ' : '↻ ბრუნავს საათის ისრის მიმართულებით', p.f, 1.1, { align: 'center', color: C.soft, font: F13 });
    },
    readouts(s, p) {
      const M1 = p.m1 * g0 * Math.abs(p.x1 - p.f), M2 = p.m2 * g0 * Math.abs(p.x2 - p.f);
      return [['M_1', fmt(M1), 'ნ·მ'], ['M_2', fmt(M2), 'ნ·მ'], ['ΣM', fmt(leverTorque(p)), 'ნ·მ'], ['θ', fmt(s.th / DEG, 1), '°']];
    },
    formula: () => 'წონასწორობა: m₁g·d₁ = m₂g·d₂   (ბერკეტის მასა მოქმედებს მის შუაში)',
    series: [{ ka: 'θ(t)', unit: '°', get: s => s.th / DEG, window: 10 }],
    pointer: {
      hover(w) { return (app0.loads || []).some(l => Math.abs(w.x - l.x) < l.sz && Math.abs(w.y - l.y) < l.sz); },
      down(w, s, p, app) { const i = (app0.loads || []).findIndex(l => Math.abs(w.x - l.x) < l.sz && Math.abs(w.y - l.y) < l.sz); app0.dragI = i; return i >= 0; },
      move(w, s, p, app) {
        const x = clamp(Math.round((p.f + (w.x - p.f) / Math.cos(s.th)) * 10) / 10, -2, 2);
        app.setParam(app0.dragI === 0 ? 'x1' : 'x2', x);
      },
    },
  });
  const app0 = {};

  /* ===== 14. pulleys and simple machines ===== */
  const PUL = { fixed: 1, movable: 2, tackle: 4 };
  function pulPlan(p) {
    const W = p.m * g0, eta = p.eta / 100;
    if (p.mode === 'incline') { const Lr = p.h / Math.sin(p.alpha * DEG); return { n: Lr / p.h, F: W * p.h / Lr / eta, s: Lr, Lr }; }
    const n = PUL[p.mode]; return { n, F: W / n / eta, s: n * p.h };
  }
  reg('pulleys', {
    topics: ['pulley', 'inclined-plane', 'machine-efficiency', 'work'],
    lead: 'ტვირთი h სიმაღლეზე ავწიოთ. მოძრავი ჭოჭონაქი ძალაში ორჯერ იგებს, მაგრამ თოკი ორჯერ მეტ მანძილზე უნდა გამოსწიო: მუშაობაში მოგება არ არის (მექანიკის ოქროს წესი). მქკ η = A_სასარგებლო / A_სრული.',
    try: 'შეადარე F·s და mgh: η = 100%-ზე ისინი ტოლია. რა ხდება, როცა η ნაკლებია?',
    params: [
      { id: 'mode', ka: 'მექანიზმი', type: 'select', options: [['fixed', 'უძრავი ჭოჭონაქი'], ['movable', 'მოძრავი ჭოჭონაქი'], ['tackle', 'პოლისპასტი (4 ძაფი)'], ['incline', 'დახრილი სიბრტყე']], value: 'movable' },
      { id: 'm', ka: 'ტვირთის მასა', min: 1, max: 100, step: 1, value: 20, unit: 'კგ' },
      { id: 'h', ka: 'აწევის სიმაღლე h', min: .5, max: 2.5, step: .1, value: 1.5, unit: 'მ' },
      { id: 'alpha', ka: 'დახრის კუთხე α', min: 10, max: 60, step: 1, value: 30, unit: '°', show: p => p.mode === 'incline' },
      { id: 'eta', ka: 'მქკ η', min: 40, max: 100, step: 5, value: 100, unit: '%' },
    ],
    dt: 2e-3,
    create: () => ({ t: 0, y: 0, done: false }),
    step(s, dt, p) { s.y = Math.min(p.h, s.y + .5 * dt); s.t += dt; if (s.y >= p.h) s.done = true; },
    tEnd: p => p.h / .5,
    view: p => p.mode === 'incline' ? { x0: -.8, x1: Math.max(4.5, p.h / Math.tan(p.alpha * DEG) + 1), y0: -.5, y1: p.h + 1.2 } : { x0: -2.4, x1: 2.4, y0: -.4, y1: 4.6 },
    draw(G, s, p) {
      const C = L.C, W = G.vis(), q = pulPlan(p), F = q.F, kF = 60 / (p.m * g0);
      G.ground(W.x0, W.x1);
      const box = (x, y) => { const sz = .3 + .1 * Math.cbrt(p.m); G.box(x, y + sz / 2, sz * 1.2, sz, 0, C.block, fmt(p.m) + ' კგ'); return sz; };
      if (p.mode === 'incline') {
        const a = p.alpha * DEG, run = p.h / Math.tan(a), d = s.y / Math.sin(a);
        G.poly([[0, 0], [run, 0], [run, p.h]], C.earth, C.line, 2);
        const sz = .35, cx = Math.cos(a) * d - Math.sin(a) * sz / 2, cy = Math.sin(a) * d + Math.cos(a) * sz / 2;
        G.box(cx, cy, sz * 1.3, sz, a, C.block, fmt(p.m));
        G.arrow(cx + Math.cos(a) * sz * .65, cy + Math.sin(a) * sz * .65, Math.cos(a) * F * kF, Math.sin(a) * F * kF, C.ok, 'F');
        G.line(run + .15, 0, run + .15, p.h, C.soft, 1.2); G.text('h', run + .15, p.h / 2, { dx: 8, font: 'italic 600 15px "Cambria Math", serif' });
        G.text('l = ' + fmt(q.Lr) + ' მ', run / 2, p.h / 2, { dx: -30, dy: -20, color: C.soft, font: F13 });
        return;
      }
      const top = 4.3; G.wall(-2, top, 2, top);
      const r = .22, n = PUL[p.mode];
      if (p.mode === 'fixed') {
        G.line(0, top, 0, top - .4, C.ink, 2.5); G.wheel(0, top - .4, r, -s.y / r);
        const ly = s.y, ry = top - 1.2 - s.y;
        G.line(-r, top - .4, -r, ly + .5, C.ink, 2); G.line(r, top - .4, r, ry, C.ink, 2);
        box(-r, ly); G.arrow(r, ry, 0, -F * kF, C.ok, 'F');
      } else {
        // movable block(s) above the load; the rope end comes down from the top block
        const by = .9 + s.y;   // movable pulley axle height
        G.line(-.5, top, -.5, top - .35, C.ink, 2.5);
        const strands = []; for (let i = 0; i < n; i++) strands.push(-.5 + (i - (n - 1) / 2) * .18 * (n > 2 ? 1 : 2.4) + (n > 2 ? 0 : 0));
        if (n === 2) {
          G.line(-.5 - r, top, -.5 - r, by, C.ink, 2); G.wheel(-.5, by, r, s.y / r);
          G.line(-.5 + r, by, -.5 + r, top - .35, C.ink, 2); G.wheel(-.5 + 2 * r, top - .35, r, -s.y / r);
          const ry = top - 1 - 2 * s.y * (2.6 / (2 * p.h + .01) > 1 ? 1 : 2.6 / (2 * p.h)); G.line(-.5 + 3 * r, top - .35, -.5 + 3 * r, ry, C.ink, 2); G.arrow(-.5 + 3 * r, ry, 0, -F * kF, C.ok, 'F');
        } else {
          for (let i = 0; i < 4; i++) { const x = -.8 + i * .2; G.line(x, top - .35, x, by, C.ink, 2); }
          G.box(-.5, top - .35, .85, .3, 0, C.metal); G.box(-.5, by, .85, .3, 0, C.metal);
          const ry = top - .9 - 4 * s.y * Math.min(1, 2.9 / (4 * p.h)); G.line(-.5 + .55, top - .35, .25, top - .35, C.ink, 2); G.line(.25, top - .35, .25, Math.max(.2, ry), C.ink, 2);
          G.arrow(.25, Math.max(.2, ry), 0, -F * kF, C.ok, 'F');
        }
        G.line(-.5, by - .25, -.5, s.y + .55, C.ink, 2); box(-.5, s.y);
      }
      G.line(1.4, 0, 1.4, p.h, C.soft, 1, [4, 4]); G.line(1.25, p.h, 1.55, p.h, C.soft, 1.5); G.text('h', 1.4, p.h / 2, { dx: 8, font: 'italic 600 15px "Cambria Math", serif' });
      G.arrow(p.mode === 'fixed' ? -r - .45 : -.5 - .45, s.y + .2, 0, -p.m * g0 * kF, C.acc, 'mg', 2);
    },
    readouts(s, p) {
      const q = pulPlan(p), sRope = q.s * s.y / p.h, Au = p.m * g0 * s.y, A = q.F * sRope;
      return [['F', fmt(q.F), 'ნ'], ['mg', fmt(p.m * g0), 'ნ'], ['s', fmt(sRope), 'მ'], ['A_სრ', fmt(A), 'ჯ'], ['A_სას', fmt(Au), 'ჯ'], ['η', fmt(A > 0 ? Au / A * 100 : p.eta, 0), '%']];
    },
    formula: p => { const q = pulPlan(p); return `F = ${p.mode === 'incline' ? 'mg·h / l' : 'mg / ' + q.n}${p.eta < 100 ? ' / η' : ''} = ${fmt(q.F)} ნ,   F·s = ${fmt(q.F * q.s)} ჯ,   mgh = ${fmt(p.m * g0 * p.h)} ჯ`; },
    series: [{ ka: 'მუშაობა', unit: 'ჯ', lines: [
      { ka: 'A_სრ', get: (s, p) => { const q = pulPlan(p); return q.F * q.s * s.y / p.h; }, color: 'acc' },
      { ka: 'A_სას', get: (s, p) => p.m * g0 * s.y, color: 'ok' },
    ] }],
  });

  /* ===== 15. buoyancy ===== */
  const LIQ = [['1000', 'წყალი (1000 კგ/მ³)'], ['800', 'ნავთი (800 კგ/მ³)'], ['1030', 'ზღვის წყალი (1030 კგ/მ³)'], ['13600', 'ვერცხლისწყალი (13 600 კგ/მ³)']];
  const MAT = [['300', 'კორპი (300)'], ['600', 'ხე (600)'], ['900', 'ყინული (900)'], ['2700', 'ალუმინი (2700)'], ['7800', 'რკინა (7800)'], ['11300', 'ტყვია (11 300)']];
  const TANK = { w: .6, d: .5 };
  function buoy(p, depth) {   // depth = how deep the bottom of the cube is below the surface
    const a = Math.cbrt(p.V / 1000), sub = clamp(depth, 0, a), rhoL = +p.liq, rhoB = +p.mat;
    const mg = rhoB * a ** 3 * g0, FA = rhoL * g0 * a * a * sub;
    return { a, sub, mg, FA, P: mg - FA };
  }
  reg('buoyancy', {
    topics: ['hydrostatics'],
    lead: 'სხეულს დინამომეტრით უშვებენ სითხეში. ამომგდები ძალა (არქიმედეს ძალა) ტოლია სხეულის ჩაძირული ნაწილის მიერ გამოდევნილი სითხის წონისა: F_A = ρ_სითხე·g·V_ჩაძირ. „გაუშვი“ რეჟიმში სხეული თავად ტივტივებს ან იძირება.',
    try: 'რა ნაწილი ჩაეფლობა ხის ძელაკს წყალში? და ყინულს? (V_ჩაძირ / V = ρ_სხ / ρ_სითხე)',
    params: [
      { id: 'mode', ka: 'ცდა', type: 'select', options: [['hang', 'დინამომეტრზე ჩაშვება'], ['free', 'გაუშვი სითხეში']], value: 'hang' },
      { id: 'mat', ka: 'სხეულის ნივთიერება (სიმკვრივე, კგ/მ³)', type: 'select', options: MAT, value: '2700' },
      { id: 'V', ka: 'მოცულობა V', min: .5, max: 8, step: .5, value: 1, unit: 'ლ' },
      { id: 'liq', ka: 'სითხე', type: 'select', options: LIQ, value: '1000' },
    ],
    dt: 5e-4,
    create(p) { const a = Math.cbrt(p.V / 1000); return { t: 0, d: -a * .4, v: 0, done: false }; },   // d = depth of the bottom face
    step(s, dt, p) {
      const b = buoy(p, s.d);
      if (p.mode === 'hang') { s.d += .04 * dt; s.t += dt; if (s.d >= TANK.d - .03) { s.d = TANK.d - .03; s.done = true; } return; }
      const m = +p.mat * b.a ** 3, drag = 6 * (+p.liq) * b.a * b.a * Math.abs(s.v) * (b.sub / b.a) + 4 * m;
      let acc = (b.mg - b.FA) / m - drag * s.v / m;
      s.v += acc * dt; s.d += s.v * dt; s.t += dt;
      if (s.d >= TANK.d) { s.d = TANK.d; s.v = 0; }
      if (s.t > 12) s.done = true;
    },
    tEnd: p => p.mode === 'hang' ? (TANK.d - .03 + Math.cbrt(p.V / 1000) * .4) / .04 : 6,
    view: () => ({ x0: -.55, x1: .55, y0: -TANK.d - .08, y1: .42 }),
    draw(G, s, p) {
      const C = L.C, b = buoy(p, s.d), a = b.a, ctx = G.ctx;
      // tank and liquid (surface at y = 0)
      const lc = p.liq === '13600' ? (L.dark ? 'rgba(200,200,210,.4)' : 'rgba(150,150,160,.45)') : p.liq === '800' ? (L.dark ? 'rgba(230,200,90,.3)' : 'rgba(240,200,80,.3)') : C.water;
      ctx.save(); ctx.fillStyle = lc; ctx.fillRect(G.X(-TANK.w / 2), G.Y(0), TANK.w * G.s, TANK.d * G.s); ctx.restore();
      G.line(-TANK.w / 2, 0, TANK.w / 2, 0, C.waterLine, 2);
      G.path([[-TANK.w / 2, .12], [-TANK.w / 2, -TANK.d], [TANK.w / 2, -TANK.d], [TANK.w / 2, .12]], C.line, 3);
      const cy = -s.d + a / 2;
      if (p.mode === 'hang') {   // dynamometer above
        const top = .4, body = .22, hook = cy + a / 2 + .04;
        G.line(0, top, 0, top - .02, C.ink, 2);
        G.box(0, top - .02 - body / 2, .07, body, 0, C.card);
        const frac = clamp(b.P / (b.mg || 1), 0, 1.05), iy = top - .03 - body * .1 - frac * body * .75;
        G.line(-.03, iy, .03, iy, C.acc, 3);
        G.line(0, top - .02 - body, 0, hook, C.ink, 2);
        G.tag(fmt(Math.max(0, b.P)) + ' ნ', .05, top - .02 - body / 2, { dx: 10 });
      }
      G.box(0, cy, a, a, 0, +p.mat < 1000 ? C.wood : C.metal, '');
      if (b.sub > 0) G.line(-a / 2, -s.d + b.sub, a / 2, -s.d + b.sub, C.waterLine, 1.5, [3, 3]);
      const k = 70 / Math.max(b.mg, b.FA, .1);
      G.arrow(a * .25, cy, 0, -b.mg * k, C.acc, 'mg', 2.5);
      if (b.FA > 1e-3) G.arrow(-a * .25, cy, 0, b.FA * k, C.vel, 'F_A', 2.5);
      if (p.mode === 'free' && s.done) G.tag(b.sub < a - 1e-4 ? `ტივტივებს: ჩაძირულია ${fmt(b.sub / a * 100, 0)}%` : (s.d >= TANK.d - 1e-4 ? 'ჩაიძირა ფსკერზე' : 'სრულად ჩაძირული'), 0, .3, { align: 'center' });
    },
    readouts(s, p) {
      const b = buoy(p, s.d);
      return [['F_A', fmt(b.FA), 'ნ'], ['mg', fmt(b.mg), 'ნ'], ['P', fmt(Math.max(0, b.P)), 'ნ'], ['V_ჩ', fmt(b.sub / b.a * 100, 0), '%']];
    },
    formula: p => `F_A = ρgV_ჩაძირ:   სრულად ჩაძირვისას ${fmt(+p.liq * g0 * p.V / 1000)} ნ,   mg = ${fmt(+p.mat * g0 * p.V / 1000)} ნ`,
    series: p => p.mode === 'hang'
      ? [{ ka: 'P(h)', unit: 'ნ', x: { ka: 'ჩაძირვა h', unit: 'სმ', get: (s, p) => buoy(p, s.d).sub * 100 }, lines: [{ ka: 'დინამომეტრი', get: (s, p) => Math.max(0, buoy(p, s.d).P), color: 'acc' }, { ka: 'F_A', get: (s, p) => buoy(p, s.d).FA, color: 'vel' }] }]
      : [{ ka: 'სიღრმე(t)', unit: 'სმ', get: s => s.d * 100 }],
  });

  /* ===== 16. flow: pipe (continuity, Bernoulli), tank (Torricelli) ===== */
  const RHO = 1000;
  const PIPE_ZOOM = 2.5;   // the pipe is drawn 2,5× wider than to scale so the water can be seen
  function pipeR(p, x) {   // pipe radius (m) along x: wide (d1) – smooth neck – narrow (d2) – back to wide
    const r1 = p.d1 / 200, r2 = p.d2 / 200, sm = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
    const f = sm((x + .25) / .3) - sm((x - .55) / .3);
    return r1 + (r2 - r1) * f;
  }
  reg('flow', {
    topics: ['bernoulli', 'torricelli', 'hydrostatics'],
    lead: 'მილში სითხე ვიწრო ადგილას უფრო სწრაფად მიედინება (S₁v₁ = S₂v₂), წნევა კი იქ ნაკლებია (ბერნულის განტოლება) — ეს ჩანს მანომეტრულ მილებში. ავზის ნახვრეტიდან სითხე გამოდის სიჩქარით v = √(2gH′).',
    try: 'ავზში: რომელ სიმაღლეზე უნდა იყოს ნახვრეტი, რომ ჭავლი ყველაზე შორს მოხვდეს? (ცადე H/2)',
    params: [
      { id: 'mode', ka: 'ცდა', type: 'select', options: [['pipe', 'მილი შევიწროებით'], ['tank', 'ავზი ნახვრეტით']], value: 'pipe' },
      { id: 'd1', ka: 'ფართო ნაწილის დიამეტრი', min: 3, max: 12, step: .5, value: 10, unit: 'სმ', show: p => p.mode === 'pipe' },
      { id: 'd2', ka: 'ვიწრო ნაწილის დიამეტრი', min: 2, max: 12, step: .5, value: 5, unit: 'სმ', show: p => p.mode === 'pipe' },
      { id: 'v1', ka: 'სიჩქარე ფართო ნაწილში v₁', min: .2, max: 2, step: .1, value: .6, unit: 'მ/წმ', show: p => p.mode === 'pipe' },
      { id: 'H', ka: 'წყლის სიმაღლე ავზში H', min: .3, max: 2, step: .05, value: 1, unit: 'მ', show: p => p.mode === 'tank' },
      { id: 'hh', ka: 'ნახვრეტის სიმაღლე ფსკერიდან', min: 0, max: 1.9, step: .05, value: .5, unit: 'მ', show: p => p.mode === 'tank' },
      { id: 'drain', ka: 'წყლის დონე იკლებს', type: 'check', value: false, show: p => p.mode === 'tank', reset: true },
    ],
    autoplay: true, dt: 2e-3,
    create(p) {
      const parts = []; for (let i = 0; i < 90; i++) parts.push([-1.2 + Math.random() * 2.6, Math.random() * 2 - 1]);
      return { t: 0, parts, H: p.H, jets: [], done: false };
    },
    step(s, dt, p) {
      s.t += dt;
      if (p.mode === 'pipe') {
        const r1 = p.d1 / 200;
        s.parts.forEach(q => { const r = pipeR(p, q[0]); q[0] += p.v1 * (r1 / r) ** 2 * dt * (1 - .5 * q[1] * q[1]) * 1.2; if (q[0] > 1.4) { q[0] -= 2.6; q[1] = Math.random() * 2 - 1; } });
        return;
      }
      const hh = Math.min(p.hh, s.H), v = Math.sqrt(2 * g0 * Math.max(0, s.H - hh));
      if (p.drain && s.H > hh) s.H = Math.max(hh, s.H - .004 * v * dt * 10);
      if (v > .01 && Math.random() < 30 * dt * 8) s.jets.push([.5, hh, v, 0]);
      s.jets.forEach(j => { j[0] += j[2] * dt; j[3] -= g0 * dt; j[1] += j[3] * dt; });
      s.jets = s.jets.filter(j => j[1] > 0);
    },
    view: p => p.mode === 'pipe' ? { x0: -1.3, x1: 1.5, y0: -.25, y1: .9 } : { x0: -.6, x1: Math.max(2.4, .5 + 2 * Math.sqrt(p.H * Math.max(p.hh, .01)) + .4), y0: -.15, y1: Math.max(p.H, 1) + .3 },
    draw(G, s, p) {
      const C = L.C, ctx = G.ctx;
      if (p.mode === 'pipe') {
        const R = x => pipeR(p, x) * PIPE_ZOOM;
        const up = [], dn = []; for (let x = -1.3; x <= 1.5001; x += .02) { const r = R(x); up.push([x, r]); dn.push([x, -r]); }
        G.poly(up.concat(dn.reverse()), C.water, null);
        G.path(up, C.line, 3); G.path(dn.reverse(), C.line, 3);
        const v2 = p.v1 * (p.d1 / p.d2) ** 2;
        s.parts.forEach(q => G.ball(q[0], q[1] * R(q[0]) * .85, 3, C.waterLine));
        // manometer tubes: column height = pressure / ρg; the wide part shows 0,5 m
        const h1 = .5, dp = RHO * (v2 * v2 - p.v1 * p.v1) / 2, h2 = h1 - dp / (RHO * g0);
        [[-.9, R(-.9), h1, 'v₁'], [.4, R(.4), h2, 'v₂']].forEach(([x, r, h, lab]) => {
          G.line(x - .03, r, x - .03, .85, C.line, 2); G.line(x + .03, r, x + .03, .85, C.line, 2);
          if (h > r) G.poly([[x - .03, r], [x + .03, r], [x + .03, h], [x - .03, h]], C.water, null);
          G.line(x - .03, Math.max(r, h), x + .03, Math.max(r, h), C.waterLine, 2.5);
          G.text(h > r ? 'h = ' + fmt(h * 100, 0) + ' სმ' : 'წნევა < ატმოსფერული', x, Math.max(r, h), { dx: 10, color: C.ink, font: F13 });
          G.arrow(x, -R(x) - .08, (lab === 'v₁' ? p.v1 : v2) * 30, 0, C.vel, lab === 'v₁' ? 'v_1' : 'v_2', 2.5);
        });
        return;
      }
      const H = s.H, hh = Math.min(p.hh, H), W = G.vis();
      G.ground(W.x0, W.x1);
      G.poly([[-.5, 0], [.5, 0], [.5, H], [-.5, H]], C.water, null);
      G.path([[-.5, Math.max(p.H, 1) + .1], [-.5, 0], [.5, 0], [.5, Math.max(p.H, 1) + .1]], C.line, 3);
      G.line(-.5, H, .5, H, C.waterLine, 2);
      G.ball(.5, hh, 4, C.ink);
      const v = Math.sqrt(2 * g0 * Math.max(0, H - hh)), tf = Math.sqrt(2 * hh / g0), Lj = v * tf;
      if (v > .01) { const pts = []; for (let i = 0; i <= 40; i++) { const t = tf * i / 40; pts.push([.5 + v * t, hh - g0 * t * t / 2]); } G.path(pts, C.waterLine, 3); }
      s.jets.forEach(j => G.ball(j[0], j[1], 2.5, C.waterLine));
      G.line(-.6, hh, -.6, H, C.soft, 1.2); G.text('H′', -.6, (H + hh) / 2, { dx: -24, font: 'italic 600 15px "Cambria Math", serif' });
      if (v > .01) G.tag('L = ' + fmt(Lj) + ' მ', .5 + Lj, 0, { align: 'center', dy: 22 });
      G.arrow(.5, hh, v * 25, 0, C.vel, 'v', 2.5);
    },
    readouts(s, p) {
      if (p.mode === 'pipe') { const v2 = p.v1 * (p.d1 / p.d2) ** 2; return [['v_1', fmt(p.v1), 'მ/წმ'], ['v_2', fmt(v2), 'მ/წმ'], ['Δp', fmt(RHO * (v2 * v2 - p.v1 * p.v1) / 2, 0), 'პა'], ['S_1/S_2', fmt((p.d1 / p.d2) ** 2), '']]; }
      const hh = Math.min(p.hh, s.H), v = Math.sqrt(2 * g0 * Math.max(0, s.H - hh));
      return [['v', fmt(v), 'მ/წმ'], ['H', fmt(s.H), 'მ'], ['L', fmt(v * Math.sqrt(2 * hh / g0)), 'მ'], ['t', fmt(s.t), 'წმ']];
    },
    formula: p => p.mode === 'pipe' ? 'S₁v₁ = S₂v₂,   p₁ + ρv₁²/2 = p₂ + ρv₂²/2' : 'v = √(2g(H − h)),   L = v·√(2h/g) = 2√((H − h)·h)',
    series: p => p.mode === 'tank' ? [{ ka: 'v(t)', unit: 'მ/წმ', get: (s, p) => Math.sqrt(2 * g0 * Math.max(0, s.H - Math.min(p.hh, s.H))), window: 20 }, { ka: 'H(t)', unit: 'მ', get: s => s.H, window: 20 }] : [],
  });

  /* ===== 17. rolling race; spinning skater ===== */
  const BODIES = [['რგოლი', 1, 'ball'], ['დისკო', .5, 'ball2'], ['ბურთი', .4, 'force'], ['ყუთი, ხახუნის გარეშე', 0, 'acc']];
  reg('rolling', {
    topics: ['moment-of-inertia', 'rotation-dynamics', 'angular-momentum'],
    lead: 'სხეულები ერთი სიმაღლიდან ცურაობის გარეშე გორავენ. რაც მეტია ინერციის მომენტი (I = k·mr²), მით მეტი ენერგია მიდის ბრუნვაზე და მით ნელა ეშვება: a = g·sin α / (1 + k). მოციგურავე ხელებს იკეცავს: I მცირდება, ω იზრდება, L = Iω არ იცვლება.',
    try: 'ვინ მოვა პირველი: რგოლი, დისკო თუ ბურთი? შეიცვლება თუ არა შედეგი, თუ მასას ან რადიუსს გავზრდით?',
    params: [
      { id: 'mode', ka: 'ცდა', type: 'select', options: [['race', 'შეჯიბრი დახრილ სიბრტყეზე'], ['skater', 'მოციგურავე: იმპულსის მომენტი']], value: 'race' },
      { id: 'h', ka: 'სიმაღლე h', min: .5, max: 5, step: .1, value: 2, unit: 'მ', show: p => p.mode === 'race' },
      { id: 'alpha', ka: 'დახრის კუთხე α', min: 5, max: 45, step: 1, value: 20, unit: '°', show: p => p.mode === 'race' },
      { id: 'arm', ka: 'ხელების სიგრძე (გაშლილი → მოკეცილი)', min: .1, max: .9, step: .01, value: .9, unit: 'მ', live: true, show: p => p.mode === 'skater' },
      { id: 'w0', ka: 'საწყისი კუთხური სიჩქარე (გაშლილ ხელებზე)', min: 1, max: 8, step: .5, value: 3, unit: 'რად/წმ', show: p => p.mode === 'skater' },
    ],
    dt: 1e-3,
    create(p) { return { t: 0, d: [0, 0, 0, 0], fin: [null, null, null, null], phi: 0, done: false }; },
    step(s, dt, p) {
      s.t += dt;
      if (p.mode === 'skater') { s.phi += skW(p) * dt; if (s.t > 60) s.done = true; return; }
      const a = p.alpha * DEG, Ls = p.h / Math.sin(a);
      BODIES.forEach(([, k], i) => {
        if (s.fin[i] != null) return;
        const acc = g0 * Math.sin(a) / (1 + k); s.d[i] = acc * s.t * s.t / 2;
        if (s.d[i] >= Ls) { s.d[i] = Ls; s.fin[i] = Math.sqrt(2 * Ls / acc); }
      });
      if (s.fin.every(x => x != null)) s.done = true;
    },
    autoplay: false,
    tEnd: p => p.mode === 'race' ? Math.sqrt(2 * p.h / Math.sin(p.alpha * DEG) / (g0 * Math.sin(p.alpha * DEG) / 2)) : 0,
    view(p) {
      if (p.mode === 'skater') return { x0: -1.6, x1: 1.6, y0: -.3, y1: 2.2 };
      const a = p.alpha * DEG, run = p.h / Math.tan(a), lane = p.h + .35;
      return { x0: -.3, x1: run + .6, y0: -.2, y1: 4 * lane - lane + p.h + .4 };
    },
    draw(G, s, p) {
      const C = L.C, ctx = G.ctx;
      if (p.mode === 'skater') {
        const arm = p.arm, ph = s.phi, cx = 0;
        G.ground(-1.6, 1.6);
        ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath();
        ctx.moveTo(G.X(cx - .12), G.Y(0)); ctx.lineTo(G.X(cx), G.Y(.85)); ctx.lineTo(G.X(cx + .12), G.Y(0)); ctx.moveTo(G.X(cx), G.Y(.85)); ctx.lineTo(G.X(cx), G.Y(1.5)); ctx.stroke();
        // arms: seen from the side, they swing round (foreshortened by cos φ)
        const ax = arm * Math.cos(ph), depth = Math.sin(ph);
        ctx.lineWidth = 5; ctx.strokeStyle = depth > 0 ? C.ball : C.ball2;
        ctx.beginPath(); ctx.moveTo(G.X(cx - ax), G.Y(1.42)); ctx.lineTo(G.X(cx + ax), G.Y(1.42)); ctx.stroke();
        ctx.restore();
        G.circle(cx - ax, 1.42, .06, C.line, C.ball, 2); G.circle(cx + ax, 1.42, .06, C.line, C.ball2, 2);
        G.circle(cx, 1.66, .13, C.ink, L.dark ? '#3a3a40' : '#fff', 3);
        // rotation arrow round the body
        ctx.save(); ctx.strokeStyle = C.force; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(G.X(cx), G.Y(1.05), 70, 16, 0, .2, Math.PI * 1.7); ctx.stroke(); ctx.restore();
        G.text('ω = ' + fmt(skW(p)) + ' რად/წმ', cx, 1.05, { dx: 80, font: F13 });
        return;
      }
      const a = p.alpha * DEG, run = p.h / Math.tan(a), lane = p.h + .35, rB = Math.min(.14, p.h * .09);
      BODIES.forEach(([name, k, col], i) => {
        const base = (3 - i) * lane;
        G.poly([[0, base], [run, base], [0, base + p.h]], C.earth, C.line, 1.5);
        const d = s.d[i], x = d * Math.cos(a) + Math.sin(a) * rB, y = base + p.h - d * Math.sin(a) + Math.cos(a) * rB;
        if (k > 0) {
          const ang = -d / rB; G.circle(x, y, rB, C.line, C[col], 2);
          if (k === 1) G.circle(x, y, rB * .72, C.line, C.card, 1.5);
          G.line(x, y, x + Math.cos(ang) * rB, y + Math.sin(ang) * rB, C.line, 2);
        } else G.box(x, y - rB * .1, rB * 2, rB * 1.8, -a, C[col]);
        G.text(name + (s.fin[i] != null ? `: ${fmt(s.fin[i])} წმ` : ''), run * .55, base + p.h * .62, { color: C.ink, font: F13 });
      });
    },
    readouts(s, p) {
      if (p.mode === 'skater') { const I = skI(p.arm); return [['I', fmt(I), 'კგ·მ²'], ['ω', fmt(skW(p)), 'რად/წმ'], ['L', fmt(I * skW(p)), 'კგ·მ²/წმ'], ['E_k', fmt(I * skW(p) ** 2 / 2), 'ჯ']]; }
      const a = p.alpha * DEG; return BODIES.map(([n, k], i) => ['a_' + (i + 1), fmt(g0 * Math.sin(a) / (1 + k)), 'მ/წმ²']).concat([['t', fmt(s.t), 'წმ']]);
    },
    formula: p => p.mode === 'skater' ? 'I₁ω₁ = I₂ω₂ (იმპულსის მომენტის შენახვა)' : 'a = g·sin α / (1 + I/mr²):   რგოლი k = 1, დისკო 1/2, ბურთი 2/5',
    series: p => p.mode === 'skater'
      ? [{ ka: 'ω(t)', unit: 'რად/წმ', get: (s, p) => skW(p), window: 10 }, { ka: 'E(t)', unit: 'ჯ', get: (s, p) => skI(p.arm) * skW(p) ** 2 / 2, window: 10 }]
      : [{ ka: 'v(t)', unit: 'მ/წმ', lines: BODIES.map(([n, k, col], i) => ({ ka: n.split(',')[0], color: col, get: (s, p) => { const a = g0 * Math.sin(p.alpha * DEG) / (1 + k); return a * (s.fin[i] != null ? s.fin[i] : s.t); } })) }],
  });
  // skater: body 2.5 kg·m² + two 3 kg hands at the arm length
  const skI = arm => 1.2 + 2 * 3 * arm * arm;
  const skW = p => skI(.9) * p.w0 / skI(p.arm);
})();
