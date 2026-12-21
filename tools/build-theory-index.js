#!/usr/bin/env node
/*
 * Builds the theory index of each subject — one row per theory page, in taxonomy order:
 *   math:    theory/<topic-id>.md          → data/theory.json          (topics from data/tags.json)
 *   physics: theory/physics/<topic-id>.md  → data/physics-theory.json  (topics from data/physics-tags.json)
 *   informatics: informatics/<topic-id>.md → data/informatics-theory.json (topics from data/informatics-tags.json;
 *            no problems, no grades, no formula sheet; served at /informatics and /informatics/<id>)
 *   { id, title, area, group, grades, reviewed, words, n }   (informatics also: pre = prerequisites, practice = [[name, url]…])
 * n = number of problems tagged with this topic (math: data/problems.json; physics: data/physics-problems.json,
 * multiple choice only) — the "ივარჯიშე" button and the index page show it.
 * The theory index page, the theory page and the 📖 links on problems all read this file,
 * so a theory file that isn't in it won't appear. build-quiz-index.js runs this too.
 *
 *     node tools/build-theory-index.js          (all subjects)
 */
const fs = require("fs");
const path = require("path");
const TheoryLib = require("../theory-lib.js");

const ROOT = path.resolve(__dirname, "..");

/** Where each subject's theory lives. Shared by the other theory tools (pages, formulas, validator, sitemap). */
const SUBJECTS = {
  math: {
    id: "math", tags: "data/tags.json", problems: "data/problems.json",
    dir: "theory", index: "data/theory.json", formulas: "data/formulas.json", urlPath: "/theory/",
  },
  physics: {
    id: "physics", tags: "data/physics-tags.json", problems: "data/physics-problems.json",
    dir: "theory/physics", index: "data/physics-theory.json", formulas: "data/physics-formulas.json", urlPath: "/theory/physics/",
  },
  informatics: {
    id: "informatics", tags: "data/informatics-tags.json", problems: null,
    dir: "informatics", index: "data/informatics-theory.json", formulas: null, urlPath: "/informatics/",
    // unlisted: true would hide it again (noindex, not in sitemap.xml; also INFORMATICS_LISTED in theory.js). Published December 2026.
  },
};
function subjectOf(id) {
  const s = SUBJECTS[id || "math"];
  if (!s) throw new Error(`unknown subject: ${id}`);
  return s;
}

/** Topics in tags.json order: leaf topics, plus groups without children (they are tagged directly). */
function topicList(tags) {
  const out = [];
  tags.topics.forEach(g => {
    const kids = g.children || [];
    if (!kids.length) out.push({ id: g.id, ka: g.ka, area: g.area, group: g.id, grades: g.grades || [] });
    kids.forEach(c => out.push({ id: c.id, ka: c.ka, area: g.area, group: g.id, grades: c.grades || [], ...(c.intro ? { intro: true } : {}) }));
  });
  return out;
}

/** The "- [Name](url) — note" lines of an informatics page's last section, "## ივარჯიშე": [[name, url], …]. */
function practiceLinks(body) {
  const m = /^##[ \t]+ივარჯიშე[ \t]*\r?\n([\s\S]*?)(?=^##[ \t]|(?![\s\S]))/m.exec(body);
  if (!m) return [];
  return [...m[1].matchAll(/^[-*][ \t]+\[([^\]]+)\]\((https?:[^)\s]+)\)/gm)].map(x => [x[1], x[2]]);
}

function build(subjectId) {
  const S = subjectOf(subjectId);
  const DIR = path.join(ROOT, S.dir);
  const tags = JSON.parse(fs.readFileSync(path.join(ROOT, S.tags), "utf8"));
  const exercises = S.id === "informatics" ? JSON.parse(fs.readFileSync(path.join(ROOT, "data/informatics-exercises.json"), "utf8")) : {};
  const problemsFile = S.problems && path.join(ROOT, S.problems);
  const problems = problemsFile && fs.existsSync(problemsFile) ? JSON.parse(fs.readFileSync(problemsFile, "utf8")) : [];
  const count = {};
  problems.forEach(p => (p.t || []).forEach(t => { count[t] = (count[t] || 0) + 1; }));

  const rows = [];
  topicList(tags).forEach(t => {
    const file = path.join(DIR, t.id + ".md");
    if (!fs.existsSync(file)) return;
    const doc = TheoryLib.parse(fs.readFileSync(file, "utf8"));
    const m = doc.meta;
    rows.push({
      id: t.id,
      title: m.title || t.ka,
      area: t.area,
      group: t.group,
      grades: Array.isArray(m.grades) && m.grades.length ? m.grades : t.grades,
      reviewed: m.reviewed === true,
      words: doc.words,
      n: count[t.id] || 0,
      ...(t.intro ? { intro: true } : {}),   // an introduction with its own headings (informatics/getting-started.md)
      // informatics: the prerequisites (the /informatics map draws them) and the "ივარჯიშე" links (progress on the list)
      ...(S.id === "informatics" ? { pre: Array.isArray(m.prerequisites) ? m.prerequisites : [], practice: practiceLinks(doc.body), exercises: exercises[t.id] || [] } : {}),
    });
  });
  if (S.id === "informatics") {
    const ids = new Set(rows.map(r => r.id));
    rows.forEach(r => { r.pre = r.pre.filter(p => ids.has(p)); });
  }

  const json = "[\n" + rows.map(r => "  " + JSON.stringify(r)).join(",\n") + "\n]\n";
  fs.writeFileSync(path.join(ROOT, S.index), json, "utf8");
  return { count: rows.length, reviewed: rows.filter(r => r.reviewed).length, rows };
}

module.exports = { build, topicList, SUBJECTS, subjectOf };

if (require.main === module) {
  for (const s of Object.values(SUBJECTS)) {
    const r = build(s.id);
    console.log(`${s.index}: ${r.count} pages (${r.reviewed} reviewed)`);
  }
}
