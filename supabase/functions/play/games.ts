// games.ts — the rules of each daily game: how many tries, how a try is checked and scored.
// Pure functions (no database), so they can be tested on their own (tests/daily-games-rules.test.mjs).
// Steps 2–4 of docs/daily-games-plan.md fill in the games that still answer "not ready".

export type Json = null | boolean | number | string | Json[] | { [k: string]: Json };

export type CheckResult =
  | { kind: "checked"; correct: boolean; points: number; finish?: boolean }  // a real try
  | { kind: "invalid" }                                                     // bad input: no try used
  | { kind: "not_ready" };                                                  // game not built yet: no try used

export interface Rule {
  maxTries: number;
  needsAnswer: boolean;   // false = nothing in puzzle_answers is needed (e.g. make_number checks the maths itself)
  check(input: { payload: Json; secret: Json; answer: Json; tryNo: number }): CheckResult;
}

const notReady: Rule["check"] = () => ({ kind: "not_ready" });

function num(x: unknown): number | null {
  return typeof x === "number" && Number.isFinite(x) ? x : null;
}
function field(o: unknown, k: string): unknown {
  return o && typeof o === "object" && !Array.isArray(o) ? (o as Record<string, unknown>)[k] : undefined;
}

// Daily estimate: closeness to the true value.
// within 5% → 20, 10% → 16, 25% → 12, 50% → 8, within a factor of 2 → 4, else 0.
export function estimatePoints(guess: number, value: number): number {
  if (value === 0) return guess === 0 ? 20 : 0;
  const rel = Math.abs(guess - value) / Math.abs(value);
  const eps = 1e-9;
  if (rel <= 0.05 + eps) return 20;
  if (rel <= 0.10 + eps) return 16;
  if (rel <= 0.25 + eps) return 12;
  if (rel <= 0.50 + eps) return 8;
  if (guess / value > 0 && Math.max(guess / value, value / guess) <= 2 + eps) return 4;
  return 0;
}

// Olympiad problem: a number ({ value }) or a multiple-choice option ({ option }); 30 / 20 / 10 on try 1 / 2 / 3.
export const OLYMPIAD_POINTS = [30, 20, 10];

export function olympiadCorrect(secret: unknown, answer: unknown): boolean | null {
  const opt = field(secret, "option");
  if (opt !== undefined) {
    const a = num(field(answer, "option"));
    return a === null ? null : a === opt;
  }
  const v = num(field(secret, "value"));
  const a = num(field(answer, "value"));
  if (v === null || a === null) return null;
  return Math.abs(a - v) <= 1e-9 * Math.max(1, Math.abs(v));
}

export const RULES: Record<string, Rule> = {
  estimate: {
    maxTries: 1,
    needsAnswer: true,
    check({ secret, answer }) {
      const guess = num(field(answer, "value"));
      const value = num(field(secret, "value"));
      if (guess === null || value === null) return { kind: "invalid" };
      const points = estimatePoints(guess, value);
      return { kind: "checked", correct: points === 20, points, finish: true };
    },
  },

  olympiad: {
    maxTries: 3,
    needsAnswer: true,
    check({ secret, answer, tryNo }) {
      const ok = olympiadCorrect(secret, answer);
      if (ok === null) return { kind: "invalid" };
      return { kind: "checked", correct: ok, points: ok ? OLYMPIAD_POINTS[tryNo - 1] ?? 0 : 0 };
    },
  },

  // Step 3: chess.js, any mating final move; 20 with no wrong move, 10 after 1, 0 after 2.
  chess: { maxTries: 2, needsAnswer: true, check: notReady },

  // Step 2: 10 questions per student from user id + date; 1 point each + up to 10 speed points.
  sprint: { maxTries: 1, needsAnswer: false, check: notReady },

  // Step 2: parse the expression (never eval), each number once, exact fractions; 15 points, up to 10 tries.
  make_number: { maxTries: 10, needsAnswer: false, check: notReady },
};
