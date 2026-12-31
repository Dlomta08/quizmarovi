/*
 * Per-problem results saved in this browser (tagged math and physics problems).
 * Written by quiz.js when a problem is answered, read by problems.js for the "ჩემი შედეგი" filter.
 *
 *   localStorage "problem-progress" = { "<grade>-<year>-<quiz>-<problem n>": { s: 1 | 0, t: <ms timestamp> } }
 *   Physics ids start with "physics-" ("physics-9-2024-25-3-7"): the same numbers are math problems too.
 *   s is the result of the last attempt (1 = correct).
 */
(function () {
  "use strict";

  const KEY = "problem-progress";

  function readMap(key) {
    try {
      const data = JSON.parse(localStorage.getItem(key));
      return data && typeof data === "object" && !Array.isArray(data) ? data : {};
    } catch { return {}; }
  }
  const all = () => readMap(KEY);

  /**
   * Id of one problem, e.g. "10-2025-26-1-7" (math) or "physics-10-2025-26-1-7".
   * Same numbering as data/problems.json / data/physics-problems.json (n is 1-based); the database uses it too.
   */
  function id(grade, year, quiz, n, subject) {
    return `${subject === "physics" ? "physics-" : ""}${grade}-${year}-${quiz}-${n}`;
  }

  function record(pid, correct) {
    if (!pid) return;
    const a = all();   // re-read so another open tab's results aren't overwritten
    a[pid] = { s: correct ? 1 : 0, t: Date.now() };
    try { localStorage.setItem(KEY, JSON.stringify(a)); } catch {}
    // The daily problem can also be answered in its original quiz or in practice.
    if (!pid.startsWith("physics-")) recordDailyFirst(pid, correct);
  }

  /** "right", "wrong" or "new" (never answered). Pass `data` from all() when checking many problems. */
  function status(pid, data) {
    const r = (data || all())[pid];
    return r ? (r.s ? "right" : "wrong") : "new";
  }

  /*
   * Daily problem, guests: the FIRST answer of the day is kept separately, so answering again
   * (reopening it with "ნახვა" or reloading the quiz) can't turn a wrong answer into a solved one.
   *   localStorage "daily-first" = { "<pid>": { s: 1 | 0, d: "<Tbilisi date YYYY-MM-DD>" } }  (today only)
   * Logged-in students don't need this: the database keeps the one try (03-daily-one-try.sql).
   */
  const DAILY_KEY = "daily-first";
  const dateFormat = new Intl.DateTimeFormat("en", {
    timeZone: "Asia/Tbilisi", year: "numeric", month: "2-digit", day: "2-digit",
  });
  function tbilisiDay(ms = Date.now()) {
    const parts = Object.fromEntries(dateFormat.formatToParts(ms).map(p => [p.type, p.value]));
    return `${parts.year}-${parts.month}-${parts.day}`;
  }
  const dailyFirst = () => readMap(DAILY_KEY);

  function recordDailyFirst(pid, correct) {
    if (!pid) return;
    const day = tbilisiDay();
    const old = dailyFirst();
    if (old[pid] && old[pid].d === day) return;   // already answered today: keep the first answer
    const kept = {};
    Object.keys(old).forEach(k => { if (old[k] && old[k].d === day) kept[k] = old[k]; });
    kept[pid] = { s: correct ? 1 : 0, d: day };
    try { localStorage.setItem(DAILY_KEY, JSON.stringify(kept)); } catch {}
  }

  window.QuizProgress = { id, record, status, all, dailyFirst, tbilisiDay };
})();
