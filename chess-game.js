/*
 * chess-game.js — the daily chess puzzle (chess.html?p=<puzzle id>): mate in 2, a study (win / draw) or a tactic, from its FEN.
 * The board is our own (CSS grid + the cburnett pieces in icons/chess/); chess.js (jsDelivr, exact version) only
 * knows the rules here: legal moves, check, promotion. Whether a move is right is decided by the "play" Edge
 * Function (supabase/functions/play/chess-puzzle.mjs): the page sends all the student's own moves so far and
 * gets back "good" + the reply move (no try used), or a try is used. 20 points with no wrong move, 10 after one.
 * The moves so far are kept in sessionStorage per student and puzzle, so a reload carries on.
 * Demo (localhost, ?gamesdemo=1, add &closed=1 for the closed day): the checking runs in the page.
 */
(function () {
"use strict";

const G = window.QuizGame;
const CHESS_JS = "https://cdn.jsdelivr.net/npm/chess.js@1.4.0/dist/esm/chess.js";
const MAX_TRIES = 20;           // = RULES.chess.maxTries in games.ts
const POINTS = Array.from({ length: MAX_TRIES }, (_, i) => 20 - i);   // = CHESS_POINTS in games.ts
const box = document.getElementById("game");
const FILES = "abcdefgh";
const NAMES = { w: "თეთრები", b: "შავები" };
const PROMO = ["q", "r", "b", "n"];
const TITLES = { mate2: "შამათი 2 სვლაში", win: "ეტიუდი: მოგება", draw: "ეტიუდი: ფრე", tactic: "იპოვე საუკეთესო სვლა" };

let Chess;                      // the chess.js class
let puzzle, closed, tries = 0, finished = false, points = 0;
let game, side, mine = [], hist = [], sel = null, busy = false;

// ------------------------------------------------------------------ demo (localhost, ?gamesdemo=1)
const demo = G.demo && {
  closed: new URLSearchParams(location.search).has("closed"),
  puzzle: { id: 1, game_id: "chess", day: G.today(),
    payload: { fen: "r5k1/5ppp/8/8/8/8/4RPPP/4R1K1 w - - 0 1", goal: "mate2", to_move: "w" } },
  secret: { line: ["e2e8", "a8e8", "e1e8"], san: ["Re8+", "Rxe8", "Rxe8#"] },
  tries: 0,
  cp: null,                     // chess-puzzle.mjs, the server's checking, loaded only for the demo
  call(body) {
    if (body.action === "solution") return { answer: this.secret, explanation: "1. Re8+ Rxe8 2. Rxe8#. შავს ბოლო ხაზი სუსტი აქვს: მეფეს გასაქცევი არ აქვს." };
    const r = this.cp.checkMoves({ ...this.puzzle.payload, line: this.secret.line }, body.answer.moves);
    if (r.kind === "invalid") return { error: "bad_answer" };
    if (r.kind === "good") return { result: "good", reply: r.reply };
    this.tries++;
    if (r.kind === "solved") return { result: "correct", points: POINTS[this.tries - 1] || 0 };
    return this.tries >= MAX_TRIES ? { result: "out_of_tries", points: 0 } : { result: "not_yet", tries_left: MAX_TRIES - this.tries };
  },
};
const call = body => (demo ? Promise.resolve(demo.call(body)) : G.call(body));

async function importText(url) {              // an ES module through a blob (local servers may send .mjs as text/plain)
  const res = await fetch(url);
  if (!res.ok) throw new Error(url + ": " + res.status);
  const blob = URL.createObjectURL(new Blob([await res.text()], { type: "text/javascript" }));
  try { return await import(blob); } finally { URL.revokeObjectURL(blob); }
}

// ------------------------------------------------------------------ start
G.whenLoggedIn(async () => {
  let play;
  try {
    ({ Chess } = await import(CHESS_JS));
    if (demo) {
      demo.cp = (await importText("/supabase/functions/play/chess-puzzle.mjs?v=1")).makeChess(Chess);
      ({ puzzle, play, closed } = { puzzle: demo.puzzle, play: null, closed: demo.closed });
    } else {
      ({ puzzle, play, closed } = await G.load("chess"));
    }
  } catch (e) {
    console.error(e);
    return showMessage("თამაში ვერ ჩაიტვირთა. სცადე გვერდის განახლება.");
  }
  if (!puzzle) return showMessage("ეს თამაში ჯერ არ გახსნილა ან არ არსებობს.");
  try { game = new Chess(puzzle.payload.fen); } catch (e) { return showMessage("ამოცანის პოზიცია არასწორია."); }
  side = game.turn();
  tries = play ? play.tries : 0;
  finished = !!(play && play.finished_at);
  points = play ? play.points : 0;
  restore();
  render();
});

function showMessage(text) {
  box.innerHTML = `<div class="gp-card"><p class="gp-msg">${G.esc(text)}</p>
    <a class="gp-btn" href="games.html" data-direct>დღის თამაშები</a></div>`;
}

// the moves played so far (sessionStorage), replayed on the board
const storeKey = () => G.draftKey("chess", puzzle.id);
function save() {
  try { sessionStorage.setItem(storeKey(), JSON.stringify({ mine, hist })); } catch (e) { /* private mode */ }
}
function restore() {
  if (finished || closed) return;
  try {
    const s = JSON.parse(sessionStorage.getItem(storeKey()) || "null");
    if (!s || !Array.isArray(s.hist) || !Array.isArray(s.mine)) return;
    for (const u of s.hist) if (!move(u)) throw new Error("bad history");
    mine = s.mine; hist = s.hist;
  } catch (e) {
    game = new Chess(puzzle.payload.fen); mine = []; hist = [];
  }
}

function move(uci) {
  try { return game.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] }); } catch (e) { return null; }
}

