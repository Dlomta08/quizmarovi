/*
 * make-number.js — "შეადგინე რიცხვი" (make-number.html?p=<puzzle id>): four numbers, a target, + − × : and brackets.
 * The page uses the same parser as the server (supabase/functions/play/make-number.mjs) to show the value as the
 * student types and to catch typos before they cost a try; the "play" Edge Function decides. 15 points, 10 tries.
 */
(function () {
"use strict";

// The parser is an ES module file shared with the Edge Function. It is fetched and loaded from a blob, so it
// works even where a local server sends .mjs with the wrong type (Python's server on Windows does).
let MN;
async function loadParser() {
  const res = await fetch("/supabase/functions/play/make-number.mjs?v=1");
  if (!res.ok) throw new Error("make-number.mjs: " + res.status);
  const url = URL.createObjectURL(new Blob([await res.text()], { type: "text/javascript" }));
  try { return await import(url); } finally { URL.revokeObjectURL(url); }
}

const G = window.QuizGame;
const MAX_TRIES = 10;      // = RULES.make_number.maxTries in games.ts
const POINTS = 15;
const box = document.getElementById("game");

const HINTS = {
  empty: "",
  parse: "გამოსახულება ჯერ არ არის დასრულებული.",
  div0: "ნულზე გაყოფა არ შეიძლება.",
  numbers: "გამოიყენე ოთხივე რიცხვი, თითოეული ერთხელ.",
};

let puzzle, play, closed;
let tries = 0, finished = false, points = 0;

// ------------------------------------------------------------------ demo (localhost, ?gamesdemo=1)
const demo = G.demo && {
  puzzle: { id: 1, game_id: "make_number", day: G.today(), payload: { numbers: [3, 7, 8, 11], target: 29 } },
  tries: 0,
  call(body) {
    if (body.action === "solution") return { answer: {}, explanation: "ერთი გზა: (11 − 7) × 8 − 3 = 29" };
    const r = MN.check(body.answer.expr, this.puzzle.payload.numbers, this.puzzle.payload.target);
    if (!r.ok) return { error: "bad_answer", reason: r.error };
    this.tries++;
    if (r.correct) return { result: "correct", points: POINTS };
    return this.tries >= MAX_TRIES ? { result: "out_of_tries", points: 0 } : { result: "not_yet", tries_left: MAX_TRIES - this.tries };
  },
};
const call = body => (demo ? Promise.resolve(demo.call(body)) : G.call(body));

// ------------------------------------------------------------------ start
G.whenLoggedIn(async () => {
  try {
    MN = await loadParser();
    ({ puzzle, play, closed } = demo ? { puzzle: demo.puzzle, play: null, closed: false } : await G.load("make_number"));
  } catch (e) {
    console.error(e);
    return showMessage("თამაში ვერ ჩაიტვირთა. სცადე გვერდის განახლება.");
  }
  if (!puzzle) return showMessage("ეს თამაში ჯერ არ გახსნილა ან არ არსებობს.");
  tries = play ? play.tries : 0;
  finished = !!(play && play.finished_at);
  points = play ? play.points : 0;
  render();
});

function showMessage(text) {
  box.innerHTML = `<div class="gp-card"><p class="gp-msg">${G.esc(text)}</p>
    <a class="gp-btn" href="games.html" data-direct>დღის თამაშები</a></div>`;
}

// ------------------------------------------------------------------ the page
function render() {
  const { numbers, target } = puzzle.payload;
  box.innerHTML = `
    <div class="gp-card gp-mn">
      <div class="gp-head">
        <h1 class="gp-title">შეადგინე რიცხვი</h1>
        <span class="gp-points">${POINTS} ქულა</span>
      </div>
      <p class="gp-rules">გამოიყენე ოთხივე რიცხვი, თითოეული ზუსტად ერთხელ, და მიიღე მიზანი. შეგიძლია: + − × : და ფრჩხილები.</p>
      <div class="mn-target"><small>მიზანი</small><b>${target}</b></div>
      <div class="mn-tiles">${numbers.map((n, i) => `<button type="button" class="mn-tile" data-i="${i}">${n}</button>`).join("")}</div>
      <div class="mn-entry">
        <input id="mnExpr" class="mn-input" type="text" autocomplete="off" spellcheck="false" inputmode="none"
               aria-label="შენი გამოსახულება" placeholder="მაგ.: (${numbers[0]} + ${numbers[1]}) × ${numbers[2]} − ${numbers[3]}">
        <span class="mn-value" id="mnValue" aria-live="polite"></span>
      </div>
      <div class="mn-keys">
        ${["+", "−", "×", ":", "(", ")"].map(k => `<button type="button" class="mn-key" data-k="${k}">${k}</button>`).join("")}
        <button type="button" class="mn-key" data-k="back" aria-label="წაშლა">⌫</button>
        <button type="button" class="mn-key" data-k="clear">C</button>
      </div>
      <p class="mn-hint" id="mnHint" aria-live="polite"></p>
      <div class="gp-actions">
        <button type="button" class="gp-btn" id="mnCheck">შემოწმება</button>
        <span class="gp-tries" id="mnTries"></span>
      </div>
      <div class="gp-result" id="mnResult" aria-live="polite"></div>
    </div>`;

  const input = box.querySelector("#mnExpr");
  // phones: our keys instead of the system keyboard; computers can still type
  if (!matchMedia("(pointer: coarse)").matches) input.removeAttribute("inputmode");

  box.querySelector(".mn-tiles").addEventListener("click", e => {
    const b = e.target.closest(".mn-tile");
    if (b && !b.disabled) insert(input, numbers[b.dataset.i]);
  });
  box.querySelector(".mn-keys").addEventListener("click", e => {
    const b = e.target.closest(".mn-key");
    if (!b) return;
    const k = b.dataset.k;
    if (k === "clear") input.value = "";
    else if (k === "back") input.value = input.value.replace(/\s*\S\s*$/, "");
    else insert(input, k);
    input.dispatchEvent(new Event("input"));
  });
  input.addEventListener("input", preview);
  input.addEventListener("keydown", e => { if (e.key === "Enter") submit(); });
  box.querySelector("#mnCheck").addEventListener("click", submit);

  preview();
  update();
  if (finished || closed) showEnd();
}

// add a number or an operator at the cursor, with spaces around operators
function insert(input, token) {
  const s = input.value;
  const at = input.selectionStart ?? s.length;
  let before = s.slice(0, at), after = s.slice(input.selectionEnd ?? at), piece = String(token);
  if (/^[+−×:]$/.test(piece)) {                      // operators: one space on each side
    before = before.replace(/\s+$/, "");
    after = after.replace(/^\s+/, "");
    piece = ` ${piece} `;
  } else if (/\d$/.test(before) && /^\d/.test(piece)) {
    piece = " " + piece;                             // two numbers in a row stay apart (and fail as "parse")
  }
  input.value = before + piece + after;
  const pos = (before + piece).length;
  input.setSelectionRange(pos, pos);
  input.dispatchEvent(new Event("input"));
  if (!matchMedia("(pointer: coarse)").matches) input.focus();
}

// value as it is typed, used numbers greyed out
function preview() {
  const input = box.querySelector("#mnExpr");
  const { numbers, target } = puzzle.payload;
  const r = MN.evaluate(input.value);
  const used = r.ok ? [...r.used] : (input.value.match(/\d+/g) || []).map(Number);
  // grey out one tile per use of its number
  const left = [...used];
  box.querySelectorAll(".mn-tile").forEach(t => {
    const k = left.indexOf(numbers[t.dataset.i]);
    t.classList.toggle("is-used", k >= 0);
    if (k >= 0) left.splice(k, 1);
  });
  const val = box.querySelector("#mnValue");
  val.textContent = r.ok ? `= ${MN.show(r.value)}` : "";
  val.classList.toggle("is-hit", r.ok && r.value.d === 1 && r.value.n === target);
  box.querySelector("#mnHint").textContent = "";
}

function update() {
  const left = MAX_TRIES - tries;
  box.querySelector("#mnTries").textContent = finished || closed ? "" : `${left} ცდა დარჩა`;
  const off = finished || closed;
  box.querySelectorAll(".mn-tile, .mn-key, #mnCheck, #mnExpr").forEach(el => { el.disabled = off; });
}

let busy = false;
async function submit() {
  if (busy || finished || closed) return;
  const input = box.querySelector("#mnExpr");
  const { numbers, target } = puzzle.payload;
  const local = MN.check(input.value, numbers, target);
  const hint = box.querySelector("#mnHint");
  if (!local.ok) { hint.textContent = HINTS[local.error] || HINTS.parse; return; }   // no try used

  busy = true;
  box.querySelector("#mnCheck").disabled = true;
  const res = await call({ action: "try", puzzle_id: puzzle.id, answer: { expr: input.value } });
  busy = false;
  box.querySelector("#mnCheck").disabled = false;

  const out = box.querySelector("#mnResult");
  if (res.error === "bad_answer") { hint.textContent = HINTS[res.reason] || HINTS.parse; return; }
  if (res.error) {
    out.innerHTML = `<p class="gp-msg">${G.esc(G.message(res.error))}</p>`;
    if (res.error === "finished" || res.error === "closed") { finished = res.error === "finished"; closed = res.error === "closed"; update(); }
    return;
  }
  tries++;
  if (res.result === "not_yet") {
    out.innerHTML = `<p class="gp-notyet">ჯერ არა. ${MN.show(local.value)} გამოვიდა, საჭიროა ${target}.</p>`;
    update();
    return;
  }
  finished = true;
  points = res.points || 0;
  update();
  showEnd();
}

async function showEnd() {
  const out = box.querySelector("#mnResult");
  let html;
  if (finished && points) html = `<span class="dg-stamp gp-stamp">✓ ${points} / ${POINTS}</span><p>მიზანი მიღწეულია!</p>`;
  else if (finished) html = `<span class="dg-stamp gp-stamp is-zero">0 / ${POINTS}</span><p>ცდები ამოიწურა. ერთ-ერთ ამოხსნას შუაღამის შემდეგ ნახავ.</p>`;
  else html = `<p class="gp-msg">${G.esc(G.message("closed"))}</p>`;
  out.innerHTML = html + `<a class="gp-btn gp-next" href="games.html" data-direct>სხვა თამაშები →</a>`;
  if (closed) {
    const sol = await call({ action: "solution", puzzle_id: puzzle.id });
    if (sol && sol.explanation) out.insertAdjacentHTML("afterbegin", `<p class="gp-solution">${G.esc(sol.explanation)}</p>`);
  }
}
})();
