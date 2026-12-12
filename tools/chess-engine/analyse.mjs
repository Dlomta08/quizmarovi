// analyse.mjs — checks a chess study move by move (used by tools/check-chess-puzzles.mjs --engine).
//
// For every position of the solution:
//   the solver's move:   does it keep the result (win / draw)? is it the ONLY such move (else: a dual)?
//   the defender's move: is it the best defence, or does the defender have something better (a refutation)?
// and at the start / end: is the result really what the goal says?
//
// Positions with 7 pieces or fewer (and no castling rights) are looked up in the Lichess tablebase
// (tablebase.lichess.ovh): exact, so a problem found there is an error. Bigger positions are searched with
// Stockfish 19 (npm "stockfish", GPL-3.0, installed in this folder): an engine can misjudge a study, so what
// it finds is a warning, and close calls are reported as "unsure". Only FENs are sent to the tablebase.
//
// Install once: npm install --prefix tools/chess-engine

import { spawn } from "node:child_process";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { Chess } from "chess.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const CLI = path.join(here, "node_modules", "stockfish", "scripts", "cli.js");

export const installed = () => fs.existsSync(CLI);

// engine scores (centipawns, from the solver's side) → result; between the bands = unsure
const WIN_CP = 250, DRAW_CP = 80;

// ------------------------------------------------------------------ Stockfish over UCI
export class Engine {
  constructor({ threads = 4, hash = 256 } = {}) {
    this.p = spawn(process.execPath, [CLI], { stdio: ["pipe", "pipe", "ignore"] });
    this.buf = "";
    this.waiters = [];
    this.p.stdout.on("data", d => {
      this.buf += d;
      const lines = this.buf.split("\n");
      this.buf = lines.pop();
      for (const l of lines) for (const w of [...this.waiters]) w(l.trim());
    });
    this.send(`uci\nsetoption name Threads value ${threads}\nsetoption name Hash value ${hash}`);
  }
  send(cmd) { this.p.stdin.write(cmd + "\n"); }
  until(test) {
    return new Promise(resolve => {
      const w = l => { if (test(l)) { this.waiters.splice(this.waiters.indexOf(w), 1); resolve(l); } };
      this.waiters.push(w);
    });
  }
  async ready() { this.send("isready"); await this.until(l => l === "readyok"); }

  /** → [{ move (uci), score (cp for the side to move; mate as ±(100000 − n)), mate }] best first */
  async search(fen, { depth = 22, multipv = 1, moves = null } = {}) {
    await this.ready();
    this.send(`setoption name MultiPV value ${multipv}`);
    this.send(`position fen ${fen}`);
    const lines = new Map();
    const collect = l => {
      if (!l.startsWith("info ") || !l.includes(" pv ")) return;
      const k = +(l.match(/ multipv (\d+)/) || [0, 1])[1];
      const cp = l.match(/ score cp (-?\d+)/), mt = l.match(/ score mate (-?\d+)/);
      if (/ (lower|upper)bound/.test(l)) return;
      const move = l.split(" pv ")[1].split(" ")[0];
      const mate = mt ? +mt[1] : null;
      const score = mate != null ? Math.sign(mate || -1) * (100000 - Math.abs(mate)) : +cp[1];
      lines.set(k, { move, score, mate });
    };
    this.waiters.push(collect);
    this.send(`go depth ${depth}` + (moves ? " searchmoves " + moves.join(" ") : ""));
    await this.until(l => l.startsWith("bestmove"));
    this.waiters.splice(this.waiters.indexOf(collect), 1);
    return [...lines.keys()].sort((a, b) => a - b).map(k => lines.get(k));
  }
  quit() { try { this.send("quit"); } catch (e) { /* gone */ } setTimeout(() => this.p.kill(), 300); }
}

// ------------------------------------------------------------------ Lichess tablebase (≤ 7 pieces)
let lastCall = 0;
async function tablebase(fen) {
  const wait = 350 - (Date.now() - lastCall);          // one request at a time, gently
  if (wait > 0) await new Promise(r => setTimeout(r, wait));
  for (let attempt = 0; attempt < 4; attempt++) {
    lastCall = Date.now();
    let res;
    try { res = await fetch("https://tablebase.lichess.ovh/standard?fen=" + encodeURIComponent(fen)); }
    catch (e) { return null; }                          // offline: fall back to the engine
    if (res.status === 429) { await new Promise(r => setTimeout(r, 60000)); continue; }
    if (!res.ok) return null;
    return res.json();
  }
  return null;
}
const pieceCount = fen => fen.split(" ")[0].replace(/[^a-z]/gi, "").length;
const tbUsable = fen => pieceCount(fen) <= 7 && fen.split(" ")[2] === "-";

