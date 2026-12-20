/*
 * Theory pages (theory.html).
 *   theory.html                     list of topics, grouped area → topic group, filterable by grade (?grade=8)
 *   theory.html?topic=<topic-id>    one topic: renders theory/<topic-id>.md (Markdown via marked, math via KaTeX)
 *   /theory/<topic-id>              the same, from the static page tools/build-theory-pages.js generates
 *                                   (sets window.THEORY_TOPIC and <base href="/">; reviewed topics only)
 *   theory.html?subject=physics     the same for physics (subjects.js): theory/physics/<id>.md, data/physics-theory.json,
 *                                   static pages /theory/physics/<id> (they set window.SITE_SUBJECT)
 *   /informatics, /informatics/<id> informatics: informatics/<id>.md, data/informatics-theory.json (informatics.html and
 *                                   the static pages set window.SITE_SUBJECT). No grades and no problems of our own:
 *                                   "ივარჯიშე" goes to the page's last section, links to Codeforces / CSES.
 *                                   informatics.js colours the C++ code and runs the :::viz pictures;
 *                                   informatics-progress.js adds solved problems (Codeforces / by hand) and the map.
 *
 * - The list of pages comes from data/theory.json (tools/build-theory-index.js), labels from data/tags.json (TagUI).
 * - Pages with "reviewed: false" are drafts: shown only locally or after opening any page with ?drafts=1
 *   (TagUI.theoryDrafts; ?drafts=0 turns it off again), always with a banner and noindex.
 * - "ივარჯიშე" opens the problem browser filtered by the topic (problems.html?topic=<id>); for physics it opens all
 *   the topic's multiple-choice problems as one practice quiz (data/physics-problems.json, QuizPractice.start).
 */
