/*
 * practice.js — builds a practice quiz from a list of problems and opens it in random-quiz.html.
 * Shared by problems.js ("ქვიზის შედგენა") and mistakes.js ("თავიდან ცდა").
 *
 *   QuizPractice.start(list, { back, totalAvailable, title, topic, subject })
 *   list = rows from data/problems.json ({ g, y, q, n, ... }), or data/physics-problems.json with subject: "physics"
 *   (physics opens random-quiz.html?subject=physics; quiz.js saves those answers under "physics-…" ids)
 *
 * data/problems.json has no answers or solutions, so the original quiz files are loaded to
 * get them. Each problem keeps `origin` (its original grade/year/quiz/number), so answers in
 * the practice quiz are saved under the original problem id.
 */
(function () {
  "use strict";

  // Loads one quiz file in its own scope (physics files declare const quizData).
  async function loadQuizScript(path) {
    try {
      const res = await fetch(path);
      if (!res.ok) return null;
      const source = (await res.text())
        .replace(/^﻿/, "")
        .replace(/^\s*(?:const|let|var)\s+quizData\s*=/m, "quizData =");
      const data = new Function("let quizData;\n" + source + "\n;return quizData;")();
      return Array.isArray(data) ? data : null;
    } catch (err) {
      console.warn(`Failed to load ${path}:`, err);
      return null;
    }
  }

  /**
   * Problem k (0-based) of a quiz file as it must look on its own, out of its quiz.
   * A statement shared by several questions (`task`) is written once, on the first question of
   * its group, and `taskCount` says how many questions it covers. Every question of the group
   * gets the statement, and the group's picture when it has none of its own. `randomTask` is the
   * statement without "answer questions 4–9"; `random: 1` drops the intro and the statement.
   * (tools/build-problem-index.js has the same rule for data/problems.json.)
   */
  function standalone(data, k) {
    const p = data[k];
    let head = null;
    for (let j = k; j >= 0 && j > k - 15; j--) {
      const t = data[j] && data[j].task;
      if (typeof t === "string" && t.trim()) { if (k - j < (data[j].taskCount || 1)) head = data[j]; break; }
    }
    const out = { ...p, intro: p.random == 1 ? "" : p.intro, task: "" };
    if (head) out.task = head.randomTask || (head.random == 1 ? "" : head.task);
    if (!p.image && head && head.image) out.image = head.image;
    return out;
  }

  /** Builds the quiz and goes to random-quiz.html. Throws if no problem could be loaded. */
  async function start(list, opts) {
    opts = opts || {};
    const physics = opts.subject === "physics";
    const pathOf = p => `${physics ? "physics-quizzes" : "quizzes"}/class-${p.g}/${p.y}/quiz-${p.q}.js`;
    const files = new Map(list.map(p => [pathOf(p), null]));
    await Promise.all([...files.keys()].map(async path => files.set(path, await loadQuizScript(path))));
    const quiz = list.map(p => {
      const data = files.get(pathOf(p)) || [];
      const src = data[p.n - 1];
      if (!src || !src.options || !src.options.length) return null;
      return {
        ...standalone(data, p.n - 1),
        origin: { class: String(p.g), year: p.y, quiz: String(p.q), n: p.n },
      };
    }).filter(Boolean);
    if (!quiz.length) throw new Error("no problems loaded");

    openQuiz(quiz, {
      subject: physics ? "physics" : "math",
      classes: [...new Set(quiz.map(q => Number(q.origin.class)))].sort((a, b) => a - b),
      totalAvailable: opts.totalAvailable || quiz.length,
      back: opts.back || "index.html",
      title: opts.title,                 // optional heading, e.g. "შეცდომების გამეორება"
      topic: opts.topic,                 // topic map practice: answers count only for this topic
    });
  }

  // Both generators reuse the same URL. A failed write (e.g. quota) must leave the
  // previous questions, subject and running simulation together.
  function openQuiz(quiz, config) {
    const oldConfig = sessionStorage.getItem("randomQuizConfig");
    sessionStorage.setItem("randomQuizConfig", JSON.stringify(config));
    try {
      sessionStorage.setItem("randomQuizData", JSON.stringify(quiz));
    } catch (err) {
      if (oldConfig === null) sessionStorage.removeItem("randomQuizConfig");
      else sessionStorage.setItem("randomQuizConfig", oldConfig);
      throw err;
    }
    Object.keys(sessionStorage).filter(k => k.startsWith("sim-state:/random-quiz")).forEach(k => sessionStorage.removeItem(k));
    location.href = config.subject === "physics" ? "random-quiz.html?subject=physics" : "random-quiz.html";
  }

  window.QuizPractice = { start, openQuiz, loadQuizScript, standalone };
})();
