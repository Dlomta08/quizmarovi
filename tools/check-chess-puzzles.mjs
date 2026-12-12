// check-chess-puzzles.mjs — check your chess puzzles with chess.js and turn them into SQL.
//
//   node tools/check-chess-puzzles.mjs private/chess-puzzles.txt
//
// The input is a plain text file (keep it in private/, which is in .gitignore: it holds the solutions).
// One block per day, blocks separated by an empty line; lines starting with # are comments:
//
//   day: 2026-12-20
//   fen: r5k1/5ppp/8/8/8/8/4RPPP/4R1K1 w - - 0 1
//   goal: mate2                      mate2 = mate in 2 (the computer checks every answer)
//                                    tactic = the solution line must be played exactly (any mate on the last move counts)
//   line: Re8+ Rxe8 Rxe8#            the solution: student, reply, student, … (SAN like "Qh5+" or UCI like "e2e8");
//                                    optional for mate2 (then the computer picks one), required for tactic
//   title: მოიგე ლაზიერი             optional, shown above the board (default: "მატი 2 სვლაში" / "იპოვე საუკეთესო სვლა")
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
if (!input || !fs.existsSync(input)) {
  console.error("usage: node tools/check-chess-puzzles.mjs private/chess-puzzles.txt");
  process.exit(1);
}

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
  const where = `${b.day || "(no day)"} (line ${b.at})`;
  const errors = [];
  if (b.bad) errors.push(b.bad);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(b.day || "")) errors.push(`day must be YYYY-MM-DD`);
  else if (days.has(b.day)) errors.push(`two puzzles for ${b.day}`);
  days.add(b.day);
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

  const payload = { fen: b.fen, goal, to_move: v.toMove };
  if (b.title) payload.title = b.title;
  out.push({
    day: b.day,
    payload,
    answer: { line: uci, san },
    explanation: b.note ? `${moveText}. ${b.note}` : moveText,
  });
}

if (!blocks.length) { console.error("no puzzles found in " + input); process.exit(1); }
if (failed) {
  console.error(`\n${failed} of ${blocks.length} puzzles have errors: nothing written. Fix them and run again.`);
  process.exit(1);
}

// ------------------------------------------------------------------ write the SQL
out.sort((a, b) => a.day.localeCompare(b.day));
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