(function () {
  "use strict";

  const app = document.getElementById("app");
  const params = new URLSearchParams(location.search);
  const drafts = TagUI.theoryDrafts();
  const { subject, pageUrl } = window.QuizSite;
  const physics = subject.id === "physics";
  const informatics = subject.id === "informatics";
  const DIR = informatics ? "informatics" : physics ? "theory/physics" : "theory";
  const GRADES = informatics ? [] : physics ? [8, 9, 10, 11] : [7, 8, 9, 10, 11];
  const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);   // no clean URLs there
  // false = live at /informatics but not linked from the other pages (see also `unlisted` in tools/build-theory-index.js)
  const INFORMATICS_LISTED = false;
  const INFORMATICS = LOCAL ? "/informatics.html" : "/informatics";
  /** The topic list of this page's subject. */
  const listUrl = informatics ? INFORMATICS : pageUrl("theory.html");
  const AREA_ICON = {
    algebra: "fa-square-root-variable", geometry: "fa-draw-polygon", solid: "fa-cube",
    calculus: "fa-wave-square", "prob-stats": "fa-dice",
    mechanics: "fa-gear", thermal: "fa-temperature-half", electricity: "fa-bolt", magnetism: "fa-magnet",
    oscillations: "fa-wave-square", optics: "fa-eye", modern: "fa-atom",
    basics: "fa-code", "first-algorithms": "fa-magnifying-glass", "core-tools": "fa-layer-group", olympiad: "fa-trophy",
  };
  /** A topic's page: its static page when reviewed (TagUI.theoryUrl), else theory.html?topic= of this subject. */
  const topicHref = id => TagUI.theoryUrl(id) || pageUrl("theory.html", { topic: id });

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const gradeLabel = g => (g === 7 ? "მე-7" : `მე-${g}`) + " კლასი";

  const theoryIndex = fetch(informatics ? "data/informatics-theory.json" : physics ? "data/physics-theory.json" : "data/theory.json", { cache: "no-cache" })
    .then(r => (r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status))));

  Promise.all([theoryIndex, TagUI.ready])
    .then(([rows, tags]) => {
      const byId = new Map(rows.map(r => [r.id, r]));
      const visible = id => { const r = byId.get(id); return r && (r.reviewed || drafts) ? r : null; };
      const topic = window.THEORY_TOPIC || params.get("topic");
      if (topic) return showTopic(topic, visible, tags);
      showIndex(rows, visible, tags);
    })
    .catch(e => {
      console.error(e);
      app.innerHTML = `<p class="th-empty">გვერდი ვერ ჩაიტვირთა. სცადეთ თავიდან.</p>`;
    });

  /** Topics in tags.json order: leaf topics, and groups without children (tagged directly). */
  function topicsOf(tags) {
    const out = [];
    tags.topics.forEach(g => {
      const kids = g.children || [];
      if (!kids.length) out.push({ id: g.id, ka: g.ka, area: g.area, group: g.id, grades: g.grades || [] });
      kids.forEach(c => out.push({ id: c.id, ka: c.ka, area: g.area, group: g.id, grades: c.grades || [] }));
    });
    return out;
  }

  // ================================================================ topic list
  function showIndex(rows, visible, tags) {
    if (physics) document.title = "ფიზიკის თეორია";
    const all = topicsOf(tags);
    let grade = parseInt(params.get("grade"), 10);
    if (!GRADES.includes(grade)) grade = 0;
    // math / physics switch: each subject is its own page (TagUI loaded that subject's tags)
    const subjectTab = (id, label, icon) =>
      `<a href="${id === "math" ? "theory.html" : id === "informatics" ? INFORMATICS : "theory.html?subject=" + id}"${subject.id === id ? ' aria-current="page"' : ""}>` +
      `<i class="fas ${icon}" aria-hidden="true"></i>${label}</a>`;

    app.innerHTML = `<div class="th-index">
      <header class="th-index-head">
        <h1>თეორია</h1>
        <nav class="th-subjects" aria-label="საგანი">
          ${subjectTab("math", "მათემატიკა", "fa-square-root-variable")}${subjectTab("physics", "ფიზიკა", "fa-atom")}${informatics ? subjectTab("informatics", "ინფორმატიკა", "fa-code") : ""}
        </nav>
        <p>${informatics
          ? "C++ ნულიდან, ალგორითმები და მონაცემთა სტრუქტურები — პირველი პროგრამიდან ოლიმპიადამდე."
          : physics
          ? "კანონები, ფორმულები, ამოხსნილი ამოცანები და ხშირი შეცდომები — ფიზიკის ყველა თემა, რომელიც ქვიზებში გვხვდება."
          : "განმარტებები, ფორმულები, დამტკიცებები და ამოხსნილი მაგალითები — ყველა თემა, რომელიც ქვიზებში გვხვდება."}</p>
      </header>
      ${GRADES.length ? `<div class="th-grades" role="group" aria-label="კლასი">
        ${[0].concat(GRADES).map(g => `<button type="button" data-grade="${g}">${g ? gradeLabel(g) : "ყველა"}</button>`).join("")}
      </div>` : ""}
      <div id="thList"></div>
    </div>`;
    const list = document.getElementById("thList");
    // the informatics tab on the other subjects' lists: once INFORMATICS_LISTED and a page to show, or in draft mode
    if (!informatics) {
      fetch("data/informatics-theory.json", { cache: "no-cache" })
        .then(r => (r.ok ? r.json() : []))
        .then(all => {
          if (!all.some(r => drafts || (INFORMATICS_LISTED && r.reviewed))) return;
          app.querySelector(".th-subjects").insertAdjacentHTML("beforeend", subjectTab("informatics", "ინფორმატიკა", "fa-code"));
        })
        .catch(() => { /* no tab */ });
    }

    function render() {
      app.querySelectorAll(".th-grades button").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.grade === grade)));
      let html = "", shown = 0;
      tags.area.forEach(area => {
        let areaHtml = "";
        tags.topics.filter(g => g.area === area.id).forEach(group => {
          const items = all.filter(t => t.group === group.id).map(t => {
            const row = visible(t.id);
            const grades = row ? row.grades : t.grades;
            if (grade && !grades.includes(grade)) return "";
            if (row) {
              shown++;
              return `<li><a class="th-topic" data-area="${area.id}" data-id="${t.id}" href="${topicHref(t.id)}">
                <span>${esc(row.title)}</span>
                ${row.reviewed ? "" : `<small class="th-pill th-pill--draft">მონახაზი</small>`}
                <small>${row.n ? row.n + " ამოცანა" : ""}</small></a></li>`;
            }
            // not written yet: only listed in draft mode, so the author sees what's missing
            return drafts ? `<li><div class="th-topic is-missing" data-area="${area.id}"><span>${esc(t.ka)}</span><small>მალე</small></div></li>` : "";
          }).join("");
          if (items.trim()) areaHtml += `<div class="th-group"><h3>${esc(group.ka)}</h3><ul class="th-topics">${items}</ul></div>`;
        });
        if (areaHtml) {
          html += `<section class="th-area" id="area-${area.id}" data-area="${area.id}">
            <h2><i class="fas ${AREA_ICON[area.id] || "fa-book"}" aria-hidden="true"></i>${esc(area.ka)}</h2>${areaHtml}</section>`;
        }
      });
      list.innerHTML = shown || drafts ? html : `<p class="th-empty">თეორიის გვერდები მალე დაემატება.</p>`;
      if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
    }

    // informatics: list / map switch and progress (informatics-progress.js); it calls render() for the list view
    if (informatics && window.InfProgress) {
      window.InfProgress.mountIndex({ app, list, rows, visible, topicHref, tags, renderList: render });
      return;
    }
    if (GRADES.length) app.querySelector(".th-grades").addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b) return;
      grade = +b.dataset.grade;
      const q = new URLSearchParams(location.search);
      if (grade) q.set("grade", grade); else q.delete("grade");
      history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q : ""));
      render();
    });
    render();
  }

  // ================================================================ one topic
  function showTopic(id, visible, tags) {
    const row = /^[a-z0-9-]+$/.test(id) ? visible(id) : null;
    if (!row) {
      app.innerHTML = `<p class="th-empty">ამ თემის თეორია ჯერ არ არის. <a href="${listUrl}">ყველა თემა</a></p>`;
      return;
    }
    return fetch(`${DIR}/${id}.md`, { cache: "no-cache" })
      .then(r => (r.ok ? r.text() : Promise.reject(new Error("HTTP " + r.status))))
      .then(src => renderTopic(row, TheoryLib.parse(src), visible, tags));
  }

  const renderMath = TheoryLib.renderMath;   // shared with formulas.js (theory-lib.js)

  function renderTree(node, ctx) {
    const inner = () => node.children
      .map(c => (typeof c === "string" ? marked.parse(c) : renderTree(c, ctx))).join("");
    switch (node.kind) {
      case "root": return inner();
      case "definition": case "theorem": case "law": case "formula": case "note": case "complexity":
        return `<div class="th-box th-box--${node.kind}"><div class="th-box-label">${TheoryLib.BOX_LABELS[node.kind]}` +
          `${node.title ? " · " + esc(node.title) : ""}</div>${inner()}</div>`;
      case "viz":
        return `<div class="inf-viz" data-viz="${esc(node.title)}">${inner()}</div>`;
      case "example": {
        const n = ++ctx.example;
        return `<div class="th-example"><div class="th-example-head"><span class="th-num">${n}</span>მაგალითი ${n}` +
          `${node.title ? `<span class="th-level">${esc(node.title)}</span>` : ""}</div>${inner()}</div>`;
      }
      case "check":
        return `<div class="th-check"><span class="th-num">${++ctx.check}</span><div>${inner()}</div></div>`;
      case "solution": case "answer":
        return `<details class="th-reveal"><summary>${node.kind === "solution" ? "ამოხსნის ჩვენება" : "პასუხის ჩვენება"}</summary>` +
          `<div class="th-reveal-body">${inner()}</div></details>`;
      default: return inner();
    }
  }

  function topicChip(id, visible) {
    const row = visible(id);
    const area = TagUI.areaOf("topic", id) || "";
    if (row) return `<a class="th-chip" data-area="${area}" href="${topicHref(id)}">${esc(row.title)}</a>`;
    const problems = TagUI.filterUrl("topic", id);   // the problem browser (problems.html[?subject=physics])
    if (!problems) return `<span class="th-chip" data-area="${area}" title="თეორია ჯერ არ არის">${esc(TagUI.label("topic", id))}</span>`;
    return `<a class="th-chip" data-area="${area}" href="${problems}" title="თეორია ჯერ არ არის — ამ თემის ამოცანები">` +
      `${esc(TagUI.label("topic", id))}<i class="fas fa-magnifying-glass" aria-hidden="true"></i></a>`;
  }

  function renderTopic(row, doc, visible, tags) {
    const m = doc.meta;
    const title = m.title || row.title;
    marked.use({ gfm: true });
    if (informatics) marked.use({ renderer: { code: window.InformaticsUI.renderCode } });
    const html = TheoryLib.restoreMath(renderTree(doc.tree, { example: 0, check: 0 }), doc.math, renderMath);

    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    const hs = [...tmp.querySelectorAll("h2")];
    hs.forEach((h, i) => { h.id = "s" + (i + 1); });

    const areaLabel = TagUI.label("area", row.area);
    const groupLabel = row.group !== row.id ? TagUI.label("topic", row.group) : "";
    // math: the problem browser filtered by this topic; physics: a practice quiz of the topic's problems (see practise)
    // informatics: down to the page's own list of problems on other sites
    const linksHead = informatics ? hs.find(h => h.textContent.trim() === "ივარჯიშე") : null;
    const linkCount = linksHead ? tmp.querySelectorAll(`#${linksHead.id} ~ ul > li`).length : 0;
    if (informatics) tmp.querySelectorAll('a[href^="http"]').forEach(a => { a.target = "_blank"; a.rel = "noopener"; });
    const practice = informatics
      ? (linkCount ? `<a class="th-btn" href="${esc(location.pathname + location.search)}#${linksHead.id}"><i class="fas fa-play" aria-hidden="true"></i> ივარჯიშე · ${linkCount} ამოცანა</a>` : "")
      : !row.n
      ? `<span class="th-btn is-disabled"><i class="fas fa-hourglass-half" aria-hidden="true"></i> ამოცანები ჯერ არ არის</span>`
      : physics
        ? `<button type="button" class="th-btn" data-practice><i class="fas fa-play" aria-hidden="true"></i> ივარჯიშე · ${row.n} ამოცანა</button>`
        : `<a class="th-btn" href="${TagUI.filterUrl("topic", row.id)}"><i class="fas fa-play" aria-hidden="true"></i> ივარჯიშე · ${row.n} ამოცანა</a>`;
    const list = ids => (Array.isArray(ids) ? ids : []).filter(x => TagUI.state.topic.has(x));
    const pre = list(m.prerequisites), next = list(m.next);

    document.body.classList.add("th-topic-page");   // wide screens: contents left of the red line (theory.css)
    app.innerHTML = `<div class="th-grid">
      <aside class="th-toc" aria-label="შინაარსი"><b>შინაარსი</b>
        ${hs.map(h => `<a href="${esc(location.pathname + location.search)}#${h.id}">${esc(h.textContent)}</a>`).join("")}</aside>
      <article data-area="${row.area}">
        ${row.reviewed ? "" : `<div class="th-draft"><i class="fas fa-pen" aria-hidden="true"></i> მონახაზი — ეს გვერდი ჯერ არ არის გადამოწმებული.</div>`}
        <header class="th-head">
          <div class="th-crumbs"><a href="${listUrl}#area-${row.area}">${esc(areaLabel)}</a>
            ${groupLabel ? `<i class="fas fa-angle-right" aria-hidden="true"></i><span>${esc(groupLabel)}</span>` : ""}</div>
          <h1 class="th-title">${esc(title)}</h1>
          <div class="th-meta">${row.grades.map(g => `<span class="th-pill">${gradeLabel(g)}</span>`).join("")}${practice}</div>
        </header>
        <div class="th-content">${tmp.innerHTML}</div>
        <footer class="th-links">
          ${informatics ? "" : `<div class="th-practice"><div><b>ამოცანები ამ თემაზე</b><small>${physics
            ? "ძველი ქვიზებიდან, ამოხსნებით — ყველა ერთ ქვიზად"
            : "ძველი ქვიზებიდან, ამოხსნებით"}</small></div>${practice}</div>`}
          ${pre.length ? `<div><h3>ჯერ გაიმეორე</h3><div class="th-chips">${pre.map(x => topicChip(x, visible)).join("")}</div></div>` : ""}
          ${next.length ? `<div><h3>შემდეგი თემები</h3><div class="th-chips">${next.map(x => topicChip(x, visible)).join("")}</div></div>` : ""}
        </footer>
      </article></div>`;

    // page title, description, drafts not indexed
    // a static page (tools/build-theory-pages.js) already has its title, description and canonical in the HTML
    if (!window.THEORY_TOPIC) document.title = `${title} · ${informatics ? "ინფორმატიკა" : (physics ? "ფიზიკის " : "") + "თეორია"}`;
    const firstP = app.querySelector(".th-content p");
    if (firstP && !window.THEORY_TOPIC) {
      const d = firstP.textContent.replace(/\s+/g, " ").trim().slice(0, 160);
      document.querySelector('meta[name="description"]').content = d;
      const og = document.querySelector('meta[property="og:description"]'); if (og) og.content = d;
    }
    const ogt = document.querySelector('meta[property="og:title"]'); if (ogt && !window.THEORY_TOPIC) ogt.content = document.title;
    if (!row.reviewed) {
      const robots = document.createElement("meta");
      robots.name = "robots"; robots.content = "noindex";
      document.head.appendChild(robots);
    }

    if (informatics) window.InformaticsUI.enhance(app);
    if (informatics && window.InfProgress) window.InfProgress.enhanceTopic(app, row);

    // table of contents: highlight the section being read
    const links = [...app.querySelectorAll(".th-toc a")];
    if (links.length) {
      const heads = links.map(a => document.getElementById(a.hash.slice(1)));
      let marked = null, queued = false;
      const update = () => {
        queued = false;
        // the section whose heading last passed this line: just under the top bar, moving down to the bottom of the
        // window over the last screen, so the short last sections get their turn too
        const root = document.scrollingElement, left = root.scrollHeight - window.innerHeight - root.scrollTop;
        const line = 140 + Math.max(0, window.innerHeight - 140 - left);
        let cur = heads[0];
        heads.forEach(h => { if (h.getBoundingClientRect().top < line) cur = h; });
        if (cur === marked) return;
        marked = cur;
        links.forEach(a => {
          const on = a.hash === "#" + cur.id;
          a.classList.toggle("is-active", on);
          if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      };
      const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
      window.addEventListener("scroll", queue, { passive: true });
      window.addEventListener("resize", queue);
      update();
    }
    if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
    app.querySelectorAll("[data-practice]").forEach(b => b.addEventListener("click", () => practise(row, title, b)));
    document.body.dataset.theoryReady = "1";   // for tests
  }

  /** Physics "ივარჯიშე": every multiple-choice problem of the topic, newest first, as one practice quiz
   *  (random-quiz.html?subject=physics; answers are saved with the topic as practice_topic, like the topic map). */
  function practise(row, title, button) {
    const buttons = app.querySelectorAll("[data-practice]");
    buttons.forEach(b => { b.disabled = true; });
    fetch("data/physics-problems.json", { cache: "no-cache" })
      .then(r => (r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status))))
      .then(all => {
        const list = all.filter(p => (p.t || []).includes(row.id));
        // the way back: this page, as random-quiz.html accepts it (theory.html?… or theory/physics/<id>)
        const back = location.pathname.replace(/^\//, "") + location.search;
        return QuizPractice.start(list, { subject: "physics", topic: row.id, title, back, totalAvailable: list.length });
      })
      .catch(e => {
        console.error(e);
        buttons.forEach(b => { b.disabled = false; });
        button.insertAdjacentHTML("afterend", `<small class="th-practice-error">ამოცანები ვერ ჩაიტვირთა. სცადეთ თავიდან.</small>`);
      });
  }
})();
