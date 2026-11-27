/*
 * The board (board.html): a chosen problem on top, tools below.
 *   ?p=<grade>-<year>-<quiz>-<n>   problem (same id as QuizProgress; text from data/problems.json, answer and solution
 *                                  from the quiz file, shown only when asked)
 *   ?tool=draw|graph|geometry               which tool is open (default draw)
 *   - draw: freehand canvas (pen, eraser, 3 colours, undo); strokes saved in localStorage "board:<problem id | free>"
 *   - geometry: construction board on JSXGraph (points, lines, circles, intersections, bisectors, measurements) and
 *     compass-and-straightedge tasks that check the result; nothing saved
 *   - graph: function lab on JSXGraph (loaded the first time this tab opens): quadratic, linear, transformations,
 *     own formula (own safe parser, no eval) and a challenge ("pass the parabola through 3 points"); state in "board:graph"
 * Nothing here is saved to the database: no XP, no progress.
 */
(function () {
  "use strict";

  const $ = id => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const LETTERS = ["ა", "ბ", "გ", "დ", "ე", "ვ"];
  const JSX_VERSION = "1.9.2";

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const cssVar = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const isDark = () => document.documentElement.dataset.theme === "dark";
  const store = {
    get(key) { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private window / full */ } },
  };
  const fmt = n => String(Math.round(n * 100) / 100).replace("-", "−");
  const typeset = nodes => {
    if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise(nodes).catch(() => {});
    else window.addEventListener("load", () => window.MathJax && MathJax.typesetPromise && MathJax.typesetPromise(nodes), { once: true });
  };

  // ================================================================ problem
  const idMatch = /^(\d+)-(\d{4}-\d{2})-(\d+)-(\d+)$/.exec(params.get("p") || "");
  const problemId = idMatch ? idMatch[0] : null;

  function showProblem() {
    const body = $("bdProblemBody");
    if (!idMatch) {
      $("bdProblemTitle").textContent = "ამოცანა არ არის არჩეული";
      body.innerHTML = `<p>ამოცანის გადასატანად გახსენი <a href="problems.html">ამოცანების გვერდი</a> ან ქვიზი და დააჭირე „დაფაზე“. დაფა ამოცანის გარეშეც მუშაობს.</p>`;
      $("bdProblem").open = false;
      return;
    }
    document.body.classList.add("has-problem");
    const [, g, y, q, n] = idMatch;
    $("bdProblemTitle").textContent = `მე-${g} კლასი · ${y.replace("-", "/")} · ქვიზი ${q} · №${n}`;
    body.innerHTML = `<p class="bd-note-muted">იტვირთება...</p>`;
    fetch("data/problems.json", { cache: "no-cache" })
      .then(r => (r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status))))
      .then(rows => {
        const p = rows.find(r => r.g === +g && r.y === y && r.q === +q && r.n === +n);
        if (!p) throw new Error("problem not found");
        renderProblem(p);
      })
      .catch(e => {
        console.error(e);
        body.innerHTML = `<p>ამოცანა ვერ მოიძებნა. <a href="problems.html">ამოცანების გვერდი</a></p>`;
      });
  }

  function renderProblem(p) {
    const body = $("bdProblemBody");
    body.innerHTML =
      `<div class="bd-question">${p.in ? `<div class="bd-intro">${p.in}</div>` : ""}${p.x}</div>` +
      (p.i ? `<img class="bd-image" src="${esc(p.i)}" alt="${p.n}-ე ამოცანის ნახაზი">` : "") +
      (p.o && p.o.length
        ? `<ul class="bd-options">${p.o.map((o, i) => `<li><span class="bd-letter">${LETTERS[i] || i + 1})</span> ${o}</li>`).join("")}</ul>`
        : "") +
      `<details class="bd-solution"><summary>პასუხი და ამოხსნა</summary><div class="bd-solution-body"><p class="bd-note-muted">იტვირთება...</p></div></details>` +
      `<p class="bd-links"><a href="quiz.html?class=${p.g}&year=${p.y}&number=${p.q}">ქვიზში გახსნა <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i></a></p>`;
    typeset([body]);

    const det = body.querySelector(".bd-solution");
    let loaded = false;
    det.addEventListener("toggle", () => {
      if (!det.open || loaded) return;
      loaded = true;
      const out = det.querySelector(".bd-solution-body");
      QuizPractice.loadQuizScript(`quizzes/class-${p.g}/${p.y}/quiz-${p.q}.js`).then(list => {
        const src = list && list[p.n - 1];
        if (!src) { out.innerHTML = `<p>ამოხსნა ვერ ჩაიტვირთა.</p>`; return; }
        const right = [].concat(src.correct).filter(i => Number.isInteger(i) && p.o && p.o[i] !== undefined);
        out.innerHTML =
          (right.length ? `<p><strong>სწორი პასუხი:</strong> ${right.map(i => `${LETTERS[i]}) ${p.o[i]}`).join("; ")}</p>` : "") +
          (src.solution ? `<div>${src.solution}</div>` : right.length ? "" : `<p>ამ ამოცანას ამოხსნა არ აქვს.</p>`);
        typeset([out]);
      }).catch(() => { out.innerHTML = `<p>ამოხსნა ვერ ჩაიტვირთა.</p>`; });
    });
  }

  // ================================================================ tabs
  const tools = { draw: false, graph: false, geometry: false };   // which tool has been started
  const PANELS = { draw: "panelDraw", graph: "panelGraph", geometry: "panelGeo" };

  /** JSXGraph (function lab and geometry builder share it): loaded once, the first time a tab needs it. */
  let jsxLoading = null;
  function loadJSX() {
    if (window.JXG && JXG.JSXGraph) return Promise.resolve();
    if (jsxLoading) return jsxLoading;
    jsxLoading = new Promise((resolve, reject) => {
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = `https://cdn.jsdelivr.net/npm/jsxgraph@${JSX_VERSION}/distrib/jsxgraph.css`;
      document.head.appendChild(css);
      const s = document.createElement("script");
      s.src = `https://cdn.jsdelivr.net/npm/jsxgraph@${JSX_VERSION}/distrib/jsxgraphcore.js`;
      s.onload = resolve;
      s.onerror = () => { jsxLoading = null; reject(new Error("JSXGraph failed to load")); };
      document.head.appendChild(s);
    });
    return jsxLoading;
  }

  function openTool(name, push) {
    if (!(name in tools)) name = "draw";
    document.querySelectorAll(".bd-tabs [role=tab]").forEach(t => {
      const on = t.dataset.tool === name;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
    });
    Object.entries(PANELS).forEach(([tool, id]) => { $(id).hidden = tool !== name; });
    if (push) {
      const q = new URLSearchParams(location.search);
      q.set("tool", name);
      history.replaceState(null, "", location.pathname + "?" + q);
    }
    ({ draw, graph, geometry })[name].start();
  }
  document.querySelector(".bd-tabs").addEventListener("click", e => {
    const t = e.target.closest("[role=tab]");
    if (t) openTool(t.dataset.tool, true);
  });
  document.querySelector(".bd-tabs").addEventListener("keydown", e => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const names = Object.keys(tools);
    const cur = names.indexOf(document.querySelector(".bd-tabs [aria-selected=true]").dataset.tool);
    const next = names[(cur + (e.key === "ArrowRight" ? 1 : names.length - 1)) % names.length];
    openTool(next, true);
    document.querySelector(`.bd-tabs [data-tool=${next}]`).focus();
  });

  // Ctrl/Cmd+Z undoes the last step of the open tool (the drawing or the geometry construction).
  // e.code, not e.key: on a Georgian keyboard layout the Z key gives a Georgian letter.
  document.addEventListener("keydown", e => {
    if (e.code !== "KeyZ" || !(e.ctrlKey || e.metaKey) || e.shiftKey || e.altKey) return;
    if (e.target.closest && e.target.closest("input, textarea, select, [contenteditable]")) return;
    const sel = document.querySelector(".bd-tabs [aria-selected=true]");
    const id = sel && ({ draw: "drawUndo", geometry: "geoUndo" })[sel.dataset.tool];
    const el = id && document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.click();
  });

  // ================================================================ drawing
  const draw = (function () {
    const KEY = "board:" + (problemId || "free");
    const COLORS = { k: () => cssVar("--text-primary"), r: () => (isDark() ? "#ff7a6b" : "#d23a2c"), b: () => cssVar("--primary-color") };
    let canvas, ctx, W = 0, H = 0;
    let strokes = [], history = [];     // stroke = { c: colour key, w: 1|2, p: [x, y, x, y...] }, x and y in units of the canvas width
    let tool = "pen", color = "k", thick = false, current = null, saveTimer = 0;

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint();
    }

    function paintStroke(s) {
      ctx.strokeStyle = ctx.fillStyle = COLORS[s.c]();
      ctx.lineWidth = s.w === 2 ? 5 : 2.5;
      ctx.lineCap = ctx.lineJoin = "round";
      const p = s.p;
      if (p.length < 4) { ctx.beginPath(); ctx.arc(p[0] * W, p[1] * W, ctx.lineWidth / 2, 0, 7); ctx.fill(); return; }
      ctx.beginPath();
      ctx.moveTo(p[0] * W, p[1] * W);
      for (let i = 2; i < p.length - 2; i += 2) {    // smooth: curve through the midpoints
        ctx.quadraticCurveTo(p[i] * W, p[i + 1] * W, (p[i] + p[i + 2]) / 2 * W, (p[i + 1] + p[i + 3]) / 2 * W);
      }
      ctx.lineTo(p[p.length - 2] * W, p[p.length - 1] * W);
      ctx.stroke();
    }
    function paint() {
      ctx.clearRect(0, 0, W, H);
      strokes.forEach(paintStroke);
      if (current) paintStroke(current);
    }

    function save() {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        const data = JSON.stringify(strokes);
        if (data.length < 400000) store.set(KEY, strokes);
      }, 300);
    }
    function change(next) {                       // every change keeps the old list for "undo"
      history.push(strokes);
      if (history.length > 60) history.shift();
      strokes = next;
      paint(); save();
    }

    const at = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) / W, (e.clientY - r.top) / W]; };
    function eraseAt(x, y) {
      const r = 12 / W;
      const keep = strokes.filter(s => {
        for (let i = 0; i < s.p.length; i += 2) if (Math.hypot(s.p[i] - x, s.p[i + 1] - y) < r) return false;
        return true;
      });
      if (keep.length !== strokes.length) change(keep);
    }

    function bind() {
      canvas.addEventListener("pointerdown", e => {
        if (e.button > 0) return;
        canvas.setPointerCapture(e.pointerId);
        const [x, y] = at(e);
        if (tool === "eraser") { current = { erasing: true }; eraseAt(x, y); return; }
        current = { c: color, w: thick ? 2 : 1, p: [x, y] };
        paint();
      });
      canvas.addEventListener("pointermove", e => {
        if (!current) return;
        const [x, y] = at(e);
        if (current.erasing) { eraseAt(x, y); return; }
        const p = current.p;
        if (Math.hypot(x - p[p.length - 2], y - p[p.length - 1]) * W < 1.5) return;
        p.push(Math.round(x * 1e4) / 1e4, Math.round(y * 1e4) / 1e4);
        paint();
      });
      const end = () => {
        if (!current) return;
        const s = current;
        current = null;
        if (!s.erasing) change(strokes.concat([s]));
      };
      canvas.addEventListener("pointerup", end);
      canvas.addEventListener("pointercancel", end);

      const bar = document.querySelector("#panelDraw .bd-bar");
      const press = (btn, on) => btn.setAttribute("aria-pressed", String(on));
      bar.addEventListener("click", e => {
        const b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.draw) {
          tool = b.dataset.draw;
          bar.querySelectorAll("[data-draw]").forEach(x => press(x, x === b));
          canvas.dataset.tool = tool;
        } else if (b.dataset.color) {
          color = b.dataset.color; tool = "pen"; canvas.dataset.tool = tool;
          bar.querySelectorAll("[data-color]").forEach(x => press(x, x === b));
          bar.querySelectorAll("[data-draw]").forEach(x => press(x, x.dataset.draw === "pen"));
        } else if (b.dataset.size) {
          thick = !thick; press(b, thick);
        } else if (b.id === "drawUndo") {
          if (history.length) { strokes = history.pop(); paint(); save(); }
        } else if (b.id === "drawClear") {
          if (strokes.length) change([]);
        }
      });
      window.addEventListener("resize", () => { if (!$("panelDraw").hidden) resize(); });
      new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    }

    return {
      start() {
        if (tools.draw) { resize(); return; }
        tools.draw = true;
        canvas = $("drawCanvas");
        ctx = canvas.getContext("2d");
        const saved = store.get(KEY);
        if (Array.isArray(saved)) strokes = saved.filter(s => s && COLORS[s.c] && Array.isArray(s.p) && s.p.length >= 2);
        bind();
        resize();
      },
    };
  })();

  // ================================================================ formula parser (no eval)
  /** Compiles "x^2 - 3x + 1" into a function of x, or throws an Error with a short message in Georgian. */
  function compileExpr(src) {
    const text = src.toLowerCase().replace(/[−–—]/g, "-").replace(/[×·]/g, "*").replace(/π/g, "pi").replace(/√/g, "sqrt")
      .replace(/²/g, "^2").replace(/³/g, "^3").replace(/,/g, ".");
    const tokens = [];
    const re = /\s*(?:(\d+\.?\d*|\.\d+)|([a-z]+)|(.))/gy;
    let m;
    while (re.lastIndex < text.length && (m = re.exec(text))) {
      if (m[1] !== undefined) tokens.push({ t: "n", v: parseFloat(m[1]) });
      else if (m[2] !== undefined) tokens.push({ t: "id", v: m[2] });
      else if ("+-*/^()".includes(m[3])) tokens.push({ t: m[3] });
      else throw new Error(`უცნობი სიმბოლო „${m[3]}“`);
    }
    if (!tokens.length) throw new Error("ჩაწერე ფორმულა");

    const FN = {
      sin: Math.sin, cos: Math.cos, tan: Math.tan, cot: v => 1 / Math.tan(v), sqrt: Math.sqrt, abs: Math.abs,
      ln: Math.log, lg: Math.log10, exp: Math.exp, asin: Math.asin, acos: Math.acos, atan: Math.atan,
    };
    const CONST = { pi: Math.PI, e: Math.E };
    let pos = 0;
    const peek = () => tokens[pos] && tokens[pos].t;
    const eat = t => { if (peek() !== t) throw new Error(t === ")" ? "ფრჩხილი არ არის დახურული" : "ფორმულა არასრულია"); pos++; };
    const startsAtom = () => ["n", "id", "("].includes(peek());

    function expr() {
      let left = term();
      while (peek() === "+" || peek() === "-") {
        const op = tokens[pos++].t, l = left, r = term();
        left = op === "+" ? x => l(x) + r(x) : x => l(x) - r(x);
      }
      return left;
    }
    function term() {
      let left = unary();
      while (peek() === "*" || peek() === "/" || startsAtom()) {      // a space-less "2x" or "x(x+1)" multiplies
        const op = peek() === "*" || peek() === "/" ? tokens[pos++].t : "*";
        const l = left, r = unary();
        left = op === "*" ? x => l(x) * r(x) : x => l(x) / r(x);
      }
      return left;
    }
    function unary() {
      if (peek() === "-") { pos++; const v = unary(); return x => -v(x); }
      if (peek() === "+") { pos++; return unary(); }
      return power();
    }
    function power() {
      const base = atom();
      if (peek() === "^") { pos++; const ex = unary(); return x => Math.pow(base(x), ex(x)); }   // -x^2 = -(x^2), x^-1 works
      return base;
    }
    function atom() {
      const tok = tokens[pos++];
      if (!tok) throw new Error("ფორმულა არასრულია");
      if (tok.t === "n") { const v = tok.v; return () => v; }
      if (tok.t === "(") { const v = expr(); eat(")"); return v; }
      if (tok.t === "id") {
        if (tok.v === "x") return x => x;
        if (tok.v in CONST) { const v = CONST[tok.v]; return () => v; }
        if (tok.v in FN) {
          if (peek() !== "(") throw new Error(`${tok.v} ფრჩხილებში ჩაწერე, მაგ.: ${tok.v}(x)`);
          pos++; const arg = expr(); eat(")");
          const f = FN[tok.v];
          return x => f(arg(x));
        }
        throw new Error(`უცნობი სიტყვა „${tok.v}“`);
      }
      throw new Error("ფორმულა ვერ გავიგე");
    }
    const f = expr();
    if (pos < tokens.length) throw new Error("ფორმულა ვერ გავიგე");
    return f;
  }

  // ================================================================ function lab
  const graph = (function () {
    const KEY = "board:graph";
    const BASES = {
      sq: { f: v => v * v, tex: "x²" }, cube: { f: v => v * v * v, tex: "x³" }, abs: { f: Math.abs, tex: "|x|" },
      sqrt: { f: Math.sqrt, tex: "√x" }, inv: { f: v => 1 / v, tex: "1/x" }, sin: { f: Math.sin, tex: "sin x" },
    };
    const MODES = {
      quad: {
        params: [["a", -5, 5, 0.1, 1], ["b", -10, 10, 0.1, 0], ["c", -10, 10, 0.1, 0]],
        f: v => x => v.a * x * x + v.b * x + v.c,
        info(v) {
          if (Math.abs(v.a) < 1e-9) return `<p>როცა a = 0, ეს წრფეა: y = ${fmt(v.b)}x + ${fmt(v.c)}</p>`;
          const D = v.b * v.b - 4 * v.a * v.c, h = -v.b / (2 * v.a), k = v.a * h * h + v.b * h + v.c;
          const roots = D > 1e-9 ? `x₁ = ${fmt((-v.b - Math.sqrt(D)) / (2 * v.a))}, x₂ = ${fmt((-v.b + Math.sqrt(D)) / (2 * v.a))}`
            : Math.abs(D) <= 1e-9 ? `x = ${fmt(h)} (ერთი ფესვი)` : "ნამდვილი ფესვები არ აქვს";
          return `<p>D = b² − 4ac = <b>${fmt(D)}</b></p><p>ფესვები: ${roots}</p><p>წვერო: (${fmt(h)}; ${fmt(k)})</p>` +
            `<p>ტოტები მიმართულია ${v.a > 0 ? "ზევით" : "ქვევით"}</p>`;
        },
        points(v) {
          if (Math.abs(v.a) < 1e-9) return [];
          const D = v.b * v.b - 4 * v.a * v.c, h = -v.b / (2 * v.a), out = [[h, v.a * h * h + v.b * h + v.c, "წვერო"]];
          if (D > 1e-9) out.push([(-v.b - Math.sqrt(D)) / (2 * v.a), 0, ""], [(-v.b + Math.sqrt(D)) / (2 * v.a), 0, ""]);
          else if (Math.abs(D) <= 1e-9) out.push([h, 0, ""]);
          return out;
        },
      },
      line: {
        params: [["k", -5, 5, 0.1, 1], ["b", -8, 8, 0.1, 0]],
        f: v => x => v.k * x + v.b,
        info: v => `<p>დახრა k = ${fmt(v.k)}: ${v.k > 0 ? "ზრდადია" : v.k < 0 ? "კლებადია" : "მუდმივია"}</p><p>y-ღერძს კვეთს (0; ${fmt(v.b)})-ში</p>` +
          (Math.abs(v.k) > 1e-9 ? `<p>x-ღერძს კვეთს (${fmt(-v.b / v.k)}; 0)-ში</p>` : ""),
        points: v => [[0, v.b, ""]].concat(Math.abs(v.k) > 1e-9 ? [[-v.b / v.k, 0, ""]] : []),
      },
      transform: {
        params: [["k", -3, 3, 0.1, 1], ["a", -6, 6, 0.1, 0], ["b", -6, 6, 0.1, 0]],
        f: (v, s) => x => v.k * BASES[s.base].f(x - v.a) + v.b,
        info: (v, s) => `<p>y = ${fmt(v.k)}·${BASES[s.base].tex.replace("x", `(x ${v.a < 0 ? "+" : "−"} ${fmt(Math.abs(v.a))})`)} ${v.b < 0 ? "−" : "+"} ${fmt(Math.abs(v.b))}</p>` +
          `<p>გადაადგილება: ${Math.abs(v.a) < 0.05 ? "მარჯვნივ-მარცხნივ არა" : (v.a > 0 ? "მარჯვნივ " : "მარცხნივ ") + fmt(Math.abs(v.a))}, ` +
          `${Math.abs(v.b) < 0.05 ? "ზევით-ქვევით არა" : (v.b > 0 ? "ზევით " : "ქვევით ") + fmt(Math.abs(v.b))}</p>` +
          `<p>${Math.abs(v.k) < 0.05 ? "გრაფიკი სწორ ხაზად გადაიქცა" : `გაჭიმვა ${fmt(Math.abs(v.k))}-ჯერ` + (v.k < 0 ? " და სარკისებური ასახვა x-ღერძის მიმართ" : "")}</p>`,
      },
      custom: { params: [], f: (v, s) => s.compiled || (() => NaN), info: () => "", points: () => [] },
      challenge: {
        params: [["a", -5, 5, 1, 0], ["b", -8, 8, 1, 0], ["c", -8, 8, 1, 0]],
        f: v => x => v.a * x * x + v.b * x + v.c,
        info: () => "",
        points: () => [],
      },
    };

    const st = { mode: "quad", base: "sq", expr: "sin(x)", vals: {}, compiled: null, target: null, solved: false };
    let board = null, dyn = [];

    const mode = () => MODES[st.mode];
    const values = () => { const o = {}; mode().params.forEach(([id, , , , def]) => { o[id] = st.vals[st.mode + id] !== undefined ? st.vals[st.mode + id] : def; }); return o; };
    const saveState = () => store.set(KEY, { mode: st.mode, base: st.base, expr: st.expr, vals: st.vals });

    function buildBoard() {
      if (board) { JXG.JSXGraph.freeBoard(board); board = null; dyn = []; }
      const ink = cssVar("--text-primary"), grid = isDark() ? "rgba(255,255,255,.12)" : "rgba(37,39,46,.13)";
      // square units, about 24 x 16 of them on a computer; on a phone the controls cover the lower half,
      // so the origin sits in the upper part of the screen
      const box = $("jxgbox"), w = box.clientWidth || 800, h = box.clientHeight || 600, phone = w <= 800;
      const s = phone ? w / 18 : Math.min(w / 24, h / 16), top = (phone ? 0.3 : 0.5) * h / s;
      board = JXG.JSXGraph.initBoard("jxgbox", {
        boundingbox: [-w / 2 / s, top, w / 2 / s, top - h / s], axis: false, grid: false, showCopyright: false, showNavigation: !phone,
        keepAspectRatio: true, zoom: { wheel: false, pinch: true }, pan: { enabled: true, needTwoFingers: true },
      });
      board.create("grid", [], { strokeColor: grid, majorStep: 1, highlight: false, strokeWidth: 1 });
      const axis = { strokeColor: ink, highlight: false, ticks: { strokeColor: ink, drawZero: false, label: { strokeColor: ink, fontSize: 11, highlight: false } } };
      board.create("axis", [[0, 0], [1, 0]], axis);
      board.create("axis", [[0, 0], [0, 1]], axis);
      // the curve reads the current mode and values each time it is drawn
      board.create("functiongraph", [x => { const f = current.f; return f(x); }], { strokeColor: cssVar("--primary-color"), strokeWidth: 3, highlight: false });
      if (st.mode === "challenge") drawTargets();
      refresh();
    }
    const current = { f: () => NaN };

    function drawTargets() {
      st.target.pts.forEach(([x, y], i) => {
        board.create("point", [x, y], { fixed: true, name: "ABC"[i], size: 5, color: "#d23a2c", highlight: false, label: { strokeColor: cssVar("--text-primary"), fontSize: 13 } });
      });
    }

    /** Recomputes the curve, the extra points and the text under the sliders. */
    function refresh() {
      const v = values();
      current.f = mode().f(v, st);
      dyn.forEach(o => board.removeObject(o));
      dyn = [];
      (mode().points(v, st) || []).forEach(([x, y, name]) => {
        if (!isFinite(x) || !isFinite(y)) return;
        dyn.push(board.create("point", [x, y], {
          fixed: true, size: 3, color: cssVar("--primary-color"), highlight: false,
          name: name ? `${name} (${fmt(x)}; ${fmt(y)})` : `(${fmt(x)}; ${fmt(y)})`,
          label: { strokeColor: cssVar("--text-primary"), fontSize: 11, offset: [8, 8] },
        }));
      });
      $("gInfo").innerHTML = mode().info(v, st);
      if (st.mode === "challenge") checkChallenge(v);
      board.update();
    }

    function checkChallenge(v) {
      const f = current.f;
      const hits = st.target.pts.filter(([x, y]) => Math.abs(f(x) - y) < 1e-6).length;
      st.solved = hits === 3;
      $("gMsg").textContent = st.solved
        ? "ყოჩაღ! პარაბოლა სამივე წერტილზე გადის."
        : `გადაატარე პარაბოლა A, B, C წერტილებზე: ${st.target.pts.map(([x, y], i) => `${"ABC"[i]}(${x}; ${y})`).join(", ")}. ახლა ${hits}/3.`;
      $("gMsg").classList.toggle("is-ok", st.solved);
    }

    function newChallenge() {
      const pick = a => a[Math.floor(Math.random() * a.length)];
      for (;;) {
        const a = pick([-2, -1, 1, 2]), b = pick([-4, -3, -2, -1, 0, 1, 2, 3, 4]), c = pick([-4, -3, -2, -1, 0, 1, 2, 3, 4]);
        const xs = [-3, -2, -1, 0, 1, 2, 3].sort(() => Math.random() - 0.5).slice(0, 3).sort((p, q) => p - q);
        const pts = xs.map(x => [x, a * x * x + b * x + c]);
        if (pts.every(p => Math.abs(p[1]) <= 7)) { st.target = { a, b, c, pts }; break; }
      }
      ["a", "b", "c"].forEach(id => { st.vals["challenge" + id] = 0; });
    }

    function buildControls() {
      const m = mode();
      $("gBaseRow").hidden = st.mode !== "transform";
      $("gExprRow").hidden = st.mode !== "custom";
      $("gChallenge").hidden = st.mode !== "challenge";
      $("gError").hidden = true;
      const box = $("gParams");
      box.innerHTML = m.params.map(([id, min, max, step]) =>
        `<label class="bd-slider"><span class="bd-slider-name">${id}</span>` +
        `<input type="range" data-id="${id}" min="${min}" max="${max}" step="${step}" aria-label="${id}">` +
        `<output data-out="${id}"></output></label>`).join("");
      const v = values();
      box.querySelectorAll("input").forEach(inp => {
        inp.value = v[inp.dataset.id];
        box.querySelector(`[data-out="${inp.dataset.id}"]`).textContent = fmt(+inp.value);
      });
    }

    function setMode(name, fresh) {
      st.mode = name;
      $("gMode").value = name;
      $("gBase").value = st.base;
      $("gExpr").value = st.expr;
      if (name === "challenge" && (fresh || !st.target)) newChallenge();
      if (name === "custom") compileCustom();
      buildControls();
      if (board) buildBoard();
      saveState();
    }

    function compileCustom() {
      try { st.compiled = compileExpr(st.expr); $("gError").hidden = true; }
      catch (e) { st.compiled = null; $("gError").textContent = e.message; $("gError").hidden = false; }
    }

    function bind() {
      $("gMode").addEventListener("change", e => setMode(e.target.value, true));
      $("gBase").addEventListener("change", e => { st.base = e.target.value; refresh(); saveState(); });
      $("gExpr").addEventListener("input", e => { st.expr = e.target.value; compileCustom(); refresh(); saveState(); });
      $("gParams").addEventListener("input", e => {
        const inp = e.target.closest("input[data-id]");
        if (!inp) return;
        st.vals[st.mode + inp.dataset.id] = +inp.value;
        $("gParams").querySelector(`[data-out="${inp.dataset.id}"]`).textContent = fmt(+inp.value);
        refresh(); saveState();
      });
      $("gNew").addEventListener("click", () => setMode("challenge", true));
      $("gShow").addEventListener("click", () => {
        ["a", "b", "c"].forEach(id => { st.vals["challenge" + id] = st.target[id]; });
        buildControls(); refresh(); saveState();
      });
      new MutationObserver(() => { if (board) buildBoard(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    }

    return {
      start() {
        if (tools.graph) { if (board) { board.resizeContainer(board.containerObj.clientWidth, board.containerObj.clientHeight); board.update(); } return; }
        tools.graph = true;
        const saved = store.get(KEY);
        if (saved && MODES[saved.mode]) {
          Object.assign(st, { mode: saved.mode === "challenge" ? "quad" : saved.mode, base: BASES[saved.base] ? saved.base : "sq",
            expr: typeof saved.expr === "string" ? saved.expr : st.expr, vals: saved.vals && typeof saved.vals === "object" ? saved.vals : {} });
        }
        bind();
        setMode(st.mode, false);
        loadJSX().then(() => {
          $("gLoading").hidden = true;
          buildBoard();
        }).catch(e => { console.error(e); $("gLoading").textContent = "გრაფიკის ბიბლიოთეკა ვერ ჩაიტვირთა. შეამოწმე ინტერნეტი და სცადე თავიდან."; });
      },
    };
  })();

  // ================================================================ geometry builder
  const geometry = (function () {
    const deg = Math.PI / 180;
    const ink = () => cssVar("--text-primary");
    const blue = () => cssVar("--primary-color");
    const snap = v => Math.round(v * 2) / 2;
    const LABEL = () => ({ strokeColor: ink(), fontSize: 13 });

    // every object the student or a task made, as the checks see it:
    //   { kind: "point" | "line" | "circle", obj, constructed?, given?, eq?, circ?, centerObj? }
    //   line: eq() = { a, b, c } for ax + by + c = 0 (segments count as the line through them)
    //   circle: circ() = { x, y, r }
    let board = null, els = [], groups = [], pending = [], sel = [];
    let tool = "move", task = null, solved = false;

    const entry = o => els.find(e => e.obj === o);
    const live = () => els.filter(e => board.objects[e.obj.id] === e.obj);
    const eqThrough = (p, q) => () => {
      const a = -(q.Y() - p.Y()), b = q.X() - p.X();
      return { a, b, c: -(a * p.X() + b * p.Y()) };
    };
    const eqNormal = (a, b, p) => () => ({ a: a(), b: b(), c: -(a() * p.X() + b() * p.Y()) });   // line through point p with normal (a, b)
    const track = o => { pending.push(o); return o; };
    const reg = (kind, obj, extra) => { els.push(Object.assign({ kind, obj }, extra)); return obj; };

    function point(x, y, attrs, extra) {
      const p = track(board.create("point", [x, y], Object.assign({ size: 4, color: blue(), showInfobox: false, label: LABEL(), highlight: false }, attrs)));
      p._base = (attrs && attrs.color) || blue();
      return reg("point", p, extra || {});
    }
    function glider(x, y, onObj) {
      const p = track(board.create("glider", [x, y, onObj], { size: 4, color: blue(), showInfobox: false, label: LABEL(), highlight: false }));
      p._base = blue();
      return reg("point", p, {});
    }
    function constructedPoint(type, args, label) {
      const p = track(board.create(type, args, { size: 4, color: blue(), fillColor: cssVar("--card-bg"), showInfobox: false, label: LABEL(), highlight: false }));
      p._base = blue();
      return reg("point", p, { constructed: true, label });
    }
    function line(type, p, q) {
      const l = track(board.create(type, [p, q], { strokeColor: blue(), strokeWidth: 2, highlight: false }));
      return reg("line", l, type === "segment" ? { eq: eqThrough(p, q), label: "მონაკვეთი", len: () => p.Dist(q) } : { eq: eqThrough(p, q), label: "წრფე" });
    }
    function lineEq(eq, label) {
      const l = track(board.create("line", [() => eq().c, () => eq().a, () => eq().b], { strokeColor: blue(), strokeWidth: 2, highlight: false, dash: 0 }));
      return reg("line", l, { eq, label });
    }
    const text = (x, y, fn) => track(board.create("text", [x, y, fn], { fontSize: 13, strokeColor: ink(), anchorX: "middle", anchorY: "middle", highlight: false, fixed: true }));

    const unit = (p, q) => { const d = Math.hypot(q.X() - p.X(), q.Y() - p.Y()) || 1; return [(q.X() - p.X()) / d, (q.Y() - p.Y()) / d]; };

    // ---- tools. pick: "point" (existing point, or a new free one) or "object" (a line or circle); n = how many
    const TOOLS = [
      { id: "move", ka: "გადაადგილება", icon: "fa-hand", hint: "გადაიტანე წერტილები. წრფეზე ან წრეწირზე მდებარე წერტილი მის გასწვრივ მოძრაობს." },
      { id: "point", ka: "წერტილი", icon: "fa-circle-dot", hint: "დააჭირე ცარიელ ადგილს. წრფეზე ან წრეწირზე დაჭერით წერტილი მასზე დაჯდება." },
      { id: "segment", ka: "მონაკვეთი", icon: "fa-slash", pick: "point", prompts: ["აირჩიე პირველი წერტილი", "აირჩიე მეორე წერტილი"],
        make: p => line("segment", p[0], p[1]) },
      { id: "line", ka: "წრფე", icon: "fa-ruler-horizontal", pick: "point", prompts: ["აირჩიე პირველი წერტილი", "აირჩიე მეორე წერტილი"],
        make: p => line("line", p[0], p[1]) },
      { id: "circle", ka: "წრეწირი", icon: "fa-circle-notch", pick: "point", prompts: ["აირჩიე ცენტრი", "აირჩიე წერტილი წრეწირზე"],
        make: p => {
          const c = track(board.create("circle", [p[0], p[1]], { strokeColor: blue(), strokeWidth: 2, highlight: false, fillOpacity: 0 }));
          reg("circle", c, { circ: () => ({ x: p[0].X(), y: p[0].Y(), r: p[0].Dist(p[1]) }), centerObj: p[0], label: "წრეწირი" });
        } },
      { id: "compass", ka: "ფარგალი: რადიუსის გადატანა", icon: "fa-compass-drafting", pick: "point",
        prompts: ["აირჩიე რადიუსის პირველი წერტილი", "აირჩიე რადიუსის მეორე წერტილი", "აირჩიე ახალი წრეწირის ცენტრი"],
        make: p => {
          const c = track(board.create("circle", [p[2], () => p[0].Dist(p[1])], { strokeColor: blue(), strokeWidth: 2, highlight: false, fillOpacity: 0 }));
          reg("circle", c, { circ: () => ({ x: p[2].X(), y: p[2].Y(), r: p[0].Dist(p[1]) }), centerObj: p[2], label: "ფარგალი" });
        } },
      { id: "circle3", ka: "წრეწირი სამ წერტილზე", icon: "fa-bullseye", pick: "point",
        prompts: ["აირჩიე პირველი წერტილი", "აირჩიე მეორე წერტილი", "აირჩიე მესამე წერტილი"],
        make: p => {
          // a shortcut (it finds the circumcentre by itself), so construction tasks never offer it
          const c = track(board.create("circumcircle", p, { strokeColor: blue(), strokeWidth: 2, highlight: false, fillOpacity: 0, center: { visible: false } }));
          reg("circle", c, { circ: () => ({ x: c.center.X(), y: c.center.Y(), r: c.Radius() }), centerObj: c.center, label: "სამ წერტილზე" });
        } },
      { id: "intersect", ka: "გადაკვეთა", icon: "fa-crosshairs", pick: "object", prompts: ["აირჩიე პირველი ხაზი", "აირჩიე მეორე ხაზი"],
        make: o => {
          const [a, b] = o;
          if (a.kind === "line" && b.kind === "line") constructedPoint("intersection", [a.obj, b.obj, 0], "გადაკვეთა");
          else [0, 1].forEach(i => constructedPoint("intersection", [a.obj, b.obj, i], "გადაკვეთა"));
        } },
      { id: "midpoint", ka: "შუაწერტილი", icon: "fa-circle-half-stroke", pick: "point", prompts: ["აირჩიე პირველი წერტილი", "აირჩიე მეორე წერტილი"],
        make: p => constructedPoint("midpoint", [p[0], p[1]], "შუაწერტილი") },
      { id: "perpbisector", ka: "შუამართობი", icon: "fa-arrows-left-right-to-line", pick: "point", prompts: ["აირჩიე პირველი წერტილი", "აირჩიე მეორე წერტილი"],
        make: p => {
          const mid = { X: () => (p[0].X() + p[1].X()) / 2, Y: () => (p[0].Y() + p[1].Y()) / 2 };
          lineEq(eqNormal(() => p[1].X() - p[0].X(), () => p[1].Y() - p[0].Y(), mid), "შუამართობი");
        } },
      { id: "anglebisector", ka: "ბისექტრისა", icon: "fa-angle-left", pick: "point", prompts: ["აირჩიე კუთხის ერთი წერტილი", "აირჩიე კუთხის წვერო", "აირჩიე მეორე გვერდის წერტილი"],
        make: p => {
          const dir = () => { const u = unit(p[1], p[0]), v = unit(p[1], p[2]); return [u[0] + v[0], u[1] + v[1]]; };
          lineEq(eqNormal(() => -dir()[1], () => dir()[0], p[1]), "ბისექტრისა");
        } },
      { id: "perpendicular", ka: "მართობი", icon: "fa-turn-up", pick: "point", prompts: ["აირჩიე წერტილი, რომლიდანაც გაივლის", "აირჩიე წრფის პირველი წერტილი", "აირჩიე წრფის მეორე წერტილი"],
        make: p => lineEq(eqNormal(() => p[2].X() - p[1].X(), () => p[2].Y() - p[1].Y(), p[0]), "მართობი") },
      { id: "parallel", ka: "პარალელური", icon: "fa-equals", pick: "point", prompts: ["აირჩიე წერტილი, რომლიდანაც გაივლის", "აირჩიე წრფის პირველი წერტილი", "აირჩიე წრფის მეორე წერტილი"],
        make: p => lineEq(eqNormal(() => -(p[2].Y() - p[1].Y()), () => p[2].X() - p[1].X(), p[0]), "პარალელური") },
      { id: "triangle", ka: "სამკუთხედი", icon: "fa-draw-polygon", pick: "point", prompts: ["აირჩიე პირველი წვერო", "აირჩიე მეორე წვერო", "აირჩიე მესამე წვერო"],
        make: p => {
          track(board.create("polygon", p, { fillColor: blue(), fillOpacity: 0.08, highlight: false, borders: { strokeColor: blue(), strokeWidth: 2, highlight: false }, vertices: { visible: true } }));
          const area = () => Math.abs((p[1].X() - p[0].X()) * (p[2].Y() - p[0].Y()) - (p[2].X() - p[0].X()) * (p[1].Y() - p[0].Y())) / 2;
          text(() => (p[0].X() + p[1].X() + p[2].X()) / 3, () => (p[0].Y() + p[1].Y() + p[2].Y()) / 3, () => `S = ${fmt(area())}`);
        } },
      { id: "ruler", ka: "სიგრძე", icon: "fa-ruler", pick: "point", prompts: ["აირჩიე პირველი წერტილი", "აირჩიე მეორე წერტილი"],
        make: p => text(() => (p[0].X() + p[1].X()) / 2, () => (p[0].Y() + p[1].Y()) / 2 + 0.4, () => fmt(p[0].Dist(p[1]))) },
      { id: "angle", ka: "კუთხე", icon: "fa-ruler-combined", pick: "point", prompts: ["აირჩიე კუთხის ერთი წერტილი", "აირჩიე კუთხის წვერო", "აირჩიე მეორე გვერდის წერტილი"],
        make: p => {
          track(board.create("angle", [p[0], p[1], p[2]], { radius: 0.8, withLabel: false, fillColor: blue(), fillOpacity: 0.15, strokeColor: blue(), highlight: false }));
          const value = () => { const u = unit(p[1], p[0]), v = unit(p[1], p[2]); return Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1]))) / deg; };
          const at = k => () => { const u = unit(p[1], p[0]), v = unit(p[1], p[2]); const d = [u[0] + v[0], u[1] + v[1]], n = Math.hypot(d[0], d[1]) || 1; return (k ? p[1].Y() : p[1].X()) + 1.35 * d[k] / n; };
          text(at(0), at(1), () => `${fmt(value())}°`);
        } },
      { id: "delete", ka: "წაშლა", icon: "fa-eraser", hint: "დააჭირე ობიექტს, რომ წაშალო (მასზე დამოკიდებული ობიექტებიც წაიშლება)." },
    ];
    const byId = Object.fromEntries(TOOLS.map(t => [t.id, t]));
    // the toolbar shows one button per group; a group with several tools drops its variants under the button
    const GROUPS = [
      { id: "move", tools: ["move"] },
      { id: "point", tools: ["point", "intersect", "midpoint"] },
      { id: "line", tools: ["segment", "line", "perpendicular", "parallel", "perpbisector", "anglebisector"] },
      { id: "circle", tools: ["circle", "compass", "circle3"] },
      { id: "polygon", tools: ["triangle"] },
      { id: "measure", tools: ["ruler", "angle"] },
      { id: "delete", tools: ["delete"] },
    ];
    const groupOf = id => GROUPS.find(g => g.tools.includes(id));
    const lastInGroup = {};

    // ---- construction tasks: compass-and-straightedge tools only; a point counts only if it was constructed (not placed by hand)
    const E = kind => live().filter(e => e.kind === kind);
    const dist = (p, x, y) => Math.hypot(p.X() - x, p.Y() - y);
    const through = (eq, x, y) => { const { a, b, c } = eq; return Math.abs(a * x + b * y + c) / Math.hypot(a, b) < 0.06; };
    // the line ax + by + c = 0 has direction (b, -a); d is a direction; 0.012 is about 0.7 degrees
    const parallelDir = (eq, d) => Math.abs(eq.b * d[1] + eq.a * d[0]) / (Math.hypot(eq.a, eq.b) * Math.hypot(d[0], d[1])) < 0.012;
    const perpendicularDir = (eq, d) => Math.abs(eq.b * d[0] - eq.a * d[1]) / (Math.hypot(eq.a, eq.b) * Math.hypot(d[0], d[1])) < 0.012;
    const COMPASS = ["move", "point", "segment", "line", "circle", "compass", "intersect", "delete"];
    const TASKS = [
      { id: "mid", ka: "მონაკვეთის შუაწერტილი", allowed: COMPASS,
        text: "ააგე AB მონაკვეთის შუაწერტილი ფარგლითა და სახაზავით. შენი წერტილი უნდა მიიღო გადაკვეთით, ხელით დადებული არ ჩაითვლება.",
        build(g) { g.seg(g.pt("A", -3, -1), g.pt("B", 3, 1)); },
        check: () => E("point").some(e => e.constructed && dist(e.obj, 0, 0) < 0.06) },
      { id: "equilateral", ka: "ტოლგვერდა სამკუთხედი", allowed: COMPASS,
        text: "ააგე წერტილი C ისე, რომ ABC იყოს ტოლგვერდა სამკუთხედი.",
        build(g) { g.seg(g.pt("A", -3, -2), g.pt("B", 3, -2)); },
        check: () => E("point").some(e => e.constructed && Math.abs(dist(e.obj, -3, -2) - 6) < 0.06 && Math.abs(dist(e.obj, 3, -2) - 6) < 0.06) },
      { id: "bisector", ka: "კუთხის ბისექტრისა", allowed: COMPASS,
        text: "ააგე ABC კუთხის ბისექტრისა: წრფე, რომელიც B წვეროდან გადის და კუთხეს ორ ტოლ ნაწილად ყოფს.",
        build(g) { const b = g.pt("B", -3, -2); g.seg(b, g.pt("A", 4, -2)); g.seg(b, g.pt("C", 1, 5)); },
        check() {
          const u = unit({ X: () => -3, Y: () => -2 }, { X: () => 4, Y: () => -2 }), v = unit({ X: () => -3, Y: () => -2 }, { X: () => 1, Y: () => 5 });
          const d = [u[0] + v[0], u[1] + v[1]];
          return E("line").some(e => !e.given && through(e.eq(), -3, -2) && parallelDir(e.eq(), d));
        } },
      { id: "perp", ka: "მართობი წერტილიდან", allowed: COMPASS,
        text: "ააგე წრფე, რომელიც გადის P წერტილზე და AB წრფის მართობულია.",
        build(g) { g.ln(g.pt("A", -5, -1), g.pt("B", 5, 2)); g.pt("P", -1, 4); },
        check: () => E("line").some(e => !e.given && through(e.eq(), -1, 4) && perpendicularDir(e.eq(), [10, 3])) },
      { id: "circum", ka: "შემოხაზული წრეწირი", allowed: COMPASS,
        text: "ააგე ABC სამკუთხედის შემოხაზული წრეწირი. ცენტრი უნდა მიიღო აგებით.",
        build(g) { const a = g.pt("A", -3, -0.5), b = g.pt("B", 3, -0.5), c = g.pt("C", 1, 3); g.seg(a, b); g.seg(b, c); g.seg(c, a); },
        check() {
          // circumcentre of A(-3, -0.5), B(3, -0.5), C(1, 3): on x = 0, equally far from A and C
          const oy = 0.75 / 7, R = Math.hypot(3, -0.5 - oy);
          return E("circle").some(e => { const c = e.circ(), ce = entry(e.centerObj); return ce && ce.constructed && Math.hypot(c.x, c.y - oy) < 0.08 && Math.abs(c.r - R) < 0.08; });
        } },
    ];

    function givens() {
      const g = {
        pt: (name, x, y) => point(x, y, { name, color: ink(), fixed: true, size: 4 }, { given: true }),
        seg: (p, q) => { line("segment", p, q); els[els.length - 1].given = true; els[els.length - 1].obj.setAttribute({ strokeColor: ink(), fixed: true }); },
        ln: (p, q) => { line("line", p, q); els[els.length - 1].given = true; els[els.length - 1].obj.setAttribute({ strokeColor: ink(), fixed: true }); },
      };
      return g;
    }

    // ---- board
    function buildBoard() {
      if (board) { JXG.JSXGraph.freeBoard(board); board = null; }
      els = []; groups = []; pending = []; sel = []; solved = false;
      const box = $("geoBox"), w = box.clientWidth || 600, h = box.clientHeight || 460;
      const s = Math.min(40, w / 17);          // pixels per unit: the whole task fits the width
      board = JXG.JSXGraph.initBoard("geoBox", {
        boundingbox: [-w / 2 / s, h / 2 / s, w / 2 / s, -h / 2 / s], axis: false, grid: false, showCopyright: false, showNavigation: w > 800,
        keepAspectRatio: true, zoom: { wheel: false, pinch: true }, pan: { enabled: true, needTwoFingers: true },
      });
      board.create("grid", [], { strokeColor: isDark() ? "rgba(255,255,255,.12)" : "rgba(37,39,46,.13)", majorStep: 1, highlight: false, strokeWidth: 1 });
      if (task) task.build(givens());
      pending = [];
      board.on("down", onDown);
      board.on("up", check);
      board.on("update", objectsSoon);
      applyFixed(); hint(); check();
    }

    // ---- objects list (name, what it is, its value); redrawn at most once a frame while points are dragged
    let objectsQueued = false;
    function objectsSoon() {
      if (objectsQueued || !$("geoObjects").open) return;
      objectsQueued = true;
      requestAnimationFrame(() => { objectsQueued = false; renderObjects(); });
    }
    const nameOf = o => esc(o.name || "").replace(/_\{([^}]*)\}/g, "<sub>$1</sub>");
    function renderObjects() {
      if (!board) return;
      const rows = live().map(e => {
        const o = e.obj;
        let what, value = "";
        if (e.kind === "point") {
          what = e.given ? "მოცემული" : e.label || "წერტილი";
          value = isFinite(o.X()) ? `(${fmt(o.X())}; ${fmt(o.Y())})` : "—";
        } else if (e.kind === "line") {
          what = e.given ? "მოცემული" : e.label || "წრფე";
          if (e.len) value = fmt(e.len());
        } else {
          what = e.label || "წრეწირი";
          const r = e.circ().r;
          value = isFinite(r) ? `r = ${fmt(r)}` : "";
        }
        return `<li><span>${nameOf(o)}</span><span>${what}</span><span>${value}</span></li>`;
      });
      $("geoList").innerHTML = rows.join("") || `<li class="empty">ჯერ არაფერია დახატული.</li>`;
    }

    const allowed = () => (task ? task.allowed : TOOLS.map(t => t.id));

    function renderTools() {
      const ok = allowed();
      const groups = GROUPS.map(g => {
        const ts = g.tools.filter(id => ok.includes(id));
        if (!ts.length) return "";
        const on = ts.includes(tool);
        const shown = byId[on ? tool : ts.includes(lastInGroup[g.id]) ? lastInGroup[g.id] : ts[0]];
        return `<button type="button" data-group="${g.id}" data-tools="${ts.join(" ")}" aria-pressed="${on}" title="${shown.ka}" aria-label="${shown.ka}"` +
          `${ts.length > 1 ? ' aria-haspopup="menu"' : ""}><i class="fas ${shown.icon}" aria-hidden="true"></i>${ts.length > 1 ? '<span class="more"></span>' : ""}</button>`;
      }).join("");
      $("geoTools").innerHTML = groups + `<span class="bd-sep"></span>` +
        `<button type="button" id="geoUndo" title="ბოლო ნაბიჯის გაუქმება" aria-label="გაუქმება"><i class="fas fa-rotate-left" aria-hidden="true"></i></button>` +
        `<button type="button" id="geoClear" title="ყველაფრის წაშლა" aria-label="გასუფთავება"><i class="fas fa-trash" aria-hidden="true"></i></button>`;
    }

    function openDrop(groupId) {
      const btn = $("geoTools").querySelector(`[data-group="${groupId}"]`), drop = $("geoDrop");
      drop.innerHTML = btn.dataset.tools.split(" ").map(id =>
        `<button type="button" role="menuitem" data-tool="${id}" aria-pressed="${id === tool}"><i class="fas ${byId[id].icon}" aria-hidden="true"></i>${byId[id].ka}</button>`).join("");
      const r = btn.getBoundingClientRect();
      drop.style.left = Math.max(8, Math.min(r.left, innerWidth - 270)) + "px";
      drop.style.top = r.bottom + 8 + "px";
      drop.hidden = false;
    }
    const closeDrop = () => { $("geoDrop").hidden = true; };

    function applyFixed() {   // while drawing, points don't move under the finger; only "move" drags them (never the given ones)
      els.forEach(e => { if (e.kind === "point") e.obj.setAttribute({ fixed: tool !== "move" || !!e.given }); });
    }

    function hint() {
      const t = byId[tool];
      $("geoHint").textContent = t.prompts ? `${t.ka}: ${t.prompts[sel.length]}` : t.hint;
    }

    function mark(o, on) {
      o.setAttribute(on ? { size: 6, color: "#d23a2c" } : { size: 4, color: o._base || blue() });
    }
    function clearSelection() {
      sel.forEach(o => { if (o.elementClass === JXG.OBJECT_CLASS_POINT) mark(o, false); else o.setAttribute({ strokeWidth: 2 }); });
      sel = [];
    }
    function commit() {
      if (pending.length) groups.push(pending);
      pending = [];
      applyFixed(); hint(); check();
    }

    const under = e => board.getAllUnderMouse(e).filter(o => o instanceof JXG.GeometryElement);
    const isPoint = o => o.elementClass === JXG.OBJECT_CLASS_POINT;

    function pickPoint(e) {
      const hit = under(e).find(o => isPoint(o) && entry(o));
      if (hit) return hit;
      const [x, y] = board.getUsrCoordsOfMouse(e);
      return point(snap(x), snap(y));
    }

    function onDown(e) {
      if (tool === "move") return;
      const t = byId[tool], hits = under(e);
      if (tool === "point") {
        const on = hits.find(o => entry(o) && (entry(o).kind === "line" || entry(o).kind === "circle"));
        const [x, y] = board.getUsrCoordsOfMouse(e);
        if (hits.some(o => isPoint(o) && entry(o))) return;
        if (on) glider(x, y, on); else point(snap(x), snap(y));
        commit();
        return;
      }
      if (tool === "delete") {
        const hit = hits.sort((p, q) => isPoint(q) - isPoint(p)).find(o => !(entry(o) && entry(o).given) && o !== board && o.elType !== "grid");
        if (!hit) return;
        try { board.removeObject(hit); } catch (err) { console.warn(err); }
        groups = groups.map(g => g.filter(o => board.objects[o.id] === o)).filter(g => g.length);
        check();
        return;
      }
      if (t.pick === "point") {
        const p = pickPoint(e);
        if (sel.includes(p)) return;
        sel.push(p); mark(p, true);
        if (sel.length < t.prompts.length) { hint(); return; }
        const chosen = sel.slice();
        clearSelection();
        t.make(chosen);
        commit();
      } else {
        const hit = hits.map(entry).find(en => en && (en.kind === "line" || en.kind === "circle"));
        if (!hit || sel.includes(hit)) return;
        sel.push(hit);
        hit.obj.setAttribute({ strokeWidth: 4 });
        if (sel.length < t.prompts.length) { hint(); return; }
        const chosen = sel.slice();
        sel.forEach(en => en.obj.setAttribute({ strokeWidth: 2 }));
        sel = [];
        t.make(chosen);
        commit();
      }
    }

    function check() {
      const msg = $("geoMsg");
      if (!task) { msg.textContent = ""; msg.classList.remove("is-ok"); renderObjects(); return; }
      solved = !!task.check();
      renderObjects();
      msg.textContent = solved ? "ყოჩაღ! აგება სწორია." : "";
      msg.classList.toggle("is-ok", solved);
    }

    function setTool(id) {
      if (!allowed().includes(id)) id = "move";
      clearSelection();
      if (pending.length) { groups.push(pending); pending = []; }
      tool = id;
      lastInGroup[groupOf(id).id] = id;
      renderTools();
      applyFixed(); hint();
    }
    function undo() {
      clearSelection();
      const g = groups.pop();
      if (!g) return;
      g.slice().reverse().forEach(o => { try { if (board.objects[o.id] === o) board.removeObject(o); } catch (err) { console.warn(err); } });
      groups = groups.map(x => x.filter(o => board.objects[o.id] === o)).filter(x => x.length);
      hint(); check();
    }
    function setTask(id) {
      task = TASKS.find(t => t.id === id) || null;
      $("geoText").textContent = task ? task.text : "თავისუფალი ნახაზი: ყველა ხელსაწყო ჩართულია.";
      tool = "move";
      renderTools();
      if (board) buildBoard();
    }

    function bind() {
      $("geoTask").innerHTML = `<option value="">თავისუფალი ნახაზი</option>` + TASKS.map(t => `<option value="${t.id}">${t.ka}</option>`).join("");
      $("geoTask").addEventListener("change", e => setTask(e.target.value));
      $("geoTools").addEventListener("click", e => {
        const b = e.target.closest("button");
        if (!b) return;
        if (b.id === "geoUndo") { closeDrop(); undo(); return; }
        if (b.id === "geoClear") { closeDrop(); if (board) buildBoard(); return; }
        const ts = (b.dataset.tools || "").split(" ").filter(Boolean);
        if (!ts.length) return;
        // the group's last-used tool is picked at once; a group with variants also opens its menu
        setTool(ts.includes(lastInGroup[b.dataset.group]) ? lastInGroup[b.dataset.group] : ts[0]);
        if (ts.length > 1) openDrop(b.dataset.group); else closeDrop();
      });
      $("geoDrop").addEventListener("click", e => {
        const b = e.target.closest("button[data-tool]");
        if (!b) return;
        setTool(b.dataset.tool);
        closeDrop();
      });
      document.addEventListener("pointerdown", e => { if (!e.target.closest("#geoDrop, #geoTools")) closeDrop(); });
      document.addEventListener("keydown", e => { if (e.key === "Escape") closeDrop(); });
      $("geoObjects").addEventListener("toggle", () => { if ($("geoObjects").open) renderObjects(); });
      new MutationObserver(() => { if (board && !groups.length) buildBoard(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    }

    return {
      start() {
        if (tools.geometry) { if (board) board.update(); return; }
        tools.geometry = true;
        $("geoObjects").open = innerWidth > 800;   // a list beside the drawing on computers, a folded chip on phones
        bind();
        setTask("");
        loadJSX().then(() => { $("geoLoading").hidden = true; buildBoard(); })
          .catch(e => { console.error(e); $("geoLoading").textContent = "ბიბლიოთეკა ვერ ჩაიტვირთა. შეამოწმე ინტერნეტი და სცადე თავიდან."; });
      },
    };
  })();

  // ================================================================ start
  showProblem();
  openTool(["graph", "geometry"].includes(params.get("tool")) ? params.get("tool") : "draw", false);
  document.body.dataset.boardReady = "1";   // for tests
})();