// ------------------------------------------------------------------ the page
function render() {
  const p = puzzle.payload;
  const title = p.title || TITLES[p.goal] || TITLES.tactic;
  const task = {
    mate2: `${NAMES[side]} იწყებენ და შამათს აცხადებენ 2 სვლაში. ნებისმიერი შამათი ჩაითვლება.`,
    win: `${NAMES[side]} იწყებენ და იგებენ. იპოვე ერთადერთი გზა.`,
    draw: `${NAMES[side]} იწყებენ და ფრეს აღწევენ. იპოვე ერთადერთი გზა.`,
  }[p.goal] || `${NAMES[side]} იწყებენ. იპოვე საუკეთესო გაგრძელება.`;
  box.innerHTML = `
    <div class="gp-card gp-chess">
      <div class="gp-head">
        <h1 class="gp-title">${G.esc(title)}</h1>
        <span class="gp-points">${POINTS[0]} ქულა</span>
      </div>
      <p class="gp-rules">${G.esc(task)} ${MAX_TRIES} ცდა: უშეცდომოდ ${POINTS[0]} ქულა, ყოველი შეცდომა −1 ქულა.
        დააჭირე ფიგურას, მერე უჯრას.</p>
      <div class="ch-wrap">
        <div class="ch-board${side === "b" ? " is-flipped" : ""}" id="chBoard" role="grid" aria-label="საჭადრაკო დაფა"></div>
        <div class="ch-promo" id="chPromo" hidden></div>
      </div>
      <p class="ch-status" id="chStatus" aria-live="polite"></p>
      <div class="gp-actions">
        <span class="gp-tries" id="chTries"></span>
      </div>
      <div class="gp-result" id="chResult" aria-live="polite"></div>
      <p class="ch-credit">ფიგურები: Colin M.L. Burnett (<a href="https://commons.wikimedia.org/wiki/Category:SVG_chess_pieces" target="_blank" rel="noopener">Wikimedia Commons</a>, BSD ლიცენზია)</p>
    </div>`;
  box.querySelector("#chBoard").addEventListener("click", e => {
    const sq = e.target.closest(".ch-sq");
    if (sq) clickSquare(sq.dataset.sq);
  });
  draw();
  update();
  if (finished || closed) showEnd();
  else if (mine.length) status("სწორია. გააგრძელე!", "good");
}

