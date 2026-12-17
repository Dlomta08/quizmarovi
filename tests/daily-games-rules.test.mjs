// Rules of the daily games (supabase/functions/play/games.ts), without a database.
// Run: node --test tests/daily-games-rules.test.mjs   (Node 23.2+: the TypeScript types are stripped here,
// since the repo's package.json is CommonJS and games.ts is an ES module for Deno)
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { stripTypeScriptTypes } from "node:module";

const dir = new URL("../supabase/functions/play/", import.meta.url);
// games.ts imports ./make-number.mjs, ./sprint.mjs, ./chess-puzzle.mjs and npm:chess.js (Deno):
// point those at the real files and at the chess.js devDependency
const chessJs = import.meta.resolve("chess.js");
const src = stripTypeScriptTypes(fs.readFileSync(new URL("games.ts", dir), "utf8"))
  .replace(/from "\.\/([a-z-]+\.mjs)"/g, (_, f) => `from "${new URL(f, dir).href}"`)
  .replace(/from "npm:chess\.js@[\d.]+"/, `from "${chessJs}"`);
const { RULES, estimatePoints } = await import("data:text/javascript," + encodeURIComponent(src));
const MN = await import(new URL("make-number.mjs", dir).href);
const SP = await import(new URL("sprint.mjs", dir).href);

test("estimate: points by how many times off", () => {
  const v = 1000;
  assert.equal(estimatePoints(1000, v), 20);
  assert.equal(estimatePoints(1100, v), 20);   // ×1,1
  assert.equal(estimatePoints(910, v), 20);    // ÷1,1 (1000 / 910 < 1,1)
  assert.equal(estimatePoints(1101, v), 16);
  assert.equal(estimatePoints(1500, v), 16);   // ×1,5
  assert.equal(estimatePoints(667, v), 16);    // ÷1,5
  assert.equal(estimatePoints(2000, v), 12);   // ×2
  assert.equal(estimatePoints(500, v), 12);    // ÷2 costs the same as ×2
  assert.equal(estimatePoints(4000, v), 8);
  assert.equal(estimatePoints(250, v), 8);
  assert.equal(estimatePoints(10000, v), 4);   // ×10
  assert.equal(estimatePoints(100, v), 4);     // ÷10
  assert.equal(estimatePoints(10001, v), 0);
  assert.equal(estimatePoints(99, v), 0);
  assert.equal(estimatePoints(-1000, v), 0);
  assert.equal(estimatePoints(0.105, 0.1), 20);
});

test("estimate: one try, always finishes", () => {
  const r = RULES.estimate.check({ payload: {}, secret: { value: 8848, clues: ["a", 5, "b"] }, answer: { value: 8000 }, tryNo: 1 });   // 9.6% off
  assert.deepEqual(r, { kind: "checked", correct: false, points: 16, finish: true, detail: { clues: ["a", "b"] } });
  assert.deepEqual(RULES.estimate.check({ payload: {}, secret: { value: 5 }, answer: { value: 5 }, tryNo: 1 }).detail, { clues: [] });
  assert.equal(RULES.estimate.check({ payload: {}, secret: { value: 1 }, answer: { value: 0 }, tryNo: 1 }).kind, "invalid");
  assert.equal(RULES.estimate.check({ payload: {}, secret: { value: 1 }, answer: { value: -3 }, tryNo: 1 }).kind, "invalid");
  assert.equal(RULES.estimate.maxTries, 1);
  assert.equal(RULES.estimate.check({ payload: {}, secret: { value: 1 }, answer: { value: "9" }, tryNo: 1 }).kind, "invalid");
});

