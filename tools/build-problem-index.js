#!/usr/bin/env node
/*
 * Builds data/problems.json — every math problem with its tags, for the problem browser (problems.html).
 * The quiz files stay the source of truth; this file is generated from them.
 *
 *   node tools/build-problem-index.js
 *
 * (tools/build-quiz-index.js runs this automatically.)
 *
 * Each entry (short keys keep the file small):
 *   { g: grade, y: "2025-26", q: quiz number, n: problem number (1-based),
 *     a: area, t: [topics], d: difficulty, ty: [types], m: [methods], r: reviewed (0/1),
 *     x: question HTML, o: [options] (multiple choice only), i: image path, in: intro/task HTML }
 *
 * It also writes data/physics-problems.json — the physics multiple-choice problems with their topics, which the
 * physics theory pages use for their problem counts and the "ივარჯიშე" practice quiz (QuizPractice.start loads
 * texts, answers and solutions from the quiz files):
 *   { g, y, q, n, a: area, t: [topics] }
 */
"use strict";
const fs = require("fs");
const path = require("path");
const { ROOT, listMathQuizzes, listPhysicsQuizzes } = require("./tags-lib");

/** The question that holds the shared statement (`task`) of problem k's group, or null. */
function groupHead(problems, k) {
  for (let j = k; j >= 0 && j > k - 15; j--) {
    const t = problems[j] && problems[j].task;
    if (typeof t === "string" && t.trim()) return k - j < (problems[j].taskCount || 1) ? problems[j] : null;
  }
  return null;
}

function build() {
  const out = [];
  for (const q of listMathQuizzes()) {
    q.problems.forEach((p, k) => {
      if (!p.area) return; // untagged problems are not listed
      const e = {
        g: q.grade, y: q.year, q: q.quiz, n: k + 1,
        a: p.area, t: p.topics || [], d: p.difficulty, ty: p.type || [], m: p.method || [],
        r: p.tagsReviewed ? 1 : 0,
        x: p.question || "",
      };
      if (p.options && p.options.length) e.o = p.options;
      // a statement shared by several questions sits on the first one, `taskCount` = how many
      // it covers; each of them gets it here (and the group's picture). Same rule as practice.js.
      const head = groupHead(q.problems, k);
      const image = p.image || (head && head.image);
      if (image) e.i = image;
      const task = head && (head.randomTask || head.task);
      const intro = [p.intro, task].filter(s => typeof s === "string" && s.trim()).join("<br>");
      if (intro) e.in = intro;
      out.push(e);
    });
  }
  // newest school year first, then grade, quiz and problem number
  out.sort((a, b) => b.y.localeCompare(a.y) || a.g - b.g || a.q - b.q || a.n - b.n);
  const file = path.join(ROOT, "data", "problems.json");
  fs.writeFileSync(file, JSON.stringify(out) + "\n", "utf8");
  return { count: out.length, bytes: fs.statSync(file).size };
}

/** data/physics-problems.json: tagged physics problems that can be answered (multiple choice). */
function buildPhysics() {
  const out = [];
  for (const q of listPhysicsQuizzes()) {
    q.problems.forEach((p, k) => {
      if (!p.area || !p.options || !p.options.length) return;
      out.push({ g: q.grade, y: q.year, q: q.quiz, n: k + 1, a: p.area, t: p.topics || [] });
    });
  }
  out.sort((a, b) => b.y.localeCompare(a.y) || a.g - b.g || a.q - b.q || a.n - b.n);
  const file = path.join(ROOT, "data", "physics-problems.json");
  fs.writeFileSync(file, "[\n" + out.map(e => JSON.stringify(e)).join(",\n") + "\n]\n", "utf8");
  return { count: out.length, bytes: fs.statSync(file).size };
}

if (require.main === module) {
  const { count, bytes } = build();
  console.log(`data/problems.json: ${count} problems, ${(bytes / 1024).toFixed(0)} KB`);
  const ph = buildPhysics();
  console.log(`data/physics-problems.json: ${ph.count} problems, ${(ph.bytes / 1024).toFixed(0)} KB`);
}
module.exports = { build, buildPhysics };
