/* Physics lab (lab.html): one full-screen page, many small simulations (look like the board: the experiment fills the
   window, cards float on it). This file is the engine; the simulations live in lab-<area>.js and register themselves
   with Lab.register(id, def) before the page starts (all scripts are deferred, this one first).

   A simulation def:
     topics, lead, try          physics-tags topic ids; a short description; a "try this" line
     params: [...]              { id, ka, min, max, step, value, unit } slider | { type: 'select', options: [[value, label]] }
                                | { type: 'check' }; live: true = changing it doesn't restart; show: p => bool hides it
     create(p) → s              the state (must have s.t); step(s, dt, p) advances it, s.done = true stops the clock
     dt, timeScale              integration step (default 1 ms) and sim-seconds per real second at 1× (default 1); either may be p => number
     view(p, s, app) → {x0,x1,y0,y1}   world rectangle (metres, y up) fitted 1:1 into the free part of the canvas
     draw(G, s, p, app)         G = drawing helper (world coordinates), Lab.C = colours of the current theme
     readouts(s, p) → [[symbol, value, unit]]   symbol "v_x" = v with subscript x
     formula(p, s) → string     one line of the law with the numbers
     series: [{ ka, unit, lines: [{ ka, get, color }] | get, window?, x?: { ka, unit, get, range? }, range?, zero?, tScale?, tUnit? }]
                                graph tabs (or p => tabs); window = seconds kept in view (running sims); x = plot against x
                                instead of t; range = p => [lo, hi] always shown; zero: false = don't force 0 into view
     tEnd(p)                    expected end time, for the graph axis
     actions: [{ ka, icon, run(app), show? }]   buttons under the parameters (show: (p, app) => bool)
     tools: [{ id, ka, icon }]  a tool palette above the parameters (app.tool = the chosen id, the first by default;
                                app.setTool(id); onTool(app, id) is called on a change); show: (p, app) => bool can
                                read app (e.g. the selected element) and app.showParams() re-applies it
     key(key, app) → true       a key press the simulation handled (Delete, Escape…)
     pointer: { down(w, s, p, app) → truthy to grab, move(w, ...), up(...), hover(w, ...) → true | css cursor }   w = world point {x, y}
   Only the last parameters per simulation are kept (localStorage lab:<id>). */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  /* ---------- the catalogue: every planned simulation; the registered ones are built */
  const AREAS = [
    ['mechanics', 'მექანიკა'], ['thermal', 'სითბო და მოლეკულური ფიზიკა'], ['electricity', 'ელექტროობა'],
    ['magnetism', 'მაგნეტიზმი'], ['oscillations', 'რხევები და ტალღები'], ['optics', 'ოპტიკა'], ['modern', 'ატომი და ბირთვი'],
  ];
  const CATALOG = [
    ['free-fall', 'mechanics', 'თავისუფალი ვარდნა', 'fa-arrow-down'],
    ['projectile', 'mechanics', 'გასროლილი სხეული', 'fa-bullseye'],
    ['two-cars', 'mechanics', 'ორი მანქანა: მოძრაობის გრაფიკები', 'fa-car-side'],
    ['river', 'mechanics', 'ნავი მდინარეზე', 'fa-water'],
    ['circular', 'mechanics', 'მოძრაობა წრეწირზე, ღვედური გადაცემა', 'fa-gear'],
    ['incline', 'mechanics', 'ძელაკი დახრილ სიბრტყეზე', 'fa-stairs'],
    ['connected', 'mechanics', 'გადაბმული სხეულები', 'fa-link'],
    ['springs', 'mechanics', 'ზამბარები, ჰუკის კანონი', 'fa-wave-square'],
    ['elevator', 'mechanics', 'ლიფტი: წონა და უწონობა', 'fa-elevator'],
    ['coaster', 'mechanics', 'მკვდარი მარყუჟი: ენერგია', 'fa-route'],
    ['collisions', 'mechanics', 'დაჯახებები', 'fa-arrows-left-right-to-line'],
    ['orbits', 'mechanics', 'თანამგზავრი და ორბიტები', 'fa-earth-europe'],
    ['lever', 'mechanics', 'ბერკეტი და ძალის მომენტი', 'fa-scale-balanced'],
    ['pulleys', 'mechanics', 'ჭოჭონაქები და მარტივი მექანიზმები', 'fa-circle-nodes'],
    ['buoyancy', 'mechanics', 'ამომგდები ძალა', 'fa-ship'],
    ['flow', 'mechanics', 'სითხის დინება', 'fa-faucet-drip'],
    ['rolling', 'mechanics', 'გორვა და ბრუნვა', 'fa-circle-half-stroke'],
    ['calorimeter', 'thermal', 'კალორიმეტრი', 'fa-temperature-half'],
    ['gas', 'thermal', 'აირი დგუშის ქვეშ', 'fa-wind'],
    ['heat-engine', 'thermal', 'სითბური ძრავის ციკლი', 'fa-fire'],
    ['expansion', 'thermal', 'სითბური გაფართოება', 'fa-ruler-horizontal'],
    ['charges', 'electricity', 'მუხტები და ველი', 'fa-plus-minus'],
    ['capacitor', 'electricity', 'კონდენსატორი', 'fa-grip-lines-vertical'],
    ['circuit', 'electricity', 'ელექტრული წრედი', 'fa-bolt'],
    ['wire', 'electricity', 'გამტარის წინაღობა', 'fa-minus'],
    ['electroscope', 'electricity', 'ელექტრიზაცია, ელექტროსკოპი', 'fa-hand-sparkles'],
    ['mag-field', 'magnetism', 'დენის მაგნიტური ველი', 'fa-magnet'],
    ['lorentz', 'magnetism', 'მუხტი მაგნიტურ ველში', 'fa-spinner'],
    ['motor', 'magnetism', 'ამპერის ძალა, ძრავა', 'fa-fan'],
    ['induction', 'magnetism', 'ელექტრომაგნიტური ინდუქცია', 'fa-arrows-rotate'],
    ['oscillator', 'oscillations', 'ქანქარა და ზამბარა', 'fa-clock'],
    ['string-waves', 'oscillations', 'ტალღები თოკზე', 'fa-water'],
    ['interference', 'oscillations', 'ინტერფერენცია', 'fa-circle-dot'],
    ['doppler', 'oscillations', 'დოპლერის ეფექტი', 'fa-truck-medical'],
    ['lc', 'oscillations', 'რხევითი კონტური', 'fa-rotate'],
    ['ac', 'oscillations', 'ცვლადი დენის წრედი', 'fa-wave-square'],
    ['transformer', 'oscillations', 'ტრანსფორმატორი', 'fa-plug'],
    ['lens', 'optics', 'ლინზები და სარკეები', 'fa-magnifying-glass'],
    ['refraction', 'optics', 'არეკვლა და გარდატეხა', 'fa-lightbulb'],
    ['shadow', 'optics', 'ჩრდილი და ნახევარჩრდილი', 'fa-circle-half-stroke'],
    ['photoeffect', 'modern', 'ფოტოეფექტი', 'fa-sun'],
    ['bohr', 'modern', 'ბორის ატომი', 'fa-atom'],
    ['decay', 'modern', 'რადიოაქტიური დაშლა', 'fa-radiation'],
  ].map(([id, area, ka, icon]) => ({ id, area, ka, icon }));

  /* ---------- numbers: Georgian decimal comma, nice axis steps */
  const fmt = (x, d = 2) => {
    if (x == null || !isFinite(x)) return '—';
    const a = Math.abs(x);
    const digits = a >= 100 ? 0 : a >= 10 ? Math.min(d, 1) : a > 0 && a < .1 ? d + 1 : d;
    let s = x.toFixed(digits);
    if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
    if (s === '-0') s = '0';
    return s.replace('.', ',').replace('-', '−');
  };
  // exactly d decimals (fmt drops them on big numbers): 999,84
  const fix = (x, d) => isFinite(x) ? x.toFixed(d).replace('.', ',').replace('-', '−') : '—';
  // an axis label for a tick step: as many decimals as the step needs
  const tick = (v, step) => Math.abs(v) < step * 1e-6 ? '0' : step >= 1 && Math.abs(v) >= 100 ? fmt(v) : fix(v, Math.max(0, Math.ceil(-Math.log10(step) - 1e-9)));
  function niceStep(range, ticks) {
    const raw = range / Math.max(1, ticks), p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p;
    return (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * p;
  }
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const DEG = Math.PI / 180;

  /* ---------- colours: site tokens + a fixed palette for the physics (one per theme) */
  const Lab = { sims: {}, fmt, fix, tick, niceStep, clamp, DEG, C: {} };
  Lab.register = (id, def) => { Lab.sims[id] = def; };
  function readColors() {
    const cs = getComputedStyle(document.documentElement), v = n => cs.getPropertyValue(n).trim();
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    Lab.dark = dark;
    Lab.C = {
      ink: v('--text-primary') || '#25272e', soft: v('--text-secondary') || '#62666f', line: v('--line') || '#25272e',
      card: v('--card-bg') || '#fff', paper: v('--paper') || '#fbfaf3', main: v('--primary-color') || '#1f7a4d', hl: v('--hl') || '#ffe45e',
      onHl: '#25272e', ok: dark ? '#7fd6a0' : '#2fa35a',
      grid: dark ? 'rgba(255,255,255,.07)' : 'rgba(70,130,190,.16)',
      vel: dark ? '#8fb3ff' : '#2c62c9', acc: dark ? '#ff9a8c' : '#d23a2c', force: dark ? '#d3a6ff' : '#8a4fd0',
      ball: dark ? '#ff9f6e' : '#e0663a', ball2: dark ? '#7fd0e0' : '#2a8ca0',
      ground: dark ? '#6b5d4a' : '#b9a27f', earth: dark ? '#3a3226' : '#e9dcc3',
      water: dark ? 'rgba(90,150,230,.35)' : 'rgba(80,150,230,.28)', waterLine: dark ? '#7fb0ff' : '#3a7fd6',
      metal: dark ? '#8a8f99' : '#9aa1ad', wood: dark ? '#8a6a45' : '#d9b07a', block: dark ? '#5b6fb0' : '#9db4ec',
      ghost: dark ? 'rgba(243,238,228,.35)' : 'rgba(37,39,46,.3)',
      series: dark ? ['#86dcae', '#ff9a8c', '#8fb3ff', '#d3a6ff', '#ffc560'] : ['#1f7a4d', '#d23a2c', '#2c62c9', '#8a4fd0', '#c98a00'],
    };
  }

  /* ---------- G: drawing in world coordinates (metres, y up) on the stage canvas */
  function makeG(ctx, box, world) {
    const C = Lab.C;
    const s = Math.min(box.w / (world.x1 - world.x0), box.h / (world.y1 - world.y0));
    const ox = box.x + (box.w - (world.x1 - world.x0) * s) / 2 - world.x0 * s;
    const oy = box.y + box.h - (box.h - (world.y1 - world.y0) * s) / 2 + world.y0 * s;
    const FONT = '"Noto Sans Georgian", sans-serif', MATH = '"Cambria Math", "Times New Roman", serif';
    const G = {
      ctx, s, area: box, FONT, MATH,   // area = the free part of the canvas, in pixels
      X: x => ox + x * s, Y: y => oy - y * s,
      wx: px => (px - ox) / s, wy: py => (oy - py) / s,
      vis: () => ({ x0: (0 - ox) / s, x1: (ctx.canvas.clientWidth - ox) / s, y0: (oy - ctx.canvas.clientHeight) / s, y1: oy / s }),
      line(x1, y1, x2, y2, color, w = 2, dash) {
        ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
        ctx.beginPath(); ctx.moveTo(G.X(x1), G.Y(y1)); ctx.lineTo(G.X(x2), G.Y(y2)); ctx.stroke(); ctx.restore();
      },
      path(pts, color, w = 2, dash, close, fill) {
        if (pts.length < 2) return;
        ctx.save(); ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
        ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(G.X(p[0]), G.Y(p[1])) : ctx.moveTo(G.X(p[0]), G.Y(p[1])));
        if (close) ctx.closePath();
        if (fill) { ctx.fillStyle = fill; ctx.fill(); }
        if (color) { ctx.strokeStyle = color; ctx.stroke(); }
        ctx.restore();
      },
      poly(pts, fill, stroke, w = 2) { G.path(pts, stroke, w, null, true, fill); },
      circle(x, y, r, stroke, fill, w = 2, dash) {   // r in metres
        ctx.save(); ctx.beginPath(); ctx.arc(G.X(x), G.Y(y), Math.max(.5, r * s), 0, 7); if (dash) ctx.setLineDash(dash);
        if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = w; ctx.stroke(); } ctx.restore();
      },
      // arrow from a world point; dxPx/dyPx in pixels (y up), so vectors keep a readable size whatever the zoom
      arrow(x, y, dxPx, dyPx, color, label, w = 3) {
        const len = Math.hypot(dxPx, dyPx); if (len < 2) return;
        const px = G.X(x), py = G.Y(y), ex = px + dxPx, ey = py - dyPx, ux = dxPx / len, uy = -dyPx / len, hs = Math.min(12, len * .5);
        ctx.save(); ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(ex - ux * hs * .7, ey - uy * hs * .7); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - ux * hs - uy * hs * .5, ey - uy * hs + ux * hs * .5); ctx.lineTo(ex - ux * hs + uy * hs * .5, ey - uy * hs - ux * hs * .5); ctx.closePath(); ctx.fill();
        ctx.restore();
        if (label) G.label(label, ex + ux * 10 + (Math.abs(uy) > .8 ? 6 : 0) - (ux < -.5 ? 14 : 0), ey + uy * 10 + (Math.abs(ux) > .8 ? -11 : 0), color);
      },
      // a physics symbol at pixel x, y: "v_x" → v with subscript x
      label(str, px, py, color, size = 16) {
        const [b, sub] = str.split('_');
        ctx.save(); ctx.fillStyle = color || C.ink; ctx.textBaseline = 'middle';
        ctx.font = `italic 600 ${size}px ${MATH}`; ctx.fillText(b, px, py);
        if (sub) { const w = ctx.measureText(b).width; ctx.font = `italic 600 ${Math.round(size * .7)}px ${MATH}`; ctx.fillText(sub, px + w + 1, py + size * .32); }
        ctx.restore();
      },
      ball(x, y, rPx, color, alpha = 1) {
        ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.strokeStyle = C.line; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(G.X(x), G.Y(y), rPx, 0, 7); ctx.fill(); if (alpha > .9) ctx.stroke(); ctx.restore();
      },
      text(str, x, y, opt = {}) {
        ctx.save(); ctx.fillStyle = opt.color || C.ink; ctx.font = opt.font || `500 13px ${FONT}`;
        ctx.textAlign = opt.align || 'left'; ctx.textBaseline = opt.base || 'middle';
        const px = (opt.px ? x : G.X(x)) + (opt.dx || 0), py = (opt.px ? y : G.Y(y)) + (opt.dy || 0);
        if (opt.bg) {
          const m = ctx.measureText(str), w = m.width + 12, h = 22, l = opt.align === 'center' ? px - w / 2 : opt.align === 'right' ? px - w + 6 : px - 6;
          ctx.fillStyle = opt.bg; ctx.beginPath(); ctx.roundRect(l, py - h / 2, w, h, 6); ctx.fill(); ctx.fillStyle = opt.fg || opt.color || C.ink;
        }
        ctx.fillText(str, px, py); ctx.restore();
      },
      tag(str, x, y, opt = {}) { G.text(str, x, y, { bg: C.hl, color: C.onHl, font: `600 13px ${FONT}`, ...opt }); },
      // ground: earth band below y (at most 90 px deep) with hatching
      ground(x0, x1, y = 0) {
        const v = G.vis(); x0 = Math.max(x0, v.x0); x1 = Math.min(x1, v.x1);
        const l = G.X(x0), r = G.X(x1), top = G.Y(y), bot = Math.min(ctx.canvas.clientHeight, top + 90);
        ctx.save(); ctx.fillStyle = C.earth; ctx.fillRect(l, top, r - l, bot - top);
        ctx.strokeStyle = C.ground; ctx.lineWidth = 1.5; ctx.beginPath();
        for (let x = l - 40; x < r; x += 14) { ctx.moveTo(x, top + 18); ctx.lineTo(x + 14, top + 4); }
        ctx.stroke(); ctx.strokeStyle = C.line; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(l, top); ctx.lineTo(r, top); ctx.stroke(); ctx.restore();
      },
      // a hatched wall/ceiling line from (x1,y1) to (x2,y2), hatching on the left side of the direction
      wall(x1, y1, x2, y2) {
        const a = G.X(x1), b = G.Y(y1), c = G.X(x2), d = G.Y(y2), L = Math.hypot(c - a, d - b), ux = (c - a) / L, uy = (d - b) / L;
        ctx.save(); ctx.strokeStyle = C.soft; ctx.lineWidth = 1.3; ctx.beginPath();
        for (let t = 6; t < L; t += 11) { const px = a + ux * t, py = b + uy * t; ctx.moveTo(px, py); ctx.lineTo(px + uy * 9 - ux * 7, py - ux * 9 - uy * 7); }
        ctx.stroke(); ctx.strokeStyle = C.line; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); ctx.restore();
      },
      cliff(x0, x1, y1) {
        const l = G.X(x0), r = G.X(x1), top = G.Y(y1), bot = G.Y(0);
        ctx.save(); ctx.fillStyle = C.earth; ctx.strokeStyle = C.line; ctx.lineWidth = 2;
        ctx.fillRect(l, top, r - l, bot - top); ctx.strokeRect(l, top, r - l, bot - top);
        ctx.strokeStyle = C.ground; ctx.lineWidth = 1.2; ctx.beginPath();
        for (let y = top + 16; y < bot - 4; y += 16) { ctx.moveTo(l + 2, y); ctx.lineTo(r - 2, y); }
        ctx.stroke(); ctx.restore();
      },
      // a box centred at (x, y) in metres, turned by angle (radians), with an optional label
      box(x, y, w, h, angle, fill, label) {
        ctx.save(); ctx.translate(G.X(x), G.Y(y)); ctx.rotate(-(angle || 0));
        ctx.fillStyle = fill || C.block; ctx.strokeStyle = C.line; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(-w * s / 2, -h * s / 2, w * s, h * s, 4); ctx.fill(); ctx.stroke();
        if (label) { ctx.fillStyle = '#25272e'; ctx.font = `700 ${Math.max(11, Math.min(15, h * s * .35))}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, 0, 1); }
        ctx.restore();
      },
      // a zig-zag spring between two world points
      spring(x1, y1, x2, y2, coils = 10, widthPx = 12, color) {
        const a = G.X(x1), b = G.Y(y1), c = G.X(x2), d = G.Y(y2), L = Math.hypot(c - a, d - b); if (L < 1) return;
        const ux = (c - a) / L, uy = (d - b) / L, nx = -uy, ny = ux, end = Math.min(10, L * .15);
        ctx.save(); ctx.strokeStyle = color || C.ink; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(a, b);
        ctx.lineTo(a + ux * end, b + uy * end);
        const n = coils * 2, seg = (L - 2 * end) / n;
        for (let i = 0; i < n; i++) { const t = end + seg * (i + .5), sgn = i % 2 ? -1 : 1; ctx.lineTo(a + ux * t + nx * widthPx * sgn, b + uy * t + ny * widthPx * sgn); }
        ctx.lineTo(c - ux * end, d - uy * end); ctx.lineTo(c, d); ctx.stroke(); ctx.restore();
      },
      // a pulley wheel (radius in metres) with its axle
      wheel(x, y, r, angle = 0, color) {
        G.circle(x, y, r, C.line, color || C.metal, 2);
        const ctx2 = ctx; ctx2.save(); ctx2.strokeStyle = C.line; ctx2.lineWidth = 1.5; ctx2.beginPath();
        for (let i = 0; i < 3; i++) { const a = angle + i * Math.PI * 2 / 3; ctx2.moveTo(G.X(x), G.Y(y)); ctx2.lineTo(G.X(x + Math.cos(a) * r * .85), G.Y(y + Math.sin(a) * r * .85)); }
        ctx2.stroke(); ctx2.restore(); G.ball(x, y, 3.5, C.line);
      },
      // vertical / horizontal scales with ticks
      yScale(x, y0, y1, unit = 'მ') {
        const step = niceStep((y1 - y0), Math.max(2, Math.floor((y1 - y0) * s / 55)));
        G.line(x, y0, x, y1, C.soft, 1.5);
        for (let y = Math.ceil(y0 / step - 1e-9) * step; y <= y1 + 1e-9; y += step) {
          ctx.save(); ctx.strokeStyle = C.soft; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(G.X(x) - 6, G.Y(y)); ctx.lineTo(G.X(x), G.Y(y)); ctx.stroke(); ctx.restore();
          if (Math.abs(y) > 1e-9 || y0 < 0) G.text(fmt(y), x, y, { align: 'right', dx: -10, color: C.soft, font: `500 12px ${FONT}` });
        }
        G.text(unit, x, y1, { align: 'right', dx: -10, dy: -18, color: C.soft, font: `600 12px ${FONT}` });
      },
      xScale(y, x0, x1, unit = 'მ') {
        const step = niceStep((x1 - x0), Math.max(2, Math.floor((x1 - x0) * s / 70)));
        for (let x = Math.ceil(x0 / step - 1e-9) * step; x <= x1 + 1e-9; x += step) {
          ctx.save(); ctx.strokeStyle = C.soft; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(G.X(x), G.Y(y)); ctx.lineTo(G.X(x), G.Y(y) + 6); ctx.stroke(); ctx.restore();
          G.text(fmt(x), x, y, { align: 'center', dy: 16, color: C.soft, font: `500 12px ${FONT}` });
        }
        G.text(unit, x1, y, { align: 'left', dx: 16, dy: 16, color: C.soft, font: `600 12px ${FONT}` });
      },
      // bar chart in pixels: items [{ ka, v, color }], bars grow up from (px, py); max = value of a full bar
      bars(px, py, items, max, hPx = 120, title) {
        const bw = 30, gap = 14, w = items.length * (bw + gap) - gap + 24, hTot = hPx + (title ? 58 : 40);
        ctx.save(); ctx.fillStyle = C.card; ctx.strokeStyle = C.line; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(px - 12, py - hPx - (title ? 30 : 12), w, hTot, 10); ctx.fill(); ctx.stroke();
        if (title) { ctx.fillStyle = C.ink; ctx.font = `700 12px ${FONT}`; ctx.textBaseline = 'middle'; ctx.fillText(title, px, py - hPx - 16); }
        items.forEach((it, i) => {
          const x = px + i * (bw + gap), h = max > 0 ? clamp(it.v / max, -1, 1) * hPx : 0;
          ctx.fillStyle = it.color; ctx.fillRect(x, py - Math.max(h, 0), bw, Math.abs(h));
          ctx.strokeStyle = C.line; ctx.lineWidth = 1.5; ctx.strokeRect(x, py - Math.max(h, 0), bw, Math.abs(h));
          ctx.fillStyle = C.ink; ctx.font = `600 12px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
          ctx.fillText(it.ka, x + bw / 2, py + 6);
        });
        ctx.strokeStyle = C.soft; ctx.beginPath(); ctx.moveTo(px - 4, py); ctx.lineTo(px + w - 20, py); ctx.stroke();
        ctx.restore();
      },
    };
    return G;
  }
  Lab.makeG = makeG;

  /* ---------- engine */
  const app = { id: null, sim: null, p: {}, s: null, playing: false, speed: 1, series: 0, rec: [], G: null, data: {} };
  Lab.app = app;

  function loadParams(sim, id) {
    const p = {}; sim.params.forEach(q => p[q.id] = q.value);
    try { const saved = JSON.parse(localStorage.getItem('lab:' + id) || '{}'); sim.params.forEach(q => { if (q.id in saved) p[q.id] = saved[q.id]; }); } catch (e) { /* ignore */ }
    sim.params.forEach(q => {
      if (q.type === 'select') { if (!q.options.some(o => o[0] === p[q.id])) p[q.id] = q.value; }
      else if (q.type === 'check') p[q.id] = !!p[q.id];
      else p[q.id] = clamp(+p[q.id], q.min, q.max);
    });
    return p;
  }
  const saveParams = () => { try { localStorage.setItem('lab:' + app.id, JSON.stringify(app.p)); } catch (e) { /* ignore */ } };

  // graph groups: a group has lines; rec rows = [t, x-values per group..., line values...]
  function groups() {
    const list = typeof app.sim.series === 'function' ? app.sim.series(app.p) : app.sim.series || [];
    return list.map(q => ({ ...q, lines: q.lines || [{ ka: q.ka, get: q.get }] }));
  }
  function record() {
    const s = app.s, row = [s.t];
    app.groups.forEach(g => { row.push(g.x ? g.x.get(s, app.p) : s.t / (g.tScale || 1)); g.lines.forEach(l => row.push(l.get(s, app.p))); });
    app.rec.push(row);
    if (app.rec.length > 6000) app.rec = app.rec.filter((r, i) => i % 2 === 0 || i === app.rec.length - 1);
  }

  function reset() {
    const g = groups();
    if (JSON.stringify(g.map(x => x.ka)) !== JSON.stringify((app.groups || []).map(x => x.ka))) { app.groups = g; app.series = 0; buildSeries(); }
    else app.groups = g;
    app.s = app.sim.create(app.p, app); app.rec = []; record(); app.playing = !!app.sim.autoplay; playLabel();
    say(null);
    if (app.sim.onReset) app.sim.onReset(app);
    refresh();
  }
  app.reset = reset;
  // start the graph again from the current state (e.g. a parameter the graph isn't about changed)
  app.clearRec = () => { app.rec = []; record(); };

  function advance(realDt) {
    const s = app.s, sim = app.sim, ts = app.timeScale(), dt = (typeof sim.dt === 'function' ? sim.dt(app.p) : sim.dt) || 1e-3, simDt = realDt * ts;
    const recEvery = ts / 60;
    let n = Math.max(1, Math.round(simDt / dt));
    while (n-- > 0 && !s.done) {
      sim.step(s, dt, app.p, app);
      if (s.t - app.rec[app.rec.length - 1][0] >= recEvery || s.done) record();
    }
    if (s.done && app.playing) { app.playing = false; playLabel(); if (sim.onDone) sim.onDone(app); }
  }
  app.advance = advance;
  // sim-seconds per real second at 1×: a number or a function of the parameters
  app.timeScale = () => { const t = app.sim.timeScale; return (typeof t === 'function' ? t(app.p) : t) || 1; };

  function play(on) {
    if (on && app.s.done) { app.s = app.sim.create(app.p, app); app.rec = []; record(); say(null); if (app.sim.onReset) app.sim.onReset(app); }
    app.playing = on; playLabel();
  }
  app.play = play;
  function playLabel() {
    const b = $('#labPlay'), on = app.playing, s = app.s;
    b.innerHTML = on ? '<i class="fas fa-pause" aria-hidden="true"></i><span>პაუზა</span>'
      : '<i class="fas fa-play" aria-hidden="true"></i><span>' + (s && s.t > 0 && !s.done ? 'გაგრძელება' : s && s.done ? 'თავიდან' : 'დაწყება') + '</span>';
    b.classList.toggle('is-on', on);
  }
  // a message pill over the experiment: kind = '' | 'ok' | 'bad'; ms = hide it again after that many milliseconds
  let sayTimer = 0;
  function say(text, kind = '', ms) {
    const r = $('#labResult'); clearTimeout(sayTimer);
    if (!text) { r.hidden = true; return; }
    if (ms) sayTimer = setTimeout(() => { r.hidden = true; }, ms);
    r.hidden = false; r.className = 'lab-result' + (kind ? ' is-' + kind : ''); r.textContent = text;
  }
  app.say = say;

  /* ---------- canvas */
  const cv = () => $('#labCanvas');
  function sizeCanvas(c) {
    const r = c.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    c.width = Math.max(1, Math.round(r.width * d)); c.height = Math.max(1, Math.round(r.height * d));
    c.getContext('2d').setTransform(d, 0, 0, d, 0, 0);
  }
  function resize() { sizeCanvas(cv()); sizeCanvas($('#labGraph')); refresh(); }
  function stageBox() {
    // the free part of the canvas: .lab-safe marks it (the floating cards cover the rest)
    const c = cv().getBoundingClientRect(), f = $('.lab-safe').getBoundingClientRect();
    return { x: f.left - c.left, y: f.top - c.top, w: Math.max(40, f.width), h: Math.max(40, f.height) };
  }
  function draw() {
    const c = cv(), ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.clientWidth, c.clientHeight);
    app.G = makeG(ctx, stageBox(), app.sim.view(app.p, app.s, app));
    ctx.save(); app.sim.draw(app.G, app.s, app.p, app); ctx.restore();
  }

  /* ---------- graph card */
  function drawGraph() {
    const c = $('#labGraph'), ctx = c.getContext('2d'), W = c.clientWidth, H = c.clientHeight; if (!W || !app.groups.length) return;
    const C = Lab.C; ctx.clearRect(0, 0, W, H);
    // column of this group's x and its lines in the rec rows
    let col = 1; for (let i = 0; i < app.series; i++) col += 1 + app.groups[i].lines.length;
    const g = app.groups[app.series], xy = !!g.x;
    let rec = app.rec;
    const ts0 = g.tScale || 1, tNow = rec[rec.length - 1][0] / ts0;
    if (!xy && g.window && tNow > g.window) rec = rec.filter(r => r[0] / ts0 >= tNow - g.window);
    // axis ranges
    let x0, x1;
    if (xy) { x0 = 0; x1 = 0; rec.forEach(r => { x0 = Math.min(x0, r[col]); x1 = Math.max(x1, r[col]); }); if (g.x.range) { const [a, b] = g.x.range(app.p); x0 = Math.min(x0, a); x1 = Math.max(x1, b); } }
    else if (g.window) { x1 = Math.max(g.window, tNow); x0 = x1 - g.window; }
    else { x0 = 0; x1 = Math.max(1, tNow, app.sim.tEnd ? (app.sim.tEnd(app.p) || 0) / ts0 : 0); }
    if (x1 - x0 < 1e-9) x1 = x0 + 1;
    let lo = g.zero === false ? Infinity : 0, hi = g.zero === false ? -Infinity : 0; rec.forEach(r => g.lines.forEach((l, j) => { const v = r[col + 1 + j]; if (isFinite(v)) { lo = Math.min(lo, v); hi = Math.max(hi, v); } }));
    if (g.range) { const [a, b] = g.range(app.p); lo = Math.min(lo, a); hi = Math.max(hi, b); }
    if (!isFinite(lo)) { lo = 0; hi = 1; }
    if (hi - lo < 1e-9) { hi += 1; }
    const pad = (hi - lo) * .08; hi += pad; if (lo < 0 || g.zero === false) lo -= pad;
    const base = lo <= 0 && hi >= 0 ? 0 : lo;   // the time axis sits at 0, or at the bottom when 0 is out of view
    const legend = g.lines.length > 1 ? 18 : 0;
    const L = 46, R = 14, T = 10 + legend, B = 26, pw = W - L - R, ph = H - T - B;
    const X = t => L + (t - x0) / (x1 - x0) * pw, Y = v => T + (hi - v) / (hi - lo) * ph;
    ctx.font = '500 11px "Noto Sans Georgian", sans-serif'; ctx.fillStyle = C.soft; ctx.strokeStyle = C.grid; ctx.lineWidth = 1;
    const ts = niceStep(x1 - x0, Math.max(2, pw / 60)), vs = niceStep(hi - lo, Math.max(2, ph / 32));
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    for (let t = Math.ceil(x0 / ts - 1e-9) * ts; t <= x1 + 1e-9; t += ts) { ctx.beginPath(); ctx.moveTo(X(t), T); ctx.lineTo(X(t), T + ph); ctx.stroke(); ctx.fillText(tick(t, ts), X(t), T + ph + 5); }
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    for (let v = Math.ceil(lo / vs - 1e-9) * vs; v <= hi + 1e-9; v += vs) { ctx.beginPath(); ctx.moveTo(L, Y(v)); ctx.lineTo(L + pw, Y(v)); ctx.stroke(); ctx.fillText(tick(v, vs), L - 6, Y(v)); }
    ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5; ctx.beginPath();
    const yAx = xy && x0 < 0 ? X(0) : L; ctx.moveTo(yAx, T); ctx.lineTo(yAx, T + ph); ctx.moveTo(L, Y(base)); ctx.lineTo(L + pw, Y(base)); ctx.stroke();
    ctx.textAlign = 'right'; ctx.textBaseline = 'bottom'; ctx.fillStyle = C.soft;
    ctx.fillText(xy ? g.x.ka + (g.x.unit ? ', ' + g.x.unit : '') : 't, ' + (g.tUnit || 'წმ'), L + pw, Y(base) - 3);
    g.lines.forEach((l, j) => {
      const color = l.color ? (typeof l.color === 'function' ? l.color(C) : C[l.color] || l.color) : C.series[j % C.series.length];
      ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.beginPath();
      let pen = false;
      rec.forEach(r => { const v = r[col + 1 + j]; if (!isFinite(v)) { pen = false; return; } pen ? ctx.lineTo(X(r[col]), Y(v)) : ctx.moveTo(X(r[col]), Y(v)); pen = true; });
      ctx.stroke();
      const last = rec[rec.length - 1], lv = last[col + 1 + j];
      if (isFinite(lv)) { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(X(last[col]), Y(lv), 4.5, 0, 7); ctx.fill(); }
      if (legend) {
        const lx = L + j * Math.min(110, pw / g.lines.length); ctx.fillStyle = color; ctx.fillRect(lx, 6, 14, 4);
        ctx.fillStyle = C.ink; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.font = '600 11px "Noto Sans Georgian", sans-serif'; ctx.fillText(l.ka, lx + 18, 8);
      }
    });
    $('#labGraphUnit').textContent = g.unit || '';
  }

  function readouts() {
    const rows = app.sim.readouts ? app.sim.readouts(app.s, app.p, app) : [];
    const box = $('#labRead'); box.hidden = !rows.length;
    box.innerHTML = rows.map(([k, v, u]) =>
      `<div><dt>${k.replace(/_(.+)$/, '<sub>$1</sub>')}</dt><dd>${v}${u ? ` <small>${u}</small>` : ''}</dd></div>`).join('');
  }
  function formula() { const f = $('#labFormula'), t = app.sim.formula ? app.sim.formula(app.p, app.s, app) : ''; if (f.textContent !== t) f.textContent = t; }
  function refresh() { if (!app.s) return; draw(); drawGraph(); readouts(); formula(); }
  app.refresh = refresh;

  /* ---------- controls */
  function paramVisibility() {
    app.sim.params.forEach(q => { const row = $('#pr-' + q.id); if (row) row.hidden = q.show ? !q.show(app.p, app) : false; });
    const acts = app.sim.actions || [], box = $('#labActions'); let any = false;
    box.querySelectorAll('.lab-btn').forEach((b, i) => { const a = acts[i]; b.hidden = !!(a && a.show && !a.show(app.p, app)); any = any || !b.hidden; });
    box.hidden = !any;
  }
  app.showParams = paramVisibility;
  function changed(q) {
    saveParams(); paramVisibility();
    if (q.live) { if (app.sim.onLive) app.sim.onLive(app, q.id); refresh(); }
    else reset();
  }
  function buildParams() {
    const box = $('#labParams'); box.innerHTML = '';
    app.sim.params.forEach(q => {
      const row = el('div', 'lab-param'); row.id = 'pr-' + q.id;
      if (q.type === 'select') {
        row.innerHTML = `<label for="p-${q.id}">${q.ka}</label><select id="p-${q.id}">${q.options.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select>`;
        const s = row.querySelector('select'); s.value = app.p[q.id];
        s.onchange = () => { app.p[q.id] = s.value; changed(q); };
      } else if (q.type === 'check') {
        row.classList.add('is-check');
        row.innerHTML = `<label><input type="checkbox" id="p-${q.id}"> ${q.ka}</label>`;
        const c = row.querySelector('input'); c.checked = !!app.p[q.id];
        c.onchange = () => { app.p[q.id] = c.checked; saveParams(); if (q.reset) reset(); else refresh(); };
      } else {
        row.innerHTML = `<label for="p-${q.id}">${q.ka}</label><output id="o-${q.id}" for="p-${q.id}"></output>
          <input type="range" id="p-${q.id}" min="${q.min}" max="${q.max}" step="${q.step}">`;
        const r = row.querySelector('input'), o = row.querySelector('output');
        const show = () => o.innerHTML = `${fmt(app.p[q.id], 3)}${q.unit ? ` <small>${q.unit}</small>` : ''}`;
        r.value = app.p[q.id]; show();
        r.oninput = () => { app.p[q.id] = +r.value; show(); changed(q); };
      }
      box.append(row);
    });
    paramVisibility();
    // tool palette (simulations you build with the pointer)
    let tools = $('#labTools');
    if (!tools) { tools = el('div', 'lab-tools'); tools.id = 'labTools'; tools.setAttribute('role', 'toolbar'); tools.setAttribute('aria-label', 'ინსტრუმენტები'); box.before(tools); }
    tools.innerHTML = '';
    const list = app.sim.tools || [];
    app.tool = list.length ? list[0].id : null;
    list.forEach(t => {
      const b = el('button', 'lab-tool', `<i class="fas ${t.icon}" aria-hidden="true"></i><span>${t.ka}</span>`); b.type = 'button'; b.dataset.tool = t.id;
      b.title = t.ka; b.setAttribute('aria-pressed', t.id === app.tool); b.onclick = () => app.setTool(t.id);
      tools.append(b);
    });
    tools.hidden = !list.length;
    const acts = $('#labActions'); acts.innerHTML = '';
    (app.sim.actions || []).forEach(a => {
      const b = el('button', 'lab-btn', `<i class="fas ${a.icon || 'fa-play'}" aria-hidden="true"></i><span>${a.ka}</span>`); b.type = 'button';
      b.onclick = () => { a.run(app); refresh(); };
      acts.append(b);
    });
    paramVisibility();
  }
  app.setTool = id => {
    app.tool = id; document.querySelectorAll('#labTools .lab-tool').forEach(b => b.setAttribute('aria-pressed', b.dataset.tool === id));
    if (app.sim.onTool) app.sim.onTool(app, id); refresh();
  };
  // set a parameter from a simulation (e.g. dragging) and keep its slider in step
  app.setParam = (id, v) => {
    app.p[id] = v; saveParams();
    const r = $('#p-' + id), o = $('#o-' + id), q = app.sim.params.find(x => x.id === id);
    if (r) r.value = v; if (o && q) o.innerHTML = `${fmt(v, 3)}${q.unit ? ` <small>${q.unit}</small>` : ''}`;
  };
  function buildSeries() {
    const box = $('#labSeries'); box.innerHTML = '';
    app.groups.forEach((q, i) => {
      const b = el('button', 'lab-chip', q.ka.replace(/_(\w+)/g, '<sub>$1</sub>')); b.type = 'button'; b.setAttribute('aria-pressed', i === app.series);
      b.onclick = () => { app.series = i; box.querySelectorAll('button').forEach((x, j) => x.setAttribute('aria-pressed', j === i)); drawGraph(); };
      box.append(b);
    });
    const card = $('.lab-graph-card'), was = card.hidden;
    card.hidden = !app.groups.length;
    if (was && !card.hidden) sizeCanvas($('#labGraph'));   // a canvas sized while hidden has no pixels
  }
  function buildPicker() {
    const list = $('#labPickList'); list.innerHTML = '';
    AREAS.forEach(([a, ka]) => {
      const sims = CATALOG.filter(c => c.area === a);
      const ready = sims.filter(c => Lab.sims[c.id]).length;
      const sec = el('section', 'lab-pick-area'); sec.append(el('h3', null, `${ka} <small>${ready} / ${sims.length}</small>`));
      const grid = el('div', 'lab-pick-grid');
      sims.forEach(c => {
        const on = !!Lab.sims[c.id];
        const it = el(on ? 'button' : 'div', 'lab-pick-item' + (on ? '' : ' is-soon') + (c.id === app.id ? ' is-on' : ''),
          `<i class="fas ${c.icon}" aria-hidden="true"></i><span>${c.ka}</span>${on ? '' : '<small>მალე</small>'}`);
        if (on) { it.type = 'button'; it.onclick = () => { $('#labPick').close(); open(c.id); }; }
        grid.append(it);
      });
      sec.append(grid); list.append(sec);
    });
  }

  function open(id) {
    if (!Lab.sims[id]) id = 'free-fall';
    app.id = id; app.sim = Lab.sims[id]; app.p = loadParams(app.sim, id); app.series = 0; app.data = {};
    app.groups = groups(); app.drag = null; app.s = null;
    const c = CATALOG.find(x => x.id === id);
    $('#labTitle').textContent = c.ka; $('#labIcon').className = 'fas ' + c.icon;
    $('#labLead').textContent = app.sim.lead || ''; $('#labTry').textContent = app.sim.try || '';
    $('#labTry').parentElement.hidden = !app.sim.try;
    document.title = c.ka + ' · ფიზიკის ლაბორატორია';
    const u = new URL(location.href); u.searchParams.set('sim', id); history.replaceState(null, '', u);
    buildParams(); buildSeries(); reset();
    sizeCanvas($('#labGraph')); refresh();
  }
  app.open = open;

  /* ---------- pointer: simulations with a pointer handler can be dragged */
  function worldPt(e) { const r = cv().getBoundingClientRect(), G = app.G; return { x: G.wx(e.clientX - r.left), y: G.wy(e.clientY - r.top), px: e.clientX - r.left, py: e.clientY - r.top }; }
  function pointerSetup() {
    const c = cv();
    c.addEventListener('pointerdown', e => {
      const h = app.sim.pointer; if (!h || !app.G) return;
      const w = worldPt(e);
      if (h.down(w, app.s, app.p, app)) { app.drag = true; c.setPointerCapture(e.pointerId); e.preventDefault(); refresh(); }
    });
    c.addEventListener('pointermove', e => {
      const h = app.sim.pointer; if (!h || !app.G) return;
      const w = worldPt(e);
      if (app.drag) { h.move(w, app.s, app.p, app); refresh(); }
      else { const hv = h.hover && h.hover(w, app.s, app.p, app); c.style.cursor = typeof hv === 'string' ? hv : hv ? 'grab' : ''; }
    });
    const up = e => { if (!app.drag) return; app.drag = null; const h = app.sim.pointer; if (h.up) h.up(worldPt(e), app.s, app.p, app); refresh(); };
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    c.addEventListener('pointerleave', () => { const h = app.sim.pointer; if (h && h.leave && !app.drag) { h.leave(app); refresh(); } });
  }

  let lastT = 0;
  function loop(now) {
    const dt = Math.min(.05, (now - lastT) / 1000 || 0); lastT = now;
    if (app.playing && !document.hidden) { advance(dt * app.speed); refresh(); }
    requestAnimationFrame(loop);
  }

  function init() {
    readColors();
    $('#labPlay').onclick = () => play(!app.playing);
    $('#labReset').onclick = reset;
    $('#labStep').onclick = () => { if (app.playing) play(false); if (app.s.done) return; advance(0.1); playLabel(); refresh(); };
    $('#labSpeed').onchange = e => { app.speed = +e.target.value; };
    $('#labPickOpen').onclick = () => { buildPicker(); $('#labPick').showModal(); };
    $('#labPickClose').onclick = () => $('#labPick').close();
    $('#labPick').addEventListener('click', e => { if (e.target.id === 'labPick') $('#labPick').close(); });
    $('#labSideToggle').onclick = () => document.body.classList.toggle('side-folded');
    window.addEventListener('resize', resize);
    new MutationObserver(() => { readColors(); refresh(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    document.addEventListener('keydown', e => {
      if (e.target.closest('input, select, textarea, dialog') || e.ctrlKey || e.metaKey || e.altKey) return;
      if (app.sim.key && app.sim.key(e.key, app)) { e.preventDefault(); refresh(); }
      else if (e.key === ' ') { e.preventDefault(); play(!app.playing); }
      else if (e.key === 'r' || e.key === 'R') reset();
    });
    pointerSetup();
    open(new URLSearchParams(location.search).get('sim') || 'free-fall');
    resize();
    requestAnimationFrame(loop);
  }
  window.Lab = Lab;
  document.addEventListener('DOMContentLoaded', init);
})();
