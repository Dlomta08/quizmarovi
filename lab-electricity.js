/* Physics lab: electricity (see lab.js for the shape of a simulation). SI inside; the controls use μC, mm, Ω…
   Units in Georgian: ვ (volt), ა (ampere), Ω, კლ (coulomb), ფ (farad), ვტ (watt), ჯ (joule). */
(function () {
  'use strict';
  const L = window.Lab, { fmt, fix, clamp } = L, reg = L.register;
  const K = 8.99e9, EPS0 = 8.854e-12;
  const FONT = '"Noto Sans Georgian", sans-serif';
  const F13 = `600 13px ${FONT}`, F12 = `500 12px ${FONT}`, F11 = `500 11px ${FONT}`;
  const ANY = () => ({ x0: 0, x1: 1, y0: 0, y1: 1 });

  /* ---------- pixel helpers */
  function txt(ctx, s, x, y, o = {}) {
    ctx.save(); ctx.fillStyle = o.color || L.C.ink; ctx.font = o.font || F12; ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'middle';
    if (o.bg) { const w = ctx.measureText(s).width + 12, l = o.align === 'center' ? x - w / 2 : o.align === 'right' ? x - w + 6 : x - 6; ctx.fillStyle = o.bg; ctx.beginPath(); ctx.roundRect(l, y - 11, w, 22, 6); ctx.fill(); if (o.stroke) { ctx.strokeStyle = o.stroke; ctx.lineWidth = 1.5; ctx.stroke(); } ctx.fillStyle = o.fg || L.C.onHl; }
    ctx.fillText(s, x, y); ctx.restore();
  }
  function rrect(ctx, x, y, w, h, r, fill, stroke, lw = 2) {
    ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, r); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } ctx.restore();
  }
  function seg(ctx, pts, color, w = 2.5, dash) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); ctx.restore();
  }
  function dot(ctx, x, y, r, fill, stroke) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke(); } ctx.restore(); }
  // a small + or − sign
  function sign(ctx, x, y, plus, r = 5, color) {
    ctx.save(); ctx.strokeStyle = color || (plus ? L.C.acc : L.C.vel); ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath();
    ctx.moveTo(x - r, y); ctx.lineTo(x + r, y); if (plus) { ctx.moveTo(x, y - r); ctx.lineTo(x, y + r); } ctx.stroke(); ctx.restore();
  }
  const posCol = () => L.dark ? '#ff8a7a' : '#e0503c', negCol = () => L.dark ? '#7fb0ff' : '#2f6fd6';
  // a battery symbol across the segment a→b (pixels): long thin plate = +, on the b side
  function batterySym(ctx, ax, ay, bx, by, color) {
    const C = L.C, len = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / len, uy = (by - ay) / len, nx = -uy, ny = ux, mx = (ax + bx) / 2, my = (ay + by) / 2, g = 5;
    seg(ctx, [[ax, ay], [mx - ux * g, my - uy * g]], color || C.ink); seg(ctx, [[mx + ux * g, my + uy * g], [bx, by]], color || C.ink);
    seg(ctx, [[mx - ux * g - nx * 8, my - uy * g - ny * 8], [mx - ux * g + nx * 8, my - uy * g + ny * 8]], C.ink, 5);
    seg(ctx, [[mx + ux * g - nx * 17, my + uy * g - ny * 17], [mx + ux * g + nx * 17, my + uy * g + ny * 17]], C.ink, 2.5);
  }
  // a meter: circle with a letter
  function meter(ctx, x, y, r, letter) {
    const C = L.C; dot(ctx, x, y, r, C.card); ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.restore();
    txt(ctx, letter, x, y + 1, { align: 'center', font: `700 ${Math.round(r * .95)}px ${FONT}` });
  }
  // moving dots along a polyline (pixels): phase in [0, 1) of one spacing, sp px apart
  function flowDots(ctx, pts, phase, sp, color, r = 3) {
    let total = 0; const lens = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); lens.push(l); total += l; }
    ctx.save(); ctx.fillStyle = color;
    for (let d = (((phase % 1) + 1) % 1) * sp; d < total; d += sp) {
      let k = 0, rem = d; while (k < lens.length - 1 && rem > lens[k]) { rem -= lens[k]; k++; }
      const f = lens[k] ? rem / lens[k] : 0, x = pts[k][0] + (pts[k + 1][0] - pts[k][0]) * f, y = pts[k][1] + (pts[k + 1][1] - pts[k][1]) * f;
      ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    }
    ctx.restore();
  }
  // a number with an SI prefix and a Georgian unit: (0.0042, 'ა') → "4,2 მა"
  function si(x, unit, d = 2) {
    const a = Math.abs(x);
    if (!isFinite(x)) return '—';
    if (a === 0) return '0 ' + unit;
    const P = [[1e6, 'მ'], [1e3, 'კ'], [1, ''], [1e-3, 'მ'], [1e-6, 'მკ'], [1e-9, 'ნ'], [1e-12, 'პ']];
    for (const [f, pre] of P) if (a >= f * .9995 || f === 1e-12) {
      if (f === 1e6 && unit !== 'Ω') continue;
      return fmt(x / f, d) + ' ' + (f === 1e6 ? 'მ' + 'Ω' : pre + unit);
    }
    return fmt(x, d) + ' ' + unit;
  }

  /* =====================================================================================================
     1. charges and their field
     ===================================================================================================== */
  const PRESETS_Q = {
    one: () => [{ x: 0, y: 0, k: 'q1', g: 0 }],
    two: () => [{ x: -.22, y: 0, k: 'q1', g: 0 }, { x: .22, y: 0, k: 'q2', g: 1 }],
    three: () => [{ x: -.24, y: -.12, k: 'q1', g: 0 }, { x: .24, y: -.12, k: 'q1', g: 1 }, { x: 0, y: .2, k: 'q2', g: 2 }],
    plates: () => { const a = []; for (let i = 0; i < 15; i++) { const y = -.28 + .04 * i; a.push({ x: -.16, y, k: 'q1', g: 0, n: 15 }, { x: .16, y, k: 'q2', g: 1, n: 15 }); } return a; },
  };
  const qOf = (c, p) => p[c.k] * 1e-6 / (c.n || 1);
  function fieldAt(cs, p, x, y) {
    let ex = 0, ey = 0, phi = 0;
    for (const c of cs) {
      const dx = x - c.x, dy = y - c.y, r2 = Math.max(dx * dx + dy * dy, 1e-6), r = Math.sqrt(r2), q = qOf(c, p);
      const e = K * q / r2; ex += e * dx / r; ey += e * dy / r; phi += K * q / r;
    }
    return { ex, ey, e: Math.hypot(ex, ey), phi };
  }
  // field lines from the charges of one sign, traced along E (or against it from negatives)
  function fieldLines(cs, p, box) {
    const out = [], qs = cs.map(c => qOf(c, p)), gq = {};
    cs.forEach((c, i) => gq[c.g] = (gq[c.g] || 0) + Math.abs(qs[i]));
    const qMax = Math.max(...Object.values(gq), 1e-12), unit = qMax / 16;
    const hit = (x, y, skip) => cs.findIndex((c, i) => i !== skip && Math.hypot(x - c.x, y - c.y) < .018);
    const trace = (sx, sy, dir, self) => {
      const pts = [[sx, sy]]; let x = sx, y = sy, end = -1;
      for (let n = 0; n < 700; n++) {
        let f = fieldAt(cs, p, x, y); if (f.e < 1e-3) break;
        const h = .006, mx = x + dir * f.ex / f.e * h / 2, my = y + dir * f.ey / f.e * h / 2;
        f = fieldAt(cs, p, mx, my); if (f.e < 1e-3) break;
        x += dir * f.ex / f.e * h; y += dir * f.ey / f.e * h; pts.push([x, y]);
        if (x < box.x0 - .3 || x > box.x1 + .3 || y < box.y0 - .3 || y > box.y1 + .3) break;
        end = hit(x, y, self); if (end >= 0) break;
      }
      return { pts, end };
    };
    const pos = cs.some((c, i) => qs[i] > 0);
    cs.forEach((c, i) => {
      const q = qs[i]; if (!q) return;
      const plate = !!c.n, n = plate ? 1 : Math.max(2, Math.round(Math.abs(q) / unit));
      for (let k = 0; k < n; k++) {
        const a = plate ? (q > 0 ? 0 : Math.PI) + (c.x > 0 ? Math.PI : 0) : (k + .5) / n * Math.PI * 2;
        const sx = c.x + Math.cos(a) * .022, sy = c.y + Math.sin(a) * .022;
        if (q > 0) out.push(trace(sx, sy, 1, i));
        else {   // from a negative charge: keep only the lines that don't come from a positive one (they are drawn already)
          const t = trace(sx, sy, -1, i);
          if (!pos || t.end < 0 || qs[t.end] < 0) { t.pts.reverse(); out.push(t); }
        }
      }
    });
    return out.map(t => t.pts);
  }
  // equipotentials by marching squares over the visible box
  function equipotentials(cs, p, box, W, H) {
    const nx = Math.max(30, Math.round(W / 9)), ny = Math.max(20, Math.round(H / 9)), dx = (box.x1 - box.x0) / nx, dy = (box.y1 - box.y0) / ny;
    const v = []; for (let j = 0; j <= ny; j++) { const row = []; for (let i = 0; i <= nx; i++) row.push(fieldAt(cs, p, box.x0 + i * dx, box.y0 + j * dy).phi); v.push(row); }
    const qMax = Math.max(...cs.map(c => Math.abs(p[c.k] * 1e-6))) || 1e-6;
    const levels = []; [.06, .1, .16, .25, .4, .65].forEach(r => { levels.push(K * qMax / r, -K * qMax / r); });
    if (cs.some(c => c.n)) for (let k = -6; k <= 6; k++) if (k) levels.push(k * K * qMax / 2.4);
    const segs = [];
    levels.forEach(lv => {
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const a = v[j][i] - lv, b = v[j][i + 1] - lv, c = v[j + 1][i + 1] - lv, d = v[j + 1][i] - lv, pts = [];
        const x0 = box.x0 + i * dx, y0 = box.y0 + j * dy;
        if ((a > 0) !== (b > 0)) pts.push([x0 + dx * a / (a - b), y0]);
        if ((b > 0) !== (c > 0)) pts.push([x0 + dx, y0 + dy * b / (b - c)]);
        if ((c > 0) !== (d > 0)) pts.push([x0 + dx * d / (d - c), y0 + dy]);
        if ((d > 0) !== (a > 0)) pts.push([x0, y0 + dy * a / (a - d)]);
        if (pts.length >= 2) segs.push(pts[0], pts[1]);
        if (pts.length === 4) segs.push(pts[2], pts[3]);
      }
    });
    return segs;
  }
  const QT = 1e-9, QM = 1e-5;   // the test charge: +1 nC, 10 mg
  const charges = app => app.data.cs || [];
  reg('charges', {
    topics: ['coulomb', 'field-strength', 'superposition', 'potential', 'field-work', 'charge-energy'],
    lead: 'მუხტები ერთმანეთზე კულონის კანონით მოქმედებს: F = k|q₁q₂|/r². ველს ძალწირები (ისრები + მუხტიდან − მუხტისკენ) და ეკვიპოტენციალური წირები (წყვეტილი) აჩვენებს. რამდენიმე მუხტის ველი თითოეულის ველების ვექტორული ჯამია.',
    try: 'გადაათრიე მუხტები და ზონდი (პატარა წრე). ზონდიდან გაუშვი სინჯი მუხტი: ველის მუშაობა A = q(φ₁ − φ₂) ტოლია მისი კინეტიკური ენერგიისა.',
    params: [
      { id: 'preset', ka: 'მუხტები', type: 'select', options: [['one', 'ერთი მუხტი'], ['two', 'ორი მუხტი'], ['three', 'სამი მუხტი'], ['plates', 'ორი ფირფიტა']], value: 'two' },
      { id: 'q1', ka: 'q₁', min: -5, max: 5, step: .5, value: 2, unit: 'მკკლ', live: true },
      { id: 'q2', ka: 'q₂', min: -5, max: 5, step: .5, value: -2, unit: 'მკკლ', live: true, show: p => p.preset !== 'one' },
      { id: 'lines', ka: 'ძალწირები', type: 'check', value: true },
      { id: 'eq', ka: 'ეკვიპოტენციალური წირები', type: 'check', value: true },
    ],
    dt: 1e-4, timeScale: .25,
    onReset(app) {
      if (app.data.preset !== app.p.preset || !app.data.cs) { app.data.preset = app.p.preset; app.data.cs = PRESETS_Q[app.p.preset](); app.data.probe = { x: 0, y: app.p.preset === 'plates' ? 0 : .26 }; if (app.p.preset === 'one') app.data.probe = { x: .2, y: .1 }; }
      app.data.key = null;
    },
    create(p, app) { const pr = app.data.probe || { x: 0, y: .26 }; return { t: 0, x: pr.x, y: pr.y, vx: 0, vy: 0, trail: [[pr.x, pr.y]], phi0: null, done: false }; },
    step(s, dt, p, app) {
      const cs = charges(app); if (s.phi0 == null) s.phi0 = fieldAt(cs, p, s.x, s.y).phi;
      // velocity Verlet: the work of the field and the kinetic energy stay equal
      const f = fieldAt(cs, p, s.x, s.y), ax = QT * f.ex / QM, ay = QT * f.ey / QM;
      s.x += s.vx * dt + ax * dt * dt / 2; s.y += s.vy * dt + ay * dt * dt / 2;
      const f2 = fieldAt(cs, p, s.x, s.y); s.vx += (ax + QT * f2.ex / QM) / 2 * dt; s.vy += (ay + QT * f2.ey / QM) / 2 * dt; s.t += dt;
      if (Math.round(s.t / dt) % 40 === 0) s.trail.push([s.x, s.y]);
      if (cs.some(c => Math.hypot(s.x - c.x, s.y - c.y) < .02) || Math.abs(s.x) > 3 || Math.abs(s.y) > 3 || s.t > 30) s.done = true;
    },
    view: () => ({ x0: -.55, x1: .55, y0: -.38, y1: .38 }),
    draw(G, s, p, app) {
      const C = L.C, ctx = G.ctx, cs = charges(app), box = G.vis();
      // field lines and equipotentials only change with the charges or the window: cache them
      const key = JSON.stringify([cs.map(c => [c.x, c.y]), p.q1, p.q2, p.lines, p.eq, Math.round(box.x0 * 1e3), Math.round(box.x1 * 1e3), Math.round(box.y0 * 1e3), Math.round(G.s)]);
      if (app.data.key !== key) {
        app.data.key = key;
        app.data.fl = p.lines ? fieldLines(cs, p, box) : [];
        app.data.eqs = p.eq ? equipotentials(cs, p, box, ctx.canvas.clientWidth, ctx.canvas.clientHeight) : [];
      }
      if (p.eq) {
        ctx.save(); ctx.strokeStyle = C.ghost; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]); ctx.beginPath();
        const e = app.data.eqs; for (let i = 0; i < e.length; i += 2) { ctx.moveTo(G.X(e[i][0]), G.Y(e[i][1])); ctx.lineTo(G.X(e[i + 1][0]), G.Y(e[i + 1][1])); }
        ctx.stroke(); ctx.restore();
      }
      if (p.lines) app.data.fl.forEach(pts => {
        G.path(pts, C.main, 1.6);
        const m = Math.floor(pts.length * .45); if (m < 2 || m >= pts.length - 1) return;
        const a = pts[m], b = pts[m + 1], ang = Math.atan2(-(b[1] - a[1]), b[0] - a[0]), x = G.X(a[0]), y = G.Y(a[1]);
        ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = C.main; ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(-5, -5); ctx.lineTo(-5, 5); ctx.closePath(); ctx.fill(); ctx.restore();
      });
      // plates: a bar behind their charges
      if (p.preset === 'plates') [0, 1].forEach(gi => { const g = cs.filter(c => c.g === gi), x = g[0].x, y0 = Math.min(...g.map(c => c.y)), y1 = Math.max(...g.map(c => c.y)); rrect(ctx, G.X(x) - 5, G.Y(y1) - 10, 10, G.Y(y0) - G.Y(y1) + 20, 4, C.metal, C.line, 1.5); });
      // the force between two charges
      if (p.preset === 'two') {
        const [a, b] = cs, r = Math.hypot(b.x - a.x, b.y - a.y), F = K * p.q1 * p.q2 * 1e-12 / (r * r), ux = (b.x - a.x) / r, uy = (b.y - a.y) / r, len = clamp(20 + 30 * Math.log10(1 + 10 * Math.abs(F)), 20, 100), sg = F > 0 ? -1 : 1;
        if (p.q1 && p.q2) { G.arrow(a.x, a.y, ux * sg * len + ux * sg * 16, uy * sg * len + uy * sg * 16, C.force, 'F', 3); G.arrow(b.x, b.y, -ux * sg * (len + 16), -uy * sg * (len + 16), C.force, 'F', 3); }
      }
      // the probe and the test charge
      const pr = app.data.probe, f = fieldAt(cs, p, pr.x, pr.y);
      if (s.t > 0) G.path(s.trail.concat([[s.x, s.y]]), C.ball, 2, [3, 4]);
      ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(G.X(pr.x), G.Y(pr.y), 9, 0, 7); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(G.X(pr.x) - 13, G.Y(pr.y)); ctx.lineTo(G.X(pr.x) + 13, G.Y(pr.y)); ctx.moveTo(G.X(pr.x), G.Y(pr.y) - 13); ctx.lineTo(G.X(pr.x), G.Y(pr.y) + 13); ctx.stroke(); ctx.restore();
      if (f.e > 1) { const len = clamp(18 + 20 * Math.log10(f.e / 1e3 + 1), 18, 110); G.arrow(pr.x, pr.y, f.ex / f.e * len, f.ey / f.e * len, C.acc, 'E', 3); }
      cs.forEach(c => {
        const q = p[c.k], r = c.n ? 5 : 10 + 2.2 * Math.abs(q);
        G.ball(c.x, c.y, r, q > 0 ? posCol() : q < 0 ? negCol() : C.metal);
        if (!c.n) { sign(ctx, G.X(c.x), G.Y(c.y), q > 0, r * .45, '#fff'); if (!q) sign(ctx, G.X(c.x), G.Y(c.y), false, 4, '#fff'); }
        else sign(ctx, G.X(c.x) + (c.x < 0 ? -14 : 14), G.Y(c.y), q > 0, 4);
      });
      cs.filter(c => !c.n).forEach((c, i) => G.text((c.k === 'q1' ? 'q₁' : 'q₂') + ' = ' + fmt(p[c.k], 1) + ' მკკლ', c.x, c.y, { dy: -(22 + 2.2 * Math.abs(p[c.k])), align: 'center', font: F12, bg: C.card }));
      if (s.t > 0 || app.playing) { G.ball(s.x, s.y, 6, C.ball); }
    },
    readouts(s, p, app) {
      const cs = charges(app), pr = app.data.probe, at = s.t > 0 ? { x: s.x, y: s.y } : pr, f = fieldAt(cs, p, at.x, at.y);
      const rows = [['E', fmt(f.e / 1e3, 3), 'კნ/კლ'], ['φ', fmt(f.phi / 1e3, 3), 'კვ']];
      if (p.preset === 'two') { const [a, b] = cs, r = Math.hypot(b.x - a.x, b.y - a.y); rows.push(['r', fmt(r * 100, 3), 'სმ'], ['F', fmt(K * Math.abs(p.q1 * p.q2) * 1e-12 / (r * r), 3), 'ნ']); }
      if (s.t > 0) { const v = Math.hypot(s.vx, s.vy); rows.push(['v', fmt(v, 3), 'მ/წმ'], ['A', fmt(QT * (s.phi0 - f.phi) * 1e6, 3), 'მკჯ'], ['E_k', fmt(QM * v * v / 2 * 1e6, 3), 'მკჯ']); }
      return rows;
    },
    formula(p, s, app) {
      if (!app) return '';
      const cs = charges(app);
      if (p.preset === 'one') { const pr = app.data.probe, r = Math.hypot(pr.x - cs[0].x, pr.y - cs[0].y); return `E = k|q|/r² = 9·10⁹ · ${fmt(Math.abs(p.q1), 1)}·10⁻⁶ / ${fmt(r, 3)}² = ${fmt(K * Math.abs(p.q1) * 1e-6 / r / r / 1e3, 3)} კნ/კლ`; }
      if (p.preset === 'two') { const [a, b] = cs, r = Math.hypot(b.x - a.x, b.y - a.y); return `F = k|q₁q₂|/r² = 9·10⁹ · ${fmt(Math.abs(p.q1), 1)}·10⁻⁶ · ${fmt(Math.abs(p.q2), 1)}·10⁻⁶ / ${fmt(r, 3)}² = ${fmt(K * Math.abs(p.q1 * p.q2) * 1e-12 / r / r, 3)} ნ`; }
      if (p.preset === 'three') return 'E⃗ = E⃗₁ + E⃗₂ + E⃗₃ (ველების სუპერპოზიცია),   φ = φ₁ + φ₂ + φ₃';
      return 'ფირფიტებს შორის ველი თითქმის ერთგვაროვანია: E = U/d; მათ გარეთ — სუსტი';
    },
    series: [
      { ka: 'v', unit: 'მ/წმ', get: s => Math.hypot(s.vx, s.vy) },
      { ka: 'A, E_k', unit: 'მკჯ', lines: [{ ka: 'A = q(φ₁ − φ₂)', get: (s, p) => s.phi0 == null ? 0 : QT * (s.phi0 - fieldAt(charges(L.app), p, s.x, s.y).phi) * 1e6, color: 'vel' }, { ka: 'E_k', get: s => QM * (s.vx * s.vx + s.vy * s.vy) / 2 * 1e6, color: 'acc' }] },
    ],
    actions: [{ ka: 'სინჯი მუხტის გაშვება', icon: 'fa-play', run(app) { app.reset(); app.play(true); } }],
    pointer: {
      hover(w, s, p, app) { return pick(w, app) ? 'grab' : ''; },
      down(w, s, p, app) { const h = pick(w, app); app.data.drag = h; if (h) { app.play(false); if (s.t > 0) app.reset(); } return h; },
      move(w, s, p, app) {
        const h = app.data.drag; if (!h) return;
        const x = clamp(w.x, -.6, .6), y = clamp(w.y, -.42, .42);
        if (h.probe) { app.data.probe = { x, y }; s.x = x; s.y = y; s.trail = [[x, y]]; return; }
        const g = charges(app).filter(c => c.g === h.g), dx = x - h.x, dy = y - h.y; g.forEach(c => { c.x += dx; c.y += dy; }); h.x = x; h.y = y;
      },
      up(w, s, p, app) { app.data.drag = null; },
    },
  });
  function pick(w, app) {
    const G = app.G, pr = app.data.probe;
    if (Math.hypot(G.X(w.x) - G.X(pr.x), G.Y(w.y) - G.Y(pr.y)) < 18) return { probe: true };
    const c = charges(app).find(c => Math.hypot(G.X(w.x) - G.X(c.x), G.Y(w.y) - G.Y(c.y)) < (c.n ? 12 : 22));
    return c ? { g: c.g, x: w.x, y: w.y } : null;
  }

  /* =====================================================================================================
     2. capacitor: plates, charging through a resistor, two capacitors
     ===================================================================================================== */
  const DIEL = [['1', 'ჰაერი (ε = 1)'], ['2.1', 'პარაფინი (ε = 2,1)'], ['6', 'მინა (ε = 6)'], ['7', 'ქარსი (ε = 7)']];
  const plateC = p => +p.eps * EPS0 * p.S * 1e-4 / (p.d * 1e-3);
  function plateState(p, app) {
    const C = plateC(p);
    if (p.conn === 'battery' || app.data.Q == null) app.data.Q = C * p.U;
    const Q = app.data.Q, U = Q / C;
    return { C, Q, U, E: U / (p.d * 1e-3), W: Q * U / 2 };
  }
  const tauOf = p => p.R * 1e3 * p.C * 1e-6;
  function combo(p) {
    const c1 = p.C1 * 1e-6, c2 = p.C2 * 1e-6, ser = p.link === 'series', Ce = ser ? c1 * c2 / (c1 + c2) : c1 + c2, Q = Ce * p.U;
    const q1 = ser ? Q : c1 * p.U, q2 = ser ? Q : c2 * p.U;
    return { Ce, Q, q1, q2, u1: q1 / c1, u2: q2 / c2, W: Ce * p.U * p.U / 2 };
  }
  reg('capacitor', {
    topics: ['capacitance', 'dielectrics', 'capacitor-energy', 'capacitor-circuits'],
    lead: 'ბრტყელი კონდენსატორის ტევადობა C = εε₀S/d. ბატარეაზე მიერთებულს ძაბვა უცვლელი აქვს (U = const), მოწყვეტილს — მუხტი (q = const). რეზისტორის გავლით კონდენსატორი თანდათან იმუხტება: ტემპს τ = RC განსაზღვრავს.',
    try: 'ფირფიტები ჯერ ბატარეას მოაშორე, მერე დაშორე ერთმანეთს: რა მოუვა ძაბვას და ენერგიას? შემდეგ იგივე გაიმეორე მიერთებულზე.',
    params: [
      { id: 'mode', ka: 'ცდა', type: 'select', options: [['plate', 'ბრტყელი კონდენსატორი'], ['rc', 'დამუხტვა და განმუხტვა (RC)'], ['combine', 'ორი კონდენსატორი']], value: 'plate' },
      { id: 'S', ka: 'ფირფიტის ფართობი S', min: 50, max: 500, step: 10, value: 200, unit: 'სმ²', live: true, show: p => p.mode === 'plate' },
      { id: 'd', ka: 'ფირფიტებს შორის მანძილი d', min: 1, max: 10, step: .5, value: 4, unit: 'მმ', live: true, show: p => p.mode === 'plate' },
      { id: 'eps', ka: 'დიელექტრიკი', type: 'select', options: DIEL, value: '1', live: true, show: p => p.mode === 'plate' },
      { id: 'conn', ka: 'წყარო', type: 'select', options: [['battery', 'მიერთებულია ბატარეაზე'], ['isolated', 'მოწყვეტილია (მუხტი უცვლელია)']], value: 'battery', live: true, show: p => p.mode === 'plate' },
      { id: 'U', ka: 'ბატარეის ძაბვა U', min: 1, max: 300, step: 1, value: 100, unit: 'ვ', live: true, show: p => p.mode === 'combine' || p.mode === 'plate' && p.conn === 'battery' },
      { id: 'Ub', ka: 'ბატარეის ძაბვა U', min: 1, max: 24, step: .5, value: 12, unit: 'ვ', show: p => p.mode === 'rc' },
      { id: 'C', ka: 'ტევადობა C', min: 10, max: 1000, step: 10, value: 200, unit: 'მკფ', show: p => p.mode === 'rc' },
      { id: 'R', ka: 'წინაღობა R', min: 1, max: 100, step: 1, value: 10, unit: 'კΩ', show: p => p.mode === 'rc' },
      { id: 'link', ka: 'შეერთება', type: 'select', options: [['series', 'მიმდევრობით'], ['parallel', 'პარალელურად']], value: 'series', live: true, show: p => p.mode === 'combine' },
      { id: 'C1', ka: 'C₁', min: 1, max: 20, step: 1, value: 2, unit: 'მკფ', live: true, show: p => p.mode === 'combine' },
      { id: 'C2', ka: 'C₂', min: 1, max: 20, step: 1, value: 6, unit: 'მკფ', live: true, show: p => p.mode === 'combine' },
    ],
    dt: p => p.mode === 'rc' ? tauOf(p) / 400 : 1 / 60,
    timeScale: p => p.mode === 'rc' ? tauOf(p) / 2 : 1,
    create: p => ({ t: 0, q: 0, I: 0, sw: 'charge', t0: 0, ph: 0, done: p.mode !== 'rc' }),
    onReset(app) { if (app.p.mode === 'plate') app.data.Q = plateC(app.p) * app.p.U; },
    onLive(app, id) { if (id === 'conn' && app.p.conn === 'isolated') return; if (app.p.mode === 'plate' && app.p.conn === 'battery') app.data.Q = plateC(app.p) * app.p.U; },
    step(s, dt, p) {
      const C = p.C * 1e-6, R = p.R * 1e3, tau = R * C;
      s.I = s.sw === 'charge' ? (p.Ub - s.q / C) / R : -s.q / C / R;
      // exact over one step (the RC equation is linear)
      const target = s.sw === 'charge' ? C * p.Ub : 0; s.q = target + (s.q - target) * Math.exp(-dt / tau);
      s.t += dt; s.ph += Math.abs(s.I) / (p.Ub / R) * dt / tau * 1.2;
      if (s.t - s.t0 > 6 * tau) s.done = true;
    },
    tEnd: p => 6 * tauOf(p),
    view: ANY,
    draw(G, s, p, app) {
      const C = L.C, ctx = G.ctx, A = G.area;
      if (p.mode === 'plate') {
        const st = plateState(p, app), side = Math.sqrt(p.S) / Math.sqrt(500), room = Math.max(120, A.h - 140), ph = Math.min(room, 330) * (.45 + .55 * side), gap = 18 + p.d * 14;
        const top = A.y + 30 + (Math.min(room, 330) - ph) / 2 + Math.max(0, room - 330) / 2, cy = top + ph / 2, cx = A.x + A.w * .45, xl = cx - gap / 2, xr = cx + gap / 2;
        if (+p.eps > 1) rrect(ctx, xl, top + 4, gap, ph - 8, 2, L.dark ? 'rgba(160,200,255,.18)' : 'rgba(120,170,230,.22)', null);
        // field lines: as dense as E
        const nE = clamp(Math.round(st.E / 4000), st.E > 0 ? 1 : 0, 24);
        for (let i = 0; i < nE; i++) { const y = top + ph * (i + .5) / nE; seg(ctx, [[xl + 6, y], [xr - 6, y]], C.main, 1.4); ctx.save(); ctx.fillStyle = C.main; ctx.beginPath(); ctx.moveTo(cx + 5, y); ctx.lineTo(cx - 3, y - 4); ctx.lineTo(cx - 3, y + 4); ctx.fill(); ctx.restore(); }
        rrect(ctx, xl - 8, top, 8, ph, 2, C.metal, C.line); rrect(ctx, xr, top, 8, ph, 2, C.metal, C.line);
        const nq = clamp(Math.round(st.Q / .75e-9), st.Q > 0 ? 1 : 0, 16);
        for (let i = 0; i < nq; i++) { const y = top + ph * (i + .5) / nq; sign(ctx, xl - 18, y, true, 4); sign(ctx, xr + 18, y, false, 4); }
        // wires to the battery or cut off
        const by = top + ph + 70, bx = cx;
        const on = p.conn === 'battery';
        seg(ctx, [[xl - 8, cy], [xl - 70, cy], [xl - 70, by], [bx - 40, by]], C.ink); seg(ctx, [[xr + 8, cy], [xr + 70, cy], [xr + 70, by], [bx + 40, by]], C.ink);
        if (on) { seg(ctx, [[bx - 40, by], [bx - 6, by]], C.ink); seg(ctx, [[bx + 6, by], [bx + 40, by]], C.ink); seg(ctx, [[bx - 6, by - 18], [bx - 6, by + 18]], C.ink, 2.5); seg(ctx, [[bx + 6, by - 9], [bx + 6, by + 9]], C.ink, 5); txt(ctx, fmt(p.U) + ' ვ', bx, by + 30, { align: 'center', font: F13 }); }
        else { dot(ctx, bx - 40, by, 4, C.card, C.ink); dot(ctx, bx + 40, by, 4, C.card, C.ink); txt(ctx, 'მოწყვეტილია', bx, by, { align: 'center', color: C.soft }); }
        // a voltmeter across the plates
        const vx = xr + 150; seg(ctx, [[xr + 70, cy], [vx - 22, cy]], C.soft, 1.5, [4, 3]); seg(ctx, [[vx, cy + 22], [vx, by + 50], [xl - 70, by + 50], [xl - 70, by]], C.soft, 1.5, [4, 3]);
        meter(ctx, vx, cy, 22, 'V'); txt(ctx, fmt(st.U, 3) + ' ვ', vx, cy + 40, { align: 'center', font: F13, bg: C.hl });
        txt(ctx, 'd = ' + fmt(p.d) + ' მმ', cx, top - 16, { align: 'center', font: F12, color: C.soft });
        if (+p.eps > 1) txt(ctx, 'ε = ' + fmt(+p.eps), cx, top + ph + 18, { align: 'center', font: F12, color: C.soft });
        return;
      }
      if (p.mode === 'rc') {
        const Cc = p.C * 1e-6, U = s.q / Cc, w = Math.min(A.w - 40, 460), h = Math.min(A.h - 40, 250), x0 = A.x + (A.w - w) / 2, y0 = A.y + (A.h - h) / 2;
        const xs = x0 + w * .36, xb = x0, xR = x0 + w * .62, xC = x0 + w;
        // battery on the left, two-way switch at the top, R on top right, C on the right; the discharge path is the middle wire
        seg(ctx, [[xb, y0 + h / 2 - 22], [xb, y0], [xs - 22, y0]], C.ink); seg(ctx, [[xb, y0 + h / 2 + 22], [xb, y0 + h], [xC, y0 + h], [xC, y0 + h / 2 + 8]], C.ink);
        batterySym(ctx, xb, y0 + h / 2 + 22, xb, y0 + h / 2 - 22);
        txt(ctx, fmt(p.Ub) + ' ვ', xb - 16, y0 + h / 2, { align: 'right', font: F13 });
        dot(ctx, xs - 22, y0, 4, C.card, C.ink); dot(ctx, xs + 22, y0, 4, C.card, C.ink);
        seg(ctx, [[xs + 22, y0], [xR - 34, y0]], C.ink); rrect(ctx, xR - 34, y0 - 11, 68, 22, 3, C.card, C.ink); seg(ctx, [[xR + 34, y0], [xC, y0], [xC, y0 + h / 2 - 8]], C.ink);
        txt(ctx, fmt(p.R) + ' კΩ', xR, y0 - 24, { align: 'center', font: F13 });
        seg(ctx, [[xC - 24, y0 + h / 2 - 8], [xC + 24, y0 + h / 2 - 8]], C.ink, 4); seg(ctx, [[xC - 24, y0 + h / 2 + 8], [xC + 24, y0 + h / 2 + 8]], C.ink, 4);
        txt(ctx, fmt(p.C) + ' მკფ', xC + 34, y0 + h / 2, { font: F13 });
        const nq = clamp(Math.round(U / p.Ub * 6), 0, 6); for (let i = 0; i < nq; i++) { const x = xC - 18 + i * 7.2; sign(ctx, x, y0 + h / 2 - 17, true, 3); sign(ctx, x, y0 + h / 2 + 17, false, 3); }
        // the discharge branch: from the switch's second contact down to the bottom wire
        // the switch turns about its contact on the capacitor side: to the battery (charge) or down to the short wire (discharge)
        const xd = xs; seg(ctx, [[xd, y0 + 34], [xd, y0 + h]], C.ink); dot(ctx, xd, y0 + 34, 4, C.card, C.ink);
        dot(ctx, xs, y0 + h, 4, C.ink);
        const charge = s.sw === 'charge';
        seg(ctx, [[xs + 22, y0], charge ? [xs - 20, y0 - 4] : [xd + 2, y0 + 31]], C.ink, 3);
        // current: dots go round the loop the current uses
        const I = s.I, Imax = p.Ub / (p.R * 1e3), sp = 26;
        if (Math.abs(I) > Imax * .01) {
          const loop = charge ? [[xb, y0 + h / 2 - 22], [xb, y0], [xC, y0], [xC, y0 + h / 2 - 10]] : [[xC, y0 + h / 2 - 10], [xC, y0], [xs + 22, y0], [xd, y0 + 34], [xd, y0 + h]];
          const loop2 = charge ? [[xC, y0 + h / 2 + 10], [xC, y0 + h], [xb, y0 + h], [xb, y0 + h / 2 + 22]] : [[xd, y0 + h], [xC, y0 + h], [xC, y0 + h / 2 + 10]];
          flowDots(ctx, loop, s.ph, sp, C.acc); flowDots(ctx, loop2, s.ph, sp, C.acc);
        }
        txt(ctx, charge ? 'დამუხტვა' : 'განმუხტვა', xs, y0 + h + 26, { align: 'center', font: F13, bg: C.hl });
        txt(ctx, 'τ = RC = ' + fmt(tauOf(p), 3) + ' წმ', x0 + w * .7, y0 + h + 26, { font: F13, color: C.soft });
        return;
      }
      // two capacitors
      const st = combo(p), w = Math.min(A.w - 60, 440), h = Math.min(A.h - 60, 230), x0 = A.x + (A.w - w) / 2, y0 = A.y + (A.h - h) / 2;
      const cap = (x, y, vertical, label, q, u) => {
        const n = clamp(Math.round(q / (p.U * 2e-6) * 4), 1, 8);
        if (vertical) { seg(ctx, [[x - 22, y - 6], [x + 22, y - 6]], C.ink, 4); seg(ctx, [[x - 22, y + 6], [x + 22, y + 6]], C.ink, 4); for (let i = 0; i < n; i++) { const xx = x - 18 + i * 36 / Math.max(1, n - 1); sign(ctx, xx, y - 15, true, 3); sign(ctx, xx, y + 15, false, 3); } txt(ctx, label, x + 32, y - 9, { font: F13 }); txt(ctx, fmt(u, 3) + ' ვ, ' + fmt(q * 1e6, 3) + ' მკკლ', x + 32, y + 11, { font: F12, color: C.soft }); }
        else { seg(ctx, [[x - 6, y - 22], [x - 6, y + 22]], C.ink, 4); seg(ctx, [[x + 6, y - 22], [x + 6, y + 22]], C.ink, 4); for (let i = 0; i < n; i++) { const yy = y - 18 + i * 36 / Math.max(1, n - 1); sign(ctx, x - 15, yy, true, 3); sign(ctx, x + 15, yy, false, 3); } txt(ctx, label, x, y - 36, { align: 'center', font: F13 }); txt(ctx, fmt(u, 3) + ' ვ, ' + fmt(q * 1e6, 3) + ' მკკლ', x, y + 38, { align: 'center', font: F12, color: C.soft }); }
      };
      batterySym(ctx, x0, y0 + h / 2 + 22, x0, y0 + h / 2 - 22);
      txt(ctx, fmt(p.U) + ' ვ', x0 - 16, y0 + h / 2, { align: 'right', font: F13 });
      if (p.link === 'series') {
        const a = x0 + w * .35, b = x0 + w * .7;
        seg(ctx, [[x0, y0 + h / 2 - 22], [x0, y0], [a - 6, y0]], C.ink); seg(ctx, [[a + 6, y0], [b - 6, y0]], C.ink); seg(ctx, [[b + 6, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h], [x0, y0 + h / 2 + 22]], C.ink);
        cap(a, y0, false, 'C₁ = ' + fmt(p.C1) + ' მკფ', st.q1, st.u1); cap(b, y0, false, 'C₂ = ' + fmt(p.C2) + ' მკფ', st.q2, st.u2);
      } else {
        const a = x0 + w * .5, b = x0 + w;
        seg(ctx, [[x0, y0 + h / 2 - 22], [x0, y0], [b, y0], [b, y0 + h / 2 - 6]], C.ink); seg(ctx, [[a, y0], [a, y0 + h / 2 - 6]], C.ink);
        seg(ctx, [[b, y0 + h / 2 + 6], [b, y0 + h], [x0, y0 + h], [x0, y0 + h / 2 + 22]], C.ink); seg(ctx, [[a, y0 + h / 2 + 6], [a, y0 + h]], C.ink);
        dot(ctx, a, y0, 4, C.ink); dot(ctx, a, y0 + h, 4, C.ink);
        cap(a, y0 + h / 2, true, 'C₁ = ' + fmt(p.C1) + ' მკფ', st.q1, st.u1); cap(b, y0 + h / 2, true, 'C₂ = ' + fmt(p.C2) + ' მკფ', st.q2, st.u2);
      }
      txt(ctx, 'C = ' + fmt(st.Ce * 1e6, 3) + ' მკფ', x0 + w / 2, y0 + h + 30, { align: 'center', font: F13, bg: C.hl });
    },
    readouts(s, p, app) {
      if (p.mode === 'plate') { const st = plateState(p, app); return [['C', fmt(st.C * 1e12, 3), 'პფ'], ['q', fmt(st.Q * 1e9, 3), 'ნკლ'], ['U', fmt(st.U, 3), 'ვ'], ['E', fmt(st.E / 1e3, 3), 'კვ/მ'], ['W', fmt(st.W * 1e6, 3), 'მკჯ']]; }
      if (p.mode === 'rc') { const Cc = p.C * 1e-6; return [['t', fmt(s.t - s.t0, 3), 'წმ'], ['τ', fmt(tauOf(p), 3), 'წმ'], ['U_C', fmt(s.q / Cc, 3), 'ვ'], ['q', fmt(s.q * 1e6, 3), 'მკკლ'], ['I', fmt(s.I * 1e3, 3), 'მა'], ['W', fmt(s.q * s.q / Cc / 2 * 1e3, 3), 'მჯ']]; }
      const st = combo(p); return [['C', fmt(st.Ce * 1e6, 3), 'მკფ'], ['q', fmt(st.Q * 1e6, 3), 'მკკლ'], ['U_1', fmt(st.u1, 3), 'ვ'], ['U_2', fmt(st.u2, 3), 'ვ'], ['W', fmt(st.W * 1e3, 3), 'მჯ']];
    },
    formula(p, s, app) {
      if (p.mode === 'plate') { if (!app) return ''; const st = plateState(p, app); return `C = εε₀S/d = ${fmt(+p.eps)} · 8,85·10⁻¹² · ${fmt(p.S * 1e-4, 3)} / ${fmt(p.d * 1e-3, 4)} = ${fmt(st.C * 1e12, 3)} პფ;   W = qU/2`; }
      if (p.mode === 'rc') return s && s.sw === 'discharge' ? 'U_C = U₀·e^(−t/RC): ყოველ τ-ში ძაბვა e ≈ 2,7-ჯერ მცირდება' : 'U_C = U(1 − e^(−t/RC)), I = (U − U_C)/R';
      return p.link === 'series' ? `1/C = 1/C₁ + 1/C₂ → C = ${fmt(p.C1)}·${fmt(p.C2)}/(${fmt(p.C1)} + ${fmt(p.C2)}) = ${fmt(p.C1 * p.C2 / (p.C1 + p.C2), 3)} მკფ; მუხტები ტოლია` : `C = C₁ + C₂ = ${fmt(p.C1 + p.C2)} მკფ; ძაბვები ტოლია`;
    },
    series: p => p.mode !== 'rc' ? [] : [
      { ka: 'U_C', unit: 'ვ', get: (s, p) => s.q / (p.C * 1e-6), range: p => [0, p.Ub] },
      { ka: 'I', unit: 'მა', get: s => s.I * 1e3 },
      { ka: 'q', unit: 'მკკლ', get: s => s.q * 1e6 },
    ],
    actions: [
      { ka: 'დამუხტვა', icon: 'fa-battery-full', show: p => p.mode === 'rc', run(app) { if (app.p.mode !== 'rc') return; const s = app.s; s.sw = 'charge'; s.t0 = s.t; s.done = false; app.play(true); } },
      { ka: 'განმუხტვა', icon: 'fa-battery-empty', show: p => p.mode === 'rc', run(app) { if (app.p.mode !== 'rc') return; const s = app.s; s.sw = 'discharge'; s.t0 = s.t; s.done = false; app.play(true); } },
    ],
  });

  /* =====================================================================================================
     3. circuit builder: parts on the edges of a grid, solved by nodal analysis
     ===================================================================================================== */
  const GW = 8, GH = 5;                 // grid nodes 0..GW × 0..GH
  const PART = {
    wire: { ka: 'სადენი' }, resistor: { ka: 'რეზისტორი', R: 10 }, bulb: { ka: 'ნათურა', R: 12 }, battery: { ka: 'ბატარეა', E: 6 },
    switch: { ka: 'ჩამრთველი' }, ammeter: { ka: 'ამპერმეტრი' }, voltmeter: { ka: 'ვოლტმეტრი' },
  };
  const ekey = e => e.i + ',' + e.j + e.d;
  const ends = e => [[e.i, e.j], e.d === 'h' ? [e.i + 1, e.j] : [e.i, e.j + 1]];
  // a small language for the ready circuits: w(path…) wires, put(type, i, j, d, props)
  function build(f) {
    const m = new Map();
    const w = (...pts) => {
      for (let k = 1; k < pts.length; k++) {
        let [x, y] = pts[k - 1]; const [x2, y2] = pts[k];
        while (x !== x2 || y !== y2) {
          let e;
          if (x !== x2) { const nx = x + Math.sign(x2 - x); e = { i: Math.min(x, nx), j: y, d: 'h' }; x = nx; }
          else { const ny = y + Math.sign(y2 - y); e = { i: x, j: Math.min(y, ny), d: 'v' }; y = ny; }
          m.set(ekey(e), { type: 'wire', ...e });
        }
      }
    };
    const put = (type, i, j, d, o = {}) => { const e = { type, i, j, d, ...('R' in PART[type] ? { R: PART[type].R } : {}), ...('E' in PART[type] ? { E: PART[type].E, flip: false } : {}), ...(type === 'switch' ? { on: true } : {}), ...o }; m.set(ekey(e), e); };
    f(w, put);
    return [...m.values()];
  }
  const CIRCUITS = {
    series: () => build((w, put) => { w([1, 1], [1, 4], [7, 4], [7, 1], [1, 1]); put('battery', 1, 2, 'v'); put('switch', 3, 1, 'h'); put('resistor', 3, 4, 'h', { R: 10 }); put('resistor', 5, 4, 'h', { R: 20 }); put('ammeter', 5, 1, 'h'); }),
    parallel: () => build((w, put) => { w([1, 1], [1, 4], [7, 4], [7, 1], [1, 1]); w([4, 1], [4, 4]); put('battery', 1, 2, 'v'); put('ammeter', 2, 4, 'h'); put('bulb', 4, 2, 'v'); put('bulb', 7, 2, 'v'); put('switch', 6, 4, 'h'); }),
    mixed: () => build((w, put) => { w([1, 1], [1, 4], [7, 4], [7, 1], [1, 1]); w([4, 1], [4, 4]); put('battery', 1, 2, 'v'); put('resistor', 2, 4, 'h', { R: 4 }); put('resistor', 4, 2, 'v', { R: 12 }); put('resistor', 7, 2, 'v', { R: 6 }); put('ammeter', 5, 1, 'h'); }),
    bridge: () => build((w, put) => { w([2, 2], [2, 4], [6, 4], [6, 2], [2, 2]); w([4, 2], [4, 4]); w([2, 2], [2, 0], [6, 0], [6, 2]); put('resistor', 2, 4, 'h', { R: 10 }); put('resistor', 4, 4, 'h', { R: 20 }); put('resistor', 2, 2, 'h', { R: 15 }); put('resistor', 4, 2, 'h', { R: 30 }); put('ammeter', 4, 3, 'v'); put('battery', 3, 0, 'h'); put('switch', 5, 0, 'h'); }),
    meters: () => build((w, put) => { w([1, 1], [1, 4], [7, 4], [7, 1], [1, 1]); w([3, 4], [3, 5], [5, 5], [5, 4]); put('battery', 1, 2, 'v'); put('resistor', 4, 4, 'h', { R: 10 }); put('voltmeter', 4, 5, 'h'); put('ammeter', 4, 1, 'h'); put('resistor', 7, 2, 'v', { R: 5 }); }),
    short: () => build((w, put) => { w([1, 1], [1, 4], [7, 4], [7, 1], [1, 1]); w([3, 4], [3, 5], [5, 5], [5, 4]); put('battery', 1, 2, 'v', { E: 4.5 }); put('bulb', 4, 4, 'h'); put('switch', 4, 5, 'h', { on: false }); put('ammeter', 4, 1, 'h'); }),
    empty: () => [],
  };
  const MINE = 'lab:circuit:mine';
  const loadMine = () => { try { const a = JSON.parse(localStorage.getItem(MINE) || 'null'); return Array.isArray(a) ? a : null; } catch (e) { return null; } };

  // the solver: wires, closed switches and (ideal) ammeters join grid nodes into one node; batteries are an EMF E with
  // internal resistance r (a Norton source); a tiny leak to ground keeps parts that float from making the matrix singular
  function solve(els, opt) {
    const r = Math.max(opt.r, 1e-3), real = opt.meters === 'real', RA = 1, RV = 1000;
    const isWire = e => e.type === 'wire' || e.type === 'switch' && e.on || e.type === 'ammeter' && !real;
    const id = (i, j) => j * (GW + 1) + i, par = {};
    const find = a => { while (par[a] !== a) { par[a] = par[par[a]]; a = par[a]; } return a; };
    const used = new Set(); els.forEach(e => ends(e).forEach(([i, j]) => used.add(id(i, j))));
    used.forEach(n => par[n] = n);
    els.forEach(e => { if (!isWire(e)) return; const [a, b] = ends(e).map(([i, j]) => find(id(i, j))); if (a !== b) par[a] = b; });
    const sup = {}; let n = 0; used.forEach(g => { const f = find(g); if (!(f in sup)) sup[f] = n++; });
    const nodeOf = g => sup[find(g)];
    // conductance matrix
    const A = Array.from({ length: n }, () => new Float64Array(n)), b = new Float64Array(n);
    for (let k = 0; k < n; k++) A[k][k] = 1e-9;
    const parts = els.map(e => {
      const [pa, pb] = ends(e), a = nodeOf(id(...pa)), bb = nodeOf(id(...pb));
      let g = 0, src = 0;   // current a→b through the part = g(Va − Vb) + src
      if (e.type === 'resistor' || e.type === 'bulb') g = 1 / Math.max(e.R, 1e-3);
      else if (e.type === 'ammeter' && real) g = 1 / RA;
      else if (e.type === 'voltmeter') g = real ? 1 / RV : 0;
      // a battery with + at end b drives current a→b inside the cell: I = (E − (Vb − Va))/r = g(Va − Vb) + E/r
      else if (e.type === 'battery') { g = 1 / r; src = (e.flip ? -1 : 1) * e.E / r; }
      return { e, a, b: bb, g, src };
    });
    parts.forEach(q => {
      if (q.a === q.b || (!q.g && !q.src)) return;
      A[q.a][q.a] += q.g; A[q.b][q.b] += q.g; A[q.a][q.b] -= q.g; A[q.b][q.a] -= q.g;
      b[q.a] -= q.src; b[q.b] += q.src;
    });
    const V = gauss(A, b);
    // currents of the parts that aren't wires
    const inj = {};   // current flowing into each grid node from the non-wire parts
    const res = new Map();
    parts.forEach(q => {
      const e = q.e, k = ekey(e);
      if (isWire(e)) return;
      const U = V[q.a] - V[q.b];
      let I = q.a === q.b ? q.src : q.g * U + q.src;
      if (e.type === 'switch' || e.type === 'voltmeter' && !real) I = 0;
      res.set(k, { I, U, P: e.type === 'battery' ? I * e.E * (e.flip ? -1 : 1) : I * U });
      const [pa, pb] = ends(e).map(([i, j]) => id(i, j));
      inj[pa] = (inj[pa] || 0) - I; inj[pb] = (inj[pb] || 0) + I;
    });
    // wire currents: inside each joined node, split as if every wire had the same small resistance
    const groups = {};
    els.forEach(e => { if (isWire(e)) { const g = find(id(...ends(e)[0])); (groups[g] = groups[g] || []).push(e); } });
    Object.values(groups).forEach(ws => {
      const loc = {}; let m = 0; ws.forEach(e => ends(e).forEach(([i, j]) => { const g = id(i, j); if (!(g in loc)) loc[g] = m++; }));
      const M = Array.from({ length: m }, () => new Float64Array(m)), rhs = new Float64Array(m);
      ws.forEach(e => { const [a, c] = ends(e).map(([i, j]) => loc[id(i, j)]); M[a][a] += 1; M[c][c] += 1; M[a][c] -= 1; M[c][a] -= 1; });
      Object.keys(loc).forEach(g => rhs[loc[g]] = inj[g] || 0);
      M[0].fill(0); M[0][0] = 1; rhs[0] = 0;   // one node at 0 (the sum of injections is 0)
      const phi = gauss(M, rhs);
      ws.forEach(e => { const [a, c] = ends(e).map(([i, j]) => loc[id(i, j)]); const I = phi[a] - phi[c]; res.set(ekey(e), { I, U: 0, P: 0 }); });
    });
    const out = {};
    els.forEach(e => { out[ekey(e)] = res.get(ekey(e)) || { I: 0, U: 0, P: 0 }; });
    // voltmeters read the potential difference; ideal ones take no current
    parts.forEach(q => { if (q.e.type === 'voltmeter') out[ekey(q.e)].U = V[q.a] - V[q.b]; });
    return { el: out, V: g => V[nodeOf(g)] };
  }
  function gauss(A, b) {
    const n = b.length, M = A.map((r, i) => { const a = Array.from(r); a.push(b[i]); return a; });
    for (let c = 0; c < n; c++) {
      let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      [M[c], M[p]] = [M[p], M[c]]; const d = M[c][c]; if (Math.abs(d) < 1e-300) continue;
      for (let r = c + 1; r < n; r++) { const f = M[r][c] / d; if (f) for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
    }
    const x = new Float64Array(n);
    for (let r = n - 1; r >= 0; r--) { let s = M[r][n]; for (let k = r + 1; k < n; k++) s -= M[r][k] * x[k]; x[r] = Math.abs(M[r][r]) < 1e-300 ? 0 : s / M[r][r]; }
    return x;
  }
  L.elec = { solve, CIRCUITS };
  // pixel drawing helpers shared with the later area files (lab-magnetism.js …), which load after this one
  L.px = { txt, rrect, seg, dot, sign, batterySym, meter, flowDots, posCol, negCol };

  const CX = app => app.data.c || (app.data.c = { els: [], sel: null, hover: null, sol: null, ph: {} });
  function resolve(app) {
    const c = CX(app); c.sol = solve(c.els, app.p);
    const big = c.els.some(e => e.type === 'battery' && Math.abs(c.sol.el[ekey(e)].I) > 5);
    if (big) { app.say('მოკლე ჩართვა! დენს მხოლოდ ბატარეის შიგა წინაღობა ზღუდავს: I = ℰ/r. ნამდვილი ბატარეა ასე სწრაფად დაჯდება და გაცხელდება.', 'bad'); c.warn = true; }
    else if (c.warn) { app.say(null); c.warn = false; }
  }
  function edited(app) {
    const c = CX(app); resolve(app);
    try { localStorage.setItem(MINE, JSON.stringify(c.els)); } catch (e) { /* ignore */ }
    if (app.p.preset !== 'mine') app.setParam('preset', 'mine');
    selectEl(app, c.sel);
  }
  function selectEl(app, k) {
    const c = CX(app); c.sel = k && c.els.some(e => ekey(e) === k) ? k : null;
    const e = c.els.find(x => ekey(x) === c.sel);
    if (e && 'R' in e) app.setParam('selR', e.R); if (e && 'E' in e) app.setParam('selE', e.E);
    app.showParams();
  }
  const selected = app => { const c = CX(app); return c.els.find(e => ekey(e) === c.sel) || null; };
  // the nearest edge to a world point (or null)
  function edgeAt(w) {
    const h = { i: Math.floor(w.x), j: Math.round(w.y), d: 'h' }, v = { i: Math.round(w.x), j: Math.floor(w.y), d: 'v' };
    const dh = Math.abs(w.y - h.j) + Math.max(0, Math.abs(w.x - h.i - .5) - .5), dv = Math.abs(w.x - v.i) + Math.max(0, Math.abs(w.y - v.j - .5) - .5);
    const e = dh <= dv ? h : v, ok = e.i >= 0 && e.j >= 0 && (e.d === 'h' ? e.i < GW && e.j <= GH : e.i <= GW && e.j < GH);
    return ok && Math.min(dh, dv) < .38 ? e : null;
  }
  const nodeAt = w => { const i = Math.round(w.x), j = Math.round(w.y); return i >= 0 && i <= GW && j >= 0 && j <= GH && Math.hypot(w.x - i, w.y - j) < .42 ? [i, j] : null; };
  function place(app, e) {
    const c = CX(app), k = ekey(e), old = c.els.find(x => ekey(x) === k), t = app.tool;
    if (t === 'erase') { if (old) { c.els = c.els.filter(x => x !== old); return true; } return false; }
    if (t === 'wire' && old && old.type === 'wire') return false;
    if (old && old.type === t) return false;
    const n = { type: t, i: e.i, j: e.j, d: e.d };
    if ('R' in PART[t]) n.R = PART[t].R; if ('E' in PART[t]) { n.E = PART[t].E; n.flip = false; } if (t === 'switch') n.on = true;
    c.els = c.els.filter(x => x !== old).concat(n); if (t !== 'wire') c.sel = k;
    return true;
  }
  const TOOLS = [
    { id: 'select', ka: 'არჩევა', icon: 'fa-arrow-pointer' }, { id: 'wire', ka: 'სადენი', icon: 'fa-pen' },
    { id: 'resistor', ka: 'რეზისტორი', icon: 'fa-grip-lines' }, { id: 'bulb', ka: 'ნათურა', icon: 'fa-lightbulb' },
    { id: 'battery', ka: 'ბატარეა', icon: 'fa-car-battery' }, { id: 'switch', ka: 'ჩამრთველი', icon: 'fa-toggle-on' },
    { id: 'ammeter', ka: 'ამპერმეტრი', icon: 'fa-a' }, { id: 'voltmeter', ka: 'ვოლტმეტრი', icon: 'fa-v' },
    { id: 'erase', ka: 'წაშლა', icon: 'fa-eraser' },
  ];
  // what a part does, in one line, when it is chosen
  const HINT = {
    select: 'დააჭირე ელემენტს: გამოჩნდება მისი დენი და ძაბვა. ჩამრთველი დაჭერით ირთვება და ირთვება; არჩეული ბატარეის კიდევ ერთი დაჭერა მის პოლუსებს შეაბრუნებს.',
    wire: 'გაავლე თითი ან მაუსი ბადის წერტილებზე: სადენი უჯრა-უჯრა დაიხატება.',
    erase: 'დააჭირე ან გადაატარე იმას, რაც უნდა წაიშალოს.',
  };
  reg('circuit', {
    topics: ['ohm-section', 'series-parallel', 'mixed-bridge', 'meter-resistors', 'emf-full-circuit', 'current-work-power', 'kirchhoff'],
    lead: 'ააწყვე წრედი ბადეზე: სადენები, რეზისტორები, ნათურები, ბატარეები, ჩამრთველი და საზომი ხელსაწყოები. წერტილები დენის მიმართულებით (+-დან −-ისკენ) მოძრაობს, მით უფრო სწრაფად, რაც დიდია დენი; ნათურა მით უფრო კაშკაშებს, რაც მეტია მისი სიმძლავრე P = I²R.',
    try: 'ხიდში (უიტსტონის) რა პირობით არ გადის დენი შუა ამპერმეტრში? „მოკლე ჩართვაში“ ჩართე ჩამრთველი და ნახე, რა ემართება ნათურას და დენს.',
    params: [
      { id: 'preset', ka: 'წრედი', type: 'select', options: [['series', 'მიმდევრობითი'], ['parallel', 'პარალელური'], ['mixed', 'შერეული'], ['bridge', 'უიტსტონის ხიდი'], ['meters', 'ამპერმეტრი და ვოლტმეტრი'], ['short', 'მოკლე ჩართვა'], ['empty', 'ცარიელი ბადე'], ['mine', 'ჩემი წრედი']], value: 'series' },
      { id: 'selR', ka: 'არჩეულის წინაღობა R', min: 1, max: 100, step: 1, value: 10, unit: 'Ω', live: true, show: (p, app) => { const e = app && selected(app); return !!e && 'R' in e; } },
      { id: 'selE', ka: 'არჩეული ბატარეის ემძ ℰ', min: 1, max: 24, step: .5, value: 6, unit: 'ვ', live: true, show: (p, app) => { const e = app && selected(app); return !!e && e.type === 'battery'; } },
      { id: 'r', ka: 'ბატარეების შიგა წინაღობა r', min: 0, max: 5, step: .1, value: .5, unit: 'Ω', live: true },
      { id: 'meters', ka: 'საზომი ხელსაწყოები', type: 'select', options: [['ideal', 'იდეალური'], ['real', 'რეალური (Rₐ = 1 Ω, Rᵥ = 1 კΩ)']], value: 'ideal', live: true },
    ],
    tools: TOOLS,
    autoplay: true, dt: 1 / 60,
    onReset(app) {
      const c = CX(app), p = app.p;
      c.els = (p.preset === 'mine' ? loadMine() : CIRCUITS[p.preset]()) || [];
      c.sel = null; c.ph = {}; resolve(app); app.showParams();
    },
    onTool(app, id) { app.say(HINT[id] || ('დააჭირე ბადის უჯრის გვერდს: იქ ' + PART[id].ka.toLowerCase() + ' ჩაჯდება.')); },
    onLive(app, id) {
      const e = selected(app);
      if (id === 'selR' && e && 'R' in e) { e.R = app.p.selR; edited(app); return; }
      if (id === 'selE' && e && e.type === 'battery') { e.E = app.p.selE; edited(app); return; }
      resolve(app);
    },
    create: () => ({ t: 0, done: false }),
    step(s, dt, p, app) {
      s.t += dt; const c = CX(app); if (!c.sol) return;
      c.els.forEach(e => { const k = ekey(e), I = c.sol.el[k] ? c.sol.el[k].I : 0, v = Math.abs(I) < 1e-6 ? 0 : Math.sign(I) * Math.min(3, .35 + .9 * Math.sqrt(Math.abs(I))); c.ph[k] = ((c.ph[k] || 0) + v * dt) % 1000; });
    },
    view: () => ({ x0: -.6, x1: GW + .6, y0: -.6, y1: GH + .6 }),
    draw(G, s, p, app) {
      const C = L.C, ctx = G.ctx, c = CX(app), sol = c.sol, cell = G.s;
      // grid dots
      ctx.save(); ctx.fillStyle = C.ghost; for (let i = 0; i <= GW; i++) for (let j = 0; j <= GH; j++) { ctx.beginPath(); ctx.arc(G.X(i), G.Y(j), 2.2, 0, 7); ctx.fill(); } ctx.restore();
      // the edge under the pointer
      if (c.hover && app.tool !== 'select') { const [a, b] = ends(c.hover); seg(ctx, [[G.X(a[0]), G.Y(a[1])], [G.X(b[0]), G.Y(b[1])]], app.tool === 'erase' ? C.acc : C.hl, 10); }
      const deg = {}; c.els.forEach(e => { if (e.type === 'switch' && !e.on || e.type === 'voltmeter') return; ends(e).forEach(([i, j]) => { const k = i + ',' + j; deg[k] = (deg[k] || 0) + 1; }); });
      c.els.forEach(e => drawPart(G, e, sol && sol.el[ekey(e)], c, app));
      Object.keys(deg).forEach(k => { if (deg[k] >= 3) { const [i, j] = k.split(',').map(Number); dot(ctx, G.X(i), G.Y(j), 4.5, C.ink); } });
      // the selected part: its numbers
      const e = selected(app);
      if (e && sol) {
        const r = sol.el[ekey(e)], [a, b] = ends(e), mx = G.X((a[0] + b[0]) / 2), my = G.Y((a[1] + b[1]) / 2);
        const t = e.type === 'voltmeter' ? `U = ${fmt(Math.abs(r.U), 3)} ვ` : e.type === 'switch' ? (e.on ? 'ჩართულია' : 'გამორთულია') : e.type === 'wire' ? `I = ${fmt(Math.abs(r.I), 3)} ა` : `I = ${fmt(Math.abs(r.I), 3)} ა,  U = ${fmt(Math.abs(e.type === 'battery' ? e.E - Math.abs(r.I) * Math.max(p.r, 1e-3) : r.U), 3)} ვ`;
        ctx.save(); ctx.strokeStyle = C.main; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.roundRect(Math.min(G.X(a[0]), G.X(b[0])) - cell * .22, Math.min(G.Y(a[1]), G.Y(b[1])) - cell * .22, Math.abs(G.X(b[0]) - G.X(a[0])) + cell * .44, Math.abs(G.Y(b[1]) - G.Y(a[1])) + cell * .44, 10); ctx.stroke(); ctx.restore();
        txt(ctx, t, mx, my + (e.d === 'h' ? -cell * .45 : 0) + (e.d === 'v' ? 0 : 0), { align: 'center', font: F13, bg: C.hl, dx: 0 });
      }
      if (!c.els.length) G.text('ააწყვე წრედი: აირჩიე ინსტრუმენტი და დააჭირე ბადეს', GW / 2, GH / 2, { align: 'center', font: F13, color: C.soft });
    },
    readouts(s, p, app) {
      const c = CX(app), e = selected(app), sol = c.sol; if (!sol) return [];
      if (e && e.type !== 'wire') {
        const r = sol.el[ekey(e)];
        if (e.type === 'battery') { const I = Math.abs(r.I), rr = Math.max(p.r, 1e-3); return [['ℰ', fmt(e.E, 3), 'ვ'], ['I', fmt(I, 3), 'ა'], ['U', fmt(e.E - I * rr, 3), 'ვ'], ['P', fmt(I * e.E, 3), 'ვტ']]; }
        if (e.type === 'voltmeter') return [['U', fmt(Math.abs(r.U), 3), 'ვ']];
        if (e.type === 'ammeter') return [['I', fmt(Math.abs(r.I), 3), 'ა']];
        if (e.type === 'switch') return [['I', fmt(Math.abs(r.I), 3), 'ა']];
        return [['R', fmt(e.R, 3), 'Ω'], ['U', fmt(Math.abs(r.U), 3), 'ვ'], ['I', fmt(Math.abs(r.I), 3), 'ა'], ['P', fmt(Math.abs(r.P), 3), 'ვტ']];
      }
      const bats = c.els.filter(x => x.type === 'battery');
      if (!bats.length) return [['I', '0', 'ა']];
      const I = Math.abs(sol.el[ekey(bats[0])].I), Pl = c.els.reduce((a, x) => a + (x.type === 'resistor' || x.type === 'bulb' ? Math.abs(sol.el[ekey(x)].P) : 0), 0);
      return [['I', fmt(I, 3), 'ა'], ['ℰ', fmt(bats[0].E, 3), 'ვ'], ['P', fmt(Pl, 3), 'ვტ']];
    },
    formula(p, s, app) {
      if (!app) return '';
      const e = selected(app);
      if (e && (e.type === 'resistor' || e.type === 'bulb')) return 'I = U/R,   P = UI = I²R';
      if (e && e.type === 'battery') return 'I = ℰ/(R + r),   U = ℰ − Ir';
      return { series: 'მიმდევრობით: R = R₁ + R₂, დენი ყველგან ერთია', parallel: 'პარალელურად: 1/R = 1/R₁ + 1/R₂, ძაბვა ტოლია', bridge: 'ხიდი გაწონასწორებულია, როცა R₁/R₂ = R₃/R₄', mixed: 'R = R₁ + R₂R₃/(R₂ + R₃)', meters: 'ამპერმეტრი ერთვება მიმდევრობით, ვოლტმეტრი — პარალელურად', short: 'მოკლე ჩართვა: I = ℰ/r' }[p.preset] || 'ომის კანონი სრული წრედისთვის: I = ℰ/(R + r)';
    },
    key(k, app) {
      const c = CX(app), e = selected(app);
      if ((k === 'Delete' || k === 'Backspace') && e) { c.els = c.els.filter(x => x !== e); c.sel = null; edited(app); return true; }
      if (k === 'Escape' && c.sel) { selectEl(app, null); return true; }
      return false;
    },
    onDone() {},
    pointer: {
      hover(w, s, p, app) {
        const c = CX(app), e = edgeAt(w); c.hover = app.tool === 'wire' ? null : e;
        if (app.tool === 'wire') return nodeAt(w) ? 'crosshair' : '';
        if (app.tool === 'select') { app.refresh(); return e && c.els.some(x => ekey(x) === ekey(e)) ? 'pointer' : ''; }
        app.refresh(); return e ? 'pointer' : '';
      },
      leave(app) { CX(app).hover = null; },
      down(w, s, p, app) {
        const c = CX(app);
        if (app.tool === 'wire') { const n = nodeAt(w); c.last = n; return !!n; }
        const e = edgeAt(w);
        if (app.tool === 'select') {
          const k = e && ekey(e), el = k && c.els.find(x => ekey(x) === k);
          if (!el) { selectEl(app, null); return false; }
          if (el.type === 'switch') { el.on = !el.on; edited(app); }
          else if (el.type === 'battery' && c.sel === k) { el.flip = !el.flip; edited(app); }
          selectEl(app, k);
          if (el.type === 'battery') app.say('ბატარეა: გრძელი ხაზი დადებითი პოლუსია (+). კიდევ ერთი დაჭერა პოლუსებს შეაბრუნებს.');
          return false;
        }
        if (!e) return false;
        if (place(app, e)) edited(app);
        return app.tool === 'erase';
      },
      move(w, s, p, app) {
        const c = CX(app);
        if (app.tool === 'erase') { const e = edgeAt(w); if (e && place(app, e)) edited(app); return; }
        if (app.tool !== 'wire' || !c.last) return;
        const n = nodeAt(w); if (!n) return;
        let [x, y] = c.last, changed = false;
        while (x !== n[0] || y !== n[1]) {   // step cell by cell, first along x
          const nx = x !== n[0] ? x + Math.sign(n[0] - x) : x, ny = x !== n[0] ? y : y + Math.sign(n[1] - y);
          const e = nx !== x ? { i: Math.min(x, nx), j: y, d: 'h' } : { i: x, j: Math.min(y, ny), d: 'v' };
          if (!c.els.some(q => ekey(q) === ekey(e))) { c.els.push({ type: 'wire', ...e }); changed = true; }
          x = nx; y = ny;
        }
        c.last = n; if (changed) edited(app);
      },
      up(w, s, p, app) { CX(app).last = null; },
    },
  });
  // one part on its edge
  function drawPart(G, e, r, c, app) {
    const C = L.C, ctx = G.ctx, [a, b] = ends(e), ax = G.X(a[0]), ay = G.Y(a[1]), bx = G.X(b[0]), by = G.Y(b[1]), cell = G.s;
    const len = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / len, uy = (by - ay) / len, nx = -uy, ny = ux, mx = (ax + bx) / 2, my = (ay + by) / 2;
    const I = r ? r.I : 0, live = Math.abs(I) > 1e-6, body = Math.min(cell * .3, 26);
    const lead = h => { seg(ctx, [[ax, ay], [mx - ux * h, my - uy * h]], C.ink); seg(ctx, [[mx + ux * h, my + uy * h], [bx, by]], C.ink); };
    // the label beside a part: under a horizontal one, to the right of a vertical one
    const side = (t, o = {}) => txt(ctx, t, mx + (e.d === 'v' ? body + 10 : 0), my + (e.d === 'h' ? body + 12 : 0), { align: e.d === 'v' ? 'left' : 'center', font: F12, color: C.soft, ...o });
    switch (e.type) {
      case 'wire': seg(ctx, [[ax, ay], [bx, by]], C.ink); break;
      case 'resistor': case 'bulb':
        if (e.type === 'resistor') {
          lead(body);
          ctx.save(); ctx.translate(mx, my); ctx.rotate(Math.atan2(uy, ux)); ctx.fillStyle = C.card; ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.rect(-body, -body * .36, body * 2, body * .72); ctx.fill(); ctx.stroke(); ctx.restore();
        } else {
          const P = r ? Math.abs(r.P) : 0, glow = clamp(P / 3, 0, 1.6), rr = body * .62;
          lead(rr);
          if (glow > .02) { const gr = ctx.createRadialGradient(mx, my, rr * .4, mx, my, rr * (1.6 + glow * 1.6)); gr.addColorStop(0, `rgba(255,214,70,${.55 + .3 * Math.min(1, glow)})`); gr.addColorStop(1, 'rgba(255,214,70,0)'); ctx.save(); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(mx, my, rr * (1.6 + glow * 1.6), 0, 7); ctx.fill(); ctx.restore(); }
          dot(ctx, mx, my, rr, glow > .02 ? `rgba(255,226,120,${.4 + .6 * Math.min(1, glow)})` : C.card);
          ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(mx, my, rr, 0, 7); ctx.stroke();
          const d = rr * .7; ctx.beginPath(); ctx.moveTo(mx - d, my - d); ctx.lineTo(mx + d, my + d); ctx.moveTo(mx + d, my - d); ctx.lineTo(mx - d, my + d); ctx.stroke(); ctx.restore();
        }
        side(fmt(e.R) + ' Ω'); break;
      case 'battery': {
        const [p0, p1] = e.flip ? [[bx, by], [ax, ay]] : [[ax, ay], [bx, by]];   // + at p1
        batterySym(ctx, p0[0], p0[1], p1[0], p1[1]);
        const sx = mx + (p1[0] - p0[0]) / len * 14 + nx * 22, sy = my + (p1[1] - p0[1]) / len * 14 + ny * 22;
        sign(ctx, sx, sy, true, 4, posCol());
        side(fmt(e.E) + ' ვ', { dx: 0 }); break;
      }
      case 'switch': {
        const g = body * .9; seg(ctx, [[ax, ay], [mx - ux * g, my - uy * g]], C.ink); seg(ctx, [[mx + ux * g, my + uy * g], [bx, by]], C.ink);
        dot(ctx, mx - ux * g, my - uy * g, 3.5, C.card, C.ink); dot(ctx, mx + ux * g, my + uy * g, 3.5, C.card, C.ink);
        const tx = e.on ? mx + ux * g : mx - ux * g + (ux * Math.cos(.55) + nx * Math.sin(.55)) * g * 2, ty = e.on ? my + uy * g : my - uy * g + (uy * Math.cos(.55) + ny * Math.sin(.55)) * g * 2;
        seg(ctx, [[mx - ux * g, my - uy * g], [tx, ty]], C.ink, 3); break;
      }
      case 'ammeter': case 'voltmeter': {
        const rr = body * .7; lead(rr); meter(ctx, mx, my, rr, e.type === 'ammeter' ? 'A' : 'V');
        const v = e.type === 'ammeter' ? fmt(Math.abs(I), 3) + ' ა' : fmt(Math.abs(r ? r.U : 0), 3) + ' ვ';
        side(v, { color: L.C.onHl, bg: L.C.hl, font: F12 }); break;
      }
    }
    // the current: dots along the edge, in the direction of the conventional current
    if (live && e.type !== 'voltmeter') {
      const ph = c.ph[ekey(e)] || 0, n = 3;
      ctx.save(); ctx.fillStyle = C.vel;
      for (let k = 0; k < n; k++) { const f = (((ph + k / n) % 1) + 1) % 1; ctx.beginPath(); ctx.arc(ax + (bx - ax) * f, ay + (by - ay) * f, 3.2, 0, 7); ctx.fill(); }
      ctx.restore();
    }
  }

  /* =====================================================================================================
     4. the resistance of a wire
     ===================================================================================================== */
  // ρ at 20 °C in Ω·mm²/m, α in 1/K, a colour
  const MAT = {
    cu: { ka: 'სპილენძი', rho: .017, a: .0043, col: '#c8763c' },
    al: { ka: 'ალუმინი', rho: .028, a: .0042, col: '#b9c0c8' },
    fe: { ka: 'რკინა', rho: .1, a: .006, col: '#8a8f99' },
    ni: { ka: 'ნიქრომი', rho: 1.1, a: .0001, col: '#a3a07a' },
    co: { ka: 'კონსტანტანი', rho: .5, a: .00001, col: '#b39a6a' },
    hg: { ka: 'ვერცხლისწყალი', rho: .96, a: .0009, col: '#c9ced6', tc: -268.95 },
  };
  function wireR(p) {
    const m = MAT[p.mat], f = 1 + m.a * (p.t - 20);
    if (m.tc != null && p.t <= m.tc) return { R: 0, rho: 0, sc: true, f };
    const rho = m.rho * Math.max(f, .02);
    return { R: rho * p.len / p.S, rho, f, sc: false };
  }
  reg('wire', {
    topics: ['resistance', 'resistance-temp', 'ohm-section', 'current-density', 'current-work-power'],
    lead: 'გამტარის წინაღობა R = ρL/S: მით მეტია, რაც გრძელია სადენი და რაც წვრილია. ლითონებს გათბობისას წინაღობა ეზრდება: ρ = ρ₀(1 + αΔt). ზოგი ნივთიერება ძალიან დაბალ ტემპერატურაზე ზეგამტარი ხდება — მისი წინაღობა ნული ხდება.',
    try: 'შეადარე სპილენძი და კონსტანტანი გათბობისას. ვერცხლისწყალი გააცივე −269 °C-მდე. გრაფიკზე I(U) დაიმახსოვრე: დახრილობა 1/R-ია.',
    params: [
      { id: 'mat', ka: 'ნივთიერება', type: 'select', options: Object.keys(MAT).map(k => [k, `${MAT[k].ka} (ρ = ${fmt(MAT[k].rho, 3)})`]), value: 'ni' },
      { id: 'len', ka: 'სიგრძე L', min: .1, max: 10, step: .1, value: 2, unit: 'მ', live: true },
      { id: 'S', ka: 'განიკვეთის ფართობი S', min: .1, max: 4, step: .1, value: .5, unit: 'მმ²', live: true },
      { id: 't', ka: 'ტემპერატურა t', min: -273, max: 500, step: 1, value: 20, unit: '°C', live: true },
      { id: 'U', ka: 'ძაბვა U', min: 0, max: 12, step: .1, value: 1.5, unit: 'ვ', live: true },
    ],
    autoplay: true, dt: 1 / 60,
    create: () => ({ t: 0, ph: 0, done: false }),
    step(s, dt, p) { const w = wireR(p), j = w.sc ? 0 : p.U / Math.max(w.R, 1e-9) / p.S; s.ph += Math.min(2.5, .25 * Math.sqrt(j)) * dt; s.t += dt; },
    onLive(app, id) {
      const w = wireR(app.p);
      if (w.sc) app.say(MAT[app.p.mat].ka + ' ზეგამტარია: წინაღობა ნულია! (ძაბვის წყაროს დენი შეზღუდული არ ექნებოდა)', 'ok');
      else if (w.f < .1) app.say('ასეთ დაბალ ტემპერატურაზე ფორმულა ρ = ρ₀(1 + αΔt) აღარ მუშაობს: ის მხოლოდ ოთახის ტემპერატურის მახლობლად არის ზუსტი.', 'bad');
      else app.say(null);
      if (id !== 'U' && id !== 't') app.clearRec();
    },
    view: ANY,
    draw(G, s, p) {
      const C = L.C, ctx = G.ctx, A = G.area, w = wireR(p), m = MAT[p.mat];
      const I = w.sc ? Infinity : p.U / w.R;
      const wl = Math.min(A.w - 80, 560) * (.35 + .65 * p.len / 10), th = 6 + 22 * Math.sqrt(p.S / 4), x0 = A.x + (A.w - wl) / 2, y0 = A.y + A.h * .38;
      // battery and the meters below the wire
      const yb = y0 + Math.min(120, A.h * .4);
      seg(ctx, [[x0 - 30, y0], [x0 - 60, y0], [x0 - 60, yb], [x0 + wl / 2 - 60, yb]], C.ink); seg(ctx, [[x0 + wl + 30, y0], [x0 + wl + 60, y0], [x0 + wl + 60, yb], [x0 + wl / 2 + 70, yb]], C.ink);
      batterySym(ctx, x0 + wl / 2 - 60, yb, x0 + wl / 2 - 20, yb);
      seg(ctx, [[x0 + wl / 2 - 20, yb], [x0 + wl / 2 + 40, yb]], C.ink); meter(ctx, x0 + wl / 2 + 55, yb, 15, 'A');
      txt(ctx, fmt(p.U) + ' ვ', x0 + wl / 2 - 40, yb + 30, { align: 'center', font: F13 });
      txt(ctx, w.sc ? '∞' : fmt(I, 3) + ' ა', x0 + wl / 2 + 55, yb + 30, { align: 'center', font: F13, bg: C.hl });
      // clamps and the wire, reddish when hot, frosty when very cold
      rrect(ctx, x0 - 30, y0 - 16, 30, 32, 4, C.metal, C.line); rrect(ctx, x0 + wl, y0 - 16, 30, 32, 4, C.metal, C.line);
      const hot = clamp((p.t - 100) / 400, 0, 1), cold = clamp(-p.t / 273, 0, 1);
      rrect(ctx, x0, y0 - th / 2, wl, th, th / 2, m.col, C.line, 1.5);
      if (hot > 0) rrect(ctx, x0, y0 - th / 2, wl, th, th / 2, `rgba(255,80,30,${hot * .6})`, null);
      if (cold > 0) rrect(ctx, x0, y0 - th / 2, wl, th, th / 2, `rgba(170,215,255,${cold * .55})`, null);
      // free electrons drift against the current; their speed grows with the current density j = I/S
      const ne = Math.round(wl / 16);
      ctx.save(); ctx.fillStyle = L.dark ? '#bcd4ff' : '#1f4fa8';
      for (let k = 0; k < ne; k++) {
        const f = (((k / ne - s.ph * .25) % 1) + 1) % 1, yy = y0 + Math.sin(k * 2.3) * (th / 2 - 3) * .7;
        ctx.beginPath(); ctx.arc(x0 + 4 + f * (wl - 8), yy, 2.4, 0, 7); ctx.fill();
      }
      ctx.restore();
      // dimensions
      G.ctx.save(); seg(ctx, [[x0, y0 - th / 2 - 26], [x0 + wl, y0 - th / 2 - 26]], C.soft, 1.2); seg(ctx, [[x0, y0 - th / 2 - 32], [x0, y0 - th / 2 - 20]], C.soft, 1.2); seg(ctx, [[x0 + wl, y0 - th / 2 - 32], [x0 + wl, y0 - th / 2 - 20]], C.soft, 1.2); G.ctx.restore();
      txt(ctx, 'L = ' + fmt(p.len) + ' მ', x0 + wl / 2, y0 - th / 2 - 40, { align: 'center', font: F13 });
      txt(ctx, m.ka + ', S = ' + fmt(p.S) + ' მმ², t = ' + fmt(p.t) + ' °C', x0 + wl / 2, y0 + th / 2 + 22, { align: 'center', font: F12, color: C.soft });
      txt(ctx, w.sc ? 'R = 0 (ზეგამტარობა)' : 'R = ' + fmt(w.R, 3) + ' Ω', x0 + wl / 2, y0 + th / 2 + 48, { align: 'center', font: F13, bg: w.sc ? C.ok : C.hl });
    },
    readouts(s, p) {
      const w = wireR(p);
      if (w.sc) return [['ρ', '0', 'Ω·მმ²/მ'], ['R', '0', 'Ω'], ['I', '∞', '']];
      const I = p.U / w.R;
      return [['ρ', fmt(w.rho, 4), 'Ω·მმ²/მ'], ['R', fmt(w.R, 3), 'Ω'], ['I', fmt(I, 3), 'ა'], ['j', fmt(I / p.S, 3), 'ა/მმ²'], ['P', fmt(p.U * I, 3), 'ვტ']];
    },
    formula: p => { const w = wireR(p); return w.sc ? 'ზეგამტარში R = 0' : `R = ρL/S = ${fmt(w.rho, 4)} · ${fmt(p.len)} / ${fmt(p.S)} = ${fmt(w.R, 3)} Ω,   ρ = ρ₀(1 + αΔt)`; },
    series: [
      { ka: 'R(t)', unit: 'Ω', x: { ka: 't', unit: '°C', get: (s, p) => p.t, range: () => [-50, 300] }, get: (s, p) => { const w = wireR(p); return w.R; } },
      { ka: 'I(U)', unit: 'ა', x: { ka: 'U', unit: 'ვ', get: (s, p) => p.U, range: () => [0, 12] }, get: (s, p) => { const w = wireR(p); return w.sc ? NaN : p.U / w.R; } },
    ],
  });

  /* =====================================================================================================
     5. electrification and the electroscope
     ===================================================================================================== */
  const KNOB = { x: .38, y: .5 };
  const indK = d => .85 * Math.exp(-Math.max(0, d) / .12);   // share of the rod's charge pulled to the knob at distance d
  function scope(s) {
    const d = Math.hypot(s.rx - KNOB.x, s.ry - KNOB.y) - .035, k = indK(d);
    const knob = .3 * s.qe - k * s.qr, leaves = .7 * s.qe + k * s.qr;
    return { d, knob, leaves };
  }
  const ROD = { glass: { ka: 'მინა', cloth: 'აბრეშუმი', sg: 1, col: 'rgba(170,215,235,.75)', cc: '#e8d8f0' }, ebonite: { ka: 'ებონიტი', cloth: 'ბეწვი', sg: -1, col: '#3a3532', cc: '#b89a74' } };
  reg('electroscope', {
    topics: ['electrification', 'charge-conservation'],
    lead: 'ხახუნისას ელექტრონები ერთი სხეულიდან მეორეზე გადადის: მინა აბრეშუმზე დადებითად იმუხტება, ებონიტი ბეწვზე — უარყოფითად, ქსოვილი კი ტოლი და საწინააღმდეგო მუხტით. ელექტროსკოპის ფურცლები ერთნაირად დამუხტვისას განიზიდება.',
    try: 'ჩხირი ჯერ მხოლოდ მიუახლოვე (არ შეახო) — ფურცლები მაინც გაიშლება. შემდეგ მიუახლოვე, დაამიწე, მოაშორე დამიწება და მერე ჩხირი: ელექტროსკოპი საწინააღმდეგო ნიშნით დაიმუხტება.',
    params: [
      { id: 'rod', ka: 'ჩხირი', type: 'select', options: [['glass', 'მინის ჩხირი და აბრეშუმი'], ['ebonite', 'ებონიტის ჩხირი და ბეწვი']], value: 'glass' },
      { id: 'ground', ka: 'ელექტროსკოპი დამიწებულია (ხელით შეხება)', type: 'check', value: false },
    ],
    autoplay: true, dt: 1 / 120,
    create: () => ({ t: 0, qr: 0, qc: 0, qe: 0, qg: 0, rx: .82, ry: .62, th: 0, touch: false, rub: 0, done: false }),
    step(s, dt, p, app) {
      s.t += dt; if (s.rub > 0) s.rub = Math.max(0, s.rub - dt);
      const sc = scope(s);
      // touching the knob: part of the rod's charge goes over (the rod is an insulator: only from where it touches)
      if (sc.d < .012 && !s.touch) { s.touch = true; const q = s.qr * .5; s.qr -= q; s.qe += q; }
      if (sc.d > .05) s.touch = false;
      // grounded: charge flows to or from the earth until the leaves are neutral
      if (p.ground) { const target = -indK(Math.max(0, sc.d)) * s.qr / .7, dq = (target - s.qe) * Math.min(1, dt / .15); s.qe += dq; s.qg -= dq; }
      const L2 = scope(s).leaves, th = 62 * (1 - Math.exp(-Math.abs(L2) / 2.2));
      s.th += (th - s.th) * Math.min(1, dt / .25);
    },
    view: () => ({ x0: 0, x1: 1.2, y0: 0, y1: .8 }),
    draw(G, s, p, app) {
      const C = L.C, ctx = G.ctx, sc = scope(s), R = ROD[p.rod], u = G.s;
      // the jar, its stand and the metal rod
      const jx = KNOB.x, jy0 = .12, jy1 = .42, jw = .14;
      ctx.save(); ctx.fillStyle = L.dark ? 'rgba(160,200,255,.06)' : 'rgba(150,190,230,.12)'; ctx.strokeStyle = C.line; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.roundRect(G.X(jx - jw), G.Y(jy1), jw * 2 * u, (jy1 - jy0) * u, 12); ctx.fill(); ctx.stroke(); ctx.restore();
      rrect(ctx, G.X(jx - jw - .02), G.Y(jy0), (jw + .02) * 2 * u, 12, 3, C.wood, C.line);
      rrect(ctx, G.X(jx - .025), G.Y(jy1) - 6, .05 * u, 12, 3, C.ink, null);
      seg(ctx, [[G.X(jx), G.Y(KNOB.y)], [G.X(jx), G.Y(.26)]], C.metal, 5); seg(ctx, [[G.X(jx), G.Y(KNOB.y)], [G.X(jx), G.Y(.26)]], C.line, 1.2);
      // leaves
      const lh = .11 * u, a = s.th * Math.PI / 180 / 2, px = G.X(jx), py = G.Y(.26);
      [-1, 1].forEach(sd => {
        ctx.save(); ctx.translate(px, py); ctx.rotate(-sd * a); ctx.fillStyle = L.dark ? '#d8c27a' : '#e2c35a'; ctx.strokeStyle = C.line; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(sd * 2, 0); ctx.lineTo(sd * 7, 0); ctx.lineTo(sd * 5, lh); ctx.lineTo(sd * 1, lh); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
        const n = clamp(Math.round(Math.abs(sc.leaves) * 1.5), 0, 4);
        for (let k = 0; k < n; k++) { const t = (k + 1) / (n + 1) * lh, x = px + Math.sin(sd * a) * t + sd * 14, y = py + Math.cos(a) * t; sign(ctx, x, y, sc.leaves > 0, 3.5); }
      });
      // knob
      const kr = .035 * u; G.ball(KNOB.x, KNOB.y, kr, C.metal);
      const nk = clamp(Math.round(Math.abs(sc.knob) * 1.5), 0, 6);
      for (let k = 0; k < nk; k++) { const ang = Math.PI * (.15 + .7 * k / Math.max(1, nk - 1)) + (sc.knob > 0 ? 0 : 0), x = G.X(KNOB.x) + Math.cos(Math.PI - ang) * kr * .6, y = G.Y(KNOB.y) - Math.sin(ang) * kr * .55 + 2; sign(ctx, x, y, sc.knob > 0, 3.5, '#fff'); }
      // ground wire
      if (p.ground) {
        const gx = G.X(jx) + kr + 30, gy = G.Y(.1);
        seg(ctx, [[G.X(jx) + kr * .8, G.Y(KNOB.y)], [gx, G.Y(KNOB.y)], [gx, gy]], C.ink, 2);
        [22, 14, 6].forEach((w, i) => seg(ctx, [[gx - w / 2, gy + i * 5], [gx + w / 2, gy + i * 5]], C.ink, 2));
      }
      // cloth on the table
      const cx = 1.02, cy = .12;
      ctx.save(); ctx.fillStyle = R.cc; ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(G.X(cx), G.Y(cy), .1 * u, .035 * u, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
      const ncl = clamp(Math.round(Math.abs(s.qc)), 0, 8); for (let k = 0; k < ncl; k++) sign(ctx, G.X(cx - .07 + k * .02), G.Y(cy), s.qc > 0, 3.5);
      G.text(R.cloth, cx, cy - .06, { align: 'center', font: F12, color: C.soft });
      // the rod: its tip at (rx, ry), held from the top right
      const ang = .55, rl = .4, tx = s.rx, ty = s.ry, ex = tx + Math.cos(ang) * rl, ey = ty + Math.sin(ang) * rl;
      ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = C.line; ctx.lineWidth = .03 * u + 3; ctx.beginPath(); ctx.moveTo(G.X(tx), G.Y(ty)); ctx.lineTo(G.X(ex), G.Y(ey)); ctx.stroke();
      ctx.strokeStyle = R.col; ctx.lineWidth = .03 * u; ctx.stroke(); ctx.restore();
      const nr = clamp(Math.round(Math.abs(s.qr)), 0, 8);
      for (let k = 0; k < nr; k++) { const f = .04 + k * .035; sign(ctx, G.X(tx + Math.cos(ang) * f), G.Y(ty + Math.sin(ang) * f), s.qr > 0, 3.5, p.rod === 'ebonite' ? '#9cc3ff' : null); }
      if (s.rub > 0) { ctx.save(); ctx.strokeStyle = C.hl; ctx.lineWidth = 3; ctx.setLineDash([3, 5]); ctx.beginPath(); ctx.arc(G.X(cx), G.Y(cy + .05), 28 + 10 * Math.sin(s.t * 20), 0, 7); ctx.stroke(); ctx.restore(); }
      G.text(R.ka, ex, ey, { align: 'center', dy: -16, font: F12, color: C.soft });
      // the angle of the leaves
      G.text('ფურცლების კუთხე ' + fmt(s.th, 0) + '°', jx, jy0 - .04, { align: 'center', font: F13, bg: C.hl });
    },
    readouts(s, p) {
      const R = ROD[p.rod];
      const rows = [['q_' + R.ka, fmt(s.qr, 2), 'ნკლ'], ['q_' + R.cloth, fmt(s.qc, 2), 'ნკლ'], ['q_ელ', fmt(s.qe, 2), 'ნკლ']];
      if (p.ground || Math.abs(s.qg) > 1e-9) rows.push(['q_მიწა', fmt(s.qg, 2), 'ნკლ']);
      rows.push(['Σq', fmt(s.qr + s.qc + s.qe + s.qg, 2), 'ნკლ']);
      return rows;
    },
    formula: () => 'ჩაკეტილ სისტემაში მუხტების ჯამი უცვლელია: q₁ + q₂ + … = const',
    actions: [
      { ka: 'გახეხვა', icon: 'fa-hand-sparkles', run(app) {
        const s = app.s, R = ROD[app.p.rod];
        if (Math.abs(s.qr) >= 8) { app.say('ჩხირი უკვე ძლიერ არის დამუხტული'); return; }
        s.qr += R.sg; s.qc -= R.sg; s.rub = .6; s.rx = .9; s.ry = .2;
        app.say(R.ka + (R.sg > 0 ? ' +, ' : ' −, ') + R.cloth + (R.sg > 0 ? ' −: ელექტრონები ჩხირიდან ქსოვილზე გადავიდა' : ' +: ელექტრონები ქსოვილიდან ჩხირზე გადავიდა'), '', 5000);
      } },
      { ka: 'მიახლოება', icon: 'fa-arrows-to-dot', run(app) { const s = app.s; s.rx = KNOB.x + .13; s.ry = KNOB.y + .02; app.say(null); } },
      { ka: 'შეხება', icon: 'fa-hand-point-right', run(app) { const s = app.s; s.rx = KNOB.x + .036; s.ry = KNOB.y + .005; } },
      { ka: 'მოშორება', icon: 'fa-arrow-right-from-bracket', run(app) { const s = app.s; s.rx = .82; s.ry = .62; } },
    ],
    pointer: {
      hover(w, s) { return distRod(w, s) < .05; },
      down(w, s, p, app) { if (distRod(w, s) >= .05) return false; app.data.off = { x: s.rx - w.x, y: s.ry - w.y }; return true; },
      move(w, s, p, app) {
        let x = clamp(w.x + app.data.off.x, .05, 1.1), y = clamp(w.y + app.data.off.y, .1, .76);
        const d = Math.hypot(x - KNOB.x, y - KNOB.y); if (d < .036) { x = KNOB.x + (x - KNOB.x) / d * .036; y = KNOB.y + (y - KNOB.y) / d * .036; }   // the rod can't go into the knob
        s.rx = x; s.ry = y;
      },
    },
  });
  function distRod(w, s) {
    const ang = .55, ux = Math.cos(ang), uy = Math.sin(ang), dx = w.x - s.rx, dy = w.y - s.ry, t = clamp(dx * ux + dy * uy, 0, .4);
    return Math.hypot(dx - ux * t, dy - uy * t);
  }
})();
