/* Physics lab: magnetism (see lab.js for the shape of a simulation). SI inside. The pixel helpers (txt, seg, …) come
   from lab-electricity.js (Lab.px), so this file loads after it. "Out of the screen" = ⊙, "into the screen" = ⊗. */
(function () {
  'use strict';
  const L = window.Lab, { fmt, clamp } = L, reg = L.register;
  const { txt, rrect, seg, dot, sign, batterySym, flowDots, posCol, negCol } = L.px;
  const MU0 = 4e-7 * Math.PI, E0 = 1.602e-19;
  const FONT = '"Noto Sans Georgian", sans-serif', F13 = `600 13px ${FONT}`, F12 = `500 12px ${FONT}`;
  const ANY = () => ({ x0: 0, x1: 1, y0: 0, y1: 1 });
  const NCOL = () => L.dark ? '#ff7d6e' : '#d8483a', SCOL = () => L.dark ? '#7fa8ff' : '#3567c8';

  /* ---------- small helpers */
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  // 4,8·10⁻¹⁶ for very small or big numbers, plain otherwise
  function sci(x, d = 2) {
    if (!x || !isFinite(x)) return x ? '—' : '0';
    const e = Math.floor(Math.log10(Math.abs(x)));
    if (e >= -2 && e <= 4) return fmt(x, d);
    let m = x / Math.pow(10, e); if (Math.abs(+m.toFixed(d)) >= 10) { m /= 10; return fmt(m, d) + '·10' + String(e + 1).split('').map(c => SUP[c]).join(''); }
    return fmt(m, d) + '·10' + String(e).split('').map(c => SUP[c]).join('');
  }
  const lenFmt = m => { const a = Math.abs(m); return a < .01 ? fmt(m * 1000, 3) + ' მმ' : a < 1 ? fmt(m * 100, 3) + ' სმ' : fmt(m, 3) + ' მ'; };
  // a time unit for a period: [seconds per unit, name]
  const tUnit = T => T < 1e-6 ? [1e-9, 'ნწმ'] : T < 1e-3 ? [1e-6, 'მკწმ'] : T < 1 ? [1e-3, 'მწმ'] : [1, 'წმ'];
  // the current's direction across the screen: ⊙ out of it, ⊗ into it
  function curSym(ctx, x, y, r, out, color, fill) {
    const C = L.C; ctx.save(); ctx.fillStyle = fill || C.card; ctx.strokeStyle = color || C.ink; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke();
    if (out) { ctx.fillStyle = color || C.ink; ctx.beginPath(); ctx.arc(x, y, Math.max(1.6, r * .28), 0, 7); ctx.fill(); }
    else { const d = r * .55; ctx.beginPath(); ctx.moveTo(x - d, y - d); ctx.lineTo(x + d, y + d); ctx.moveTo(x + d, y - d); ctx.lineTo(x - d, y + d); ctx.stroke(); }
    ctx.restore();
  }
  // a grid of small ⊙/⊗ marks for a field across the screen, inside a world rectangle
  function bGrid(G, x0, x1, y0, y1, out, step = 46) {
    const C = L.C, ctx = G.ctx, v = G.vis();
    x0 = Math.max(x0, v.x0); x1 = Math.min(x1, v.x1); y0 = Math.max(y0, v.y0); y1 = Math.min(y1, v.y1);
    const l = G.X(x0), r = G.X(x1), t = G.Y(y1), b = G.Y(y0); if (r <= l || b <= t) return;
    for (let x = l + step / 2; x < r; x += step) for (let y = t + step / 2; y < b; y += step) curSym(ctx, x, y, 5, out, C.ghost, 'transparent');
  }
  function arrowPx(ctx, x, y, dx, dy, color, label, w = 3) {
    const len = Math.hypot(dx, dy); if (len < 3) return;
    const ux = dx / len, uy = dy / len, hs = Math.min(11, len * .5);
    ctx.save(); ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + dx - ux * hs * .7, y + dy - uy * hs * .7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + dx, y + dy); ctx.lineTo(x + dx - ux * hs - uy * hs * .5, y + dy - uy * hs + ux * hs * .5); ctx.lineTo(x + dx - ux * hs + uy * hs * .5, y + dy - uy * hs - ux * hs * .5); ctx.closePath(); ctx.fill();
    ctx.restore();
    if (label) txt(ctx, label, x + dx + ux * 12, y + dy + uy * 12, { align: 'center', font: 'italic 600 15px "Cambria Math", "Times New Roman", serif', color });
  }
  // marching squares: segments where the grid value crosses each level
  function march(v, box, nx, ny, levels) {
    const dx = (box.x1 - box.x0) / nx, dy = (box.y1 - box.y0) / ny, segs = [];
    levels.forEach(lv => {
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const a = v[j][i] - lv, b = v[j][i + 1] - lv, c = v[j + 1][i + 1] - lv, d = v[j + 1][i] - lv, pts = [];
        if (!isFinite(a + b + c + d)) continue;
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
  // a compass needle at pixel x, y pointing along angle a (radians, y up); north end red
  function needle(ctx, x, y, a, len, alpha = 1) {
    const ux = Math.cos(a), uy = -Math.sin(a), nx = -uy, ny = ux, w = len * .2;
    ctx.save(); ctx.globalAlpha = alpha;
    ctx.fillStyle = NCOL(); ctx.beginPath(); ctx.moveTo(x + ux * len, y + uy * len); ctx.lineTo(x + nx * w, y + ny * w); ctx.lineTo(x - nx * w, y - ny * w); ctx.closePath(); ctx.fill();
    ctx.fillStyle = L.dark ? '#c9ced6' : '#8a8f99'; ctx.beginPath(); ctx.moveTo(x - ux * len, y - uy * len); ctx.lineTo(x + nx * w, y + ny * w); ctx.lineTo(x - nx * w, y - ny * w); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  /* =====================================================================================================
     1. the magnetic field of a current: straight wire, two wires, a loop, a solenoid
     ===================================================================================================== */
  const SEG = 40, CS = [], SN = [];
  for (let k = 0; k < SEG; k++) { const f = (k + .5) / SEG * 2 * Math.PI; CS.push(Math.cos(f)); SN.push(Math.sin(f)); }
  // the sources: wires across the screen (top view), or circular loops seen in their axial section (axis = screen x)
  function magSrc(p) {
    if (p.mode === 'wire') return { axi: false, w: [{ x: 0, y: 0, I: p.I }] };
    if (p.mode === 'two') { const d = p.d / 100; return { axi: false, w: [{ x: -d / 2, y: 0, I: p.I }, { x: d / 2, y: 0, I: p.I2 }] }; }
    const R = p.R / 100, I = p.I;
    if (p.mode === 'loop') return { axi: true, R, I, loops: [0] };
    const N = p.N, Ls = p.Ls / 100, loops = []; for (let k = 0; k < N; k++) loops.push(N === 1 ? 0 : -Ls / 2 + Ls * k / (N - 1));
    return { axi: true, R, I, loops };
  }
  // B (bx, by) and a function whose level lines are the field lines: A_z for wires, the flux function r·A_φ for loops
  function magAt(src, x, y) {
    let bx = 0, by = 0, a = 0;
    if (!src.axi) {
      for (const w of src.w) { const dx = x - w.x, dy = y - w.y, r2 = Math.max(dx * dx + dy * dy, 4e-6), k = MU0 * w.I / (2 * Math.PI); bx -= k * dy / r2; by += k * dx / r2; a -= k * Math.log(r2) / 2; }
      return { bx, by, a };
    }
    // Biot–Savart over the loops: loop k lies in the plane x = z0, points (z0, R cos φ, R sin φ); the field point is (x, y, 0)
    const R = src.R, k = MU0 * src.I / (4 * Math.PI) * (2 * Math.PI / SEG);
    let az = 0;
    for (const z0 of src.loops) for (let i = 0; i < SEG; i++) {
      const c = CS[i], sn = SN[i], rx = x - z0, ry = y - R * c, rz = -R * sn, r2 = Math.max(rx * rx + ry * ry + rz * rz, 4e-6), r = Math.sqrt(r2), r3 = r2 * r;
      const dly = -R * sn, dlz = R * c;
      bx += (dly * rz - dlz * ry) / r3; by += dlz * rx / r3; az += dlz / r;
    }
    return { bx: bx * k, by: by * k, a: y * az * k };
  }
  const magProbe = app => app.data.probe || (app.data.probe = { x: .06, y: .05 });
  reg('mag-field', {
    topics: ['magnetic-field', 'field-straight', 'field-circular'],
    lead: 'დენი თავის გარშემო მაგნიტურ ველს ქმნის. პირდაპირი დენის ძალწირები წრეწირებია, მიმართულებას მარჯვენა ხელის (ბურღის) წესი გვაძლევს. ⊙ — დენი ეკრანიდან ჩვენკენ მოდის, ⊗ — ეკრანში მიდის. ისრები კომპასებია: წითელი ბოლო ჩრდილოეთ პოლუსია და B-ს მიმართულებას აჩვენებს.',
    try: 'გადაათრიე დიდი კომპასი და ნახე, როგორ კლებულობს B მავთულიდან დაშორებისას. ორ მავთულში დენები ჯერ ერთი მიმართულებით გაუშვი, მერე საწინააღმდეგოთი: როდის მიიზიდება ისინი?',
    params: [
      { id: 'mode', ka: 'დენი', type: 'select', options: [['wire', 'პირდაპირი მავთული (ზემოდან)'], ['two', 'ორი პარალელური მავთული'], ['loop', 'წრიული ხვია (ჭრილში)'], ['solenoid', 'სოლენოიდი (ჭრილში)']], value: 'wire' },
      { id: 'I', ka: 'დენი I', min: -20, max: 20, step: 1, value: 10, unit: 'ა', live: true },
      { id: 'I2', ka: 'მეორე მავთულის დენი I₂', min: -20, max: 20, step: 1, value: 10, unit: 'ა', live: true, show: p => p.mode === 'two' },
      { id: 'd', ka: 'მავთულებს შორის მანძილი d', min: 4, max: 24, step: 1, value: 12, unit: 'სმ', live: true, show: p => p.mode === 'two' },
      { id: 'R', ka: 'ხვიის რადიუსი R', min: 2, max: 10, step: .5, value: 6, unit: 'სმ', live: true, show: p => p.mode === 'loop' || p.mode === 'solenoid' },
      { id: 'N', ka: 'ხვიების რიცხვი N', min: 2, max: 16, step: 1, value: 10, live: true, show: p => p.mode === 'solenoid' },
      { id: 'Ls', ka: 'სოლენოიდის სიგრძე l', min: 6, max: 30, step: 1, value: 18, unit: 'სმ', live: true, show: p => p.mode === 'solenoid' },
      { id: 'lines', ka: 'ძალწირები', type: 'check', value: true },
      { id: 'compass', ka: 'კომპასების ბადე', type: 'check', value: true },
    ],
    autoplay: true, dt: 1 / 60,
    create: () => ({ t: 0, done: false }),
    step(s, dt) { s.t += dt; },
    onReset(app) { app.data.key = null; },
    view: p => { const w = Math.max(.2, p.mode === 'solenoid' ? p.Ls / 100 * .8 : 0); return { x0: -w, x1: w, y0: -.13, y1: .13 }; },
    draw(G, s, p, app) {
      const C = L.C, ctx = G.ctx, src = magSrc(p), box = G.vis(), W = ctx.canvas.clientWidth, H = ctx.canvas.clientHeight;
      const key = JSON.stringify([p.mode, p.I, p.I2, p.d, p.R, p.N, p.Ls, p.lines, p.compass, Math.round(box.x0 * 1e4), Math.round(box.y0 * 1e4), Math.round(G.s)]);
      // where the wires cross the screen (pixels), to keep needles and lines off them
      const holes = src.axi ? src.loops.flatMap(z => [[z, src.R], [z, -src.R]]) : src.w.map(w => [w.x, w.y]);
      if (app.data.key !== key) {
        app.data.key = key;
        const nx = Math.round(W / 10), ny = Math.round(H / 10), dx = (box.x1 - box.x0) / nx, dy = (box.y1 - box.y0) / ny, v = [];
        let lo = Infinity, hi = -Infinity;
        for (let j = 0; j <= ny; j++) { const row = []; for (let i = 0; i <= nx; i++) { const a = magAt(src, box.x0 + i * dx, box.y0 + j * dy).a; row.push(a); lo = Math.min(lo, a); hi = Math.max(hi, a); } v.push(row); }
        let levels = [];
        if (p.lines) {
          if (!src.axi) {
            const Im = Math.max(...src.w.map(w => Math.abs(w.I))), D = MU0 * Im / (2 * Math.PI) * .42;
            if (D > 0) for (let k = Math.floor(lo / D); k <= Math.ceil(hi / D) && levels.length < 60; k++) levels.push((k + .5) * D);
          } else if (src.I) {
            const D = Math.abs(magAt(src, 0, src.R * .6).a) / 7;
            for (let k = 1; k <= 60 && levels.length < 60; k++) { if (k * D < hi) levels.push(k * D); if (-k * D > lo) levels.push(-k * D); }
          }
        }
        app.data.segs = march(v, box, nx, ny, levels);
        // compass needles on a grid
        const nd = [];
        if (p.compass) for (let px = 32; px < W; px += 62) for (let py = 32; py < H; py += 62) {
          const x = G.wx(px), y = G.wy(py);
          if (holes.some(h => Math.hypot(G.X(h[0]) - px, G.Y(h[1]) - py) < 22)) continue;
          const b = magAt(src, x, y); nd.push([px, py, Math.atan2(b.by, b.bx), Math.hypot(b.bx, b.by)]);
        }
        app.data.nd = nd;
      }
      // the coil's body behind everything
      if (src.axi) {
        const R = src.R, z0 = Math.min(...src.loops), z1 = Math.max(...src.loops);
        if (src.loops.length > 1) rrect(ctx, G.X(z0) - 10, G.Y(R) - 10, G.X(z1) - G.X(z0) + 20, G.Y(-R) - G.Y(R) + 20, 8, L.dark ? 'rgba(201,140,80,.10)' : 'rgba(200,118,60,.10)', L.dark ? 'rgba(201,140,80,.5)' : 'rgba(200,118,60,.5)', 1.5);
        else { ctx.save(); ctx.strokeStyle = L.dark ? 'rgba(201,140,80,.6)' : 'rgba(200,118,60,.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(G.X(0), G.Y(0), R * G.s * .22, R * G.s, 0, 0, 7); ctx.stroke(); ctx.restore(); }
      }
      app.data.nd.forEach(([x, y, a, b]) => needle(ctx, x, y, a, 11, clamp(.3 + .3 * Math.log10(b / 2e-6), .22, .95)));
      // field lines and an arrow now and then along them
      if (p.lines) {
        const sg = app.data.segs;
        ctx.save(); ctx.strokeStyle = C.main; ctx.lineWidth = 1.6; ctx.beginPath();
        for (let i = 0; i < sg.length; i += 2) { ctx.moveTo(G.X(sg[i][0]), G.Y(sg[i][1])); ctx.lineTo(G.X(sg[i + 1][0]), G.Y(sg[i + 1][1])); }
        ctx.stroke(); ctx.restore();
        for (let i = 0; i < sg.length; i += 2 * 37) {
          const mx = (sg[i][0] + sg[i + 1][0]) / 2, my = (sg[i][1] + sg[i + 1][1]) / 2, b = magAt(src, mx, my), a = Math.atan2(-b.by, b.bx);
          ctx.save(); ctx.translate(G.X(mx), G.Y(my)); ctx.rotate(a); ctx.fillStyle = C.main; ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(-5, -4.5); ctx.lineTo(-5, 4.5); ctx.closePath(); ctx.fill(); ctx.restore();
        }
        if (src.axi && src.I) { G.line(box.x0, 0, box.x1, 0, C.main, 1.6); }
      }
      // the wires
      if (!src.axi) src.w.forEach((w, i) => { curSym(ctx, G.X(w.x), G.Y(w.y), 12, w.I >= 0, C.ink, L.dark ? '#5a4632' : '#f1d2b4'); G.text((i ? 'I₂ = ' : 'I = ') + fmt(Math.abs(w.I)) + ' ა', w.x, w.y, { align: 'center', dy: 26, font: F12, bg: C.card }); });
      else src.loops.forEach(z => { curSym(ctx, G.X(z), G.Y(src.R), 7, src.I >= 0, C.ink, L.dark ? '#5a4632' : '#f1d2b4'); curSym(ctx, G.X(z), G.Y(-src.R), 7, src.I < 0, C.ink, L.dark ? '#5a4632' : '#f1d2b4'); });
      // the force between two wires
      if (p.mode === 'two' && p.I && p.I2) {
        const [a, b] = src.w, att = p.I * p.I2 > 0 ? 1 : -1, F = MU0 * Math.abs(p.I * p.I2) / (2 * Math.PI * (b.x - a.x)), len = clamp(22 + 30 * Math.log10(1 + F * 1e3), 22, 90);
        arrowPx(ctx, G.X(a.x) + att * 14, G.Y(0) - 0, att * len, 0, C.force, 'F'); arrowPx(ctx, G.X(b.x) - att * 14, G.Y(0), -att * len, 0, C.force, 'F');
      }
      // the probe: a big compass
      const pr = magProbe(app), b = magAt(src, pr.x, pr.y), px = G.X(pr.x), py = G.Y(pr.y);
      dot(ctx, px, py, 20, C.card, C.line); needle(ctx, px, py, Math.atan2(b.by, b.bx), 16); dot(ctx, px, py, 2.5, C.ink);
    },
    readouts(s, p, app) {
      const src = magSrc(p), pr = magProbe(app), b = magAt(src, pr.x, pr.y), B = Math.hypot(b.bx, b.by) * 1e3, rows = [['B', fmt(B, 3), 'მტლ']];
      if (p.mode === 'wire') rows.push(['r', fmt(Math.hypot(pr.x, pr.y) * 100, 3), 'სმ']);
      if (p.mode === 'two') rows.push(['F/l', fmt(MU0 * Math.abs(p.I * p.I2) / (2 * Math.PI * p.d / 100) * 1e3, 3), 'მნ/მ']);
      if (p.mode === 'loop' || p.mode === 'solenoid') { const c = magAt(src, 0, 0); rows.push(['B_ცენტრში', fmt(Math.hypot(c.bx, c.by) * 1e3, 3), 'მტლ']); }
      return rows;
    },
    formula(p, s, app) {
      if (p.mode === 'wire') { if (!app) return ''; const pr = magProbe(app), r = Math.hypot(pr.x, pr.y); return `B = μ₀I/(2πr) = 4π·10⁻⁷ · ${fmt(Math.abs(p.I))} / (2π · ${fmt(r, 3)}) = ${fmt(MU0 * Math.abs(p.I) / (2 * Math.PI * r) * 1e3, 3)} მტლ`; }
      if (p.mode === 'two') return `F/l = μ₀I₁I₂/(2πd) = ${fmt(MU0 * Math.abs(p.I * p.I2) / (2 * Math.PI * p.d / 100) * 1e3, 3)} მნ/მ; ერთი მიმართულების დენები მიიზიდება`;
      if (p.mode === 'loop') return `ხვიის ცენტრში B = μ₀I/(2R) = ${fmt(MU0 * Math.abs(p.I) / (2 * p.R / 100) * 1e3, 3)} მტლ`;
      return `გრძელი სოლენოიდის შიგნით B = μ₀NI/l = ${fmt(MU0 * p.N * Math.abs(p.I) / (p.Ls / 100) * 1e3, 3)} მტლ (მოკლეში — ნაკლები)`;
    },
    pointer: {
      hover(w, s, p, app) { const pr = magProbe(app), G = app.G; return Math.hypot(G.X(w.x) - G.X(pr.x), G.Y(w.y) - G.Y(pr.y)) < 24; },
      down(w, s, p, app) { return this.hover(w, s, p, app); },
      move(w, s, p, app) { const v = app.G.vis(); app.data.probe = { x: clamp(w.x, v.x0, v.x1), y: clamp(w.y, v.y0, v.y1) }; },
    },
  });

  /* =====================================================================================================
     2. a charge in a magnetic field: a circle, a mass spectrometer, crossed fields
     ===================================================================================================== */
  const PARTS = {
    electron: { ka: 'ელექტრონი', q: -E0, m: 9.109e-31 },
    proton: { ka: 'პროტონი', q: E0, m: 1.673e-27 },
    alpha: { ka: 'α-ნაწილაკი', q: 2 * E0, m: 6.645e-27 },
  };
  function lz(p) {
    const P = PARTS[p.part], v = p.v * 1e5, B = p.B * 1e-3, r = P.m * v / (Math.abs(P.q) * B), T = 2 * Math.PI * P.m / (Math.abs(P.q) * B);
    return { P, v, B, r, T, Bz: (p.dir === 'out' ? 1 : -1) * B };
  }
  reg('lorentz', {
    topics: ['lorentz', 'magnetic-field'],
    lead: 'მაგნიტური ველი მოძრავ მუხტზე ლორენცის ძალით მოქმედებს: F = |q|vB sin α. ძალა სიჩქარის მართობულია, ამიტომ მუხტის სიჩქარის მოდულს არ ცვლის — მხოლოდ მიმართულებას: B-ს მართობულად შესული მუხტი წრეწირზე მოძრაობს, r = mv/(|q|B).',
    try: 'შეადარე ელექტრონი და პროტონი ერთნაირ ველში: ვის აქვს უფრო დიდი რადიუსი და რომელი მხარეს უხვევს? სიჩქარის ფილტრში იპოვე სიჩქარე, რომლითაც ნაწილაკი გადაუხვევლად გაფრინდება: v = E/B.',
    params: [
      { id: 'mode', ka: 'ცდა', type: 'select', options: [['circle', 'მოძრაობა წრეწირზე'], ['region', 'ველის არეში შესვლა (მას-სპექტრომეტრი)'], ['selector', 'სიჩქარის ფილტრი (E ⊥ B)']], value: 'circle' },
      { id: 'part', ka: 'ნაწილაკი', type: 'select', options: Object.keys(PARTS).map(k => [k, PARTS[k].ka]), value: 'proton' },
      { id: 'v', ka: 'სიჩქარე v', min: 1, max: 300, step: 1, value: 10, unit: '·10⁵ მ/წმ' },
      { id: 'B', ka: 'მაგნიტური ინდუქცია B', min: 1, max: 1000, step: 1, value: 100, unit: 'მტლ' },
      { id: 'dir', ka: 'B-ს მიმართულება', type: 'select', options: [['in', '⊗ ეკრანში'], ['out', '⊙ ეკრანიდან']], value: 'in' },
      { id: 'E', ka: 'ელექტრული ველი E', min: 1, max: 1000, step: 1, value: 100, unit: 'კვ/მ', show: p => p.mode === 'selector' },
    ],
    autoplay: true,
    dt: p => lz(p).T / 600, timeScale: p => lz(p).T / 3,
    create(p) {
      const z = lz(p), r = z.r, x = p.mode === 'circle' ? 0 : p.mode === 'region' ? -1.4 * r : -.6 * r;
      return { t: 0, x, y: 0, vx: z.v, vy: 0, trail: [[x, 0]], n: 0, hit: false, done: false };
    },
    step(s, dt, p) {
      const z = lz(p), qm = z.P.q / z.P.m, r = z.r;
      let bz = 0, ex = 0, ey = 0;
      if (p.mode === 'circle' || p.mode === 'region' && s.x > 0) bz = z.Bz;
      if (p.mode === 'selector' && s.x > 0 && s.x < 3 * r) { bz = z.Bz; ey = Math.sign(z.Bz) * p.E * 1e3; }
      // Boris step: the magnetic part turns the velocity exactly, so |v| stays the same
      const vmx = s.vx + qm * ex * dt / 2, vmy = s.vy + qm * ey * dt / 2, t = qm * bz * dt / 2, sf = 2 * t / (1 + t * t);
      const vpx = vmx + vmy * t, vpy = vmy - vmx * t;
      s.vx = vmx + vpy * sf + qm * ex * dt / 2; s.vy = vmy - vpx * sf + qm * ey * dt / 2;
      s.x += s.vx * dt; s.y += s.vy * dt; s.t += dt;
      if (++s.n % 6 === 0) { s.trail.push([s.x, s.y]); if (s.trail.length > 4000) s.trail.splice(0, 1000); }
      if (p.mode === 'region' && s.x < -1.5 * r && s.vx < 0) s.done = true;
      if (p.mode === 'selector') { if (s.x > 0 && s.x < 3 * r && Math.abs(s.y) > r) { s.hit = true; s.done = true; } if (s.x > 3.6 * r || Math.abs(s.y) > 2 * r) s.done = true; }
      if (s.t > 40 * z.T) s.done = true;
    },
    onDone(app) {
      const p = app.p, s = app.s, z = lz(p);
      if (p.mode === 'region') app.say(`ნაწილაკმა ნახევარწრეწირი შემოწერა და ${lenFmt(2 * z.r)}-ით (2r) გადაადგილებული გამოვიდა`, 'ok');
      if (p.mode === 'selector') {
        const vs = p.E * 1e3 / z.B;
        if (!s.hit && Math.abs(s.y) < .05 * z.r) app.say(`v = E/B = ${sci(vs)} მ/წმ: ელექტრული და მაგნიტური ძალები გაწონასწორდა`, 'ok');
        else app.say(`ნაწილაკი გადაიხარა: გადაუხვევლად გაფრინდება მხოლოდ v = E/B = ${sci(vs)} მ/წმ სიჩქარით`, 'bad');
      }
    },
    view(p) {
      const r = lz(p).r;
      if (p.mode === 'circle') { const z = lz(p), cy = -Math.sign(z.P.q * z.Bz) * r; return { x0: -1.5 * r, x1: 1.5 * r, y0: cy - 1.4 * r, y1: cy + 1.4 * r }; }
      if (p.mode === 'region') return { x0: -1.9 * r, x1: 1.6 * r, y0: -2.3 * r, y1: 2.3 * r };
      return { x0: -.9 * r, x1: 3.7 * r, y0: -1.5 * r, y1: 1.5 * r };
    },
    draw(G, s, p) {
      const C = L.C, ctx = G.ctx, z = lz(p), r = z.r, out = p.dir === 'out', v = G.vis();
      if (p.mode === 'circle') bGrid(G, v.x0, v.x1, v.y0, v.y1, out);
      if (p.mode === 'region') { ctx.save(); ctx.fillStyle = L.dark ? 'rgba(120,160,255,.07)' : 'rgba(80,130,220,.07)'; ctx.fillRect(G.X(0), 0, ctx.canvas.clientWidth, ctx.canvas.clientHeight); ctx.restore(); bGrid(G, 0, v.x1, v.y0, v.y1, out); G.line(0, v.y0, 0, v.y1, C.soft, 1.5, [6, 5]); }
      if (p.mode === 'selector') {
        bGrid(G, 0, 3 * r, -r, r, out);
        const up = Math.sign(z.Bz) > 0;   // E points up: the bottom plate is +
        [[r, !up], [-r, up]].forEach(([y, plus]) => { rrect(ctx, G.X(0), G.Y(y) - (y > 0 ? 10 : 0), 3 * r * G.s, 10, 3, C.metal, C.line, 1.5); for (let k = 1; k < 9; k++) sign(ctx, G.X(k * 3 * r / 9), G.Y(y) + (y > 0 ? -18 : 18), plus, 4); });
        for (let k = 1; k < 6; k++) { const x = G.X(k * 3 * r / 6); arrowPx(ctx, x + 14, G.Y(up ? -r * .7 : r * .7), 0, (up ? -1 : 1) * r * 1.2 * G.s, C.ghost, '', 1.5); }
        G.text('E', 3 * r, 0, { dx: 12, font: 'italic 600 15px "Cambria Math", serif', color: C.soft });
      }
      // the path and the particle
      G.path(s.trail.concat([[s.x, s.y]]), C.ball, 2.2);
      const P = z.P, col = P.q > 0 ? posCol() : negCol(), sp = Math.hypot(s.vx, s.vy) || 1;
      G.ball(s.x, s.y, 8, col); sign(ctx, G.X(s.x), G.Y(s.y), P.q > 0, 4, '#fff');
      arrowPx(ctx, G.X(s.x), G.Y(s.y), s.vx / sp * 55, -s.vy / sp * 55, C.vel, 'v');
      const inB = p.mode === 'circle' || p.mode === 'region' && s.x > 0 || p.mode === 'selector' && s.x > 0 && s.x < 3 * r;
      if (inB) {
        // magnetic force q v × B (B along z): (vy·Bz, −vx·Bz)·q
        const fx = P.q * s.vy * z.Bz, fy = -P.q * s.vx * z.Bz, fl = Math.hypot(fx, fy) || 1;
        arrowPx(ctx, G.X(s.x), G.Y(s.y), fx / fl * 42, -fy / fl * 42, C.force, 'F');
      }
      if (p.mode === 'circle') {
        const cy = -Math.sign(P.q * z.Bz) * r;   // the centre is on the side the force points to at the start
        G.circle(0, cy, r, C.ghost, null, 1.2, [4, 5]); G.line(0, cy, r * .7071, cy + r * .7071, C.soft, 1.2);
        G.text('r = ' + lenFmt(r), r * .35, cy + r * .35, { dx: 6, font: F13, bg: C.hl, color: C.onHl });
      }
      G.text(P.ka, s.x, s.y, { dy: -22, align: 'center', font: F12, color: C.soft });
    },
    readouts(s, p) {
      const z = lz(p), [tu, tn] = tUnit(z.T);
      return [['v', sci(Math.hypot(s.vx, s.vy)), 'მ/წმ'], ['r', lenFmt(z.r), ''], ['T', fmt(z.T / tu, 3), tn], ['F', sci(Math.abs(z.P.q) * z.v * z.B), 'ნ']];
    },
    formula(p) {
      const z = lz(p);
      if (p.mode === 'selector') return `სწორხაზოვნად: qE = qvB → v = E/B = ${sci(p.E * 1e3 / z.B)} მ/წმ`;
      return `r = mv/(|q|B) = ${sci(z.P.m)} · ${sci(z.v)} / (${sci(Math.abs(z.P.q))} · ${fmt(z.B, 3)}) = ${lenFmt(z.r)};   T = 2πm/(|q|B)`;
    },
    series(p) {
      const [tu, tn] = tUnit(lz(p).T);
      return [
        { ka: 'v_x, v_y', unit: '·10⁵ მ/წმ', tScale: tu, tUnit: tn, lines: [{ ka: 'v_x', get: s => s.vx / 1e5, color: 'vel' }, { ka: 'v_y', get: s => s.vy / 1e5, color: 'acc' }] },
        { ka: 'y(x)', unit: 'სმ', x: { ka: 'x', unit: 'სმ', get: s => s.x * 100 }, get: s => s.y * 100, zero: false },
      ];
    },
  });

  /* =====================================================================================================
     3. the Ampère force: a swinging wire, a DC motor
     ===================================================================================================== */
  const THREAD = .3, RM = 4, JM = .01;   // thread length; the motor's resistance and moment of inertia
  // the rotor seen from above (the axle points at you): a loop between the poles, ⊙/⊗ for its current
  function rotor(G, psi, i, half, opt = {}) {
    const C = L.C, ctx = G.ctx, ax = Math.cos(psi) * half, ay = Math.sin(psi) * half;
    // magnets and the field
    [[-1, 'N', NCOL()], [1, 'S', SCOL()]].forEach(([sd, n, col]) => { const x0 = sd < 0 ? -half * 2.6 : half * 1.6; G.box(x0 + half * .5, 0, half, half * 2.6, 0, col, n); });
    for (let k = -2; k <= 2; k++) arrowPx(ctx, G.X(-half * 1.45), G.Y(k * half * .55), (half * 2.9) * G.s, 0, C.ghost, '', 1.4);
    G.text('B', half * 1.45, half * 1.2, { font: 'italic 600 15px "Cambria Math", serif', color: C.soft });
    G.circle(0, 0, half, C.ghost, null, 1.2, [4, 5]);
    // the loop (seen edge-on) and its two sides
    G.line(-ax, -ay, ax, ay, L.dark ? '#d6a066' : '#c8763c', 6);
    const on = Math.abs(i) > 1e-4;
    curSym(ctx, G.X(ax), G.Y(ay), 10, i >= 0, C.ink, on ? (L.dark ? '#5a4632' : '#f1d2b4') : C.card);
    curSym(ctx, G.X(-ax), G.Y(-ay), 10, i < 0, C.ink, on ? (L.dark ? '#5a4632' : '#f1d2b4') : C.card);
    if (on && opt.forces) { const f = clamp(Math.sign(i) * (12 + 30 * Math.log10(1 + Math.abs(i))), -70, 70); arrowPx(ctx, G.X(ax), G.Y(ay), 0, -f, C.force, 'F'); arrowPx(ctx, G.X(-ax), G.Y(-ay), 0, f, C.force, 'F'); }
    // split ring (commutator) or two slip rings at the axle, brushes above and below
    const rr = 13, cx = G.X(0), cy = G.Y(0);
    ctx.save(); ctx.lineWidth = 5; ctx.strokeStyle = C.metal;
    if (opt.comm) { ctx.beginPath(); ctx.arc(cx, cy, rr, -psi + .25, -psi + Math.PI - .25); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, rr, -psi + Math.PI + .25, -psi + 2 * Math.PI - .25); ctx.stroke(); }
    else { ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 7); ctx.stroke(); }
    ctx.restore();
    rrect(ctx, cx - 5, cy - rr - 14, 10, 11, 2, C.ink, null); rrect(ctx, cx - 5, cy + rr + 3, 10, 11, 2, C.ink, null);
    dot(ctx, cx, cy, 3, C.ink);
  }
  const rotorHalf = S => Math.sqrt(S * 1e-4) / 2 * .9 + .02;
  const rotorView = S => { const h = rotorHalf(S); return { x0: -2.75 * h, x1: 2.75 * h, y0: -1.95 * h, y1: 1.7 * h }; };
  function motorStep(s, dt, p) {
    const S = p.S * 1e-4, NBS = p.N * p.B * S, sn = Math.sin(s.th), c = p.comm ? (sn >= 0 ? 1 : -1) : 1;
    s.eps = NBS * s.w * sn; s.i = (c * p.U - s.eps) / RM; s.M = NBS * s.i * sn;
    let M = s.M - .002 * s.w;
    if (Math.abs(s.w) < 1e-3 && Math.abs(M) <= p.Mf) { s.w = 0; }
    else { M -= p.Mf * Math.sign(s.w || M); s.w += M / JM * dt; }
    s.th += s.w * dt; s.t += dt;
  }
  reg('motor', {
    topics: ['ampere-force', 'loop-torque', 'motor-generator'],
    lead: 'მაგნიტური ველი დენიან გამტარზე ამპერის ძალით მოქმედებს: F = BIl sin α (მიმართულება — მარცხენა ხელის წესით). ჩარჩოზე ძალები მაბრუნებელ მომენტს ქმნის, M = NBIS sin θ — ასე მუშაობს ელექტროძრავა. კოლექტორი ყოველ ნახევარ ბრუნზე დენს აბრუნებს, რომ ჩარჩო ერთი მიმართულებით ბრუნავდეს.',
    try: 'მოხსენი კოლექტორი: ჩარჩო ირხევა და გაჩერდება. ძრავაში შეადარე დენი გაშვებისას და სრულ ბრუნზე — რატომ მცირდება ის (უკუ-ემძ)?',
    params: [
      { id: 'mode', ka: 'ცდა', type: 'select', options: [['swing', 'გამტარი მაგნიტში (საქანელა)'], ['motor', 'მუდმივი დენის ძრავა']], value: 'swing' },
      { id: 'I', ka: 'დენი I', min: -10, max: 10, step: .5, value: 4, unit: 'ა', live: true, show: p => p.mode === 'swing' },
      { id: 'B', ka: 'მაგნიტური ინდუქცია B', min: .05, max: 1, step: .05, value: .3, unit: 'ტლ', live: true },
      { id: 'Lw', ka: 'გამტარის სიგრძე ველში l', min: 5, max: 30, step: 1, value: 10, unit: 'სმ', live: true, show: p => p.mode === 'swing' },
      { id: 'm', ka: 'გამტარის მასა m', min: 5, max: 100, step: 1, value: 20, unit: 'გ', live: true, show: p => p.mode === 'swing' },
      { id: 'U', ka: 'ძაბვა U', min: 0, max: 12, step: .5, value: 6, unit: 'ვ', live: true, show: p => p.mode === 'motor' },
      { id: 'N', ka: 'ხვიების რიცხვი N', min: 10, max: 200, step: 10, value: 100, live: true, show: p => p.mode === 'motor' },
      { id: 'S', ka: 'ჩარჩოს ფართობი S', min: 20, max: 200, step: 10, value: 100, unit: 'სმ²', live: true, show: p => p.mode === 'motor' },
      { id: 'Mf', ka: 'ხახუნის მომენტი', min: 0, max: .3, step: .01, value: .05, unit: 'ნ·მ', live: true, show: p => p.mode === 'motor' },
      { id: 'comm', ka: 'კოლექტორი (დენის გადამრთველი)', type: 'check', value: true, show: p => p.mode === 'motor' },
    ],
    autoplay: true, dt: 5e-4, timeScale: p => p.mode === 'motor' ? .25 : 1,
    create: p => ({ t: 0, th: p.mode === 'motor' ? Math.PI / 2 + .3 : 0, w: 0, i: 0, eps: 0, M: 0, done: false }),
    step(s, dt, p) {
      if (p.mode === 'motor') return motorStep(s, dt, p);
      const m = p.m / 1000, F = p.B * p.I * p.Lw / 100;   // + = to the right (I out of the screen, B down)
      const acc = (F * Math.cos(s.th) - m * 9.8 * Math.sin(s.th)) / (m * THREAD) - 1.5 * s.w;
      s.w += acc * dt; s.th += s.w * dt; s.t += dt;
    },
    view: p => p.mode === 'motor' ? rotorView(p.S) : { x0: -.24, x1: .24, y0: -.14, y1: .36 },
    draw(G, s, p) {
      const C = L.C, ctx = G.ctx;
      if (p.mode === 'motor') { const hf = rotorHalf(p.S); rotor(G, s.th - Math.PI / 2, s.i, rotorHalf(p.S), { comm: p.comm, forces: true }); G.text('ხედი ზემოდან: ღერძი თქვენკენაა მიმართული', 0, -hf * 1.75, { align: 'center', font: F12, color: C.soft }); return; }
      // the magnet: N above, S below, drawn pale so the thread shows through
      ctx.save(); ctx.globalAlpha = .55; G.box(0, .085, .3, .05, 0, NCOL(), 'N'); G.box(0, -.085, .3, .05, 0, SCOL(), 'S'); ctx.restore();
      for (let k = -2; k <= 2; k++) arrowPx(ctx, G.X(k * .055), G.Y(.055), 0, .11 * G.s, C.ghost, '', 1.4);
      G.text('B', .15, 0, { dx: 8, font: 'italic 600 15px "Cambria Math", serif', color: C.soft });
      G.wall(-.08, .3, .08, .3);
      const wx = THREAD * Math.sin(s.th), wy = .3 - THREAD * Math.cos(s.th);
      G.line(0, .3, wx, wy, C.ink, 1.6);
      G.line(0, .3, 0, 0, C.ghost, 1, [3, 4]);
      curSym(ctx, G.X(wx), G.Y(wy), 11, p.I >= 0, C.ink, L.dark ? '#5a4632' : '#f1d2b4');
      const m = p.m / 1000, F = p.B * p.I * p.Lw / 100, k = 70 / (m * 9.8);
      arrowPx(ctx, G.X(wx), G.Y(wy), F * k, 0, C.force, 'F'); arrowPx(ctx, G.X(wx), G.Y(wy), 0, m * 9.8 * k, C.acc, 'mg', 2.5);
      G.text('α = ' + fmt(s.th * 180 / Math.PI, 1) + '°', 0, .3, { dy: 22, dx: 14, font: F13, bg: C.hl, color: C.onHl });
    },
    readouts(s, p) {
      if (p.mode === 'motor') return [['I', fmt(Math.abs(s.i), 3), 'ა'], ['n', fmt(Math.abs(s.w) * 60 / (2 * Math.PI), 3), 'ბრ/წთ'], ['M', fmt(s.M, 3), 'ნ·მ'], ['ℰ_უკუ', fmt(Math.abs(s.eps), 3), 'ვ']];
      const m = p.m / 1000, F = p.B * p.I * p.Lw / 100;
      return [['F', fmt(F * 1e3, 3), 'მნ'], ['mg', fmt(m * 9.8 * 1e3, 3), 'მნ'], ['α', fmt(s.th * 180 / Math.PI, 2), '°'], ['α_წონ', fmt(Math.atan2(F, m * 9.8) * 180 / Math.PI, 2), '°']];
    },
    formula(p) {
      if (p.mode === 'motor') return `M = NBIS sin θ, უდიდესი: ${fmt(p.N)} · ${fmt(p.B)} · ${fmt(p.U / RM, 3)} · ${fmt(p.S * 1e-4, 4)} = ${fmt(p.N * p.B * p.U / RM * p.S * 1e-4, 3)} ნ·მ (გაშვებისას)`;
      const F = p.B * Math.abs(p.I) * p.Lw / 100; return `F = BIl = ${fmt(p.B)} · ${fmt(Math.abs(p.I))} · ${fmt(p.Lw / 100)} = ${fmt(F * 1e3, 3)} მნ;   tg α = F/(mg)`;
    },
    series: p => p.mode === 'motor'
      ? [{ ka: 'n', unit: 'ბრ/წთ', window: 8, get: s => s.w * 60 / (2 * Math.PI) }, { ka: 'I', unit: 'ა', window: 3, get: s => s.i }, { ka: 'M', unit: 'ნ·მ', window: 3, get: s => s.M }]
      : [{ ka: 'α', unit: '°', window: 10, get: s => s.th * 180 / Math.PI }],
  });

  /* =====================================================================================================
     4. electromagnetic induction: a magnet and a coil, a sliding rod, a generator, self-induction
     ===================================================================================================== */
  const MAGM = 1.5, COIL_R = .03, RG = 20, COIL_X = [-.025, -.0125, 0, .0125, .025];   // magnet's moment (A·m²), coil radius, resistance
  // flux linkage of the coil for a magnet (a dipole) at xm: one turn at distance d gets μ₀mR²/(2(R² + d²)^{3/2})
  const linkage = (xm, p) => (p.pole === 'N' ? 1 : -1) * p.Nc / COIL_X.length * COIL_X.reduce((a, xc) => a + MU0 * MAGM * COIL_R * COIL_R / (2 * Math.pow(COIL_R * COIL_R + (xc - xm) ** 2, 1.5)), 0);
  const tauL = p => p.Lh / p.Rs;
  reg('induction', {
    topics: ['em-induction', 'faraday-law', 'lenz', 'motor-generator', 'self-induction', 'coil-energy'],
    lead: 'როცა კოჭში მაგნიტური ნაკადი იცვლება, მასში ემძ აღიძვრება: ℰ = −ΔΦ/Δt (ფარადეის კანონი). ინდუქციური დენი ისეა მიმართული, რომ ხელს უშლის ნაკადის ცვლილებას (ლენცის წესი): მიახლოებულ მაგნიტს კოჭი იმავე პოლუსით ხვდება და განიზიდავს.',
    try: 'მაგნიტი ჯერ ნელა, მერე სწრაფად შეიტანე კოჭში: როდის არის დენი დიდი? გაჩერებულ მაგნიტთან დენი არ არის. ღეროს ცდაში ნახე, როგორ ამუხრუჭებს ინდუქციური დენი მოძრაობას.',
    params: [
      { id: 'mode', ka: 'ცდა', type: 'select', options: [['magnet', 'მაგნიტი და კოჭა'], ['rail', 'ღერო რელსებზე'], ['generator', 'გენერატორი'], ['self', 'თვითინდუქცია']], value: 'magnet' },
      { id: 'pole', ka: 'კოჭისკენ მიმართული პოლუსი', type: 'select', options: [['N', 'ჩრდილოეთი (N)'], ['S', 'სამხრეთი (S)']], value: 'N', live: true, show: p => p.mode === 'magnet' },
      { id: 'Nc', ka: 'კოჭის ხვიები N', min: 50, max: 1000, step: 50, value: 300, live: true, show: p => p.mode === 'magnet' },
      { id: 'auto', ka: 'მაგნიტი თავისით მოძრაობს', type: 'check', value: false, show: p => p.mode === 'magnet' },
      { id: 'f', ka: 'რხევის სიხშირე', min: .2, max: 3, step: .1, value: .6, unit: 'ჰც', live: true, show: p => p.mode === 'magnet' || p.mode === 'generator' },
      { id: 'drive', ka: 'ღეროს მოძრაობა', type: 'select', options: [['push', 'ერთი ბიძგი (v₀)'], ['force', 'მუდმივი ძალით'] ], value: 'push', show: p => p.mode === 'rail' },
      { id: 'B', ka: 'მაგნიტური ინდუქცია B', min: .1, max: 2, step: .1, value: 1, unit: 'ტლ', show: p => p.mode === 'rail' || p.mode === 'generator' },
      { id: 'Lr', ka: 'რელსებს შორის მანძილი l', min: .2, max: 1, step: .05, value: .5, unit: 'მ', show: p => p.mode === 'rail' },
      { id: 'Rr', ka: 'წინაღობა R', min: .2, max: 5, step: .1, value: 1, unit: 'Ω', show: p => p.mode === 'rail' },
      { id: 'mr', ka: 'ღეროს მასა m', min: .05, max: 1, step: .05, value: .2, unit: 'კგ', show: p => p.mode === 'rail' },
      { id: 'v0', ka: 'საწყისი სიჩქარე v₀', min: .5, max: 4, step: .1, value: 2, unit: 'მ/წმ', show: p => p.mode === 'rail' && p.drive === 'push' },
      { id: 'Fr', ka: 'წევის ძალა F', min: .05, max: 1, step: .05, value: .2, unit: 'ნ', show: p => p.mode === 'rail' && p.drive === 'force' },
      { id: 'Ng', ka: 'ჩარჩოს ხვიები N', min: 10, max: 500, step: 10, value: 100, live: true, show: p => p.mode === 'generator' },
      { id: 'Sg', ka: 'ჩარჩოს ფართობი S', min: 20, max: 200, step: 10, value: 100, unit: 'სმ²', live: true, show: p => p.mode === 'generator' },
      { id: 'Ur', ka: 'ბატარეის ძაბვა U', min: 1, max: 12, step: .5, value: 6, unit: 'ვ', show: p => p.mode === 'self' },
      { id: 'Rs', ka: 'ტოტის წინაღობა R', min: 2, max: 50, step: 1, value: 10, unit: 'Ω', show: p => p.mode === 'self' },
      { id: 'Lh', ka: 'კოჭის ინდუქციურობა L', min: .2, max: 10, step: .1, value: 2, unit: 'ჰნ', show: p => p.mode === 'self' },
    ],
    autoplay: true,
    dt: p => p.mode === 'self' ? tauL(p) / 400 : 5e-4,
    timeScale: p => p.mode === 'self' ? tauL(p) / 1.5 : 1,
    create(p, app) {
      if (p.mode === 'magnet') { const x = app && app.data.xt != null ? app.data.xt : -.12; return { t: 0, xm: x, phi: linkage(x, p), eps: 0, done: false }; }
      if (p.mode === 'rail') return { t: 0, x: .5, v: p.drive === 'push' ? p.v0 : 0, ph: 0, done: false };
      if (p.mode === 'generator') return { t: 0, th: 0, ph: 0, done: false };
      return { t: 0, sw: 'off', t0: 0, i1: 0, i2: 0, done: true };
    },
    onReset(app) { if (app.p.mode === 'self') app.say('დააჭირე „ჩართვა“: ორივე ნათურა ერთნაირი წინაღობისაა, მაგრამ ერთს კოჭი აქვს მიმდევრობით.', '', 6000); },
    step(s, dt, p, app) {
      s.t += dt;
      if (p.mode === 'magnet') {
        const xt = p.auto ? -.085 + .1 * Math.sin(2 * Math.PI * p.f * s.t) : (app.data.xt != null ? app.data.xt : s.xm);
        if (p.auto) app.data.xt = s.xm;   // switching it off leaves the magnet where it is
        s.xm += (xt - s.xm) * Math.min(1, dt / .05);
        const phi = linkage(s.xm, p), raw = -(phi - s.phi) / dt; s.phi = phi;
        s.eps += (raw - s.eps) * Math.min(1, dt / .015);
        return;
      }
      if (p.mode === 'rail') {
        const k = (p.B * p.Lr) ** 2 / p.Rr, F = p.drive === 'force' ? p.Fr : 0;
        s.v += (F - k * s.v) / p.mr * dt; s.x += s.v * dt; s.ph += s.v * dt * 1.5;
        if (s.x > 3.9 || p.drive === 'push' && s.v < 1e-3) s.done = true;
        return;
      }
      if (p.mode === 'generator') { const w = 2 * Math.PI * p.f; s.th = w * s.t; s.ph += Math.abs(genEps(s, p)) * dt; return; }
      // self-induction: branch 1 = lamp + R, branch 2 = lamp + coil (resistance R)
      const R = p.Rs, Lh = p.Lh;
      if (s.sw === 'on') { s.i1 = p.Ur / R; const t = p.Ur / R; s.i2 = t + (s.i2 - t) * Math.exp(-dt * R / Lh); }
      else if (s.sw === 'open') { s.i2 *= Math.exp(-dt * 2 * R / Lh); s.i1 = -s.i2; }
      if (s.t - s.t0 > 7 * tauL(p)) s.done = true;
    },
    view(p, s) {
      if (p.mode === 'magnet') return { x0: -.2, x1: .2, y0: -.16, y1: .07 };
      if (p.mode === 'rail') { const h = p.Lr / 2 + .45; return { x0: -.4, x1: 4.2, y0: -h, y1: h }; }
      if (p.mode === 'generator') return rotorView(p.Sg);
      return ANY();
    },
    draw(G, s, p) {
      const C = L.C, ctx = G.ctx;
      if (p.mode === 'magnet') return drawMagnetCoil(G, s, p);
      if (p.mode === 'rail') {
        const h = p.Lr / 2, I = p.B * p.Lr * s.v / p.Rr;
        bGrid(G, .2, 4.2, -h, h, false, 40);
        G.line(0, h, 4.2, h, C.metal, 6); G.line(0, -h, 4.2, -h, C.metal, 6);
        G.line(0, h, 0, -h, C.ink, 2.5); rrect(ctx, G.X(0) - 9, G.Y(h * .45), 18, (h * .9) * G.s, 3, C.card, C.ink, 2); G.text(fmt(p.Rr) + ' Ω', 0, 0, { dx: -16, align: 'right', font: F12 });
        G.line(s.x, h + .08, s.x, -h - .08, L.dark ? '#d6a066' : '#c8763c', 8);
        if (I > 1e-4) {
          const loop = [[G.X(s.x), G.Y(-h)], [G.X(s.x), G.Y(h)], [G.X(0), G.Y(h)], [G.X(0), G.Y(-h)], [G.X(s.x), G.Y(-h)]];
          flowDots(ctx, loop, s.ph, 30, C.acc, 3.2);
        }
        const k = 60, F = p.drive === 'force' ? p.Fr : 0, FA = p.B * p.B * p.Lr * p.Lr * s.v / p.Rr;
        arrowPx(ctx, G.X(s.x), G.Y(h + .2), clamp(s.v, 0, 4) * 30, 0, C.vel, 'v');
        if (F) arrowPx(ctx, G.X(s.x), G.Y(0) - 10, F / Math.max(F, .05) * k * .9, 0, C.acc, 'F');
        if (FA > 1e-4) arrowPx(ctx, G.X(s.x), G.Y(0) + 12, -clamp(FA / Math.max(F || p.B * p.B * p.Lr * p.Lr * p.v0 / p.Rr, 1e-6), 0, 1.5) * k * .9, 0, C.force, 'F_A');
        G.text('B ⊗ ეკრანში', 4.2, h + .3, { align: 'right', font: F12, color: C.soft });
        return;
      }
      if (p.mode === 'generator') {
        const e = genEps(s, p), Em = genMax(p), lit = Math.abs(e) / Em;
        rotor(G, s.th, e, rotorHalf(p.Sg), { comm: false });
        // a lamp on the slip rings
        const hf = rotorHalf(p.Sg), lx = G.X(hf * 2.1), ly = G.Y(-hf * 1.5);
        if (lit > .05) { const gr = ctx.createRadialGradient(lx, ly, 4, lx, ly, 34); gr.addColorStop(0, `rgba(255,214,70,${.75 * lit})`); gr.addColorStop(1, 'rgba(255,214,70,0)'); ctx.save(); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(lx, ly, 34, 0, 7); ctx.fill(); ctx.restore(); }
        dot(ctx, lx, ly, 12, lit > .05 ? `rgba(255,226,120,${.4 + .6 * lit})` : C.card, C.ink);
        seg(ctx, [[G.X(0), G.Y(0) + 27], [G.X(0), ly + 26], [lx, ly + 26], [lx, ly + 12]], C.ink, 2);
        return;
      }
      drawSelf(G, s, p);
    },
    readouts(s, p) {
      if (p.mode === 'magnet') return [['Φ', fmt(s.phi * 1e3, 3), 'მვბ'], ['ℰ', fmt(s.eps * 1e3, 3), 'მვ'], ['I', fmt(s.eps / RG * 1e3, 3), 'მა']];
      if (p.mode === 'rail') { const e = p.B * p.Lr * s.v; return [['v', fmt(s.v, 3), 'მ/წმ'], ['ℰ', fmt(e, 3), 'ვ'], ['I', fmt(e / p.Rr, 3), 'ა'], ['F_A', fmt(p.B * p.Lr * e / p.Rr, 3), 'ნ']]; }
      if (p.mode === 'generator') { const e = genEps(s, p); return [['ℰ', fmt(e, 3), 'ვ'], ['ℰ_max', fmt(genMax(p), 3), 'ვ'], ['f', fmt(p.f), 'ჰც']]; }
      return [['I_1', fmt(s.i1, 3), 'ა'], ['I_2', fmt(s.i2, 3), 'ა'], ['τ', fmt(tauL(p), 3), 'წმ'], ['W', fmt(p.Lh * s.i2 * s.i2 / 2, 3), 'ჯ']];
    },
    formula(p) {
      if (p.mode === 'magnet') return 'ℰ = −NΔΦ₁/Δt: ემძ მით მეტია, რაც სწრაფად იცვლება ნაკადი';
      if (p.mode === 'rail') return p.drive === 'force' ? `ℰ = Blv, I = ℰ/R, F_A = B²l²v/R; დამყარებული სიჩქარე v = FR/(B²l²) = ${fmt(p.Fr * p.Rr / (p.B * p.Lr) ** 2, 3)} მ/წმ` : 'ℰ = Blv, I = ℰ/R; ამპერის ძალა F_A = B²l²v/R მოძრაობას ამუხრუჭებს (ლენცის წესი)';
      if (p.mode === 'generator') return `ℰ = NBSω sin ωt,   ℰ_max = ${fmt(p.Ng)} · ${fmt(p.B)} · ${fmt(p.Sg * 1e-4, 4)} · ${fmt(2 * Math.PI * p.f, 3)} = ${fmt(genMax(p), 3)} ვ`;
      return `ℰ_თვ = −L·ΔI/Δt;   τ = L/R = ${fmt(tauL(p), 3)} წმ;   კოჭის ენერგია W = LI²/2`;
    },
    series(p) {
      if (p.mode === 'magnet') return [{ ka: 'ℰ', unit: 'მვ', window: 8, get: s => s.eps * 1e3 }, { ka: 'Φ', unit: 'მვბ', window: 8, get: s => s.phi * 1e3 }];
      if (p.mode === 'rail') return [{ ka: 'v', unit: 'მ/წმ', get: s => s.v }, { ka: 'I', unit: 'ა', get: (s, p) => p.B * p.Lr * s.v / p.Rr }];
      if (p.mode === 'generator') return [{ ka: 'ℰ', unit: 'ვ', window: 4, get: (s, p) => genEps(s, p) }];
      return [{ ka: 'I_1, I_2', unit: 'ა', lines: [{ ka: 'I₁ (რეზისტორი)', get: s => s.i1, color: 'vel' }, { ka: 'I₂ (კოჭა)', get: s => s.i2, color: 'acc' }] }];
    },
    actions: [
      { ka: 'ჩართვა', icon: 'fa-toggle-on', show: p => p.mode === 'self', run(app) { const s = app.s; s.sw = 'on'; s.t0 = s.t; s.done = false; app.say(null); app.play(true); } },
      { ka: 'გამორთვა', icon: 'fa-toggle-off', show: p => p.mode === 'self', run(app) { const s = app.s; if (s.sw !== 'on') return; s.sw = 'open'; s.t0 = s.t; s.done = false; app.play(true); } },
      { ka: 'ბიძგი', icon: 'fa-hand', show: p => p.mode === 'rail', run(app) { app.reset(); app.play(true); } },
    ],
    pointer: {
      hover(w, s, p) { return p.mode === 'magnet' && !p.auto && Math.abs(w.x - s.xm) < .05 && Math.abs(w.y - .0) < .03; },
      down(w, s, p, app) { if (!this.hover(w, s, p)) return false; app.data.off = s.xm - w.x; return true; },
      move(w, s, p, app) { app.data.xt = clamp(w.x + app.data.off, -.19, .19); if (!app.playing) app.play(true); },
    },
  });
  // more helpers for the later area files
  Object.assign(L.px, { arrowPx, curSym, sci, lenFmt, tUnit, needle });
  const genMax = p => p.Ng * p.B * p.Sg * 1e-4 * 2 * Math.PI * p.f;
  const genEps = (s, p) => genMax(p) * Math.sin(s.th);
  function drawMagnetCoil(G, s, p) {
    const C = L.C, ctx = G.ctx, R = COIL_R, x0 = -.032, x1 = .032, I = s.eps / RG;
    // the coil: back halves of the turns pale, front halves strong
    const cu = L.dark ? '#d6a066' : '#c8763c', n = 11;
    for (let k = 0; k < n; k++) { const x = x0 + (x1 - x0) * k / (n - 1); ctx.save(); ctx.strokeStyle = cu; ctx.globalAlpha = .35; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(G.X(x), G.Y(0), R * G.s * .25, R * G.s, 0, Math.PI / 2, Math.PI * 1.5); ctx.stroke(); ctx.restore(); }
    // the magnet (it can pass through the coil)
    const mx = s.xm, hl = .04, hh = .011, front = p.pole, back = front === 'N' ? 'S' : 'N';
    G.box(mx - hl / 2, 0, hl, hh * 2, 0, back === 'N' ? NCOL() : SCOL(), back);
    G.box(mx + hl / 2, 0, hl, hh * 2, 0, front === 'N' ? NCOL() : SCOL(), front);
    for (let k = 0; k < n; k++) { const x = x0 + (x1 - x0) * k / (n - 1); ctx.save(); ctx.strokeStyle = cu; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.ellipse(G.X(x), G.Y(0), R * G.s * .25, R * G.s, 0, -Math.PI / 2, Math.PI / 2); ctx.stroke(); ctx.restore(); }
    // the coil as a magnet: which end is N while the current flows (it opposes the change)
    if (Math.abs(I) > 2e-4) {
      const rightN = I > 0;
      txt(ctx, rightN ? 'S' : 'N', G.X(x0) - 22, G.Y(R) - 10, { align: 'center', font: F13, bg: rightN ? SCOL() : NCOL(), fg: '#fff' });
      txt(ctx, rightN ? 'N' : 'S', G.X(x1) + 22, G.Y(R) - 10, { align: 'center', font: F13, bg: rightN ? NCOL() : SCOL(), fg: '#fff' });
    }
    // wires to the galvanometer, and the current in them
    const gx = G.X(0), gy = G.Y(-.115), gr = 34;
    const wl = [[G.X(x0), G.Y(-R)], [G.X(x0), gy], [gx - gr, gy]], wr = [[gx + gr, gy], [G.X(x1), gy], [G.X(x1), G.Y(-R)]];
    seg(ctx, wl, C.ink, 2); seg(ctx, wr, C.ink, 2);
    if (Math.abs(I) > 2e-4) { s.fp = (s.fp || 0) + I * 40 * (1 / 60); const dir = I > 0; flowDots(ctx, dir ? wr : wl.slice().reverse(), Math.abs(s.fp) % 1, 22, C.acc, 3); flowDots(ctx, dir ? wl : wr.slice().reverse(), Math.abs(s.fp) % 1, 22, C.acc, 3); }
    // galvanometer: zero in the middle
    ctx.save(); ctx.fillStyle = C.card; ctx.strokeStyle = C.line; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(gx, gy, gr, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    for (let k = -4; k <= 4; k++) { const a = -Math.PI / 2 + k * .3; ctx.beginPath(); ctx.moveTo(gx + Math.cos(a) * gr * .8, gy + Math.sin(a) * gr * .8); ctx.lineTo(gx + Math.cos(a) * gr * .92, gy + Math.sin(a) * gr * .92); ctx.stroke(); }
    const a = -Math.PI / 2 + clamp(I / .02, -1, 1) * 1.2; ctx.strokeStyle = C.acc; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(a) * gr * .85, gy + Math.sin(a) * gr * .85); ctx.stroke(); ctx.restore();
    txt(ctx, 'G', gx, gy - 10, { align: 'center', font: F13, color: C.soft });
    if (!p.auto) G.text('გადაათრიე მაგნიტი', mx, hh, { align: 'center', dy: -16, font: F12, color: C.soft });
  }
  function drawSelf(G, s, p) {
    const C = L.C, ctx = G.ctx, A = G.area, w = Math.min(A.w - 60, 440), h = Math.min(A.h - 60, 250), x0 = A.x + (A.w - w) / 2, y0 = A.y + (A.h - h) / 2;
    const xa = x0 + w * .45, xb = x0 + w, I0 = p.Ur / p.Rs;
    // battery + switch on the left, two branches on the right
    seg(ctx, [[x0, y0 + h / 2 - 22], [x0, y0], [x0 + w * .15, y0]], C.ink); seg(ctx, [[x0 + w * .15 + 40, y0], [xb, y0], [xb, y0 + h * .2]], C.ink);
    seg(ctx, [[x0, y0 + h / 2 + 22], [x0, y0 + h], [xb, y0 + h], [xb, y0 + h * .82]], C.ink);
    batterySym(ctx, x0, y0 + h / 2 + 22, x0, y0 + h / 2 - 22); txt(ctx, fmt(p.Ur) + ' ვ', x0 - 14, y0 + h / 2, { align: 'right', font: F13 });
    const sx = x0 + w * .15; dot(ctx, sx, y0, 4, C.card, C.ink); dot(ctx, sx + 40, y0, 4, C.card, C.ink); seg(ctx, [[sx, y0], s.sw === 'on' ? [sx + 38, y0 - 3] : [sx + 32, y0 - 22]], C.ink, 3);
    seg(ctx, [[xa, y0], [xa, y0 + h * .3]], C.ink); seg(ctx, [[xa, y0 + h * .7], [xa, y0 + h]], C.ink);
    dot(ctx, xa, y0, 4, C.ink); dot(ctx, xa, y0 + h, 4, C.ink);
    // branch 1: a resistor and a lamp; branch 2: a coil and a lamp
    const lamp = (x, y, i, name) => {
      const lit = clamp(Math.abs(i) / I0, 0, 1.4);
      if (lit > .03) { const gr = ctx.createRadialGradient(x, y, 4, x, y, 40); gr.addColorStop(0, `rgba(255,214,70,${.7 * Math.min(1, lit)})`); gr.addColorStop(1, 'rgba(255,214,70,0)'); ctx.save(); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, 40, 0, 7); ctx.fill(); ctx.restore(); }
      dot(ctx, x, y, 14, lit > .03 ? `rgba(255,226,120,${.35 + .65 * Math.min(1, lit)})` : C.card, C.ink);
      ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 10, y - 10); ctx.lineTo(x + 10, y + 10); ctx.moveTo(x + 10, y - 10); ctx.lineTo(x - 10, y + 10); ctx.stroke(); ctx.restore();
      txt(ctx, name, x + 22, y, { font: F13 });
    };
    rrect(ctx, xa - 9, y0 + h * .3, 18, h * .16, 3, C.card, C.ink); txt(ctx, 'R', xa + 16, y0 + h * .38, { font: F13 });
    seg(ctx, [[xa, y0 + h * .46], [xa, y0 + h * .56]], C.ink); lamp(xa, y0 + h * .6, s.i1, '1');
    seg(ctx, [[xa, y0 + h * .6 + 14], [xa, y0 + h * .7]], C.ink);
    // the coil: loops
    const cy0 = y0 + h * .2, cy1 = y0 + h * .48;
    ctx.save(); ctx.strokeStyle = L.dark ? '#d6a066' : '#c8763c'; ctx.lineWidth = 3; ctx.beginPath();
    for (let k = 0; k < 5; k++) { const yy = cy0 + (cy1 - cy0) * (k + .5) / 5; ctx.moveTo(xb, yy - (cy1 - cy0) / 10); ctx.arc(xb, yy, (cy1 - cy0) / 10, -Math.PI / 2, Math.PI / 2); }
    ctx.stroke(); ctx.restore(); txt(ctx, 'L', xb + 22, (cy0 + cy1) / 2, { font: F13 });
    seg(ctx, [[xb, cy1], [xb, y0 + h * .6 - 14]], C.ink); lamp(xb, y0 + h * .6, s.i2, '2'); seg(ctx, [[xb, y0 + h * .6 + 14], [xb, y0 + h * .82]], C.ink);
    txt(ctx, s.sw === 'on' ? 'ჩართულია' : s.sw === 'open' ? 'გამოირთო' : 'გამორთულია', sx + 20, y0 - 26, { align: 'center', font: F13, bg: C.hl });
  }
})();
