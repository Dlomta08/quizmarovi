/*
 * Formula sheet (formulas.html): every formula and theorem box of the theory pages, grouped area → topic group → topic.
 *   - rows come from data/formulas.json (tools/build-formulas-index.js); titles, grades and "reviewed" from data/theory.json;
 *     drafts (reviewed: false) are shown only in draft mode, like on the theory pages (TagUI.theoryDrafts)
 *   - filters: grade (?grade=8) and a search over topic and box titles (?q=...)
 *   - math is rendered like on the theory pages (TheoryLib.renderMath, KaTeX)
 *   - formulas.html?subject=physics (subjects.js): the physics sheet, from data/physics-formulas.json + data/physics-theory.json
 */
(function () {
  "use strict";

  const app = document.getElementById("app");
  const params = new URLSearchParams(location.search);
  const drafts = TagUI.theoryDrafts();
  const { subject, pageUrl } = window.QuizSite;
  const physics = subject.id === "physics";
  const GRADES = physics ? [8, 9, 10, 11] : [7, 8, 9, 10, 11];
  const AREA_ICON = {
    algebra: "fa-square-root-variable", geometry: "fa-draw-polygon", solid: "fa-cube",
    calculus: "fa-wave-square", "prob-stats": "fa-dice",
    mechanics: "fa-gear", thermal: "fa-temperature-half", electricity: "fa-bolt", magnetism: "fa-magnet",
    oscillations: "fa-wave-square", optics: "fa-eye", modern: "fa-atom",
  };

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const gradeLabel = g => `მე-${g} კლასი`;
  const getJson = url => fetch(url, { cache: "no-cache" }).then(r => (r.ok ? r.json() : Promise.reject(new Error(url + ": HTTP " + r.status))));

  Promise.all([getJson(physics ? "data/physics-theory.json" : "data/theory.json"),
               getJson(physics ? "data/physics-formulas.json" : "data/formulas.json"), TagUI.ready])
    .then(([theory, formulas, tags]) => show(theory, formulas, tags))
    .catch(e => {
      console.error(e);
      app.innerHTML = `<p class="th-empty">გვერდი ვერ ჩაიტვირთა. სცადეთ თავიდან.</p>`;
    });

  /** The box as HTML (marked + KaTeX), same pipeline as a theory page. */
  function boxHtml(row) {
    const { text, math } = TheoryLib.protectMath(row.md);
    const label = TheoryLib.BOX_LABELS[row.k] + (row.title ? " · " + esc(row.title) : "");
    const body = TheoryLib.restoreMath(marked.parse(text), math, TheoryLib.renderMath);
    return `<div class="th-box th-box--${row.k}"><div class="th-box-label">${label}</div>${body}</div>`;
  }

  function show(theory, formulas, tags) {
    marked.use({ gfm: true });
    const pages = new Map(theory.filter(r => r.reviewed || drafts).map(r => [r.id, r]));
    const byTopic = new Map();
    formulas.forEach(f => { if (pages.has(f.t)) (byTopic.get(f.t) || byTopic.set(f.t, []).get(f.t)).push(f); });

    if (physics) document.title = "ფიზიკის ფორმულები";
    let grade = parseInt(params.get("grade"), 10);
    if (!GRADES.includes(grade)) grade = 0;
    let query = (params.get("q") || "").trim();
    const subjectTab = (id, label, icon) =>
      `<a href="${id === "math" ? "formulas.html" : "formulas.html?subject=" + id}"${subject.id === id ? ' aria-current="page"' : ""}>` +
      `<i class="fas ${icon}" aria-hidden="true"></i>${label}</a>`;

    app.innerHTML = `<div class="th-index fm-page">
      <header class="th-index-head">
        <h1>ფორმულები</h1>
        <nav class="th-subjects" aria-label="საგანი">
          ${subjectTab("math", "მათემატიკა", "fa-square-root-variable")}${subjectTab("physics", "ფიზიკა", "fa-atom")}
        </nav>
        <p>${physics
          ? "ფიზიკის ყველა კანონი და ფორმულა თემების მიხედვით. თემის სახელზე დაჭერით გაიხსნება სრული თეორია."
          : "ყველა ფორმულა და თეორემა თემების მიხედვით. თემის სახელზე დაჭერით გაიხსნება სრული თეორია."}</p>
      </header>
      <div class="fm-tools">
        <label class="fm-search"><i class="fas fa-magnifying-glass" aria-hidden="true"></i>
          <input type="search" id="fmSearch" placeholder="მოძებნე თემა ან ფორმულა" value="${esc(query)}" autocomplete="off" aria-label="ძიება"></label>
        <div class="th-grades" role="group" aria-label="კლასი">
          ${[0].concat(GRADES).map(g => `<button type="button" data-grade="${g}">${g ? gradeLabel(g) : "ყველა"}</button>`).join("")}
        </div>
      </div>
      <p class="fm-count" id="fmCount" aria-live="polite"></p>
      <div id="fmList"></div>
    </div>`;
    const list = document.getElementById("fmList");
    const count = document.getElementById("fmCount");

    // a topic's HTML is made once, the first time it is shown (rendering all 300+ boxes up front is slow on phones)
    const cache = new Map();
    function topicHtml(id) {
      if (!cache.has(id)) cache.set(id, byTopic.get(id).map(boxHtml).join(""));
      return cache.get(id);
    }

    function render() {
      app.querySelectorAll(".th-grades button").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.grade === grade)));
      const q = query.toLowerCase();
      let html = "", topics = 0, boxes = 0;
      tags.area.forEach(area => {
        let areaHtml = "";
        tags.topics.filter(g => g.area === area.id).forEach(group => {
          const items = [group].concat(group.children || []).filter(t => pages.has(t.id) && byTopic.has(t.id)).map(t => {
            const row = pages.get(t.id);
            if (grade && !row.grades.includes(grade)) return "";
            const all = byTopic.get(t.id);
            // a search that matches the topic's name keeps all its boxes, otherwise only the boxes whose title matches
            const topicHit = !q || row.title.toLowerCase().includes(q);
            const hits = topicHit ? all : all.filter(f => f.title.toLowerCase().includes(q));
            if (!hits.length) return "";
            topics++; boxes += hits.length;
            const inner = hits === all ? topicHtml(t.id) : hits.map(boxHtml).join("");
            return `<section class="fm-topic" data-area="${area.id}">
              <h4><a href="${TagUI.theoryUrl(t.id) || pageUrl("theory.html", { topic: t.id })}">${esc(row.title)}</a>
                <small>${row.grades.map(g => `${g}`).join(", ")} კლ.</small></h4>${inner}</section>`;
          }).join("");
          if (items.trim()) areaHtml += `<div class="th-group"><h3>${esc(group.ka)}</h3>${items}</div>`;
        });
        if (areaHtml) {
          html += `<section class="th-area" data-area="${area.id}">
            <h2><i class="fas ${AREA_ICON[area.id] || "fa-book"}" aria-hidden="true"></i>${esc(area.ka)}</h2>${areaHtml}</section>`;
        }
      });
      list.innerHTML = html || (pages.size
        ? `<p class="th-empty">ასეთი ფორმულა ვერ მოიძებნა. სცადე სხვა სიტყვა ან კლასი.</p>`
        : `<p class="th-empty">ფორმულები მალე დაემატება.</p>`);
      count.textContent = html ? `${topics} თემა · ${boxes} ფორმულა და ${physics ? "კანონი" : "თეორემა"}` : "";
    }

    function remember() {
      const q = new URLSearchParams();
      if (physics) q.set("subject", subject.id);
      if (grade) q.set("grade", grade);
      if (query) q.set("q", query);
      history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q : ""));
    }

    app.querySelector(".th-grades").addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b) return;
      grade = +b.dataset.grade;
      remember();
      render();
    });
    let timer = 0;
    document.getElementById("fmSearch").addEventListener("input", e => {
      query = e.target.value.trim();
      clearTimeout(timer);
      timer = setTimeout(() => { remember(); render(); }, 160);
    });
    render();
    document.body.dataset.formulasReady = "1";   // for tests
  }
})();
