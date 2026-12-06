/* Physics lab: geometric optics (see lab.js for the shape of a simulation). Lengths here are in centimetres (the
   world unit of these scenes), angles in degrees in the parameters. Uses Lab.px from lab-electricity.js. */
(function () {
  'use strict';
  const L = window.Lab, { fmt, clamp, DEG } = L, reg = L.register;
  const { txt, rrect } = L.px;
  const FONT = '"Noto Sans Georgian", sans-serif', F13 = `600 13px ${FONT}`, F12 = `500 12px ${FONT}`;
  const ray = () => L.dark ? '#ffd25e' : '#d99a00';
  const clock = { autoplay: true, dt: 1 / 60, create: () => ({ t: 0, done: false }), step(s, dt) { s.t += dt; } };
  // where a ray from (x, y) along (dx, dy) leaves the visible part of the canvas
  function toEdge(G, x, y, dx, dy) {
    const v = G.vis(); let t = 1e9;
    if (dx > 1e-12) t = Math.min(t, (v.x1 - x) / dx); if (dx < -1e-12) t = Math.min(t, (v.x0 - x) / dx);
    if (dy > 1e-12) t = Math.min(t, (v.y1 - y) / dy); if (dy < -1e-12) t = Math.min(t, (v.y0 - y) / dy);
    return [x + dx * Math.max(t, 0), y + dy * Math.max(t, 0)];
  }
  // a ray segment with a small arrowhead in its middle
  function rayLine(G, a, b, color, w = 2.2, dash) {
    G.line(a[0], a[1], b[0], b[1], color, w, dash);
    if (dash) return;
    const ctx = G.ctx, x0 = G.X(a[0]), y0 = G.Y(a[1]), x1 = G.X(b[0]), y1 = G.Y(b[1]), len = Math.hypot(x1 - x0, y1 - y0); if (len < 30) return;
    const ux = (x1 - x0) / len, uy = (y1 - y0) / len, mx = x0 + ux * Math.min(len / 2, 160), my = y0 + uy * Math.min(len / 2, 160);
    ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(mx + ux * 6, my + uy * 6); ctx.lineTo(mx - ux * 5 - uy * 5, my - uy * 5 + ux * 5); ctx.lineTo(mx - ux * 5 + uy * 5, my - uy * 5 - ux * 5); ctx.fill(); ctx.restore();
  }
  // an upright (or upside-down) arrow standing on the axis: the object and its image
  function standing(G, x, h, color, dash, w = 3.5) {
    G.line(x, 0, x, h, color, w, dash);
    const ctx = G.ctx, X = G.X(x), Y = G.Y(h), sg = h >= 0 ? 1 : -1;
    ctx.save(); ctx.fillStyle = color; ctx.globalAlpha = dash ? .7 : 1; ctx.beginPath(); ctx.moveTo(X, Y - sg * 2); ctx.lineTo(X - 7, Y + sg * 11); ctx.lineTo(X + 7, Y + sg * 11); ctx.fill(); ctx.restore();
  }
  function arcAngle(G, x, y, r, a0, a1, color, label) {   // angles in radians, counter-clockwise in the world
    const ctx = G.ctx; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(G.X(x), G.Y(y), r, -a0, -a1, a1 > a0); ctx.stroke(); ctx.restore();
    if (label) { const m = (a0 + a1) / 2; G.text(label, x, y, { dx: Math.cos(m) * (r + 14), dy: -Math.sin(m) * (r + 14), align: 'center', font: `italic 600 14px "Cambria Math", serif`, color }); }
  }

  /* =====================================================================================================
     1. lenses and mirrors: the image from three rays
     ===================================================================================================== */
  const MIRROR = { concave: 1, convex: 1, plane: 1 };
  const fSigned = p => p.mode === 'plane' ? Infinity : (p.mode === 'conv' || p.mode === 'concave' ? p.F : -p.F);
  // the image: f from 1/d + 1/f = 1/F (f < 0 = virtual), H its height (negative = upside down)
  function image(p) {
    const F = fSigned(p), d = p.d, h = p.h;
    if (!isFinite(F)) return { F, f: -d, H: h, inf: false };
    if (Math.abs(d - F) < 1e-9) return { F, f: Infinity, H: Infinity, inf: true };
    const f = d * F / (d - F); return { F, f, H: -h * f / d, inf: false };
  }
  function describe(p, im) {
    if (im.inf) return 'გამოსახულება არ მიიღება (საგანი ფოკუსშია)';
    const G = Math.abs(im.H / p.h);
    return [im.f > 0 ? 'ნამდვილი' : 'წარმოსახვითი', im.H < 0 ? 'შებრუნებული' : 'პირდაპირი', Math.abs(G - 1) < .005 ? 'ტოლი ზომის' : G > 1 ? 'გადიდებული' : 'შემცირებული'].join(', ');
  }
  // a line of text at the bottom of the free area (phones: instead of a label next to the image)
  function note(G, str) { const A = G.area; txt(G.ctx, str, A.x + A.w / 2, A.y + A.h - 14, { align: 'center', font: F13, bg: L.C.hl }); }
  const lensView = p => { const Xm = Math.max(p.mode === 'plane' ? 60 : clamp(3.4 * p.F, 36, 140), p.d * 1.15); return { x0: -Xm, x1: Xm, y0: -.42 * Xm, y1: .42 * Xm }; };
  reg('lens', {
    topics: ['thin-lens', 'spherical-mirror', 'plane-mirror'],
    lead: 'საგნის ყოველი წერტილიდან გამოსული სხივები ლინზაში გარდატყდება (სარკეში აირეკლება) და ერთ წერტილში იკრიბება — იქ არის გამოსახულება. ასაგებად სამი სხივი გამოდგება: ოპტიკური ღერძის პარალელური ფოკუსზე გადის, ცენტრზე გამავალი არ იხრება, ფოკუსზე გამავალი ღერძის პარალელურად გამოდის. ლინზის ფორმულა: 1/d + 1/f = 1/F, გადიდება Γ = f/d.',
    try: 'გადაათრიე საგანი ორმაგი ფოკუსიდან ფოკუსისკენ: როგორ იცვლება გამოსახულება? რა ხდება, როცა საგანი ფოკუსსა და ლინზას შორისაა? გაფანტვის ლინზაში იპოვე ისეთი მდებარეობა, სადაც გამოსახულება ნამდვილია.',
    params: [
      { id: 'mode', ka: 'ხელსაწყო', type: 'select', options: [['conv', 'შემკრები ლინზა'], ['div', 'გამფანტავი ლინზა'], ['concave', 'ჩაზნექილი სარკე'], ['convex', 'ამოზნექილი სარკე'], ['plane', 'ბრტყელი სარკე']], value: 'conv' },
      { id: 'F', ka: 'ფოკუსური მანძილი F', min: 5, max: 40, step: 1, value: 15, unit: 'სმ', show: p => p.mode !== 'plane' },
      { id: 'd', ka: 'საგნამდე მანძილი d', min: 2, max: 120, step: .5, value: 35, unit: 'სმ', live: true },
      { id: 'h', ka: 'საგნის სიმაღლე h', min: 1, max: 20, step: .5, value: 6, unit: 'სმ', live: true },
      { id: 'rays', ka: 'სამივე სხივი', type: 'check', value: true },
    ],
    ...clock,
    view: lensView,
    draw(G, s, p) {
      const C = L.C, ctx = G.ctx, im = image(p), F = im.F, d = p.d, h = p.h, mir = !!MIRROR[p.mode], v = G.vis();
      G.line(v.x0, 0, v.x1, 0, C.ghost, 1.2, [6, 5]);
      // focal points (and 2F / the centre of a mirror)
      if (isFinite(F)) {
        const pts = mir ? [[-F, 'F'], [-2 * F, 'C']] : [[F, 'F'], [-F, 'F'], [2 * F, '2F'], [-2 * F, '2F']];
        pts.forEach(([x, l]) => { if (x < v.x0 || x > v.x1) return; G.ball(x, 0, 4, C.ink); G.text(l, x, 0, { dy: 16, align: 'center', font: `italic 600 14px "Cambria Math", serif`, color: C.soft }); });
      }
      // the rays: they hit the lens / mirror at heights y0
      const ys = [h, 0]; if (p.rays && isFinite(F) && Math.abs(d - F) > .3) ys.push(-h * F / (d - F));
      const cols = [C.acc, C.vel, C.ok], tip = [-d, h];
      const out = y0 => {
        if (im.inf) return mir ? [-d, -h] : [d, -h];
        const sg = Math.sign(im.f) || 1; return mir ? [-sg * im.f, sg * (im.H - y0)] : [sg * im.f, sg * (im.H - y0)];
      };
      const used = p.rays ? ys : ys.slice(0, 2);
      used.forEach((y0, i) => {
        const col = cols[i]; rayLine(G, tip, [0, y0], col);
        const [dx, dy] = out(y0); rayLine(G, [0, y0], toEdge(G, 0, y0, dx, dy), col);
        // a virtual image: the rays only seem to come from it
        if (!im.inf && im.f < 0) { const xi = mir ? -im.f : im.f; G.line(0, y0, xi, im.H, col, 1.4, [5, 5]); }
      });
      // the lens or mirror, tall enough for every ray
      const hh = Math.max(h * 1.3, ...used.map(y => Math.abs(y) * 1.12), mir ? 6 : (v.y1 - v.y0) * .3);
      if (!mir) {
        const conv = p.mode === 'conv', X = G.X(0), y1 = G.Y(hh), y2 = G.Y(-hh);
        ctx.save(); ctx.fillStyle = L.dark ? 'rgba(140,190,255,.18)' : 'rgba(120,170,230,.2)'; ctx.beginPath();
        const bw = conv ? 9 : 4; ctx.ellipse(X, (y1 + y2) / 2, bw, (y2 - y1) / 2, 0, 0, 7); ctx.fill();
        ctx.strokeStyle = C.main; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X, y1); ctx.lineTo(X, y2); ctx.stroke();
        // arrowheads: pointing out for a converging lens, in for a diverging one
        ctx.fillStyle = C.main; [[y1, 1], [y2, -1]].forEach(([y, sg]) => { const tip = conv ? y : y + sg * 12, base = conv ? y + sg * 12 : y; ctx.beginPath(); ctx.moveTo(X, tip); ctx.lineTo(X - 9, base); ctx.lineTo(X + 9, base); ctx.fill(); });
        ctx.restore();
      } else {
        const R = isFinite(F) ? 2 * F : Infinity, pts = [];
        for (let k = 0; k <= 40; k++) { const y = -hh + 2 * hh * k / 40; pts.push([isFinite(R) ? (p.mode === 'concave' ? -1 : 1) * y * y / (2 * R) : 0, y]); }
        G.path(pts, C.main, 3.5);
        ctx.save(); ctx.strokeStyle = C.soft; ctx.lineWidth = 1.3; ctx.beginPath();
        pts.forEach(([x, y], k) => { if (k % 2) return; const X = G.X(x), Y = G.Y(y); ctx.moveTo(X, Y); ctx.lineTo(X + 9, Y - 7); }); ctx.stroke(); ctx.restore();
      }
      // object and image
      standing(G, -d, h, C.ball);
      G.text('საგანი', -d, h, { dy: -16, align: 'center', font: F12, color: C.soft });
      if (!im.inf) {
        const xi = mir ? -im.f : im.f, show = xi > v.x0 && xi < v.x1 && Math.abs(im.H) < (v.y1 - v.y0);
        if (show) standing(G, xi, im.H, C.force, im.f < 0 ? [6, 4] : null);
        if (show && G.area.w >= 620) G.text(describe(p, im), xi, im.H, { dy: im.H > 0 ? -18 : 18, align: 'center', font: F13, bg: C.hl, color: C.onHl });
        else note(G, (show ? '' : 'ეკრანს გარეთაა: ') + describe(p, im));
      } else note(G, describe(p, im));
      G.xScale(v.y0 + (v.y1 - v.y0) * .06, Math.ceil(v.x0 / 10) * 10, Math.floor(v.x1 / 10) * 10, 'სმ');
    },
    readouts(s, p) {
      const im = image(p), rows = [['d', fmt(p.d, 1), 'სმ'], ['f', im.inf ? '∞' : fmt(im.f, 2), 'სმ'], ['Γ', im.inf ? '—' : fmt(Math.abs(im.H / p.h), 3), '']];
      if (isFinite(im.F)) rows.push(['F', fmt(im.F, 1), 'სმ'], ['D', fmt(100 / im.F, 2), 'დპტ']);
      return rows;
    },
    formula(p) {
      const im = image(p);
      if (p.mode === 'plane') return 'ბრტყელ სარკეში გამოსახულება წარმოსახვითია, სარკის უკან იმავე მანძილზე: f = −d, Γ = 1';
      if (im.inf) return `d = F: სხივები პარალელურად გამოდის, გამოსახულება უსასრულობაშია`;
      return `1/d + 1/f = 1/F:  1/${fmt(p.d, 1)} + 1/(${fmt(im.f, 2)}) = 1/(${fmt(im.F, 1)})` + (im.f < 0 ? ';  f < 0 — გამოსახულება წარმოსახვითია' : '');
    },
    series: [{ ka: 'f(d)', unit: 'სმ', x: { ka: 'd', unit: 'სმ', get: (s, p) => p.d }, get: (s, p) => { const im = image(p); return isFinite(im.f) && Math.abs(im.f) < 300 ? im.f : NaN; }, zero: false }],
    pointer: {
      hover(w, s, p, app) { const t = 16 / app.G.s; return Math.abs(w.x + p.d) < t && w.y > Math.min(0, p.h) - t && w.y < p.h + t ? 'move' : ''; },
      down(w, s, p, app) { return this.hover(w, s, p, app); },
      move(w, s, p, app) {
        const v = app.G.vis(); app.setParam('d', Math.round(clamp(-w.x, 2, Math.min(120, -v.x0 * .97)) * 2) / 2);
        app.setParam('h', Math.round(clamp(w.y, 1, 20) * 2) / 2);
      },
    },
  });

  /* =====================================================================================================
     2. reflection and refraction: a boundary, a plate, a prism (with white light)
     ===================================================================================================== */
  const MEDIA = [['1', 'ჰაერი (1)'], ['1.33', 'წყალი (1,33)'], ['1.5', 'მინა (1,5)'], ['2.42', 'ალმასი (2,42)']];
  const tint = n => L.dark ? `rgba(110,170,255,${clamp((n - 1) * .25, 0, .45)})` : `rgba(90,150,230,${clamp((n - 1) * .3, 0, .5)})`;
  // the share of light reflected at a boundary (Fresnel, unpolarised)
  function fresnel(n1, n2, a) {
    const s = n1 / n2 * Math.sin(a); if (s >= 1) return 1;
    const b = Math.asin(s), ci = Math.cos(a), ct = Math.cos(b);
    const rs = ((n1 * ci - n2 * ct) / (n1 * ci + n2 * ct)) ** 2, rp = ((n1 * ct - n2 * ci) / (n1 * ct + n2 * ci)) ** 2; return (rs + rp) / 2;
  }
  // a ray through a convex polygon (counter-clockwise) of index n; returns the path and the first surface's reflection
  function trace(poly, n, p, d, maxN = 10) {
    const pts = [p.slice()]; let inside = false, refl = null, tir = 0;
    for (let k = 0; k < maxN; k++) {
      let best = null;
      for (let i = 0; i < poly.length; i++) {
        const a = poly[i], b = poly[(i + 1) % poly.length], ex = b[0] - a[0], ey = b[1] - a[1], den = d[0] * ey - d[1] * ex; if (Math.abs(den) < 1e-12) continue;
        const t = ((a[0] - p[0]) * ey - (a[1] - p[1]) * ex) / den, u = ((a[0] - p[0]) * d[1] - (a[1] - p[1]) * d[0]) / den;
        if (t > 1e-7 && u >= 0 && u <= 1 && (!best || t < best.t)) { const l = Math.hypot(ex, ey); best = { t, nx: ey / l, ny: -ex / l }; }
      }
      if (!best) break;
      p = [p[0] + d[0] * best.t, p[1] + d[1] * best.t]; pts.push(p);
      const N = inside ? [-best.nx, -best.ny] : [best.nx, best.ny], ci = -(d[0] * N[0] + d[1] * N[1]), eta = inside ? n : 1 / n, kk = 1 - eta * eta * (1 - ci * ci);
      const rd = [d[0] + 2 * ci * N[0], d[1] + 2 * ci * N[1]];
      if (k === 0) refl = { p, d: rd, R: fresnel(inside ? n : 1, inside ? 1 : n, Math.acos(clamp(ci, -1, 1))) };
      if (kk < 0) { d = rd; tir++; } else { const c = eta * ci - Math.sqrt(kk); d = [eta * d[0] + c * N[0], eta * d[1] + c * N[1]]; inside = !inside; }
    }
    return { pts, d, refl, tir, out: !inside };
  }
  // the index for light of wavelength nm (Cauchy, n given at 550 nm), a flint-like spread so the colours part visibly
  const nAt = (n, nm) => n + .03 * ((550 / nm) ** 2 - 1) * (n - 1) / .5;
  const RAINBOW = [[410, '#8a4fe0'], [450, '#3b63e6'], [490, '#20a7d8'], [530, '#2fb150'], [575, '#e3c812'], [610, '#f08a1c'], [680, '#e2312a']];
  const prismPoly = p => { const a = p.phi * DEG / 2, side = 18, h = side * Math.cos(a), w = side * Math.sin(a); return [[-w, -h / 2], [w, -h / 2], [0, h / 2]]; };
  function prismIn(p) {   // the entry point (middle of the left face) and the incoming direction
    const P = prismPoly(p), A = P[2], B = P[0], m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], ex = A[0] - B[0], ey = A[1] - B[1], l = Math.hypot(ex, ey);
    const nOut = [-ey / l, ex / l], a = p.ai * DEG, dirIn = [-nOut[0], -nOut[1]];
    const d = [dirIn[0] * Math.cos(a) - dirIn[1] * Math.sin(a), dirIn[0] * Math.sin(a) + dirIn[1] * Math.cos(a)];   // turned so it comes from below the normal
    return { m, d, nOut };
  }
  function refr(p) {
    if (p.mode === 'boundary') {
      const n1 = +p.n1, n2 = +p.n2, a = p.a * DEG, sb = n1 / n2 * Math.sin(a);
      return { n1, n2, a, b: sb <= 1 ? Math.asin(sb) : null, cr: n1 > n2 ? Math.asin(n2 / n1) : null, R: fresnel(n1, n2, a) };
    }
    if (p.mode === 'plate') {
      const a = p.a * DEG, b = Math.asin(Math.sin(a) / p.n); return { a, b, shift: p.T * Math.sin(a - b) / Math.cos(b) };
    }
    const q = prismIn(p), r = trace(prismPoly(p), p.n, [q.m[0] - q.d[0] * 30, q.m[1] - q.d[1] * 30], q.d), phi = p.phi * DEG;
    const dev = r.out && r.tir === 0 ? Math.acos(clamp(q.d[0] * r.d[0] + q.d[1] * r.d[1], -1, 1)) : null, sm = p.n * Math.sin(phi / 2);
    return { r, dev, min: sm < 1 ? 2 * Math.asin(sm) - phi : null };
  }
  reg('refraction', {
    topics: ['refraction', 'plane-mirror', 'plate-prism'],
    lead: 'ორი გარემოს საზღვარზე სინათლის ნაწილი აირეკლება (არეკვლის კუთხე დაცემის კუთხის ტოლია), ნაწილი გარდატყდება: n₁ sin α = n₂ sin β. ოპტიკურად უფრო მკვრივი გარემოდან გამოსვლისას, როცა sin α > n₂/n₁, გარდატეხილი სხივი აღარ არის — მთელი სინათლე აირეკლება (სრული შინაგანი არეკვლა). პრიზმა სხივს ფუძისკენ ხრის, თან სხვადასხვა ფერს სხვადასხვანაირად.',
    try: 'გაუშვი სხივი მინიდან ჰაერში და ნელა გაზარდე კუთხე: რა კუთხეზე ქრება გარდატეხილი სხივი? პრიზმაში ჩართე თეთრი სინათლე და მოძებნე დაცემის კუთხე, რომელზეც გადახრა უმცირესია.',
    params: [
      { id: 'mode', ka: 'ცდა', type: 'select', options: [['boundary', 'ორი გარემოს საზღვარი'], ['plate', 'ბრტყელ-პარალელური ფირფიტა'], ['prism', 'სამწახნაგა პრიზმა']], value: 'boundary' },
      { id: 'n1', ka: 'ზედა გარემო (n₁)', type: 'select', options: MEDIA, value: '1', live: true, show: p => p.mode === 'boundary' },
      { id: 'n2', ka: 'ქვედა გარემო (n₂)', type: 'select', options: MEDIA, value: '1.5', live: true, show: p => p.mode === 'boundary' },
      { id: 'a', ka: 'დაცემის კუთხე α', min: 0, max: 89, step: 1, value: 40, unit: '°', live: true, show: p => p.mode !== 'prism' },
      { id: 'n', ka: 'გარდატეხის მაჩვენებელი n', min: 1, max: 2.5, step: .01, value: 1.5, live: true, show: p => p.mode !== 'boundary' },
      { id: 'T', ka: 'ფირფიტის სისქე', min: 1, max: 10, step: .5, value: 5, unit: 'სმ', live: true, show: p => p.mode === 'plate' },
      { id: 'phi', ka: 'პრიზმის კუთხე φ', min: 20, max: 80, step: 1, value: 60, unit: '°', live: true, show: p => p.mode === 'prism' },
      { id: 'ai', ka: 'დაცემის კუთხე α', min: -30, max: 89, step: 1, value: 45, unit: '°', live: true, show: p => p.mode === 'prism' },
      { id: 'white', ka: 'თეთრი სინათლე', type: 'check', value: false, show: p => p.mode === 'prism' },
    ],
    ...clock,
    view: p => p.mode === 'prism' ? { x0: -26, x1: 26, y0: -15, y1: 15 } : { x0: -20, x1: 20, y0: -13, y1: 13 },
    draw(G, s, p) {
      const C = L.C, ctx = G.ctx, v = G.vis(), r = refr(p), las = L.dark ? '#ff7a6b' : '#e0322a';
      const laser = (x, y, dx, dy) => { ctx.save(); ctx.translate(G.X(x), G.Y(y)); ctx.rotate(Math.atan2(-dy, dx)); rrect(ctx, -34, -7, 34, 14, 3, C.metal, C.line, 2); ctx.fillStyle = las; ctx.fillRect(-4, -3, 4, 6); ctx.restore(); };
      if (p.mode === 'boundary') {
        ctx.save(); ctx.fillStyle = tint(r.n1); ctx.fillRect(G.X(v.x0), G.Y(v.y1), G.X(v.x1) - G.X(v.x0), G.Y(0) - G.Y(v.y1)); ctx.fillStyle = tint(r.n2); ctx.fillRect(G.X(v.x0), G.Y(0), G.X(v.x1) - G.X(v.x0), G.Y(v.y0) - G.Y(0)); ctx.restore();
        G.line(v.x0, 0, v.x1, 0, C.line, 2); G.line(0, v.y0, 0, v.y1, C.ghost, 1.2, [5, 5]);
        const lab = n => MEDIA.find(m => +m[0] === n)[1];
        const A = G.area; txt(ctx, lab(r.n1), A.x + 10, Math.min(A.y + 16, G.Y(0) - 16), { font: F13, color: C.soft }); txt(ctx, lab(r.n2), A.x + 10, Math.max(A.y + A.h - 16, G.Y(0) + 16), { font: F13, color: C.soft });
        const sa = Math.sin(r.a), ca = Math.cos(r.a), R0 = 15, src = [-sa * R0, ca * R0];
        rayLine(G, src, [0, 0], las, 3);
        const refl = r.b == null ? 1 : r.R; ctx.save(); ctx.globalAlpha = clamp(.25 + refl, .25, 1); rayLine(G, [0, 0], toEdge(G, 0, 0, sa, ca), las, 1 + 2.5 * refl); ctx.restore();
        if (r.b != null) rayLine(G, [0, 0], toEdge(G, 0, 0, Math.sin(r.b), -Math.cos(r.b)), las, 1 + 2.5 * (1 - r.R));
        laser(src[0], src[1], sa, -ca);
        arcAngle(G, 0, 0, 52, Math.PI / 2, Math.PI / 2 + r.a, C.acc, 'α');
        arcAngle(G, 0, 0, 44, Math.PI / 2 - r.a, Math.PI / 2, C.soft, "α'");
        if (r.b != null) arcAngle(G, 0, 0, 52, -Math.PI / 2, -Math.PI / 2 + r.b, C.vel, 'β');
        else G.text('სრული შინაგანი არეკვლა', 0, 0, { dy: 40, align: 'center', font: F13, bg: C.hl, color: C.onHl });
        if (G.area.w >= 520) G.text('გადაათრიე ლაზერი', src[0], src[1], { dx: 30, dy: -4, font: F12, color: C.soft });
        return;
      }
      if (p.mode === 'plate') {
        const T = p.T, a = r.a, sa = Math.sin(a), ca = Math.cos(a), src = [-sa * 12, T / 2 + ca * 12];
        G.poly([[v.x0, -T / 2], [v.x1, -T / 2], [v.x1, T / 2], [v.x0, T / 2]], tint(p.n), C.line, 2);
        const tr = trace([[v.x0 - 5, -T / 2], [v.x1 + 5, -T / 2], [v.x1 + 5, T / 2], [v.x0 - 5, T / 2]], p.n, src, [sa, -ca], 3);
        for (let i = 0; i + 1 < tr.pts.length; i++) rayLine(G, tr.pts[i], tr.pts[i + 1], las, 3);
        const last = tr.pts[tr.pts.length - 1]; rayLine(G, last, toEdge(G, last[0], last[1], tr.d[0], tr.d[1]), las, 3);
        if (tr.refl) { ctx.save(); ctx.globalAlpha = .35; rayLine(G, tr.refl.p, toEdge(G, tr.refl.p[0], tr.refl.p[1], tr.refl.d[0], tr.refl.d[1]), las, 1.5); ctx.restore(); }
        // where the ray would have gone without the plate, and the sideways shift
        G.line(0, T / 2, ...toEdge(G, 0, T / 2, sa, -ca), C.ghost, 1.5, [6, 5]);
        if (p.a > 2) {   // the perpendicular from the exit point to the dashed line
          const ux = sa, uy = -ca, px = last[0], py = last[1], tt = (px - 0) * ux + (py - T / 2) * uy, foot = [ux * tt, T / 2 + uy * tt];
          G.line(px, py, foot[0], foot[1], C.force, 2); G.text('Δx = ' + fmt(r.shift, 2) + ' სმ', (px + foot[0]) / 2, (py + foot[1]) / 2, { dx: 12, dy: 14, font: F13, bg: C.hl, color: C.onHl }); }
        G.line(0, v.y0, 0, v.y1, C.ghost, 1.2, [5, 5]);
        arcAngle(G, 0, T / 2, 46, Math.PI / 2, Math.PI / 2 + a, C.acc, 'α');
        arcAngle(G, 0, T / 2, 46, -Math.PI / 2, -Math.PI / 2 + r.b, C.vel, 'β');
        laser(src[0], src[1], sa, -ca);
        G.text('ფირფიტა, n = ' + fmt(p.n, 2), v.x1, -T / 2, { dx: -12, dy: -14, align: 'right', font: F13, color: C.soft });
        return;
      }
      // the prism
      const P = prismPoly(p), q = prismIn(p), src = [q.m[0] - q.d[0] * 14, q.m[1] - q.d[1] * 14];
      G.poly(P, tint(p.n), C.line, 2);
      G.line(q.m[0] - q.nOut[0] * 6, q.m[1] - q.nOut[1] * 6, q.m[0] + q.nOut[0] * 9, q.m[1] + q.nOut[1] * 9, C.ghost, 1.2, [5, 5]);
      const one = (n, col, w) => {
        const t = trace(P, n, src, q.d); for (let i = 0; i + 1 < t.pts.length; i++) rayLine(G, t.pts[i], t.pts[i + 1], col, w);
        const e = t.pts[t.pts.length - 1]; if (t.pts.length > 1) rayLine(G, e, toEdge(G, e[0], e[1], t.d[0], t.d[1]), col, w); return t;
      };
      if (p.white) { rayLine(G, src, q.m, L.dark ? '#f3eee4' : '#9aa1ad', 4); RAINBOW.forEach(([nm, col]) => one(nAt(p.n, nm), col, 2)); }
      else one(p.n, las, 3);
      if (!p.white && r.r.refl) { ctx.save(); ctx.globalAlpha = .3; rayLine(G, r.r.refl.p, toEdge(G, r.r.refl.p[0], r.r.refl.p[1], r.r.refl.d[0], r.r.refl.d[1]), las, 1.5); ctx.restore(); }
      // the incoming direction continued, to show the deviation
      if (r.dev != null && !p.white) G.line(q.m[0], q.m[1], ...toEdge(G, q.m[0], q.m[1], q.d[0], q.d[1]), C.ghost, 1.4, [6, 5]);
      laser(src[0], src[1], q.d[0], q.d[1]);
      G.text('φ', 0, P[2][1], { dy: 26, align: 'center', font: 'italic 600 15px "Cambria Math", serif' });
      if (r.r.tir) G.text('შიგნით სრული არეკვლა', 0, P[0][1], { dy: 26, align: 'center', font: F13, bg: C.hl, color: C.onHl });
    },
    readouts(s, p) {
      const r = refr(p);
      if (p.mode === 'boundary') { const rows = [['α', fmt(p.a, 1), '°'], ['β', r.b == null ? '—' : fmt(r.b / DEG, 2), '°'], ['R', fmt(r.R * 100, 1), '%']]; if (r.cr) rows.push(['α_კრ', fmt(r.cr / DEG, 2), '°']); return rows; }
      if (p.mode === 'plate') return [['α', fmt(p.a, 1), '°'], ['β', fmt(r.b / DEG, 2), '°'], ['Δx', fmt(r.shift, 3), 'სმ']];
      return [['α', fmt(p.ai, 1), '°'], ['δ', r.dev == null ? '—' : fmt(r.dev / DEG, 2), '°'], ['δ_min', r.min == null ? '—' : fmt(r.min / DEG, 2), '°']];
    },
    formula(p) {
      const r = refr(p);
      if (p.mode === 'boundary') return r.b == null ? `sin α > n₂/n₁ = ${fmt(r.n2 / r.n1, 3)}: გარდატეხილი სხივი არ არის, α_კრ = ${fmt(r.cr / DEG, 2)}°` : `n₁ sin α = n₂ sin β:  ${fmt(r.n1, 2)} · sin ${fmt(p.a, 1)}° = ${fmt(r.n2, 2)} · sin ${fmt(r.b / DEG, 2)}°`;
      if (p.mode === 'plate') return `sin α = n sin β;  გამოსული სხივი შემავლის პარალელურია, წანაცვლება Δx = d·sin(α − β)/cos β = ${fmt(r.shift, 3)} სმ`;
      return r.min == null ? 'ამ n-სა და φ-ზე სხივი პრიზმიდან ვერ გამოდის' : `უმცირესი გადახრა: n = sin((δ_min + φ)/2) / sin(φ/2),  δ_min = ${fmt(r.min / DEG, 2)}°`;
    },
    series: p => p.mode === 'prism' ? [{ ka: 'δ(α)', unit: '°', x: { ka: 'α', unit: '°', get: (s, p) => p.ai }, get: (s, p) => { const r = refr(p); return r.dev == null ? NaN : r.dev / DEG; }, zero: false }]
      : [{ ka: 'β(α)', unit: '°', x: { ka: 'α', unit: '°', get: (s, p) => p.a }, get: (s, p) => { const r = refr(p); return r.b == null ? NaN : r.b / DEG; }, zero: false }],
    pointer: {
      hover(w, s, p) { return p.mode === 'prism' ? (w.x < -2 ? 'grab' : '') : (w.y > (p.mode === 'plate' ? p.T / 2 : 0) + .5 && w.x < 0 ? 'grab' : ''); },
      down(w, s, p) { return this.hover(w, s, p); },
      move(w, s, p, app) {
        if (p.mode === 'prism') {
          const q = prismIn(p), dx = q.m[0] - w.x, dy = q.m[1] - w.y, l = Math.hypot(dx, dy) || 1, n = [-q.nOut[0], -q.nOut[1]];
          const ang = Math.atan2(n[0] * dy / l - n[1] * dx / l, n[0] * dx / l + n[1] * dy / l);   // signed angle from the inward normal
          app.setParam('ai', Math.round(clamp(ang / DEG, -30, 89))); return;
        }
        const y0 = p.mode === 'plate' ? p.T / 2 : 0; app.setParam('a', Math.round(clamp(Math.atan2(-w.x, w.y - y0) / DEG, 0, 89)));
      },
    },
  });

  /* =====================================================================================================
     3. shadow and penumbra
     ===================================================================================================== */
  // the area two circles share
  function overlap(R1, R2, dd) {
    if (dd >= R1 + R2) return 0; if (dd <= Math.abs(R1 - R2)) return Math.PI * Math.min(R1, R2) ** 2;
    const a = Math.acos(clamp((dd * dd + R1 * R1 - R2 * R2) / (2 * dd * R1), -1, 1)), b = Math.acos(clamp((dd * dd + R2 * R2 - R1 * R1) / (2 * dd * R2), -1, 1));
    return R1 * R1 * (a - Math.sin(2 * a) / 2) + R2 * R2 * (b - Math.sin(2 * b) / 2);
  }
  const srcR = p => p.mode === 'point' ? 0 : p.Rs;
  const objA = p => Math.min(p.a, p.Ls - 3);
  // how much of the source a point of the screen at height y sees (0 = full shadow, 1 = full light)
  function lit(p, y) {
    const Rs = srcR(p), a = objA(p), Ls = p.Ls, k = Ls / (Ls - a), c = y * (1 - k), rr = p.r * k;
    if (Rs < 1e-9) return Math.abs(c) < rr ? 0 : 1;
    return 1 - overlap(Rs, rr, Math.abs(c)) / (Math.PI * Rs * Rs);
  }
  const edges = p => { const Rs = srcR(p), a = objA(p), r = p.r, Ls = p.Ls; return { u: Rs + (r - Rs) * Ls / a, pn: -Rs + (r + Rs) * Ls / a }; };
  reg('shadow', {
    topics: ['shadow'],
    lead: 'სინათლე ერთგვაროვან გარემოში წრფივად ვრცელდება, ამიტომ გაუმჭვირვალე სხეულის უკან ჩრდილი ჩნდება. წერტილოვანი წყარო მკვეთრ ჩრდილს იძლევა. დიდი წყაროს შემთხვევაში ჩრდილის გარშემო ნახევარჩრდილია — იქიდან წყაროს მხოლოდ ნაწილი ჩანს. ასე წარმოიქმნება მზისა და მთვარის დაბნელებები.',
    try: 'გადაათრიე სხეული ეკრანისკენ: რა ემართება ნახევარჩრდილს? დიდ წყაროსთან პატარა სხეული დაშორებულ ეკრანზე სრულ ჩრდილს საერთოდ ვეღარ იძლევა — ასეა რგოლისებრი დაბნელება.',
    params: [
      { id: 'mode', ka: 'სინათლის წყარო', type: 'select', options: [['point', 'წერტილოვანი'], ['ext', 'დიდი (ნათურა, მზე)']], value: 'ext', live: true },
      { id: 'Rs', ka: 'წყაროს რადიუსი', min: 1, max: 15, step: .5, value: 5, unit: 'სმ', live: true, show: p => p.mode === 'ext' },
      { id: 'r', ka: 'სხეულის რადიუსი', min: 1, max: 15, step: .5, value: 4, unit: 'სმ', live: true },
      { id: 'a', ka: 'სხეულამდე მანძილი', min: 5, max: 95, step: 1, value: 35, unit: 'სმ', live: true },
      { id: 'Ls', ka: 'ეკრანამდე მანძილი', min: 20, max: 100, step: 1, value: 90, unit: 'სმ', live: true },
    ],
    ...clock,
    view: () => ({ x0: -14, x1: 112, y0: -42, y1: 42 }),
    draw(G, s, p) {
      const C = L.C, ctx = G.ctx, v = G.vis(), Rs = srcR(p), a = objA(p), r = p.r, Ls = p.Ls, e = edges(p), ym = Math.min(v.y1, 60);
      // light everywhere it reaches, shadow behind the body
      const N = 60, umb = [], pen = [];
      for (let i = 0; i <= N; i++) { const x = a + (Ls - a) * i / N, u = Rs + (r - Rs) * x / a, pn = -Rs + (r + Rs) * x / a; umb.push([x, u]); pen.push([x, pn]); }
      const shade = L.dark ? 'rgba(0,0,0,' : 'rgba(40,44,60,';
      G.poly(pen.concat(pen.slice().reverse().map(([x, y]) => [x, -y])), shade + '.22)', null);
      const uIn = umb.filter(q => q[1] > 0); if (uIn.length > 1) G.poly(uIn.concat(uIn.slice().reverse().map(([x, y]) => [x, -y])), shade + '.45)', null);
      // the edge rays
      const rc = ray(), ext = (x0, y0, x1, y1) => { const dx = x1 - x0, dy = y1 - y0, t = (Ls - x0) / dx; return [x0 + dx * t, y0 + dy * t]; };
      if (Rs > 0) {
        [[Rs, r], [-Rs, -r]].forEach(([ys, yo]) => G.line(0, ys, ...ext(0, ys, a, yo), rc, 1.6));
        [[-Rs, r], [Rs, -r]].forEach(([ys, yo]) => G.line(0, ys, ...ext(0, ys, a, yo), rc, 1.6, [6, 5]));
      } else[[r], [-r]].forEach(([yo]) => G.line(0, 0, ...ext(0, 0, a, yo), rc, 1.8));
      // source, body, screen
      const gr = ctx.createRadialGradient(G.X(0), G.Y(0), 2, G.X(0), G.Y(0), (Rs + 10) * G.s); gr.addColorStop(0, 'rgba(255,220,90,.55)'); gr.addColorStop(1, 'rgba(255,220,90,0)');
      ctx.save(); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(G.X(0), G.Y(0), (Rs + 10) * G.s, 0, 7); ctx.fill(); ctx.restore();
      if (Rs > 0) G.circle(0, 0, Rs, C.line, '#ffd84a', 2); else G.ball(0, 0, 6, '#ffd84a');
      G.circle(a, 0, r, C.line, L.dark ? '#5b6070' : '#4a4f5c', 2);
      G.line(Ls, -ym, Ls, ym, C.line, 4);
      // brightness along the screen
      const sx = G.X(Ls) + 6, top = G.Y(ym), bot = G.Y(-ym), lc = L.dark ? [250, 236, 170] : [255, 244, 190], dc = L.dark ? [20, 21, 26] : [70, 72, 82];
      for (let py = top; py < bot; py += 2) { const f = lit(p, G.wy(py)); ctx.fillStyle = `rgb(${lc.map((c, i) => Math.round(dc[i] + (c - dc[i]) * f)).join()})`; ctx.fillRect(sx, py, 16, 2.2); }
      ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1.5; ctx.strokeRect(sx, top, 16, bot - top); ctx.restore();
      // the screen seen from the front
      const A = G.area, R0 = Math.min(64, A.w * .12, A.h * .16), cx = A.x + A.w - R0 - 18, cy = A.y + R0 + 34;
      if (A.w > 420) {
        rrect(ctx, cx - R0 - 10, cy - R0 - 28, 2 * R0 + 20, 2 * R0 + 40, 10, C.card, C.line, 2);
        txt(ctx, 'ეკრანი წინიდან', cx, cy - R0 - 14, { align: 'center', font: F12 });
        for (let k = R0; k > 0; k--) { const f = lit(p, k / R0 * ym); ctx.fillStyle = `rgb(${lc.map((c, i) => Math.round(dc[i] + (c - dc[i]) * f)).join()})`; ctx.beginPath(); ctx.arc(cx, cy, k, 0, 7); ctx.fill(); }
      }
      // labels
      G.text('წყარო', 0, -Math.max(Rs, 2), { dy: 18, align: 'center', font: F12, color: C.soft });
      G.text('სხეული', a, -r, { dy: 18, align: 'center', font: F12, color: C.soft });
      G.text('ეკრანი', Ls, -ym, { dy: 14, align: 'center', font: F12, color: C.soft });
      if (e.u > 0) G.text('ჩრდილი', Ls, 0, { dx: -10, align: 'right', font: F13, bg: C.hl, color: C.onHl });
      else if (Rs > 0) G.text('სრული ჩრდილი ეკრანამდე არ აღწევს', Ls, 0, { dx: -10, align: 'right', font: F13, bg: C.hl, color: C.onHl });
      if (Rs > 0 && e.pn < ym) G.text('ნახევარჩრდილი', Ls, (Math.max(e.u, 0) + e.pn) / 2, { dx: -10, align: 'right', font: F12, color: C.ink });
    },
    readouts(s, p) {
      const e = edges(p), rows = [['R_ჩრდ', e.u > 0 ? fmt(e.u, 2) : '0', 'სმ']];
      if (srcR(p) > 0) rows.push(['R_ნახ', fmt(e.pn, 2), 'სმ']);
      rows.push(['a', fmt(objA(p), 1), 'სმ'], ['L', fmt(p.Ls, 1), 'სმ']);
      return rows;
    },
    formula(p) {
      const Rs = srcR(p), a = objA(p);
      if (!Rs) return `მსგავსი სამკუთხედებიდან: R = r·L/a = ${fmt(p.r)} · ${fmt(p.Ls)} / ${fmt(a)} = ${fmt(p.r * p.Ls / a, 2)} სმ`;
      return `ჩრდილი: R = R_წ + (r − R_წ)·L/a;  ნახევარჩრდილი: R = (r + R_წ)·L/a − R_წ`;
    },
    pointer: {
      hover(w, s, p, app) { const t = 14 / app.G.s; if (Math.hypot(w.x - objA(p), w.y) < p.r + t) return 'ew-resize'; if (Math.abs(w.x - p.Ls) < t) return 'ew-resize'; return ''; },
      down(w, s, p, app) { const t = 14 / app.G.s; app.data.grab = Math.hypot(w.x - objA(p), w.y) < p.r + t ? 'a' : Math.abs(w.x - p.Ls) < t ? 'Ls' : null; return !!app.data.grab; },
      move(w, s, p, app) {
        if (app.data.grab === 'a') app.setParam('a', Math.round(clamp(w.x, 5, p.Ls - 3)));
        else if (app.data.grab === 'Ls') { app.setParam('Ls', Math.round(clamp(w.x, 20, 100))); if (p.a > p.Ls - 3) app.setParam('a', p.Ls - 3); }
      },
    },
  });
})();
