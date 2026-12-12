/*
 * games.js — the daily games hub (docs/daily-games-plan.md): five sticky notes, one per game, with
 * played / not played and points, the games streak, today's total and a countdown to midnight (Tbilisi).
 *
 * Used by games.html (login required, gate.js) and by the home page, where it stays hidden until launch:
 * ?games=1 turns the home section on for this browser (localStorage "daily-games"), ?games=0 off.
 *
 * Reads only what the student may read (supabase/09-daily-games.sql): games, today's open puzzles,
 * own plays and own streak. Tries go through the "play" Edge Function (the game pages, steps 2–4).
 *
 * Demo (localhost only): ?gamesdemo=1 shows made-up data without the database.
 */
(function () {
  "use strict";

  const TZ = "Asia/Tbilisi";
  const OPEN_HOUR = 8;

  // look of each note; tries must match supabase/functions/play/games.ts
  const GAMES = {
    estimate:    { ic: "≈",  note: 1, tries: 1,  blurb: "შეაფასე: რამდენია?" },
    chess:       { ic: "♞",  note: 2, tries: 2,  blurb: "მატი 2 სვლაში" },
    sprint:      { ic: "⚡", note: 3, tries: 1,  blurb: "10 მაგალითი, რაც შეიძლება სწრაფად" },
    make_number: { ic: "24", note: 4, tries: 10, blurb: "ოთხი რიცხვი, ერთი მიზანი" },
    olympiad:    { ic: "★",  note: 5, tries: 3,  blurb: "დღის რთული ამოცანა · 3 ცდა" },
  };
  // game pages (steps 2–4 add the rest); without one the note says "მალე"
  const PAGES = { estimate: "estimate.html", make_number: "make-number.html", sprint: "sprint.html", chess: "chess.html" };

  const local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const params = new URLSearchParams(location.search);
  const demo = local && params.has("gamesdemo");

  // ---------------------------------------------------------------- home switch (until launch)
  try {
    if (params.get("games") === "1") localStorage.setItem("daily-games", "on");
    if (params.get("games") === "0") localStorage.removeItem("daily-games");
  } catch (e) { /* storage blocked */ }
  function homeOn() {
    if (demo) return true;
    try { return localStorage.getItem("daily-games") === "on"; } catch (e) { return false; }
  }

  // ---------------------------------------------------------------- Tbilisi time
  const fmt = new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
  });
  function tbilisiNow() {
    const p = Object.fromEntries(fmt.formatToParts(new Date()).map(x => [x.type, x.value]));
    return { iso: `${p.year}-${p.month}-${p.day}`, sec: (+p.hour) * 3600 + (+p.minute) * 60 + (+p.second) };
  }
  function dayBefore(iso) {
    const d = new Date(iso + "T12:00:00Z");
    d.setUTCDate(d.getUTCDate() - 1);
    return d.toISOString().slice(0, 10);
  }
  const pad = n => String(n).padStart(2, "0");
  const hms = s => `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s % 3600 / 60))}:${pad(s % 60)}`;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------------------------------------------------------------- data
  async function load(today) {
    if (demo) return demoData(today);
    const client = QuizAuth.client;
    const uid = QuizAuth.user.id;
    const [g, pz, st] = await Promise.all([
      client.from("games").select("id, name, max_points, sort").eq("is_daily", true).order("sort"),
      client.from("puzzles").select("id, game_id, payload").eq("day", today),   // RLS: only open ones
      client.from("streaks").select("current, longest, last_day").eq("user_id", uid).maybeSingle(),
    ]);
    if (g.error || pz.error) throw g.error || pz.error;
    const ids = pz.data.map(p => p.id);
    let plays = [];
    if (ids.length) {
      const r = await client.from("plays").select("puzzle_id, tries, finished_at, points").in("puzzle_id", ids);
      if (r.error) throw r.error;
      plays = r.data;
    }
    return { games: g.data, puzzles: pz.data, plays, streak: st.data || null };
  }

  function demoData(today) {
    const games = [
      { id: "estimate", name: "დღის შეფასება", max_points: 20 },
      { id: "chess", name: "ჭადრაკის ამოცანა", max_points: 20 },
      { id: "sprint", name: "სწრაფი ანგარიში", max_points: 20 },
      { id: "make_number", name: "შეადგინე რიცხვი", max_points: 15 },
      { id: "olympiad", name: "ოლიმპიადის ამოცანა", max_points: 30 },
    ];
    const puzzles = [
      { id: 1, game_id: "estimate", payload: {} },
      { id: 2, game_id: "chess", payload: { to_move: "w", goal: "mate2" } },
      { id: 3, game_id: "sprint", payload: {} },
      { id: 4, game_id: "make_number", payload: { numbers: [3, 7, 8, 11], target: 24 } },
      { id: 5, game_id: "olympiad", payload: {} },
    ];
    const plays = [
      { puzzle_id: 1, tries: 1, finished_at: "x", points: 16 },
      { puzzle_id: 2, tries: 1, finished_at: "x", points: 20 },
      { puzzle_id: 4, tries: 3, finished_at: null, points: 0 },
    ];
    return { games, puzzles, plays, streak: { current: 6, longest: 9, last_day: today } };
  }

  // ---------------------------------------------------------------- render
  function subtitle(id, payload) {
    const p = payload || {};
    if (id === "make_number" && Array.isArray(p.numbers) && p.target != null) return `${p.numbers.join(" · ")} → ${p.target}`;
    if (id === "chess" && (p.to_move === "w" || p.to_move === "b")) {
      const who = p.to_move === "w" ? "თეთრი იწყებს" : "შავი იწყებს";
      const goal = { mate2: "მატი 2 სვლაში", win: "ეტიუდი: მოგება", draw: "ეტიუდი: ფრე" }[p.goal] || "ტაქტიკა";
      return `${p.title || goal} · ${who}`;
    }
    return GAMES[id].blurb;
  }

  function noteHtml(game, puzzle, play, beforeOpen) {
    const look = GAMES[game.id];
    const page = PAGES[game.id];
    let cls = `dg-note dg-n${look.note}`;
    let state;

    if (!puzzle) {
      cls += " is-off";
      state = `<span class="dg-max">${beforeOpen ? "იხსნება 08:00-ზე" : "დღეს არ არის"}</span>`;
    } else if (play && play.finished_at) {
      cls += " is-done";
      state = `<span class="dg-stamp${play.points ? "" : " is-zero"}">${play.points ? "✓ " : ""}${play.points} / ${game.max_points}</span>`;
    } else if (!page) {
      state = `<span class="dg-soon">მალე</span><span class="dg-max">${game.max_points} ქულა</span>`;
    } else if (play) {
      const left = Math.max(0, look.tries - play.tries);
      state = `<span class="dg-go">გააგრძელე →</span><span class="dg-max">${left} ცდა დარჩა</span>`;
    } else {
      state = `<span class="dg-go">ითამაშე →</span><span class="dg-max">${game.max_points} ქულა</span>`;
    }

    const inner = `<span class="dg-ic" aria-hidden="true">${look.ic}</span><b>${esc(game.name)}</b>` +
      `<small>${esc(subtitle(game.id, puzzle && puzzle.payload))}</small><span class="dg-state">${state}</span>`;
    return puzzle && page
      ? `<a class="${cls}" href="${page}?p=${puzzle.id}">${inner}</a>`
      : `<div class="${cls}">${inner}</div>`;
  }

  function render(box, data, today) {
    const now = tbilisiNow();
    const beforeOpen = now.sec < OPEN_HOUR * 3600;
    const byGame = Object.fromEntries(data.puzzles.map(p => [p.game_id, p]));
    const byPuzzle = Object.fromEntries(data.plays.map(p => [p.puzzle_id, p]));
    const games = data.games.filter(g => GAMES[g.id]);
    const max = games.reduce((n, g) => n + g.max_points, 0);
    const total = data.plays.reduce((n, p) => n + (p.finished_at ? p.points : 0), 0);
    // the streak is still alive if the last game day was today or yesterday
    const s = data.streak;
    const streak = s && (s.last_day === today || s.last_day === dayBefore(today)) ? s.current : 0;

    box.innerHTML = `
      <div class="dg-head">
        <h2 class="dg-title">დღის თამაშები<span class="dg-new">ახალი</span></h2>
        <div class="dg-meta">
          <span class="dg-streak" title="ზედიზედ თამაშის დღეები"><span aria-hidden="true">🔥</span> <b>${streak}</b> დღე ზედიზედ</span>
          <span class="dg-total">დღეს: <b>${total}</b> / ${max} ქულა</span>
          <span class="dg-clock"></span>
        </div>
      </div>
      <div class="dg-notes">${games.map(g => {
        const pz = byGame[g.id];
        return noteHtml(g, pz, pz && byPuzzle[pz.id], beforeOpen);
      }).join("")}</div>`;
    box.hidden = false;
  }

  // one clock for the page: "იხურება HH:MM:SS-ში" (or "იხსნება" before 08:00); reloads at 08:00 and midnight
  let clockTimer = null;
  function startClock(box, refresh) {
    clearInterval(clockTimer);
    const startDay = tbilisiNow().iso;
    const startOpen = tbilisiNow().sec >= OPEN_HOUR * 3600;
    const tick = () => {
      const el = box.querySelector(".dg-clock");
      const now = tbilisiNow();
      const open = now.sec >= OPEN_HOUR * 3600;
      if (now.iso !== startDay || open !== startOpen) { clearInterval(clockTimer); refresh(); return; }
      if (!el) return;
      el.innerHTML = open
        ? `იხურება <b>${hms(86400 - now.sec)}</b>-ში`
        : `იხსნება <b>${hms(OPEN_HOUR * 3600 - now.sec)}</b>-ში`;
    };
    tick();
    clockTimer = setInterval(tick, 1000);
  }

  let renderId = 0;
  async function show(box) {
    const id = ++renderId;
    if (!demo && (!window.QuizAuth || !QuizAuth.isLoggedIn())) { box.hidden = true; clearInterval(clockTimer); return; }
    const today = tbilisiNow().iso;
    try {
      const data = await load(today);
      if (id !== renderId) return;
      render(box, data, today);
      startClock(box, () => show(box));
    } catch (err) {
      console.error(err);
      if (id !== renderId) return;
      box.hidden = false;
      box.innerHTML = '<p class="dg-msg">დღის თამაშები ვერ ჩაიტვირთა. სცადე გვერდის განახლება.</p>';
    }
  }

  // ---------------------------------------------------------------- start
  function start() {
    const box = document.getElementById("dailyGames");
    if (!box) return;
    if (document.body.classList.contains("home") && !homeOn()) return;   // home: hidden until launch
    if (demo) { show(box); return; }
    if (!window.QuizAuth) return;
    QuizAuth.ready.then(() => show(box));
    QuizAuth.onChange(() => show(box));
    window.addEventListener("pageshow", e => { if (e.persisted) show(box); });   // back from a game page
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