test("olympiad: 30 / 20 / 10, number or option", () => {
  const num = (answer, tryNo) => RULES.olympiad.check({ payload: {}, secret: { value: 42 }, answer, tryNo });
  assert.deepEqual(num({ value: 42 }, 1), { kind: "checked", correct: true, points: 30 });
  assert.deepEqual(num({ value: 42 }, 2), { kind: "checked", correct: true, points: 20 });
  assert.deepEqual(num({ value: 42 }, 3), { kind: "checked", correct: true, points: 10 });
  assert.deepEqual(num({ value: 41 }, 1), { kind: "checked", correct: false, points: 0 });
  assert.equal(num({ option: 2 }, 1).kind, "invalid");
  const opt = RULES.olympiad.check({ payload: {}, secret: { option: 2 }, answer: { option: 2 }, tryNo: 1 });
  assert.equal(opt.correct, true);
  assert.equal(RULES.olympiad.maxTries, 3);
});

// back-rank mate in 2: 1. Re8+ Rxe8 2. Rxe8#
const BACK_RANK = "r5k1/5ppp/8/8/8/8/4RPPP/4R1K1 w - - 0 1";
// two rooks, no stored line: 1. Ra7 (or Rb7) and mate on the 8th rank next move
const LADDER = "7k/8/8/8/8/8/R7/1R4K1 w - - 0 1";
const chessTry = (payload, secret, moves, tryNo = 1) => RULES.chess.check({ payload, secret, answer: { moves }, tryNo });

test("chess mate in 2: a right first move gets a reply and uses no try, any mate finishes", () => {
  const p = { fen: BACK_RANK, goal: "mate2" }, s = { line: ["e2e8", "a8e8", "e1e8"] };
  assert.deepEqual(chessTry(p, s, ["e2e8"]), { kind: "progress", reply: "a8e8" });
  assert.deepEqual(chessTry(p, s, ["e2e8", "e1e8"]), { kind: "checked", correct: true, points: 20 });
  assert.deepEqual(chessTry(p, s, ["e2e8", "e1e8"], 2), { kind: "checked", correct: true, points: 19 });
  assert.deepEqual(chessTry(p, s, ["e2e8", "e1e8"], 20), { kind: "checked", correct: true, points: 1 });
  assert.deepEqual(chessTry(p, s, ["h2h3"]), { kind: "checked", correct: false, points: 0 });
  assert.deepEqual(chessTry(p, s, ["e2e8", "e1e2"]), { kind: "checked", correct: false, points: 0 });
  assert.equal(RULES.chess.maxTries, 20);
});

test("chess mate in 2 without a stored line: every key counts, the computer defends", () => {
  const p = { fen: LADDER, goal: "mate2" };
  for (const key of ["a2a7", "b1b7"]) {
    const r = chessTry(p, {}, [key]);
    assert.equal(r.kind, "progress");
    const fin = key === "a2a7" ? "b1b8" : "a2a8";
    assert.equal(chessTry(p, {}, [key, r.reply, fin].filter((_, i) => i !== 1)).kind, "checked");
    assert.equal(chessTry(p, {}, [key, fin]).correct, true);
  }
});

test("chess: illegal moves use no try; a wrong earlier move is still a wrong try", () => {
  const p = { fen: BACK_RANK, goal: "mate2" };
  assert.equal(chessTry(p, {}, ["e1e8"]).kind, "invalid");          // blocked by the e2 rook
  assert.equal(chessTry(p, {}, ["e2e9"]).kind, "invalid");
  assert.equal(chessTry(p, {}, []).kind, "invalid");
  assert.equal(RULES.chess.check({ payload: p, secret: {}, answer: {}, tryNo: 1 }).kind, "invalid");
  assert.deepEqual(chessTry(p, {}, ["h2h3", "e1e8"]), { kind: "checked", correct: false, points: 0 });
  assert.deepEqual(chessTry(p, {}, ["e2e8", "e1e8", "g1f1"]), { kind: "checked", correct: false, points: 0 });
});

