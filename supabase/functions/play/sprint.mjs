// sprint.mjs — "სწრაფი ანგარიში": 10 mental-maths questions per student per day, and the scoring.
// Plain JavaScript, used by the Edge Function (games.ts / index.ts) and the tests. The questions are made
// from the user id + the day + that day's secret salt (puzzle_answers of the sprint puzzle, made by
// tools/build-daily-puzzles.mjs): the same student gets the same 10 again, two students get different ones,
// and since this code is public, the salt stops anyone from working out a future day's questions.
// They are stored in sprint_sessions (with the answers) and sent to the browser without answers.
// Same questions for every grade (step 2 decision); every answer is a whole number.

// ------------------------------------------------------------------ seeded random numbers
function seedFrom(text) {                      // xmur3
  let h = 1779033703 ^ text.length;
  for (let i = 0; i < text.length; i++) {
    h = Math.imul(h ^ text.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  h = Math.imul(h ^ (h >>> 16), 2246822507);
  h = Math.imul(h ^ (h >>> 13), 3266489909);
  return (h ^= h >>> 16) >>> 0;
}
export function random(text) {                 // mulberry32, numbers in [0, 1)
  let a = seedFrom(text);
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ------------------------------------------------------------------ question kinds
const KINDS = {
  add(r) { const a = r.int(12, 89), b = r.int(12, 89); return { q: `${a} + ${b}`, a: a + b }; },
  sub(r) { const a = r.int(101, 499), b = r.int(12, 99); return { q: `${a} − ${b}`, a: a - b }; },
  mul(r) { const a = r.int(12, 49), b = r.int(3, 9); return { q: `${a} × ${b}`, a: a * b }; },
  div(r) { const b = r.int(3, 9), q = r.int(12, 39); return { q: `${b * q} : ${b}`, a: q }; },
  pct(r) {
    const p = r.pick([5, 10, 15, 20, 25, 30, 50, 75]);
    const step = 100 / gcd(p, 100);            // n must be a multiple of this for a whole answer
    const n = step * r.int(Math.ceil(20 / step), Math.floor(400 / step));
    return { q: `${n}-ის ${p}%`, a: n * p / 100 };
  },
  frac(r) {
    const d = r.pick([3, 4, 5, 6, 8]);
    let k = r.int(1, d - 1);
    while (gcd(k, d) !== 1) k = r.int(1, d - 1);
    const m = r.int(3, 12);
    return { q: `${d * m}-ის ${k}/${d}`, a: k * m };
  },
  sq(r) { const n = r.int(11, 25); return { q: `${n}²`, a: n * n }; },
};
// the mix of one sprint (10 questions), shuffled
const MIX = ["add", "sub", "mul", "mul", "div", "div", "pct", "pct", "frac", "sq"];

function gcd(a, b) { while (b) [a, b] = [b, a % b]; return a; }

/** The 10 questions of one student on one day: [{ q: "48 × 7", a: 336 }, ...] */
export function questions(userId, day, salt = "") {
  const next = random(`sprint|${salt}|${userId}|${day}`);
  const r = {
    int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),
    pick: list => list[Math.floor(next() * list.length)],
  };
  const order = [...MIX];
  for (let i = order.length - 1; i > 0; i--) {             // Fisher–Yates
    const j = Math.floor(next() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order.map(kind => KINDS[kind](r));
}

// ------------------------------------------------------------------ scoring
/** "336", " 336 ", "-4" → number; anything else → null */
export function readAnswer(x) {
  if (typeof x === "number") return Number.isFinite(x) ? x : null;
  if (typeof x !== "string") return null;
  const s = x.trim().replace("−", "-").replace(",", ".");
  return /^-?\d+(\.\d+)?$/.test(s) ? Number(s) : null;
}

/**
 * 1 point per right answer; if 8 or more are right, up to 10 speed points:
 * 10 when finished within 60 s, 0 at 120 s or later, in between in a straight line (rounded).
 * @returns {{ right: boolean[], correct: number, seconds: number, speed: number, points: number }}
 */
export function score(qs, answers, ms) {
  const right = qs.map((x, i) => readAnswer(answers[i]) === x.a);
  const correct = right.filter(Boolean).length;
  const seconds = Math.max(0, ms) / 1000;
  let speed = 0;
  if (correct >= 8) speed = seconds <= 60 ? 10 : seconds >= 120 ? 0 : Math.round(10 * (120 - seconds) / 60);
  return { right, correct, seconds: Math.round(seconds), speed, points: correct + speed };
}