// tablebase category for the side to move → "win" | "draw" | "loss" (50-move rule: cursed win = draw)
function tbResult(cat) {
  if (cat === "win") return "win";
  if (cat === "loss") return "loss";
  if (["draw", "cursed-win", "blessed-loss"].includes(cat)) return "draw";
  return null;                                          // unknown / maybe-*
}
const flip = r => (r === "win" ? "loss" : r === "loss" ? "win" : r);
function engResult(score) {
  if (score >= WIN_CP) return "win";
  if (score <= -WIN_CP) return "loss";
  if (Math.abs(score) <= DRAW_CP) return "draw";
  return "unsure";
}
// "Kc2 (#23)" from the tablebase (distance to mate, else to zeroing), "+5.2" from the engine
const label = m => m.san + (m.result === "draw" ? "" : m.dtm ? ` (#${Math.abs(m.dtm)})` : m.dtz ? ` (dtz ${Math.abs(m.dtz)})` : m.score != null ? ` ${showScore(m.score)}` : "");
// how far from the goal: mate distance (tablebase) or −score (engine); smaller = faster
const dist = m => (m.dtm ? Math.abs(m.dtm) : m.dtz ? Math.abs(m.dtz) + 1000 : m.score != null ? -m.score : 0);
const showScore = s => (Math.abs(s) > 90000 ? `${s > 0 ? "" : "-"}#${100000 - Math.abs(s)}` : `${s > 0 ? "+" : ""}${(s / 100).toFixed(1)}`);

// ------------------------------------------------------------------ one position: every move's result
// → { exact, moves: Map(uci → { result (for the side to move), score?, san }) , best? }
async function evaluate(fen, engine, depth, wantAll) {
  const g = new Chess(fen);
  const legal = g.moves({ verbose: true });
  const san = new Map(legal.map(m => [m.from + m.to + (m.promotion || ""), m.san]));
  if (tbUsable(fen)) {
    const tb = await tablebase(fen);
    if (tb && Array.isArray(tb.moves)) {
      const moves = new Map();
      for (const m of tb.moves) moves.set(m.uci, { result: flip(tbResult(m.category)), san: m.san, dtm: m.dtm, dtz: m.dtz });
      return { exact: true, result: tbResult(tb.category), moves };
    }
  }
  // engine: the top moves (all of them when the position is small), each with its score
  const n = wantAll ? Math.min(legal.length, 4) : 1;
  const top = await engine.search(fen, { depth, multipv: n });
  const moves = new Map();
  for (const t of top) moves.set(t.move, { result: engResult(t.score), score: t.score, san: san.get(t.move) });
  return { exact: false, result: top[0] ? engResult(top[0].score) : null, moves, top };
}

/**
 * Analyse a study. study: { fen, goal: "win" | "draw", line: [uci…] } (solver, reply, solver, …)
 * → [{ ply, move, kind: "ok" | "dual" | "error" | "warn" | "unsure", exact, text }]
 */
