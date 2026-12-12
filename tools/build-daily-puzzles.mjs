// build-daily-puzzles.mjs — the daily games puzzles made by code: "make the number" and the sprint.
//
//   node tools/build-daily-puzzles.mjs --from 2026-12-20 --days 30
//
// Writes private/daily-puzzles-<from>-<to>.sql. Run that file once in the Supabase SQL Editor.
// The private/ folder is in .gitignore, so the file never reaches GitHub or the website: it holds the
// coming days' puzzles and their solutions. Delete it after running it (or keep it only on your computer).
// Days that already have a puzzle are left as they are (safe to run again, also over a longer range).
//
// make_number: four numbers 1–13 and a target 10–100 that the solver can make (never just their sum or
//              product); one solution goes to puzzle_answers.explanation, shown after the day closes.
// sprint:      an empty puzzle (each student's questions are made by the Edge Function) and a secret salt
//              in puzzle_answers, so the questions can't be worked out in advance from the public code.
// Uses true randomness (crypto), not the date: knowing this file doesn't tell anyone the puzzles.

import fs from "node:fs";
import path from "node:path";
import { randomInt, randomBytes } from "node:crypto";
import { fileURLToPath } from "node:url";
import { solveAll } from "../supabase/functions/play/make-number.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

// ------------------------------------------------------------------ arguments
function arg(name, fallback) {
  const i = process.argv.indexOf("--" + name);
  return i > 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}
const tbilisiToday = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tbilisi" }).format(new Date());
const from = arg("from", tbilisiToday);
const days = Number(arg("days", "30"));
if (!/^\d{4}-\d{2}-\d{2}$/.test(from) || !Number.isInteger(days) || days < 1 || days > 366) {
  console.error("usage: node tools/build-daily-puzzles.mjs --from YYYY-MM-DD --days N   (N = 1…366)");
  process.exit(1);
}
function addDays(iso, n) {
  const d = new Date(iso + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

// ------------------------------------------------------------------ make the number
const TARGET_MIN = 10, TARGET_MAX = 100;

function makeNumberPuzzle() {
  for (;;) {
    const numbers = Array.from({ length: 4 }, () => randomInt(1, 14));   // 1–13
    const sum = numbers.reduce((a, b) => a + b, 0);
    const product = numbers.reduce((a, b) => a * b, 1);
    const all = solveAll(numbers);
    const targets = [...all.keys()].filter(t => t >= TARGET_MIN && t <= TARGET_MAX && t !== sum && t !== product);
    if (targets.length < 8) continue;          // too few choices: these numbers make a dull puzzle
    const target = targets[randomInt(targets.length)];
    return { numbers, target, solution: all.get(target) };
  }
}

// ------------------------------------------------------------------ SQL
const q = s => "'" + String(s).replace(/'/g, "''") + "'";
const rows = [];       // puzzles
const keys = [];       // puzzle_answers
for (let i = 0; i < days; i++) {
  const day = addDays(from, i);
  const mn = makeNumberPuzzle();
  rows.push(`  ('make_number', ${q(day)}, ${q(JSON.stringify({ numbers: mn.numbers, target: mn.target }))}::jsonb, 'scheduled')`);
  keys.push(`  ('make_number', ${q(day)}, '{}'::jsonb, ${q(`ერთი გზა: ${mn.solution} = ${mn.target}`)})`);
  rows.push(`  ('sprint', ${q(day)}, '{}'::jsonb, 'scheduled')`);
  keys.push(`  ('sprint', ${q(day)}, ${q(JSON.stringify({ salt: randomBytes(16).toString("hex") }))}::jsonb, null)`);
}
const to = addDays(from, days - 1);

const sql = `-- Daily games puzzles ${from} … ${to}: make the number + sprint (tools/build-daily-puzzles.mjs).
-- PRIVATE: holds the coming puzzles and their solutions. Run once in the Supabase SQL Editor, then delete this file.
-- Days that already have a puzzle keep it (on conflict do nothing).

insert into public.puzzles (game_id, day, payload, status) values
${rows.join(",\n")}
on conflict (game_id, day) do nothing;

-- answers / salts, only for puzzles that don't have one yet
insert into public.puzzle_answers (puzzle_id, answer, explanation)
select p.id, k.answer, k.explanation
from (values
${keys.join(",\n")}
) as k (game_id, day, answer, explanation)
join public.puzzles p on p.game_id = k.game_id and p.day = k.day::date
on conflict (puzzle_id) do nothing;

select game_id, count(*) as days, min(day) as first_day, max(day) as last_day
from public.puzzles where game_id in ('make_number', 'sprint') group by game_id;
`;

const dir = path.join(root, "private");
fs.mkdirSync(dir, { recursive: true });
const file = path.join(dir, `daily-puzzles-${from}-${to}.sql`);
fs.writeFileSync(file, sql);
console.log(`${days} days (${from} … ${to}) → ${path.relative(root, file)}`);
console.log("Run it in the Supabase SQL Editor, then delete it. It is in .gitignore: never commit it.");
