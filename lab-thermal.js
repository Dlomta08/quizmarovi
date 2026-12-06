/* Physics lab: heat and molecular physics (see lab.js for the shape of a simulation). SI units; temperatures in °C
   for the calorimeter and expansion, kelvins for gases. These scenes are drawn in pixels inside G.area. */
(function () {
  'use strict';
  const L = window.Lab, { fmt, fix, clamp } = L, reg = L.register;
  const R = 8.314;
  const F13 = '600 13px "Noto Sans Georgian", sans-serif', F12 = '500 12px "Noto Sans Georgian", sans-serif';
  const MATHF = 'italic 600 15px "Cambria Math", "Times New Roman", serif';

  /* ---------- pixel helpers */
  function txt(ctx, s, x, y, o = {}) {
    ctx.save(); ctx.fillStyle = o.color || L.C.ink; ctx.font = o.font || F12; ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'middle';
    if (o.bg) { const w = ctx.measureText(s).width + 12, l = o.align === 'center' ? x - w / 2 : o.align === 'right' ? x - w + 6 : x - 6; ctx.fillStyle = o.bg; ctx.beginPath(); ctx.roundRect(l, y - 11, w, 22, 6); ctx.fill(); ctx.fillStyle = o.fg || L.C.onHl; }
    ctx.fillText(s, x, y); ctx.restore();
  }
  function rrect(ctx, x, y, w, h, r, fill, stroke, lw = 2) {
    ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, r); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } ctx.restore();
  }
  // a colour for a temperature: blue (cold) → red (hot)
  const tempColor = (T, lo, hi, a = .55) => { const f = clamp((T - lo) / (hi - lo || 1), 0, 1); return `hsla(${215 - 215 * f}, 75%, ${L.dark ? 55 : 58}%, ${a})`; };
  // a thermometer: bulb at the bottom, scale lo..hi, reading T
  function thermometer(ctx, x, y, h, T, lo, hi, label) {
    const C = L.C, f = clamp((T - lo) / (hi - lo), 0, 1);
    rrect(ctx, x - 7, y, 14, h, 7, C.card, C.line, 2);
    ctx.save(); ctx.fillStyle = C.acc; ctx.beginPath(); ctx.arc(x, y + h + 6, 11, 0, 7); ctx.fill(); ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillRect(x - 3.5, y + h - 4 - (h - 10) * f, 7, (h - 10) * f + 8); ctx.restore();
    const step = L.niceStep(hi - lo, 5);
    for (let t = Math.ceil(lo / step) * step; t <= hi + 1e-9; t += step) {
      const ty = y + h - 4 - (h - 10) * (t - lo) / (hi - lo);
      ctx.save(); ctx.strokeStyle = C.soft; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x + 7, ty); ctx.lineTo(x + 12, ty); ctx.stroke(); ctx.restore();
      txt(ctx, fmt(t), x + 15, ty, { color: C.soft, font: '500 11px "Noto Sans Georgian", sans-serif' });
    }
    txt(ctx, fmt(T, 1) + ' °C', x, y - 14, { align: 'center', font: F13, bg: C.hl });
    if (label) txt(ctx, label, x, y + h + 30, { align: 'center', color: C.soft });
  }
  // axes for a p–V (or any x–y) diagram inside rect; returns the mapping
  function axes(ctx, r, xmax, ymax, xl, yl, xmin = 0, ymin = 0) {
    const C = L.C, X = v => r.x + (v - xmin) / (xmax - xmin) * r.w, Y = v => r.y + r.h - (v - ymin) / (ymax - ymin) * r.h;
    rrect(ctx, r.x - 46, r.y - 26, r.w + 64, r.h + 60, 10, C.card, C.line, 2);
    ctx.save(); ctx.strokeStyle = C.grid; ctx.lineWidth = 1; ctx.font = '500 11px "Noto Sans Georgian", sans-serif'; ctx.fillStyle = C.soft;
    const sx = L.niceStep(xmax - xmin, 5), sy = L.niceStep(ymax - ymin, 5);
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    for (let v = Math.ceil(xmin / sx) * sx; v <= xmax + 1e-9; v += sx) { ctx.beginPath(); ctx.moveTo(X(v), r.y); ctx.lineTo(X(v), r.y + r.h); ctx.stroke(); ctx.fillText(fmt(v), X(v), r.y + r.h + 5); }
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    for (let v = Math.ceil(ymin / sy) * sy; v <= ymax + 1e-9; v += sy) { ctx.beginPath(); ctx.moveTo(r.x, Y(v)); ctx.lineTo(r.x + r.w, Y(v)); ctx.stroke(); ctx.fillText(fmt(v), r.x - 6, Y(v)); }
    ctx.strokeStyle = C.ink; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(r.x, r.y - 6); ctx.lineTo(r.x, r.y + r.h); ctx.lineTo(r.x + r.w + 6, r.y + r.h); ctx.stroke();
    ctx.restore();
    txt(ctx, yl, r.x - 4, r.y - 14, { color: C.ink, font: F13 }); txt(ctx, xl, r.x + r.w, r.y + r.h + 22, { align: 'right', color: C.ink, font: F13 });
    return { X, Y };
  }
  // a cylinder with a piston: gas column of height frac (0..1) of hMax, coloured by temperature
  function cylinder(ctx, x, y, w, hMax, frac, color) {
    const C = L.C, gy = y + hMax * (1 - frac);
    ctx.save(); ctx.fillStyle = color; ctx.fillRect(x, gy, w, y + hMax - gy); ctx.restore();
    rrect(ctx, x - 7, gy - 16, w + 14, 16, 3, C.metal, C.line, 2);                       // piston
    ctx.save(); ctx.fillStyle = C.metal; ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.fillRect(x + w / 2 - 6, y - 40, 12, gy - 16 - (y - 40)); ctx.strokeRect(x + w / 2 - 6, y - 40, 12, gy - 16 - (y - 40)); ctx.restore();
    ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 9, y - 30); ctx.lineTo(x - 9, y + hMax + 2); ctx.lineTo(x + w + 9, y + hMax + 2); ctx.lineTo(x + w + 9, y - 30); ctx.stroke(); ctx.restore();
    return gy;
  }
  function flame(ctx, x, y, size, t) {
    const f = 1 + .12 * Math.sin(t * 17) + .08 * Math.sin(t * 29);
    ctx.save(); ctx.fillStyle = '#f08a24'; ctx.beginPath(); ctx.moveTo(x - size * .5, y); ctx.quadraticCurveTo(x - size * .55, y - size * .7 * f, x, y - size * 1.25 * f);
    ctx.quadraticCurveTo(x + size * .55, y - size * .7 * f, x + size * .5, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd34d'; ctx.beginPath(); ctx.moveTo(x - size * .25, y); ctx.quadraticCurveTo(x, y - size * .9 * f, x + size * .25, y); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  const ANY = () => ({ x0: 0, x1: 1, y0: 0, y1: 1 });    // these scenes ignore world coordinates

  /* ===== 18. calorimeter: mixing (heat balance) and the heating curve ===== */
  // a substance: specific heats of solid / liquid / gas, melting point Tm with λ, boiling point Tb with L
  const SUB = {
    water: { ka: 'წყალი', cs: 2100, cl: 4200, cg: 2000, Tm: 0, lam: 3.34e5, Tb: 100, Lv: 2.26e6 },
    iron: { ka: 'რკინა', cs: 460, cl: 460, Tm: 1538, lam: 2.7e5, Tb: Infinity },
    aluminium: { ka: 'ალუმინი', cs: 920, cl: 920, Tm: 660, lam: 3.9e5, Tb: Infinity },
    copper: { ka: 'სპილენძი', cs: 400, cl: 400, Tm: 1085, lam: 2.1e5, Tb: Infinity },
    lead: { ka: 'ტყვია', cs: 130, cl: 140, Tm: 327, lam: 2.5e4, Tb: Infinity },
  };
  // enthalpy H (J), zero = solid at the melting point; pref picks the end of a plateau: 'lo' | 'hi'
  function Hof(sub, m, T, pref) {
    const S = SUB[sub];
    if (T < S.Tm || (T === S.Tm && pref === 'lo')) return m * S.cs * (T - S.Tm);
    const Hm = m * S.lam;
    if (T < S.Tb || (T === S.Tb && pref === 'lo')) return Hm + m * S.cl * (T - S.Tm);
    const Hb = Hm + m * S.cl * (S.Tb - S.Tm) + m * S.Lv;
    return Hb + m * S.cg * (T - S.Tb);
  }
  // temperature and phase from enthalpy: { T, phase: 's'|'m'|'l'|'b'|'g', f: fraction done on a plateau }
  function stateOf(sub, m, H) {
    const S = SUB[sub], Hm = m * S.lam;
    if (H < 0) return { T: S.Tm + H / (m * S.cs), phase: 's' };
    if (H <= Hm) return { T: S.Tm, phase: 'm', f: H / Hm };
    const Hb0 = Hm + m * S.cl * (S.Tb - S.Tm);
    if (!(H > Hb0)) return { T: S.Tm + (H - Hm) / (m * S.cl), phase: 'l' };
    const Hb1 = Hb0 + m * S.Lv;
    if (H <= Hb1) return { T: S.Tb, phase: 'b', f: (H - Hb0) / (m * S.Lv) };
    return { T: S.Tb + (H - Hb1) / (m * S.cg), phase: 'g' };
  }
  const phaseKa = (sub, st) => {
    const w = sub === 'water';
    return st.phase === 's' ? (w ? 'ყინული' : 'მყარი') : st.phase === 'm' ? (w ? 'ყინული დნება: ' : 'დნება: ') + fmt(st.f * 100, 0) + '%'
      : st.phase === 'l' ? (w ? 'წყალი' : 'თხევადი') : st.phase === 'b' ? 'დუღს: ' + fmt(st.f * 100, 0) + '% ორთქლად' : 'ორთქლი';
  };
  // the common final temperature: Hlo(T) ≤ total ≤ Hhi(T), by bisection
  function finalT(bodies) {
    const tot = bodies.reduce((a, b) => a + b.H, 0);
    let lo = -273, hi = 2000;
    for (let i = 0; i < 80; i++) {
      const T = (lo + hi) / 2, Hl = bodies.reduce((a, b) => a + Hof(b.sub, b.m, T, 'lo'), 0), Hh = bodies.reduce((a, b) => a + Hof(b.sub, b.m, T, 'hi'), 0);
      if (Hh < tot) lo = T; else if (Hl > tot) hi = T; else return T;
    }
    return (lo + hi) / 2;
  }
  const BODY2 = [['ice', 'ყინული'], ['water', 'ცხელი წყალი'], ['steam', 'ორთქლი (100 °C)'], ['iron', 'რკინა'], ['aluminium', 'ალუმინი'], ['copper', 'სპილენძი'], ['lead', 'ტყვია']];
  function body2(p) {
    const k = p.b2, sub = ['ice', 'water', 'steam'].includes(k) ? 'water' : k;
    const T = k === 'ice' ? Math.min(0, p.T2) : k === 'water' ? clamp(p.T2, 0, 100) : k === 'steam' ? 100 : p.T2;
    return { sub, m: p.m2, T, H: Hof(sub, p.m2, T, k === 'ice' ? 'lo' : k === 'steam' ? 'hi' : 'lo') };
  }
  const HEAT = [['electric', 'ელექტროგამათბობელი'], ['spirit', 'სპირტქურა (სპირტი, q = 27 მჯ/კგ)']];
  reg('calorimeter', {
    topics: ['heat-balance', 'heat-capacity', 'melting', 'vaporization', 'phase-balance', 'combustion', 'heat-transfer'],
    lead: 'კალორიმეტრში წყალს ვურევთ სხვა სხეულს. სითბო გადადის ცხელიდან ცივზე, სანამ ტემპერატურები არ გათანაბრდება: Q_მიღებული = Q_გაცემული. „გათბობის მრუდი“ რეჟიმში ყინულს ვათბობთ ორთქლად: დნობისა და დუღილისას ტემპერატურა არ იცვლება.',
    try: 'ჩაყარე 100 გ ყინული 0 °C-ზე 200 გ წყალში 40 °C-ზე: მთლიანად დადნება? შეამოწმე: λm = 33,4 კჯ, წყალი გასცემს cmΔt = 33,6 კჯ.',
    params: [
      { id: 'mode', ka: 'ცდა', type: 'select', options: [['mix', 'შერევა (სითბური ბალანსი)'], ['heat', 'გათბობის მრუდი: ყინული → ორთქლი']], value: 'mix' },
      { id: 'm1', ka: 'წყლის მასა კალორიმეტრში', min: .05, max: 1, step: .01, value: .2, unit: 'კგ', show: p => p.mode === 'mix' },
      { id: 'T1', ka: 'წყლის ტემპერატურა', min: 0, max: 100, step: 1, value: 40, unit: '°C', show: p => p.mode === 'mix' },
      { id: 'b2', ka: 'რას ვამატებთ', type: 'select', options: BODY2, value: 'ice', show: p => p.mode === 'mix' },
      { id: 'm2', ka: 'მისი მასა', min: .01, max: 1, step: .01, value: .1, unit: 'კგ', show: p => p.mode === 'mix' },
      { id: 'T2', ka: 'მისი ტემპერატურა', min: -50, max: 400, step: 1, value: 0, unit: '°C', show: p => p.mode === 'mix' && p.b2 !== 'steam' },
      { id: 'm', ka: 'ყინულის მასა', min: .05, max: 2, step: .05, value: .5, unit: 'კგ', show: p => p.mode === 'heat' },
      { id: 'T0', ka: 'ყინულის საწყისი ტემპერატურა', min: -40, max: 0, step: 1, value: -20, unit: '°C', show: p => p.mode === 'heat' },
      { id: 'src', ka: 'გამათბობელი', type: 'select', options: HEAT, value: 'electric', show: p => p.mode === 'heat' },
      { id: 'P', ka: 'სიმძლავრე', min: 100, max: 3000, step: 50, value: 1000, unit: 'ვტ', show: p => p.mode === 'heat' && p.src === 'electric' },
      { id: 'eta', ka: 'მქკ (რა ნაწილი მიდის წყალზე)', min: 10, max: 100, step: 5, value: 40, unit: '%', show: p => p.mode === 'heat' && p.src === 'spirit' },
    ],
    dt: p => p.mode === 'heat' ? .05 : .01,
    timeScale: p => p.mode === 'heat' ? 60 : 1,
    create(p) {
      if (p.mode === 'heat') return { t: 0, H: Hof('water', p.m, p.T0, 'lo'), Q: 0, done: false };
      const b1 = { sub: 'water', m: p.m1, T: p.T1, H: Hof('water', p.m1, p.T1, 'hi') }, b2 = body2(p);
      return { t: 0, b: [b1, b2], H0: [b1.H, b2.H], Q: 0, Tf: finalT([b1, b2]), done: false };
    },
    step(s, dt, p) {
      s.t += dt;
      if (p.mode === 'heat') {
        const P = p.src === 'electric' ? p.P : 2.7e7 * (1e-3 / 60) * p.eta / 100;   // a spirit lamp burns 1 g a minute
        s.H += P * dt; s.Q += P * dt;
        const st = stateOf('water', p.m, s.H); if (st.phase === 'g' && st.T >= 120) s.done = true;
        return;
      }
      const [a, b] = s.b, sa = stateOf(a.sub, a.m, a.H), sb = stateOf(b.sub, b.m, b.H);
      const k = .35 * Math.min(a.m * SUB[a.sub].cl, b.m * SUB[b.sub].cl);      // W/K: equalises in a few seconds
      const q = k * (sb.T - sa.T) * dt;
      a.H += q; b.H -= q; s.Q += q;
      if (Math.abs(sb.T - sa.T) < .01 || s.t > 120) s.done = true;
    },
    tEnd: p => p.mode === 'heat' ? (Hof('water', p.m, 120, 'hi') - Hof('water', p.m, p.T0, 'lo')) / (p.src === 'electric' ? p.P : 4500 * p.eta / 100) : 15,
    view: ANY,
    draw(G, s, p) {
      const C = L.C, ctx = G.ctx, A = G.area;
      // vessel on the left, room for two thermometers (≈ 190 px) on its right
      const bw = Math.max(110, Math.min(260, A.w * .45, A.w - 200)), bh = Math.min(300, A.h * .68), bx = A.x + Math.max(0, Math.min(A.w * .32 - bw / 2, A.w - 195 - bw)), by = A.y + (A.h - bh) / 2;
      // the vessel
      const level = (V, cap) => by + bh - bh * clamp(V / cap, 0, 1);
      if (p.mode === 'heat') {
        const st = stateOf('water', p.m, s.H), cap = Math.max(1.2, p.m * 1.4);
        const iceF = st.phase === 's' ? 1 : st.phase === 'm' ? 1 - st.f : 0, liqF = st.phase === 'l' ? 1 : st.phase === 'm' ? st.f : st.phase === 'b' ? 1 - st.f : 0;
        if (liqF > 0) { const ly = level(p.m * liqF * 1.25, cap); ctx.save(); ctx.fillStyle = C.water; ctx.fillRect(bx, ly, bw, by + bh - ly); ctx.restore(); }
        if (iceF > 0) { const n = Math.max(1, Math.round(6 * Math.sqrt(p.m))), sz = Math.min(50, bw / 4) * Math.cbrt(iceF);
          for (let i = 0; i < n; i++) rrect(ctx, bx + 14 + (i % 4) * (bw - 28) / 4, by + bh - 8 - sz - Math.floor(i / 4) * (sz + 4), sz, sz, 6, L.dark ? 'rgba(200,230,255,.5)' : 'rgba(210,235,255,.95)', C.waterLine, 1.5); }
        if (st.phase === 'b' || st.phase === 'g') for (let i = 0; i < 14; i++) { const ph = (s.t * .7 + i * .37) % 1; ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.strokeStyle = C.waterLine; ctx.beginPath(); ctx.arc(bx + 20 + (i * 37) % (bw - 40), by + bh - 10 - ph * bh * .5, 4, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
        if (st.phase === 'b' || st.phase === 'g') for (let i = 0; i < 4; i++) { const ph = (s.t * .3 + i * .25) % 1; ctx.save(); ctx.globalAlpha = .5 * (1 - ph); ctx.fillStyle = C.soft; ctx.beginPath(); ctx.arc(bx + bw * (.3 + i * .15), by - 20 - ph * 60, 12 + ph * 16, 0, 7); ctx.fill(); ctx.restore(); }
        // the heater
        if (p.src === 'electric') { rrect(ctx, bx - 20, by + bh + 4, bw + 40, 24, 6, C.metal, C.line); ctx.save(); ctx.strokeStyle = C.acc; ctx.lineWidth = 3; ctx.beginPath(); for (let x = bx; x < bx + bw; x += 16) { ctx.moveTo(x, by + bh + 16); ctx.lineTo(x + 8, by + bh + 10); ctx.lineTo(x + 16, by + bh + 16); } ctx.stroke(); ctx.restore(); }
        else { flame(ctx, bx + bw / 2, by + bh + 44, 30, s.t); rrect(ctx, bx + bw / 2 - 26, by + bh + 44, 52, 34, 8, L.dark ? 'rgba(200,220,255,.2)' : 'rgba(220,235,255,.9)', C.line); }
        ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by); ctx.stroke(); ctx.restore();
        thermometer(ctx, bx + bw + 70, by + 10, bh - 40, st.T, -40, 140);
        txt(ctx, phaseKa('water', st), bx + bw / 2, by - 24, { align: 'center', font: F13, bg: C.hl });
        return;
      }
      const [a, b] = s.b, sa = stateOf(a.sub, a.m, a.H), sb = stateOf(b.sub, b.m, b.H), cap = Math.max(1, (p.m1 + p.m2) * 1.4);
      // liquid water: the vessel's water plus melted ice / condensed steam
      let liq = sa.phase === 'l' ? p.m1 : sa.phase === 'm' ? p.m1 * sa.f : sa.phase === 'b' ? p.m1 * (1 - sa.f) : 0;
      if (b.sub === 'water') liq += sb.phase === 'l' ? p.m2 : sb.phase === 'm' ? p.m2 * sb.f : sb.phase === 'b' ? p.m2 * (1 - sb.f) : 0;
      const ly = level(liq * 1.25, cap);
      ctx.save(); ctx.fillStyle = tempColor(sa.T, 0, 100, .35); ctx.fillRect(bx, ly, bw, by + bh - ly); ctx.restore();
      ctx.save(); ctx.strokeStyle = C.waterLine; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx, ly); ctx.lineTo(bx + bw, ly); ctx.stroke(); ctx.restore();
      // the added body
      if (b.sub !== 'water') {
        const rho = { iron: 7800, aluminium: 2700, copper: 8900, lead: 11300 }[b.sub], sz = clamp(Math.cbrt(p.m2 / rho) * 900, 22, bw * .5);
        rrect(ctx, bx + bw / 2 - sz / 2, by + bh - sz - 4, sz, sz, 4, tempColor(sb.T, 0, 300, .9), C.line);
        txt(ctx, SUB[b.sub].ka, bx + bw / 2, by + bh - sz / 2 - 4, { align: 'center', font: F12, color: '#25272e' });
      } else if (sb.phase === 's' || sb.phase === 'm') {
        const left = sb.phase === 's' ? 1 : 1 - sb.f, sz = clamp(Math.cbrt(p.m2 * left / 900) * 900, 4, bw * .5);
        rrect(ctx, bx + bw / 2 - sz / 2, Math.min(ly - sz * .1, by + bh - sz - 4), sz, sz, 6, L.dark ? 'rgba(200,230,255,.55)' : 'rgba(215,238,255,.95)', C.waterLine, 2);
      } else if (sb.phase === 'g' || sb.phase === 'b') {
        const left = sb.phase === 'g' ? 1 : 1 - sb.f;
        ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx + bw * .7, by - 50); ctx.lineTo(bx + bw * .7, by + bh - 20); ctx.stroke(); ctx.restore();
        for (let i = 0; i < 10 * left; i++) { const ph = (s.t * 1.3 + i * .23) % 1; ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.strokeStyle = C.soft; ctx.beginPath(); ctx.arc(bx + bw * .7 + 6 + Math.sin(i) * 10, by + bh - 20 - ph * (by + bh - 20 - ly), 5, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
      }
      ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by); ctx.stroke(); ctx.restore();
      const lo = Math.min(-20, Math.floor(Math.min(p.T1, body2(p).T) / 20) * 20), hi = Math.max(100, Math.ceil(Math.max(p.T1, body2(p).T) / 20) * 20);
      thermometer(ctx, bx + bw + 55, by + 10, bh - 50, sa.T, lo, hi, 'წყალი');
      thermometer(ctx, bx + bw + 140, by + 10, bh - 50, sb.T, lo, hi, BODY2.find(o => o[0] === p.b2)[1]);
      txt(ctx, 'წყალი: ' + phaseKa('water', sa) + (b.sub === 'water' ? '' : ''), bx, by - 44, { font: F13 });
      txt(ctx, BODY2.find(o => o[0] === p.b2)[1] + ': ' + phaseKa(b.sub, sb), bx, by - 22, { font: F13 });
      if (s.done) txt(ctx, 'წონასწორობა: θ = ' + fmt(sa.T, 1) + ' °C', bx + bw / 2, by + bh + 26, { align: 'center', font: F13, bg: C.hl });
    },
    readouts(s, p) {
      if (p.mode === 'heat') { const st = stateOf('water', p.m, s.H); return [['t', fmt(st.T, 1), '°C'], ['Q', fmt(s.Q / 1000, 1), 'კჯ'], ['τ', fmt(s.t / 60, 1), 'წთ']].concat(p.src === 'spirit' ? [['m_სპ', fmt(s.t / 60, 1), 'გ']] : []); }
      const [a, b] = s.b; return [['t_1', fmt(stateOf(a.sub, a.m, a.H).T, 1), '°C'], ['t_2', fmt(stateOf(b.sub, b.m, b.H).T, 1), '°C'], ['Q', fmt(Math.abs(s.Q) / 1000, 2), 'კჯ'], ['θ', fmt(s.Tf, 1), '°C']];
    },
    formula(p, s) {
      if (p.mode === 'heat') return `Q = c_ყ·m·Δt + λm + c_წ·m·100° + Lm:   λ = 334 კჯ/კგ,  L = 2,26 მჯ/კგ`;
      return `c₁m₁(θ − t₁) + c₂m₂(θ − t₂) + (λm, Lm თუ დნება ან ორთქლდება) = 0  →  θ = ${fmt(s.Tf, 1)} °C`;
    },
    series: p => p.mode === 'heat'
      ? [{ ka: 't(τ)', unit: '°C', get: (s, p) => stateOf('water', p.m, s.H).T, tScale: 60, tUnit: 'წთ' }, { ka: 'Q(τ)', unit: 'კჯ', get: s => s.Q / 1000, tScale: 60, tUnit: 'წთ' }]
      : [{ ka: 't(τ)', unit: '°C', lines: [{ ka: 'წყალი', get: s => stateOf(s.b[0].sub, s.b[0].m, s.b[0].H).T, color: 'vel' }, { ka: 'სხეული', get: s => stateOf(s.b[1].sub, s.b[1].m, s.b[1].H).T, color: 'acc' }] },
        { ka: 'Q(τ)', unit: 'კჯ', get: s => Math.abs(s.Q) / 1000 }],
  });

  /* ===== 19. gas under a piston: pV = νRT, isoprocesses, the first law ===== */
  const GASES = [['4', 'ჰელიუმი He (M = 4 გ/მოლ)'], ['40', 'არგონი Ar (40)'], ['2', 'წყალბადი H₂ (2)'], ['28', 'აზოტი N₂ (28)'], ['32', 'ჟანგბადი O₂ (32)']];
  const iOf = M => (+M === 4 || +M === 40) ? 3 : 5;          // degrees of freedom
  const PROC = [['T', 'იზოთერმული (T = const)'], ['p', 'იზობარული (p = const)'], ['V', 'იზოქორული (V = const)'], ['Q', 'ადიაბატური (Q = 0)']];
  const V0 = 10, T0 = 300, VMAX = 30;   // litres, kelvins
  reg('gas', {
    topics: ['gas-laws', 'mkt-equation', 'first-law', 'mkt-basics', 'adiabatic', 'thermo-work'],
    lead: 'ცილინდრში აირია. მოლეკულები უფრო სწრაფად მოძრაობენ, რაც მაღალია ტემპერატურა; წნევა მათი დარტყმებია დგუშზე. აირჩიე პროცესი და შეცვალე მოცულობა ან ტემპერატურა: გრაფიკზე ჩანს p(V), ქვემოთ მუშაობა, სითბო და შინაგანი ენერგიის ცვლილება.',
    try: 'იზოთერმულად შეკუმშე ორჯერ: წნევა ორჯერ გაიზრდება. ადიაბატურად იგივე გააკეთე: წნევა უფრო მეტად იზრდება, რადგან აირი თბება.',
    params: [
      { id: 'proc', ka: 'პროცესი', type: 'select', options: PROC, value: 'T' },
      { id: 'V', ka: 'მოცულობა V', min: 2, max: VMAX, step: .5, value: V0, unit: 'ლ', live: true, show: p => p.proc === 'T' || p.proc === 'Q' },
      { id: 'T', ka: 'ტემპერატურა T', min: 100, max: 900, step: 5, value: T0, unit: 'K', live: true, show: p => p.proc === 'p' || p.proc === 'V' },
      { id: 'M', ka: 'აირი', type: 'select', options: GASES, value: '28' },
      { id: 'nu', ka: 'ნივთიერების რაოდენობა ν', min: .1, max: 1, step: .05, value: .4, unit: 'მოლი' },
    ],
    autoplay: true, dt: 1 / 240,
    create(p) {
      const mols = []; for (let i = 0; i < 70; i++) { const a = Math.random() * 6.283, v = Math.sqrt(-2 * Math.log(Math.random() + 1e-9)); mols.push([Math.random(), Math.random() * .3, Math.cos(a) * v, Math.sin(a) * v]); }
      const p0 = p.nu * R * T0 / (V0 / 1000);
      return { t: 0, V: V0, T: T0, P: p0, A: 0, mols, trail: [[V0, p0 / 1000]], done: false };
    },
    onReset(app) { app.setParam('V', V0); app.setParam('T', T0); },
    step(s, dt, p) {
      const g = 1 + 2 / iOf(p.M), k = Math.min(1, dt / .5), Vold = s.V;
      if (p.proc === 'T') s.V += (p.V - s.V) * k;
      else if (p.proc === 'Q') { s.V += (p.V - s.V) * k; s.T *= Math.pow(Vold / s.V, g - 1); }
      else if (p.proc === 'p') { s.T += (p.T - s.T) * k; s.V = p.nu * R * s.T / s.P * 1000; }
      else s.T += (p.T - s.T) * k;
      const Pn = p.nu * R * s.T / (s.V / 1000);
      s.A += (s.P + Pn) / 2 * (s.V - Vold) / 1000; s.P = Pn; s.t += dt;
      const lt = s.trail[s.trail.length - 1]; if (Math.hypot(s.V - lt[0], s.P / 1000 - lt[1]) > .05) s.trail.push([s.V, s.P / 1000]);
      // molecules in a 1-wide box, height ∝ V; speed ∝ √(T/M)
      const h = .1 + .9 * s.V / VMAX, sp = .35 * Math.sqrt(s.T / 300 * 28 / +p.M);
      s.mols.forEach(m => {
        m[0] += m[2] * sp * dt; m[1] += m[3] * sp * dt;
        if (m[0] < 0) { m[0] = -m[0]; m[2] = Math.abs(m[2]); } if (m[0] > 1) { m[0] = 2 - m[0]; m[2] = -Math.abs(m[2]); }
        if (m[1] < 0) { m[1] = -m[1]; m[3] = Math.abs(m[3]); } if (m[1] > h) { m[1] = h - (m[1] - h) * 0 - 1e-3; m[3] = -Math.abs(m[3]); }
      });
    },
    view: ANY,
    draw(G, s, p) {
      const C = L.C, ctx = G.ctx, A = G.area;
      const cw = Math.min(200, A.w * .32), ch = Math.min(320, A.h * .7), cx = A.x + 20, cy = A.y + (A.h - ch) / 2 + 10;
      const frac = .1 + .9 * s.V / VMAX, gy = cylinder(ctx, cx, cy, cw, ch, frac, tempColor(s.T, 150, 800, .3));
      const r = Math.max(2.5, Math.min(4.5, cw / 50));
      s.mols.forEach(m => { ctx.save(); ctx.fillStyle = C.vel; ctx.beginPath(); ctx.arc(cx + 4 + m[0] * (cw - 8), cy + ch - 4 - m[1] / frac * (cy + ch - gy - 8) * (frac / frac), r, 0, 7); ctx.fill(); ctx.restore(); });
      if (p.proc === 'p' || p.proc === 'V') { if (p.T > s.T + 1) flame(ctx, cx + cw / 2, cy + ch + 46, 26, s.t); }
      if (cy - 56 >= A.y - 10) txt(ctx, (p.proc === 'V' ? 'დგუში დამაგრებულია' : p.proc === 'p' ? 'დგუშზე მუდმივი ტვირთია' : p.proc === 'T' ? 'ცილინდრი წყლის აბაზანაშია' : 'ცილინდრი თბოიზოლირებულია'), cx + cw / 2, cy - 56, { align: 'center', color: C.soft });
      // p–V diagram with the isotherms 200, 300 … K and the path walked
      const r0 = { x: cx + cw + 110, y: cy, w: Math.max(120, A.x + A.w - (cx + cw + 110) - 20), h: ch - 30 };
      const pmax = Math.max(200, p.nu * R * 600 / .004 / 1000);   // kPa: room for a hot gas squeezed to a few litres
      const ax = axes(ctx, r0, VMAX, pmax, 'V, ლ', 'p, კპა');
      ctx.save(); ctx.beginPath(); ctx.rect(r0.x, r0.y - 4, r0.w + 4, r0.h + 4); ctx.clip();
      [200, 300, 450, 600, 800].forEach(T => { ctx.strokeStyle = C.grid; ctx.lineWidth = 1.5; ctx.beginPath(); for (let V = 1; V <= VMAX; V += .25) { const P = p.nu * R * T / V; V === 1 ? ctx.moveTo(ax.X(V), ax.Y(P)) : ctx.lineTo(ax.X(V), ax.Y(P)); } ctx.stroke(); });
      ctx.strokeStyle = C.ghost; ctx.setLineDash([5, 5]); ctx.beginPath(); for (let V = 1; V <= VMAX; V += .25) { const P = p.nu * R * s.T / V; V === 1 ? ctx.moveTo(ax.X(V), ax.Y(P)) : ctx.lineTo(ax.X(V), ax.Y(P)); } ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = C.main; ctx.lineWidth = 3; ctx.beginPath(); s.trail.forEach((q, i) => i ? ctx.lineTo(ax.X(q[0]), ax.Y(q[1])) : ctx.moveTo(ax.X(q[0]), ax.Y(q[1]))); ctx.stroke();
      ctx.restore();
      ctx.save(); ctx.fillStyle = C.acc; ctx.beginPath(); ctx.arc(ax.X(s.V), ax.Y(s.P / 1000), 6, 0, 7); ctx.fill(); ctx.restore();
      txt(ctx, 'T = ' + fmt(s.T, 0) + ' K', ax.X(s.V) + 10, ax.Y(s.P / 1000) - 14, { font: F13, bg: C.hl });
    },
    readouts(s, p) {
      const i = iOf(p.M), dU = i / 2 * p.nu * R * (s.T - T0);
      return [['p', fmt(s.P / 1000, 1), 'კპა'], ['V', fmt(s.V, 1), 'ლ'], ['T', fmt(s.T, 0), 'K'], ['v_კვ', fmt(Math.sqrt(3 * R * s.T / (+p.M / 1000)), 0), 'მ/წმ'],
        ['A', fmt(s.A, 0), 'ჯ'], ['ΔU', fmt(dU, 0), 'ჯ'], ['Q', fmt(dU + s.A, 0), 'ჯ'], ['n', fmt(p.nu * 6.022e23 / (s.V / 1000) / 1e25, 2), '·10²⁵ მ⁻³']];
    },
    formula: p => ({ T: 'pV = νRT,   T = const:  p₁V₁ = p₂V₂,   ΔU = 0,  Q = A', p: 'pV = νRT,   p = const:  V/T = const,   A = pΔV', V: 'pV = νRT,   V = const:  p/T = const,   A = 0,  Q = ΔU', Q: 'pV^γ = const (γ = ' + fmt(1 + 2 / iOf(p.M), 2) + '),   Q = 0,  A = −ΔU' })[p.proc],
    series: [
      { ka: 'p(V)', unit: 'კპა', x: { ka: 'V', unit: 'ლ', get: s => s.V, range: () => [0, VMAX] }, get: s => s.P / 1000 },
      { ka: 'A, Q, ΔU', unit: 'ჯ', window: 20, lines: [{ ka: 'A', get: s => s.A, color: 'vel' }, { ka: 'Q', get: (s, p) => iOf(p.M) / 2 * p.nu * R * (s.T - T0) + s.A, color: 'acc' }, { ka: 'ΔU', get: (s, p) => iOf(p.M) / 2 * p.nu * R * (s.T - T0), color: 'ok' }] },
      { ka: 'T(t)', unit: 'K', get: s => s.T, window: 20 },
    ],
  });

  /* ===== 20. heat engine cycles ===== */
  const CYC = [['rect', 'ორი იზობარა + ორი იზოქორა'], ['carnot', 'კარნოს ციკლი'], ['otto', 'ოტოს ციკლი (ბენზინის ძრავა)']];
  const LEGKA = { V: 'იზოქორული', p: 'იზობარული', T: 'იზოთერმული', Q: 'ადიაბატური' };
  function cycle(p) {
    const nu = 1, i = +p.gas, Cv = i / 2 * R, g = 1 + 2 / i, V1 = 10, r = p.r, Tc = p.Tc, Th = Math.max(p.Th, Tc + 10);
    const P = (V, T) => nu * R * T / (V / 1000) / 1000;      // kPa
    let st, legs;
    if (p.cyc === 'carnot') {
      const k = Math.pow(Th / Tc, 1 / (g - 1));
      st = [[V1, Th], [V1 * r, Th], [V1 * r * k, Tc], [V1 * k, Tc]];
      legs = ['T', 'Q', 'T', 'Q'];
    } else if (p.cyc === 'otto') {
      const Tb = Tc * Math.pow(r, g - 1), Tcc = Math.max(Th, Tb + 10);
      st = [[V1 * r, Tc], [V1, Tb], [V1, Tcc], [V1 * r, Tcc / Math.pow(r, g - 1)]];
      legs = ['Q', 'V', 'Q', 'V'];
    } else {
      // A (V1, p1) → B (V1, p2) → C (V2, p2) → D (V2, p1): coldest at A (Tc), hottest at C (Th)
      const p1 = P(V1, Tc), p2 = Math.max(P(V1 * r, Th), p1 * 1.05);
      st = [[V1, Tc], [V1, p2 / p1 * Tc], [V1 * r, p2 / p1 * Tc * r], [V1 * r, Tc * r]];
      legs = ['V', 'p', 'V', 'p'];
    }
    const pts = st.map(([V, T]) => ({ V, T, p: P(V, T) }));
    const out = legs.map((type, j) => {
      const a = pts[j], b = pts[(j + 1) % 4], dU = nu * Cv * (b.T - a.T);
      let A = 0;
      if (type === 'p') A = a.p * (b.V - a.V);
      else if (type === 'T') A = nu * R * a.T * Math.log(b.V / a.V);
      else if (type === 'Q') A = -dU;
      return { type, a, b, A, dU, Q: dU + A };
    });
    // a point along a leg, u = 0..1
    const at = (leg, u) => {
      const { a, b, type } = leg;
      if (type === 'V') { const T = a.T + (b.T - a.T) * u; return { V: a.V, T, p: P(a.V, T) }; }
      if (type === 'p') { const V = a.V + (b.V - a.V) * u; return { V, T: a.T * V / a.V, p: a.p }; }
      const V = a.V * Math.pow(b.V / a.V, u), T = type === 'T' ? a.T : a.T * Math.pow(a.V / V, g - 1);
      return { V, T, p: P(V, T) };
    };
    const Qin = out.reduce((s, l) => s + Math.max(0, l.Q), 0), Anet = out.reduce((s, l) => s + l.A, 0);
    const Tmax = Math.max(...pts.map(q => q.T)), Tmin = Math.min(...pts.map(q => q.T));
    return { pts, legs: out, at, Qin, Anet, eta: Anet / Qin, etaC: 1 - Tmin / Tmax, Tmax, Tmin, Vmax: Math.max(...pts.map(q => q.V)), pmax: Math.max(...pts.map(q => q.p)) };
  }
  reg('heat-engine', {
    topics: ['heat-engines', 'thermo-work', 'first-law', 'adiabatic', 'gas-heat-capacity'],
    lead: '1 მოლი აირი გადის ჩაკეტილ ციკლს. ციკლის მუშაობა p–V დიაგრამაზე შემოსაზღვრული ფართობია. სითბოს ღებულობს წითელ უბნებზე, გასცემს ლურჯზე. მქკ η = A / Q_მიღებ. და ვერ აღემატება კარნოს მქკ-ს 1 − T_ცივი / T_ცხელი.',
    try: 'შეადარე ციკლები ერთნაირი T_ცხელითა და T_ცივით: რომლის მქკ-ა ყველაზე დიდი?',
    params: [
      { id: 'cyc', ka: 'ციკლი', type: 'select', options: CYC, value: 'rect' },
      { id: 'Th', ka: 'გამახურებლის (უმაღლესი) ტემპერატურა', min: 400, max: 1500, step: 10, value: 900, unit: 'K' },
      { id: 'Tc', ka: 'მაცივრის (უმდაბლესი) ტემპერატურა', min: 200, max: 400, step: 5, value: 300, unit: 'K' },
      { id: 'r', ka: 'მოცულობების ფარდობა', min: 1.5, max: 6, step: .1, value: 2, unit: '' },
      { id: 'gas', ka: 'აირი', type: 'select', options: [['3', 'ერთატომიანი (i = 3)'], ['5', 'ორატომიანი (i = 5)']], value: '3' },
    ],
    autoplay: true, dt: 1 / 120,
    create: () => ({ t: 0, u: 0, leg: 0, laps: 0, done: false }),
    step(s, dt) { s.t += dt; s.u += dt / 1.6; if (s.u >= 1) { s.u -= 1; s.leg = (s.leg + 1) % 4; if (!s.leg) s.laps++; } },
    view: ANY,
    draw(G, s, p) {
      const C = L.C, ctx = G.ctx, A = G.area, cy0 = cycle(p), leg = cy0.legs[s.leg], now = cy0.at(leg, s.u);
      const cw = Math.min(150, A.w * .22), ch = Math.min(280, A.h * .68), cx = A.x + 10, cyy = A.y + (A.h - ch) / 2;
      cylinder(ctx, cx, cyy, cw, ch, .08 + .9 * now.V / (cy0.Vmax * 1.05), tempColor(now.T, cy0.Tmin, cy0.Tmax, .45));
      if (leg.Q > 1e-6) flame(ctx, cx + cw / 2, cyy + ch + 46, 28, s.t);
      else if (leg.Q < -1e-6) { rrect(ctx, cx + 10, cyy + ch + 10, cw - 20, 22, 6, L.dark ? 'rgba(120,170,255,.35)' : 'rgba(140,190,255,.6)', C.line); txt(ctx, 'მაცივარი', cx + cw / 2, cyy + ch + 21, { align: 'center', font: F12, color: '#25272e' }); }
      if (cyy - 56 >= A.y - 10) txt(ctx, LEGKA[leg.type] + (leg.Q > 1e-6 ? ' · იღებს სითბოს' : leg.Q < -1e-6 ? ' · გასცემს სითბოს' : ' · სითბოცვლა არ არის'), cx, cyy - 56, { font: F13 });
      const r0 = { x: cx + cw + 100, y: cyy - 10, w: Math.max(140, A.x + A.w - (cx + cw + 100) - 20), h: ch - 10 };
      const ax = axes(ctx, r0, cy0.Vmax * 1.15, cy0.pmax * 1.15, 'V, ლ', 'p, კპა');
      // area = work, then each leg coloured by the heat it takes
      const poly = []; cy0.legs.forEach(l => { for (let k = 0; k <= 30; k++) poly.push(cy0.at(l, k / 30)); });
      ctx.save(); ctx.fillStyle = L.dark ? 'rgba(255,197,96,.18)' : 'rgba(255,228,94,.45)'; ctx.beginPath(); poly.forEach((q, i) => i ? ctx.lineTo(ax.X(q.V), ax.Y(q.p)) : ctx.moveTo(ax.X(q.V), ax.Y(q.p))); ctx.closePath(); ctx.fill(); ctx.restore();
      cy0.legs.forEach((l, j) => {
        ctx.save(); ctx.strokeStyle = l.Q > 1e-6 ? C.acc : l.Q < -1e-6 ? C.vel : C.ink; ctx.lineWidth = j === s.leg ? 4.5 : 3; ctx.beginPath();
        for (let k = 0; k <= 40; k++) { const q = cy0.at(l, k / 40); k ? ctx.lineTo(ax.X(q.V), ax.Y(q.p)) : ctx.moveTo(ax.X(q.V), ax.Y(q.p)); } ctx.stroke(); ctx.restore();
        const q = cy0.pts[j]; ctx.save(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(ax.X(q.V), ax.Y(q.p), 4, 0, 7); ctx.fill(); ctx.restore();
        txt(ctx, '1234'[j], ax.X(q.V) + (q.V < cy0.Vmax * .6 ? -14 : 8), ax.Y(q.p) - 12, { font: F13 });
      });
      ctx.save(); ctx.fillStyle = C.main; ctx.beginPath(); ctx.arc(ax.X(now.V), ax.Y(now.p), 7, 0, 7); ctx.fill(); ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      const mid = poly.reduce((a, q) => [a[0] + q.V / poly.length, a[1] + q.p / poly.length], [0, 0]);
      txt(ctx, 'A = ' + fmt(cy0.Anet / 1000, 2) + ' კჯ', ax.X(mid[0]), ax.Y(mid[1]), { align: 'center', font: F13 });
    },
    readouts(s, p) {
      const c = cycle(p), l = c.legs[s.leg], now = c.at(l, s.u);
      return [['T', fmt(now.T, 0), 'K'], ['p', fmt(now.p, 0), 'კპა'], ['Q_' + (s.leg + 1) + (((s.leg + 1) % 4) + 1), fmt(l.Q / 1000, 2), 'კჯ'], ['A_' + (s.leg + 1) + (((s.leg + 1) % 4) + 1), fmt(l.A / 1000, 2), 'კჯ'],
        ['A', fmt(c.Anet / 1000, 2), 'კჯ'], ['Q_მიღ', fmt(c.Qin / 1000, 2), 'კჯ'], ['η', fmt(c.eta * 100, 1), '%'], ['η_კარნო', fmt(c.etaC * 100, 1), '%']];
    },
    formula: () => 'Q = ΔU + A,   ΔU = (i/2)·νR·ΔT,   η = A / Q_მიღ ≤ 1 − T_ცივი / T_ცხელი',
    series: [
      { ka: 'T(t)', unit: 'K', window: 13, get: (s, p) => { const c = cycle(p); return c.at(c.legs[s.leg], s.u).T; } },
      { ka: 'p(V)', unit: 'კპა', x: { ka: 'V', unit: 'ლ', get: (s, p) => { const c = cycle(p); return c.at(c.legs[s.leg], s.u).V; } }, get: (s, p) => { const c = cycle(p); return c.at(c.legs[s.leg], s.u).p; } },
    ],
  });

  /* ===== 21. thermal expansion: a rod, a bimetal strip, water near 4 °C ===== */
  const ALPHA = [['12', 'ფოლადი (12·10⁻⁶ 1/K)'], ['23', 'ალუმინი (23·10⁻⁶)'], ['17', 'სპილენძი (17·10⁻⁶)'], ['19', 'თითბერი (19·10⁻⁶)'], ['9', 'მინა (9·10⁻⁶)'], ['1.2', 'ინვარი (1,2·10⁻⁶)']];
  const rhoW = T => 1000 * (1 - 6.8e-6 * (T - 4) ** 2);     // water density near 0…20 °C (kg/m³), good to ~0,1 kg/m³
  const EXAG = 20;
  reg('expansion', {
    topics: ['thermal-expansion'],
    lead: 'გათბობისას სხეულები ფართოვდება: ΔL = αL₀Δt. ორი სხვადასხვა ლითონის შეწებებული ზოლი (ბიმეტალი) გათბობისას იღუნება. წყალი გამონაკლისია: 0-დან 4 °C-მდე გათბობისას იკუმშება, მაქსიმალური სიმკვრივე 4 °C-ზე აქვს.',
    try: 'ბიმეტალში რომელი ლითონი აღმოჩნდება მრუდის გარე მხარეს? წყალში რატომ არ იყინება ტბა ფსკერამდე?',
    params: [
      { id: 'mode', ka: 'ცდა', type: 'select', options: [['rod', 'ღერო'], ['bimetal', 'ბიმეტალური ზოლი'], ['water', 'წყლის ანომალია']], value: 'rod' },
      { id: 'a1', ka: 'ნივთიერება', type: 'select', options: ALPHA, value: '12', show: p => p.mode !== 'water' },
      { id: 'a2', ka: 'მეორე ფენა', type: 'select', options: ALPHA, value: '23', show: p => p.mode === 'bimetal' },
      { id: 'L0', ka: 'ღეროს სიგრძე L₀ (20 °C-ზე)', min: .5, max: 10, step: .5, value: 2, unit: 'მ', show: p => p.mode === 'rod' },
      { id: 't', ka: 'ტემპერატურა', min: -50, max: 500, step: 1, value: 20, unit: '°C', live: true, show: p => p.mode !== 'water' },
      { id: 'tw', ka: 'წყლის ტემპერატურა', min: 0, max: 20, step: .5, value: 4, unit: '°C', live: true, show: p => p.mode === 'water' },
    ],
    autoplay: true, dt: 1 / 120,
    create: p => ({ t: 0, T: p.mode === 'water' ? 4 : 20, done: false }),
    onReset(app) { app.setParam(app.p.mode === 'water' ? 'tw' : 't', app.p.mode === 'water' ? 4 : 20); },
    step(s, dt, p) { const target = p.mode === 'water' ? p.tw : p.t; s.T += (target - s.T) * Math.min(1, dt / .4); s.t += dt; },
    view: ANY,
    draw(G, s, p) {
      const C = L.C, ctx = G.ctx, A = G.area, dT = s.T - 20;
      if (p.mode === 'rod') {
        const a = +p.a1 * 1e-6, dL = a * p.L0 * dT, x0 = A.x + 40, y0 = A.y + A.h * .45, w0 = Math.min(A.w - 140, 520), wNow = w0 * (1 + EXAG * a * dT);
        // the rod at 20 °C (ghost) and now (exaggerated), fixed at the left
        rrect(ctx, x0 - 26, y0 - 40, 26, 80, 3, C.metal, C.line);
        rrect(ctx, x0, y0 + 30, w0, 14, 4, null, C.ghost, 1.5); txt(ctx, '20 °C', x0 + w0 + 8, y0 + 37, { color: C.soft });
        rrect(ctx, x0, y0 - 9, wNow, 18, 4, tempColor(s.T, -50, 500, .9), C.line);
        // dial gauge touching the free end
        const gx = x0 + w0 + 90, gy = y0 - 80, gr = 44;
        ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 + wNow, y0); ctx.lineTo(gx - 10, y0); ctx.lineTo(gx - 10, gy + gr); ctx.stroke(); ctx.restore();
        ctx.save(); ctx.fillStyle = C.card; ctx.strokeStyle = C.line; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(gx, gy, gr, 0, 7); ctx.fill(); ctx.stroke();
        const full = Math.max(1, Math.ceil(Math.abs(+p.a1 * 1e-6 * p.L0 * 480 * 1000))), ang = -Math.PI / 2 + clamp(dL * 1000 / full, -1, 1) * Math.PI * .8;
        ctx.strokeStyle = C.acc; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(ang) * gr * .8, gy + Math.sin(ang) * gr * .8); ctx.stroke(); ctx.restore();
        txt(ctx, 'ΔL = ' + fmt(dL * 1000, 2) + ' მმ', gx, gy + gr + 18, { align: 'center', font: F13, bg: C.hl });
        if (Math.abs(dT) > 1) flame(ctx, x0 + w0 / 2, y0 + 90, 26 * clamp(Math.abs(s.T) / 300, .4, 1), s.t);
        txt(ctx, 'წაგრძელება ნაჩვენებია ' + EXAG + '-ჯერ გადიდებით', x0, y0 + 70, { color: C.soft });
        return;
      }
      if (p.mode === 'bimetal') {
        const a1 = +p.a1 * 1e-6, a2 = +p.a2 * 1e-6, d = .001, Ls = .2, kap = 1.5 * (a2 - a1) * dT / d;   // 1/m; layer 2 on top
        const sc = Math.min(A.w * .6, 520) / Ls, x0 = A.x + 60, y0 = A.y + A.h * .5, th = 9;
        rrect(ctx, x0 - 30, y0 - 40, 30, 80, 3, C.metal, C.line);
        // centre line of the strip: an arc of curvature kap, bending down when the top layer grows more
        const pt = (sArc, off) => {
          if (Math.abs(kap) < 1e-6) return [x0 + sArc * sc, y0 - off];
          const Rr = 1 / kap, phi = sArc * kap, cxp = 0, cyp = -Rr;   // centre below (kap > 0) in metres, y up
          const x = cxp + (Rr - off / sc) * Math.sin(phi), y = cyp + (Rr - off / sc) * Math.cos(phi);
          return [x0 + x * sc, y0 - y * sc];
        };
        [[th / 2, +p.a2, C.ball], [-th / 2, +p.a1, C.ball2]].forEach(([off, , col]) => {
          ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = th; ctx.lineCap = 'butt'; ctx.beginPath();
          for (let i = 0; i <= 60; i++) { const q = pt(Ls * i / 60, off); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); ctx.restore();
        });
        const tip = pt(Ls, 0), defl = (y0 - tip[1]) / sc;
        txt(ctx, 'ზედა: ' + ALPHA.find(o => o[0] === p.a2)[1].split(' (')[0] + ', ქვედა: ' + ALPHA.find(o => o[0] === p.a1)[1].split(' (')[0], x0, y0 - 70, { font: F13 });
        txt(ctx, 'ბოლოს გადახრა: ' + fmt(defl * 1000, 1) + ' მმ', tip[0], tip[1] + (defl > 0 ? -26 : 26), { align: 'center', font: F13, bg: C.hl });
        if (Math.abs(dT) > 1) flame(ctx, x0 + Ls * sc * .45, y0 + 110, 26, s.t);
        return;
      }
      // water: a flask with a thin tube; the level shows the volume of 1 kg of water
      const fx = A.x + A.w * .3, fy = A.y + A.h * .62, fr = Math.min(90, A.h * .28), V = 1 / rhoW(s.T), V4 = 1 / rhoW(4), tubeH = Math.min(220, A.h * .5);
      const lvl = clamp((V - V4) / (1 / rhoW(20) - V4), 0, 1);
      ctx.save(); ctx.fillStyle = tempColor(s.T, 0, 20, .4); ctx.strokeStyle = C.line; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(fx, fy, fr, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
      rrect(ctx, fx - 7, fy - fr - tubeH, 14, tubeH + 6, 3, C.card, C.line);
      const wl = fy - fr - 10 - (tubeH - 30) * lvl;
      ctx.save(); ctx.fillStyle = tempColor(s.T, 0, 20, .7); ctx.fillRect(fx - 5, wl, 10, fy - fr - wl + 4); ctx.restore();
      thermometer(ctx, fx + fr + 60, fy - fr - 40, fr * 2, s.T, 0, 20);
      txt(ctx, 'ρ = ' + fix(rhoW(s.T), 2) + ' კგ/მ³', fx, fy + fr + 26, { align: 'center', font: F13, bg: C.hl });
      // a lake in winter: 4 °C water at the bottom
      const lx = fx + fr + 140, lw = Math.max(0, A.x + A.w - lx - 10);
      if (lw > 120) {
        const ly = fy - fr, lh = fr * 2;
        for (let k = 0; k < 5; k++) { const T = k === 0 ? 0 : k; ctx.save(); ctx.fillStyle = tempColor(T, 0, 8, .55); ctx.fillRect(lx, ly + k * lh / 5, lw, lh / 5); ctx.restore(); txt(ctx, fmt(T) + ' °C', lx + 8, ly + (k + .5) * lh / 5, { font: F12 }); }
        rrect(ctx, lx, ly - 12, lw, 12, 2, L.dark ? '#cfe6ff' : '#e6f3ff', C.line, 1.5); txt(ctx, 'ყინული', lx + lw / 2, ly - 6, { align: 'center', font: F12, color: '#25272e' });
        txt(ctx, 'ტბა ზამთარში', lx, ly - 30, { font: F13 });
      }
    },
    readouts(s, p) {
      if (p.mode === 'water') return [['t', fmt(s.T, 1), '°C'], ['ρ', fix(rhoW(s.T), 2), 'კგ/მ³'], ['V', fix(1e6 / rhoW(s.T), 2), 'სმ³/კგ']];
      if (p.mode === 'rod') { const dL = +p.a1 * 1e-6 * p.L0 * (s.T - 20); return [['t', fmt(s.T, 0), '°C'], ['Δt', fmt(s.T - 20, 0), '°C'], ['ΔL', fmt(dL * 1000, 2), 'მმ'], ['L', fix(p.L0 + dL, 5), 'მ']]; }
      return [['t', fmt(s.T, 0), '°C'], ['Δα', fmt(+p.a2 - +p.a1, 1), '·10⁻⁶ 1/K']];
    },
    formula: p => p.mode === 'water' ? 'წყლის სიმკვრივე უდიდესია 4 °C-ზე (≈ 1000 კგ/მ³)' : p.mode === 'rod' ? `L = L₀(1 + αΔt),   ΔL = ${p.a1}·10⁻⁶ · ${fmt(p.L0)} · Δt` : 'უფრო მეტად ფართოვდება ფენა, რომლის α მეტია: ის მრუდის გარე მხარეს აღმოჩნდება',
    series: p => p.mode === 'water'
      ? [{ ka: 'ρ(t)', unit: 'კგ/მ³', x: { ka: 't', unit: '°C', get: s => s.T, range: () => [0, 20] }, get: s => rhoW(s.T), range: () => [999.6, 1000], zero: false }]
      : p.mode === 'rod' ? [{ ka: 'ΔL(t)', unit: 'მმ', x: { ka: 't', unit: '°C', get: s => s.T }, get: (s, p) => +p.a1 * 1e-6 * p.L0 * (s.T - 20) * 1000 }] : [],
  });
})();
