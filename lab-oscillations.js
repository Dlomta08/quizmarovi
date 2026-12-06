/* Physics lab: oscillations and waves (see lab.js for the shape of a simulation). SI inside. Uses the pixel helpers
   that lab-electricity.js and lab-magnetism.js put on Lab.px, so it loads after them. */
(function () {
  'use strict';
  const L = window.Lab, { fmt, clamp, DEG } = L, reg = L.register;
  const { txt, rrect, seg, dot, sign, flowDots, arrowPx, sci, tUnit } = L.px;
  const FONT = '"Noto Sans Georgian", sans-serif', F13 = `600 13px ${FONT}`, F12 = `500 12px ${FONT}`, MATH = 'italic 600 15px "Cambria Math", "Times New Roman", serif';
  const ANY = () => ({ x0: 0, x1: 1, y0: 0, y1: 1 });
  const TAU = 2 * Math.PI;
  const cu = () => L.dark ? '#d6a066' : '#c8763c';
  // one RK4 step for y'' = acc(y, v, t)
  function rk4(s, dt, acc) {
    const { x, v, t } = s;
    const a1 = acc(x, v, t), x2 = x + v * dt / 2, v2 = v + a1 * dt / 2, a2 = acc(x2, v2, t + dt / 2);
    const x3 = x + v2 * dt / 2, v3 = v + a2 * dt / 2, a3 = acc(x3, v3, t + dt / 2), x4 = x + v3 * dt, v4 = v + a3 * dt, a4 = acc(x4, v4, t + dt);
    s.x = x + dt / 6 * (v + 2 * v2 + 2 * v3 + v4); s.v = v + dt / 6 * (a1 + 2 * a2 + 2 * a3 + a4); s.t = t + dt;
  }
  // the period from the times the oscillation passes its lowest value (v goes from − to +)
  function period(s, vOld) {
    if (vOld < 0 && s.v >= 0) { if (s.tm != null) s.Tm = s.t - s.tm; s.tm = s.t; }
  }
  // a small panel in pixels with a curve y(x) and a marker (resonance curves)
  function curvePanel(ctx, r, f, x0, x1, xMark, title, xl, marks = []) {
    const C = L.C; let hi = 0; const n = 160, ys = [];
    for (let i = 0; i <= n; i++) { const y = f(x0 + (x1 - x0) * i / n); ys.push(y); if (isFinite(y)) hi = Math.max(hi, y); }
    hi = hi * 1.1 || 1;
    rrect(ctx, r.x - 10, r.y - 28, r.w + 20, r.h + 58, 10, C.card, C.line, 2);
    txt(ctx, title, r.x, r.y - 14, { font: F12, color: C.ink });
    ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(r.x, r.y); ctx.lineTo(r.x, r.y + r.h); ctx.lineTo(r.x + r.w, r.y + r.h); ctx.stroke();
    ctx.strokeStyle = C.main; ctx.lineWidth = 2.5; ctx.beginPath();
    ys.forEach((y, i) => { const X = r.x + r.w * i / n, Y = r.y + r.h - r.h * clamp(y / hi, 0, 1.05); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke();
    marks.forEach(([xv, lab]) => { const X = r.x + r.w * (xv - x0) / (x1 - x0); if (X < r.x || X > r.x + r.w) return; ctx.strokeStyle = C.ghost; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(X, r.y); ctx.lineTo(X, r.y + r.h); ctx.stroke(); ctx.setLineDash([]); txt(ctx, lab, X, r.y + r.h + 12, { align: 'center', font: '500 11px ' + FONT, color: C.soft }); });
    const X = r.x + r.w * (xMark - x0) / (x1 - x0), Y = r.y + r.h - r.h * clamp(f(xMark) / hi, 0, 1.05);
    ctx.fillStyle = C.acc; ctx.beginPath(); ctx.arc(X, Y, 5.5, 0, 7); ctx.fill(); ctx.restore();
    txt(ctx, xl, r.x + r.w, r.y + r.h + 24, { align: 'right', font: '500 11px ' + FONT, color: C.soft });
  }

  /* =====================================================================================================
     1. a pendulum, a spring, forced oscillations and resonance
     ===================================================================================================== */
  const GS = [['9.8', 'დედამიწა (9,8)'], ['1.62', 'მთვარე (1,62)'], ['3.7', 'მარსი (3,7)'], ['24.8', 'იუპიტერი (24,8)']];
  const SP0 = .55;   // the spring block's rest position (m from the wall)
  const w0of = p => p.mode === 'pendulum' ? Math.sqrt(+p.g / p.l) : Math.sqrt(p.k / p.m);
  const ampForced = (p, f) => { const w = TAU * f, w0 = Math.sqrt(p.k / p.m), g = p.b / p.m; return p.F0 / p.m / Math.sqrt((w0 * w0 - w * w) ** 2 + (g * w) ** 2); };
  function oscAcc(p) {
    if (p.mode === 'pendulum') return (x, v) => -(+p.g) / p.l * Math.sin(x) - p.b / p.m * v;
    if (p.mode === 'spring') return (x, v) => -p.k / p.m * x - p.b / p.m * v;
    return (x, v, t) => (-p.k * x - p.b * v + p.F0 * Math.cos(TAU * p.fd * t)) / p.m;
  }
  const oscE = (s, p) => p.mode === 'pendulum'
    ? { k: p.m * (p.l * s.v) ** 2 / 2, p: p.m * (+p.g) * p.l * (1 - Math.cos(s.x)) }
    : { k: p.m * s.v * s.v / 2, p: p.k * s.x * s.x / 2 };
  reg('oscillator', {
    topics: ['osc-basics', 'pendulum', 'spring-pendulum', 'osc-frequency', 'resonance'],
    lead: 'მათემატიკური ქანქარის რხევის პერიოდი T = 2π√(l/g) მასაზე არ არის დამოკიდებული, ზამბარიანისა T = 2π√(m/k). რხევისას კინეტიკური და პოტენციური ენერგია ერთმანეთში გადადის. როცა გარე ძალის სიხშირე საკუთარს ემთხვევა, ამპლიტუდა მკვეთრად იზრდება — ეს რეზონანსია.',
    try: 'შეცვალე ქანქარის მასა: შეიცვალა პერიოდი? მიდი 60°-ზე მეტ ამპლიტუდაზე და შეადარე გაზომილი T ფორმულას. იძულებულ რხევაში ეძებე სიხშირე, რომელზეც ამპლიტუდა უდიდესია.',
    params: [
      { id: 'mode', ka: 'ცდა', type: 'select', options: [['pendulum', 'მათემატიკური ქანქარა'], ['spring', 'ზამბარიანი ქანქარა'], ['forced', 'იძულებითი რხევა, რეზონანსი']], value: 'pendulum' },
      { id: 'l', ka: 'ძაფის სიგრძე l', min: .2, max: 3, step: .1, value: 1, unit: 'მ', show: p => p.mode === 'pendulum' },
      { id: 'g', ka: 'სად ვართ (g, მ/წმ²)', type: 'select', options: GS, value: '9.8', show: p => p.mode === 'pendulum' },
      { id: 'a0', ka: 'გადახრის კუთხე', min: 2, max: 170, step: 1, value: 15, unit: '°', show: p => p.mode === 'pendulum' },
      { id: 'm', ka: 'მასა m', min: .1, max: 2, step: .05, value: .5, unit: 'კგ' },
      { id: 'k', ka: 'სიხისტე k', min: 5, max: 200, step: 5, value: 50, unit: 'ნ/მ', show: p => p.mode !== 'pendulum' },
      { id: 'x0', ka: 'საწყისი გადახრა', min: 0, max: 30, step: 1, value: 15, unit: 'სმ', show: p => p.mode === 'spring' },
      { id: 'b', ka: 'წინააღმდეგობა b', min: 0, max: 2, step: .02, value: 0, unit: 'კგ/წმ', show: p => p.mode !== 'forced' },
      { id: 'bf', ka: 'წინააღმდეგობა b', min: .05, max: 2, step: .05, value: .3, unit: 'კგ/წმ', show: p => p.mode === 'forced' },
      { id: 'F0', ka: 'გარე ძალის ამპლიტუდა F₀', min: .1, max: 3, step: .1, value: .5, unit: 'ნ', show: p => p.mode === 'forced' },
      { id: 'fd', ka: 'გარე ძალის სიხშირე ν', min: .1, max: 3, step: .01, value: .7, unit: 'ჰც', live: true, show: p => p.mode === 'forced' },
    ],
    autoplay: true, dt: 1e-3,
    create: p => ({ t: 0, x: p.mode === 'pendulum' ? p.a0 * DEG : p.mode === 'spring' ? p.x0 / 100 : 0, v: 0, tm: null, Tm: null, amp: 0, ampT: 0, done: false }),
    step(s, dt, p0) {
      const p = p0.mode === 'forced' ? { ...p0, b: p0.bf } : p0, vOld = s.v; rk4(s, dt, oscAcc(p)); period(s, vOld);
      // forced: the largest |x| over the last driving period
      if (p.mode === 'forced') { s.ampT += dt; s.ampMax = Math.max(s.ampMax || 0, Math.abs(s.x)); if (s.ampT > 1 / p.fd) { s.amp = s.ampMax; s.ampMax = 0; s.ampT = 0; } }
    },
    onLive(app) { app.s.amp = 0; app.s.ampMax = 0; app.s.ampT = 0; },
    view: p => p.mode === 'pendulum' ? { x0: -p.l * 1.15, x1: p.l * 1.15, y0: -p.l * 1.15, y1: p.l * .15 + .05 } : { x0: -.1, x1: 1.15, y0: -.35, y1: .3 },
    draw(G, s, p0, app) {
      const C = L.C, ctx = G.ctx, p = p0.mode === 'forced' ? { ...p0, b: p0.bf } : p0, A = G.area;
      if (p.mode === 'pendulum') {
        const bx = p.l * Math.sin(s.x), by = -p.l * Math.cos(s.x), r = .04 + .03 * Math.cbrt(p.m);
        G.wall(-p.l * .25, 0, p.l * .25, 0);
        G.line(0, 0, 0, -p.l, C.ghost, 1, [3, 4]);
        const a0 = p.a0 * DEG; ctx.save(); ctx.strokeStyle = C.ghost; ctx.setLineDash([3, 5]); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(G.X(0), G.Y(0), p.l * G.s, Math.PI / 2 - a0, Math.PI / 2 + a0); ctx.stroke(); ctx.restore();
        G.line(0, 0, bx, by, C.ink, 2);
        G.ball(bx, by, r * G.s, C.ball);
        const v = p.l * s.v; arrowPx(ctx, G.X(bx), G.Y(by), Math.cos(s.x) * v * 40, Math.sin(s.x) * v * 40, C.vel, 'v');
        G.text('φ = ' + fmt(s.x / DEG, 1) + '°', 0, -p.l * .25, { dx: 10, font: F13, bg: C.hl, color: C.onHl });
      } else {
        const x = SP0 + s.x, h = .14, by = -.2;
        G.ground(-.1, 1.15, by - h / 2 - .005);
        G.wall(0, by - h / 2, 0, .18);
        let ax = 0; if (p.mode === 'forced') { ax = .02 * Math.cos(TAU * p.fd * s.t); G.box(.03 + ax, by, .05, .12, 0, C.metal); }
        G.spring(.055 + (p.mode === 'forced' ? ax : 0), by, x - h / 2, by, 12, 10);
        G.line(SP0, by + h / 2 + .06, SP0, by - h / 2 - .005, C.ghost, 1.2, [4, 4]);
        G.box(x, by, h, h, 0, C.block, fmt(p.m) + ' კგ');
        arrowPx(ctx, G.X(x), G.Y(by + h / 2 + .03), s.v * 120, 0, C.vel, 'v');
        arrowPx(ctx, G.X(x), G.Y(by - h / 2 - .025), -p.k * s.x * 30, 0, C.force, 'F');
        G.text('x = ' + fmt(s.x * 100, 1) + ' სმ', x, by - h / 2 - .06, { align: 'center', font: F13, bg: C.hl, color: C.onHl });
      }
      // energy bars, and for forced oscillations the resonance curve
      const E = oscE(s, p), Et = E.k + E.p, top = Math.max(Et, app.data.E0 || 0) || 1;
      if (s.t === 0 || !app.data.E0) app.data.E0 = Et;
      if (A.w >= 520) G.bars(A.x + A.w - 150, A.y + A.h - 34, [{ ka: 'Eₖ', v: E.k, color: C.vel }, { ka: 'Eₚ', v: E.p, color: C.acc }, { ka: 'E', v: Et, color: C.ok }], top, 90, 'ენერგია');
      if (p.mode === 'forced') {
        const f0 = Math.sqrt(p.k / p.m) / TAU, r = { x: A.x + 20, y: A.y + 36, w: Math.min(260, A.w * .5), h: A.w >= 520 ? 110 : 70 };
        curvePanel(ctx, r, f => ampForced(p, f) * 100, .1, 3, p.fd, 'ამპლიტუდა (სმ) სიხშირეზე', 'ν, ჰც', [[f0, 'ν₀']]);
      }
    },
    readouts(s, p0) {
      const p = p0.mode === 'forced' ? { ...p0, b: p0.bf } : p0, E = oscE(s, p), T0 = TAU / w0of(p);
      const rows = [[p.mode === 'pendulum' ? 'φ' : 'x', p.mode === 'pendulum' ? fmt(s.x / DEG, 2) : fmt(s.x * 100, 2), p.mode === 'pendulum' ? '°' : 'სმ']];
      if (p.mode === 'forced') { rows.push(['A', fmt(s.amp * 100, 3), 'სმ'], ['A_თეორ', fmt(ampForced(p, p.fd) * 100, 3), 'სმ'], ['ν_0', fmt(1 / T0, 3), 'ჰც']); return rows; }
      rows.push(['T', s.Tm ? fmt(s.Tm, 4) : '…', 'წმ'], ['T_ფორმ', fmt(T0, 4), 'წმ'], ['E', fmt(E.k + E.p, 3), 'ჯ']);
      return rows;
    },
    formula(p) {
      if (p.mode === 'pendulum') return `T = 2π√(l/g) = 2π√(${fmt(p.l)} / ${fmt(+p.g)}) = ${fmt(TAU * Math.sqrt(p.l / +p.g), 4)} წმ (მცირე კუთხეებზე)`;
      if (p.mode === 'spring') return `T = 2π√(m/k) = 2π√(${fmt(p.m)} / ${fmt(p.k)}) = ${fmt(TAU * Math.sqrt(p.m / p.k), 4)} წმ`;
      return `რეზონანსი: ν ≈ ν₀ = √(k/m)/(2π) = ${fmt(Math.sqrt(p.k / p.m) / TAU, 3)} ჰც`;
    },
    series: p => [
      p.mode === 'pendulum' ? { ka: 'φ', unit: '°', window: 12, get: s => s.x / DEG } : { ka: 'x', unit: 'სმ', window: p.mode === 'forced' ? 25 : 12, get: s => s.x * 100 },
      { ka: 'v', unit: 'მ/წმ', window: 12, get: (s, p) => p.mode === 'pendulum' ? s.v * p.l : s.v },
      { ka: 'E', unit: 'ჯ', window: 12, lines: [{ ka: 'Eₖ', get: (s, p) => oscE(s, p.mode === 'forced' ? { ...p, b: p.bf } : p).k, color: 'vel' }, { ka: 'Eₚ', get: (s, p) => oscE(s, p).p, color: 'acc' }] },
    ],
  });

  /* =====================================================================================================
     2. waves on a string (the wave equation on a grid)
     ===================================================================================================== */
  const SL = 10, SN = 240, SDX = SL / SN, MARK = 6;
  reg('string-waves', {
    topics: ['mech-waves', 'wave-addition', 'osc-frequency'],
    lead: 'ტალღა რხევის გავრცელებაა: თოკის ყოველი წერტილი მხოლოდ ზევით-ქვევით მოძრაობს, ფორმა კი v სიჩქარით გადის. ტალღის სიგრძე λ = v/ν = vT. დამაგრებულ ბოლოზე ტალღა ირეკლება და ბრუნდება ამობრუნებული, თავისუფალზე — არა. პირდაპირი და არეკლილი ტალღების შეკრებით მდგარი ტალღა წარმოიქმნება.',
    try: 'გაუშვი ერთი იმპულსი დამაგრებულ და თავისუფალ ბოლოზე: რით განსხვავდება არეკლილი? ჰარმონიულ რხევაში მოძებნე სიხშირეები, რომლებზეც მდგარი ტალღა დიდდება: ν = n·v/(2L).',
    params: [
      { id: 'src', ka: 'მარცხენა ბოლო', type: 'select', options: [['pulse', 'ერთი იმპულსი'], ['sine', 'ჰარმონიული რხევა'], ['hand', 'ხელით (გადაათრიე ბოლო)']], value: 'pulse' },
      { id: 'end', ka: 'მარჯვენა ბოლო', type: 'select', options: [['fixed', 'დამაგრებული'], ['free', 'თავისუფალი (რგოლი ღეროზე)'], ['open', 'უსასრულო თოკი (არ აირეკლება)']], value: 'fixed' },
      { id: 'c', ka: 'ტალღის სიჩქარე v', min: 1, max: 10, step: .5, value: 4, unit: 'მ/წმ' },
      { id: 'f', ka: 'სიხშირე ν', min: .1, max: 3, step: .05, value: .6, unit: 'ჰც', live: true, show: p => p.src === 'sine' },
      { id: 'A', ka: 'ამპლიტუდა', min: 5, max: 50, step: 1, value: 25, unit: 'სმ', live: true, show: p => p.src !== 'hand' },
      { id: 'damp', ka: 'მილევა', min: 0, max: 1, step: .05, value: .05, unit: '1/წმ', live: true },
    ],
    autoplay: true,
    dt: p => .9 * SDX / p.c,
    create: () => ({ t: 0, y: new Float64Array(SN + 1), yo: new Float64Array(SN + 1), done: false }),
    step(s, dt, p, app) {
      const r2 = (p.c * dt / SDX) ** 2, y = s.y, yo = s.yo, yn = new Float64Array(SN + 1), k = 1 - p.damp * dt;
      for (let i = 1; i < SN; i++) yn[i] = y[i] + (y[i] - yo[i]) * k + r2 * (y[i + 1] - 2 * y[i] + y[i - 1]);
      const A = p.A / 100, t = s.t + dt;
      yn[0] = p.src === 'pulse' ? A * Math.exp(-(((t - .5) / .18) ** 2)) : p.src === 'sine' ? A * Math.sin(TAU * p.f * t) * Math.min(1, t * p.f) : (s.hy = (s.hy || 0) + ((app.data.hy || 0) - (s.hy || 0)) * Math.min(1, dt / .08));   // the hand follows the pointer smoothly
      if (p.end === 'fixed') yn[SN] = 0;
      else if (p.end === 'free') yn[SN] = yn[SN - 1];
      else { const q = (p.c * dt - SDX) / (p.c * dt + SDX); yn[SN] = y[SN - 1] + q * (yn[SN - 1] - y[SN]); }
      s.yo = y; s.y = yn; s.t = t;
    },
    view: () => ({ x0: -.6, x1: SL + .6, y0: -1.3, y1: 1.3 }),
    draw(G, s, p, app) {
      const C = L.C, ctx = G.ctx, y = s.y;
      G.line(0, 0, SL, 0, C.ghost, 1, [4, 5]);
      // the right end
      if (p.end === 'fixed') G.wall(SL + .05, -.8, SL + .05, .8);
      if (p.end === 'free') { G.line(SL, -1.1, SL, 1.1, C.metal, 5); G.circle(SL, y[SN], .07, C.ink, C.card, 2); }
      // the string, the marked point, the hand
      const pts = []; for (let i = 0; i <= SN; i++) pts.push([i * SDX, y[i]]);
      G.path(pts, C.ink, 3);
      if (p.end === 'open') { ctx.save(); ctx.globalAlpha = .4; G.line(SL, y[SN], SL + .6, y[SN], C.ink, 3, [4, 4]); ctx.restore(); G.text('→ ∞', SL + .3, -.35, { align: 'center', font: F12, color: C.soft }); }
      const mi = Math.round(MARK / SDX); G.ball(MARK, y[mi], 7, C.acc);
      G.line(-.25, y[0], 0, y[0], C.ink, 3); G.box(-.32, y[0], .14, .3, 0, p.src === 'hand' ? C.hl : C.metal);
      if (p.src === 'hand') G.text('გადაათრიე ზევით-ქვევით', -.3, .55, { font: F12, color: C.soft });
      if (p.src === 'sine') {
        const lam = p.c / p.f;
        if (lam < SL) { const yb = -1.05; G.line(.5, yb, .5 + lam, yb, C.main, 2); G.line(.5, yb - .08, .5, yb + .08, C.main, 2); G.line(.5 + lam, yb - .08, .5 + lam, yb + .08, C.main, 2); G.text('λ = ' + fmt(lam, 3) + ' მ', .5 + lam / 2, yb, { align: 'center', dy: -14, font: F13, color: C.main }); }
      }
      G.xScale(-1.2, 0, SL, 'მ');
    },
    readouts(s, p) {
      const rows = [['v', fmt(p.c, 3), 'მ/წმ']];
      if (p.src === 'sine') rows.push(['ν', fmt(p.f, 3), 'ჰც'], ['T', fmt(1 / p.f, 3), 'წმ'], ['λ', fmt(p.c / p.f, 3), 'მ']);
      if (p.end !== 'open') rows.push(['ν_1', fmt(p.end === 'fixed' ? p.c / (2 * SL) : p.c / (4 * SL), 3), 'ჰც']);
      rows.push(['y', fmt(s.y[Math.round(MARK / SDX)] * 100, 2), 'სმ']);
      return rows;
    },
    formula: p => p.src === 'sine' ? `λ = v/ν = ${fmt(p.c)} / ${fmt(p.f)} = ${fmt(p.c / p.f, 3)} მ` + (p.end === 'fixed' ? `;  მდგარი ტალღები: ν = n·v/(2L) = n · ${fmt(p.c / 2 / SL, 3)} ჰც` : '') : 'ტალღის ფორმა v სიჩქარით მოძრაობს, თოკის წერტილები კი ადგილზე ირხევა',
    series: [{ ka: 'y', unit: 'სმ', window: 15, get: s => s.y[Math.round(MARK / SDX)] * 100 }],
    pointer: {
      hover(w, s, p) { return p.src === 'hand' && Math.abs(w.x + .3) < .4 && Math.abs(w.y - s.y[0]) < .4 ? 'ns-resize' : ''; },
      down(w, s, p, app) { if (!this.hover(w, s, p)) return false; app.data.hy = clamp(w.y, -1, 1); if (!app.playing) app.play(true); return true; },
      move(w, s, p, app) { app.data.hy = clamp(w.y, -1, 1); },
    },
  });

  /* =====================================================================================================
     3. interference: two sources on water, two slits for light
     ===================================================================================================== */
  // the colour of light of wavelength nm
  function lightRGB(nm) {
    let r = 0, g = 0, b = 0;
    if (nm < 440) { r = (440 - nm) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = (510 - nm) / 20; }
    else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = (645 - nm) / 65; } else r = 1;
    return [r, g, b].map(v => Math.round(255 * clamp(v, 0, 1)));
  }
  const youngI = (p, y) => { const lam = p.nm * 1e-9, d = p.d * 1e-3, a = p.a * 1e-3, s = y / Math.hypot(y, p.D), b = Math.PI * a * s / lam, env = a > 0 && Math.abs(b) > 1e-9 ? (Math.sin(b) / b) ** 2 : 1; return Math.cos(Math.PI * d * s / lam) ** 2 * env; };
  const YMAX = .015;   // the screen shows ±15 mm
  reg('interference', {
    topics: ['wave-addition', 'interference'],
    lead: 'ორი ერთნაირი (კოჰერენტული) წყაროს ტალღები იკრიბება. სადაც სვლათა სხვაობა Δ = r₂ − r₁ ტალღის სიგრძის მთელი რიცხვია (Δ = kλ), ტალღები ერთმანეთს აძლიერებს — მაქსიმუმია; სადაც ნახევრების კენტი რიცხვია — აქრობს. სინათლისთვის ორ ჭრილზე ზოლების მანძილი Δx = λL/d.',
    try: 'გადაათრიე ზონდი ზოლებზე და შეხედე Δ/λ-ს. ორ ჭრილში გაზარდე d — ზოლები უახლოვდება ერთმანეთს. წითელ სინათლეზე ზოლები უფრო განიერია, ვიდრე ლურჯზე.',
    params: [
      { id: 'mode', ka: 'ცდა', type: 'select', options: [['water', 'ორი წყარო წყალზე'], ['young', 'იუნგის ცდა (ორი ჭრილი)']], value: 'water' },
      { id: 'show', ka: 'სურათი', type: 'select', options: [['wave', 'ტალღები ახლა'], ['int', 'საშუალო ინტენსივობა']], value: 'wave', live: true, show: p => p.mode === 'water' },
      { id: 'lam', ka: 'ტალღის სიგრძე λ', min: 1, max: 6, step: .1, value: 3, unit: 'სმ', live: true, show: p => p.mode === 'water' },
      { id: 'ds', ka: 'წყაროებს შორის მანძილი d', min: 2, max: 25, step: .5, value: 9, unit: 'სმ', live: true, show: p => p.mode === 'water' },
      { id: 'ph', ka: 'წყაროები ირხევა', type: 'select', options: [['0', 'ერთ ფაზაში'], ['1', 'საწინააღმდეგო ფაზაში']], value: '0', live: true, show: p => p.mode === 'water' },
      { id: 'nm', ka: 'სინათლის ტალღის სიგრძე λ', min: 400, max: 700, step: 5, value: 530, unit: 'ნმ', live: true, show: p => p.mode === 'young' },
      { id: 'd', ka: 'ჭრილებს შორის მანძილი d', min: .05, max: 1, step: .01, value: .2, unit: 'მმ', live: true, show: p => p.mode === 'young' },
      { id: 'a', ka: 'ჭრილის სიგანე', min: 0, max: .15, step: .005, value: 0, unit: 'მმ', live: true, show: p => p.mode === 'young' },
      { id: 'D', ka: 'ეკრანამდე მანძილი L', min: .5, max: 3, step: .1, value: 1, unit: 'მ', live: true, show: p => p.mode === 'young' },
    ],
    autoplay: true, dt: 1 / 60,
    create: () => ({ t: 0, done: false }),
    step(s, dt) { s.t += dt; },
    view: p => p.mode === 'water' ? { x0: -.06, x1: .6, y0: -.3, y1: .3 } : ANY(),
    onReset(app) { if (!app.data.pr) app.data.pr = { x: .35, y: .08 }; if (app.data.py == null) app.data.py = .004; },
    draw(G, s, p, app) { return p.mode === 'water' ? drawWater(G, s, p, app) : drawYoung(G, s, p, app); },
    readouts(s, p, app) {
      if (p.mode === 'water') { const pr = app.data.pr || { x: .35, y: .08 }, d = p.ds / 100, D = Math.hypot(pr.x, pr.y + d / 2) - Math.hypot(pr.x, pr.y - d / 2), q = D / (p.lam / 100); return [['Δ', fmt(D * 100, 3), 'სმ'], ['Δ/λ', fmt(q, 3), ''], ['λ', fmt(p.lam), 'სმ']]; }
      const y = app.data.py || 0, dx = p.nm * 1e-9 * p.D / (p.d * 1e-3), D = p.d * 1e-3 * y / Math.hypot(y, p.D);
      return [['Δx', fmt(dx * 1e3, 3), 'მმ'], ['y', fmt(y * 1e3, 3), 'მმ'], ['Δ/λ', fmt(D / (p.nm * 1e-9), 3), ''], ['I', fmt(youngI(p, y), 3), '']];
    },
    formula(p) {
      if (p.mode === 'water') return p.ph === '0' ? 'მაქსიმუმი: Δ = kλ,  მინიმუმი: Δ = (2k + 1)λ/2' : 'საწინააღმდეგო ფაზებში პირიქითაა: მინიმუმი Δ = kλ-ზე';
      return `Δx = λL/d = ${fmt(p.nm)}·10⁻⁹ · ${fmt(p.D)} / ${fmt(p.d * 1e-3, 5)} = ${fmt(p.nm * 1e-9 * p.D / (p.d * 1e-3) * 1e3, 3)} მმ`;
    },
    pointer: {
      hover(w, s, p, app) { if (p.mode === 'water') { const pr = app.data.pr, G = app.G; return Math.hypot(G.X(w.x) - G.X(pr.x), G.Y(w.y) - G.Y(pr.y)) < 18; } return app.data.screen && Math.abs(G2px(app, w).x - app.data.screen.x) < 40 ? 'ns-resize' : ''; },
      down(w, s, p, app) { const h = this.hover(w, s, p, app); if (h) this.move(w, s, p, app); return h; },
      move(w, s, p, app) {
        if (p.mode === 'water') { app.data.pr = { x: clamp(w.x, .01, .6), y: clamp(w.y, -.3, .3) }; return; }
        const sc = app.data.screen, py = G2px(app, w).y; app.data.py = clamp((sc.y0 + sc.h / 2 - py) / (sc.h / 2) * YMAX, -YMAX, YMAX);
      },
    },
  });
  const G2px = (app, w) => ({ x: app.G.X(w.x), y: app.G.Y(w.y) });
  function drawWater(G, s, p, app) {
    const C = L.C, ctx = G.ctx, W = ctx.canvas.clientWidth, H = ctx.canvas.clientHeight, st = 4, nx = Math.ceil(W / st), ny = Math.ceil(H / st);
    const d = p.ds / 100, k = TAU / (p.lam / 100), ph = p.ph === '1' ? Math.PI : 0, w = TAU * .8 * s.t;
    // the distances only change with the sources or the window: keep them
    const key = [W, H, d, Math.round(G.s * 100), Math.round(G.X(0))].join();
    if (app.data.wkey !== key) {
      app.data.wkey = key; const r1 = new Float32Array(nx * ny), r2 = new Float32Array(nx * ny);
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = G.wx(i * st + st / 2), y = G.wy(j * st + st / 2); r1[j * nx + i] = Math.hypot(x, y - d / 2); r2[j * nx + i] = Math.hypot(x, y + d / 2); }
      app.data.r = [r1, r2]; app.data.cv = document.createElement('canvas'); app.data.cv.width = nx; app.data.cv.height = ny;
    }
    const [r1, r2] = app.data.r, cv = app.data.cv, c2 = cv.getContext('2d'), img = c2.createImageData(nx, ny), D = img.data;
    const dark = L.dark, base = dark ? [30, 32, 38] : [250, 251, 255], hiC = dark ? [120, 190, 255] : [30, 100, 210];
    for (let n = 0; n < nx * ny; n++) {
      const a1 = 1 / Math.sqrt(r1[n] * 8 + .3), a2 = 1 / Math.sqrt(r2[n] * 8 + .3), amp = a1 + a2;
      let v;
      if (p.show === 'int') v = (a1 * a1 + a2 * a2 + 2 * a1 * a2 * Math.cos(k * (r2[n] - r1[n]) + ph)) / (amp * amp);   // 0..1
      else v = .5 + .5 * (a1 * Math.cos(k * r1[n] - w) + a2 * Math.cos(k * r2[n] - w + ph)) / amp;
      const f = clamp(v, 0, 1) * (p.show === 'int' ? 1 : .9), o = n * 4;
      D[o] = base[0] + (hiC[0] - base[0]) * f; D[o + 1] = base[1] + (hiC[1] - base[1]) * f; D[o + 2] = base[2] + (hiC[2] - base[2]) * f; D[o + 3] = 255;
    }
    c2.putImageData(img, 0, 0);
    ctx.save(); ctx.imageSmoothingEnabled = true; ctx.drawImage(cv, 0, 0, nx * st, ny * st); ctx.restore();
    // the sources and the probe with the two paths
    const pr = app.data.pr || { x: .35, y: .08 };
    G.line(0, d / 2, pr.x, pr.y, C.acc, 1.5, [5, 4]); G.line(0, -d / 2, pr.x, pr.y, C.force, 1.5, [5, 4]);
    G.ball(0, d / 2, 7, C.ball); G.ball(0, -d / 2, 7, C.ball);
    G.text('S₁', 0, d / 2, { dx: -24, font: F13 }); G.text('S₂', 0, -d / 2, { dx: -24, font: F13 });
    const D2 = Math.hypot(pr.x, pr.y + d / 2) - Math.hypot(pr.x, pr.y - d / 2), q = D2 / (p.lam / 100), frac = Math.abs(q - Math.round(q));
    const isMax = p.ph === '0' ? frac < .12 : Math.abs(frac - .5) < .12, isMin = p.ph === '0' ? Math.abs(frac - .5) < .12 : frac < .12;
    ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5; ctx.fillStyle = C.card; ctx.beginPath(); ctx.arc(G.X(pr.x), G.Y(pr.y), 9, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
    G.text('Δ = ' + fmt(q, 2) + 'λ' + (isMax ? ' — მაქსიმუმი' : isMin ? ' — მინიმუმი' : ''), pr.x, pr.y, { dy: -24, align: 'center', font: F13, bg: C.hl, color: C.onHl });
  }
  function drawYoung(G, s, p, app) {
    const C = L.C, ctx = G.ctx, A = G.area, [R, Gc, B] = lightRGB(p.nm), col = `rgb(${R},${Gc},${B})`;
    const h = Math.min(A.h - 40, 420), x0 = A.x + 20, y0 = A.y + (A.h - h) / 2, cy = y0 + h / 2;
    const bx = x0 + Math.min(110, A.w * .18), sx = A.x + A.w - Math.min(250, A.w * .38), sw = 26;
    app.data.screen = { x: sx + sw / 2, y0, h };
    // lamp and the beam to the slits
    dot(ctx, x0 + 14, cy, 13, col, C.line);
    ctx.save(); ctx.fillStyle = `rgba(${R},${Gc},${B},.18)`; ctx.beginPath(); ctx.moveTo(x0 + 26, cy - 8); ctx.lineTo(bx, cy - 40); ctx.lineTo(bx, cy + 40); ctx.lineTo(x0 + 26, cy + 8); ctx.fill(); ctx.restore();
    // the barrier with two slits (not to scale)
    const gap = clamp(14 + p.d * 60, 18, 74), slit = clamp(6 + p.a * 40, 6, 12);
    // light spreading from both slits to the screen
    ctx.save(); ctx.fillStyle = `rgba(${R},${Gc},${B},${L.dark ? .06 : .1})`; [-1, 1].forEach(k => { ctx.beginPath(); ctx.moveTo(bx + 4, cy + k * gap / 2); ctx.lineTo(sx, y0); ctx.lineTo(sx, y0 + h); ctx.fill(); }); ctx.restore();
    rrect(ctx, bx - 4, y0, 8, h / 2 - gap / 2 - slit / 2, 1, C.ink, null); rrect(ctx, bx - 4, cy - gap / 2 + slit / 2, 8, gap - slit, 1, C.ink, null); rrect(ctx, bx - 4, cy + gap / 2 + slit / 2, 8, h / 2 - gap / 2 - slit / 2, 1, C.ink, null);
    // the screen: brightness along it
    for (let py = 0; py < h; py++) { const y = (h / 2 - py) / (h / 2) * YMAX, I = youngI(p, y); ctx.fillStyle = `rgba(${R},${Gc},${B},${I})`; ctx.fillRect(sx, y0 + py, sw, 1.2); }
    ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.strokeRect(sx, y0, sw, h); ctx.restore();
    // the intensity curve next to the screen
    const gx = sx + sw + 14, gw = Math.min(110, A.x + A.w - gx - 6);
    if (gw > 30) { ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(gx, y0); ctx.lineTo(gx, y0 + h); ctx.stroke(); ctx.strokeStyle = C.main; ctx.lineWidth = 2; ctx.beginPath(); for (let py = 0; py <= h; py++) { const I = youngI(p, (h / 2 - py) / (h / 2) * YMAX), X = gx + I * gw; py ? ctx.lineTo(X, y0 + py) : ctx.moveTo(X, y0 + py); } ctx.stroke(); ctx.restore(); }
    // rays to the probe point on the screen
    const py = cy - (app.data.py || 0) / YMAX * h / 2;
    seg(ctx, [[bx, cy - gap / 2], [sx, py]], C.acc, 1.5, [5, 4]); seg(ctx, [[bx, cy + gap / 2], [sx, py]], C.force, 1.5, [5, 4]);
    arrowPx(ctx, sx - 18, py, 14, 0, C.ink, '', 2.5);
    txt(ctx, 'y = ' + fmt((app.data.py || 0) * 1e3, 2) + ' მმ', sx - 22, py - 16, { align: 'right', font: F13, bg: C.hl });
    // scale marks on the screen in mm
    for (let mm = -15; mm <= 15; mm += 5) { const yy = cy - mm / 15 * h / 2; seg(ctx, [[sx - 6, yy], [sx, yy]], C.soft, 1.2); txt(ctx, fmt(mm), sx - 9, yy, { align: 'right', font: '500 11px ' + FONT, color: C.soft }); }
    txt(ctx, 'ეკრანი, მმ', sx + sw / 2, y0 - 14, { align: 'center', font: F12, color: C.soft });
    if (A.w >= 520) { txt(ctx, 'd = ' + fmt(p.d) + ' მმ', bx, y0 + h + 16, { align: 'center', font: F12, color: C.soft }); txt(ctx, 'L = ' + fmt(p.D) + ' მ (სურათი მასშტაბში არ არის)', (bx + sx) / 2, y0 + h + 16, { align: 'center', font: F12, color: C.soft }); }
    else txt(ctx, 'სურათი მასშტაბში არ არის', x0, y0 + h + 16, { font: F12, color: C.soft });
  }

  /* =====================================================================================================
     4. the Doppler effect
     ===================================================================================================== */
  const CS = 340, DX0 = -80, DX1 = 80, SPACE = 16;   // sound speed; the source's path; wavefronts drawn SPACE m apart in still air
  const srcX = (p, t) => DX0 + p.vs * t;
  // the frequency heard at point o at time t: from the moment te the sound now arriving was sent
  function heard(p, o, t) {
    const vs = p.vs; if (vs >= CS) return null;
    let lo = -1e3, hi = t;
    for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2, d = Math.hypot(o.x - srcX(p, m), o.y); if (CS * (t - m) > d) lo = m; else hi = m; }
    const te = (lo + hi) / 2, dx = o.x - srcX(p, te), cos = dx / (Math.hypot(dx, o.y) || 1);
    return { f: p.f / (1 - vs / CS * cos), te };
  }
  let audio = null;
  function beep(freqs) {
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      let t = audio.currentTime + .05;
      freqs.forEach(f => { if (!f || !isFinite(f) || f > 8000) { t += .7; return; } const o = audio.createOscillator(), g = audio.createGain(); o.frequency.value = f; o.type = 'sine'; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.15, t + .03); g.gain.setValueAtTime(.15, t + .5); g.gain.linearRampToValueAtTime(0, t + .58); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .6); t += .7; });
    } catch (e) { /* no sound */ }
  }
  reg('doppler', {
    topics: ['doppler', 'sound', 'mech-waves'],
    lead: 'მოძრავი წყარო ყოველ მომდევნო ტალღის ფრონტს უკვე სხვა ადგილიდან უშვებს: წინ ფრონტები მჭიდროდაა (ბგერა მაღალია), უკან — იშვიათად (დაბალია): ν = ν₀/(1 − v/c) და ν = ν₀/(1 + v/c). ბგერის სიჩქარეზე სწრაფი წყაროს ფრონტები კონუსს ქმნის (მახის კონუსი) — ეს ბგერითი დარტყმაა.',
    try: 'მოათავსე მსმენელი გზასთან ახლოს და ნახე გრაფიკზე, როგორ ეცემა სიხშირე, როცა წყარო ჩაუვლის. გადააჭარბე 340 მ/წმ-ს.',
    params: [
      { id: 'vs', ka: 'წყაროს სიჩქარე v', min: 0, max: 600, step: 5, value: 120, unit: 'მ/წმ' },
      { id: 'f', ka: 'წყაროს სიხშირე ν₀', min: 100, max: 1000, step: 10, value: 440, unit: 'ჰც' },
    ],
    autoplay: true, dt: 1 / 600, timeScale: .25,
    create: () => ({ t: 0, fr: [], n: -1, fh: null, done: false }),
    onReset(app) { if (!app.data.ob) app.data.ob = { x: 20, y: -18 }; },
    step(s, dt, p, app) {
      s.t += dt; const k = Math.floor(s.t * CS / SPACE);
      if (k > s.n && srcX(p, s.t) <= DX1) { s.n = k; s.fr.push({ x: srcX(p, s.t), t: s.t }); }
      s.fr = s.fr.filter(f => CS * (s.t - f.t) < 260);
      const h = heard(p, app.data.ob || { x: 20, y: -18 }, s.t); s.fh = h && h.te >= 0 && srcX(p, h.te) <= DX1 ? h.f : null;
      if (srcX(p, s.t) > DX1 + 120 || p.vs === 0 && s.t > 1.2) s.done = true;
    },
    view: () => ({ x0: -100, x1: 100, y0: -50, y1: 50 }),
    draw(G, s, p, app) {
      const C = L.C, ctx = G.ctx, x = srcX(p, s.t);
      G.line(DX0, 0, DX1, 0, C.ghost, 1.5, [6, 6]);
      ctx.save(); ctx.lineWidth = 2;
      s.fr.forEach(f => { const r = CS * (s.t - f.t); ctx.strokeStyle = C.main; ctx.globalAlpha = clamp(1 - r / 260, .1, .9); ctx.beginPath(); ctx.arc(G.X(f.x), G.Y(0), r * G.s, 0, 7); ctx.stroke(); });
      ctx.restore();
      if (p.vs > CS && x > DX0) { const a = Math.asin(CS / p.vs), len = 200; [1, -1].forEach(sg => G.line(x, 0, x - len * Math.cos(a), sg * len * Math.sin(a), C.acc, 2.5)); }
      if (x <= DX1 + 5) { G.box(x, 0, 9, 5, 0, C.ball); arrowPx(ctx, G.X(x) + 22, G.Y(0), clamp(p.vs / 6, 0, 90), 0, C.vel, 'v'); }
      // the listener
      const ob = app.data.ob || { x: 20, y: -18 };
      dot(ctx, G.X(ob.x), G.Y(ob.y), 12, C.card, C.ink); txt(ctx, '👂', G.X(ob.x), G.Y(ob.y) + 1, { align: 'center', font: '14px sans-serif' });
      G.text(s.fh ? 'ესმის ' + fmt(s.fh, 3) + ' ჰც' : 'ჯერ არ ესმის', ob.x, ob.y, { dy: 26, align: 'center', font: F13, bg: C.hl, color: C.onHl });
      txt(ctx, 'ნაჩვენებია ზოგი ტალღის ფრონტი', G.area.x + G.area.w - 6, G.area.y + G.area.h - 10, { align: 'right', font: F12, color: C.soft });
    },
    readouts(s, p) {
      const rows = [['ν_წინ', p.vs < CS ? fmt(p.f / (1 - p.vs / CS), 4) : '—', 'ჰც'], ['ν_უკან', fmt(p.f / (1 + p.vs / CS), 4), 'ჰც'], ['ν_მსმ', s.fh ? fmt(s.fh, 4) : '—', 'ჰც'], ['M', fmt(p.vs / CS, 3), '']];
      return rows;
    },
    formula: p => p.vs > CS ? `წყარო ბგერაზე სწრაფია: მახის კონუსი, sin α = c/v = ${fmt(CS / p.vs, 3)}` : `წინ: ν = ν₀/(1 − v/c) = ${fmt(p.f)} / (1 − ${fmt(p.vs)}/340) = ${fmt(p.f / (1 - p.vs / CS), 4)} ჰც`,
    series: [{ ka: 'ν_მსმ', unit: 'ჰც', get: s => s.fh == null ? NaN : s.fh, zero: false }],
    actions: [{ ka: 'მოსმენა: ν₀, წინ, უკან', icon: 'fa-volume-high', run(app) { const p = app.p; beep([p.f, p.vs < CS ? p.f / (1 - p.vs / CS) : null, p.f / (1 + p.vs / CS)]); } }],
    pointer: {
      hover(w, s, p, app) { const o = app.data.ob, G = app.G; return Math.hypot(G.X(w.x) - G.X(o.x), G.Y(w.y) - G.Y(o.y)) < 18; },
      down(w, s, p, app) { return this.hover(w, s, p, app); },
      move(w, s, p, app) { app.data.ob = { x: clamp(w.x, -98, 98), y: clamp(w.y, -48, 48) }; },
    },
  });

  /* =====================================================================================================
     5. the LC circuit
     ===================================================================================================== */
  const lcT = p => TAU * Math.sqrt(p.L * 1e-3 * p.C * 1e-6);
  reg('lc', {
    topics: ['lc-circuit', 'em-waves'],
    lead: 'დამუხტული კონდენსატორი კოჭის გავლით განიმუხტება, დენი კი კოჭის თვითინდუქციის გამო მყისვე არ ჩერდება და კონდენსატორს საპირისპიროდ დამუხტავს. ელექტრული ველის ენერგია q²/(2C) და მაგნიტური ველის ენერგია LI²/2 ერთმანეთში გადადის — ასე ირხევა კონტური, T = 2π√(LC) (ტომსონის ფორმულა).',
    try: 'გაოთხმაგე C: რამდენჯერ გაიზარდა პერიოდი? დაამატე წინაღობა — რხევა მიილევა, ენერგია სითბოდ გადადის.',
    params: [
      { id: 'C', ka: 'ტევადობა C', min: 1, max: 100, step: 1, value: 10, unit: 'მკფ' },
      { id: 'L', ka: 'ინდუქციურობა L', min: 10, max: 1000, step: 10, value: 100, unit: 'მჰნ' },
      { id: 'R', ka: 'წინაღობა R', min: 0, max: 50, step: 1, value: 0, unit: 'Ω' },
      { id: 'U0', ka: 'საწყისი ძაბვა U₀', min: 1, max: 20, step: 1, value: 10, unit: 'ვ' },
    ],
    autoplay: true, dt: p => lcT(p) / 1000, timeScale: p => lcT(p) / 3,
    create: p => ({ t: 0, x: p.C * 1e-6 * p.U0, v: 0, ph: 0, tm: null, Tm: null, done: false }),
    step(s, dt, p) { const Lh = p.L * 1e-3, C = p.C * 1e-6, vOld = s.v; rk4(s, dt, (q, i) => -q / (Lh * C) - p.R / Lh * i); period(s, vOld); s.ph += s.v / (p.C * 1e-6 * p.U0 * TAU / lcT(p)) * dt / lcT(p) * 3; },
    view: ANY,
    draw(G, s, p) {
      const C = L.C, ctx = G.ctx, A = G.area, w = Math.min(A.w - 200, 380), h = Math.min(A.h - 40, 240), x0 = A.x + 20, y0 = A.y + (A.h - h) / 2;
      const Cc = p.C * 1e-6, Lh = p.L * 1e-3, q0 = Cc * p.U0, f = s.x / q0, Im = q0 * TAU / lcT(p), fi = s.v / Im, xr = x0 + w, cyy = y0 + h / 2;
      // capacitor on the left, coil on the right
      seg(ctx, [[x0, cyy - 10], [x0, y0], [xr, y0], [xr, y0 + h * .22]], C.ink); seg(ctx, [[x0, cyy + 10], [x0, y0 + h], [xr, y0 + h], [xr, y0 + h * .78]], C.ink);
      seg(ctx, [[x0 - 26, cyy - 10], [x0 + 26, cyy - 10]], C.ink, 4); seg(ctx, [[x0 - 26, cyy + 10], [x0 + 26, cyy + 10]], C.ink, 4);
      const n = Math.round(Math.abs(f) * 6); for (let k = 0; k < n; k++) { const xx = x0 - 20 + k * 8; sign(ctx, xx, cyy - 20, f > 0, 3.2); sign(ctx, xx, cyy + 20, f < 0, 3.2); }
      // the electric field between the plates
      if (Math.abs(f) > .05) for (let k = -2; k <= 2; k++) arrowPx(ctx, x0 + k * 9, f > 0 ? cyy - 7 : cyy + 7, 0, (f > 0 ? 14 : -14) * Math.abs(f), C.acc, '', 1.3);
      // coil and its magnetic field
      if (Math.abs(fi) > .05) { const gr = ctx.createRadialGradient(xr, cyy, 4, xr, cyy, 70); gr.addColorStop(0, `rgba(120,170,255,${.45 * fi * fi})`); gr.addColorStop(1, 'rgba(120,170,255,0)'); ctx.save(); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(xr, cyy, 70, 0, 7); ctx.fill(); ctx.restore(); }
      ctx.save(); ctx.strokeStyle = cu(); ctx.lineWidth = 3; ctx.beginPath(); const c0 = y0 + h * .22, c1 = y0 + h * .78;
      for (let k = 0; k < 7; k++) { const yy = c0 + (c1 - c0) * (k + .5) / 7, rr = (c1 - c0) / 14; ctx.moveTo(xr, yy - rr); ctx.arc(xr, yy, rr, -Math.PI / 2, Math.PI / 2); } ctx.stroke(); ctx.restore();
      if (Math.abs(fi) > .02) { const loop = [[x0, y0 + 4], [xr, y0], [xr, y0 + h], [x0, y0 + h]]; flowDots(ctx, fi > 0 ? [[x0, cyy - 12], [x0, y0], [xr, y0], [xr, y0 + h * .2]] : [[xr, y0 + h * .2], [xr, y0], [x0, y0], [x0, cyy - 12]], Math.abs(s.ph), 24, C.vel, 3); void loop; }
      txt(ctx, 'C = ' + fmt(p.C) + ' მკფ', x0 + 34, cyy, { font: F13 }); txt(ctx, 'L = ' + fmt(p.L) + ' მჰნ', xr + 22, cyy, { font: F13 });
      if (p.R) { rrect(ctx, x0 + w / 2 - 26, y0 + h - 9, 52, 18, 3, C.card, C.ink); txt(ctx, fmt(p.R) + ' Ω', x0 + w / 2, y0 + h + 22, { align: 'center', font: F12 }); }
      const WC = s.x * s.x / (2 * Cc), WL = Lh * s.v * s.v / 2, W0 = q0 * q0 / (2 * Cc);
      if (A.w >= 520) G.bars(A.x + A.w - 130, A.y + A.h * .5 + 60, [{ ka: 'W_C', v: WC, color: C.acc }, { ka: 'W_L', v: WL, color: C.vel }], W0, 110, 'ენერგია');
    },
    readouts(s, p) { const Cc = p.C * 1e-6, Lh = p.L * 1e-3, [tu, tn] = tUnit(lcT(p)); return [['q', fmt(s.x * 1e6, 3), 'მკკლ'], ['I', fmt(s.v * 1e3, 3), 'მა'], ['U_C', fmt(s.x / Cc, 3), 'ვ'], ['T', s.Tm ? fmt(s.Tm / tu, 4) : '…', tn], ['W', fmt((s.x * s.x / (2 * Cc) + Lh * s.v * s.v / 2) * 1e3, 4), 'მჯ']]; },
    formula: p => { const [tu, tn] = tUnit(lcT(p)); return `T = 2π√(LC) = 2π√(${fmt(p.L * 1e-3, 3)} · ${fmt(p.C)}·10⁻⁶) = ${fmt(lcT(p) / tu, 4)} ${tn}`; },
    series(p) {
      const [tu, tn] = tUnit(lcT(p));
      return [
        { ka: 'q, I', unit: '', tScale: tu, tUnit: tn, window: 3 * lcT(p) / tu, lines: [{ ka: 'q, მკკლ', get: s => s.x * 1e6, color: 'acc' }, { ka: 'I, მა', get: s => s.v * 1e3, color: 'vel' }] },
        { ka: 'W', unit: 'მჯ', tScale: tu, tUnit: tn, window: 3 * lcT(p) / tu, lines: [{ ka: 'W_C', get: (s, p) => s.x * s.x / (2 * p.C * 1e-6) * 1e3, color: 'acc' }, { ka: 'W_L', get: (s, p) => p.L * 1e-3 * s.v * s.v / 2 * 1e3, color: 'vel' }] },
      ];
    },
  });

  /* =====================================================================================================
     6. an AC circuit: R, L, C in series, phasors, resonance
     ===================================================================================================== */
  function acOf(p) {
    const w = TAU * p.f, XL = p.useL ? w * p.L * 1e-3 : 0, XC = p.useC ? 1 / (w * p.C * 1e-6) : 0, X = XL - XC, Z = Math.hypot(p.R, X), Im = p.Um / Z, phi = Math.atan2(X, p.R);
    return { w, XL, XC, Z, Im, phi, f0: p.useL && p.useC ? 1 / (TAU * Math.sqrt(p.L * 1e-3 * p.C * 1e-6)) : null };
  }
  reg('ac', {
    topics: ['ac', 'ac-circuit', 'ac-power'],
    lead: 'ცვლადი დენის წრედში კოჭს აქვს ინდუქციური წინაღობა X_L = ωL, კონდენსატორს — ტევადური X_C = 1/(ωC). სრული წინაღობა Z = √(R² + (X_L − X_C)²), ძაბვა და დენი φ კუთხით არიან წანაცვლებული. როცა X_L = X_C, დენი უდიდესია — ძაბვების რეზონანსი, ν₀ = 1/(2π√(LC)).',
    try: 'ვექტორულ დიაგრამაზე ნახე: U_L დენს 90°-ით უსწრებს, U_C — 90°-ით ჩამორჩება. შეცვალე სიხშირე და იპოვე რეზონანსი: დენი უდიდესია, φ = 0.',
    params: [
      { id: 'Um', ka: 'ძაბვის ამპლიტუდა U_m', min: 1, max: 50, step: 1, value: 20, unit: 'ვ', live: true },
      { id: 'f', ka: 'სიხშირე ν', min: 10, max: 1000, step: 5, value: 100, unit: 'ჰც', live: true },
      { id: 'R', ka: 'აქტიური წინაღობა R', min: 1, max: 200, step: 1, value: 20, unit: 'Ω', live: true },
      { id: 'useL', ka: 'კოჭა წრედშია', type: 'check', value: true },
      { id: 'L', ka: 'ინდუქციურობა L', min: 1, max: 500, step: 1, value: 100, unit: 'მჰნ', live: true, show: p => p.useL },
      { id: 'useC', ka: 'კონდენსატორი წრედშია', type: 'check', value: true },
      { id: 'C', ka: 'ტევადობა C', min: 1, max: 100, step: 1, value: 20, unit: 'მკფ', live: true, show: p => p.useC },
    ],
    autoplay: true, dt: p => 1 / (p.f * 300), timeScale: p => .5 / p.f,
    create: () => ({ t: 0, done: false }),
    step(s, dt) { s.t += dt; },
    onLive(app) { app.clearRec(); },
    view: ANY,
    draw(G, s, p) {
      const C = L.C, ctx = G.ctx, A = G.area, a = acOf(p), wt = a.w * s.t;
      // phasor diagram: the current phasor turns with ωt − φ; U_R along it, U_L ahead, U_C behind
      const R0 = clamp(Math.min(A.h * .34, A.w * .26), 60, 170), cx = A.x + R0 + 30, cy = A.y + A.h * .52, k = R0 / Math.max(p.Um, a.Im * Math.max(p.R, a.XL, a.XC));
      const ang = wt - a.phi, vec = (mag, off, col, lab, from = [0, 0]) => { const x = Math.cos(ang + off) * mag * k, y = Math.sin(ang + off) * mag * k; arrowPx(ctx, cx + from[0], cy - from[1], x, -y, col, lab, 3); return [from[0] + x, from[1] + y]; };
      ctx.save(); ctx.strokeStyle = C.ghost; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.arc(cx, cy, p.Um * k, 0, 7); ctx.stroke(); ctx.restore();
      seg(ctx, [[cx - R0 - 10, cy], [cx + R0 + 10, cy]], C.ghost, 1); seg(ctx, [[cx, cy - R0 - 10], [cx, cy + R0 + 10]], C.ghost, 1);
      let e = vec(a.Im * p.R, 0, C.ok, 'U_R');
      if (p.useL) e = vec(a.Im * a.XL, Math.PI / 2, C.force, 'U_L', e);
      if (p.useC) e = vec(a.Im * a.XC, -Math.PI / 2, C.vel, 'U_C', e);
      vec(p.Um, a.phi, C.acc, 'U');
      // instantaneous values: projections on the vertical axis
      txt(ctx, 'ვექტორული დიაგრამა', cx, cy - R0 - 26, { align: 'center', font: F12, color: C.soft });
      // the series circuit strip
      const sx = A.x + 2 * R0 + 100, sw = A.x + A.w - sx - 10, sy = A.y + 30;
      if (sw > 220) {
        const parts = [['~', '']].concat([['R', fmt(p.R) + ' Ω']], p.useL ? [['L', fmt(p.L) + ' მჰნ']] : [], p.useC ? [['C', fmt(p.C) + ' მკფ']] : []);
        seg(ctx, [[sx, sy], [sx + sw, sy]], C.ink, 2);
        parts.forEach(([n, v], i) => { const x = sx + sw * (i + .5) / parts.length; rrect(ctx, x - 22, sy - 14, 44, 28, n === '~' ? 14 : 4, C.card, C.ink); txt(ctx, n, x, sy + 1, { align: 'center', font: F13 }); if (v) txt(ctx, v, x, sy + 28, { align: 'center', font: '500 11px ' + FONT, color: C.soft }); });
        // the resonance curve
        const r = { x: sx + 10, y: sy + 90, w: sw - 20, h: Math.min(150, A.h - 170) };
        if (r.h > 60) curvePanel(ctx, r, f => { const q = acOf({ ...p, f }); return q.Im; }, 10, 1000, p.f, 'დენის ამპლიტუდა სიხშირეზე', 'ν, ჰც', a.f0 ? [[a.f0, 'ν₀']] : []);
      }
    },
    readouts(s, p) {
      const a = acOf(p), I = a.Im / Math.SQRT2, rows = [['Z', fmt(a.Z, 3), 'Ω'], ['I_m', fmt(a.Im, 3), 'ა'], ['φ', fmt(a.phi / DEG, 3), '°'], ['P', fmt(I * I * p.R, 3), 'ვტ']];
      if (p.useL) rows.push(['X_L', fmt(a.XL, 3), 'Ω']); if (p.useC) rows.push(['X_C', fmt(a.XC, 3), 'Ω']); if (a.f0) rows.push(['ν_0', fmt(a.f0, 4), 'ჰც']);
      return rows;
    },
    formula: p => { const a = acOf(p); return `Z = √(R² + (X_L − X_C)²) = ${fmt(a.Z, 3)} Ω,  I_m = U_m/Z,  P = UI·cos φ = I²R (ეფექტური მნიშვნელობებით)`; },
    series: p => [{ ka: 'u, i', unit: '', tScale: 1e-3, tUnit: 'მწმ', window: 3000 / p.f, lines: [{ ka: 'u, ვ', get: (s, p) => p.Um * Math.sin(TAU * p.f * s.t), color: 'acc' }, { ka: 'i·10, ა', get: (s, p) => { const a = acOf(p); return 10 * a.Im * Math.sin(a.w * s.t - a.phi); }, color: 'vel' }] }],
  });

  /* =====================================================================================================
     7. the transformer and power lines
     ===================================================================================================== */
  const ULINE = [['230', '230 ვ (გარდაქმნის გარეშე)'], ['10000', '10 კვ'], ['110000', '110 კვ']];
  reg('transformer', {
    topics: ['transformer', 'ac', 'ac-power'],
    lead: 'ტრანსფორმატორი ცვლად ძაბვას ზრდის ან ამცირებს: U₂/U₁ = N₂/N₁ (k = N₁/N₂ — ტრანსფორმაციის კოეფიციენტი). იდეალურში სიმძლავრე არ იკარგება: U₁I₁ = U₂I₂ — რამდენჯერაც იზრდება ძაბვა, იმდენჯერ მცირდება დენი. ამიტომ ელექტროენერგია შორს მაღალი ძაბვით გადაიცემა: სადენებში დანაკარგი I²r ძალიან მცირდება.',
    try: 'გადაცემის ხაზში შეადარე დანაკარგი 230 ვ-ზე და 110 კვ-ზე. ტრანსფორმატორში გააორმაგე N₂ — რა მოუვა პირველადი გრაგნილის დენს?',
    params: [
      { id: 'mode', ka: 'ცდა', type: 'select', options: [['single', 'ტრანსფორმატორი'], ['line', 'ელექტროენერგიის გადაცემა']], value: 'single' },
      { id: 'N1', ka: 'პირველადი ხვიები N₁', min: 50, max: 2000, step: 50, value: 1000, live: true, show: p => p.mode === 'single' },
      { id: 'N2', ka: 'მეორადი ხვიები N₂', min: 10, max: 4000, step: 10, value: 100, live: true, show: p => p.mode === 'single' },
      { id: 'U1', ka: 'პირველადი ძაბვა U₁', min: 1, max: 240, step: 1, value: 220, unit: 'ვ', live: true, show: p => p.mode === 'single' },
      { id: 'Rl', ka: 'დატვირთვის წინაღობა R', min: 1, max: 1000, step: 1, value: 50, unit: 'Ω', live: true, show: p => p.mode === 'single' },
      { id: 'P', ka: 'მომხმარებლის სიმძლავრე P', min: 1, max: 100, step: 1, value: 20, unit: 'კვტ', live: true, show: p => p.mode === 'line' },
      { id: 'Ul', ka: 'ხაზის ძაბვა', type: 'select', options: ULINE, value: '230', live: true, show: p => p.mode === 'line' },
      { id: 'r', ka: 'ხაზის სადენების წინაღობა r', min: .5, max: 20, step: .5, value: 2, unit: 'Ω', live: true, show: p => p.mode === 'line' },
    ],
    autoplay: true, dt: 1e-4, timeScale: .02,
    create: () => ({ t: 0, ph: 0, done: false }),
    step(s, dt, p) { s.t += dt; s.ph += dt * 40; },
    view: ANY,
    draw(G, s, p) { return p.mode === 'single' ? drawTrafo(G, s, p) : drawLine(G, s, p); },
    readouts(s, p) {
      if (p.mode === 'single') { const t = trafo(p); return [['U_2', fmt(t.U2, 3), 'ვ'], ['I_2', fmt(t.I2, 3), 'ა'], ['I_1', fmt(t.I1, 3), 'ა'], ['P', fmt(t.P, 3), 'ვტ'], ['k', fmt(p.N1 / p.N2, 3), '']]; }
      const l = line(p); return [['I', fmt(l.I, 3), 'ა'], ['ΔP', fmt(l.loss / 1000, 3), 'კვტ'], ['ΔU', fmt(l.dU, 3), 'ვ'], ['η', fmt(l.eta * 100, 3), '%']];
    },
    formula(p) {
      if (p.mode === 'single') { const t = trafo(p); return `U₂ = U₁·N₂/N₁ = ${fmt(p.U1)} · ${fmt(p.N2)}/${fmt(p.N1)} = ${fmt(t.U2, 3)} ვ;   U₁I₁ = U₂I₂`; }
      const l = line(p); return `I = P/U = ${fmt(p.P * 1000)} / ${fmt(+p.Ul)} = ${fmt(l.I, 3)} ა;   ΔP = I²r = ${fmt(l.loss / 1000, 3)} კვტ`;
    },
    series: p => p.mode === 'single' ? [{ ka: 'u₁, u₂', unit: 'ვ', tScale: 1e-3, tUnit: 'მწმ', window: 60, lines: [{ ka: 'u₁', get: (s, p) => p.U1 * Math.SQRT2 * Math.sin(TAU * 50 * s.t), color: 'acc' }, { ka: 'u₂', get: (s, p) => trafo(p).U2 * Math.SQRT2 * Math.sin(TAU * 50 * s.t), color: 'vel' }] }] : [],
  });
  function trafo(p) { const U2 = p.U1 * p.N2 / p.N1, I2 = U2 / p.Rl; return { U2, I2, I1: I2 * p.N2 / p.N1, P: U2 * I2 }; }
  function line(p) { const U = +p.Ul, I = p.P * 1000 / U, loss = I * I * p.r; return { I, loss, dU: I * p.r, eta: p.P * 1000 / (p.P * 1000 + loss) }; }
  function coil(ctx, x, y0, y1, n, w, side) {
    ctx.save(); ctx.strokeStyle = cu(); ctx.lineWidth = 2.5; ctx.beginPath();
    for (let k = 0; k < n; k++) { const y = y0 + (y1 - y0) * (k + .5) / n; ctx.moveTo(x - w, y - 2 * side); ctx.lineTo(x + w, y + 2 * side); }
    ctx.stroke(); ctx.restore();
  }
  function drawTrafo(G, s, p) {
    const C = L.C, ctx = G.ctx, A = G.area, t = trafo(p), w = Math.min(A.w - 160, 420), h = Math.min(A.h - 60, 260), x0 = A.x + 80, y0 = A.y + (A.h - h) / 2;
    const cx0 = x0 + w * .25, cx1 = x0 + w * .75, th = 26;
    // the iron core and the changing flux in it
    rrect(ctx, cx0 - th / 2, y0, cx1 - cx0 + th, h, 8, C.metal, C.line, 2); rrect(ctx, cx0 + th / 2, y0 + th, cx1 - cx0 - th, h - 2 * th, 4, L.dark ? '#1f2126' : '#fbfaf3', C.line, 2);
    const fl = Math.sin(TAU * 50 * s.t); for (let k = 0; k < 4; k++) { const xx = cx0 + (cx1 - cx0) * (k + .5) / 4; arrowPx(ctx, xx - 12 * fl, y0 + th / 2, 24 * fl, 0, C.vel, '', 2); arrowPx(ctx, xx + 12 * fl, y0 + h - th / 2, -24 * fl, 0, C.vel, '', 2); }
    // coils: as many drawn turns as the ratio allows
    const n1 = clamp(Math.round(p.N1 / 50), 2, 40), n2 = clamp(Math.round(p.N2 / 50), 2, 40);
    coil(ctx, cx0, y0 + th + 6, y0 + h - th - 6, n1, th / 2 + 6, 1); coil(ctx, cx1, y0 + th + 6, y0 + h - th - 6, n2, th / 2 + 6, -1);
    txt(ctx, 'N₁ = ' + fmt(p.N1), cx0, y0 - 14, { align: 'center', font: F13 }); txt(ctx, 'N₂ = ' + fmt(p.N2), cx1, y0 - 14, { align: 'center', font: F13 });
    // source and load
    const sx = x0 - 30, lx = cx1 + th + 60;
    seg(ctx, [[cx0 - th / 2 - 6, y0 + th + 8], [sx, y0 + th + 8], [sx, y0 + h / 2 - 20]], C.ink, 2); seg(ctx, [[cx0 - th / 2 - 6, y0 + h - th - 8], [sx, y0 + h - th - 8], [sx, y0 + h / 2 + 20]], C.ink, 2);
    dot(ctx, sx, y0 + h / 2, 20, C.card, C.ink); txt(ctx, '~', sx, y0 + h / 2 - 1, { align: 'center', font: `700 20px ${FONT}` }); txt(ctx, fmt(p.U1) + ' ვ', sx - 28, y0 + h / 2, { align: 'right', font: F13 });
    seg(ctx, [[cx1 + th / 2 + 6, y0 + th + 8], [lx, y0 + th + 8], [lx, y0 + h / 2 - 16]], C.ink, 2); seg(ctx, [[cx1 + th / 2 + 6, y0 + h - th - 8], [lx, y0 + h - th - 8], [lx, y0 + h / 2 + 16]], C.ink, 2);
    const lit = clamp(t.P / 100, 0, 1.5);
    if (lit > .02) { const gr = ctx.createRadialGradient(lx, y0 + h / 2, 4, lx, y0 + h / 2, 30 + 30 * Math.min(1, lit)); gr.addColorStop(0, `rgba(255,214,70,${.75 * Math.min(1, lit)})`); gr.addColorStop(1, 'rgba(255,214,70,0)'); ctx.save(); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(lx, y0 + h / 2, 60, 0, 7); ctx.fill(); ctx.restore(); }
    dot(ctx, lx, y0 + h / 2, 16, lit > .02 ? `rgba(255,226,120,${.4 + .6 * Math.min(1, lit)})` : C.card, C.ink);
    txt(ctx, fmt(t.U2, 3) + ' ვ', lx + 26, y0 + h / 2 - 9, { font: F13 }); txt(ctx, fmt(p.Rl) + ' Ω', lx + 26, y0 + h / 2 + 11, { font: F12, color: C.soft });
    txt(ctx, p.N2 > p.N1 ? 'ამაღლებელი' : p.N2 < p.N1 ? 'დამდაბლებელი' : 'k = 1', (cx0 + cx1) / 2, y0 + h + 22, { align: 'center', font: F13, bg: C.hl });
  }
  function drawLine(G, s, p) {
    const C = L.C, ctx = G.ctx, A = G.area, l = line(p), y = A.y + A.h * .5, x0 = A.x + 40, x1 = A.x + A.w - 40, U = +p.Ul;
    const tr = (x, lab) => { rrect(ctx, x - 16, y - 26, 32, 52, 6, C.metal, C.line); txt(ctx, lab, x, y + 42, { align: 'center', font: F12, color: C.soft }); };
    const lossF = clamp(l.loss / (p.P * 1000), 0, 1);
    // generator
    dot(ctx, x0, y, 22, C.card, C.ink); txt(ctx, 'G', x0, y, { align: 'center', font: F13 }); txt(ctx, 'ელსადგური', x0, y + 42, { align: 'center', font: F12, color: C.soft });
    const a = x0 + Math.min(80, (x1 - x0) * .2), b = x1 - Math.min(90, (x1 - x0) * .2);
    if (U > 230) { tr(a, '230 ვ → ' + (U >= 1e3 ? fmt(U / 1e3) + ' კვ' : fmt(U) + ' ვ')); tr(b, 'ისევ 230 ვ'); }
    // the long line on pylons, red-hot when it loses a lot
    seg(ctx, [[x0 + 22, y], [a - 16, y]], C.ink, 2); seg(ctx, [[b + 16, y], [x1 - 22, y]], C.ink, 2);
    const ly = y - 60, hot = `rgba(${Math.round(37 + 200 * lossF)},${Math.round(39 + 20 * (1 - lossF))},46,1)`;
    seg(ctx, [[a + 16, y], [a + 30, ly], [b - 30, ly], [b - 16, y]], lossF > .02 ? hot : C.ink, 2.5 + 4 * lossF);
    for (let k = 0; k < 4; k++) { const px = a + 30 + (b - a - 60) * (k + .5) / 4; seg(ctx, [[px, ly], [px, y + 40]], C.soft, 3); seg(ctx, [[px - 14, ly + 4], [px + 14, ly + 4]], C.soft, 3); }
    flowDots(ctx, [[a + 16, y], [a + 30, ly], [b - 30, ly], [b - 16, y]], s.ph * clamp(Math.log10(1 + l.I) / 2, .1, 2), 28, C.acc, 3 + 3 * Math.min(1, Math.log10(1 + l.I) / 3));
    // the house
    const hx = x1; ctx.save(); ctx.fillStyle = C.card; ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hx - 22, y + 20); ctx.lineTo(hx - 22, y - 8); ctx.lineTo(hx, y - 28); ctx.lineTo(hx + 22, y - 8); ctx.lineTo(hx + 22, y + 20); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    txt(ctx, fmt(p.P) + ' კვტ', hx, y + 42, { align: 'center', font: F12, color: C.soft });
    txt(ctx, 'ხაზში იკარგება ' + fmt(lossF * 100, 3) + '%' + (lossF > .5 ? ' — ასე გადაცემა უაზროა!' : ''), (a + b) / 2, ly - 26, { align: 'center', font: F13, bg: lossF > .2 ? (L.dark ? '#5a2a2a' : '#ffd9d2') : C.hl });
    txt(ctx, 'I = ' + fmt(l.I, 3) + ' ა', (a + b) / 2, ly + 22, { align: 'center', font: F13 });
  }
})();
