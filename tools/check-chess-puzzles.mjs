// check-chess-puzzles.mjs — check your chess puzzles with chess.js and turn them into SQL.
//
//   node tools/check-chess-puzzles.mjs private/chess-puzzles.txt [--from YYYY-MM-DD] [--engine [--depth 22]]
//
// --engine also checks every win / draw study move by move (tools/chess-engine/analyse.mjs): the start and end
// results, that each of the solver's moves is the only one that keeps the result (else a "dual"), and that
// the defender has no better reply. Up to 7 pieces the Lichess tablebase decides (exact: a problem blocks the
// SQL); bigger positions go to Stockfish 19 (its findings are warnings, close calls "unsure").
// Install Stockfish once: npm install --prefix tools/chess-engine   (about 200 MB, kept out of package.json)
//
// The input is a plain text file (keep it in private/, which is in .gitignore: it holds the solutions).
// One block per day, blocks separated by an empty line; lines starting with # are comments:
//
//   day: 2026-12-20                  optional: a fixed day; the others fill the free days from --from on, in file order
//   fen: r5k1/5ppp/8/8/8/8/4RPPP/4R1K1 w - - 0 1
//   goal: mate2                      mate2 = mate in 2 (the computer checks every answer)
//                                    win / draw = a study ("… to play and win / draw"): the line exactly
//                                    tactic = the line exactly, any other task (any mate on the last move counts)
//   line: Re8+ Rxe8 Rxe8#            the solution: student, reply, student, … (SAN like "Qh5+" or UCI like "e2e8");
//                                    optional for mate2 (then the computer picks one), required for the others
//   title: მოიგე ლაზიერი             optional, shown above the board (default from the goal)
// tools/chess-editor.html writes these blocks for you: place the pieces, play the solution, copy or download.
//   note: შავს ბოლო ხაზი სუსტი აქვს.   optional explanation, shown with the solution after the day closes
//
// Every puzzle is checked (legal FEN, a real mate in 2, the line is legal and ends with the student's move);
// warnings (several right first moves, a mate in 1) are shown but don't stop it. If anything is wrong,
// nothing is written. Otherwise it writes private/chess-puzzles-<first>-<last>.sql: run it once in the
// Supabase SQL Editor, then delete it. Days that already have a chess puzzle keep it (on conflict do nothing);
// to replace one, delete it in Supabase first.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Chess } from "chess.js";
import { makeChess } from "../supabase/functions/play/chess-puzzle.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const C = makeChess(Chess);

const input = process.argv[2];
const fi = process.argv.indexOf("--from");
const from = fi > 0 ? process.argv[fi + 1] : null;
const useEngine = process.argv.includes("--engine");
const di = process.argv.indexOf("--depth");
const depth = di > 0 ? Number(process.argv[di + 1]) : 22;
if (!input || !fs.existsSync(input) || (fi > 0 && !/^\d{4}-\d{2}-\d{2}$/.test(from || "")) || !(depth >= 6 && depth <= 40)) {
  console.error("usage: node tools/check-chess-puzzles.mjs private/chess-puzzles.txt [--from YYYY-MM-DD] [--engine [--depth 22]]");
  process.exit(1);
}
let engine = null, EA = null;
if (useEngine) {
  EA = await import("./chess-engine/analyse.mjs");
  if (!EA.installed()) {
    console.error("Stockfish is not installed. Run once: npm install --prefix tools/chess-engine");
    process.exit(1);
  }
  engine = new EA.Engine();
  console.log(`engine check on (depth ${depth}; ≤ 7 pieces: Lichess tablebase). ✓ only move · ! dual · ? unsure · ✗ error\n`);
}
const ICON = { ok: "✓", dual: "!", unsure: "?", warn: "✗", error: "✗" };

// ------------------------------------------------------------------ read the blocks
const blocks = [];
let cur = null, lineNo = 0;
for (const raw of fs.readFileSync(input, "utf8").split(/\r?\n/)) {
  lineNo++;
  const s = raw.trim();
  if (s.startsWith("#")) continue;
  if (!s) { cur = null; continue; }
  const m = s.match(/^([a-z]+)\s*:\s*(.*)$/i);
  if (!cur) { cur = { at: lineNo }; blocks.push(cur); }
  if (!m) { cur.bad = `line ${lineNo}: expected "key: value", got "${s}"`; continue; }
  cur[m[1].toLowerCase()] = m[2].trim();
}

