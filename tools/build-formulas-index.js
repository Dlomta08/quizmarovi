#!/usr/bin/env node
/*
 * Builds data/formulas.json — the formula sheet (formulas.html): every ":::formula" and ":::theorem" box of
 * every theory page (theory/<topic-id>.md), one row each, in tags.json order:
 *   { t: topic id, k: "formula" | "theorem", title: box title or "", md: the box text with $...$ math }
 * The page joins rows with data/theory.json (title, area, grades, reviewed), so drafts stay hidden there.
 * build-quiz-index.js runs this too.
 *
 *     node tools/build-formulas-index.js
 */
const fs = require("fs");
const path = require("path");
const TheoryLib = require("../theory-lib.js");
const { topicList } = require("./build-theory-index.js");

const ROOT = path.resolve(__dirname, "..");
const KINDS = ["formula", "theorem"];

/** Puts the @@M<n>@@ placeholders back as $...$ / $$...$$ so the page can parse the box like a theory page. */
function restore(text, math) {
  return text
    .replace(/@@M(\d+)@@/g, (_, i) => (math[+i].display ? `$$${math[+i].tex}$$` : `$${math[+i].tex}$`))
    .replace(/@@D@@/g, "\\$");
}

function collect(node, out, math) {
  node.children.forEach(c => {
    if (typeof c === "string") return;
    if (KINDS.includes(c.kind)) {
      const md = c.children.filter(x => typeof x === "string").join("\n").trim();
      if (md) out.push({ k: c.kind, title: c.title, md: restore(md, math) });
    }
    collect(c, out, math);
  });
}

function build() {
  const tags = JSON.parse(fs.readFileSync(path.join(ROOT, "data/tags.json"), "utf8"));
  const rows = [];
  topicList(tags).forEach(t => {
    const file = path.join(ROOT, "theory", t.id + ".md");
    if (!fs.existsSync(file)) return;
    const doc = TheoryLib.parse(fs.readFileSync(file, "utf8"));
    const found = [];
    collect(doc.tree, found, doc.math);
    found.forEach(f => rows.push({ t: t.id, ...f }));
  });
  const json = "[\n" + rows.map(r => "  " + JSON.stringify(r)).join(",\n") + "\n]\n";
  fs.writeFileSync(path.join(ROOT, "data/formulas.json"), json, "utf8");
  return { count: rows.length, topics: new Set(rows.map(r => r.t)).size };
}

module.exports = { build };

if (require.main === module) {
  const r = build();
  console.log(`data/formulas.json: ${r.count} boxes from ${r.topics} theory pages`);
}
