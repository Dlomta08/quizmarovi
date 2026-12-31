/*
 * Quiz fields contain trusted HTML interleaved with TeX. Protect comparisons
 * before the HTML parser sees them, e.g. "$a<b$" otherwise starts a tag and
 * can swallow everything up to the next ">". MathJax reads the decoded text.
 * This is for our quiz files only. Use textContent for user input.
 */
function quizHTML(value) {
  return String(value ?? "").replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g,
    math => math.replace(/</g, "&lt;"));
}

if (typeof module !== "undefined" && module.exports) module.exports = quizHTML;