test("chess tactic: the stored line, any mate on the last move", () => {
  const p = { fen: BACK_RANK, goal: "tactic" }, s = { line: ["e2e8", "a8e8", "e1e8"] };
  assert.deepEqual(chessTry(p, s, ["e2e8"]), { kind: "progress", reply: "a8e8" });
  assert.equal(chessTry(p, s, ["e2e8", "e1e8"]).correct, true);
  assert.equal(chessTry(p, s, ["e2e7"]).correct, false);
  // a line that doesn't end in mate: only the stored move counts (1. Rxa8+ wins the queen; Kf1 is legal but wrong)
  const win = { fen: "q3k3/8/8/8/8/8/8/R5K1 w - - 0 1", goal: "tactic" }, line = { line: ["a1a8"] };
  assert.equal(chessTry(win, line, ["a1a8"]).correct, true);
  assert.equal(chessTry(win, line, ["g1f1"]).correct, false);
});

test("chess validation (tools/check-chess-puzzles.mjs)", async () => {
  const { Chess } = await import(chessJs);
  const { makeChess } = await import(new URL("chess-puzzle.mjs", dir).href);
  const C = makeChess(Chess);
  const v = C.validate({ fen: BACK_RANK, goal: "mate2", line: ["Re8+", "Rxe8", "Rxe8#"] });
  assert.equal(v.ok, true);
  assert.deepEqual(v.line, ["e2e8", "a8e8", "e1e8"]);
  assert.deepEqual(v.keys, ["e2e8"]);
  assert.equal(C.validate({ fen: BACK_RANK.replace(" w ", " b "), goal: "mate2" }).ok, false);
  assert.equal(C.validate({ fen: "not a fen", goal: "mate2" }).ok, false);
  assert.equal(C.validate({ fen: BACK_RANK, goal: "tactic", line: ["Re8+", "Rxe8"] }).ok, false);   // must end with the student's move
  assert.equal(C.validate({ fen: LADDER, goal: "mate2" }).warnings.length, 1);   // two keys
});

// ------------------------------------------------------------------ make the number
test("make_number: exact fractions, all operator spellings", () => {
  const v = t => { const r = MN.evaluate(t); return r.ok ? MN.show(r.value) : r.error; };
  assert.equal(v("8 / 3 * 3"), "8");                 // exact, not 7.999…
  assert.equal(v("8 ÷ 3 × 3"), "8");
  assert.equal(v("8 : 3 · 3"), "8");                 // Georgian ":" for division
  assert.equal(v("1/3 + 1/6"), "1/2");
  assert.equal(v("(8 − 3) × (11 − 7)"), "20");
  assert.equal(v("2 + 3 * 4"), "14");                // × before +
  assert.equal(v("(2 + 3) * 4"), "20");
  assert.equal(v("10 - 4 - 3"), "3");                // left to right
  assert.equal(v("12 / 3 / 2"), "2");
  assert.equal(v("5 / (3 - 3)"), "div0");
  assert.equal(v(""), "empty");
  for (const bad of ["2 +", "(2 + 3", "2 3", "-2 + 3", "2 ** 3", "2 + x", "()", "alert(1)", "2+3)"]) assert.equal(v(bad), "parse", bad);
});

test("make_number: each of the four numbers exactly once", () => {
  const nums = [3, 7, 8, 11];
  assert.deepEqual(MN.check("(11 - 7) * (8 - 3) + 4", nums, 24), { ok: false, error: "numbers" });   // extra 4
  assert.deepEqual(MN.check("(11 - 7) * 8 - 3", nums, 29).ok, true);
  assert.equal(MN.check("(11 - 7) * 8 - 3", nums, 29).correct, true);
  assert.equal(MN.check("3 * 8 + 11 - 7", nums, 24).correct, false);   // 28
  assert.deepEqual(MN.check("3 * 8", nums, 24), { ok: false, error: "numbers" });                    // not all four
  assert.deepEqual(MN.check("33 * 8 - 7 - 11", nums, 246), { ok: false, error: "numbers" });          // 3 and 3 glued
  assert.equal(MN.check("3 * 8 * (11 - 7) / 4", [3, 8, 11, 7], 24).ok, false);
});

