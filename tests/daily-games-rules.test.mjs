// Rules of the daily games (supabase/functions/play/games.ts), without a database.
// Run: node --test tests/daily-games-rules.test.mjs   (Node 23.2+: the TypeScript types are stripped here,
// since the repo's package.json is CommonJS and games.ts is an ES module for Deno)
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { stripTypeScriptTypes } from "node:module";

const src = fs.readFileSync(new URL("../supabase/functions/play/games.ts", import.meta.url), "utf8");
const { RULES, estimatePoints } = await import("data:text/javascript," + encodeURIComponent(stripTypeScriptTypes(src)));

test("estimate: points by closeness", () => {
  const v = 1000;
  assert.equal(estimatePoints(1000, v), 20);
  assert.equal(estimatePoints(1050, v), 20);   // 5%
  assert.equal(estimatePoints(950, v), 20);
  assert.equal(estimatePoints(1100, v), 16);   // 10%
  assert.equal(estimatePoints(1250, v), 12);   // 25%
  assert.equal(estimatePoints(1500, v), 8);    // 50%
  assert.equal(estimatePoints(500, v), 8);     // 50% below
  assert.equal(estimatePoints(2000, v), 4);    // factor of 2 above
  assert.equal(estimatePoints(2001, v), 0);
  assert.equal(estimatePoints(499, v), 0);     // more than a factor of 2 below
  assert.equal(estimatePoints(-1000, v), 0);
  assert.equal(estimatePoints(0, 0), 20);
});

test("estimate: one try, always finishes", () => {
  const r = RULES.estimate.check({ payload: {}, secret: { value: 8848 }, answer: { value: 8000 }, tryNo: 1 });   // 9.6% off
  assert.deepEqual(r, { kind: "checked", correct: false, points: 16, finish: true });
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

test("games of later steps answer not_ready (no try used)", () => {
  for (const g of ["chess", "sprint", "make_number"]) {
    assert.equal(RULES[g].check({ payload: {}, secret: null, answer: {}, tryNo: 1 }).kind, "not_ready", g);
  }
  assert.equal(RULES.make_number.maxTries, 10);
  assert.equal(RULES.chess.maxTries, 2);
});
