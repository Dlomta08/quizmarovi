/* Physics lab: light quanta, the atom and the nucleus (see lab.js for the shape of a simulation). Energies in
   electronvolts (ევ), wavelengths in nm. These scenes are drawn in pixels inside G.area. Uses Lab.px. */
(function () {
  'use strict';
  const L = window.Lab, { fmt, clamp } = L, reg = L.register;
  const { txt, rrect, seg, dot, batterySym, meter } = L.px;
  const FONT = '"Noto Sans Georgian", sans-serif', F13 = `600 13px ${FONT}`, F12 = `500 12px ${FONT}`, F11 = `500 11px ${FONT}`;
  const ANY = () => ({ x0: 0, x1: 1, y0: 0, y1: 1 });
  const HC = 1239.84;   // h·c in eV·nm: E = HC/λ
  // the colour of light of wavelength nm; ultraviolet and infrared get a faint violet / dark red so they still show
  function lightRGB(nm) {
    if (nm < 380) return [150, 90, 230]; if (nm > 750) return [150, 40, 40];
    let r = 0, g = 0, b = 0;
    if (nm < 440) { r = (440 - nm) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = (510 - nm) / 20; }
    else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = (645 - nm) / 65; } else r = 1;
    return [r, g, b].map(v => Math.round(255 * clamp(v, 0, 1)));
  }
  const lightCol = (nm, a = 1) => `rgba(${lightRGB(nm).join()},${a})`;
  const band = nm => nm < 380 ? 'ულტრაიისფერი' : nm > 750 ? 'ინფრაწითელი' : 'ხილული';
  // a little wave packet (a photon) from (x, y) along angle ang, len px long
  function photon(ctx, x, y, ang, len, color, phase = 0) {
    const c = Math.cos(ang), s = Math.sin(ang); ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.beginPath();
    for (let k = 0; k <= 24; k++) { const u = k / 24 * len, w = Math.sin(u / len * Math.PI) * 5 * Math.sin(u * .55 + phase); const px = x + c * u - s * w, py = y + s * u + c * w; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.stroke(); ctx.beginPath(); const hx = x + c * len, hy = y + s * len; ctx.moveTo(hx, hy); ctx.lineTo(hx - c * 7 - s * 4, hy - s * 7 + c * 4); ctx.lineTo(hx - c * 7 + s * 4, hy - s * 7 - c * 4); ctx.fillStyle = color; ctx.fill(); ctx.restore();
  }

  /* =====================================================================================================
     1. the photoelectric effect
     ===================================================================================================== */
  const METALS = [['1.9', 'ცეზიუმი (1,9 ევ)'], ['2.3', 'ნატრიუმი (2,3 ევ)'], ['4.2', 'თუთია (4,2 ევ)'], ['4.7', 'სპილენძი (4,7 ევ)'], ['5.3', 'პლატინა (5,3 ევ)']];
  // photon energy, the largest kinetic energy, the stopping voltage, the current (μA) at voltage U
  function photo(p, U = p.U) {
    const E = HC / p.lam, A = +p.A, Ek = Math.max(0, E - A), Is = E > A ? 8 * p.I / 100 : 0;
    // electrons leave with energies spread evenly between 0 and Ek; with no accelerating voltage some miss the anode
    const f = U >= 0 ? 1 - .6 * Math.exp(-U / .8) : Ek > 0 ? .4 * Math.max(0, 1 - -U / Ek) : 0;
    return { E, A, Ek, Us: Ek, Is, cur: Is * f, red: HC / A };
  }
  reg('photoeffect', {
    topics: ['photoeffect'],
    lead: 'სინათლე ფოტონებად — ენერგიის ულუფებად — შთაინთქმება, თითოეულის ენერგიაა E = hν = hc/λ. ფოტონი ლითონიდან ერთ ელექტრონს ამოგლეჯს, თუ hν მეტია გამოსვლის მუშაობაზე A: hν = A + Eₖ. ამიტომ ფოტოეფექტი იწყება წითელი საზღვრიდან ν₀ = A/h, ელექტრონების ენერგია სიხშირეზეა დამოკიდებული, მათი რაოდენობა (დენი) — სინათლის ინტენსივობაზე.',
    try: 'ჩართე ძალიან ძლიერი წითელი სინათლე ცეზიუმზე და თუთიაზე: სად ამოდის ელექტრონები? დააჭირე „ვოლტამპერული მახასიათებელი" და ნახე, რა ძაბვაზე წყდება დენი; შემდეგ შეამცირე λ და გაიმეორე.',
    params: [
      { id: 'A', ka: 'კათოდის ლითონი', type: 'select', options: METALS, value: '1.9', live: true },
      { id: 'lam', ka: 'სინათლის ტალღის სიგრძე λ', min: 150, max: 750, step: 5, value: 450, unit: 'ნმ', live: true },
      { id: 'I', ka: 'ინტენსივობა', min: 0, max: 100, step: 5, value: 60, unit: '%', live: true },
      { id: 'U', ka: 'ძაბვა ანოდსა და კათოდს შორის U', min: -5, max: 5, step: .05, value: 1, unit: 'ვ', live: true },
    ],
    autoplay: true, dt: 1 / 120,
    create: () => ({ t: 0, el: [], acc: 0, done: false }),
    onLive(app, id) { if (id === 'A' || id === 'I') app.clearRec(); },
    step(s, dt, p, app) {
      s.t += dt;
      if (app.data.sweep) { const U = Math.round(Math.min(5, p.U + dt * 1.2) * 1000) / 1000; app.setParam('U', U); if (U >= 5) app.data.sweep = false; }
      const ph = photo(p);
      if (ph.Is > 0) { s.acc += dt * 30 * p.I / 100; while (s.acc >= 1) { s.acc--; const lostP = p.U < 0 ? .6 : .6 * Math.exp(-p.U / .8); s.el.push({ x: 0, y: Math.random(), E0: Math.random() * ph.Ek, dir: 1, lost: Math.random() < lostP, a: 1 }); } }
      s.el.forEach(e => {
        if (e.lost) { e.x += dt * .25; e.y += (e.y < .5 ? -1 : 1) * dt * .6; e.a -= dt * 1.5; return; }
        const Ek = e.E0 + p.U * e.x; if (Ek <= 0 && e.dir > 0) e.dir = -1;
        e.x += e.dir * dt * Math.max(.06, .35 * Math.sqrt(Math.max(Ek, 0))); if (e.x >= 1) e.a = 0; if (e.x < 0) e.a = 0;
      });
      s.el = s.el.filter(e => e.a > 0 && e.x <= 1);
    },
    view: ANY,
    draw(G, s, p) {
      const C = L.C, ctx = G.ctx, A = G.area, ph = photo(p);
      const w = Math.min(440, A.w - 30), h = Math.min(170, A.h * .36), tx = A.x + (A.w - w) / 2, ty = A.y + Math.max(70, A.h * .2), cx0 = tx + 40, ax0 = tx + w - 40;
      // the glass tube with the cathode (left) and the anode (right)
      rrect(ctx, tx, ty, w, h, h / 2, L.dark ? 'rgba(140,180,255,.06)' : 'rgba(140,180,255,.12)', C.line, 2);
      rrect(ctx, cx0 - 6, ty + 22, 12, h - 44, 3, C.metal, C.line, 2); rrect(ctx, ax0 - 5, ty + 22, 10, h - 44, 3, C.metal, C.line, 2);
      txt(ctx, 'კათოდი', cx0, ty + h + 14, { align: 'center', font: F11, color: C.soft }); txt(ctx, 'ანოდი', ax0, ty + h + 14, { align: 'center', font: F11, color: C.soft });
      // the lamp and its light
      const lx = tx + w * .42, ly = ty - 52, col = lightCol(p.lam), I = p.I / 100;
      if (I > 0) { ctx.save(); ctx.fillStyle = lightCol(p.lam, .1 + .25 * I); ctx.beginPath(); ctx.moveTo(lx - 10, ly + 8); ctx.lineTo(lx + 10, ly + 8); ctx.lineTo(cx0 + 8, ty + h - 26); ctx.lineTo(cx0 + 8, ty + 26); ctx.fill(); ctx.restore();
        const n = Math.round(1 + 4 * I), dx = cx0 + 8 - lx, dy = ty + h / 2 - ly, len = Math.hypot(dx, dy), ang = Math.atan2(dy, dx);
        for (let k = 0; k < n; k++) { const u = ((s.t * .8 + k / n) % 1) * (len - 30); photon(ctx, lx + Math.cos(ang) * u, ly + Math.sin(ang) * u, ang, 26, col, s.t * 9); } }
      rrect(ctx, lx - 22, ly - 18, 44, 26, 8, C.card, C.line, 2); dot(ctx, lx, ly + 8, 7, col, C.line);
      txt(ctx, fmt(p.lam) + ' ნმ · ' + band(p.lam), lx + 30, ly - 6, { font: F12, color: C.soft });
      // electrons
      s.el.forEach(e => { ctx.save(); ctx.globalAlpha = clamp(e.a, 0, 1); dot(ctx, cx0 + 8 + e.x * (ax0 - cx0 - 14), ty + 26 + e.y * (h - 52), 3.6, L.dark ? '#7fb0ff' : '#2f6fd6'); ctx.restore(); });
      // the circuit: a source of adjustable voltage and a microammeter
      const yb = ty + h + (A.h < 460 ? 44 : 70), mx = (cx0 + ax0) / 2;
      seg(ctx, [[cx0, ty + h - 22], [cx0, yb], [mx - 30, yb]], C.ink, 2); seg(ctx, [[ax0, ty + h - 22], [ax0, yb], [mx + 30, yb]], C.ink, 2);
      if (Math.abs(p.U) < 1e-9) seg(ctx, [[mx - 30, yb], [mx + 30, yb]], C.ink, 2);
      else if (p.U > 0) batterySym(ctx, mx - 30, yb, mx + 30, yb); else batterySym(ctx, mx + 30, yb, mx - 30, yb);
      txt(ctx, 'U = ' + fmt(p.U, 2) + ' ვ', mx, yb + 30, { align: 'center', font: F13, bg: C.hl });
      meter(ctx, ax0, (ty + h + yb) / 2 + 6, 15, 'μA');
      txt(ctx, fmt(ph.cur, 2) + ' მკა', ax0 - 22, (ty + h + yb) / 2 + 6, { align: 'right', font: F13 });
      if (ph.E <= ph.A && p.I > 0) txt(ctx, 'hν < A: ელექტრონები არ ამოდის, რაც არ უნდა ძლიერი იყოს სინათლე', A.x + A.w / 2, A.y + A.h - 14, { align: 'center', font: F13, bg: C.hl });
    },
    readouts(s, p) {
      const ph = photo(p);
      return [['E_ფ', fmt(ph.E, 3), 'ევ'], ['A', fmt(ph.A, 2), 'ევ'], ['E_k', fmt(ph.Ek, 3), 'ევ'], ['U_ჩ', fmt(ph.Us, 3), 'ვ'], ['λ_წ', fmt(ph.red, 0), 'ნმ'], ['I', fmt(ph.cur, 3), 'მკა']];
    },
    formula(p) {
      const ph = photo(p);
      return ph.E > ph.A ? `hν = A + Eₖ:  ${fmt(ph.E, 3)} = ${fmt(ph.A, 2)} + ${fmt(ph.Ek, 3)} ევ;  დენი წყდება U = −Eₖ/e = −${fmt(ph.Us, 3)} ვ-ზე`
        : `hν = ${fmt(ph.E, 3)} ევ < A = ${fmt(ph.A, 2)} ევ: წითელი საზღვარია λ₀ = hc/A = ${fmt(ph.red, 0)} ნმ`;
    },
    series: [
      { ka: 'I(U)', unit: 'მკა', x: { ka: 'U', unit: 'ვ', get: (s, p) => p.U, range: () => [-5, 5] }, get: (s, p) => photo(p).cur },
      { ka: 'Eₖ(ν)', unit: 'ევ', x: { ka: 'ν', unit: '10¹⁴ ჰც', get: (s, p) => 2998 / p.lam, range: () => [0, 20] }, get: (s, p) => photo(p).Ek },
    ],
    actions: [{ ka: 'ვოლტამპერული მახასიათებელი', icon: 'fa-chart-line', run(app) { const ph = photo(app.p); app.setParam('U', Math.max(-5, -Math.ceil(ph.Us + .5))); app.clearRec(); app.data.sweep = true; if (!app.playing) app.play(true); } }],
  });

  /* =====================================================================================================
     2. the Bohr model of hydrogen
     ===================================================================================================== */
  const En = n => -13.6 / (n * n), NMAX = 6;
  const SERIES = { 1: 'ლაიმანის', 2: 'ბალმერის', 3: 'პაშენის' };
  function bohrLayout(G) {
    const A = G.area, wide = A.w >= 560, sh = 56, top = A.y + 10, H = A.h - sh - 30;
    const atom = { x: A.x + A.w * (wide ? .3 : .24), y: top + H / 2, R: Math.min(A.w * (wide ? .26 : .22), H / 2 - 10) };
    const dia = { x: A.x + A.w * (wide ? .6 : .62), w: A.w * (wide ? .36 : .3), y: top + 20, h: H - 30 };
    return { atom, dia, spec: { x: A.x + 10, y: A.y + A.h - sh - 4, w: A.w - 20, h: sh } };
  }
  const levelY = (d, n) => d.y + d.h * (-En(n) / 13.6) * .97 + 4;
  const specX = (sp, nm) => sp.x + sp.w * clamp(Math.log(nm / 80) / Math.log(2000 / 80), 0, 1);
  function emit(s, from, to) {
    const E = En(from) - En(to), nm = HC / E; s.out.push({ ang: Math.random() * 2 * Math.PI, r: 0, nm });
    const k = Math.round(nm); s.lines[k] = (s.lines[k] || 0) + 1; s.last = { from, to, E, nm, kind: 'emit' };
  }
  reg('bohr', {
    topics: ['bohr', 'photoeffect'],
    lead: 'ბორის მოდელში ელექტრონი მხოლოდ განსაზღვრულ ორბიტებზე მოძრაობს: rₙ = r₁n², Eₙ = −13,6/n² ევ. ერთი ორბიტიდან მეორეზე გადასვლისას ატომი შთანთქავს ან გამოასხივებს ფოტონს, რომლის ენერგიაც დონეების სხვაობის ტოლია: hν = Eₘ − Eₙ. ამიტომ წყალბადის სპექტრი ცალკეული ხაზებისგან შედგება.',
    try: 'გაუშვი ფოტონი შემთხვევითი ენერგიით: შთაინთქმება? ახლა დააწკაპე დონეზე — ენერგია ზუსტად შეირჩევა. გაზურ განმუხტვაში დააგროვე სპექტრი: რომელი ხაზებია ხილული?',
    params: [
      { id: 'mode', ka: 'ცდა', type: 'select', options: [['photon', 'ფოტონის შთანთქმა'], ['gas', 'აირში განმუხტვა (გამოსხივების სპექტრი)']], value: 'photon' },
      { id: 'E', ka: 'ფოტონის ენერგია', min: .3, max: 15, step: .01, value: 10.2, unit: 'ევ', live: true, show: p => p.mode === 'photon' },
    ],
    autoplay: true, dt: 1 / 60,
    create: () => ({ t: 0, n: 1, wait: 0, inc: null, out: [], lines: {}, last: null, ion: 0, kick: 0, done: false }),
    step(s, dt, p) {
      s.t += dt; s.kick = Math.max(0, s.kick - dt);
      if (s.ion > 0) { s.ion -= dt; if (s.ion <= 0) { s.n = 3 + Math.floor(Math.random() * 3); s.wait = .4; } }
      // an incoming photon reaches the atom after 1 s
      if (s.inc) { s.inc.u += dt; if (s.inc.u >= 1) {
        const E = s.inc.E; let to = 0;
        for (let m = s.n + 1; m <= 30; m++) if (Math.abs(En(m) - En(s.n) - E) < .03) { to = m; break; }
        if (s.ion <= 0 && E >= -En(s.n) - 1e-9) { s.last = { from: s.n, to: Infinity, E, kind: 'ion', Ek: E + En(s.n) }; s.ion = 2.5; s.inc = null; }
        else if (s.ion <= 0 && to) { s.last = { from: s.n, to, E, nm: HC / E, kind: 'abs' }; s.n = to; s.wait = .5 + Math.random() * 1.2; s.inc = null; }
        else { s.inc.miss = true; if (s.inc.u > 2.2) s.inc = null; }
      } }
      // excited: falls to a lower level after a while, sending out a photon
      if (s.n > 1 && s.ion <= 0) { s.wait -= dt; if (s.wait <= 0) { const to = 1 + Math.floor(Math.random() * (s.n - 1)); emit(s, s.n, to); s.n = to; s.wait = .4 + Math.random() * (p.mode === 'gas' ? .4 : 1); } }
      // a discharge: electrons in the gas knock the atom up again and again
      if (p.mode === 'gas' && s.n === 1 && s.ion <= 0) { s.wait -= dt; if (s.wait <= -.25) { s.n = 2 + Math.floor(Math.random() * (NMAX - 1)); s.kick = .3; s.wait = .2 + Math.random() * .4; } }
      s.out.forEach(o => { o.r += dt * 260; }); s.out = s.out.filter(o => o.r < 900);
    },
    view: ANY,
    draw(G, s, p, app) {
      const C = L.C, ctx = G.ctx, A = G.area, { atom, dia, spec } = bohrLayout(G); app.data.lay = { dia };
      // orbits up to n = 5 at their true sizes (r ∝ n²)
      const r1 = atom.R / 25;
      for (let n = 1; n <= 5; n++) { ctx.save(); ctx.strokeStyle = n === s.n && s.ion <= 0 ? C.main : C.ghost; ctx.lineWidth = n === s.n ? 2 : 1.2; ctx.setLineDash(n === s.n ? [] : [4, 4]); ctx.beginPath(); ctx.arc(atom.x, atom.y, r1 * n * n, 0, 7); ctx.stroke(); ctx.restore();
        if (n >= 3 && atom.R > 90) txt(ctx, 'n=' + n, atom.x + r1 * n * n * .72 + 3, atom.y - r1 * n * n * .72 - 6, { font: F11, color: C.soft }); }
      dot(ctx, atom.x, atom.y, 4, C.acc, C.line);
      if (s.kick > 0) { ctx.save(); ctx.globalAlpha = s.kick / .3; dot(ctx, atom.x - atom.R * (1 - s.kick / .3) - 10, atom.y + 30, 4, L.dark ? '#7fb0ff' : '#2f6fd6'); ctx.restore(); }
      if (s.ion > 0) { const u = 2.5 - s.ion; dot(ctx, atom.x + 30 + u * 120, atom.y - 20 - u * 40, 5, L.dark ? '#7fb0ff' : '#2f6fd6', C.line); txt(ctx, 'იონიზაცია', atom.x, atom.y + atom.R * .55, { align: 'center', font: F13, bg: C.hl }); }
      else { const rr = r1 * Math.min(s.n, 5) ** 2, w = 3.2 / Math.min(s.n, 5) ** 1.5, a = s.t * w; dot(ctx, atom.x + rr * Math.cos(a), atom.y - rr * Math.sin(a), 5, L.dark ? '#7fb0ff' : '#2f6fd6', C.line); if (s.n > 5) txt(ctx, 'n = ' + s.n, atom.x, atom.y + atom.R + 4, { align: 'center', font: F12, color: C.soft }); }
      // photons: incoming from the left, outgoing in all directions
      if (s.inc) { const nm = HC / s.inc.E, x = A.x + 4 + (atom.x - 30 - A.x) * Math.min(s.inc.u, 1) + (s.inc.miss ? (s.inc.u - 1) * 300 : 0); photon(ctx, x, atom.y, 0, 30, lightCol(nm), s.t * 12); }
      s.out.forEach(o => { ctx.save(); ctx.globalAlpha = clamp(1 - o.r / 700, 0, 1); photon(ctx, atom.x + Math.cos(o.ang) * (o.r + 10), atom.y + Math.sin(o.ang) * (o.r + 10), o.ang, 30, lightCol(o.nm), s.t * 12); ctx.restore(); });
      // the energy levels
      txt(ctx, 'ენერგიის დონეები, ევ', dia.x, dia.y - 12, { font: F12, color: C.soft });
      seg(ctx, [[dia.x, levelY(dia, 1e9)], [dia.x + dia.w, levelY(dia, 1e9)]], C.ghost, 1.2, [4, 4]);
      txt(ctx, 'n=∞  0', dia.x + dia.w + 4, levelY(dia, 1e9), { font: F11, color: C.soft });
      let lastY = 1e9;
      for (let n = 1; n <= NMAX; n++) {
        const y = levelY(dia, n), cur = n === s.n && s.ion <= 0, hov = app.data.hov === n;
        seg(ctx, [[dia.x, y], [dia.x + dia.w, y]], cur ? C.main : hov ? C.acc : C.ink, cur || hov ? 3 : 1.6);
        if (lastY - y >= 13) { txt(ctx, n + ':  ' + fmt(En(n), 2), dia.x - 6, y, { align: 'right', font: F11, color: C.soft }); lastY = y; }
      }
      if (s.last && s.last.kind !== 'ion') {
        const a = Math.min(s.last.from, s.last.to), b = Math.max(s.last.from, s.last.to), x = dia.x + dia.w * .5, y1 = levelY(dia, b), y2 = levelY(dia, a);
        L.px.arrowPx(ctx, x, s.last.kind === 'abs' ? y2 : y1, 0, s.last.kind === 'abs' ? y1 - y2 : y2 - y1, lightCol(s.last.nm), '', 3);
      }
      // the spectrum collected so far
      rrect(ctx, spec.x, spec.y, spec.w, spec.h - 18, 6, L.dark ? '#111216' : '#1b1c22', C.line, 1.5);
      ctx.save(); ctx.globalAlpha = .18; for (let nm = 380; nm <= 750; nm += 2) { ctx.fillStyle = lightCol(nm); ctx.fillRect(specX(spec, nm), spec.y + 2, specX(spec, nm + 2) - specX(spec, nm) + .5, spec.h - 22); } ctx.restore();
      const mx = Math.max(1, ...Object.values(s.lines));
      Object.entries(s.lines).forEach(([nm, c]) => { ctx.save(); ctx.globalAlpha = .35 + .65 * c / mx; ctx.fillStyle = lightCol(+nm); ctx.fillRect(specX(spec, +nm) - 1.5, spec.y + 3, 3, spec.h - 24); ctx.restore(); });
      [[100, 'ულტრაიისფერი'], [550, 'ხილული'], [1300, 'ინფრაწითელი']].forEach(([nm, l]) => txt(ctx, l, specX(spec, nm), spec.y + spec.h - 7, { align: 'center', font: F11, color: C.soft }));
      txt(ctx, 'სპექტრი', spec.x + 6, spec.y - 9, { font: F12, color: C.soft });
    },
    readouts(s) {
      const rows = [['n', s.ion > 0 ? '∞' : String(s.n), ''], ['E_n', s.ion > 0 ? '0' : fmt(En(s.n), 3), 'ევ'], ['r_n', s.ion > 0 ? '—' : fmt(.0529 * s.n * s.n, 4), 'ნმ']];
      if (s.last && s.last.kind !== 'ion') rows.push(['E_ფ', fmt(s.last.E, 3), 'ევ'], ['λ', fmt(s.last.nm, 1), 'ნმ']);
      return rows;
    },
    formula(p, s) {
      const l = s && s.last;
      if (!l) return 'Eₙ = −13,6/n² ევ,  rₙ = r₁n²,  hν = Eₘ − Eₙ';
      if (l.kind === 'ion') return `E_ფ = ${fmt(l.E, 2)} ევ > ${fmt(-En(l.from), 2)} ევ — ელექტრონი ატომს მოსწყდა, Eₖ = ${fmt(l.Ek, 2)} ევ`;
      const [hi, lo] = l.kind === 'abs' ? [l.to, l.from] : [l.from, l.to];
      return `${l.kind === 'abs' ? 'შთანთქმა' : 'გამოსხივება'} ${hi} ↔ ${lo}: hν = ${fmt(En(hi), 3)} − (${fmt(En(lo), 3)}) = ${fmt(l.E, 3)} ევ, λ = ${fmt(l.nm, 1)} ნმ` + (SERIES[lo] ? ` (${SERIES[lo]} სერია)` : '');
    },
    actions: [
      { ka: 'გაუშვი ფოტონი', icon: 'fa-bolt', show: p => p.mode === 'photon', run(app) { if (!app.s.inc) app.s.inc = { E: app.p.E, u: 0 }; if (!app.playing) app.play(true); } },
      { ka: 'სპექტრის გასუფთავება', icon: 'fa-eraser', run(app) { app.s.lines = {}; } },
    ],
    pointer: {
      hover(w, s, p, app) {
        const d = app.data.lay && app.data.lay.dia; if (!d || p.mode !== 'photon') return '';
        const X = app.G.X(w.x), Y = app.G.Y(w.y); app.data.hov = 0;
        if (X < d.x - 10 || X > d.x + d.w + 10) return '';
        for (let n = s.n + 1; n <= NMAX; n++) if (Math.abs(Y - levelY(d, n)) < 6) { app.data.hov = n; return 'pointer'; }
        return '';
      },
      down(w, s, p, app) {
        if (!this.hover(w, s, p, app)) return false;
        const m = app.data.hov; app.setParam('E', Math.round((En(m) - En(s.n)) * 100) / 100); if (!s.inc) s.inc = { E: En(m) - En(s.n), u: 0 }; if (!app.playing) app.play(true); return true;
      },
      leave(app) { app.data.hov = 0; },
    },
  });

  /* =====================================================================================================
     3. radioactive decay and the half-life
     ===================================================================================================== */
  const ISO = {
    c14: { ka: 'ნახშირბადი-14', T: 5730, unit: 'წ', kind: 'β', eq: '¹⁴₆C → ¹⁴₇N + ⁰₋₁e', p: 'C', d: 'N' },
    i131: { ka: 'იოდი-131', T: 8.02, unit: 'დღ', kind: 'β', eq: '¹³¹₅₃I → ¹³¹₅₄Xe + ⁰₋₁e', p: 'I', d: 'Xe' },
    rn222: { ka: 'რადონი-222', T: 3.82, unit: 'დღ', kind: 'α', eq: '²²²₈₆Rn → ²¹⁸₈₄Po + ⁴₂He', p: 'Rn', d: 'Po' },
    po210: { ka: 'პოლონიუმი-210', T: 138, unit: 'დღ', kind: 'α', eq: '²¹⁰₈₄Po → ²⁰⁶₈₂Pb + ⁴₂He', p: 'Po', d: 'Pb' },
    u238: { ka: 'ურანი-238', T: 4.47, unit: 'მლრდ წ', kind: 'α', eq: '²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He', p: 'U', d: 'Th' },
  };
  const iso = p => ISO[p.iso] || ISO.c14;
  reg('decay', {
    topics: ['radioactivity', 'half-life', 'nucleus'],
    lead: 'რადიოაქტიური ბირთვი თავისით იშლება და სხვა ელემენტის ბირთვად იქცევა (α-დაშლისას გამოდის ჰელიუმის ბირთვი, β-დაშლისას — ელექტრონი). წინასწარ ვერ ვიტყვით, რომელი ბირთვი როდის დაიშლება, მაგრამ T ნახევარდაშლის პერიოდში ბირთვების ნახევარი იშლება: N = N₀·2^(−t/T).',
    try: 'შეადარე 100 და 1600 ბირთვი: რომელ შემთხვევაში მიჰყვება მრუდი ფორმულას უკეთ? თვალი ადევნე ერთ ბირთვს: შეგიძლია გამოიცნო, როდის დაიშლება?',
    params: [
      { id: 'iso', ka: 'იზოტოპი', type: 'select', options: Object.entries(ISO).map(([k, v]) => [k, `${v.ka} (T = ${fmt(v.T)} ${v.unit})`]), value: 'c14' },
      { id: 'N0', ka: 'ბირთვების რიცხვი N₀', type: 'select', options: [['100', '100'], ['400', '400'], ['1600', '1600']], value: '400' },
    ],
    autoplay: true,
    dt: p => iso(p).T / 400, timeScale: p => iso(p).T / 4, tEnd: p => 5 * iso(p).T,
    create(p) { const N = +p.N0; return { t: 0, N, alive: new Uint8Array(N).fill(1), when: new Float64Array(N).fill(-1), parts: [], done: false }; },
    step(s, dt, p) {
      const T = iso(p).T, q = 1 - Math.pow(2, -dt / T);
      for (let i = 0; i < s.alive.length; i++) if (s.alive[i] && Math.random() < q) { s.alive[i] = 0; s.when[i] = s.t; s.N--; if (s.parts.length < 60) s.parts.push({ i, t: s.t, ang: Math.random() * 2 * Math.PI }); }
      s.t += dt; s.parts = s.parts.filter(o => s.t - o.t < T * .3);
      if (s.t >= 6 * T || s.N === 0) s.done = true;
    },
    view: ANY,
    draw(G, s, p) {
      const C = L.C, ctx = G.ctx, A = G.area, I = iso(p), n = s.alive.length, side = Math.round(Math.sqrt(n));
      const size = Math.min(A.w - 20, A.h - 90, 440), cell = size / side, x0 = A.x + (A.w - size) / 2, y0 = A.y + 30;
      const pc = L.dark ? '#ff9f6e' : '#e0663a', dc = L.dark ? '#5b6070' : '#c4c8d0';
      for (let i = 0; i < n; i++) {
        const x = x0 + (i % side + .5) * cell, y = y0 + (Math.floor(i / side) + .5) * cell, fresh = !s.alive[i] && s.t - s.when[i] < I.T * .15;
        dot(ctx, x, y, cell * .38, s.alive[i] ? pc : fresh ? C.hl : dc, cell > 9 ? C.line : null);
      }
      // what flies out: α = a helium nucleus, β = an electron
      s.parts.forEach(o => {
        const x = x0 + (o.i % side + .5) * cell, y = y0 + (Math.floor(o.i / side) + .5) * cell, r = (s.t - o.t) / (I.T * .3) * 60;
        ctx.save(); ctx.globalAlpha = 1 - r / 60;
        if (I.kind === 'α') { dot(ctx, x + Math.cos(o.ang) * r, y + Math.sin(o.ang) * r, 4, C.acc); dot(ctx, x + Math.cos(o.ang) * r + 4, y + Math.sin(o.ang) * r, 4, C.vel); }
        else dot(ctx, x + Math.cos(o.ang) * r * 1.4, y + Math.sin(o.ang) * r * 1.4, 2.6, C.vel);
        ctx.restore();
      });
      txt(ctx, I.eq + '   (' + I.kind + '-დაშლა)', A.x + A.w / 2, y0 - 16, { align: 'center', font: F13 });
      const ly = y0 + size + 18, two = size < 380, lx2 = two ? x0 : x0 + size / 2, ly2 = two ? ly + 20 : ly;
      dot(ctx, x0 + 8, ly, 6, pc, C.line); txt(ctx, I.p + ' — ჯერ არ დაშლილა', x0 + 20, ly, { font: F12 });
      dot(ctx, lx2 + 8, ly2, 6, dc, C.line); txt(ctx, I.d + ' — დაშლის შემდეგ', lx2 + 20, ly2, { font: F12 });
    },
    readouts(s, p) {
      const I = iso(p), N0 = +p.N0;
      return [['t', fmt(s.t, I.T < 20 ? 2 : 0), I.unit], ['t/T', fmt(s.t / I.T, 2), ''], ['N', String(s.N), ''], ['N_ფორმ', fmt(N0 * Math.pow(2, -s.t / I.T), 1), '']];
    },
    formula(p, s) { const I = iso(p), N0 = +p.N0, t = s ? s.t : 0; return `N = N₀·2^(−t/T) = ${N0}·2^(−${fmt(t / I.T, 2)}) ≈ ${fmt(N0 * Math.pow(2, -t / I.T), 1)}`; },
    series: p => [{ ka: 'N(t)', unit: '', tUnit: iso(p).unit, lines: [{ ka: 'N', get: s => s.N, color: 'acc' }, { ka: 'N₀·2^(−t/T)', get: (s, p) => +p.N0 * Math.pow(2, -s.t / iso(p).T), color: 'vel' }] }],
  });
})();