function canMove() {
  return !busy && !finished && !closed && game.turn() === side;
}

function draw() {
  const board = game.board();                   // [rank 8 … 1][file a … h]
  const lastMv = game.history({ verbose: true }).pop();
  const targets = sel ? game.moves({ square: sel, verbose: true }) : [];
  const checkSq = game.inCheck() ? kingSquare(game.turn()) : null;
  const flip = side === "b";
  let html = "";
  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const row = flip ? 7 - r : r, col = flip ? 7 - f : f;
      const sq = FILES[col] + (8 - row);
      const piece = board[row][col];
      const t = targets.find(m => m.to === sq);
      const cls = ["ch-sq", (row + col) % 2 ? "is-dark" : "is-light"];
      if (sq === sel) cls.push("is-sel");
      if (lastMv && (sq === lastMv.from || sq === lastMv.to)) cls.push("is-last");
      if (sq === checkSq) cls.push("is-check");
      if (t) cls.push(piece ? "is-capture" : "is-target");
      const label = piece ? `${sq}, ${pieceName(piece)}` : sq;
      html += `<button type="button" class="${cls.join(" ")}" data-sq="${sq}" aria-label="${label}">`
        + (f === 0 ? `<span class="ch-rank">${8 - row}</span>` : "")
        + (r === 7 ? `<span class="ch-file">${FILES[col]}</span>` : "")
        + (piece ? `<img src="icons/chess/${piece.color}${piece.type.toUpperCase()}.svg" alt="" draggable="false">` : "")
        + `</button>`;
    }
  }
  box.querySelector("#chBoard").innerHTML = html;
}

const PIECE_NAMES = { k: "მეფე", q: "ლაზიერი", r: "ეტლი", b: "კუ", n: "მხედარი", p: "პაიკი" };
function pieceName(p) { return `${p.color === "w" ? "თეთრი" : "შავი"} ${PIECE_NAMES[p.type]}`; }

function kingSquare(color) {
  const b = game.board();
  for (const row of b) for (const p of row) if (p && p.type === "k" && p.color === color) return p.square;
  return null;
}

function clickSquare(sq) {
  if (!canMove()) return;
  if (sel) {
    const ms = game.moves({ square: sel, verbose: true }).filter(m => m.to === sq);
    if (ms.length) {
      if (ms.some(m => m.promotion)) return askPromotion(sel, sq);
      return send(sel + sq);
    }
  }
  const p = game.get(sq);
  sel = p && p.color === side && sq !== sel ? sq : null;
  draw();
}

function askPromotion(from, to) {
  const box2 = box.querySelector("#chPromo");
  box2.innerHTML = `<p>რად იქცეს პაიკი?</p><div>${PROMO.map(t =>
    `<button type="button" data-t="${t}" aria-label="${PIECE_NAMES[t]}"><img src="icons/chess/${side}${t.toUpperCase()}.svg" alt=""></button>`).join("")}</div>
    <button type="button" class="ch-promo-x" data-t="">გაუქმება</button>`;
  box2.hidden = false;
  box2.onclick = e => {
    const b = e.target.closest("button");
    if (!b) return;
    box2.hidden = true;
    if (b.dataset.t) send(from + to + b.dataset.t);
    else { sel = null; draw(); }
  };
}

function status(text, kind) {
  const el = box.querySelector("#chStatus");
  el.textContent = text;
  el.className = "ch-status" + (kind ? " is-" + kind : "");
}

