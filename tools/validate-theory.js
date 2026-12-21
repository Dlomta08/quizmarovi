#!/usr/bin/env node
/*
 * Checks the theory pages (theory/<topic-id>.md) against data/tags.json and the page template.
 *
 *     node tools/validate-theory.js                  all topics (missing files are errors)
 *     node tools/validate-theory.js algebra          only one area (or several: algebra geometry)
 *     node tools/validate-theory.js quadratic-eq     only these topics / topic groups
 *     node tools/validate-theory.js --errors         hide warnings
 *     node tools/validate-theory.js --physics [mechanics|<group>|<topic-id> ...]
 *                                                    physics pages (theory/physics/, data/physics-tags.json)
 *
 *     node tools/validate-theory.js --informatics [basics|<group>|<topic-id> ...]
 *                                                    informatics pages (informatics/, data/informatics-tags.json):
 *                                                    grades: [], a "## ივარჯიშე" section with 3–6 Codeforces / CSES
 *                                                    links, known :::viz ids; missing files are only warnings
 *                                                    (the C++ code itself is checked by tools/check-cpp.mjs)
 *
 * Errors (exit code 1):
 *   - a topic in scope has no file; a file in theory/ matches no topic
 *   - front matter: missing/unknown fields, id ≠ file name, area/group not as in tags.json,
 *     grades not in 7–11, reviewed not true/false
 *   - prerequisites/next: unknown id, the topic itself, duplicates, a loop in prerequisites
 *   - sections missing or out of order, unknown "##" headings
 *   - not exactly 3 examples each with one :::solution, or 3 :::check each with one :::answer
 *   - broken ::: blocks, a stray "$", an unescaped "%" in a formula, or a formula KaTeX can't render
 * A topic with "intro": true in the taxonomy (informatics/getting-started.md) is an introduction: it chooses its own
 * headings and needs no fixed number of examples, checks or practice links.
 * Warnings: word count outside 400–900, example levels not მარტივი → საშუალო → რთული,
 *   grades different from tags.json, a prerequisite/next with no theory file yet.
 */
const fs = require("fs");
const path = require("path");
const TheoryLib = require("../theory-lib.js");
const { topicList, SUBJECTS } = require("./build-theory-index.js");

let katex = null;
try { katex = require("katex"); } catch (e) { /* optional: npm install (devDependency) */ }

const ROOT = path.resolve(__dirname, "..");
const args = process.argv.slice(2);
const onlyErrors = args.includes("--errors");
const S = args.includes("--physics") ? SUBJECTS.physics : args.includes("--informatics") ? SUBJECTS.informatics : SUBJECTS.math;
const informatics = S.id === "informatics";
const VIZ = informatics ? [...fs.readFileSync(path.join(ROOT, "informatics.js"), "utf8").matchAll(/^\s*VIZ\["([a-z0-9-]+)"\] =/gm)].map(m => m[1]) : [];
const DIR = path.join(ROOT, S.dir);
const scopeArgs = args.filter(a => !a.startsWith("--"));

const tags = JSON.parse(fs.readFileSync(path.join(ROOT, S.tags), "utf8"));
const topics = topicList(tags);
const byId = new Map(topics.map(t => [t.id, t]));
const areaIds = new Set(tags.area.map(a => a.id));
const groupIds = new Set(tags.topics.map(g => g.id));

for (const a of scopeArgs) {
  if (!areaIds.has(a) && !groupIds.has(a) && !byId.has(a)) {
    console.error(`unknown area/group/topic: ${a}`);
    process.exit(2);
  }
}
const inScope = t => !scopeArgs.length || scopeArgs.some(a => a === t.area || a === t.group || a === t.id);

const problems = {};   // file id -> { errors: [], warnings: [] }
const report = (id, kind, msg) => {
  problems[id] = problems[id] || { errors: [], warnings: [] };
  problems[id][kind].push(msg);
};
const err = (id, msg) => report(id, "errors", msg);
const warn = (id, msg) => report(id, "warnings", msg);

// ---------------------------------------------------------------- files
const files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter(f => f.endsWith(".md")) : [];
files.forEach(f => { if (!byId.has(f.slice(0, -3))) err(f, `no topic with this id in ${S.tags}`); });
const scoped = topics.filter(inScope);
// Topics taught only in grade 12 need no page: the theory covers grades 7–11.
const grade12Only = t => (t.grades || []).length > 0 && t.grades.every(g => g > 11);
const missing = scoped.filter(t => !files.includes(t.id + ".md") && !grade12Only(t));
missing.forEach(t => (informatics ? warn : err)(t.id, "theory file is missing"));

const exercises = informatics ? JSON.parse(fs.readFileSync(path.join(ROOT, "data/informatics-exercises.json"), "utf8")) : {};
for (const id of Object.keys(exercises)) {
  if (!byId.has(id)) err(id, "inline exercises have no matching topic");
}

