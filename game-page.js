/*
 * game-page.js — what every daily game page shares (make-number.html, sprint.html; later chess, estimate, olympiad):
 * the puzzle of ?p=<id> (RLS: only once it has opened), the student's own play, calls to the "play" Edge Function
 * and the Georgian messages for its error codes. window.QuizGame; load after auth.js (defer).
 * Demo (localhost only): ?gamesdemo=1 skips the login; each page then fakes its puzzle and the Edge Function.
 */
(function () {
  "use strict";

  const demo = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && new URLSearchParams(location.search).has("gamesdemo");
  // YYYY-MM-DD in Tbilisi, built from parts (a locale's own short date differs between browser versions)
  const fmt = new Intl.DateTimeFormat("en", { timeZone: "Asia/Tbilisi", year: "numeric", month: "2-digit", day: "2-digit" });
  const today = () => {
    const p = Object.fromEntries(fmt.formatToParts(new Date()).map(x => [x.type, x.value]));
    return `${p.year}-${p.month}-${p.day}`;
  };

  const MESSAGES = {
    not_open: "ეს თამაში ჯერ არ გახსნილა.",
    closed: "ეს თამაში უკვე დაიხურა.",
    finished: "ეს თამაში უკვე ითამაშე.",
    not_started: "ჯერ თამაში დაიწყე.",
    not_ready: "ეს თამაში ჯერ მზად არ არის.",
    missing: "ასეთი თამაში არ არსებობს.",
    not_logged_in: "შედი ანგარიშზე.",
    conflict: "ცდა ორჯერ გაიგზავნა. განაახლე გვერდი.",
    network: "კავშირი ვერ დამყარდა. სცადე თავიდან.",
  };
  const message = code => MESSAGES[code] || "რაღაც შეცდომა მოხდა. სცადე თავიდან.";

  // the play Edge Function; errors come back as { error, reason? } too (not thrown)
  async function call(body) {
    try {
      const { data, error } = await QuizAuth.client.functions.invoke("play", { body });
      if (!error) return data;
      try { return await error.context.json(); } catch (e) { return { error: "network" }; }
    } catch (e) {
      return { error: "network" };
    }
  }

  // the puzzle of ?p=<id> (if it is this game's and has opened) and the student's play of it
  async function load(gameId) {
    const id = Number(new URLSearchParams(location.search).get("p"));
    if (!Number.isSafeInteger(id) || id <= 0) return { puzzle: null, play: null };
    const client = QuizAuth.client;
    const [pz, pl] = await Promise.all([
      client.from("puzzles").select("id, game_id, day, payload").eq("id", id).maybeSingle(),
      client.from("plays").select("tries, finished_at, points, is_correct, last_answer").eq("puzzle_id", id).maybeSingle(),
    ]);
    if (pz.error || pl.error) throw pz.error || pl.error;
    const puzzle = pz.data && pz.data.game_id === gameId ? pz.data : null;
    const closed = !!puzzle && puzzle.day < today();
    if (puzzle && !closed && !demo) closeAtMidnight(puzzle.day);
    return { puzzle, play: puzzle ? pl.data : null, closed };
  }

  // the games change at midnight (Tbilisi): a page left open on today's puzzle reloads then, showing it closed
  // (with its answer) instead of letting the student try a game the server now refuses
  let midnightTimer = null;
  function closeAtMidnight(day) {
    clearInterval(midnightTimer);
    midnightTimer = setInterval(() => { if (today() > day) { clearInterval(midnightTimer); location.reload(); } }, 15000);
  }

  // A shared tab can switch accounts, but a student's draft belongs to their puzzle only.
  let player = null;
  const draftKey = (game, id) => `${game}:${demo ? "demo" : player}:${id}`;

  // wait for the login; then fn() (again after logging in on the gate card)
  function whenLoggedIn(fn) {
    function start() {
      if (demo) { fn(); return; }
      if (!window.QuizAuth) return;
      const go = () => {
        const uid = QuizAuth.user?.id;
        if (player && player !== uid) { location.reload(); return; }
        if (!player && uid) { player = uid; fn(); }
      };
      QuizAuth.ready.then(go);
      QuizAuth.onChange(go);
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
  }

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  window.QuizGame = { call, load, message, whenLoggedIn, draftKey, esc, today, demo };
})();
