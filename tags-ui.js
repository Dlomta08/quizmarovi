/*
 * Tag labels and chips, shared by quiz.html (chips under each problem) and problems.html (filters).
 * Loads data/tags.json once (data/physics-tags.json on physics pages); every label shown to users comes from its
 * Georgian "ka" field. Also loads data/theory.json (data/physics-theory.json), so each topic chip gets a "თეორია" link (book icon) when that topic has a theory page
 * (drafts only in draft mode, see theoryDrafts).
 *
 *   TagUI.ready.then(() => TagUI.renderChips(container, problem))
 *   problem = { area, topics: [], difficulty, type: [], method: [] }
 */
(function () {
  "use strict";

  const state = { tags: null, topic: new Map(), labels: {}, theory: new Map() };

  /** Theory drafts (reviewed: false) are shown only locally, or after opening any page with ?drafts=1
   *  (remembered in localStorage; ?drafts=0 turns it off). */
  function theoryDrafts() {
    try {
      const q = new URLSearchParams(location.search).get("drafts");
      if (q === "1") localStorage.setItem("theory-drafts", "1");
      if (q === "0") localStorage.removeItem("theory-drafts");
      if (localStorage.getItem("theory-drafts") === "1") return true;
    } catch (e) { /* storage blocked */ }
    return /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  }

  // physics and informatics pages (subjects.js sets QUIZ_SUBJECT) use their own taxonomy and theory index;
  // informatics has theory only: no problem browser
  const physics = window.QUIZ_SUBJECT === "physics";
  const informatics = window.QUIZ_SUBJECT === "informatics";
  const DATA = informatics ? "data/informatics-" : physics ? "data/physics-" : "data/";

  // theory pages are optional: if the file is missing, chips just have no theory link
  const theoryReady = fetch(DATA + "theory.json", { cache: "no-cache" })
    .then(r => (r.ok ? r.json() : []))
    .catch(() => [])
    .then(rows => {
      const drafts = theoryDrafts();
      rows.forEach(r => { if (r.reviewed || drafts) state.theory.set(r.id, r); });
    });

  const tagsReady = fetch(DATA + "tags.json", { cache: "no-cache" })
    .then(r => (r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status))))
    .then(tags => {
      state.tags = tags;
      // topics: id -> { id, ka, area, parent, children }
      tags.topics.forEach(group => {
        state.topic.set(group.id, { id: group.id, ka: group.ka, area: group.area, parent: null,
                                    children: (group.children || []).map(c => c.id) });
        (group.children || []).forEach(c =>
          state.topic.set(c.id, { id: c.id, ka: c.ka, area: group.area, parent: group.id, children: [] }));
      });
      const map = list => Object.fromEntries(list.map(x => [String(x.id), x.ka]));
      state.labels = {
        area: map(tags.area),
        difficulty: map(tags.difficulty),
        type: map(tags.type),
        method: map(tags.method),
      };
      return tags;
    });
  const ready = Promise.all([tagsReady, theoryReady]).then(([tags]) => tags);

  /* Icons (Font Awesome) — areas color and mark topic chips; types/methods get their own icon. */
  const AREA_ICON = {
    algebra: "fa-square-root-variable", geometry: "fa-draw-polygon", solid: "fa-cube",
    calculus: "fa-wave-square", "prob-stats": "fa-dice",
    // physics
    mechanics: "fa-gear", thermal: "fa-temperature-half", electricity: "fa-bolt", magnetism: "fa-magnet",
    oscillations: "fa-wave-square", optics: "fa-eye", modern: "fa-atom",
    // informatics (levels)
    basics: "fa-code", "first-algorithms": "fa-magnifying-glass", "core-tools": "fa-layer-group", olympiad: "fa-trophy",
  };
  const TYPE_ICON = {
    compute: "fa-calculator", solve: "fa-equals", proof: "fa-scroll", word: "fa-book-open",
    construction: "fa-compass-drafting", graph: "fa-chart-line",
    formula: "fa-superscript", conceptual: "fa-lightbulb", diagram: "fa-diagram-project", experiment: "fa-flask",
  };
  const METHOD_ICON = {
    parameter: "fa-sliders", absolute: "fa-grip-lines-vertical", substitution: "fa-right-left",
    graphical: "fa-chart-area", estimation: "fa-scale-balanced", "full-square": "fa-square",
    "aux-construct": "fa-pen-ruler", coordinates: "fa-crosshairs", vectors: "fa-arrow-right-long",
    "energy-conservation": "fa-battery-half", "momentum-conservation": "fa-arrows-left-right",
    "free-body": "fa-arrows-up-down-left-right", "torque-balance": "fa-rotate", "frame-change": "fa-shuffle",
    ratio: "fa-divide", "graph-area": "fa-chart-area", "equivalent-circuit": "fa-diagram-project",
    superposition: "fa-layer-group", dimensional: "fa-ruler",
  };

  /** The area a tag belongs to (topics and areas only) — used for its color. */
  function areaOf(kind, id) {
    if (kind === "area") return String(id);
    if (kind === "topic") return state.topic.has(id) ? state.topic.get(id).area : null;
    return null;
  }

  /** Font Awesome icon class for a tag, or "" if it has none. */
  function icon(kind, id) {
    if (kind === "area" || kind === "topic") return AREA_ICON[areaOf(kind, id)] || "";
    if (kind === "type") return TYPE_ICON[id] || "";
    if (kind === "method") return METHOD_ICON[id] || "";
    return "";
  }

  /** Small visual for a tag: an icon, or 3 bars for difficulty. Returns an element or null. */
  function marker(kind, id) {
    if (kind === "difficulty") {
      const bars = document.createElement("span");
      bars.className = `tag-bars tag-bars--d${id}`;
      bars.setAttribute("aria-hidden", "true");
      bars.innerHTML = "<i></i><i></i><i></i>";
      return bars;
    }
    const cls = icon(kind, id);
    if (!cls) return null;
    const i = document.createElement("i");
    i.className = `fas ${cls} tag-icon`;
    i.setAttribute("aria-hidden", "true");
    return i;
  }

  function label(kind, id) {
    if (kind === "topic") return state.topic.has(id) ? state.topic.get(id).ka : id;
    if (kind === "grade") return Number(id) === 1 ? "1-ელი კლასი" : `მე-${id} კლასი`;
    return (state.labels[kind] || {})[String(id)] || String(id);
  }

  /** Link to the problem browser filtered by one tag (null for informatics, which has no problems). */
  function filterUrl(kind, id) {
    if (informatics) return null;
    return `problems.html?${physics ? "subject=physics&" : ""}${kind}=${encodeURIComponent(id)}`;
  }

  /** Link to the theory page of a topic of this page's subject, or null if it has none (yet).
   *  Reviewed topics have their own static page (tools/build-theory-pages.js): /theory/<id> (physics:
   *  /theory/physics/<id>) on the site, with ".html" locally (a plain static server has no clean URLs).
   *  Informatics: /informatics/<id>, drafts /informatics?topic=.
   *  Drafts stay on theory.html?topic= (with drafts=1, so vercel.json doesn't redirect them to a static page). */
  function theoryUrl(id) {
    const row = state.theory.get(id);
    if (!row) return null;
    const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
    const ext = local ? ".html" : "";
    if (informatics) return row.reviewed ? `/informatics/${encodeURIComponent(id)}${ext}`
      : `/informatics${ext}?topic=${encodeURIComponent(id)}&drafts=1`;
    if (!row.reviewed) return `theory.html?${physics ? "subject=physics&" : ""}topic=${encodeURIComponent(id)}&drafts=1`;
    return `/theory/${physics ? "physics/" : ""}${encodeURIComponent(id)}${ext}`;
  }

  /** The chips for one problem, in display order. */
  function chipsFor(p) {
    const chips = [];
    (p.topics || []).forEach(id => chips.push({ kind: "topic", id }));
    if (p.difficulty) chips.push({ kind: "difficulty", id: p.difficulty });
    (p.type || []).forEach(id => chips.push({ kind: "type", id }));
    (p.method || []).forEach(id => chips.push({ kind: "method", id }));
    return chips;
  }

  /**
   * Fills `container` with chips. By default each chip is a link to problems.html filtered by that tag;
   * pass { onClick(kind, id) } to handle clicks in the page instead (used by the problem browser),
   * or { newTab: true } to open the links in a new tab (used in quizzes).
   */
  function renderChips(container, p, opts) {
    opts = opts || {};
    container.textContent = "";
    container.classList.add("tag-chips");
    chipsFor(p).forEach(({ kind, id }) => {
      const a = document.createElement("a");
      a.className = `tag-chip tag-chip--${kind}` + (kind === "difficulty" ? ` tag-chip--d${id}` : "");
      const area = areaOf(kind, id);
      if (area) a.dataset.area = area;
      const url = filterUrl(kind, id);
      if (url) a.href = url;
      if (url && opts.newTab) { a.target = "_blank"; a.rel = "noopener"; }
      const m = marker(kind, id);
      if (m) a.appendChild(m);
      const text = document.createElement("span");
      text.textContent = label(kind, id);
      a.appendChild(text);
      a.title = { topic: "თემა", difficulty: "სირთულე", type: "ტიპი", method: "მეთოდი" }[kind] + ": " + a.textContent;
      if (opts.onClick) {
        a.addEventListener("click", e => {
          if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return; // let "open in new tab" work
          e.preventDefault();
          opts.onClick(kind, id);
        });
      }
      container.appendChild(a);
      const theory = kind === "topic" && theoryUrl(id);
      if (theory) {
        const t = document.createElement("a");
        t.className = "tag-theory";
        t.href = theory;
        if (opts.newTab) { t.target = "_blank"; t.rel = "noopener"; }
        t.title = "თეორია: " + label("topic", id);
        t.innerHTML = '<i class="fas fa-book-open" aria-hidden="true"></i> თეორია';
        container.appendChild(t);
      }
    });
    return container;
  }

  window.TagUI = { ready, label, filterUrl, theoryUrl, theoryDrafts, chipsFor, renderChips, areaOf, icon, marker, state };
})();