function update() {
  box.querySelector("#chTries").textContent = finished || closed ? "" :
    tries ? `${MAX_TRIES - tries} ცდა დარჩა (ახლა ${POINTS[tries] ?? 0} ქულა)` : `${MAX_TRIES} ცდა`;
}

const wait = ms => new Promise(r => setTimeout(r, ms));

async function send(uci) {
  sel = null;
  if (!move(uci)) { draw(); return; }
  draw();
  busy = true;
  status("ვამოწმებ...");
  const res = await call({ action: "try", puzzle_id: puzzle.id, answer: { moves: [...mine, uci] } });

  if (res.error) {
    game.undo();
    busy = false;
    draw();
    if (res.error === "bad_answer") return status("ეს სვლა არ მიიღება.", "bad");
    status(G.message(res.error), "bad");
    if (res.error === "finished" || res.error === "closed") {
      finished = res.error === "finished"; closed = res.error === "closed";
      update(); showEnd();
    }
    return;
  }

  if (res.result === "good") {                 // right, and the other side answers; no try used
    mine.push(uci); hist.push(uci);
    status("სწორია! მოწინააღმდეგე ფიქრობს...", "good");
    await wait(550);
    if (move(res.reply)) hist.push(res.reply);
    save();
    busy = false;
    draw();
    return status("სწორია. გააგრძელე!", "good");
  }

  tries++;
  if (res.result === "correct") {
    hist.push(uci);
    finished = true;
    points = res.points || 0;
    busy = false;
    clearSaved();
    draw(); update();
    status(game.isCheckmate() ? "შამათი!" : "სწორია!", "good");
    return showEnd();
  }

  // wrong: the move is taken back (on the board as well)
  status(res.result === "not_yet" ? "ჯერ არა." : "არასწორია.", "bad");
  await wait(800);
  game.undo();
  busy = false;
  draw();
  if (res.result === "not_yet") {
    update();
    return status(`ჯერ არა. სცადე სხვა სვლა: ${MAX_TRIES - tries} ცდა დარჩა.`, "bad");
  }
  finished = true;
  points = 0;
  clearSaved();
  update();
  status("");
  showEnd();
}

function clearSaved() {
  try { sessionStorage.removeItem(storeKey()); } catch (e) { /* private mode */ }
}

async function showEnd() {
  const out = box.querySelector("#chResult");
  let html;
  if (finished && points) html = `<span class="dg-stamp gp-stamp">✓ ${points} / ${POINTS[0]}</span><p>ამოცანა ამოხსნილია!</p>`;
  else if (finished) html = `<span class="dg-stamp gp-stamp is-zero">0 / ${POINTS[0]}</span><p>ცდები ამოიწურა. ამოხსნას შუაღამის შემდეგ ნახავ.</p>`;
  else html = `<p class="gp-msg">${G.esc(G.message("closed"))}</p>`;
  out.innerHTML = html + `<a class="gp-btn gp-next" href="games.html" data-direct>სხვა თამაშები →</a>`;
  if (!closed) return;
  const sol = await call({ action: "solution", puzzle_id: puzzle.id });
  const line = sol && sol.answer && Array.isArray(sol.answer.line) ? sol.answer.line : null;
  if (!sol || (!sol.explanation && !line)) return;
  out.insertAdjacentHTML("afterbegin", `<div class="gp-solution">${sol.explanation ? `<p>${G.esc(sol.explanation)}</p>` : ""}
    ${line ? `<button type="button" class="gp-btn ch-replay">▶ ამოხსნა დაფაზე</button>` : ""}</div>`);
  if (line) out.querySelector(".ch-replay").addEventListener("click", () => replay(line));
}

// the solution, move by move, from the start position
let replaying = false;
async function replay(line) {
  if (replaying) return;
  replaying = true;
  game = new Chess(puzzle.payload.fen);
  sel = null;
  draw();
  for (const u of line) {
    await wait(800);
    move(u);
    draw();
  }
  replaying = false;
}
})();
