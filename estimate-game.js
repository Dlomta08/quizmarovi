/*
 * estimate-game.js — "დღის შეფასება" (estimate.html?p=<puzzle id>): a guesstimate question, one try.
 * The answer is picked on a slider with one fixed scale for every question (0,1 … 1 ტრილიონი, by number of
 * zeros), so the scale never hints at the answer; −10% / +10% and "✎ ზუსტად" (type it) fine-tune it.
 * The "play" Edge Function scores it (games.ts estimatePoints: 5% → 20 … factor 2 → 4) and only then sends the
 * clues (how one could have estimated it); the exact value and the explanation come after midnight.
 * Demo (localhost, ?gamesdemo=1, add &closed=1 for the closed day): the scoring runs in the page.
 */
(function () {
"use strict";

const G = window.QuizGame;
const MAX = 20;
const LOG_MIN = -1, LOG_MAX = 12, STEPS = 1300;      // slider: 10^-1 … 10^12, 100 steps per power of ten
const box = document.getElementById("game");
const BANDS = [["±5%", 20], ["±10%", 16], ["±25%", 12], ["±50%", 8], ["×2", 4]];   // = estimatePoints in games.ts

let puzzle, play, closed, finished = false, points = 0, given = null, clues = [];
let value = null;                                    // the student's current pick

// ------------------------------------------------------------------ demo (localhost, ?gamesdemo=1)
const demo = G.demo && {
  closed: new URLSearchParams(location.search).has("closed"),
  puzzle: { id: 1, game_id: "estimate", day: G.today(),
    payload: { question: "რამდენჯერ ცემს ადამიანის გული ერთ დღე-ღამეში?", unit: "დარტყმა" } },
  secret: { value: 100800, clues: ["მოსვენებულ მდგომარეობაში გული წუთში დაახლოებით 70-ჯერ ცემს.", "ერთ საათში 60 წუთია, დღე-ღამეში 24 საათი."] },
  call(body) {
    if (body.action === "solution") return { answer: this.secret, explanation: "70 × 60 × 24 = 100 800. ძილში გული ნელა ცემს, ვარჯიშისას სწრაფად, ამიტომ ნამდვილი რიცხვი ადამიანზეა დამოკიდებული: დაახლოებით 80 000-დან 140 000-მდე." };
    if (body.action === "start") return { play: null, clues: this.secret.clues };
    const v = body.answer.value, t = this.secret.value, rel = Math.abs(v - t) / t;
    const pts = rel <= .05 ? 20 : rel <= .1 ? 16 : rel <= .25 ? 12 : rel <= .5 ? 8 : Math.max(v / t, t / v) <= 2 ? 4 : 0;
    return { result: pts === 20 ? "correct" : "scored", points: pts, detail: { clues: this.secret.clues } };
  },
};
const call = body => (demo ? Promise.resolve(demo.call(body)) : G.call(body));

// ------------------------------------------------------------------ numbers in Georgian style
const nbsp = " ";
function round(v, sig) {
  if (!(v > 0)) return v;
  const p = Math.pow(10, Math.floor(Math.log10(v)) - sig + 1);
  return Math.round(v / p) * p;
}
function fmt(v) {                                     // 120 000 · 3,5 · 0,25
  if (v >= 1000) return Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, nbsp);
  return String(Number(v.toPrecision(6))).replace(".", ",");
}
const BIG = [[1e12, "ტრილიონი"], [1e9, "მილიარდი"], [1e6, "მილიონი"], [1e3, "ათასი"]];
function words(v) {                                   // 1,2 მილიონი
  for (const [n, w] of BIG) if (v >= n) return `${String(Number((v / n).toPrecision(3))).replace(".", ",")} ${w}`;
  return "";
}
const toSlider = v => Math.round((Math.log10(v) - LOG_MIN) / (LOG_MAX - LOG_MIN) * STEPS);
const fromSlider = s => round(Math.pow(10, LOG_MIN + (LOG_MAX - LOG_MIN) * s / STEPS), 2);
function parse(text) {                                // "120 000", "3,5", "1.2e6"
  const s = String(text).replace(/[\s ]/g, "").replace(",", ".");
  if (!/^\d*\.?\d+(e\d+)?$/i.test(s)) return null;
  const v = Number(s);
  return v > 0 && v <= 1e15 ? v : null;
}

// ------------------------------------------------------------------ start
G.whenLoggedIn(async () => {
  try {
    ({ puzzle, play, closed } = demo ? { puzzle: demo.puzzle, play: null, closed: demo.closed } : await G.load("estimate"));
  } catch (e) {
    console.error(e);
    return showMessage("თამაში ვერ ჩაიტვირთა. სცადე გვერდის განახლება.");
  }
  if (!puzzle) return showMessage("ეს თამაში ჯერ არ გახსნილა ან არ არსებობს.");
  finished = !!(play && play.finished_at);
  points = play ? play.points : 0;
  given = play && play.last_answer && typeof play.last_answer.value === "number" ? play.last_answer.value : null;
  if (finished && !closed) {                          // answered earlier: the clues come with "start"
    const r = await call({ action: "start", puzzle_id: puzzle.id });
    clues = (r && r.clues) || [];
  }
  render();
});

function showMessage(text) {
  box.innerHTML = `<div class="gp-card"><p class="gp-msg">${G.esc(text)}</p>
    <a class="gp-btn" href="games.html" data-direct>დღის თამაშები</a></div>`;
}

// ------------------------------------------------------------------ the page
function render() {
  const p = puzzle.payload;
  const unit = p.unit ? G.esc(p.unit) : "";
  const open = !finished && !closed;
  const ticks = [[1, "1"], [1e3, "1000"], [1e6, "1 მლნ"], [1e9, "1 მლრდ"], [1e12, "1 ტრლნ"]]
    .map(([v, t]) => `<span style="left:${(Math.log10(v) - LOG_MIN) / (LOG_MAX - LOG_MIN) * 100}%">${t}</span>`).join("");
  box.innerHTML = `
    <div class="gp-card gp-es">
      <div class="gp-head">
        <h1 class="gp-title">დღის შეფასება</h1>
        <span class="gp-points">${MAX} ქულა</span>
      </div>
      ${open ? `<p class="gp-rules">ერთი ცდა. ზუსტად ცოდნა არ არის საჭირო: იფიქრე, შეაფასე და რაც უფრო ახლოს იქნები, მით მეტ ქულას მიიღებ.</p>` : ""}
      <p class="es-q">${G.esc(p.question || "")}</p>
      ${open ? `
      <div class="es-big" id="esBig" aria-live="polite">?<small>გადაწიე სლაიდერი</small></div>
      <div class="es-slider">
        <input class="es-range" id="esRange" type="range" min="0" max="${STEPS}" step="1" value="${toSlider(1000)}" aria-label="შენი შეფასება">
        <div class="es-ticks">${ticks}</div>
      </div>
      <div class="es-fine">
        <button type="button" data-f="0.9">−10%</button>
        <button type="button" data-f="edit">✎ ზუსტად</button>
        <button type="button" data-f="1.1">+10%</button>
      </div>
      <div class="es-exact" id="esExact" hidden>
        <input class="es-input" id="esInput" type="text" inputmode="decimal" autocomplete="off" aria-label="ჩაწერე რიცხვი">
        <span class="es-unit">${unit}</span>
      </div>
      <div class="es-scale" aria-label="ქულები">${BANDS.map(([b, n]) => `<span>${b} → ${n}</span>`).join("")}</div>
      <div class="gp-actions">
        <button type="button" class="gp-btn" id="esSend" disabled>გაგზავნა</button>
        <span class="gp-tries">1 ცდა</span>
      </div>` : ""}
      <div class="gp-result" id="esResult" aria-live="polite"></div>
    </div>`;
  if (!open) return showEnd();

  const range = box.querySelector("#esRange");
  const input = box.querySelector("#esInput");
  range.addEventListener("input", () => { set(fromSlider(+range.value), "slider"); });
  box.querySelector(".es-fine").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.f === "edit") {
      const ex = box.querySelector("#esExact");
      ex.hidden = !ex.hidden;
      if (!ex.hidden) { input.value = value ? fmt(value) : ""; input.focus(); }
      return;
    }
    set(round((value || 1000) * Number(b.dataset.f), 3), "button");
  });
  input.addEventListener("input", () => { const v = parse(input.value); if (v) set(v, "input"); });
  input.addEventListener("keydown", e => { if (e.key === "Enter" && value) submit(); });
  box.querySelector("#esSend").addEventListener("click", submit);
}