// ------------------------------------------------------------------ check them
let failed = 0;
const days = new Set();
const out = [];
for (const b of blocks) {
  const where = `${b.day || "(next free day)"} (line ${b.at})`;
  const errors = [];
  if (b.bad) errors.push(b.bad);
  if (b.day && !/^\d{4}-\d{2}-\d{2}$/.test(b.day)) errors.push(`day must be YYYY-MM-DD`);
  else if (b.day && days.has(b.day)) errors.push(`two puzzles for ${b.day}`);
  else if (!b.day && !from) errors.push("no day: (or give --from YYYY-MM-DD)");
  if (b.day) days.add(b.day);
  const goal = (b.goal || "mate2").toLowerCase();
  const line = b.line ? b.line.replace(/\d+\.(\.\.)?/g, " ").split(/\s+/).filter(Boolean) : null;   // "1. Re8+ Rxe8 2. Rxe8#" works too

  const v = b.fen ? C.validate({ fen: b.fen, goal, line }) : { errors: ["fen is missing"], warnings: [] };
  errors.push(...v.errors);
  if (errors.length) {
    failed++;
    console.log(`✗ ${where}`);
    for (const e of errors) console.log(`    ${e}`);
    continue;
  }

  // a mate in 2 without a line: the computer's main line, so the solution has something to show
  let uci = v.line, san = v.san;
  if (!uci && goal === "mate2") {
    const key = v.keys[0];
    const r = C.checkMoves({ fen: b.fen, goal }, [key]);
    const g = new Chess(b.fen);
    uci = [key];
    if (r.kind === "good") {
      C.play(g, key); C.play(g, r.reply);
      uci.push(r.reply, C.matingMoves(g)[0]);
    }
    const g2 = new Chess(b.fen);
    san = uci.map(u => C.play(g2, u).san);
  }

  const moveText = numbered(b.fen, san);
  console.log(`✓ ${where}  ${goal}  ${moveText}`);
  for (const w of v.warnings) console.log(`    ! ${w}`);

  if (engine && (goal === "win" || goal === "draw")) {
    const t0 = Date.now();
    const report = await EA.analyseStudy({ fen: b.fen, goal, line: uci }, engine, {
      depth, log: r => console.log(`    ${ICON[r.kind]} ${r.text}${r.kind === "warn" ? " (engine: check it yourself)" : ""}`),
    });
    const exactErrors = report.filter(r => r.kind === "error").length;
    const doubts = report.filter(r => r.kind === "warn").length;
    const notes = report.filter(r => r.kind !== "ok").length;
    const verdict = exactErrors ? "✗ refuted by the tablebase"
      : doubts ? "⚠ the engine thinks this study is wrong: check the moves marked ✗ on a board"
      : notes ? "→ sound as far as known; read the notes above" : "→ sound, every move unique";
    console.log(`    ${verdict} (${Math.round((Date.now() - t0) / 1000)} s)`);
    if (exactErrors) { failed++; continue; }
  }

  const payload = { fen: b.fen, goal, to_move: v.toMove };
  if (b.title) payload.title = b.title;
  out.push({
    day: b.day,
    payload,
    answer: { line: uci, san },
    explanation: b.note ? `${moveText}. ${b.note}` : moveText,
  });
}

if (engine) engine.quit();
if (!blocks.length) { console.error("no puzzles found in " + input); process.exit(1); }
if (failed) {
  console.error(`\n${failed} of ${blocks.length} puzzles have errors: nothing written. Fix them and run again.`);
  process.exit(1);
}

// ------------------------------------------------------------------ days for the undated ones, in file order
let next = from;
for (const p of out) {
  if (p.day) continue;
  while (days.has(next)) next = addDays(next, 1);
  p.day = next;
  days.add(next);
  next = addDays(next, 1);
}

// ------------------------------------------------------------------ write the SQL
out.sort((a, b) => a.day.localeCompare(b.day));
console.log("");
for (const p of out) console.log(`${p.day}  ${p.payload.goal.padEnd(6)} ${p.payload.title || ""}`);
const q = s => "'" + String(s).replace(/'/g, "''") + "'";
const first = out[0].day, last = out[out.length - 1].day;
const sql = `-- Daily chess puzzles ${first} … ${last} (tools/check-chess-puzzles.mjs).
-- PRIVATE: holds the solutions. Run once in the Supabase SQL Editor, then delete this file.
-- Days that already have a chess puzzle keep it (on conflict do nothing).

insert into public.puzzles (game_id, day, payload, status) values
${out.map(p => `  ('chess', ${q(p.day)}, ${q(JSON.stringify(p.payload))}::jsonb, 'scheduled')`).join(",\n")}
on conflict (game_id, day) do nothing;

insert into public.puzzle_answers (puzzle_id, answer, explanation)
select p.id, k.answer, k.explanation
from (values
${out.map(p => `  (${q(p.day)}, ${q(JSON.stringify(p.answer))}::jsonb, ${q(p.explanation)})`).join(",\n")}
) as k (day, answer, explanation)
join public.puzzles p on p.game_id = 'chess' and p.day = k.day::date
on conflict (puzzle_id) do nothing;

select day, payload->>'goal' as goal, payload->>'fen' as fen
from public.puzzles where game_id = 'chess' and day between ${q(first)} and ${q(last)} order by day;
`;
const dir = path.join(root, "private");
fs.mkdirSync(dir, { recursive: true });
const file = path.join(dir, `chess-puzzles-${first}-${last}.sql`);
fs.writeFileSync(file, sql);
console.log(`\n${out.length} puzzles → ${path.relative(root, file)}`);
console.log("Run it in the Supabase SQL Editor, then delete it. It is in .gitignore: never commit it.");

function addDays(iso, n) {
  const t = new Date(iso + "T12:00:00Z");
  t.setUTCDate(t.getUTCDate() + n);
  return t.toISOString().slice(0, 10);
}

// "1. Re8+ Rxe8 2. Rxe8#", or "1... Qh4+ 2. g3 Qxg3#" when black starts
function numbered(fen, san) {
  const parts = fen.split(/\s+/);
  let n = Number(parts[5]) || 1, white = parts[1] !== "b";
  const out = [];
  san.forEach((m, i) => {
    if (white) out.push(`${n}. ${m}`);
    else { out.push(i === 0 ? `${n}... ${m}` : m); n++; }
    white = !white;
  });
  return out.join(" ");
}
