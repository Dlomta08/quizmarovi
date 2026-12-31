// Every formula of the theory pages gives well-formed MathML (what screen readers read; Firefox reports broken
// markup as errors). Rendered with the site's own TheoryLib.renderMath.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import katex from "katex";
import TheoryLib from "../theory-lib.js";

globalThis.katex = katex;
const CHILDREN = { msub: 2, msup: 2, msubsup: 3, mfrac: 2, mroot: 2, munder: 2, mover: 2, munderover: 3 };

/** Elements with a fixed number of children that got another number, e.g. ["msub: 3"]. */
function malformed(html) {
  const bad = [], open = [];
  for (const math of html.match(/<math[\s\S]*?<\/math>/g) || []) {
    for (const [, close, name, selfClosing] of math.matchAll(/<(\/?)([a-z]+)[^>]*?(\/?)>/g)) {
      if (close) {
        const el = open.pop();
        if (CHILDREN[el.name] && el.children !== CHILDREN[el.name]) bad.push(`${el.name}: ${el.children}`);
      } else {
        if (open.length) open.at(-1).children++;
        if (!selfClosing) open.push({ name, children: 0 });
      }
    }
  }
  return bad;
}

test("the check itself notices KaTeX's extra child in v_{\\max}", () => {
  assert.deepEqual(malformed(katex.renderToString("v_{\\max}")), ["msub: 3"]);
});

test("every theory formula renders to well-formed MathML", () => {
  let count = 0;
  for (const dir of ["theory", "theory/physics", "informatics"]) {
    const url = new URL(`../${dir}/`, import.meta.url);
    for (const file of fs.readdirSync(url).filter(f => f.endsWith(".md"))) {
      const text = fs.readFileSync(new URL(file, url), "utf8").replace(/```[\s\S]*?```/g, "");
      for (const { tex, display } of TheoryLib.protectMath(text).math) {
        const html = TheoryLib.renderMath(tex, display);
        assert.ok(!html.includes("th-math-error"), `${dir}/${file}: ${tex}`);
        assert.deepEqual(malformed(html), [], `${dir}/${file}: ${tex}`);
        count++;
      }
    }
  }
  assert.ok(count > 1000, `only ${count} formulas found`);
});