function set(v, from) {
  value = Math.min(Math.max(v, 0.1), 1e15);
  const unit = puzzle.payload.unit || "";
  const w = words(value);
  box.querySelector("#esBig").innerHTML = `${fmt(value)}<small>${G.esc([unit, w].filter(Boolean).join(" · "))}</small>`;
  if (from !== "slider") box.querySelector("#esRange").value = Math.min(STEPS, Math.max(0, toSlider(value)));
  if (from !== "input") { const i = box.querySelector("#esInput"); if (i) i.value = fmt(value); }
  box.querySelector("#esSend").disabled = false;
}

let busy = false;
async function submit() {
  if (busy || !value || finished || closed) return;
  busy = true;
  const btn = box.querySelector("#esSend");
  btn.disabled = true;
  const res = await call({ action: "try", puzzle_id: puzzle.id, answer: { value } });
  busy = false;
  if (res.error) {
    btn.disabled = false;
    box.querySelector("#esResult").innerHTML = `<p class="gp-msg">${G.esc(res.error === "bad_answer" ? "ეს რიცხვი არ მიიღება." : G.message(res.error))}</p>`;
    if (res.error === "finished" || res.error === "closed") { finished = res.error === "finished"; closed = res.error === "closed"; render(); }
    return;
  }
  finished = true;
  given = value;
  points = res.points || 0;
  clues = (res.detail && res.detail.clues) || [];
  render();
}

