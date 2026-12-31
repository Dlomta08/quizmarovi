/*
 * estimate-game.js — "დღის შეფასება" (estimate.html?p=<puzzle id>): a guesstimate question, one try.
 * One card (design A, docs/mockups/est-*.png): topic, question, a 📌 line with what is given, a typed answer
 * ("8 მლნ", "3,5 ათასი", "70000*140": parse() below) with the unit, and a calculator sheet with a scratch note.
 * The "play" Edge Function scores it by how many times off it is (games.ts estimatePoints: ×1,1 → 20 … ×10 → 4)
 * and only then sends the clues (the first steps of the calculation) and everyone's stats; the exact value, the
 * whole calculation, the explanation and the sources come after midnight.
 * Demo (localhost, ?gamesdemo=1, add &closed=1 for the closed day): the scoring runs in the page.
 */
(function () {
"use strict";

const G = window.QuizGame;
const MAX = 20;
const BANDS = [[1.1, 20], [1.5, 16], [2, 12], [4, 8], [10, 4]];   // = ESTIMATE_BANDS in games.ts
const TOPICS = {                                     // payload.topic → icon (anything else gets 🔢)
  "საქართველო": "🗺️", "სხეული": "🫀", "კოსმოსი": "🪐", "სპორტი": "⚽", "ცხოველები": "🐾", "საჭმელი": "🍞",
  "ქალაქი": "🏙️", "ისტორია": "📜", "ბუნება": "🌲", "ტექნიკა": "⚙️", "სკოლა": "🎒", "დედამიწა": "🌍", "სახლი": "🏠",
};
const box = document.getElementById("game");

let puzzle, play, closed, finished = false, points = 0, given = null, clues = [], stats = null;

// ------------------------------------------------------------------ demo (localhost, ?gamesdemo=1)
function demoPoints(v, t) {
  const r = Math.max(v / t, t / v);
  for (const [f, p] of BANDS) if (r <= f * (1 + 1e-9)) return p;
  return 0;
}
const demo = G.demo && {
  closed: new URLSearchParams(location.search).has("closed"),
  puzzle: { id: 1, game_id: "estimate", day: G.today(),
    payload: { topic: "საქართველო", question: "რამდენი ფეხბურთის მოედანი დაეტევა საქართველოს ტერიტორიაზე?",
      given: "მოედანი 105 × 68 მეტრია. ითვლება მთელი ტერიტორია: მთები, ტყეები და ტბებიც.", unit: "მოედანი" } },
  secret: {
    value: 9761905,
    clues: ["საქართველოს ფართობი დაახლოებით 70 000 კმ²-ია.", "1 კმ² = 1 000 000 მ², ანუ ქვეყანა 70 მილიარდი მ²-ია.", "ერთი მოედანი 105 × 68 ≈ 7 000 მ²-ია."],
    calc: ["საქართველოს ფართობი: 69 700 კმ² = 69 700 000 000 მ².", "ფეხბურთის მოედანი: 105 × 68 = 7 140 მ².", "69 700 000 000 ÷ 7 140 ≈ 9 761 905."],
    sources: ["საქსტატი: ფართობი 69 700 კმ²", "FIFA, სტადიონის რეკომენდაციები: 105 × 68 მ"],
  },
  stats: { players: 214, avg: 9.4, top: 31 },
  call(body) {
    if (body.action === "solution") return { answer: this.secret, explanation: "ანუ ყოველ მცხოვრებზე 2–3 მოედანი მოდის.", stats: this.stats };
    if (body.action === "start") return { play: null, clues: this.secret.clues, stats: this.stats };
    const pts = demoPoints(body.answer.value, this.secret.value);
    return { result: pts === 20 ? "correct" : "scored", points: pts, detail: { clues: this.secret.clues, stats: this.stats } };
  },
};
const call = body => (demo ? Promise.resolve(demo.call(body)) : G.call(body));

// ------------------------------------------------------------------ numbers in Georgian style
const nbsp = " ";
function fmt(v) {                                     // 120 000 · 3,5 · 0,25
  if (v >= 1000) return Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, nbsp);
  return String(Number(v.toPrecision(4))).replace(".", ",");
}
const BIG = [[1e12, "ტრილიონი", "ტრლნ"], [1e9, "მილიარდი", "მლრდ"], [1e6, "მილიონი", "მლნ"], [1e3, "ათასი", "ათასი"]];
function words(v, short) {                            // 1,2 მილიონი / 1,2 მლნ
  for (const [n, w, s] of BIG) if (v >= n) return `${String(Number((v / n).toPrecision(3))).replace(".", ",")} ${short ? s : w}`;
  return fmt(v);
}
const times = r => String(Number(r.toPrecision(2))).replace(".", ",");   // 1,2 · 15

// Typed answers: "8 მლნ", "3,5 ათასი", "12k", "1.2e6", "70 000 * 1 მლნ / (105*68)", "10^6".
// A decimal comma or point; spaces between digits are thousands; a word after a number multiplies it.
// Returns the value, or null when it isn't a number we understand. No eval.
const MULT = [
  [/^(ტრილიონი|ტრილიონ|ტრლნ|trillion|tn|t)/i, 1e12],
  [/^(მილიარდი|მილიარდ|მლრდ|billion|bn|b)/i, 1e9],
  [/^(მილიონი|მილიონ|მლნ|million|mln|m)/i, 1e6],
  [/^(ათასი|ათას|ათ\.?|thousand|k)/i, 1e3],
];
function parse(text) {
  const src = String(text || "").replace(/[  ]/g, " ").trim();
  if (!src) return null;
  const toks = [];
  let i = 0;
  while (i < src.length) {
    const rest = src.slice(i);
    let m;
    if ((m = rest.match(/^\d+(?: \d{3})*(?:[.,]\d+)?(?:e[+-]?\d+)?/i))) {
      toks.push({ n: Number(m[0].replace(/ /g, "").replace(",", ".")) });
      i += m[0].length;
      const after = src.slice(i).replace(/^ */, "");
      const w = MULT.find(([re]) => re.test(after));
      if (w) {
        const mm = after.match(w[0]);
        if (!/^[ა-ჰa-z]/i.test(after.slice(mm[0].length))) {   // a whole word, not the start of another
          toks[toks.length - 1].n *= w[1];
          i += src.slice(i).length - after.length + mm[0].length;
        }
      }
      continue;
    }
    if (rest[0] === " ") { i++; continue; }
    const op = { "+": "+", "-": "-", "−": "-", "*": "*", "×": "*", "x": "*", "·": "*", "/": "/", "÷": "/", ":": "/", "^": "^", "(": "(", ")": ")" }[rest[0]];
    if (!op) return null;
    toks.push({ o: op });
    i++;
  }
  let k = 0;
  const peek = () => toks[k], take = () => toks[k++];
  function expr() {
    let v = term();
    while (peek() && (peek().o === "+" || peek().o === "-")) { const o = take().o; const r = term(); v = o === "+" ? v + r : v - r; }
    return v;
  }
  function term() {
    let v = power();
    while (peek() && (peek().o === "*" || peek().o === "/")) { const o = take().o; const r = power(); v = o === "*" ? v * r : v / r; }
    return v;
  }
  function power() {
    const b = unary();
    if (peek() && peek().o === "^") { take(); return Math.pow(b, power()); }
    return b;
  }
  function unary() {
    if (peek() && peek().o === "-") { take(); return -unary(); }
    const t = take();
    if (!t) throw 0;
    if (t.n !== undefined) return t.n;
    if (t.o === "(") { const v = expr(); if (!peek() || take().o !== ")") throw 0; return v; }
    throw 0;
  }
  try {
    const v = expr();
    if (k !== toks.length || !Number.isFinite(v)) return null;
    return v;
  } catch (e) { return null; }
}
const valid = v => v != null && v > 0 && v <= 1e15;

// ------------------------------------------------------------------ start
G.whenLoggedIn(async () => {
  try {
    ({ puzzle, play, closed } = demo
      ? { puzzle: demo.puzzle, closed: demo.closed,   // the closed demo day shows a made-up answer of 8 million
          play: demo.closed ? { finished_at: 1, points: demoPoints(8e6, demo.secret.value), last_answer: { value: 8e6 } } : null }
      : await G.load("estimate"));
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
    stats = (r && r.stats) || null;
  }
  render();
});

function showMessage(text) {
  box.innerHTML = `<div class="gp-card"><p class="gp-msg">${G.esc(text)}</p>
    <a class="gp-btn" href="games.html" data-direct>დღის თამაშები</a></div>`;
}

// ------------------------------------------------------------------ the page
function head() {
  const p = puzzle.payload;
  const topic = p.topic ? `<span class="ef-topic">${TOPICS[p.topic] || "🔢"} ${G.esc(p.topic)}</span>` : "";
  return `
    <div class="gp-head"><h1 class="gp-title">დღის შეფასება</h1><span class="gp-points">${MAX} ქულამდე</span></div>
    ${topic ? `<div class="ef-top">${topic}</div>` : ""}
    <h2 class="ef-q">${G.esc(p.question || "")}</h2>
    ${p.given ? `<p class="ef-given"><i class="fas fa-thumbtack" aria-hidden="true"></i><span>${G.esc(p.given)}</span></p>` : ""}`;
}

function render() {
  const open = !finished && !closed;
  const unit = G.esc(puzzle.payload.unit || "");
  box.innerHTML = `<section class="gp-card gp-es">${head()}
    ${open ? `
    <div class="ef-field">
      <label class="ef-box"><input id="efInput" type="text" inputmode="text" autocomplete="off" spellcheck="false"
        placeholder="შენი პასუხი" aria-label="შენი პასუხი${unit ? ", " + unit : ""}">${unit ? `<b>${unit}</b>` : ""}</label>
      <button type="button" class="ef-calc" id="efCalc" aria-label="კალკულატორი და ფურცელი" title="კალკულატორი და ფურცელი"><i class="fas fa-calculator"></i></button>
    </div>
    <p class="ef-read" id="efRead" aria-live="polite"></p>
    <div class="ef-ex"><span>შეგიძლია დაწერო:</span><code>12 ათასი</code><code>3,5 მლნ</code><code>2 მლრდ</code><code>70000 * 140</code></div>
    <button type="button" class="gp-btn ef-go" id="efSend" disabled>შეამოწმე · ერთი ცდა</button>
    <p class="ef-foot">რაც უფრო ახლოს იქნები, მით მეტ ქულას მიიღებ: 2-ჯერ ცდომაც კარგი შედეგია.</p>` : ""}
    <div class="ef-result" id="efResult" aria-live="polite"></div>
  </section>`;
  if (!open) return showEnd();

  const input = box.querySelector("#efInput");
  try { input.value = sessionStorage.getItem(G.draftKey("estimate", puzzle.id)) || ""; } catch { /* storage blocked */ }
  input.addEventListener("input", () => { read(); try { sessionStorage.setItem(G.draftKey("estimate", puzzle.id), input.value); } catch (e) { /* */ } });
  input.addEventListener("keydown", e => { if (e.key === "Enter") submit(); });
  box.querySelector(".ef-ex").addEventListener("click", e => {
    const c = e.target.closest("code");
    if (c) { input.value = c.textContent; read(); input.focus(); }
  });
  box.querySelector("#efCalc").addEventListener("click", openPad);
  box.querySelector("#efSend").addEventListener("click", submit);
  read();
}

function read() {
  const input = box.querySelector("#efInput");
  const out = box.querySelector("#efRead");
  const v = parse(input.value);
  const ok = valid(v);
  box.querySelector("#efSend").disabled = !ok;
  if (!input.value.trim()) out.textContent = "";
  else if (ok) out.innerHTML = `= <b>${fmt(v)}</b>${v >= 1000 ? ` · ${words(v)}` : ""}`;
  else out.innerHTML = `<span class="ef-bad">${v != null && v <= 0 ? "პასუხი დადებითი უნდა იყოს." : "ეს რიცხვად ვერ წავიკითხე."}</span>`;
  return ok ? v : null;
}

let busy = false;
async function submit() {
  if (busy || finished || closed) return;
  const value = read();
  if (value == null) return;
  busy = true;
  const btn = box.querySelector("#efSend");
  btn.disabled = true;
  const res = await call({ action: "try", puzzle_id: puzzle.id, answer: { value } });
  busy = false;
  if (res.error) {
    btn.disabled = false;
    box.querySelector("#efResult").innerHTML = `<p class="gp-msg">${G.esc(res.error === "bad_answer" ? "ეს რიცხვი არ მიიღება." : G.message(res.error))}</p>`;
    if (res.error === "finished" || res.error === "closed") { finished = res.error === "finished"; closed = res.error === "closed"; render(); }
    return;
  }
  try { sessionStorage.removeItem(G.draftKey("estimate", puzzle.id)); } catch (e) { /* */ }
  finished = true;
  given = value;
  points = res.points || 0;
  clues = (res.detail && res.detail.clues) || [];
  stats = (res.detail && res.detail.stats) || null;
  render();
}

// ------------------------------------------------------------------ calculator + scratch note
function openPad() {
  const noteKey = `estimate-note:${puzzle.id}`;
  let note = "";
  try { note = localStorage.getItem(noteKey) || ""; } catch (e) { /* */ }
  const keys = [["C", "k"], ["(", ""], [")", ""], ["⌫", "k"], ["÷", "op"],
    ["7", ""], ["8", ""], ["9", ""], ["ათასი", "w"], ["×", "op"],
    ["4", ""], ["5", ""], ["6", ""], ["მლნ", "w"], ["−", "op"],
    ["1", ""], ["2", ""], ["3", ""], ["მლრდ", "w"], ["+", "op"],
    ["0", ""], [",", ""], ["^", ""], ["000", ""], ["=", "eq"]];
  const pad = document.createElement("div");
  pad.className = "ef-pad";
  pad.innerHTML = `<div class="ef-pad-in" role="dialog" aria-modal="true" aria-label="კალკულატორი და ფურცელი">
    <div class="ef-pad-h"><span><i class="fas fa-calculator"></i> კალკულატორი და ფურცელი</span>
      <button type="button" class="ef-x" aria-label="დახურვა"><i class="fas fa-xmark"></i></button></div>
    <div class="ef-screen"><input id="efExpr" type="text" autocomplete="off" spellcheck="false" aria-label="გამოსათვლელი"
      placeholder="მაგ.: 70000 * 1 მლნ / (105*68)"><b id="efVal">0</b></div>
    <div class="ef-keys">${keys.map(([t, c]) => `<button type="button" class="${c}" data-k="${t}">${t}</button>`).join("")}</div>
    <textarea class="ef-pad-note" id="efNote" rows="3" placeholder="ჩანაწერები: რა იცი, რას უშვებ…">${G.esc(note)}</textarea>
    <div class="ef-pad-act"><button type="button" class="gp-btn ef-btn2" data-close>დახურვა</button>
      <button type="button" class="gp-btn" id="efUse" disabled>ჩასვი პასუხში ↓</button></div>
  </div>`;
  document.body.appendChild(pad);
  document.documentElement.classList.add("ef-pad-open");
  const expr = pad.querySelector("#efExpr"), val = pad.querySelector("#efVal"), use = pad.querySelector("#efUse");
  const main = box.querySelector("#efInput");
  expr.value = main.value;
  let last = null;
  function calc() {
    const v = parse(expr.value);
    last = v != null && Number.isFinite(v) ? v : null;
    val.textContent = !expr.value.trim() ? "0" : last == null ? "…" : (last < 0 ? "−" : "") + fmt(Math.abs(last));
    use.disabled = !valid(last);
  }
  function close() {
    pad.remove();
    document.documentElement.classList.remove("ef-pad-open");
    document.removeEventListener("keydown", onKey);
    main.focus();
  }
  function onKey(e) { if (e.key === "Escape") close(); }
  document.addEventListener("keydown", onKey);
  pad.addEventListener("click", e => {
    if (e.target === pad || e.target.closest("[data-close]") || e.target.closest(".ef-x")) return close();
    const b = e.target.closest("[data-k]");
    if (!b) return;
    const k = b.dataset.k;
    if (k === "C") expr.value = "";
    else if (k === "⌫") expr.value = expr.value.slice(0, -1);
    else if (k === "=") { if (last != null) expr.value = String(Number(last.toPrecision(12))).replace(".", ","); }
    else if (b.classList.contains("w")) expr.value = expr.value.replace(/\s*$/, " ") + k + " ";
    else if (b.classList.contains("op")) expr.value = expr.value.replace(/\s*$/, "") + " " + k + " ";
    else expr.value += k;
    calc();
  });
  expr.addEventListener("input", calc);
  expr.addEventListener("keydown", e => { if (e.key === "Enter" && !use.disabled) use.click(); });
  pad.querySelector("#efNote").addEventListener("input", e => { try { localStorage.setItem(noteKey, e.target.value); } catch (er) { /* */ } });
  use.addEventListener("click", () => {
    if (!valid(last)) return;
    main.value = last >= 1e6 ? words(last, true) : fmt(last);
    if (Math.abs(parse(main.value) - last) / last > 0.005) main.value = String(Math.round(last));
    main.dispatchEvent(new Event("input"));
    close();
  });
  calc();
  if (!matchMedia("(pointer: coarse)").matches) expr.focus();
}

// ------------------------------------------------------------------ after answering / after midnight
function ratio(g, a) { return Math.max(g / a, a / g); }
function scaleHtml(p) {
  const labels = ["1,1-ჯერ", "1,5-ჯერ", "2-ჯერ", "4-ჯერ", "10-ჯერ", "მეტი"];
  const pts = [...BANDS.map(b => b[1]), 0];
  return `<div class="ef-scale" aria-label="ქულები">${pts.map((n, i) =>
    `<span class="${n === p ? "on" : ""}"><b>${n}</b>${labels[i]}</span>`).join("")}</div>`;
}
function statsHtml(s, after) {
  if (!s || !s.players) return "";
  let t = `👥 ${after ? "" : "დღეს "}${s.players} მოთამაშე · საშუალო ქულა ${String(s.avg).replace(".", ",")}`;
  if (after && s.top) t += ` · 20 ქულა ${s.top}-მა აიღო`;
  return `<div class="ef-crowd">${t}</div>`;
}
function untilMidnight() {                            // Tbilisi = UTC+4, no summer time
  const day = 864e5, now = Date.now() + 4 * 36e5;
  const left = day - (now % day);
  const h = Math.floor(left / 36e5), m = Math.floor(left / 6e4) % 60, s = Math.floor(left / 1e3) % 60;
  return [h, m, s].map(x => String(x).padStart(2, "0")).join(":");
}
const VERDICT = { 20: "ზუსტად მიაგენი!", 16: "ძალიან ახლოს!", 12: "კარგი შეფასებაა!", 8: "არც ისე შორს", 4: "მიმართულება სწორია", 0: "ამჯერად შორს აღმოჩნდა" };

let timer = null;
async function showEnd() {
  const out = box.querySelector("#efResult");
  const unit = puzzle.payload.unit ? " " + G.esc(puzzle.payload.unit) : "";
  let html = "";
  if (!closed) {
    if (finished) {
      html += `<div class="ef-stamp${points ? "" : " is-zero"}">${points} ქულა · ${VERDICT[points] || ""}</div>`;
      if (given != null) html += `<p class="ef-mine">შენ თქვი <b>${G.esc(words(given, true))}${unit}</b></p>`;
      html += scaleHtml(points);
    }
    html += `<h3 class="ef-h">ასე შეიძლებოდა დათვლა</h3><ol class="ef-steps">
      ${clues.map(c => `<li>${G.esc(c)}</li>`).join("")}
      <li class="wait">ზუსტი პასუხი, გამოთვლა და წყაროები: შუაღამისას · <span id="efLeft">${untilMidnight()}</span></li></ol>`;
    html += statsHtml(stats, false);
    out.innerHTML = html + `<a class="gp-btn gp-next" href="games.html" data-direct>სხვა თამაშები →</a>`;
    clearInterval(timer);
    timer = setInterval(() => {
      const el = document.getElementById("efLeft");
      if (!el) return clearInterval(timer);
      el.textContent = untilMidnight();
      if (el.textContent === "00:00:00") { clearInterval(timer); setTimeout(() => location.reload(), 2000); }
    }, 1000);
    return;
  }

  out.innerHTML = `<p class="gp-msg">იტვირთება...</p>`;
  const sol = await call({ action: "solution", puzzle_id: puzzle.id });
  const a = sol && sol.answer && typeof sol.answer.value === "number" ? sol.answer.value : null;
  if (a == null) {
    out.innerHTML = `<p class="gp-msg">${G.esc(G.message("closed"))}</p><a class="gp-btn gp-next" href="games.html" data-direct>სხვა თამაშები →</a>`;
    return;
  }
  const calcSteps = Array.isArray(sol.answer.calc) && sol.answer.calc.length ? sol.answer.calc : (sol.answer.clues || []);
  const sources = Array.isArray(sol.answer.sources) ? sol.answer.sources : [];
  html += `<div class="ef-big">${G.esc(a >= 1e3 ? words(a) : fmt(a))}<small>${a >= 1e3 ? `ზუსტად ${fmt(a)}${unit}` : unit.trim()}</small></div>`;
  if (finished && given != null) {
    const pos = g => 50 + Math.max(-50, Math.min(50, Math.log10(g / a) * 50));   // ÷10 … ×10
    const r = ratio(given, a);
    html += `<div class="ef-line-chart" aria-hidden="true">
      <div class="ef-axis"></div>
      <div class="ef-ticks"><span style="left:0">÷10</span><span style="left:35%">÷2</span><span style="left:65%">×2</span><span style="left:100%">×10</span></div>
      <span class="ef-mark me" style="left:${pos(given)}%">შენ: ${G.esc(words(given, true))}</span>
      <span class="ef-mark ans" style="left:50%">✓ ${G.esc(words(a, true))}</span>
    </div>
    <p class="ef-mine ef-c">შენ: ${G.esc(words(given, true))} · <b>${points} ქულა</b> <span>· ${r < 1.005 ? "ზუსტად!" : `${times(r)}-ჯერ ${given > a ? "მეტი" : "ნაკლები"} თქვი`}</span></p>`;
  } else {
    html += `<p class="gp-msg ef-c">${G.esc(G.message("closed"))}</p>`;
  }
  if (calcSteps.length) html += `<h3 class="ef-h">გამოთვლა</h3><ol class="ef-steps">${calcSteps.map(c => `<li>${G.esc(c)}</li>`).join("")}</ol>`;
  if (sol.explanation) html += `<p class="ef-expl">${G.esc(sol.explanation)}</p>`;
  if (sources.length) html += `<p class="ef-src">წყაროები: ${sources.map(s => G.esc(s)).join(" · ")}</p>`;
  html += statsHtml(sol.stats, true);
  out.innerHTML = html + `<a class="gp-btn gp-next" href="games.html" data-direct>სხვა თამაშები →</a>`;
}
})();
