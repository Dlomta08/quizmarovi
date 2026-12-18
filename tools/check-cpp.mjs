#!/usr/bin/env node
/*
 * Compiles and runs the C++ code of the informatics pages (informatics/<topic-id>.md).
 *
 *     node tools/check-cpp.mjs                 all pages
 *     node tools/check-cpp.mjs bfs loops       only these topics
 *
 * Needs g++ or clang++ (CXX=... picks another one). Every block is compiled with -std=c++17 -Wall -Wextra, and a warning
 * counts as an error (except an unused function). What a block is, by the word after ```cpp:
 *   (nothing)   a whole program. Each ```input + ```output pair (or an ```output alone) after it, up to the next
 *               ```cpp block, is a test: the program reads the input and must print exactly that output
 *               (spaces at the ends of lines don't count), within 5 seconds. A program needs at least one test.
 *   function    functions only: compiled together with an empty main
 *   fragment    lines from inside main: compiled inside one
 *   wrong       shown as a mistake: not compiled
 * Exit code 1 if anything fails.
 */
import fs from "fs";
import os from "os";
import path from "path";
import { spawnSync } from "child_process";
import { fileURLToPath } from "url";

const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "informatics");
const CXX = process.env.CXX || "g++";
const HEAD = "#include <bits/stdc++.h>\nusing namespace std;\n";
// macOS (clang) has no <bits/stdc++.h>: this stand-in includes what it would
const STD = ("algorithm array bitset chrono climits cmath cstdint cstdio cstdlib cstring deque fstream functional iomanip iostream iterator " +
  "limits list map memory numeric optional queue random set sstream stack string tuple unordered_map unordered_set utility vector").split(" ");

const only = process.argv.slice(2);
const files = fs.readdirSync(DIR).filter(f => f.endsWith(".md") && (!only.length || only.includes(f.slice(0, -3))));
const unknown = only.filter(o => !files.includes(o + ".md"));
if (unknown.length) { console.error(`no page: ${unknown.join(", ")}`); process.exit(2); }

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "check-cpp-"));
fs.mkdirSync(path.join(tmp, "bits"));
fs.writeFileSync(path.join(tmp, "bits", "stdc++.h"), "#pragma once\n" + STD.map(h => `#include <${h}>\n`).join(""));

const clean = s => s.split("\n").map(l => l.trimEnd()).join("\n").trim();
let failed = 0, compiled = 0, tests = 0, skipped = 0;
const fail = (where, msg) => { failed++; console.log(`✗ ${where}: ${msg}`); };

function blocksOf(src) {
  const out = [];
  let open = null;
  src.split(/\r?\n/).forEach((line, i) => {
    const m = /^```(.*)$/.exec(line.trim());
    if (!m) { if (open) open.text.push(line); return; }
    if (open) { out.push({ ...open, text: open.text.join("\n") + "\n" }); open = null; return; }
    const [lang = "", mode = ""] = m[1].trim().split(/\s+/);
    open = { lang, mode, line: i + 1, text: [] };
  });
  return out;
}

try {
  for (const f of files) {
    const blocks = blocksOf(fs.readFileSync(path.join(DIR, f), "utf8"));
    blocks.forEach((b, i) => {
      if (b.lang !== "cpp") return;
      const where = `${f}:${b.line}`;
      if (!["", "function", "fragment", "wrong"].includes(b.mode)) return fail(where, `unknown kind "cpp ${b.mode}"`);
      if (b.mode === "wrong") { skipped++; return; }
      const code = b.mode === "function" ? `${HEAD}${b.text}int main() {}\n`
        : b.mode === "fragment" ? `${HEAD}int main() {\n${b.text}}\n` : b.text;
      const cpp = path.join(tmp, "a.cpp"), exe = path.join(tmp, "a.out");
      fs.writeFileSync(cpp, code);
      const c = spawnSync(CXX, ["-std=c++17", "-O2", "-Wall", "-Wextra", "-Werror", "-Wno-unused-function", "-I", tmp, cpp, "-o", exe], { encoding: "utf8" });
      if (c.error) { console.error(`cannot run ${CXX}: ${c.error.message}`); process.exit(2); }
      if (c.status !== 0) return fail(where, "does not compile\n" + c.stderr);
      compiled++;
      if (b.mode) return;

      let input = "", n = 0;
      for (const t of blocks.slice(i + 1)) {
        if (t.lang === "cpp") break;
        if (t.lang === "input") input = t.text;
        if (t.lang !== "output") continue;
        n++; tests++;
        const r = spawnSync(exe, [], { input, encoding: "utf8", timeout: 5000 });
        input = "";
        if (r.error || r.status !== 0) fail(`${f}:${t.line}`, r.error ? r.error.message : `exit code ${r.status} ${r.signal || ""}`);
        else if (clean(r.stdout) !== clean(t.text)) fail(`${f}:${t.line}`, `expected\n${t.text}but the program prints\n${r.stdout}`);
      }
      if (!n) fail(where, "a whole program needs an ```output block after it (or mark it function / fragment)");
    });
  }
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
console.log(`${files.length} pages: ${compiled} blocks compiled, ${tests} tests run, ${skipped} marked wrong · ${failed} failed`);
process.exit(failed ? 1 : 0);