async function showEnd() {
  const out = box.querySelector("#esResult");
  const unit = puzzle.payload.unit ? " " + G.esc(puzzle.payload.unit) : "";
  let html = "";
  if (finished) {
    html += `<span class="dg-stamp gp-stamp${points ? "" : " is-zero"}">${points ? "✓ " : ""}${points} / ${MAX}</span>`;
    if (given != null) html += `<p class="es-mine">შენი შეფასება: <b>${fmt(given)}</b>${unit}</p>`;
  } else {
    html += `<p class="gp-msg">${G.esc(G.message("closed"))}</p>`;
  }
  if (!closed) {
    if (clues.length) html += `<p class="es-clues-h">როგორ შეიძლებოდა შეფასება:</p><ul class="es-clues">${clues.map(c => `<li>${G.esc(c)}</li>`).join("")}</ul>`;
    html += `<p class="gp-rules">ზუსტ პასუხს და ახსნას შუაღამის შემდეგ ნახავ.</p>`;
  }
  out.innerHTML = html + `<a class="gp-btn gp-next" href="games.html" data-direct>სხვა თამაშები →</a>`;
  if (!closed) return;

  const sol = await call({ action: "solution", puzzle_id: puzzle.id });
  const ans = sol && sol.answer && typeof sol.answer.value === "number" ? sol.answer.value : null;
  if (ans == null && !(sol && sol.explanation)) return;
  const solClues = sol.answer && Array.isArray(sol.answer.clues) ? sol.answer.clues : [];
  let s = "";
  if (ans != null) {
    s += `<p class="es-answer">პასუხი: <b>${fmt(ans)}</b>${unit}`;
    if (finished && given != null) {
      const pct = Math.round(Math.abs(given - ans) / ans * 100);
      s += pct ? ` <span>· შენ ${pct}%-ით ${given > ans ? "მეტი" : "ნაკლები"} თქვი</span>` : ` <span>· ზუსტად გამოიცანი!</span>`;
    }
    s += `</p>`;
  }
  if (solClues.length) s += `<ul class="es-clues">${solClues.map(c => `<li>${G.esc(c)}</li>`).join("")}</ul>`;
  if (sol.explanation) s += `<div class="gp-solution"><p>${G.esc(sol.explanation)}</p></div>`;
  out.insertAdjacentHTML("afterbegin", s);
}
})();
