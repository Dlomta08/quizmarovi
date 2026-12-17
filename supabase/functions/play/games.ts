// games.ts — the rules of each daily game: how many tries, how a try is checked and scored.
// Pure functions (no database), so they can be tested on their own (tests/daily-games-rules.test.mjs).
// The maths of make_number and sprint lives in plain .mjs files, which the browser and the tools use too.

import * as makeNumber from "./make-number.mjs";
import * as sprint from "./sprint.mjs";
import { Chess } from "npm:chess.js@1.4.0";
import { makeChess } from "./chess-puzzle.mjs";

const chess = makeChess(Chess);

export type Json = null | boolean | number | string | Json[] | { [k: string]: Json };

export type CheckResult =
  | { kind: "checked"; correct: boolean; points: number; finish?: boolean; detail?: Json }  // a real try
  | { kind: "invalid"; reason?: string }                                    // bad input: no try used
  | { kind: "progress"; reply: string }                                     // a good move, the puzzle goes on: no try used
  | { kind: "not_ready" };                                                  // game not built yet: no try used

export interface Rule {
  maxTries: number;
  needsAnswer: boolean;   // false = nothing in puzzle_answers is needed (e.g. make_number checks the maths itself)
  // secret: the puzzle_answers.answer, or for sprint { questions, ms } (the student's session and the time taken)
  check(input: { payload: Json; secret: Json; answer: Json; tryNo: number }): CheckResult;
}

function num(x: unknown): number | null {
  return typeof x === "number" && Number.isFinite(x) ? x : null;
}
function field(o: unknown, k: string): unknown {
  return o && typeof o === "object" && !Array.isArray(o) ? (o as Record<string, unknown>)[k] : undefined;
}

// Daily estimate: scored by how many times off the guess is, the same above and below the answer
// (a guess 10 times too big costs as much as one 10 times too small).
// within ×1,1 → 20, ×1,5 → 16, ×2 → 12, ×4 → 8, ×10 → 4, else 0.
export const ESTIMATE_BANDS: [number, number][] = [[1.1, 20], [1.5, 16], [2, 12], [4, 8], [10, 4]];
export function estimatePoints(guess: number, value: number): number {
  if (!(guess > 0) || !(value > 0)) return 0;
  const r = Math.max(guess / value, value / guess);
  for (const [f, pts] of ESTIMATE_BANDS) if (r <= f * (1 + 1e-9)) return pts;
  return 0;
}

export function estimateClues(secret: unknown): string[] {
  const c = field(secret, "clues");
  return Array.isArray(c) ? c.filter((x): x is string => typeof x === "string") : [];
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

export const CHESS_POINTS = Array.from({ length: 20 }, (_, i) => 20 - i); // 20, 19, … 1

export const RULES: Record<string, Rule> = {
  estimate: {
    maxTries: 1,
    needsAnswer: true,
    // payload { question, unit, topic?, given? }; secret { value, clues: [steps shown right after answering],
    // calc?: [the whole calculation], sources?: [where the numbers come from] }.
    // The clues come back only with the score (detail); value, calc, sources and explanation after midnight.
    check({ secret, answer }) {
      const guess = num(field(answer, "value"));
      const value = num(field(secret, "value"));
      if (guess === null || value === null || guess <= 0 || guess > 1e15) return { kind: "invalid" };
      const points = estimatePoints(guess, value);
      return { kind: "checked", correct: points === 20, points, finish: true, detail: { clues: estimateClues(secret) } };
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

  // Chess (chess-puzzle.mjs): payload { fen, goal: "mate2" | "tactic" }, secret { line?: [uci…] }.
  // answer: { moves: [uci…] } = all the student's own moves so far, the last one new; the server replays them
  // with its own replies, so nothing is kept between requests. A good move that isn't the end → "progress"
  // (the reply move, no try used); a wrong move uses a try. 20 tries: 20 points with no wrong move, 1 less per wrong move.
  chess: {
    maxTries: 20,
    needsAnswer: true,
    check({ payload, secret, answer, tryNo }) {
      const fen = field(payload, "fen");
      const goal = field(payload, "goal");
      const moves = field(answer, "moves");
      if (typeof fen !== "string" || !Array.isArray(moves)) return { kind: "invalid" };
      const line = field(secret, "line");
      const r = chess.checkMoves({ fen, goal, line: Array.isArray(line) ? line : null }, moves);
      if (r.kind === "invalid") return { kind: "invalid" };
      if (r.kind === "good") return { kind: "progress", reply: r.reply };
      const ok = r.kind === "solved";
      return { kind: "checked", correct: ok, points: ok ? CHESS_POINTS[tryNo - 1] ?? 0 : 0 };
    },
  },

  // 10 questions per student from user id + date (sprint.mjs); 1 point each + up to 10 speed points if 8+ right.
  // answer: { answers: [10 values] }; the time is measured by the server (index.ts passes it in secret.ms).
  sprint: {
    maxTries: 1,
    needsAnswer: false,
    check({ secret, answer }) {
      const qs = field(secret, "questions");
      const ms = num(field(secret, "ms"));
      const given = field(answer, "answers");
      if (!Array.isArray(qs) || ms === null || !Array.isArray(given) || given.length !== qs.length) return { kind: "invalid" };
      const s = sprint.score(qs, given, ms);
      return {
        kind: "checked", correct: s.correct === qs.length, points: s.points, finish: true,
        // each student has their own questions, so showing the right answers gives nothing away
        detail: { correct: s.correct, seconds: s.seconds, speed: s.speed, right: s.right, answers: qs.map((q: { a: number }) => q.a) },
      };
    },
  },

  // Parse the expression (never eval), each of the four numbers once, exact fractions (make-number.mjs);
  // 15 points when it makes the target, up to 10 tries. A typo or wrong numbers use no try.
  // answer: { expr: "(8 − 3) × (11 − 7)" }
  make_number: {
    maxTries: 10,
    needsAnswer: false,
    check({ payload, answer }) {
      const numbers = field(payload, "numbers");
      const target = num(field(payload, "target"));
      const expr = field(answer, "expr");
      if (!Array.isArray(numbers) || target === null || typeof expr !== "string") return { kind: "invalid" };
      const r = makeNumber.check(expr, numbers, target);
      if (!r.ok) return { kind: "invalid", reason: r.error };
      return { kind: "checked", correct: r.correct, points: r.correct ? 15 : 0 };
    },
  },
};