export async function analyseStudy(study, engine, { depth = 22, log = () => {} } = {}) {
  const want = study.goal === "draw" ? "draw" : "win";
  const out = [];
  const add = (ply, move, kind, exact, text) => { out.push({ ply, move, kind, exact, text }); log(out[out.length - 1]); };
  const g = new Chess(study.fen);
  const good = r => (want === "win" ? r === "win" : r === "draw" || r === "win");

  for (let i = 0; i < study.line.length; i++) {
    const fen = g.fen();
    const uci = study.line[i];
    const solver = i % 2 === 0;
    const sanOf = new Chess(fen).move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] }).san;

    if (solver) {
      const ev = await evaluate(fen, engine, depth, true);
      let mine = ev.moves.get(uci);
      if (!mine && !ev.exact) {                         // not among the engine's top moves: search it alone
        const [t] = await engine.search(fen, { depth, moves: [uci] });
        if (t) mine = { result: engResult(t.score), score: t.score };
      }
      const tag = ev.exact ? "tablebase" : "engine";
      if (i === 0 && ev.result && ev.result !== "unsure" && ev.result !== want && !(want === "draw" && ev.result === "win"))
        add(i, sanOf, ev.exact ? "error" : "warn", ev.exact, `the start position is a ${ev.result} for the side to move, not a ${want} (${tag})`);
      if (!mine || mine.result === "unsure" || mine.result == null) {
        add(i, sanOf, "unsure", false, `${sanOf}: the engine is not sure it keeps the ${want}` + (mine ? ` (${showScore(mine.score)})` : ""));
      } else if (!good(mine.result)) {
        const better = [...ev.moves.entries()].filter(([, m]) => good(m.result)).map(([, m]) => m.san);
        add(i, sanOf, ev.exact ? "error" : "warn", ev.exact, `${sanOf} does not keep the ${want} (${mine.result}, ${tag})` + (better.length ? `; what works: ${better.join(", ")}` : ""));
      } else {
        const others = [...ev.moves.entries()].filter(([u, m]) => u !== uci && good(m.result)).map(([, m]) => m);
        // in a win, a move that wins clearly slower (more than 2 moves) is only a waste of time, not a second solution
        const slow = m => want === "win" && ev.exact && dist(m) > dist(mine) + 2;
        const duals = others.filter(m => !slow(m)), slower = others.filter(slow);
        const me = label({ ...mine, san: sanOf });
        const also = slower.length ? `; slower, only wasting time: ${slower.map(label).join(", ")}` : "";
        if (want === "draw" && mine.result === "win") add(i, sanOf, ev.exact ? "error" : "warn", ev.exact, `${sanOf} even wins: the study is a win, not a draw (${tag})`);
        else if (duals.length) add(i, sanOf, "dual", ev.exact, `${me}: also ${want === "win" ? "wins" : "draws"}: ${duals.map(label).join(", ")}${also} (${tag})`);
        else add(i, sanOf, "ok", ev.exact, `${me}: the only move${also} (${tag})`);
      }
    } else {
      // the defence: the stored reply should reach the best result the defender can get
      const ev = await evaluate(fen, engine, depth, false);
      let mine = ev.moves.get(uci);
      if (!mine && !ev.exact) {
        const [t] = await engine.search(fen, { depth, moves: [uci] });
        if (t) mine = { result: engResult(t.score), score: t.score };
      }
      const rank = r => ({ win: 3, draw: 2, unsure: 1, loss: 0 }[r] ?? 1);
      const bestDef = ev.exact
        ? [...ev.moves.values()].reduce((a, m) => (rank(m.result) > rank(a.result) ? m : a), { result: "loss" })
        : (ev.top && ev.top[0] ? { result: engResult(ev.top[0].score), san: ev.moves.get(ev.top[0].move)?.san, score: ev.top[0].score } : null);
      if (mine && bestDef && rank(bestDef.result) > rank(mine.result) && bestDef.result !== "unsure") {
        add(i, sanOf, ev.exact ? "error" : "warn", ev.exact,
          `defence: after ${bestDef.san} the defender gets a ${bestDef.result} instead of ${sanOf} (${ev.exact ? "tablebase" : "engine"}): the study may be refuted`);
      }
    }
    g.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
  }

  // the end position
  if (g.isCheckmate()) add(study.line.length, "", want === "win" ? "ok" : "error", true, want === "win" ? "ends in mate" : "ends in mate, but the goal is a draw");
  else if (g.isStalemate() || g.isDraw()) add(study.line.length, "", want === "draw" ? "ok" : "error", true, want === "draw" ? "ends in a draw (stalemate / rule)" : "ends in a draw, but the goal is a win");
  else {
    const ev = await evaluate(g.fen(), engine, depth, false);
    const r = flip(ev.result);                          // the defender is to move: flip to the solver's side
    if (r === want || (want === "draw" && r === "draw")) add(study.line.length, "", "ok", ev.exact, `end position: ${want} (${ev.exact ? "tablebase" : "engine " + (ev.top?.[0] ? showScore(-ev.top[0].score) : "")})`);
    else if (r === "unsure" || r == null) add(study.line.length, "", "unsure", false, `end position: the engine is not sure it is a ${want}` + (ev.top?.[0] ? ` (${showScore(-ev.top[0].score)})` : ""));
    else add(study.line.length, "", ev.exact ? "error" : "warn", ev.exact, `end position is a ${r} for the solver, not a ${want} (${ev.exact ? "tablebase" : "engine"})`);
  }
  return out;
}