const docs = new Map();
scoped.filter(t => files.includes(t.id + ".md")).forEach(t => {
  docs.set(t.id, TheoryLib.parse(fs.readFileSync(path.join(DIR, t.id + ".md"), "utf8")));
});
// prerequisites of every existing file, for the loop check
const prereqOf = new Map();
files.forEach(f => {
  const id = f.slice(0, -3);
  const doc = docs.get(id) || TheoryLib.parse(fs.readFileSync(path.join(DIR, f), "utf8"));
  prereqOf.set(id, Array.isArray(doc.meta.prerequisites) ? doc.meta.prerequisites : []);
});

// ---------------------------------------------------------------- per file
docs.forEach((doc, id) => {
  const t = byId.get(id), m = doc.meta;
  doc.errors.forEach(e => err(id, e));

  // front matter
  TheoryLib.FIELDS.forEach(f => { if (!(f in m)) err(id, `front matter: "${f}" is missing`); });
  Object.keys(m).forEach(f => { if (!TheoryLib.FIELDS.includes(f)) err(id, `front matter: unknown field "${f}"`); });
  if ("id" in m && m.id !== id) err(id, `id "${m.id}" ≠ file name`);
  if ("title" in m && (typeof m.title !== "string" || !m.title.trim())) err(id, "title is empty");
  if ("area" in m && m.area !== t.area) err(id, `area "${m.area}" should be "${t.area}"`);
  if ("group" in m && m.group !== t.group) err(id, `group "${m.group}" should be "${t.group}"`);
  if (Array.isArray(m.grades)) {
    if (informatics) { if (m.grades.length) err(id, "informatics pages have no grades: write grades: []"); }
    else if (!m.grades.length) err(id, "grades is empty");
    m.grades.forEach(g => { if (!Number.isInteger(g) || g < 7 || g > 11) err(id, `grade ${g} is not 7–11`); });
    if (t.grades.length && m.grades.join() !== t.grades.join()) warn(id, `grades [${m.grades}] differ from tags.json [${t.grades}]`);
  }
  if ("reviewed" in m && typeof m.reviewed !== "boolean") err(id, "reviewed must be true or false");

  ["prerequisites", "next"].forEach(f => {
    if (!Array.isArray(m[f])) return;
    const seen = new Set();
    m[f].forEach(x => {
      if (x === id) err(id, `${f}: lists the topic itself`);
      else if (!byId.has(x)) err(id, `${f}: unknown topic "${x}"`);
      else if (!files.includes(x + ".md")) warn(id, `${f}: "${x}" has no theory file yet`);
      if (seen.has(x)) err(id, `${f}: "${x}" twice`);
      seen.add(x);
    });
  });

  // sections
  const found = doc.headings;
  if (!t.intro) {
  const name = s => [s.ka].concat(s.alt || []);
  let pos = 0;
  TheoryLib.SECTIONS.forEach(s => {
    const i = found.findIndex(h => name(s).includes(h));
    if (i === -1) { if (s.required) err(id, `section "## ${s.ka}" is missing`); return; }
    if (i < pos) err(id, `section "## ${s.ka}" is out of order`);
    pos = i;
  });
  found.forEach(h => {
    if (!TheoryLib.SECTIONS.some(s => name(s).includes(h))) err(id, `unknown section "## ${h}"`);
  });
  }
  if (!informatics && found.includes("ივარჯიშე")) err(id, 'section "## ივარჯიშე" is for informatics pages only');
  if (informatics) {
    const tasks = exercises[id];
    if (!Array.isArray(tasks) || tasks.length < 2) err(id, "expected at least two inline exercises");
    else {
      const questions = new Set();
      for (const task of tasks) {
        if (typeof task?.question !== "string" || !task.question.trim() ||
            typeof task.explanation !== "string" || !task.explanation.trim() || !Number.isSafeInteger(task.answer)) {
          err(id, "each inline exercise needs a question, integer answer and explanation");
          continue;
        }
        if (questions.has(task.question.trim())) err(id, "duplicate inline question");
        questions.add(task.question.trim());
      }
    }
    const part = doc.body.split(/^##[ \t]+ივარჯიშე[ \t]*$/m)[1];
    if (t.intro) { /* no links to other sites needed */ }
    else if (part === undefined) err(id, 'section "## ივარჯიშე" is missing');
    else {
      const items = part.split(/\r?\n/).filter(l => /^- /.test(l));
      if (items.length < 3 || items.length > 6) err(id, `${items.length} practice problems (need 3–6)`);
      items.forEach(l => {
        if (!/^- \[[^\]]+\]\(https:\/\/(codeforces\.com\/problemset\/problem\/\d+\/[A-Z]\d?|cses\.fi\/problemset\/task\/\d+)\) — .{10,}/.test(l)) {
          err(id, `practice problem should be "- [Name](Codeforces or CSES link) — note": ${l.slice(0, 70)}`);
        }
      });
    }
  }
  if (new Set(found).size !== found.length) err(id, "a section heading appears twice");

  // blocks
  const top = doc.tree.children.filter(c => typeof c !== "string");
  const examples = top.filter(n => n.kind === "example");
  const checks = top.filter(n => n.kind === "check");
  const count = (n, kind) => n.children.filter(c => typeof c !== "string" && c.kind === kind).length;
  if (!t.intro && examples.length !== 3) err(id, `${examples.length} examples (need 3)`);
  if (!t.intro && checks.length !== 3) err(id, `${checks.length} self-check questions (need 3)`);
  examples.forEach(n => { if (count(n, "solution") !== 1) err(id, `example on line ${n.line} needs exactly one :::solution`); });
  checks.forEach(n => { if (count(n, "answer") !== 1) err(id, `check on line ${n.line} needs exactly one :::answer`); });
  const levels = examples.map(n => n.title);
  if (examples.length === 3 && levels.join() !== TheoryLib.LEVELS.join()) {
    warn(id, `example levels are "${levels.join(", ")}" (expected ${TheoryLib.LEVELS.join(" → ")})`);
  }
  (function walk(node, parent) {
    node.children.forEach(c => {
      if (typeof c === "string") return;
      if (c.kind === "solution" && parent !== "example") err(id, `line ${c.line}: :::solution outside an example`);
      if (c.kind === "answer" && parent !== "check") err(id, `line ${c.line}: :::answer outside a check`);
      if (["example", "check"].includes(c.kind) && node.kind !== "root") err(id, `line ${c.line}: :::${c.kind} inside another block`);
      if (c.kind === "viz") {
        if (!VIZ.includes(c.title)) err(id, `line ${c.line}: no visualization "${c.title}" in informatics.js (${VIZ.join(", ")})`);
        if (!c.children.join("\n").includes("```cpp")) err(id, `line ${c.line}: :::viz needs its C++ code inside`);
      }
      walk(c, c.kind);
    });
  })(doc.tree, "root");

  // math
  doc.text.split(/\r?\n/).forEach((l, i) => {
    if (l.includes("$")) err(id, `line ${i + 1}: unpaired "$" — ${l.trim().slice(0, 60)}`);
  });
  doc.math.forEach(({ tex, display }) => {
    let depth = 0;
    for (let k = 0; k < tex.length; k++) {
      if (tex[k] === "\\") { k++; continue; }
      if (tex[k] === "{") depth++;
      if (tex[k] === "}" && --depth < 0) break;
    }
    if (/(^|[^\\])%/.test(tex)) err(id, `unescaped "%" (a TeX comment, hides the rest): ${tex} — write \\%`);
    if (depth !== 0) err(id, `unbalanced braces: ${tex}`);
    else if (katex) {
      try { katex.renderToString(tex, { displayMode: display, throwOnError: true, strict: false }); }
      catch (e) { err(id, `KaTeX: ${e.message.replace(/^KaTeX parse error: /, "")}`); }
    }
  });

  if (!t.intro && (doc.words < 400 || doc.words > 900)) warn(id, `${doc.words} words (aim for 400–900)`);
});

