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
 * games.html also gets the "how I appear" strip and the leaderboard (podium + list) under the notes.
 *
 * Demo (localhost only): ?gamesdemo=1 shows made-up data without the database.
 */
(function () {
  "use strict";

  const TZ = "Asia/Tbilisi";
  const OPEN_HOUR = 0;   // = daily_games_opens_at in 13-daily-games-midnight.sql (midnight Tbilisi)

  // look of each note; tries must match supabase/functions/play/games.ts
  const GAMES = {
    estimate:    { ic: "≈",  note: 1, tries: 1,  blurb: "შეაფასე: რამდენია?" },
    chess:       { ic: "♞",  note: 2, tries: 20, blurb: "შამათი 2 სვლაში" },
    sprint:      { ic: "⚡", note: 3, tries: 1,  blurb: "10 მაგალითი, რაც შეიძლება სწრაფად" },
    make_number: { ic: "24", note: 4, tries: 10, blurb: "ოთხი რიცხვი, ერთი მიზანი" },
    olympiad:    { ic: "★",  note: 5, tries: 3,  blurb: "დღის რთული ამოცანა · 3 ცდა" },
  };
  // games open to students; any other game shows "მალე", goes last and doesn't count toward the day's total
  const PAGES = { estimate: "estimate.html", make_number: "make-number.html", sprint: "sprint.html", chess: "chess.html" };

  const local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const params = new URLSearchParams(location.search);
  const demo = local && params.has("gamesdemo");

  // ---------------------------------------------------------------- home switch
  // The home section turns on by itself at launch (17 Dec 2026, 08:00 Tbilisi). Before that only
  // ?games=1 shows it for one browser (localStorage "daily-games"); ?games=0 hides it again.
  const LAUNCH = Date.parse("2026-12-17T08:00:00+04:00");
  try {
    if (params.get("games") === "1") localStorage.setItem("daily-games", "on");
    if (params.get("games") === "0") localStorage.removeItem("daily-games");
  } catch (e) { /* storage blocked */ }
  function homeOn() {
    if (demo || Date.now() >= LAUNCH) return true;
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
    const me = onHub() ? await QuizAuth.profileExtra() : null;   // class + leaderboard switch (null if unknown)
    return { games: g.data, puzzles: pz.data, plays, streak: st.data || null, me };
  }

  // the "how you appear on the leaderboard" strip is on the hub only, not on the home page
  const onHub = () => !document.body.classList.contains("home");
  // ?gamesdemo=admin: the demo me is an admin (shows the leaderboard switch)
  const DEMO_ME = { username: "nika_math", grade: 9, avatar: "owl", class: "9ბ",
    is_admin: params.get("gamesdemo") === "admin", hide_from_leaderboard: false };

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
    return { games, puzzles, plays, streak: { current: 6, longest: 9, last_day: today }, me: onHub() ? DEMO_ME : null };
  }

  // ---------------------------------------------------------------- render
  function subtitle(id, payload) {
    const p = payload || {};
    if (id === "make_number" && Array.isArray(p.numbers) && p.target != null) return `${p.numbers.join(" · ")} → ${p.target}`;
    if (id === "chess" && (p.to_move === "w" || p.to_move === "b")) {
      const who = p.to_move === "w" ? "თეთრი იწყებს" : "შავი იწყებს";
      const goal = { mate2: "შამათი 2 სვლაში", win: "ეტიუდი: მოგება", draw: "ეტიუდი: ფრე" }[p.goal] || "ტაქტიკა";
      return `${p.title || goal} · ${who}`;
    }
    return GAMES[id].blurb;
  }

  function noteHtml(game, puzzle, play, beforeOpen) {
    const look = GAMES[game.id];
    const page = PAGES[game.id];
    let cls = `dg-note dg-n${look.note}`;
    let state;

    if (!page) {
      cls += " is-soon";
      state = `<span class="dg-soon">მალე</span>`;
    } else if (!puzzle) {
      cls += " is-off";
      state = `<span class="dg-max">${beforeOpen ? `იხსნება ${String(OPEN_HOUR).padStart(2, "0")}:00-ზე` : "დღეს არ არის"}</span>`;
    } else if (play && play.finished_at) {
      cls += " is-done";
      state = `<span class="dg-stamp${play.points ? "" : " is-zero"}">${play.points ? "✓ " : ""}${play.points} / ${game.max_points}</span>`;
    } else if (play) {
      const left = Math.max(0, look.tries - play.tries);
      state = `<span class="dg-go">გააგრძელე →</span><span class="dg-max">${left} ცდა დარჩა</span>`;
    } else {
      state = `<span class="dg-go">ითამაშე →</span><span class="dg-max">${game.max_points} ქულა</span>`;
    }

    const inner = `<span class="dg-ic" aria-hidden="true">${look.ic}</span><b>${esc(game.name)}</b>` +
      `<small>${esc(subtitle(game.id, page && puzzle && puzzle.payload))}</small><span class="dg-state">${state}</span>`;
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
    games.sort((a, b) => !PAGES[a.id] - !PAGES[b.id]);   // stable: playable games first, in their own order
    // only games with a puzzle today count toward the day's total (chess has puzzles only on some days)
    const withPuzzle = games.filter(g => PAGES[g.id] && byGame[g.id]);
    const max = (withPuzzle.length ? withPuzzle : games.filter(g => PAGES[g.id])).reduce((n, g) => n + g.max_points, 0);
    const open = new Set(data.puzzles.filter(p => PAGES[p.game_id]).map(p => p.id));
    const total = data.plays.reduce((n, p) => n + (p.finished_at && open.has(p.puzzle_id) ? p.points : 0), 0);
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
      ${meHtml(data.me)}
      <div class="dg-notes">${games.map(g => {
        const pz = byGame[g.id];
        return noteHtml(g, pz, pz && byPuzzle[pz.id], beforeOpen);
      }).join("")}</div>`;
    box.hidden = false;
    wireMe(box, data.me);
    // all of today's playable games finished: nav.js stops showing the red dot on the top-bar games button
    if (!demo) {
      const todays = data.puzzles.filter(p => PAGES[p.game_id]);
      const all = todays.length && todays.every(p => byPuzzle[p.id] && byPuzzle[p.id].finished_at);
      try { if (all) localStorage.setItem("games-done", today); else localStorage.removeItem("games-done"); } catch (e) { /* */ }
      const dot = document.querySelector(".nav-games.has-dot");
      if (all && dot) dot.classList.remove("has-dot");
    }
  }

  // ---------------------------------------------------------------- how I appear on the leaderboard
  function meHtml(me) {
    if (!me) return "";
    const p = demo ? DEMO_ME : QuizAuth.profile;
    if (!p) return "";
    const who = `<b>${esc(QuizAuth.avatarEmoji(p.avatar))}&nbsp;${esc(p.username)}</b> · ${me.is_admin ? "<span class=\"lb-admin\">ადმინი</span>" : `მე-${esc(p.grade)} კლასი`}` +
      (me.class ? ` · <b>${esc(me.class)}</b>` : "");
    // admins only: a show/hide switch (supabase/15-admin-leaderboard-switch.sql); students are always shown
    const shown = !(me.is_admin && me.hide_from_leaderboard);
    return `
      <div class="dg-me${shown ? "" : " is-hidden"}">
        <span class="dg-me-who">${shown ? "ლიდერბორდზე ჩანხარ ასე:" : "ლიდერბორდზე არ ჩანხარ. სახელი:"} ${who}</span>
        <button type="button" class="dg-me-edit">✎ შეცვლა</button>${me.is_admin ? `
        <label class="auth-switch dg-me-switch" title="ეს მხოლოდ ადმინებს უჩანთ"><input type="checkbox"${shown ? " checked" : ""}><span class="auth-switch-ui" aria-hidden="true"></span>
          <span>ვჩანვარ ლიდერბორდზე</span></label>` : ""}
      </div>`;
  }

  function wireMe(box, me) {
    const strip = box.querySelector(".dg-me");
    if (!strip) return;
    strip.querySelector(".dg-me-edit").addEventListener("click", () =>
      QuizAuth.openProfile(demo ? { demo: { ...DEMO_ME, ...me } } : undefined));
    const sw = strip.querySelector(".dg-me-switch input");
    if (!sw) return;
    sw.addEventListener("change", async () => {
      if (demo) { me.hide_from_leaderboard = !sw.checked; strip.outerHTML = meHtml(me); wireMe(box, me); return; }
      sw.disabled = true;
      const msg = await QuizAuth.setLeaderboardHidden(!sw.checked);   // notify() redraws the hub and the board
      if (msg) { sw.checked = !sw.checked; sw.disabled = false; alert(msg); }
    });
  }

  // one clock for the page: "იხურება HH:MM:SS-ში" (or "იხსნება" before OPEN_HOUR); reloads at OPEN_HOUR and midnight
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

  // ---------------------------------------------------------------- leaderboard (hub only)
  // daily_games_leaderboard (09-daily-games.sql; avatar added by 10-games-leaderboard-avatar.sql):
  // the top three on a podium of sticky notes, then a list; period and grade chips; my row pinned at
  // the end when I'm not among the rows shown. Hidden players are left out by the view itself.
  const LB_PERIODS = [["week", "ამ კვირის"], ["month", "ამ თვის"], ["all", "ყველა დროის"]];
  const LB_SHORT = 10;                    // places shown (podium included) before "ყველას ნახვა"
  const MEDALS = ["🥇", "🥈", "🥉"];
  const lb = { period: "week", grade: 0, expanded: false, cache: new Map(), box: null };
  const avatarOf = k => (window.QuizAuth ? QuizAuth.avatarEmoji(k) : "🙂");

  async function lbFetch(period) {
    if (demo) return demoBoard(period);
    const col = `${period}_points`;
    const q = cols => QuizAuth.client.from("daily_games_leaderboard").select(cols)
      .gt(col, 0).order(col, { ascending: false }).limit(1000);
    let r = await q(`nickname, grade, avatar, is_admin, ${col}, is_me`);
    if (r.error) r = await q(`nickname, grade, avatar, ${col}, is_me`);   // file 12 not run yet: no admin label
    if (r.error) r = await q(`nickname, grade, ${col}, is_me`);           // file 10 not run yet: no avatars
    if (r.error) throw r.error;
    return r.data.map(x => ({ name: x.nickname, grade: x.grade, avatar: x.avatar, admin: !!x.is_admin, points: x[col], me: x.is_me }));
  }
  function lbLoad(period) {
    if (!lb.cache.has(period)) {
      const p = lbFetch(period);
      p.catch(() => lb.cache.delete(period));
      lb.cache.set(period, p);
    }
    return lb.cache.get(period);
  }

  // same points = same place (1, 2, 2, 4)
  function ranked(rows) {
    let rank = 0, prev = null;
    return rows.map((x, i) => {
      if (x.points !== prev) { rank = i + 1; prev = x.points; }
      return { ...x, rank };
    });
  }

  const youTag = x => (x.me ? " <span class=\"lb-you\">(შენ)</span>" : "");
  // admins (profiles.is_admin, set by hand) show "ადმინი" where others show their grade
  const roleText = x => (x.admin ? "<span class=\"lb-admin\">ადმინი</span>" : `მე-${esc(x.grade)} კლასი`);
  function podiumHtml(x, i) {
    return `<div class="lb-pod lb-pod-${i + 1}${x.me ? " is-me" : ""}">
      <span class="lb-pod-av" aria-hidden="true">${esc(avatarOf(x.avatar))}</span>
      <b class="lb-pod-name">${esc(x.name)}${youTag(x)}</b><small>${roleText(x)}</small>
      <div class="lb-step"><span class="lb-medal" aria-label="${x.rank} ადგილი">${MEDALS[x.rank - 1] || x.rank}</span><b>${x.points} ქ.</b></div>
    </div>`;
  }
  function rowHtml(x) {
    return `<li class="lb-row${x.me ? " is-me" : ""}"><span class="lb-rank">${x.rank}</span>
      <span class="lb-av" aria-hidden="true">${esc(avatarOf(x.avatar))}</span>
      <span class="lb-name"><b>${esc(x.name)}${youTag(x)}</b> <small>· ${roleText(x)}</small></span>
      <b class="lb-pts">${x.points} ქ.</b></li>`;
  }

  function lbBody(all) {
    const rows = ranked(lb.grade ? all.filter(x => x.grade === lb.grade) : all);
    if (!rows.length) {
      const when = { week: "ამ კვირაში", month: "ამ თვეში", all: "" }[lb.period];
      return `<p class="lb-empty">${when ? when + " " : ""}${lb.grade ? `მე-${lb.grade} კლასიდან ` : ""}ჯერ არავის დაუგროვებია ქულა. იყავი პირველი!</p>`;
    }
    const top = rows.slice(0, 3);
    const shown = lb.expanded ? rows.slice(3) : rows.slice(3, LB_SHORT);
    const me = rows.find(x => x.me);
    const meOut = me && !top.includes(me) && !shown.includes(me);
    let html = `<div class="lb-podium lb-n${top.length}">${top.map(podiumHtml).join("")}</div>`;
    if (shown.length || meOut) {
      html += `<ol class="lb-list">${shown.map(rowHtml).join("")}` +
        (meOut ? `<li class="lb-gap" aria-hidden="true">…</li>${rowHtml(me)}` : "") + `</ol>`;
    }
    if (rows.length > LB_SHORT) {
      html += `<button type="button" class="lb-more">${lb.expanded ? "ნაკლების ჩვენება" : `ყველას ნახვა (${rows.length})`}</button>`;
    }
    return html;
  }

  async function lbRender() {
    const box = lb.box;
    const chip = (attr, v, label, on) =>
      `<button type="button" class="lb-chip${on ? " on" : ""}" data-${attr}="${v}" aria-pressed="${on}">${label}</button>`;
    box.innerHTML = `
      <h2 class="lb-title">ლიდერბორდი</h2>
      <div class="lb-chips" role="group" aria-label="პერიოდი">${LB_PERIODS.map(([v, l]) => chip("period", v, l, v === lb.period)).join("")}</div>
      <div class="lb-chips lb-grades" role="group" aria-label="კლასი">${chip("grade", 0, "ყველა კლასი", !lb.grade)}${
        [7, 8, 9, 10, 11, 12].map(g => chip("grade", g, g, g === lb.grade)).join("")}</div>
      <div class="lb-body"><p class="lb-empty">იტვირთება...</p></div>
      <p class="lb-foot">კვირა ორშაბათს იწყება · ქულები ყველა თამაშიდან ჯამდება · ვინც დაიმალა, აქ არ ჩანს</p>`;
    box.hidden = false;
    const period = lb.period;
    try {
      const rows = await lbLoad(period);
      if (period !== lb.period || !box.querySelector(".lb-body")) return;
      box.querySelector(".lb-body").innerHTML = lbBody(rows);
    } catch (err) {
      console.warn("games leaderboard:", err);
      if (period === lb.period) box.querySelector(".lb-body").innerHTML = '<p class="lb-empty">ლიდერბორდი ვერ ჩაიტვირთა.</p>';
    }
  }

  function startBoard(after) {
    const box = document.createElement("section");
    box.className = "lb";
    box.setAttribute("aria-label", "ლიდერბორდი");
    box.hidden = true;
    after.after(box);
    lb.box = box;
    box.addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.period) { lb.period = b.dataset.period; lb.expanded = false; }
      else if (b.dataset.grade != null) { lb.grade = Number(b.dataset.grade); lb.expanded = false; }
      else if (b.classList.contains("lb-more")) lb.expanded = !lb.expanded;
      else return;
      lbRender();
    });
    const refresh = () => {
      lb.cache.clear();
      if (!demo && !QuizAuth.isLoggedIn()) { box.hidden = true; return; }
      lbRender();
    };
    if (demo) { refresh(); return; }
    QuizAuth.ready.then(refresh);
    QuizAuth.onChange(refresh);   // login, name change, hiding myself
  }

  function demoBoard(period) {
    const people = [["mariam_07", "unicorn", 10], ["gio-math", "lion", 9], ["nika_math", "owl", 9, true], ["ana.k", "cat", 8],
      ["luka_11", "penguin", 11], ["tamo", "panda", 7], ["dato_x", "frog", 10], ["elene", "koala", 8], ["sandro", "dog", 9],
      ["keti_m", "fox", 11], ["saba", "turtle", 7], ["nino.b", "octopus", 9], ["levan", "lion", 10], ["mari", "cat", 8]];
    const base = [312, 298, 251, 240, 233, 201, 188, 170, 152, 141, 130, 118, 96, 75];
    const mult = { week: 0.2, month: 1, all: 3.1 }[period];
    const rows = people.map(([name, avatar, grade, me], i) => ({ name, avatar, grade, me: !!me, admin: name === "gio-math",
      points: Math.round(base[i] * mult) + (period === "all" && me ? -600 : 0) }));
    return Promise.resolve(rows.sort((a, b) => b.points - a.points));
  }

  // ---------------------------------------------------------------- start
  function start() {
    const box = document.getElementById("dailyGames");
    if (!box) return;
    if (document.body.classList.contains("home") && !homeOn()) return;   // home: hidden until launch
    if (demo) { show(box); if (onHub()) startBoard(box); return; }
    if (!window.QuizAuth) return;
    if (onHub()) startBoard(box);
    QuizAuth.ready.then(() => show(box));
    QuizAuth.onChange(() => show(box));
    window.addEventListener("pageshow", e => { if (e.persisted) show(box); });   // back from a game page
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
