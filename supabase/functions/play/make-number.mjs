// make-number.mjs — "შეადგინე რიცხვი": four numbers 1–13, a target, + − × ÷ and brackets, each number once.
// Plain JavaScript, shared by the Edge Function (games.ts), the page (make-number.js, in the browser) and the
// puzzle generator (tools/build-daily-puzzles.mjs). Never eval: the expression is parsed by hand and computed
// with exact fractions, so 8 ÷ 3 × 3 is exactly 8.

// ------------------------------------------------------------------ fractions { n, d }, d > 0, lowest terms
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; }
function frac(n, d = 1) {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
}
const add = (a, b) => frac(a.n * b.d + b.n * a.d, a.d * b.d);
const sub = (a, b) => frac(a.n * b.d - b.n * a.d, a.d * b.d);
const mul = (a, b) => frac(a.n * b.n, a.d * b.d);
const div = (a, b) => (b.n === 0 ? null : frac(a.n * b.d, a.d * b.n));

// ------------------------------------------------------------------ parsing
// Accepted: digits, + -, * × ·, / ÷ :, ( ), spaces. Georgian schools write division as ":".
const OPS = { "+": "+", "-": "-", "−": "-", "–": "-", "*": "*", "×": "*", "·": "*", "/": "/", "÷": "/", ":": "/" };

function tokenize(s) {
  const out = [];
  for (let i = 0; i < s.length;) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    if (/[0-9]/.test(c)) {
      let j = i;
      while (j < s.length && /[0-9]/.test(s[j])) j++;
      out.push({ t: "num", v: Number(s.slice(i, j)) });
      i = j;
      continue;
    }
    if (OPS[c]) { out.push({ t: "op", v: OPS[c] }); i++; continue; }
    if (c === "(" || c === ")") { out.push({ t: c }); i++; continue; }
    return null;                                    // any other character
  }
  return out;
}

/**
 * Parse and compute an expression.
 * @returns {{ ok: true, value: {n:number,d:number}, used: number[] } | { ok: false, error: "empty"|"parse"|"div0" }}
 */
export function evaluate(text) {
  if (typeof text !== "string" || !text.trim()) return { ok: false, error: "empty" };
  if (text.length > 100) return { ok: false, error: "parse" };
  const toks = tokenize(text);
  if (!toks) return { ok: false, error: "parse" };
  let i = 0;
  const used = [];
  let divZero = false;

  // expr := term (("+"|"-") term)*     term := factor (("*"|"/") factor)*     factor := number | "(" expr ")"
  function factor() {
    const t = toks[i];
    if (!t) return null;
    if (t.t === "num") { i++; used.push(t.v); return frac(t.v); }
    if (t.t === "(") {
      i++;
      const v = expr();
      if (v === null || !toks[i] || toks[i].t !== ")") return null;
      i++;
      return v;
    }
    return null;                                    // no unary minus, no empty brackets
  }
  function term() {
    let v = factor();
    while (v !== null && toks[i] && toks[i].t === "op" && (toks[i].v === "*" || toks[i].v === "/")) {
      const op = toks[i++].v;
      const r = factor();
      if (r === null) return null;
      if (op === "*") v = mul(v, r);
      else { const q = div(v, r); if (q === null) { divZero = true; return null; } v = q; }
    }
    return v;
  }
  function expr() {
    let v = term();
    while (v !== null && toks[i] && toks[i].t === "op" && (toks[i].v === "+" || toks[i].v === "-")) {
      const op = toks[i++].v;
      const r = term();
      if (r === null) return null;
      v = op === "+" ? add(v, r) : sub(v, r);
    }
    return v;
  }

  const value = expr();
  if (divZero) return { ok: false, error: "div0" };
  if (value === null || i !== toks.length) return { ok: false, error: "parse" };
  return { ok: true, value, used };
}

const sameNumbers = (a, b) =>
  a.length === b.length && [...a].sort((x, y) => x - y).every((v, k) => v === [...b].sort((x, y) => x - y)[k]);

/**
 * Check a student's expression.
 * @returns {{ ok: true, correct: boolean, value: {n,d} } | { ok: false, error: "empty"|"parse"|"div0"|"numbers" }}
 *   "numbers" = not exactly the four given numbers, each once (or other numbers used)
 */
export function check(text, numbers, target) {
  const r = evaluate(text);
  if (!r.ok) return r;
  if (!sameNumbers(r.used, numbers)) return { ok: false, error: "numbers" };
  return { ok: true, correct: r.value.d === 1 && r.value.n === target, value: r.value };
}

/** "7/2" or "12" */
export function show(v) { return v.d === 1 ? String(v.n) : `${v.n}/${v.d}`; }

// ------------------------------------------------------------------ solver
/**
 * Every whole number reachable from the numbers (each once, + − × ÷, any brackets), with one way to make it.
 * @returns {Map<number, string>}  value → expression, e.g. 24 → "(8 − 3) × (11 − 7)"
 */
export function solveAll(numbers) {
  const found = new Map();
  const items = numbers.map(n => ({ v: frac(n), e: String(n), leaf: true }));
  const wrap = x => (x.leaf ? x.e : `(${x.e})`);
  (function walk(list) {
    if (list.length === 1) {
      const { v, e } = list[0];
      if (v.d === 1 && !found.has(v.n)) found.set(v.n, e);
      return;
    }
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const a = list[i], b = list[j];
        const rest = list.filter((_, k) => k !== i && k !== j);
        const tries = [
          [add(a.v, b.v), `${wrap(a)} + ${wrap(b)}`],
          [mul(a.v, b.v), `${wrap(a)} × ${wrap(b)}`],
          [sub(a.v, b.v), `${wrap(a)} − ${wrap(b)}`],
          [sub(b.v, a.v), `${wrap(b)} − ${wrap(a)}`],
          [div(a.v, b.v), `${wrap(a)} : ${wrap(b)}`],
          [div(b.v, a.v), `${wrap(b)} : ${wrap(a)}`],
        ];
        for (const [v, e] of tries) if (v) walk([...rest, { v, e, leaf: false }]);
      }
    }
  })(items);
  return found;
}

/** One way to make the target, or null. */
export function solve(numbers, target) { return solveAll(numbers).get(target) ?? null; }
