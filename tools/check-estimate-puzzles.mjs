// check-estimate-puzzles.mjs — check the daily estimate questions and turn them into SQL.
//
//   node tools/check-estimate-puzzles.mjs private/estimate-questions.txt --from 2026-12-20
//
// The input is a plain text file (keep it in private/, which is in .gitignore: it holds the answers).
// One block per question, blocks separated by an empty line; lines starting with # are comments:
//
//   question: რამდენჯერ ცემს ადამიანის გული ერთ დღე-ღამეში?
//   unit: დარტყმა                    shown after the number (optional)
//   answer: 100 800                  the value points are counted from (5% → 20 … factor 2 → 4)
//   clue: მოსვენებულ მდგომარეობაში გული წუთში დაახლოებით 70-ჯერ ცემს.
//   clue: ერთ საათში 60 წუთია, დღე-ღამეში 24 საათი.      clues: shown right after the student answers
//   explain: 70 × 60 × 24 = 100 800. …                    shown with the answer after midnight
//   source: …                        only for you (where the number comes from); not saved
//   day: 2026-12-24                  optional: a fixed day; the others fill the free days from --from on
//   skip: yes                        optional: leave this question out for now
//
// Every question is checked first; if any is wrong, nothing is written. Otherwise it prints the schedule and
// writes private/estimate-puzzles-<first>-<last>.sql: run it once in the Supabase SQL Editor, then delete it.
// Days that already have an estimate puzzle keep it (on conflict do nothing).

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const input = process.argv[2];
const fi = process.argv.indexOf("--from");
const from = fi > 0 ? process.argv[fi + 1] : null;
if (!input || !fs.existsSync(input) || (from && !/^\d{4}-\d{2}-\d{2}$/.test(from))) {
  console.error("usage: node tools/check-estimate-puzzles.mjs private/estimate-questions.txt --from YYYY-MM-DD");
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
  if (!cur) { cur = { at: lineNo, clue: [], bad: [] }; blocks.push(cur); }
  const m = s.match(/^([a-z]+)\s*:\s*(.*)$/i);
  if (!m) { cur.bad.push(`line ${lineNo}: expected "key: value"`); continue; }
  const k = m[1].toLowerCase(), v = m[2].trim();
  if (k === "clue") cur.clue.push(v);
  else if (["question", "unit", "answer", "explain", "source", "day", "skip"].includes(k)) {
    if (cur[k] !== undefined) cur.bad.push(`line ${lineNo}: "${k}" twice`);
    cur[k] = v;
  } else cur.bad.push(`line ${lineNo}: unknown key "${k}"`);
}

const parse = t => {
  const s = String(t || "").replace(/[\s ]/g, "").replace(",", ".");
  return /^\d*\.?\d+(e\d+)?$/i.test(s) ? Number(s) : NaN;
};

// ------------------------------------------------------------------ check them
let failed = 0;
const items = [];
for (const b of blocks) {
  if (/^(yes|да|კი)$/i.test(b.skip || "")) continue;
  const errors = [...b.bad], warnings = [];
  const value = parse(b.answer);
  if (!b.question) errors.push("question is missing");
  if (!(value > 0)) errors.push(`answer must be a positive number, got "${b.answer ?? ""}"`);
  else if (value < 0.1 || value > 1e12) warnings.push("the slider covers 0,1 … 1 ტრილიონი; students will have to type this number");
  if (!b.clue.length) errors.push("at least one clue: is needed");
  if (!b.explain) warnings.push("no explain: (the answer is shown without an explanation)");
  if (!b.unit) warnings.push("no unit:");
  if (b.day && !/^\d{4}-\d{2}-\d{2}$/.test(b.day)) errors.push("day must be YYYY-MM-DD");
  const where = `line ${b.at}: ${(b.question || "").slice(0, 60)}`;
  if (errors.length) {
    failed++;
    console.log(`✗ ${where}`);
    for (const e of errors) console.log(`    ${e}`);
    continue;
  }
  for (const w of warnings) console.log(`  ! ${where}\n      ${w}`);
  items.push({ ...b, value });
}
if (failed) {
  console.error(`\n${failed} questions have errors: nothing written. Fix them and run again.`);
  process.exit(1);
}
if (!items.length) { console.error("no questions found in " + input); process.exit(1); }

// ------------------------------------------------------------------ days
const taken = new Map();
for (const it of items) if (it.day) {
  if (taken.has(it.day)) { console.error(`two questions for ${it.day}`); process.exit(1); }
  taken.set(it.day, it);
}
const free = items.filter(it => !it.day);
if (free.length && !from) {
  console.error(`${free.length} questions have no day: give --from YYYY-MM-DD`);
  process.exit(1);
}
let d = from;
for (const it of free) {
  while (taken.has(d)) d = addDays(d, 1);
  it.day = d;
  taken.set(d, it);
  d = addDays(d, 1);
}
const out = [...taken.values()].sort((a, b) => a.day.localeCompare(b.day));

console.log("");
for (const it of out) console.log(`${it.day}  ${String(it.value).padStart(14)} ${it.unit || ""}  ${it.question}`);

// ------------------------------------------------------------------ write the SQL
const q = s => "'" + String(s).replace(/'/g, "''") + "'";
const first = out[0].day, last = out[out.length - 1].day;
const sql = `-- Daily estimate questions ${first} … ${last} (tools/check-estimate-puzzles.mjs).
-- PRIVATE: holds the answers. Run once in the Supabase SQL Editor, then delete this file.
-- Days that already have an estimate puzzle keep it (on conflict do nothing).

insert into public.puzzles (game_id, day, payload, status) values
${out.map(it => `  ('estimate', ${q(it.day)}, ${q(JSON.stringify(it.unit ? { question: it.question, unit: it.unit } : { question: it.question }))}::jsonb, 'scheduled')`).join(",\n")}
on conflict (game_id, day) do nothing;

insert into public.puzzle_answers (puzzle_id, answer, explanation)
select p.id, k.answer, k.explanation
from (values
${out.map(it => `  (${q(it.day)}, ${q(JSON.stringify({ value: it.value, clues: it.clue }))}::jsonb, ${it.explain ? q(it.explain) : "null"})`).join(",\n")}
) as k (day, answer, explanation)
join public.puzzles p on p.game_id = 'estimate' and p.day = k.day::date
on conflict (puzzle_id) do nothing;

select day, payload->>'question' as question
from public.puzzles where game_id = 'estimate' and day between ${q(first)} and ${q(last)} order by day;
`;
const dir = path.join(root, "private");
fs.mkdirSync(dir, { recursive: true });
const file = path.join(dir, `estimate-puzzles-${first}-${last}.sql`);
fs.writeFileSync(file, sql);
console.log(`\n${out.length} questions → ${path.relative(root, file)}`);
console.log("Run it in the Supabase SQL Editor, then delete it. It is in .gitignore: never commit it.");

function addDays(iso, n) {
  const t = new Date(iso + "T12:00:00Z");
  t.setUTCDate(t.getUTCDate() + n);
  return t.toISOString().slice(0, 10);
}
