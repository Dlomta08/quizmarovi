/*
 * sprint.js — "სწრაფი ანგარიში" (sprint.html?p=<puzzle id>): 10 mental-maths questions, as fast as possible.
 * The "play" Edge Function makes the student's questions (sent without answers), starts the clock on the server
 * when "დაწყება" is pressed and scores the answers: 1 point each, plus up to 10 speed points if 8+ are right
 * (10 within 60 s, 0 at 120 s). The timer shown here is only a display; the server's time counts.
 * Typed answers are kept in sessionStorage, so a reload continues where the student was.
 */
(function () {
  "use strict";

  const G = window.QuizGame;
  const COUNT = 10;
  const box = document.getElementById("game");
  let puzzle, play, closed;
  let questions = [], answers = [], idx = 0, t0 = 0, clock = null;

  const store = () => G.draftKey("sprint", puzzle.id);
  function saveAnswers() { try { sessionStorage.setItem(store(), JSON.stringify(answers)); } catch (e) { /* full */ } }
  function savedAnswers() {
    try {
      const a = JSON.parse(sessionStorage.getItem(store()));
      return Array.isArray(a) && a.every(v => typeof v === "string") ? a.slice(0, COUNT) : [];
    } catch { return []; }
  }

  // ---------------------------------------------------------------- demo (localhost, ?gamesdemo=1)
  let demoSprint = null;
  async function demoCall(body) {
    if (!demoSprint) {
      const res = await fetch("/supabase/functions/play/sprint.mjs");
      const url = URL.createObjectURL(new Blob([await res.text()], { type: "text/javascript" }));
      const SP = await import(url);
      demoSprint = { SP, qs: SP.questions("demo", G.today(), "salt"), start: Date.now() };
    }
    const { SP, qs } = demoSprint;
    if (body.action === "start") return { play: {}, questions: qs.map(q => q.q), elapsed_ms: Date.now() - demoSprint.start, review: null };
    const s = SP.score(qs, body.answer.answers, Date.now() - demoSprint.start);
    return { result: s.correct === COUNT ? "correct" : "scored", points: s.points,
             detail: { correct: s.correct, seconds: s.seconds, speed: s.speed, right: s.right, answers: qs.map(q => q.a) } };
  }
  const call = body => (G.demo ? demoCall(body) : G.call(body));

  // ---------------------------------------------------------------- start
  G.whenLoggedIn(async () => {
    try {
      ({ puzzle, play, closed } = G.demo
        ? { puzzle: { id: 1, game_id: "sprint", day: G.today(), payload: {} }, play: null, closed: false }
        : await G.load("sprint"));
    } catch (e) {
      console.error(e);
      return message("თამაში ვერ ჩაიტვირთა. სცადე გვერდის განახლება.");
    }
    if (!puzzle) return message("ეს თამაში ჯერ არ გახსნილა ან არ არსებობს.");
    if (play && play.finished_at) return reloadReview();          // already played: show the result
    if (closed) return message(G.message("closed"));
    if (play) return begin();                                // started earlier (reload): carry on, clock still running
    intro();
  });

  function message(text) {
    box.innerHTML = `<div class="gp-card"><p class="gp-msg">${G.esc(text)}</p>
      <a class="gp-btn" href="games.html" data-direct>დღის თამაშები</a></div>`;
  }

  function card(inner) {
    box.innerHTML = `<div class="gp-card gp-sp">
      <div class="gp-head"><h1 class="gp-title">სწრაფი ანგარიში</h1><span class="gp-points">20 ქულამდე</span></div>${inner}</div>`;
  }

  function intro() {
    card(`
      <p class="gp-rules">10 მაგალითი, ზეპირად. თითოეული სწორი პასუხი 1 ქულაა. თუ 8 ან მეტი სწორია, სისწრაფისთვისაც
        მიიღებ 10 ქულამდე: 60 წამში თუ დაასრულებ, 10 ქულა; 120 წამზე მეტი თუ დაგჭირდება, 0.</p>
      <p class="gp-rules">დაწყების შემდეგ დრო ჩერდება მხოლოდ ბოლო პასუხზე, გვერდის დახურვაც კი არ აჩერებს. მხოლოდ ერთი ცდა გაქვს.</p>
      <div class="gp-actions"><button type="button" class="gp-btn" id="spStart">დაწყება</button></div>`);
    box.querySelector("#spStart").addEventListener("click", begin);
  }

  // ---------------------------------------------------------------- playing
  async function begin() {
    const btn = box.querySelector("#spStart");
    if (btn) btn.disabled = true;
    const res = await call({ action: "start", puzzle_id: puzzle.id });
    if (res.error || !Array.isArray(res.questions)) return message(G.message(res.error || "network"));
    if (res.review) return review(res);
    questions = res.questions;
    t0 = performance.now() - (res.elapsed_ms || 0);
    answers = savedAnswers();
    idx = Math.min(answers.filter(a => a !== undefined && a !== null).length, COUNT - 1);
    card(`
      <div class="sp-bar"><span class="sp-count" id="spCount"></span><span class="sp-clock" id="spClock">0:00</span></div>
      <div class="sp-dots">${questions.map((_, i) => `<i data-i="${i}"></i>`).join("")}</div>
      <div class="sp-q" id="spQ" aria-live="polite"></div>
      <div class="sp-entry">
        <input id="spA" class="sp-input" type="text" inputmode="numeric" autocomplete="off" aria-label="პასუხი">
        <button type="button" class="gp-btn" id="spNext">შემდეგი</button>
      </div>
      <p class="gp-rules sp-tip">Enter = შემდეგი</p>`);
    const input = box.querySelector("#spA");
    input.addEventListener("keydown", e => { if (e.key === "Enter") next(); });
    box.querySelector("#spNext").addEventListener("click", next);
    clearInterval(clock);
    clock = setInterval(tick, 250);
    tick();
    show();
  }

  function tick() {
    const el = box.querySelector("#spClock");
    if (!el) return;
    const s = Math.floor((performance.now() - t0) / 1000);
    el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
    el.classList.toggle("is-slow", s > 60);
  }

  function show() {
    box.querySelector("#spCount").textContent = `${idx + 1} / ${COUNT}`;
    box.querySelector("#spQ").textContent = `${questions[idx]} =`;
    box.querySelectorAll(".sp-dots i").forEach((d, i) => {
      d.classList.toggle("is-done", i < idx);
      d.classList.toggle("is-now", i === idx);
    });
    const input = box.querySelector("#spA");
    input.value = answers[idx] ?? "";
    input.focus();
    box.querySelector("#spNext").textContent = idx === COUNT - 1 ? "დასრულება" : "შემდეგი";
  }

  function next() {
    const input = box.querySelector("#spA");
    if (sending) return;
    answers[idx] = input.value.trim();
    saveAnswers();
    if (idx < COUNT - 1) { idx++; show(); return; }
    finish();
  }

  let sending = false;
  async function finish() {
    if (sending) return;
    sending = true;
    box.querySelector("#spNext").disabled = true;
    box.querySelector("#spA").disabled = true;
    const res = await call({ action: "try", puzzle_id: puzzle.id, answer: { answers: answers.slice(0, COUNT).map(a => a ?? "") } });
    sending = false;
    if (res.error) {
      if (res.error === "finished") {
        clearInterval(clock);
        return reloadReview();
      }
      box.querySelector("#spNext").disabled = false;
      box.querySelector("#spA").disabled = false;
      box.querySelector("#spA").focus();
      return box.querySelector(".sp-tip").textContent = G.message(res.error);
    }
    clearInterval(clock);
    try { sessionStorage.removeItem(store()); } catch (e) { /* ignore */ }
    result(res.points, res.detail, answers);
  }

  // ---------------------------------------------------------------- results
  async function reloadReview() {
    const res = await call({ action: "start", puzzle_id: puzzle.id });   // returns the review once finished
    if (res && res.review) review(res); else message(G.message("finished"));
  }

  function review(res) {
    try { sessionStorage.removeItem(store()); } catch { /* storage blocked */ }
    questions = res.questions;
    const r = res.review;
    const pts = res.play?.points ?? play?.points ?? null;
    result(pts, { right: r.right, answers: r.answers, correct: r.right.filter(Boolean).length }, r.given || []);
  }

  function result(points, d, given) {
    const rows = questions.map((q, i) => `
      <tr class="${d.right[i] ? "is-right" : "is-wrong"}">
        <td>${G.esc(q)}</td><td>${G.esc(given[i] ?? "")}</td>
        <td>${d.right[i] ? "✓" : `✗ <b>${d.answers[i]}</b>`}</td>
      </tr>`).join("");
    const time = d.seconds != null ? ` · ${d.seconds} წამი` : "";
    const speed = d.speed ? ` (სისწრაფისთვის +${d.speed})` : "";
    card(`
      <div class="gp-result">
        ${points != null ? `<span class="dg-stamp gp-stamp${points ? "" : " is-zero"}">${points ? "✓ " : ""}${points} / 20</span>` : ""}
        <p>${d.correct} სწორი პასუხი ${COUNT}-დან${time}${speed}.</p>
      </div>
      <table class="sp-review"><thead><tr><th>მაგალითი</th><th>შენი პასუხი</th><th></th></tr></thead><tbody>${rows}</tbody></table>
      <a class="gp-btn gp-next" href="games.html" data-direct>სხვა თამაშები →</a>`);
  }
})();
