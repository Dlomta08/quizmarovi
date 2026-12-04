/*
 * Trainer (drills.html): endless generated drills for speed, no quiz files involved.
 *   - no ?d = the list of drills (DRILLS) with the visitor's records; ?d=<id> = one drill: start screen → run → result
 *   - two modes: "sprint" (60 s, score = right answers) and "free" (no clock, counts the streak; a mistake ends it)
 *   - a drill's gen(level) makes one problem: { ask, html, kind, ans, choices?, hint? }
 *       kind "num"    ans = rational [n, d] (reduced, d > 0); any equal value is accepted (3/6, 0.5, 1/2)
 *       kind "roots"  ans = list of integers, order free, a double root may be written once
 *       kind "choice" choices = HTML strings, ans = index of the right one (keys 1–6)
 *   - the level rises with the right answers of the run (LEVEL_AT)
 *   - records stay in localStorage "drills-best" ({ <id>: { sprint, streak } }); nothing goes to the database
 */
(function () {
  "use strict";

  const app = document.getElementById("app");
  const params = new URLSearchParams(location.search);
  const SPRINT_SECONDS = 60;
  const LEVEL_AT = [5, 12];          // right answers needed for level 2 and level 3
  const BEST_KEY = "drills-best";

  // ---------------------------------------------------------------- helpers
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const nz = (a, b) => { let v; do v = ri(a, b); while (v === 0); return v; };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /** A rational [n, d], reduced, d > 0. */
  const Q = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return [n / g, d / g]; };
  const qtex = ([n, d]) => (d === 1 ? String(n) : `${n < 0 ? "-" : ""}\\frac{${Math.abs(n)}}{${d}}`);
  /** A number written after an operator: negatives in brackets. */
  const par = n => (n < 0 ? `(${n})` : String(n));
  /** A fraction as given (not reduced), negatives in brackets when it follows an operator. */
  const ftex = ([n, d], after) => { const t = `${n < 0 ? "-" : ""}\\frac{${Math.abs(n)}}{${d}}`; return after && n < 0 ? `\\left(${t}\\right)` : t; };
  /** Polynomial from [[coefficient, "x^2"], [c, "x"], [c, ""]], zero terms left out. */
  function poly(terms) {
    let s = "";
    terms.forEach(([c, v]) => {
      if (!c) return;
      const a = Math.abs(c), body = (a === 1 && v ? "" : a) + v;
      s += s ? ` ${c < 0 ? "-" : "+"} ${body}` : (c < 0 ? "-" : "") + body;
    });
    return s || "0";
  }
  /** KaTeX to HTML (katex.min.js is loaded before this file). */
  function m(tex) {
    try { return katex.renderToString(String(tex), { throwOnError: true, strict: false }); }
    catch (e) { console.warn("KaTeX:", e.message, tex); return `<code>${esc(tex)}</code>`; }
  }
  const num = (html, ans, ask, hint) => ({ kind: "num", html, ans, ask, hint });

  // ---------------------------------------------------------------- the drills
  const DRILLS = [
    {
      id: "mult", title: "გამრავლება და გაყოფა", grades: [7, 7], icon: "fa-xmark",
      about: "ტაბულიდან ორნიშნა რიცხვების ნამრავლამდე",
      gen(l) {
        const [a, b] = l === 1 ? [ri(2, 9), ri(2, 9)] : l === 2 ? [ri(11, 19), ri(2, 9)] : [ri(12, 29), ri(11, 19)];
        if (l > 1 && Math.random() < .35) return num(m(`${a * b} : ${b}`), Q(a), "გამოთვალე");
        return num(m(`${a} \\cdot ${b}`), Q(a * b), "გამოთვალე");
      },
    },
    {
      id: "addsub", title: "შეკრება და გამოკლება", grades: [7, 7], icon: "fa-plus-minus",
      about: "ორნიშნა, სამნიშნა და უარყოფითი რიცხვები",
      gen(l) {
        if (l === 3) {
          const a = ri(-99, 99), b = nz(-99, 99), plus = Math.random() < .5;
          return num(m(`${a} ${plus ? "+" : "-"} ${par(b)}`), Q(plus ? a + b : a - b), "გამოთვალე");
        }
        const [lo, hi] = l === 1 ? [10, 99] : [100, 999];
        let a = ri(lo, hi), b = ri(lo, hi);
        if (Math.random() < .5) return num(m(`${a} + ${b}`), Q(a + b), "გამოთვალე");
        if (a < b) [a, b] = [b, a];
        return num(m(`${a} - ${b}`), Q(a - b), "გამოთვალე");
      },
    },
    {
      id: "fractions", title: "წილადები", grades: [7, 7], icon: "fa-divide",
      about: "ოთხი მოქმედება წილადებზე",
      gen(l) {
        const fr = () => {
          for (;;) {
            const d = ri(2, l === 1 ? 9 : 12), n = ri(1, l === 3 ? 2 * d : d - 1), f = Q(l === 3 && Math.random() < .4 ? -n : n, d);
            if (f[1] > 1) return f;
          }
        };
        const op = l === 1 ? pick(["+", "-", "\\cdot"]) : pick(["+", "-", "\\cdot", ":"]);
        let x = fr(), y = fr();
        if (l === 1 && op !== "\\cdot") {       // level 1: one common denominator
          const d = ri(3, 12);
          x = [ri(1, d - 1), d]; y = [ri(1, d - 1), d];
          if (op === "-" && x[0] < y[0]) [x, y] = [y, x];
        }
        const [a, b] = x, [c, d] = y;
        const ans = op === "+" ? Q(a * d + c * b, b * d) : op === "-" ? Q(a * d - c * b, b * d)
          : op === "\\cdot" ? Q(a * c, b * d) : Q(a * d, b * c);
        return num(m(`${ftex(x)} ${op} ${ftex(y, true)}`), ans, "გამოთვალე", "მაგ. 3/4");
      },
    },
    {
      id: "percent", title: "პროცენტები", grades: [7, 8], icon: "fa-percent",
      about: "რიცხვის პროცენტი, გაზრდა და შემცირება",
      gen(l) {
        const of = p => ri(1, l === 1 ? 20 : 15) * (100 / gcd(p, 100));     // a number whose p% is whole
        if (l < 3 || Math.random() < .3) {
          const p = l === 1 ? pick([10, 20, 25, 50, 75]) : pick([5, 15, 30, 40, 60, 35, 45, 12, 8, 150]);
          const n = of(p);
          return num(`${m(n)}-ის ${m(p + "\\%")}`, Q(p * n / 100), "რამდენია");
        }
        const kind = pick(["up", "down", "share"]);
        if (kind === "share") {
          const p = pick([10, 20, 25, 40, 50, 75, 150, 200]), b = of(p);
          return num(`${m(p * b / 100)} არის ${m(b)}-ის რამდენი ${m("\\%")}?`, Q(p), "პასუხი პროცენტებში");
        }
        const p = pick([10, 20, 25, 50, 5, 30]), n = of(p);
        return kind === "up"
          ? num(`${m(n)} გაზარდე ${m(p + "\\%")}-ით`, Q(n * (100 + p) / 100), "რა მიიღე")
          : num(`${m(n)} შეამცირე ${m(p + "\\%")}-ით`, Q(n * (100 - p) / 100), "რა მიიღე");
      },
    },
    {
      id: "powers", title: "ხარისხები და ფესვები", grades: [8, 10], icon: "fa-superscript",
      about: "კვადრატები, კუბები, ფესვები, უარყოფითი და წილადი ხარისხები",
      gen(l) {
        const ask = "გამოთვალე";
        if (l === 1) {
          if (Math.random() < .5) { const n = ri(11, 20); return num(m(`${n}^2`), Q(n * n), ask); }
          const n = ri(4, 15); return num(m(`\\sqrt{${n * n}}`), Q(n), ask);
        }
        if (l === 2) {
          const t = pick(["2", "3", "cube", "neg", "root"]);
          if (t === "2") { const k = ri(0, 10); return num(m(`2^{${k}}`), Q(2 ** k), ask); }
          if (t === "3") { const k = ri(0, 5); return num(m(`3^{${k}}`), Q(3 ** k), ask); }
          if (t === "cube") { const k = ri(2, 6); return num(m(`${k}^3`), Q(k ** 3), ask); }
          if (t === "neg") { const k = ri(2, 6); return num(m(`(-2)^{${k}}`), Q((-2) ** k), ask); }
          const n = ri(11, 25); return num(m(`\\sqrt{${n * n}}`), Q(n), ask);
        }
        const t = pick(["negexp", "frac", "roots", "inv"]);
        if (t === "negexp") { const b = pick([2, 3, 5, 10]), k = ri(1, b === 2 ? 4 : 2); return num(m(`${b}^{-${k}}`), Q(1, b ** k), ask, "მაგ. 1/8"); }
        if (t === "frac") {
          const [b, p, q] = pick([[8, 2, 3], [27, 2, 3], [16, 3, 4], [4, 3, 2], [9, 3, 2], [32, 2, 5], [125, 1, 3], [16, 1, 2], [81, 3, 4], [64, 5, 6]]);
          return num(m(`${b}^{\\frac{${p}}{${q}}}`), Q(Math.round(Math.pow(b, p / q))), ask);
        }
        if (t === "roots") {
          const c = pick([2, 3, 5]), s = ri(1, 4), u = ri(2, 4);
          return num(m(`\\sqrt{${c * s * s}} \\cdot \\sqrt{${c * u * u}}`), Q(c * s * u), ask);
        }
        const b = ri(2, 5), k = ri(1, b === 2 ? 4 : 2);
        return num(m(`\\left(\\frac{1}{${b}}\\right)^{-${k}}`), Q(b ** k), ask);
      },
    },
    {
      id: "linear", title: "წრფივი განტოლებები", grades: [7, 8], icon: "fa-equals",
      about: "ერთი უცნობით, ფრჩხილებითა და წილადებით",
      gen(l) {
        const ask = `ამოხსენი და ჩაწერე ${m("x")}`;
        if (l === 1) {
          const x = ri(1, 10), a = ri(2, 9), b = nz(-20, 20);
          return num(m(`${poly([[a, "x"], [b, ""]])} = ${a * x + b}`), Q(x), ask);
        }
        const x = ri(-9, 9);
        if (l === 2) {
          const a = nz(-9, 9); let c; do c = nz(-9, 9); while (c === a);
          const b = nz(-15, 15), d = a * x + b - c * x;
          return num(m(`${poly([[a, "x"], [b, ""]])} = ${poly([[c, "x"], [d, ""]])}`), Q(x), ask);
        }
        if (Math.random() < .5) {
          const a = ri(2, 6), b = nz(-9, 9); let c; do c = nz(-6, 6); while (c === a);
          const d = a * (x + b) - c * x;
          return num(m(`${a}(${poly([[1, "x"], [b, ""]])}) = ${poly([[c, "x"], [d, ""]])}`), Q(x), ask);
        }
        const a = ri(2, 6), c = ri(-5, 9), b = nz(-9, 9);
        return num(m(`\\frac{${poly([[1, "x"], [b, ""]])}}{${a}} = ${c}`), Q(a * c - b), ask);
      },
    },
    {
      id: "quadratic", title: "კვადრატული განტოლებები", grades: [8, 9], icon: "fa-square",
      about: "მთელი ფესვები — ვიეტის თეორემით ან დისკრიმინანტით",
      gen(l) {
        const r1 = l === 1 ? ri(1, 9) : ri(-9, 9), r2 = l === 1 ? ri(1, 9) : ri(-9, 9);
        const a = l === 3 ? ri(2, 4) : 1;
        const s = l === 3 ? [ri(-6, 6), ri(-6, 6)] : [r1, r2];
        const eq = `${poly([[a, "x^2"], [-a * (s[0] + s[1]), "x"], [a * s[0] * s[1], ""]])} = 0`;
        return { kind: "roots", html: m(eq), ans: s, ask: "ჩაწერე ფესვები", hint: "მაგ. 2; -3" };
      },
    },
    {
      id: "trig", title: "ტრიგონომეტრიული მნიშვნელობები", grades: [9, 10], icon: "fa-circle-half-stroke",
      about: "sin, cos, tg ცნობილ კუთხეებზე — გრადუსები და რადიანები",
      gen(l) {
        const angles = l === 1 ? [0, 30, 45, 60, 90] : l === 2 ? [0, 30, 45, 60, 90, 120, 135, 150, 180]
          : [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360];
        const fn = pick(l === 1 ? ["sin", "cos"] : l === 2 ? ["sin", "cos", "tg"] : ["sin", "cos", "tg", "ctg"]);
        const deg = pick(angles), rad = deg * Math.PI / 180, s = Math.sin(rad), c = Math.cos(rad);
        const small = v => Math.abs(v) < 1e-9;
        const val = fn === "sin" ? s : fn === "cos" ? c : fn === "tg" ? (small(c) ? null : s / c) : (small(s) ? null : c / s);
        const base = fn === "sin" || fn === "cos"
          ? [[0, "0"], [.5, "\\frac{1}{2}"], [Math.SQRT2 / 2, "\\frac{\\sqrt{2}}{2}"], [Math.sqrt(3) / 2, "\\frac{\\sqrt{3}}{2}"], [1, "1"]]
          : [[0, "0"], [Math.sqrt(3) / 3, "\\frac{\\sqrt{3}}{3}"], [1, "1"], [Math.sqrt(3), "\\sqrt{3}"]];
        const pool = [];
        base.forEach(([v, t]) => { pool.push({ v, h: m("\\displaystyle " + t) }); if (v) pool.push({ v: -v, h: m("\\displaystyle -" + t) }); });
        if (fn === "tg" || fn === "ctg") pool.push({ v: null, h: "არ არსებობს" });
        const right = pool.find(p => (p.v === null ? val === null : val !== null && Math.abs(p.v - val) < 1e-9));
        const choices = shuffle([right].concat(shuffle(pool.filter(p => p !== right)).slice(0, 5)));
        let arg = `${deg}^\\circ`;
        if (l === 3 && Math.random() < .5) {
          const g = gcd(deg, 180), n = deg / g, d = 180 / g;
          arg = n === 0 ? "0" : `${d > 1 ? "\\frac{" : ""}${n === 1 ? "" : n}\\pi${d > 1 ? `}{${d}}` : ""}`;
        }
        const name = fn === "sin" || fn === "cos" ? `\\${fn}` : `\\operatorname{${fn}}`;
        return { kind: "choice", html: m(`${name} ${arg}`), choices: choices.map(p => p.h), ans: choices.indexOf(right), ask: "აირჩიე მნიშვნელობა" };
      },
    },
    {
      id: "logs", title: "ლოგარითმები", grades: [10, 11], icon: "fa-l",
      about: "განმარტება, თვისებები და ძირითადი იგივეობა",
      gen(l) {
        const ask = "გამოთვალე";
        const lg = (b, arg) => (b === 10 ? `\\lg ${arg}` : `\\log_{${b}} ${arg}`);
        const MAX = { 2: 6, 3: 4, 5: 3, 10: 4 };
        if (l === 1) { const b = pick([2, 3, 5, 10]), k = ri(0, MAX[b]); return num(m(lg(b, b ** k)), Q(k), ask); }
        if (l === 2) {
          const t = pick(["neg", "frac", "sqrt"]);
          if (t === "neg") { const b = pick([2, 3, 5, 10]), k = ri(1, MAX[b] - 1); return num(m(lg(b, `\\frac{1}{${b ** k}}`)), Q(-k), ask); }
          if (t === "sqrt") { const b = pick([2, 3, 5, 10]); return num(m(lg(b, `\\sqrt{${b}}`)), Q(1, 2), ask, "მაგ. 1/2"); }
          const p = pick([2, 3, 5]), mm = p === 5 ? 2 : ri(2, 3), n = ri(1, p === 2 ? 5 : p === 3 ? 4 : 3);
          return num(m(lg(p ** mm, p ** n)), Q(n, mm), ask, "მაგ. 2/3");
        }
        const t = pick(["sum", "diff", "pow"]);
        if (t === "sum") {
          const a = pick([2, 3, 6, 10]), k = ri(2, a === 2 ? 5 : a === 3 ? 3 : 2), total = a ** k;
          const divs = []; for (let x = 2; x < total; x++) if (total % x === 0) divs.push(x);
          const x = pick(divs);
          return num(m(`${lg(a, x)} + ${lg(a, total / x)}`), Q(k), ask);
        }
        if (t === "diff") {
          const a = pick([2, 3, 5]), y = ri(2, 7), k = ri(1, a === 2 ? 3 : 2);
          return num(m(`${lg(a, y * a ** k)} - ${lg(a, y)}`), Q(k), ask);
        }
        const a = pick([2, 3, 5]), b = ri(2, 20);
        return num(m(`${a}^{\\log_{${a}} ${b}}`), Q(b), ask);
      },
    },
    {
      id: "deriv", title: "წარმოებული წერტილში", grades: [11, 11], icon: "fa-wave-square",
      about: "მრავალწევრები, ფესვი, ნამრავლი",
      gen(l) {
        const at = x0 => `იპოვე ${m(`f'(${x0})`)}`;
        if (l === 1) {
          const a = nz(-5, 5), b = ri(-9, 9), c = ri(-9, 9), x0 = ri(-5, 5);
          return num(m(`f(x) = ${poly([[a, "x^2"], [b, "x"], [c, ""]])}`), Q(2 * a * x0 + b), at(x0));
        }
        if (l === 2) {
          const a = nz(-3, 3), b = ri(-6, 6), c = ri(-6, 6), d = ri(-9, 9), x0 = ri(-3, 3);
          return num(m(`f(x) = ${poly([[a, "x^3"], [b, "x^2"], [c, "x"], [d, ""]])}`), Q(3 * a * x0 * x0 + 2 * b * x0 + c), at(x0));
        }
        const t = pick(["sqrt", "inv", "prod"]);
        if (t === "sqrt") {
          const a = nz(-8, 8), b = ri(-5, 5), s = ri(1, 5);
          return num(m(`f(x) = ${poly([[a, "\\sqrt{x}"], [b, "x"]])}`), Q(a + 2 * b * s, 2 * s), at(s * s), "მაგ. 5/4");
        }
        if (t === "inv") {
          const a = nz(-8, 8), b = ri(-5, 5), x0 = nz(-4, 4);
          const f = `${a < 0 ? "-" : ""}\\frac{${Math.abs(a)}}{x}` + (b ? ` ${b < 0 ? "-" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}x` : "");
          return num(m(`f(x) = ${f}`), Q(-a + b * x0 * x0, x0 * x0), at(x0), "მაგ. -3/4");
        }
        const a = nz(-5, 5), b = nz(-5, 5), x0 = ri(-3, 3);
        return num(m(`f(x) = (${poly([[1, "x^2"], [a, ""]])})(${poly([[1, "x"], [b, ""]])})`), Q(2 * x0 * (x0 + b) + x0 * x0 + a), at(x0));
      },
    },
  ];

  // ---------------------------------------------------------------- answers
  /** "3/4", "-0,5", "−2", "1.5/2" → rational, or null. */
  function parseQ(s) {
    s = String(s).trim().replace(/[−–]/g, "-").replace(/,/g, ".").replace(/\s+/g, "");
    const mt = s.match(/^(-?\d+(?:\.\d+)?)(?:\/(-?\d+(?:\.\d+)?))?$/);
    if (!mt) return null;
    const dec = t => { const neg = t.startsWith("-"), [i, f = ""] = t.replace("-", "").split("."); return [parseInt(i + f, 10) * (neg ? -1 : 1), 10 ** f.length]; };
    const a = dec(mt[1]), b = mt[2] ? dec(mt[2]) : [1, 1];
    if (!b[0]) return null;
    return Q(a[0] * b[1], a[1] * b[0]);
  }
  /** true / false, or null when the input can't be read (then it isn't counted). */
  function check(p, input) {
    if (p.kind === "num") { const v = parseQ(input); return v && v[0] * p.ans[1] === p.ans[0] * v[1]; }
    const parts = String(input).replace(/[−–]/g, "-").split(/[;,\s]+/).filter(Boolean).map(parseQ);
    if (!parts.length || parts.some(v => !v)) return null;
    const key = v => v[0] + "/" + v[1];
    const got = new Set(parts.map(key)), want = new Set(p.ans.map(r => key(Q(r))));
    return got.size === want.size && [...want].every(k => got.has(k));
  }
  function answerHtml(p) {
    if (p.kind === "num") return m(qtex(p.ans));
    if (p.kind === "roots") return m([...new Set(p.ans)].sort((a, b) => a - b).join(";\\ "));
    return p.choices[p.ans];
  }

  // ---------------------------------------------------------------- records
  function loadBest() { try { return JSON.parse(localStorage.getItem(BEST_KEY)) || {}; } catch (e) { return {}; } }
  function saveBest(id, field, value) {
    const all = loadBest(), cur = all[id] || {};
    if ((cur[field] || 0) >= value) return false;
    all[id] = Object.assign(cur, { [field]: value });
    try { localStorage.setItem(BEST_KEY, JSON.stringify(all)); } catch (e) { /* private mode: no records */ }
    return true;
  }
  const gradesLabel = ([a, b]) => (a === b ? `მე-${a} კლასი` : `${a}–${b} კლასი`);

  // ---------------------------------------------------------------- list of drills
  function showList() {
    const best = loadBest();
    app.innerHTML = `
      <header class="tr-head">
        <h1><span class="tr-title">ტრენაჟორი</span></h1>
        <p>უსასრულო სავარჯიშოები: რაც უფრო სწრაფად და სწორად პასუხობ, მით რთულდება.</p>
      </header>
      <div class="tr-grid dr-grid">
        ${DRILLS.map((d, i) => {
          const b = best[d.id] || {};
          const rec = b.sprint || b.streak
            ? `<span class="dr-rec"><i class="fas fa-trophy" aria-hidden="true"></i> ${b.sprint ? `1 წუთში ${b.sprint}` : ""}${b.sprint && b.streak ? " · " : ""}${b.streak ? `სერია ${b.streak}` : ""}</span>`
            : "";
          return `<a class="tr-card dr-card-link dr-c${i % 5 + 1}" href="drills.html?d=${d.id}">
            <span class="tr-ic"><i class="fas ${d.icon}" aria-hidden="true"></i></span>
            <b>${d.title}</b>
            <small>${d.about}</small>
            <span class="dr-grades">${gradesLabel(d.grades)}</span>${rec}
          </a>`;
        }).join("")}
      </div>`;
  }

  // ---------------------------------------------------------------- one drill
  function showDrill(drill) {
    document.title = drill.title + " · ტრენაჟორი";
    let mode = params.get("mode") === "free" ? "free" : "sprint";

    function start() {
      const best = loadBest()[drill.id] || {};
      app.innerHTML = `
        <a class="dr-back" href="drills.html"><i class="fas fa-arrow-left" aria-hidden="true"></i> ყველა სავარჯიშო</a>
        <section class="dr-start">
          <span class="tr-ic"><i class="fas ${drill.icon}" aria-hidden="true"></i></span>
          <h1>${drill.title}</h1>
          <p>${drill.about} · ${gradesLabel(drill.grades)}</p>
          <div class="dr-modes" role="radiogroup" aria-label="რეჟიმი">
            <button type="button" role="radio" data-mode="sprint"><i class="fas fa-stopwatch" aria-hidden="true"></i> <b>1 წუთი</b><small>რამდენს მოასწრებ${best.sprint ? ` · რეკორდი ${best.sprint}` : ""}</small></button>
            <button type="button" role="radio" data-mode="free"><i class="fas fa-infinity" aria-hidden="true"></i> <b>უსასრულო</b><small>დრო არ ითვლება, შეცდომა წყვეტს სერიას${best.streak ? ` · რეკორდი ${best.streak}` : ""}</small></button>
          </div>
          <button type="button" class="dr-go" id="drGo">დაწყება <i class="fas fa-arrow-right" aria-hidden="true"></i></button>
          <p class="dr-tip">სირთულე იზრდება სწორ პასუხებთან ერთად. პასუხი ჩაწერე და დააჭირე Enter-ს.</p>
        </section>`;
      const modes = app.querySelectorAll(".dr-modes button");
      const mark = () => modes.forEach(b => b.setAttribute("aria-checked", String(b.dataset.mode === mode)));
      modes.forEach(b => b.addEventListener("click", () => { mode = b.dataset.mode; mark(); }));
      mark();
      const go = document.getElementById("drGo");
      go.addEventListener("click", run);
      go.focus();
    }

    function run() {
      const sprint = mode === "sprint";
      const st = { right: 0, wrong: 0, streak: 0, bestStreak: 0, level: 1, mistakes: [], p: null, busy: false, over: false };
      app.innerHTML = `
        <section class="dr-run${sprint ? " is-sprint" : ""}">
          <div class="dr-bar">
            <b class="dr-name">${drill.title}</b>
            <span class="dr-level" id="drLevel">დონე 1</span>
            ${sprint ? `<span class="dr-stat dr-time"><i class="fas fa-stopwatch" aria-hidden="true"></i> <b id="drTime">${SPRINT_SECONDS}</b></span>` : `<span class="dr-stat" title="სერია"><i class="fas fa-fire" aria-hidden="true"></i> <b id="drStreak">0</b></span>`}
            <span class="dr-stat dr-ok" title="სწორი"><i class="fas fa-check" aria-hidden="true"></i> <b id="drRight">0</b></span>
            <button type="button" class="dr-stop" id="drStop">დასრულება</button>
          </div>
          ${sprint ? `<div class="dr-timebar" aria-hidden="true"><span id="drBar"></span></div>` : ""}
          <div class="dr-sheet" id="drSheet">
            <p class="dr-ask" id="drAsk"></p>
            <div class="dr-problem" id="drProblem"></div>
          </div>
          <form class="dr-answer" id="drForm" autocomplete="off">
            <input id="drInput" type="text" inputmode="decimal" enterkeyhint="go" spellcheck="false" aria-label="პასუხი">
            <button type="submit" class="dr-check">შემოწმება</button>
          </form>
          <div class="dr-keys" id="drKeys" aria-label="სიმბოლოები"></div>
          <div class="dr-choices" id="drChoices" hidden></div>
          <p class="dr-fb" id="drFb" aria-live="polite"></p>
        </section>`;
      const $ = id => document.getElementById(id);
      const input = $("drInput"), form = $("drForm"), fb = $("drFb"), sheet = $("drSheet"), choicesBox = $("drChoices"), keys = $("drKeys");
      let timer = 0, endAt = 0, lastHtml = "";

      function next() {
        st.busy = false;
        const lvl = st.right >= LEVEL_AT[1] ? 3 : st.right >= LEVEL_AT[0] ? 2 : 1;
        if (lvl !== st.level) { st.level = lvl; $("drLevel").textContent = "დონე " + lvl; $("drLevel").classList.add("is-up"); setTimeout(() => $("drLevel").classList.remove("is-up"), 900); }
        let p; do p = drill.gen(st.level); while (p.html === lastHtml);
        lastHtml = p.html; st.p = p; window.QuizDrills.current = p;
        $("drAsk").innerHTML = p.ask || "";
        $("drProblem").innerHTML = p.html;
        sheet.classList.remove("is-right", "is-wrong");
        fb.innerHTML = "";
        const choice = p.kind === "choice";
        form.hidden = choice; choicesBox.hidden = !choice;
        keys.hidden = choice;
        if (choice) {
          choicesBox.innerHTML = p.choices.map((c, i) => `<button type="button" data-i="${i}"><span class="dr-key">${i + 1}</span>${c}</button>`).join("");
          choicesBox.querySelector("button").focus({ preventScroll: true });
        } else {
          input.value = ""; input.disabled = false;
          input.placeholder = p.hint || (p.kind === "roots" ? "მაგ. 2; -3" : "პასუხი");
          // keys a phone's number pad may lack
          keys.innerHTML = ["-", "/", p.kind === "roots" ? ";" : null].filter(Boolean)
            .map(k => `<button type="button" data-k="${k}">${k === "-" ? "−" : k}</button>`).join("");
          input.focus({ preventScroll: true });
        }
      }

      function answer(given) {
        if (st.busy || st.over) return;
        const p = st.p, ok = p.kind === "choice" ? given === p.ans : check(p, given);
        if (ok === null) { fb.textContent = "პასუხი ვერ წავიკითხე — ჩაწერე რიცხვი" + (p.kind === "roots" ? "ები" : "") + "."; input.focus(); return; }
        st.busy = true;
        if (ok) {
          st.right++; st.streak++; st.bestStreak = Math.max(st.bestStreak, st.streak);
          $("drRight").textContent = st.right;
          if (!sprint) $("drStreak").textContent = st.streak;
          sheet.classList.add("is-right");
          fb.innerHTML = `<span class="dr-yes"><i class="fas fa-check" aria-hidden="true"></i> სწორია!</span>`;
          setTimeout(() => { if (!st.over) next(); }, 280);
          return;
        }
        st.wrong++; st.streak = 0;
        if (!sprint) $("drStreak").textContent = 0;
        const yours = p.kind === "choice" ? p.choices[given] : esc(given);
        st.mistakes.push({ html: p.html, ask: p.ask, yours, right: answerHtml(p) });
        sheet.classList.add("is-wrong");
        input.disabled = true;
        choicesBox.querySelectorAll("button").forEach((b, i) => { b.disabled = true; if (i === p.ans) b.classList.add("is-right"); if (i === given) b.classList.add("is-wrong"); });
        fb.innerHTML = `<span class="dr-no"><i class="fas fa-xmark" aria-hidden="true"></i> სწორი პასუხია: ${answerHtml(p)}</span>`;
        if (sprint) setTimeout(() => { if (!st.over) next(); }, 1300);
        else {
          fb.insertAdjacentHTML("beforeend", ` <button type="button" class="dr-next" id="drNext">შემდეგი <i class="fas fa-arrow-right" aria-hidden="true"></i></button>`);
          $("drNext").addEventListener("click", next);
          $("drNext").focus();
        }
      }

      form.addEventListener("submit", e => { e.preventDefault(); if (input.value.trim()) answer(input.value); });
      choicesBox.addEventListener("click", e => { const b = e.target.closest("button[data-i]"); if (b) answer(+b.dataset.i); });
      keys.addEventListener("click", e => {
        const b = e.target.closest("button[data-k]"); if (!b || input.disabled) return;
        const s = input.selectionStart ?? input.value.length, t = input.selectionEnd ?? s;
        input.value = input.value.slice(0, s) + b.dataset.k + input.value.slice(t);
        input.focus(); input.setSelectionRange(s + 1, s + 1);
      });
      function onKey(e) {
        if (st.over) return;
        if (st.p && st.p.kind === "choice" && !st.busy && /^[1-6]$/.test(e.key) && +e.key <= st.p.choices.length) { e.preventDefault(); answer(+e.key - 1); }
        else if (st.busy && !sprint && e.key === "Enter" && document.activeElement !== $("drNext")) { e.preventDefault(); next(); }
      }
      document.addEventListener("keydown", onKey);
      $("drStop").addEventListener("click", finish);

      function finish() {
        if (st.over) return;
        st.over = true; clearInterval(timer);
        document.removeEventListener("keydown", onKey);
        result(st, sprint);
      }

      if (sprint) {
        endAt = performance.now() + SPRINT_SECONDS * 1000;
        const tick = () => {
          const left = Math.max(0, endAt - performance.now());
          $("drTime").textContent = Math.ceil(left / 1000);
          $("drBar").style.width = (left / (SPRINT_SECONDS * 10)) + "%";
          if (left <= 10000) $("drBar").parentElement.classList.add("is-low");
          if (!left) finish();
        };
        timer = setInterval(tick, 200);
        tick();
      }
      next();
    }

    function result(st, sprint) {
      const total = st.right + st.wrong;
      const score = sprint ? st.right : st.bestStreak;
      const isRecord = score > 0 && saveBest(drill.id, sprint ? "sprint" : "streak", score);
      const best = (loadBest()[drill.id] || {})[sprint ? "sprint" : "streak"] || 0;
      app.innerHTML = `
        <a class="dr-back" href="drills.html"><i class="fas fa-arrow-left" aria-hidden="true"></i> ყველა სავარჯიშო</a>
        <section class="dr-result">
          <p class="dr-label">${drill.title} · ${sprint ? "1 წუთი" : "უსასრულო"}</p>
          <div class="dr-score"><b>${score}</b><span>${sprint ? "სწორი პასუხი" : "საუკეთესო სერია"}</span></div>
          ${isRecord ? `<p class="dr-record"><i class="fas fa-trophy" aria-hidden="true"></i> ახალი რეკორდი!</p>` : `<p class="dr-best">რეკორდი: ${best}</p>`}
          <ul class="dr-sum">
            <li><b>${total}</b> ამოცანა</li>
            <li><b>${st.right}</b> სწორი</li>
            <li><b>${total ? Math.round(100 * st.right / total) : 0}%</b> სიზუსტე</li>
            <li>დონე <b>${st.level}</b></li>
          </ul>
          <div class="dr-again">
            <button type="button" class="dr-go" id="drAgain"><i class="fas fa-rotate-right" aria-hidden="true"></i> კიდევ ერთხელ</button>
            <a class="dr-other" href="drills.html">სხვა სავარჯიშო</a>
          </div>
          ${st.mistakes.length ? `<h2>შეცდომები</h2><ol class="dr-mistakes">${st.mistakes.map(x =>
            `<li><span class="dr-m-q">${x.html}</span><span class="dr-m-a">შენი: <span class="dr-m-no">${x.yours}</span> · სწორი: ${x.right}</span></li>`).join("")}</ol>` : ""}
        </section>`;
      const again = document.getElementById("drAgain");
      again.addEventListener("click", run);
      again.focus();
    }

    start();
  }

  const drill = DRILLS.find(d => d.id === params.get("d"));
  if (drill) showDrill(drill); else showList();

  // for tests: the generators and the checker
  window.QuizDrills = { DRILLS, check, parseQ, Q };
})();