test("make_number: the solver finds working expressions", () => {
  const nums = [3, 7, 8, 11];
  const all = MN.solveAll(nums);
  assert.ok(all.size > 20);
  for (const [value, expr] of all) {
    const r = MN.check(expr, nums, value);
    assert.ok(r.ok && r.correct, `${expr} should make ${value}`);
  }
  assert.ok(MN.solve([8, 3, 8, 3], 24));               // 8 : (3 − 8 : 3) = 24, needs fractions
  assert.equal(MN.check(MN.solve([8, 3, 8, 3], 24), [8, 3, 8, 3], 24).correct, true);
  assert.equal(MN.solve([1, 1, 1, 1], 24), null);
});

test("make_number rule: 15 points, typos use no try", () => {
  const payload = { numbers: [3, 7, 8, 11], target: 29 };
  const c = a => RULES.make_number.check({ payload, secret: null, answer: { expr: a }, tryNo: 1 });
  assert.deepEqual(c("(11 - 7) * 8 - 3"), { kind: "checked", correct: true, points: 15 });
  assert.deepEqual(c("3 * 7 + 8 + 11"), { kind: "checked", correct: false, points: 0 });   // 40
  assert.deepEqual(c("3 + 7 +"), { kind: "invalid", reason: "parse" });
  assert.deepEqual(c("3 + 7"), { kind: "invalid", reason: "numbers" });
  assert.equal(RULES.make_number.maxTries, 10);
});

// ------------------------------------------------------------------ sprint
test("sprint: 10 whole-number questions, same for the same student and day", () => {
  const a = SP.questions("user-a", "2026-12-20");
  assert.equal(a.length, 10);
  assert.deepEqual(a, SP.questions("user-a", "2026-12-20"));
  assert.notDeepEqual(a, SP.questions("user-b", "2026-12-20"));
  assert.notDeepEqual(a, SP.questions("user-a", "2026-12-21"));
  // the day's secret salt changes everything, so the public code alone can't predict a day's questions
  assert.deepEqual(SP.questions("user-a", "2026-12-20", "s1"), SP.questions("user-a", "2026-12-20", "s1"));
  assert.notDeepEqual(SP.questions("user-a", "2026-12-20", "s1"), SP.questions("user-a", "2026-12-20", "s2"));
  for (let i = 0; i < 300; i++) {
    for (const q of SP.questions("u" + i, "2026-12-20")) {
      assert.ok(Number.isInteger(q.a) && q.a > 0 && q.a < 2000, JSON.stringify(q));
      assert.ok(typeof q.q === "string" && q.q.length < 30, JSON.stringify(q));
    }
  }
});

test("sprint: points and speed points", () => {
  const qs = SP.questions("x", "2026-12-20");
  const all = qs.map(q => String(q.a));
  const s = (answers, sec) => SP.score(qs, answers, sec * 1000);
  assert.equal(s(all, 45).points, 20);                 // 10 right + 10 speed
  assert.equal(s(all, 60).points, 20);
  assert.equal(s(all, 90).points, 15);                 // speed 5
  assert.equal(s(all, 120).points, 10);                // speed 0
  assert.equal(s(all, 300).points, 10);
  const seven = all.map((a, i) => (i < 3 ? "0" : a));
  assert.equal(s(seven, 30).points, 7);                // fewer than 8 right: no speed points
  const eight = all.map((a, i) => (i < 2 ? "" : a));
  assert.equal(s(eight, 30).points, 18);
  assert.equal(SP.readAnswer(" 336 "), 336);
  assert.equal(SP.readAnswer("-4"), -4);
  assert.equal(SP.readAnswer("12a"), null);
});

test("sprint rule: one try, scored with details", () => {
  const qs = SP.questions("x", "2026-12-20");
  const r = RULES.sprint.check({ payload: {}, secret: { questions: qs, ms: 75000 }, answer: { answers: qs.map(q => q.a) }, tryNo: 1 });
  assert.equal(r.kind, "checked");
  assert.equal(r.points, 18);                          // 10 + round(10 · 45/60) = 10 + 8
  assert.equal(r.detail.correct, 10);
  assert.equal(RULES.sprint.check({ payload: {}, secret: { questions: qs, ms: 1 }, answer: { answers: [1] }, tryNo: 1 }).kind, "invalid");
});