// ---------------------------------------------------------------- prerequisite loops
const state = new Map();
function visit(id, trail) {
  if (state.get(id) === "done") return;
  if (state.get(id) === "open") {
    const loop = trail.slice(trail.indexOf(id)).concat(id);
    if (docs.has(id)) err(id, `prerequisites loop: ${loop.join(" → ")}`);
    return;
  }
  state.set(id, "open");
  (prereqOf.get(id) || []).forEach(p => visit(p, trail.concat(id)));
  state.set(id, "done");
}
prereqOf.forEach((_, id) => visit(id, []));

// ---------------------------------------------------------------- output
let nErr = 0, nWarn = 0;
Object.keys(problems).sort().forEach(id => {
  const { errors, warnings } = problems[id];
  nErr += errors.length;
  nWarn += warnings.length;
  if (!errors.length && (onlyErrors || !warnings.length)) return;
  console.log(id);
  errors.forEach(e => console.log("  ✗ " + e));
  if (!onlyErrors) warnings.forEach(w => console.log("  ! " + w));
});
const scopeName = (S.id === "math" ? "" : S.id + " ") + (scopeArgs.length ? scopeArgs.join(", ") : "all topics");
console.log(`\n${scopeName}: ${scoped.length} topics, ${docs.size} files checked, ${missing.length} missing` +
  ` · ${nErr} errors, ${nWarn} warnings` + (katex ? "" : " · KaTeX not installed (npm install), formulas not rendered"));
process.exit(nErr ? 1 : 0);
