/*
 * The board (board.html): a chosen problem on a sheet at the left, tools below.
 *   ?p=<grade>-<year>-<quiz>-<n>   problem (same id as QuizProgress; text from data/problems.json, answer and solution
 *                                  from the quiz file, shown only when asked). ◀ ▶ walk through the quiz and "სხვა"
 *                                  opens a picker (subject, search, grade, area, topic, unsolved); both replace ?p= in place
 *   ?p=physics-<grade>-<year>-…    a physics problem (data/physics-problems.json, data/physics-tags.json, physics-quizzes/)
 *   ?tool=draw|graph|geometry               which tool is open (default draw)
 *   - draw: endless freehand canvas (pen, eraser, 3 colours, undo; hand / two fingers / wheel to move, zoom 10–800%);
 *     strokes saved in localStorage "board:<problem id | free>"
 *   - geometry: construction board on JSXGraph (points, lines, circles, intersections, bisectors, measurements) and
 *     compass-and-straightedge tasks that check the result; nothing saved
 *   - graph: Desmos-like function list on JSXGraph (loaded the first time this tab opens): any number of lines
 *     (functions, x = c, points, "a = 1" sliders; letters become sliders), own safe parser (no eval), roots /
 *     turning points / crossings of the active line, templates and a challenge ("pass the parabola through 3 points");
 *     state in "board:graph" ({ v: 2, rows })
 * Nothing here is saved to the database: no XP, no progress.
 */
(function () {
  "use strict";

  const $ = id => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const LETTERS = ["ა", "ბ", "გ", "დ", "ე", "ვ"];
  const JSX_VERSION = "1.9.2";

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const cssVar = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const isDark = () => document.documentElement.dataset.theme === "dark";
  const store = {
    get(key) { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private window / full */ } },
  };
  const fmt = n => String(Math.round(n * 100) / 100).replace("-", "−");
  const typeset = nodes => {
    if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise(nodes).catch(() => {});
    else window.addEventListener("load", () => window.MathJax && MathJax.typesetPromise && MathJax.typesetPromise(nodes), { once: true });
  };

  // ================================================================ room link
  // room.js (board rooms, "ერთად") plugs in here: sync.room is set while the board is in a room. Each module reports
  // its own changes through sync.emit (nothing happens outside a room) and gets other people's through BoardHooks.
  const sync = { room: null, emit(type, data) { if (sync.room) sync.room.send(type, data); } };

  // ================================================================ problem
  // The problem sheet (left) shows the chosen problem; ◀ ▶ go through the same quiz and "სხვა" opens the picker.
  // Changing the problem doesn't reload the page: ?p= is replaced and the drawing switches to that problem's sheet.
  // physics ids start with "physics-" (progress.js): exec() gives [, "physics-" | undefined, grade, year, quiz, n]
  const ID_RE = /^(physics-)?(\d+)-(\d{4}-\d{2})-(\d+)-(\d+)$/;
  let problemId = ID_RE.test(params.get("p") || "") ? params.get("p") : null;
  const subjectOf = id => (id && id.startsWith("physics-") ? "physics" : "math");
  const rowId = (r, subject) => `${subject === "physics" ? "physics-" : ""}${r.g}-${r.y}-${r.q}-${r.n}`;
  const DATA = {
    math: { rows: "data/problems.json", tags: "data/tags.json", dir: "quizzes", page: "/quiz/" },
    physics: { rows: "data/physics-problems.json", tags: "data/physics-tags.json", dir: "physics-quizzes", page: "/quiz/physics/" },
  };
  const LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);   // the local server needs the .html name
  /** fn(subject) once per subject (a failed load is tried again next time). */
  const onceBy = fn => { const c = {}; return s => c[s] || (c[s] = fn(s).catch(e => { delete c[s]; throw e; })); };
  const loadRows = onceBy(s => fetch(DATA[s].rows, { cache: "no-cache" })
    .then(r => (r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status)))));
  // topic names and the area -> group -> topic tree, for the sheet's subtitle and the picker's filters
  const loadTags = onceBy(s => fetch(DATA[s].tags).then(r => (r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status))))
    .then(t => {
      const names = {}, groups = [];
      (t.topics || []).forEach(gr => {
        names[gr.id] = gr.ka;
        const leaves = gr.children && gr.children.length ? gr.children : [{ id: gr.id, ka: gr.ka }];
        leaves.forEach(c => { names[c.id] = c.ka; });
        groups.push({ ka: gr.ka, area: gr.area, leaves });
      });
      return { names, groups, areas: t.area || [] };
    }));
  const solvedState = () => store.get("problem-progress") || {};   // progress.js: { "<id>": { s: 1 | 0 } }

  const problem = (function () {
    let solLoaded = false;

    function fold(on) {
      $("bdProblem").classList.toggle("is-folded", on);
      $("bdFold").setAttribute("aria-expanded", String(!on));
      $("bdFold").title = on ? "გაშლა" : "ჩაკეცვა";
      $("bdFold").querySelector("i").className = on ? "fas fa-up-right-and-down-left-from-center" : "fas fa-minus";
    }

    /** Fades the bottom edge only while there is more text below. */
    function edge() {
      const b = $("bdProblemBody");
      b.classList.toggle("has-more", b.scrollHeight - b.scrollTop - b.clientHeight > 4);
    }

    /** remote: the change came from someone else in the room (so it isn't sent back). */
    function show(id, push, remote) {
      const was = problemId;
      problemId = id && ID_RE.test(id) ? id : null;
      if (!remote && problemId !== was) sync.emit("problem", problemId);
      if (push) {
        const q = new URLSearchParams(location.search);
        if (problemId) q.set("p", problemId); else q.delete("p");
        history.replaceState(null, "", location.pathname + "?" + q);
      }
      draw.setSheet(problemId);
      document.body.classList.toggle("has-problem", !!problemId);
      const body = $("bdProblemBody");
      body.scrollTop = 0;
      $("bdProblemSub").textContent = "";
      $("bdPickOpen").querySelector("span").textContent = problemId ? "სხვა" : "არჩევა";
      $("bdPrev").hidden = $("bdNext").hidden = !problemId;
      if (!problemId) {
        $("bdProblemTitle").textContent = "ამოცანა არ არის არჩეული";
        body.innerHTML = `<p>აირჩიე ამოცანა: ამოხსნისას აქ დაგხვდება მისი პირობა. დაფა ამოცანის გარეშეც მუშაობს.</p>` +
          `<button type="button" class="bd-pill bd-pill-main" data-pick><i class="fas fa-list" aria-hidden="true"></i> აირჩიე ამოცანა</button>`;
        fold(innerWidth <= 800);   // on a phone the board needs the room
        edge();
        return;
      }
      fold(false);
      const [, , g, y, q, n] = ID_RE.exec(problemId);
      const subject = subjectOf(problemId);
      const first = (subject === "physics" ? ["ფიზიკა"] : []).concat(y.replace("-", "/"));
      $("bdProblemTitle").textContent = `მე-${g} კლასი · ქვიზი ${q} · №${n}`;
      $("bdProblemSub").textContent = first.join(" · ");
      body.innerHTML = `<p class="bd-muted">იტვირთება...</p>`;
      Promise.all([loadRows(subject), loadTags(subject).catch(() => ({ names: {} }))])
        .then(([rows, tags]) => {
          if (rowId({ g, y, q, n }, subject) !== problemId) return;          // another problem was chosen meanwhile
          const p = rows.find(r => r.g === +g && r.y === y && r.q === +q && r.n === +n);
          if (!p) throw new Error("problem not found");
          const quiz = rows.filter(r => r.g === p.g && r.y === p.y && r.q === p.q).sort((a, b) => a.n - b.n);
          const at = quiz.indexOf(p);
          $("bdPrev").disabled = at <= 0;
          $("bdNext").disabled = at >= quiz.length - 1;
          $("bdPrev").dataset.id = at > 0 ? rowId(quiz[at - 1], subject) : "";
          $("bdNext").dataset.id = at < quiz.length - 1 ? rowId(quiz[at + 1], subject) : "";
          $("bdProblemSub").textContent = first.concat((p.t || []).map(t => tags.names[t] || t)).join(" · ");
          render(p, subject);
        })
        .catch(e => {
          if (rowId({ g, y, q, n }, subject) !== problemId) return;
          console.error(e);
          body.innerHTML = `<p>ამოცანა ვერ მოიძებნა.</p><button type="button" class="bd-pill" data-pick>სხვა ამოცანის არჩევა</button>`;
        });
    }

    function render(p, subject) {
      const body = $("bdProblemBody");
      solLoaded = false;
      body.innerHTML =
        `<div class="bd-question">${p.in ? `<div class="bd-intro">${quizHTML(p.in)}</div>` : ""}${quizHTML(p.x)}</div>` +
        (p.i ? `<button type="button" class="bd-image" data-zoom title="გადიდება"><img src="${esc(p.i)}" alt="${p.n}-ე ამოცანის ნახაზი">` +
          `<span class="bd-zoom-ic"><i class="fas fa-expand" aria-hidden="true"></i></span></button>` : "") +
        (p.o && p.o.length
          ? `<ul class="bd-options">${p.o.map((o, i) => `<li><b>${LETTERS[i] || i + 1})</b> ${quizHTML(o)}</li>`).join("")}</ul>`
          : "") +
        `<div class="bd-actions">` +
        `<button type="button" class="bd-pill" id="bdSolBtn" aria-expanded="false" aria-controls="bdSolution"><i class="fas fa-check" aria-hidden="true"></i> პასუხი და ამოხსნა</button>` +
        `<a class="bd-pill" href="${DATA[subject].page}${p.g}/${p.y}/${p.q}${LOCAL ? ".html" : ""}">ქვიზში <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i></a>` +
        `</div><div class="bd-solution-body" id="bdSolution" hidden></div>`;
      body.querySelectorAll("img").forEach(img => img.addEventListener("load", edge));
      typeset([body]);
      edge();
      $("bdSolBtn").addEventListener("click", () => toggleSolution(p, subject));
    }

    function toggleSolution(p, subject) {
      const out = $("bdSolution"), btn = $("bdSolBtn"), open = out.hidden;
      out.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      edge();
      if (!open || solLoaded) return;
      solLoaded = true;
      out.innerHTML = `<p class="bd-muted">იტვირთება...</p>`;
      QuizPractice.loadQuizScript(`${DATA[subject].dir}/class-${p.g}/${p.y}/quiz-${p.q}.js`).then(list => {
        const src = list && list[p.n - 1];
        if (!src) { out.innerHTML = `<p>ამოხსნა ვერ ჩაიტვირთა.</p>`; return; }
        const right = [].concat(src.correct).filter(i => Number.isInteger(i) && p.o && p.o[i] !== undefined);
        out.innerHTML =
          (right.length ? `<p><strong>სწორი პასუხი:</strong> ${right.map(i => `${LETTERS[i]}) ${quizHTML(p.o[i])}`).join("; ")}</p>` : "") +
          (src.solution ? `<div>${quizHTML(src.solution)}</div>` : right.length ? "" : `<p>ამ ამოცანას ამოხსნა არ აქვს.</p>`);
        typeset([out]);
        setTimeout(() => { out.scrollIntoView({ block: "nearest", behavior: "smooth" }); edge(); }, 60);
      }).catch(() => { out.innerHTML = `<p>ამოხსნა ვერ ჩაიტვირთა.</p>`; });
    }

    function zoom(src) {
      const z = $("bdZoom");
      z.querySelector("img").src = src;
      z.hidden = false;
      z.focus();
    }

    function bind() {
      $("bdFold").addEventListener("click", () => fold(!$("bdProblem").classList.contains("is-folded")));
      $("bdPrev").addEventListener("click", e => { if (e.currentTarget.dataset.id) show(e.currentTarget.dataset.id, true); });
      $("bdNext").addEventListener("click", e => { if (e.currentTarget.dataset.id) show(e.currentTarget.dataset.id, true); });
      $("bdPickOpen").addEventListener("click", e => picker.open(e.currentTarget));
      $("bdProblemBody").addEventListener("scroll", edge, { passive: true });
      $("bdProblemBody").addEventListener("click", e => {
        if (e.target.closest("[data-pick]")) picker.open(e.target.closest("[data-pick]"));
        const z = e.target.closest("[data-zoom]");
        if (z) zoom(z.querySelector("img").src);
      });
      const unzoom = () => { $("bdZoom").hidden = true; };
      $("bdZoom").addEventListener("click", unzoom);
      $("bdZoom").addEventListener("keydown", e => { if (e.key === "Escape" || e.key === "Enter") unzoom(); });
      window.addEventListener("resize", edge);
    }

    return { start() { bind(); show(problemId, false); }, show };
  })();

  // ================================================================ problem picker
  const picker = (function () {
    const PAGE = 40;
    let rows = [], tags = null, opener = null, shown = PAGE, bound = false;
    let subject = "math";        // the picker's subject (math / physics switch); rows and tags are that subject's
    const sorted = {};           // subject -> its rows, sorted and with search text
    const f = { q: "", grade: 0, area: "", topic: "", unsolved: false };
    const plain = s => quizHTML(s).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    const norm = s => plain(s).toLowerCase().replace(/[\\${}]/g, "");

    function fillTopics() {
      const groups = tags.groups.filter(g => !f.area || g.area === f.area);
      $("bdPickTopic").innerHTML = `<option value="">ყველა თემა</option>` + groups.map(g =>
        `<optgroup label="${esc(g.ka)}">${g.leaves.map(l => `<option value="${esc(l.id)}">${esc(l.ka)}</option>`).join("")}</optgroup>`).join("");
      if (f.topic && !groups.some(g => g.leaves.some(l => l.id === f.topic))) f.topic = "";
      $("bdPickTopic").value = f.topic;
    }

    function matches() {
      const q = norm(f.q), num = /^\d+$/.test(q) ? +q : 0, done = f.unsolved ? solvedState() : null;
      return rows.filter(r =>
        (!f.grade || r.g === f.grade) && (!f.area || r.a === f.area) && (!f.topic || (r.t || []).includes(f.topic)) &&
        (!done || !(done[rowId(r, subject)] && done[rowId(r, subject)].s)) &&
        (!q || (num && r.n === num) || r._s.includes(q)));
    }

    function renderList() {
      const list = matches(), state = solvedState(), box = $("bdPickList");
      $("bdPickCount").textContent = list.length ? `ნაპოვნია ${list.length} ამოცანა` : "";
      if (!list.length) { box.innerHTML = `<p class="bd-pick-empty">ასეთი ამოცანა ვერ ვიპოვე. სცადე სხვა ფილტრი.</p>`; return; }
      box.innerHTML = list.slice(0, shown).map(r => {
        const id = rowId(r, subject), s = state[id];
        const dot = s ? `<span class="bd-st ${s.s ? "is-right" : "is-wrong"}" title="${s.s ? "ამოხსნილი" : "შეცდომით"}"></span>` : "";
        return `<button type="button" class="bd-prow${id === problemId ? " is-current" : ""}" data-id="${id}">` +
          `<span class="m">${dot}მე-${r.g} კლ. · ${r.y.replace("-", "/")} · ქვიზი ${r.q} · №${r.n}</span>` +
          `<span class="tg">${esc((r.t || []).map(t => tags.names[t] || t).join(", "))}</span>` +
          `<span class="x">${plain(r.x || r.in || "ამოცანა ნახაზზე")}</span></button>`;
      }).join("") + (list.length > shown ? `<button type="button" class="bd-pill bd-more" data-more>მეტის ჩვენება (${list.length - shown})</button>` : "");
      typeset([box]);
    }
    const update = () => { shown = PAGE; renderList(); $("bdPickList").scrollTop = 0; };

    function setGrade(g) {
      f.grade = f.grade === g ? 0 : g;
      $("bdPickGrades").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.g === f.grade)));
      update();
    }

    function close() {
      $("bdPick").hidden = $("bdPickScrim").hidden = true;
      if (opener && document.contains(opener)) opener.focus();
    }

    function bind() {
      bound = true;
      $("bdPickClose").addEventListener("click", close);
      $("bdPickScrim").addEventListener("click", close);
      $("bdPickQ").addEventListener("input", e => { f.q = e.target.value; update(); });
      $("bdPickGrades").addEventListener("click", e => { const b = e.target.closest("button"); if (b) setGrade(+b.dataset.g); });
      $("bdPickArea").addEventListener("change", e => { f.area = e.target.value; fillTopics(); update(); });
      $("bdPickTopic").addEventListener("change", e => { f.topic = e.target.value; update(); });
      $("bdPickSubject").addEventListener("click", e => {
        const b = e.target.closest("button");
        if (b && b.dataset.s !== subject) useSubject(b.dataset.s).then(ok => { if (ok) update(); })
          .catch(err => { console.error(err); $("bdPickList").innerHTML = `<p class="bd-pick-empty">ამოცანები ვერ ჩაიტვირთა.</p>`; });
      });
      $("bdPickNew").addEventListener("click", e => { f.unsolved = !f.unsolved; e.currentTarget.setAttribute("aria-pressed", String(f.unsolved)); update(); });
      $("bdPickList").addEventListener("click", e => {
        if (e.target.closest("[data-more]")) { shown += PAGE; renderList(); return; }
        const row = e.target.closest(".bd-prow");
        if (!row) return;
        close();
        problem.show(row.dataset.id, true);
      });
      // ↑ ↓ move through the list (also from the search box), Escape closes, Tab stays inside the dialog
      $("bdPick").addEventListener("keydown", e => {
        if (e.key === "Escape") { e.preventDefault(); close(); return; }
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          const items = [...$("bdPickList").querySelectorAll(".bd-prow")];
          if (!items.length || (e.target.tagName === "SELECT")) return;
          e.preventDefault();
          const i = items.indexOf(document.activeElement);
          const next = e.key === "ArrowDown" ? items[Math.min(i + 1, items.length - 1)] : i <= 0 ? $("bdPickQ") : items[i - 1];
          next.focus();
          if (next !== $("bdPickQ")) next.scrollIntoView({ block: "nearest" });
        }
        if (e.key === "Tab") {
          const all = [...$("bdPick").querySelectorAll("button, input, select")].filter(el => el.offsetParent);
          const first = all[0], last = all[all.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      });
    }

    /** Switches the picker to a subject: loads its rows and tags, resets the filters. Resolves false if
     *  another subject was chosen meanwhile. */
    function useSubject(s) {
      subject = s;
      $("bdPickSubject").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.s === s)));
      $("bdPickList").innerHTML = `<p class="bd-pick-empty">იტვირთება...</p>`;
      return Promise.all([loadRows(s), loadTags(s)]).then(([r, t]) => {
        if (subject !== s) return false;
        if (!sorted[s]) {
          sorted[s] = r.slice().sort((a, b) => a.g - b.g || b.y.localeCompare(a.y) || a.q - b.q || a.n - b.n);
          sorted[s].forEach(x => { x._s = norm((x.in || "") + " " + x.x); });
        }
        rows = sorted[s];
        tags = t;
        f.grade = 0; f.area = ""; f.topic = "";
        $("bdPickGrades").innerHTML = [...new Set(rows.map(x => x.g))].sort((a, b) => a - b)
          .map(g => `<button type="button" class="bd-chip" data-g="${g}" aria-pressed="false">${g}</button>`).join("");
        $("bdPickArea").innerHTML = `<option value="">ყველა განხრა</option>` + t.areas.map(a => `<option value="${esc(a.id)}">${esc(a.ka)}</option>`).join("");
        fillTopics();
        return true;
      });
    }

    function open(from) {
      opener = from || null;
      $("bdPick").hidden = $("bdPickScrim").hidden = false;
      $("bdPickList").innerHTML = `<p class="bd-pick-empty">იტვირთება...</p>`;
      if (!bound) bind();
      // the current problem's subject (or the one chosen last time)
      const want = problemId ? subjectOf(problemId) : subject;
      const ready = want !== subject || !rows.length ? useSubject(want) : Promise.resolve(true);
      ready.then(ok => {
        if (!ok) return;
        // start from the current problem's grade
        const cur = problemId && subjectOf(problemId) === subject && ID_RE.exec(problemId);
        if (cur && !f.grade) setGrade(+cur[2]); else update();
        const at = $("bdPickList").querySelector(".is-current");
        if (at) at.scrollIntoView({ block: "center" });
      }).catch(e => { console.error(e); $("bdPickList").innerHTML = `<p class="bd-pick-empty">ამოცანები ვერ ჩაიტვირთა.</p>`; });
      setTimeout(() => $("bdPickQ").focus(), 30);
    }

    return { open };
  })();

  // ================================================================ tabs
  const tools = { draw: false, graph: false, geometry: false };   // which tool has been started
  const PANELS = { draw: "panelDraw", graph: "panelGraph", geometry: "panelGeo" };

  /** JSXGraph (function lab and geometry builder share it): loaded once, the first time a tab needs it. */
  let jsxLoading = null;
  function loadJSX() {
    if (window.JXG && JXG.JSXGraph) return Promise.resolve();
    if (jsxLoading) return jsxLoading;
    jsxLoading = new Promise((resolve, reject) => {
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = `https://cdn.jsdelivr.net/npm/jsxgraph@${JSX_VERSION}/distrib/jsxgraph.css`;
      document.head.appendChild(css);
      const s = document.createElement("script");
      s.src = `https://cdn.jsdelivr.net/npm/jsxgraph@${JSX_VERSION}/distrib/jsxgraphcore.js`;
      s.onload = resolve;
      s.onerror = () => { jsxLoading = null; reject(new Error("JSXGraph failed to load")); };
      document.head.appendChild(s);
    });
    return jsxLoading;
  }

  function openTool(name, push) {
    if (!(name in tools)) name = "draw";
    document.querySelectorAll(".bd-tabs [role=tab]").forEach(t => {
      const on = t.dataset.tool === name;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
    });
    Object.entries(PANELS).forEach(([tool, id]) => { $(id).hidden = tool !== name; });
    if (push) {
      const q = new URLSearchParams(location.search);
      q.set("tool", name);
      history.replaceState(null, "", location.pathname + "?" + q);
    }
    ({ draw, graph, geometry })[name].start();
  }
  document.querySelector(".bd-tabs").addEventListener("click", e => {
    const t = e.target.closest("[role=tab]");
    if (t) openTool(t.dataset.tool, true);
  });
  document.querySelector(".bd-tabs").addEventListener("keydown", e => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const names = Object.keys(tools);
    const cur = names.indexOf(document.querySelector(".bd-tabs [aria-selected=true]").dataset.tool);
    const next = names[(cur + (e.key === "ArrowRight" ? 1 : names.length - 1)) % names.length];
    openTool(next, true);
    document.querySelector(`.bd-tabs [data-tool=${next}]`).focus();
  });

  // Ctrl/Cmd+Z undoes the last step of the open tool (the drawing or the geometry construction).
  // e.code, not e.key: on a Georgian keyboard layout the Z key gives a Georgian letter.
  document.addEventListener("keydown", e => {
    if (e.code !== "KeyZ" || !(e.ctrlKey || e.metaKey) || e.shiftKey || e.altKey) return;
    if (e.target.closest && e.target.closest("input, textarea, select, [contenteditable]")) return;
    const sel = document.querySelector(".bd-tabs [aria-selected=true]");
    const id = sel && ({ draw: "drawUndo", geometry: "geoUndo", graph: "gUndo" })[sel.dataset.tool];
    const el = id && document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.click();
  });

  // ================================================================ drawing
  const draw = (function () {
    let KEY = "board:" + (problemId || "free");
    const sheet = () => KEY.slice(6);                // "free" or the problem id
    const COLORS = { k: () => cssVar("--text-primary"), r: () => (isDark() ? "#ff7a6b" : "#d23a2c"), b: () => cssVar("--primary-color") };
    let canvas, ctx, W = 0, H = 0;
    // stroke = { id, c: colour key, w: 1|2, p: [x, y, x, y...] }, x and y in units of the canvas width (at zoom 1).
    // Every change is a step { add: [strokes], remove: [strokes] }; "undo" applies the opposite of my last step,
    // so in a room it never takes back somebody else's strokes.
    let strokes = [], history = [];
    let tool = "pen", color = "k", thick = false, current = null, saveTimer = 0;
    const others = new Map();                         // strokes other people are drawing right now: id -> { s, t }

    // The board is endless: the view is the point at the canvas's top-left corner (same units as the strokes)
    // and a zoom. Each person in a room has their own view; each sheet keeps its view while the page is open.
    const ZMIN = 0.1, ZMAX = 8, GRID = 28;
    let view = { x: 0, y: 0, z: 1 };
    const views = new Map();
    const sx = x => (x - view.x) * W * view.z, sy = y => (y - view.y) * W * view.z;

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint();
    }

    function paintStroke(s) {
      ctx.strokeStyle = ctx.fillStyle = (COLORS[s.c] || COLORS.k)();
      ctx.lineWidth = (s.w === 2 ? 5 : 2.5) * view.z;
      ctx.lineCap = ctx.lineJoin = "round";
      const p = s.p;
      if (p.length < 4) { ctx.beginPath(); ctx.arc(sx(p[0]), sy(p[1]), ctx.lineWidth / 2, 0, 7); ctx.fill(); return; }
      ctx.beginPath();
      ctx.moveTo(sx(p[0]), sy(p[1]));
      for (let i = 2; i < p.length - 2; i += 2) {    // smooth: curve through the midpoints
        ctx.quadraticCurveTo(sx(p[i]), sy(p[i + 1]), sx((p[i] + p[i + 2]) / 2), sy((p[i + 1] + p[i + 3]) / 2));
      }
      ctx.lineTo(sx(p[p.length - 2]), sy(p[p.length - 1]));
      ctx.stroke();
    }
    function paint() {
      if (!ctx) return;
      ctx.clearRect(0, 0, W, H);
      strokes.forEach(paintStroke);
      others.forEach(o => paintStroke(o.s));
      if (current && !current.erasing) paintStroke(current);
      // the squared paper moves and zooms with the drawing (its period doubles or halves to stay readable)
      let g = GRID * view.z;
      while (g < 14) g *= 2;
      while (g > 56) g /= 2;
      const mod = v => ((v % g) + g) % g;
      canvas.style.backgroundSize = `${g}px ${g}px`;
      canvas.style.backgroundPosition = `${mod(-view.x * W * view.z)}px ${mod(-view.y * W * view.z)}px`;
      const lab = $("drawZoom");
      if (lab) lab.textContent = Math.round(view.z * 100) + "%";
    }

    /** Zooms by factor f keeping the canvas point (px, py) in place. */
    function zoomAt(f, px, py) {
      const z = Math.min(ZMAX, Math.max(ZMIN, view.z * f));
      const wx = view.x + px / (W * view.z), wy = view.y + py / (W * view.z);
      view = { x: wx - px / (W * z), y: wy - py / (W * z), z };
      paint();
    }
    function panBy(dx, dy) {                          // in screen pixels
      view.x -= dx / (W * view.z); view.y -= dy / (W * view.z);
      paint();
    }
    /** Shows the whole drawing (never bigger than 100%), or the starting place when the sheet is empty. */
    function fit() {
      const all = strokes.concat([...others.values()].map(o => o.s));
      if (!all.length) { view = { x: 0, y: 0, z: 1 }; paint(); return; }
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      all.forEach(s => { for (let i = 0; i < s.p.length; i += 2) {
        x0 = Math.min(x0, s.p[i]); x1 = Math.max(x1, s.p[i]); y0 = Math.min(y0, s.p[i + 1]); y1 = Math.max(y1, s.p[i + 1]);
      } });
      const pad = 80;
      const z = Math.min(1, Math.max(ZMIN, Math.min((W - 2 * pad) / ((x1 - x0) * W || 1), (H - 2 * pad) / ((y1 - y0) * W || 1))));
      view = { x: (x0 + x1) / 2 - W / 2 / (W * z), y: (y0 + y1) / 2 - H / 2 / (W * z), z };
      paint();
    }

    function flushDrawing() {
      if (!saveTimer) return;
      clearTimeout(saveTimer);
      saveTimer = 0;
      if (!sync.room && JSON.stringify(strokes).length < 400000) store.set(KEY, strokes);
    }

    function save() {
      if (sync.room) return;                          // a room's drawing is saved by the room, not on this device
      clearTimeout(saveTimer);
      saveTimer = setTimeout(flushDrawing, 300);
    }

    // Navigation or a suspended tab can interrupt the pending save.
    window.addEventListener("pagehide", flushDrawing);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) flushDrawing();
    });

    /** Applies a step to the list; returns it with only what really changed (for undo and the room). */
    function apply(add, remove) {
      const rm = new Set(remove.map(s => s.id)), have = new Set(strokes.map(s => s.id));
      const removed = strokes.filter(s => rm.has(s.id));
      const added = add.filter(s => !have.has(s.id) || rm.has(s.id));
      const addIds = new Set(added.map(s => s.id));
      strokes = strokes.filter(s => !rm.has(s.id) && !addIds.has(s.id)).concat(added);
      added.forEach(s => others.delete(s.id));
      return { add: added, remove: removed };
    }
    function change(add, remove) {                    // a step of mine
      const step = apply(add, remove);
      if (!step.add.length && !step.remove.length) return;
      history.push(step);
      if (history.length > 60) history.shift();
      paint(); save();
      sync.emit("draw", { sheet: sheet(), add: step.add, remove: step.remove.map(s => s.id) });
    }
    function undo() {
      const step = history.pop();
      if (!step) return;
      const back = apply(step.remove, step.add);
      paint(); save();
      sync.emit("draw", { sheet: sheet(), add: back.add, remove: back.remove.map(s => s.id) });
    }

    const local = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const at = e => { const [px, py] = local(e); return [view.x + px / (W * view.z), view.y + py / (W * view.z)]; };
    const round = v => Math.round(v * 1e5) / 1e5;
    function eraseAt(x, y) {
      const r = 12 / (W * view.z);
      const hit = strokes.filter(s => {
        for (let i = 0; i < s.p.length; i += 2) if (Math.hypot(s.p[i] - x, s.p[i + 1] - y) < r) return true;
        return false;
      });
      if (hit.length) change([], hit);
    }
    const newId = () => Math.random().toString(36).slice(2, 10);
    let inkTimer = 0;
    function shareInk() {                             // the stroke I'm drawing, for the others to see as it grows
      if (!sync.room || inkTimer || !current || current.erasing) return;
      inkTimer = setTimeout(() => {
        inkTimer = 0;
        if (current && !current.erasing) sync.emit("ink", { sheet: sheet(), s: current });
      }, 100);
    }

    function bind() {
      // pointers on the canvas; two of them (fingers) move and zoom the board, and so does the hand tool,
      // the middle mouse button or Space + drag
      const pts = new Map();
      let pan = null;                                 // { x, y } last point of a one-pointer pan
      let pinch = null;                               // { d, mx, my } last distance and midpoint of two fingers
      let space = false;
      const setGrab = on => { canvas.dataset.grab = on ? "1" : ""; };

      canvas.addEventListener("pointerdown", e => {
        if (e.button > 1) return;
        canvas.setPointerCapture(e.pointerId);
        pts.set(e.pointerId, local(e));
        if (pts.size === 2) {                         // a second finger: drop the stroke just begun and pinch instead
          if (current && !current.erasing) { current = null; paint(); }
          current = null; pan = null;
          const [a, b] = [...pts.values()];
          pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), mx: (a[0] + b[0]) / 2, my: (a[1] + b[1]) / 2 };
          return;
        }
        if (pts.size > 2 || pinch) return;
        if (tool === "hand" || e.button === 1 || space) { pan = { x: e.clientX, y: e.clientY }; setGrab(true); e.preventDefault(); return; }
        const [x, y] = at(e);
        if (tool === "eraser") { current = { erasing: true }; eraseAt(x, y); return; }
        current = { id: newId(), c: color, w: thick ? 2 : 1, p: [round(x), round(y)] };
        paint();
      });
      canvas.addEventListener("pointermove", e => {
        if (pts.has(e.pointerId)) pts.set(e.pointerId, local(e));
        if (pinch && pts.size >= 2) {
          const [a, b] = [...pts.values()];
          const d = Math.hypot(a[0] - b[0], a[1] - b[1]), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
          panBy(mx - pinch.mx, my - pinch.my);
          if (pinch.d > 0) zoomAt(d / pinch.d, mx, my);
          pinch = { d, mx, my };
          return;
        }
        if (pan) { panBy(e.clientX - pan.x, e.clientY - pan.y); pan = { x: e.clientX, y: e.clientY }; return; }
        const [x, y] = at(e);
        sync.emit("cursor", { sheet: sheet(), x, y });
        if (!current) return;
        if (current.erasing) { eraseAt(x, y); return; }
        const p = current.p;
        if (Math.hypot(x - p[p.length - 2], y - p[p.length - 1]) * W * view.z < 1.5) return;
        p.push(round(x), round(y));
        paint();
        shareInk();
      });
      const end = e => {
        pts.delete(e.pointerId);
        if (pinch) { if (!pts.size) pinch = null; return; }   // no drawing until every finger is up
        if (pan) { pan = null; setGrab(false); return; }
        if (!current) return;
        const s = current;
        current = null;
        if (!s.erasing) change([s], []);
      };
      canvas.addEventListener("pointerup", end);
      canvas.addEventListener("pointercancel", end);
      canvas.addEventListener("pointerleave", () => sync.emit("cursor", { sheet: sheet(), x: null }));

      // wheel / touchpad: scroll moves the board, Ctrl + wheel and a touchpad pinch zoom
      canvas.addEventListener("wheel", e => {
        e.preventDefault();
        const k = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? H : 1;
        const [px, py] = local(e);
        if (e.ctrlKey || e.metaKey) { zoomAt(Math.exp(-e.deltaY * k * 0.0025), px, py); return; }
        if (e.shiftKey && !e.deltaX) panBy(-e.deltaY * k, 0);
        else panBy(-e.deltaX * k, -e.deltaY * k);
      }, { passive: false });
      canvas.addEventListener("mousedown", e => { if (e.button === 1) e.preventDefault(); });   // no autoscroll
      // Space on a focused button still presses it
      const typing = e => e.target.closest && e.target.closest("input, textarea, select, button, a, summary, [contenteditable]");
      document.addEventListener("keydown", e => {
        if (e.code !== "Space" || typing(e) || $("panelDraw").hidden) return;
        e.preventDefault();
        if (!space) { space = true; canvas.dataset.space = "1"; }
      });
      document.addEventListener("keyup", e => { if (e.code === "Space") { space = false; canvas.dataset.space = ""; } });
      window.addEventListener("blur", () => { space = false; canvas.dataset.space = ""; });

      const bar = document.querySelector("#panelDraw .bd-bar");
      const press = (btn, on) => btn.setAttribute("aria-pressed", String(on));
      bar.addEventListener("click", e => {
        const b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.draw) {
          tool = b.dataset.draw;
          bar.querySelectorAll("[data-draw]").forEach(x => press(x, x === b));
          canvas.dataset.tool = tool;
        } else if (b.dataset.color) {
          color = b.dataset.color; tool = "pen"; canvas.dataset.tool = tool;
          bar.querySelectorAll("[data-color]").forEach(x => press(x, x === b));
          bar.querySelectorAll("[data-draw]").forEach(x => press(x, x.dataset.draw === "pen"));
        } else if (b.dataset.size) {
          thick = !thick; press(b, thick);
        } else if (b.id === "drawUndo") {
          undo();
        } else if (b.id === "drawClear") {
          if (strokes.length) change([], strokes.slice());
        }
      });
      document.querySelector("#panelDraw .bd-zoombar").addEventListener("click", e => {
        const b = e.target.closest("button");
        if (!b) return;
        if (b.id === "drawZoom") fit();
        else zoomAt(b.id === "drawZoomIn" ? 1.25 : 0.8, W / 2, H / 2);
      });
      window.addEventListener("resize", () => { if (!$("panelDraw").hidden) resize(); });
      new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    }

    // a stroke as it may arrive from another person: only known colours, numbers, a sane size
    function clean(s) {
      if (!s || typeof s.id !== "string" || !COLORS[s.c] || !Array.isArray(s.p) || s.p.length < 2 || s.p.length > 20000) return null;
      const p = s.p.map(Number);
      if (!p.every(Number.isFinite)) return null;
      return { id: s.id.slice(0, 20), c: s.c, w: s.w === 2 ? 2 : 1, p };
    }
    function load() {
      const saved = sync.room ? [] : store.get(KEY);
      // drawings saved before strokes had ids get them now
      strokes = Array.isArray(saved) ? saved.map(s => clean(Object.assign({ id: newId() }, s))).filter(Boolean) : [];
      history = [];
      others.clear();
      if (sync.room) {
        const want = KEY;
        sync.room.loadSheet(sheet()).then(list => {
          if (KEY !== want || !Array.isArray(list)) return;
          apply(list.map(clean).filter(Boolean), []);
          paint();
        });
      }
    }

    return {
      start() {
        if (tools.draw) { resize(); return; }
        tools.draw = true;
        canvas = $("drawCanvas");
        ctx = canvas.getContext("2d");
        load();
        bind();
        resize();
      },
      /** Each problem has its own drawing: another problem saves this one and opens that one's. */
      setSheet(id) {
        const next = "board:" + (id || "free");
        if (next === KEY) return;
        flushDrawing();
        views.set(KEY, view);
        KEY = next;
        view = views.get(KEY) || { x: 0, y: 0, z: 1 };
        if (tools.draw) { load(); paint(); }
      },
      /** Joining or leaving a room: the drawing comes from the room now (or from this device again). */
      reload() { if (tools.draw) { load(); paint(); } },
      // ---- from other people in the room
      remoteStep(d) {
        if (!d || d.sheet !== sheet() || !Array.isArray(d.add) || !Array.isArray(d.remove)) return;
        apply(d.add.map(clean).filter(Boolean), d.remove.filter(id => typeof id === "string").map(id => ({ id })));
        paint();
      },
      remoteInk(d) {
        const s = d && d.sheet === sheet() && clean(d.s);
        if (!s || strokes.some(x => x.id === s.id)) return;
        others.set(s.id, { s, t: Date.now() });
        paint();
        setTimeout(() => { const o = others.get(s.id); if (o && Date.now() - o.t >= 2900) { others.delete(s.id); paint(); } }, 3000);
      },
      sheet,
      /** A drawing point (stroke units) → { x, y } on the screen, for other people's pointers. */
      toScreen(x, y) {
        if (!canvas) return null;
        const r = canvas.getBoundingClientRect();
        return { x: r.left + sx(x), y: r.top + sy(y) };
      },
      undo,
    };
  })();

  // ================================================================ formula parser (no eval)
  const FN = {
    sin: Math.sin, cos: Math.cos, tan: Math.tan, tg: Math.tan, cot: v => 1 / Math.tan(v), ctg: v => 1 / Math.tan(v),
    sqrt: Math.sqrt, abs: Math.abs, ln: Math.log, lg: Math.log10, log: Math.log10, exp: Math.exp,
    arcsin: Math.asin, arccos: Math.acos, arctg: Math.atan, arctan: Math.atan,
  };
  // longest first, so "arctg" wins over "arc…" letters and "exp" over e·x·p; "pi" is the constant π
  const WORDS = Object.keys(FN).concat("pi").sort((a, b) => b.length - a.length);

  /**
   * Compiles "a x^2 - 3x + 1" into f(x, vars), or throws an Error with a short message in Georgian.
   * Single letters other than x and e are parameters (read from vars; their names end up in f.params), so
   * "ax" = a·x. Also: |x|, √x, x², π, sin x (no brackets: the argument runs up to the next + or −).
   */
  function compileExpr(src) {
    const text = src.toLowerCase().replace(/[−–—]/g, "-").replace(/[×·⋅]/g, "*").replace(/π/g, "pi").replace(/√/g, "sqrt")
      .replace(/²/g, "^2").replace(/³/g, "^3").replace(/,/g, ".").replace(/:/g, "/");
    const tokens = [];
    for (let i = 0; i < text.length;) {
      const ch = text[i];
      if (/\s/.test(ch)) { i++; continue; }
      const num = /^(\d+\.?\d*|\.\d+)/.exec(text.slice(i));
      if (num) { tokens.push({ t: "n", v: parseFloat(num[1]) }); i += num[1].length; continue; }
      if (/[a-z]/.test(ch)) {
        const w = WORDS.find(k => text.startsWith(k, i)) || ch;
        tokens.push({ t: "id", v: w }); i += w.length; continue;
      }
      if ("+-*/^()|".includes(ch)) { tokens.push({ t: ch }); i++; continue; }
      throw new Error(`უცნობი სიმბოლო „${ch}“`);
    }
    if (!tokens.length) throw new Error("ჩაწერე ფორმულა");

    const params = new Set();
    let pos = 0, bars = 0;                       // bars: how many |…| are open (a "|" then closes, not opens)
    const peek = () => tokens[pos] && tokens[pos].t;
    const isFn = () => peek() === "id" && tokens[pos].v in FN;
    const eat = t => { if (peek() !== t) throw new Error(t === ")" ? "ფრჩხილი არ არის დახურული" : t === "|" ? "მოდული არ არის დახურული" : "ფორმულა არასრულია"); pos++; };
    const startsAtom = () => ["n", "id", "("].includes(peek()) || (peek() === "|" && bars === 0);

    function expr() {
      let left = term();
      while (peek() === "+" || peek() === "-") {
        const op = tokens[pos++].t, l = left, r = term();
        left = op === "+" ? (x, v) => l(x, v) + r(x, v) : (x, v) => l(x, v) - r(x, v);
      }
      return left;
    }
    function term() {
      let left = unary();
      while (peek() === "*" || peek() === "/" || startsAtom()) {      // a space-less "2x" or "x(x+1)" multiplies
        const op = peek() === "*" || peek() === "/" ? tokens[pos++].t : "*";
        const l = left, r = unary();
        left = op === "*" ? (x, v) => l(x, v) * r(x, v) : (x, v) => l(x, v) / r(x, v);
      }
      return left;
    }
    function unary() {
      if (peek() === "-") { pos++; const u = unary(); return (x, v) => -u(x, v); }
      if (peek() === "+") { pos++; return unary(); }
      return power();
    }
    function power() {
      const base = atom();
      if (peek() === "^") { pos++; const ex = unary(); return (x, v) => Math.pow(base(x, v), ex(x, v)); }   // -x^2 = -(x^2), x^-1 works
      return base;
    }
    /** Argument of a function written without brackets: "sin 2x" = sin(2x), "sin x cos x" = sin(x)·cos(x). */
    function bareArg() {
      let a = power();
      while (startsAtom() && !isFn() && peek() !== "(") { const l = a, r = power(); a = (x, v) => l(x, v) * r(x, v); }
      return a;
    }
    function atom() {
      const tok = tokens[pos++];
      if (!tok) throw new Error("ფორმულა არასრულია");
      if (tok.t === "n") { const c = tok.v; return () => c; }
      if (tok.t === "(") { const e = expr(); eat(")"); return e; }
      if (tok.t === "|") { bars++; const e = expr(); bars--; eat("|"); return (x, v) => Math.abs(e(x, v)); }
      if (tok.t === "id") {
        const w = tok.v;
        if (w === "x") return x => x;
        if (w === "pi") return () => Math.PI;
        if (w === "e") return () => Math.E;
        if (w in FN) {
          let arg;
          if (peek() === "(") { pos++; arg = expr(); eat(")"); }
          else if (startsAtom()) arg = bareArg();
          else throw new Error(`${w}-ს არგუმენტი აკლია, მაგ.: ${w}(x)`);
          const fn = FN[w];
          return (x, v) => fn(arg(x, v));
        }
        if (w === "y") throw new Error("y მხოლოდ მარცხნივ იწერება: y = …");
        params.add(w);
        return (x, v) => (v && w in v ? v[w] : NaN);
      }
      throw new Error("ფორმულა ვერ გავიგე");
    }
    const f = expr();
    if (pos < tokens.length) throw new Error(peek() === ")" ? "ზედმეტი ფრჩხილი" : "ფორმულა ვერ გავიგე");
    f.params = [...params];
    return f;
  }

  /**
   * One line of the function list:
   *   "y = …", "f(x) = …" or a bare expression -> function of x       "x = 3"       -> vertical line
   *   "a = 2" (one letter, a number)          -> slider               "A = (1; 2)"  -> point ("(1, 2)" also works)
   */
  function parseLine(text) {
    const s = text.trim();
    if (!s) return { kind: "empty" };
    try {
      let m = /^([a-df-wz])\s*=\s*([-−]?\d+(?:[.,]\d+)?)$/.exec(s);
      if (m) return { kind: "slider", name: m[1], value: parseFloat(m[2].replace(",", ".").replace("−", "-")) };
      m = /^(?:([A-Za-z]\w*)\s*=\s*)?\((.*)\)$/.exec(s);
      if (m && /;|,\s/.test(m[2])) {
        const parts = m[2].includes(";") ? m[2].split(";") : m[2].split(/,\s+/);
        if (parts.length !== 2) throw new Error("წერტილი ასე ჩაწერე: (1; 2)");
        const px = compileExpr(parts[0]), py = compileExpr(parts[1]);
        return { kind: "point", name: m[1] || "", x: px, y: py, params: [...new Set(px.params.concat(py.params))] };
      }
      m = /^x\s*=\s*(.+)$/.exec(s);
      if (m) { const c = compileExpr(m[1]); return { kind: "vline", c, params: c.params }; }
      m = /^(?:y|[a-z]\s*\(\s*x\s*\))\s*=\s*(.+)$/i.exec(s);
      if (!m && s.includes("=")) throw new Error(/=\s*$/.test(s) ? "„=“-ის შემდეგ რაღაც ჩაწერე" : "ასე ჩაწერე: y = …, x = 2, a = 1 ან A = (1; 2)");
      const f = compileExpr(m ? m[1] : s);
      return { kind: "func", f, params: f.params };
    } catch (e) {
      return { kind: "error", msg: e.message };
    }
  }

  /** Roots (sign changes, refined by bisection) and turning points of f on [x0, x1]. Poles are skipped. */
  function analyze(f, x0, x1) {
    const N = 600, h = (x1 - x0) / N, xs = [], ys = [];
    for (let i = 0; i <= N; i++) { const x = x0 + i * h; xs.push(x); ys.push(f(x)); }
    const ok = y => isFinite(y) && Math.abs(y) < 1e6;
    const roots = [], ext = [];
    const near = (list, x) => list.some(p => Math.abs(p[0] - x) < h * 1.5);
    for (let i = 0; i < N; i++) {
      const a = ys[i], b = ys[i + 1];
      if (!ok(a) || !ok(b)) continue;
      if (a === 0) { if (!near(roots, xs[i])) roots.push([xs[i], 0]); continue; }
      if (a * b < 0) {
        let lo = xs[i], hi = xs[i + 1], flo = a;
        for (let k = 0; k < 60; k++) { const mid = (lo + hi) / 2, fm = f(mid); if (flo * fm <= 0) hi = mid; else { lo = mid; flo = fm; } }
        const r = (lo + hi) / 2;
        if (Math.abs(f(r)) < 1e-6 && !near(roots, r)) roots.push([r, 0]);
      }
    }
    for (let i = 1; i < N; i++) {
      const a = ys[i - 1], b = ys[i], c = ys[i + 1];
      if (!ok(a) || !ok(b) || !ok(c)) continue;
      const d1 = b - a, d2 = c - b;
      if (!(d1 * d2 < 0 || (d1 === 0 && d2 !== 0 && i > 1 && (b - ys[i - 2]) * d2 < 0))) continue;
      const isMax = d1 > 0 || d2 < 0;
      let lo = xs[i - 1], hi = xs[i + 1];                       // golden-section search for the turning point
      const g = (Math.sqrt(5) - 1) / 2, val = x => (isMax ? -f(x) : f(x));
      for (let k = 0; k < 50; k++) {
        const m1 = hi - g * (hi - lo), m2 = lo + g * (hi - lo);
        if (val(m1) < val(m2)) hi = m2; else lo = m1;
      }
      const x = (lo + hi) / 2, y = f(x);
      if (!ok(y) || near(ext, x)) continue;
      ext.push([x, y, isMax]);
      if (Math.abs(y) < 1e-7 && !near(roots, x)) roots.push([x, 0]);   // touches the axis, e.g. x² at 0
    }
    roots.sort((p, q) => p[0] - q[0]);
    return { roots, ext };
  }

  // ================================================================ function lab (Desmos-like list)
  const graph = (function () {
    const KEY = "board:graph";
    const COLORS = [() => cssVar("--primary-color"), () => (isDark() ? "#ff7a6b" : "#d23a2c"), () => (isDark() ? "#5fd08a" : "#2f8a4c"),
      () => (isDark() ? "#b99bf0" : "#7a4cc2"), () => (isDark() ? "#ffb057" : "#d0700f"), () => cssVar("--text-primary")];
    const SLIDER = { min: -10, max: 10, step: 0.1 };
    const TEMPLATES = [
      { id: "quad", label: "პარაბოლა: y = ax² + bx + c", lines: ["y = ax² + bx + c"], vals: { a: 1, b: 0, c: 0 } },
      { id: "line", label: "წრფე: y = kx + b", lines: ["y = kx + b"], vals: { k: 1, b: 0 } },
      { id: "shift", label: "გადაადგილება: y = a(x − m)² + n", lines: ["y = a(x − m)² + n"], vals: { a: 1, m: 0, n: 0 } },
      { id: "abs", label: "მოდული: y = a|x − m| + n", lines: ["y = a|x − m| + n"], vals: { a: 1, m: 0, n: 0 } },
      { id: "hyp", label: "ჰიპერბოლა: y = k/(x − m) + n", lines: ["y = k/(x − m) + n"], vals: { k: 1, m: 0, n: 0 } },
      { id: "sin", label: "სინუსოიდა: y = a·sin(kx) + b", lines: ["y = a·sin(kx) + b"], vals: { a: 1, k: 1, b: 0 } },
      { id: "exp", label: "მაჩვენებლიანი: y = aˣ", lines: ["y = a^x"], vals: { a: 2 }, ranges: { a: [0, 5] } },
      { id: "challenge", label: "გამოწვევა: პარაბოლა სამ წერტილზე" },
      { id: "clear", label: "ყველაფრის წაშლა" },
    ];

    let redrawing = false;
    let roomState = null;                        // a room's list that arrived before this tab was opened
    let rows = [], active = null, board = null, objs = [], marks = [], undoStack = [], target = null, saveTimer = 0, frame = 0;
    const parsed = new Map();                    // row id -> parseLine result

    // ids are random strings, so lines added at the same time by two people in a room never clash
    const newRow = (text = "", extra) => Object.assign({ id: "r" + Math.random().toString(36).slice(2, 10), text, color: 0, hidden: false }, extra);
    const snapshot = () => JSON.stringify(rows);
    function pushUndo(snap) {
      if (undoStack[undoStack.length - 1] === snap) return;
      undoStack.push(snap);
      if (undoStack.length > 80) undoStack.shift();
    }
    // what is saved / shared: the filled lines (without the typing flags) and the challenge
    const shared = () => ({
      rows: rows.filter(r => r.text.trim()).map(r => ({ id: r.id, text: r.text, color: r.color, hidden: r.hidden, min: r.min, max: r.max, step: r.step })),
      target,
    });
    const flush = () => { clearTimeout(saveTimer); saveTimer = 0; if (!sync.room) store.set(KEY, { v: 2, rows: shared().rows }); };
    let emitTimer = 0;
    function save() {
      if (sync.room) {                             // in a room: send the list (a slider drag sends 10 times a second)
        if (!emitTimer) emitTimer = setTimeout(() => { emitTimer = 0; sync.emit("graph", shared()); }, 100);
        return;
      }
      clearTimeout(saveTimer);
      saveTimer = setTimeout(flush, 250);
    }
    const nextColor = () => {
      const used = rows.filter(r => r.text.trim()).map(r => r.color);
      for (let i = 0; i < COLORS.length; i++) if (!used.includes(i)) return i;
      return used.length % COLORS.length;
    };

    /** Current slider values: { a: 1, b: -2, ... } */
    function vars() {
      const v = {};
      rows.forEach(r => { const p = parsed.get(r.id); if (p && p.kind === "slider" && !(p.name in v)) v[p.name] = p.value; });
      return v;
    }
    const definedNames = () => new Set(rows.map(r => parsed.get(r.id)).filter(p => p && p.kind === "slider").map(p => p.name));

    /** Adds slider lines for the letters a line uses but nothing defines yet (on Enter / leaving the line). */
    function addSliders(row, vals, ranges) {
      const p = parsed.get(row.id);
      if (!p || !p.params || !p.params.length) return false;
      const have = definedNames(), missing = p.params.filter(n => !have.has(n));
      if (!missing.length) return false;
      let at = rows.indexOf(row) + 1;
      missing.forEach(n => {
        const v = vals && n in vals ? vals[n] : 1, rg = ranges && ranges[n];
        const r = newRow(`${n} = ${v}`, rg ? { min: rg[0], max: rg[1] } : null);
        parsed.set(r.id, parseLine(r.text));
        rows.splice(at++, 0, r);
      });
      return true;
    }

    // ---- the list
    function ensureBlank() {
      if (!rows.length || rows[rows.length - 1].text.trim()) {
        const r = newRow();
        parsed.set(r.id, parseLine(""));
        rows.push(r);
      }
    }

    function rowHtml(r, i) {
      const p = parsed.get(r.id), blank = !r.text.trim();
      const color = COLORS[r.color]();
      const drawn = p && ["func", "vline", "point"].includes(p.kind);
      const dot = drawn
        ? `<button type="button" class="bd-dot${r.hidden ? " is-off" : ""}" style="--c:${color}" data-act="hide" aria-pressed="${!r.hidden}" aria-label="${r.hidden ? "ჩვენება" : "დამალვა"}" title="${r.hidden ? "ჩვენება" : "დამალვა"}"></button>`
        : "";
      let extra = "";
      if (p && p.kind === "slider") {
        const min = r.min ?? Math.min(SLIDER.min, p.value), max = r.max ?? Math.max(SLIDER.max, p.value), step = r.step ?? SLIDER.step;
        extra = `<div class="bd-sl"><input type="range" min="${min}" max="${max}" step="${step}" value="${p.value}" data-act="slide" aria-label="${p.name}">` +
          `<span class="bd-sl-rng"><input type="number" value="${min}" step="any" data-act="min" aria-label="${p.name}: მინიმუმი">` +
          `<input type="number" value="${max}" step="any" data-act="max" aria-label="${p.name}: მაქსიმუმი"></span></div>`;
      }
      return `<div class="bd-ex${blank ? " is-blank" : ""}${r.id === active ? " is-active" : ""}${p && p.kind === "slider" ? " is-slider" : ""}" data-id="${r.id}">` +
        `<div class="bd-ex-tag"><span class="bd-ex-n">${i + 1}</span>${dot}</div>` +
        `<div class="bd-ex-main"><input class="bd-ex-in" value="${esc(r.text)}" data-act="text" autocomplete="off" spellcheck="false" ` +
        `aria-label="სტრიქონი ${i + 1}"${blank ? ` placeholder="ჩაწერე ფუნქცია, წერტილი ან რიცხვი…"` : ""}>${extra}` +
        `<p class="bd-ex-note" aria-live="polite"></p></div>` +
        (blank ? "" : `<button type="button" class="bd-ex-del" data-act="del" aria-label="სტრიქონის წაშლა" title="წაშლა"><i class="fas fa-xmark" aria-hidden="true"></i></button>`) +
        `</div>`;
    }

    function renderList(focusId, caret) {
      ensureBlank();
      redrawing = true;            // the focused input is removed now and fires "change"; that is not a finished line
      try { $("gList").innerHTML = rows.map(rowHtml).join(""); } finally { redrawing = false; }
      notes();
      if (focusId != null) {
        const inp = $("gList").querySelector(`.bd-ex[data-id="${focusId}"] .bd-ex-in`);
        if (inp) { inp.focus(); const c = caret ?? inp.value.length; inp.setSelectionRange(c, c); }
      }
    }
    const rowEl = id => $("gList").querySelector(`.bd-ex[data-id="${id}"]`);

    // ---- the board
    function buildBoard() {
      if (board) { JXG.JSXGraph.freeBoard(board); board = null; objs = []; marks = []; }
      const ink = cssVar("--text-primary"), grid = isDark() ? "rgba(255,255,255,.12)" : "rgba(37,39,46,.13)";
      // square units, about 24 x 16 of them on a computer, the origin left of the list; on a phone the list
      // covers the lower half, so the origin sits in the upper part of the screen
      const box = $("jxgbox"), w = box.clientWidth || 800, h = box.clientHeight || 600, phone = w <= 800;
      const s = phone ? w / 18 : Math.min(w / 26, h / 16), top = (phone ? 0.27 : 0.5) * h / s, cx = phone ? 0.5 : 0.4;
      board = JXG.JSXGraph.initBoard("jxgbox", {
        boundingbox: [-cx * w / s, top, (1 - cx) * w / s, top - h / s], axis: false, grid: false, showCopyright: false, showNavigation: !phone,
        keepAspectRatio: true, zoom: { wheel: true, needShift: false, pinch: true, min: 0.05, max: 40 }, pan: { enabled: true, needTwoFingers: phone },
      });
      board.create("grid", [], { strokeColor: grid, majorStep: 1, highlight: false, strokeWidth: 1 });
      const axis = { strokeColor: ink, highlight: false, ticks: { strokeColor: ink, drawZero: false, label: { strokeColor: ink, fontSize: 11, highlight: false } } };
      board.create("axis", [[0, 0], [1, 0]], axis);
      board.create("axis", [[0, 0], [0, 1]], axis);
      board.on("boundingbox", () => marksSoon());
      drawAll();
    }

    /** (Re)creates every curve, line and point; slider moves only call board.update(), the closures read vars(). */
    function drawAll() {
      if (!board) return;
      board.suspendUpdate();
      objs.forEach(o => board.removeObject(o));
      objs = [];
      const label = { strokeColor: cssVar("--text-primary"), fontSize: 13, offset: [8, 8] };
      rows.forEach(r => {
        const p = parsed.get(r.id);
        if (!p || r.hidden) return;
        const color = COLORS[r.color]();
        if (p.kind === "func") {
          objs.push(board.create("functiongraph", [x => p.f(x, cur)], { strokeColor: color, strokeWidth: r.id === active ? 3.5 : 3, highlight: false }));
        } else if (p.kind === "vline") {
          const c = () => p.c(0, cur);
          objs.push(board.create("line", [[c, 0], [c, 1]], { strokeColor: color, strokeWidth: 3, highlight: false, fixed: true }));
        } else if (p.kind === "point") {
          objs.push(board.create("point", [() => p.x(0, cur), () => p.y(0, cur)], {
            fixed: true, size: 5, color, highlight: false, name: p.name, withLabel: !!p.name, label }));
        }
      });
      if (target) {
        target.pts.forEach(([x, y], i) => objs.push(board.create("point", [x, y], {
          fixed: true, name: "ABC"[i], size: 5, face: "x", strokeWidth: 3, color: isDark() ? "#ff7a6b" : "#d23a2c", highlight: false, label })));
      }
      board.unsuspendUpdate();
      marksSoon();
    }
    let cur = {};                                // slider values the curves read while drawing

    // ---- notes under the lines and the grey points of the active line (roots, turning points, crossings)
    const pt = (x, y) => `(${fmt(x)}; ${fmt(y)})`;
    const list = (a, max = 3) => a.slice(0, max).join(", ") + (a.length > max ? ", …" : "");
    function visibleFuncs() {
      return rows.filter(r => !r.hidden && parsed.get(r.id) && parsed.get(r.id).kind === "func");
    }
    function xRange() {
      if (!board) return [-10, 10];
      const bb = board.getBoundingBox();
      return [bb[0], bb[2]];
    }

    function notes() {
      cur = vars();
      const [x0, x1] = xRange(), have = definedNames();
      rows.forEach((r, i) => {
        const el = rowEl(r.id), p = parsed.get(r.id);
        if (!el) return;
        const note = el.querySelector(".bd-ex-note");
        el.classList.toggle("is-error", p.kind === "error");
        let text = "";
        if (p.kind === "error") text = p.msg;
        else if (p.params && p.params.some(n => !have.has(n))) text = `Enter — სლაიდერი: ${p.params.filter(n => !have.has(n)).join(", ")}`;
        else if (p.kind === "func") {
          const f = x => p.f(x, cur), a = analyze(f, x0, x1), y0 = f(0), bits = [];
          if (a.roots.length) bits.push(`${a.roots.length === 1 ? "ფესვი" : "ფესვები"}: ${list(a.roots.map(q => fmt(q[0])))}`);
          const mins = a.ext.filter(e => !e[2]), maxs = a.ext.filter(e => e[2]);
          if (mins.length === 1 && !maxs.length) bits.push(`მინიმუმი ${pt(mins[0][0], mins[0][1])}`);
          else if (maxs.length === 1 && !mins.length) bits.push(`მაქსიმუმი ${pt(maxs[0][0], maxs[0][1])}`);
          else if (a.ext.length) bits.push(`${a.ext.length} ექსტრემუმი`);
          if (!a.ext.length && isFinite(y0) && Math.abs(y0) < 1e6) bits.push(`y-ღერძთან ${pt(0, y0)}`);
          if (r.id === active) {
            visibleFuncs().filter(o => o !== r).forEach(o => {
              const q = parsed.get(o.id), cross = analyze(x => p.f(x, cur) - q.f(x, cur), x0, x1).roots;
              if (cross.length) bits.push(`კვეთს ${rows.indexOf(o) + 1}-ს: ${list(cross.map(c => pt(c[0], p.f(c[0], cur))), 2)}`);
            });
          }
          text = bits.join(" · ");
        } else if (p.kind === "point") {
          const x = p.x(0, cur), y = p.y(0, cur);
          if (isFinite(x) && isFinite(y) && p.params.length) text = pt(x, y);
        } else if (p.kind === "vline") {
          const c = p.c(0, cur);
          if (p.params.length && isFinite(c)) text = `x = ${fmt(c)}`;
        }
        note.textContent = text;
        note.hidden = !text;
        const range = el.querySelector("input[type=range]");
        if (range && p.kind === "slider" && +range.value !== p.value && document.activeElement !== range) range.value = p.value;
      });
      checkChallenge();
    }

    function drawMarks() {
      frame = 0;
      if (!board) return;
      board.suspendUpdate();
      marks.forEach(o => board.removeObject(o));
      marks = [];
      const r = rows.find(x => x.id === active), p = r && !r.hidden && parsed.get(r.id);
      if (p && p.kind === "func") {
        const [x0, x1] = xRange(), f = x => p.f(x, cur), a = analyze(f, x0, x1), pts = [];
        a.roots.forEach(q => pts.push([q[0], 0]));
        a.ext.forEach(e => { if (!pts.some(q => Math.abs(q[0] - e[0]) < 1e-6 && Math.abs(q[1] - e[1]) < 1e-6)) pts.push([e[0], e[1]]); });
        const y0 = f(0);
        if (isFinite(y0) && Math.abs(y0) < 1e6 && !pts.some(q => Math.abs(q[0]) < 1e-9)) pts.push([0, y0]);
        visibleFuncs().filter(o => o !== r).forEach(o => {
          const q = parsed.get(o.id);
          analyze(x => p.f(x, cur) - q.f(x, cur), x0, x1).roots.forEach(c => pts.push([c[0], f(c[0])]));
        });
        const labels = pts.length <= 10;
        pts.slice(0, 40).forEach(([x, y]) => marks.push(board.create("point", [x, y], {
          fixed: true, size: 4, fillColor: cssVar("--card-bg"), strokeColor: isDark() ? "#aaa" : "#777", strokeWidth: 2, highlight: false,
          name: pt(x, y), withLabel: labels, label: { strokeColor: cssVar("--text-secondary"), fontSize: 11, offset: [7, -12] },
        })));
      }
      board.unsuspendUpdate();
    }
    const marksSoon = () => { if (!frame) frame = requestAnimationFrame(() => { notes(); drawMarks(); }); };

    // ---- editing
    function commitText(row) {
      const before = snapshot();
      if (addSliders(row)) { pushUndo(before); renderList(); drawAll(); save(); }
    }
    function setActive(id) {
      if (active === id) return;
      active = id;
      $("gList").querySelectorAll(".bd-ex").forEach(el => el.classList.toggle("is-active", el.dataset.id === id));
      drawAll();
    }

    function onInput(e) {
      const el = e.target.closest(".bd-ex"), r = el && rows.find(x => x.id === el.dataset.id);
      if (!r) return;
      const act = e.target.dataset.act;
      if (act === "text") {
        if (!r.typing) { pushUndo(lastSnap); r.typing = true; }
        const was = parsed.get(r.id).kind, wasBlank = !r.text.trim();
        r.text = e.target.value;
        if (wasBlank && r.text.trim()) r.color = nextColor();
        const p = parseLine(r.text);
        parsed.set(r.id, p);
        active = r.id;
        // a new kind of line (number -> slider, text -> point...) needs new controls; the last line always stays blank
        if (p.kind !== was && (p.kind === "slider" || was === "slider") || (wasBlank && r === rows[rows.length - 1])) {
          renderList(r.id, e.target.selectionStart);
        } else {
          const dotNeeded = ["func", "vline", "point"].includes(p.kind);
          if (!!el.querySelector(".bd-dot") !== dotNeeded) renderList(r.id, e.target.selectionStart);
        }
        drawAll();
        save();
      } else if (act === "slide") {
        const p = parsed.get(r.id);
        if (!r.sliding) { pushUndo(lastSnap); r.sliding = true; }
        p.value = +e.target.value;
        r.text = `${p.name} = ${String(p.value)}`;
        el.querySelector(".bd-ex-in").value = r.text;
        cur = vars();
        board && board.update();
        marksSoon();
        save();
      } else if (act === "min" || act === "max") {
        const v = parseFloat(e.target.value);
        if (!isFinite(v)) return;
        r[act] = v;
        const range = el.querySelector("input[type=range]");
        range[act] = v;
        save();
      }
    }
    let lastSnap = "[]";
    function settle() {                         // a finished edit: remember the state for undo
      rows.forEach(r => { r.typing = r.sliding = false; });
      lastSnap = snapshot();
    }

    function onClick(e) {
      const b = e.target.closest("[data-act]");
      const el = e.target.closest(".bd-ex"), r = el && rows.find(x => x.id === el.dataset.id);
      if (!b || !r) return;
      if (b.dataset.act === "hide") {
        pushUndo(snapshot());
        r.hidden = !r.hidden;
        renderList(); drawAll(); save(); settle();
      } else if (b.dataset.act === "del") {
        pushUndo(snapshot());
        const i = rows.indexOf(r);
        rows.splice(i, 1);
        parsed.delete(r.id);
        if (active === r.id) active = null;
        renderList(); drawAll(); save(); settle();
        const next = $("gList").querySelectorAll(".bd-ex-in")[Math.min(i, rows.length - 1)];
        if (next) next.focus();
      }
    }

    function onKey(e) {
      const inp = e.target.closest(".bd-ex-in");
      if (!inp) return;
      const el = inp.closest(".bd-ex"), r = rows.find(x => x.id === el.dataset.id), i = rows.indexOf(r);
      if (e.key === "Enter") {
        e.preventDefault();
        commitText(r);
        settle();
        // Enter moves on to the blank line at the bottom, ready for the next formula
        ensureBlank();
        renderList(rows[rows.length - 1].id);
      } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        const all = $("gList").querySelectorAll(".bd-ex-in"), t = all[i + (e.key === "ArrowDown" ? 1 : -1)];
        if (t) { e.preventDefault(); t.focus(); }
      } else if (e.key === "Backspace" && !inp.value && rows.length > 1 && i < rows.length - 1) {
        e.preventDefault();
        pushUndo(snapshot());
        rows.splice(i, 1);
        parsed.delete(r.id);
        renderList(rows[Math.max(0, i - 1)].id);
        drawAll(); save(); settle();
      }
    }

    function load(list) {
      rows = []; parsed.clear();
      list.forEach(x => {
        if (!x || typeof x.text !== "string" || x.text.length > 300) return;
        const r = newRow(x.text, { color: Number.isInteger(x.color) && COLORS[x.color] ? x.color : 0, hidden: !!x.hidden });
        if (typeof x.id === "string" && /^[A-Za-z0-9_-]{1,24}$/.test(x.id) && !rows.some(q => q.id === x.id)) r.id = x.id;
        ["min", "max", "step"].forEach(k => { if (isFinite(x[k])) r[k] = +x[k]; });
        parsed.set(r.id, parseLine(r.text));
        rows.push(r);
      });
      const firstFunc = rows.find(r => parsed.get(r.id).kind === "func");
      active = firstFunc ? firstFunc.id : null;
    }

    function undo() {
      const snap = undoStack.pop();
      if (!snap) return;
      target = null; $("gChallenge").hidden = true;
      load(JSON.parse(snap));
      renderList(); drawAll(); save(); settle();
    }

    // ---- templates and the challenge
    function applyTemplate(t) {
      pushUndo(snapshot());
      if (t.id === "clear") { rows = []; parsed.clear(); active = null; target = null; $("gChallenge").hidden = true; }
      else if (t.id === "challenge") newChallenge();
      else {
        rows = rows.filter(r => r.text.trim());
        t.lines.forEach(line => {
          const r = newRow(line, { color: nextColor() });
          parsed.set(r.id, parseLine(line));
          rows.push(r);
          active = r.id;
          addSliders(r, t.vals, t.ranges);
        });
      }
      renderList(); drawAll(); save(); settle();
    }

    function setTarget(t) {
      const ok = t && [t.a, t.b, t.c].every(Number.isInteger) && Array.isArray(t.pts) && t.pts.length === 3 &&
        t.pts.every(p => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite));
      target = ok ? { a: t.a, b: t.b, c: t.c, pts: t.pts.map(p => [p[0], p[1]]) } : null;
      $("gChallenge").hidden = !target;
    }

    function newChallenge() {
      const pick = a => a[Math.floor(Math.random() * a.length)];
      for (;;) {
        const a = pick([-2, -1, 1, 2]), b = pick([-4, -3, -2, -1, 0, 1, 2, 3, 4]), c = pick([-4, -3, -2, -1, 0, 1, 2, 3, 4]);
        const xs = [-3, -2, -1, 0, 1, 2, 3].sort(() => Math.random() - 0.5).slice(0, 3).sort((p, q) => p - q);
        const pts = xs.map(x => [x, a * x * x + b * x + c]);
        if (pts.every(p => Math.abs(p[1]) <= 7)) { target = { a, b, c, pts }; break; }
      }
      // the parabola and its sliders (whole steps) are reused if they are already in the list
      rows = rows.filter(r => r.text.trim());
      let r = rows.find(x => x.text.replace(/\s/g, "") === "y=ax²+bx+c");
      if (!r) { r = newRow("y = ax² + bx + c", { color: nextColor() }); parsed.set(r.id, parseLine(r.text)); rows.push(r); }
      active = r.id;
      r.hidden = false;
      rows.forEach(x => { const p = parsed.get(x.id); if (p.kind === "slider" && "abc".includes(p.name)) { x.text = `${p.name} = 0`; parsed.set(x.id, parseLine(x.text)); } });
      addSliders(r, { a: 0, b: 0, c: 0 });
      rows.forEach(x => { const p = parsed.get(x.id); if (p.kind === "slider" && "abc".includes(p.name)) { x.step = 1; x.min = -8; x.max = 8; } });
      $("gChallenge").hidden = false;
    }

    function checkChallenge() {
      if (!target) return;
      const hit = f => target.pts.filter(([x, y]) => Math.abs(f(x, cur) - y) < 1e-6).length;
      const best = Math.max(0, ...visibleFuncs().map(r => hit(parsed.get(r.id).f)));
      const solved = best === 3;
      $("gMsg").textContent = solved
        ? "ყოჩაღ! პარაბოლა სამივე წერტილზე გადის."
        : `გადაატარე პარაბოლა A, B, C წერტილებზე: ${target.pts.map(([x, y], i) => `${"ABC"[i]}(${x}; ${y})`).join(", ")}. ახლა ${best}/3.`;
      $("gMsg").classList.toggle("is-ok", solved);
    }

    function showAnswer() {
      if (!target) return;
      pushUndo(snapshot());
      rows.forEach(x => {
        const p = parsed.get(x.id);
        if (p.kind === "slider" && "abc".includes(p.name)) { x.text = `${p.name} = ${target[p.name]}`; parsed.set(x.id, parseLine(x.text)); }
      });
      renderList(); drawAll(); save(); settle();
    }

    // ---- phone keys: type x², √, π... without hunting on the phone keyboard
    const KEYS = [["x", "x"], ["y", "y"], ["=", " = "], ["x²", "^2"], ["xⁿ", "^"], ["√", "√("], ["π", "π"], ["(", "("], [")", ")"], ["|a|", "|"],
      ["sin", "sin("], ["cos", "cos("]];
    let lastInput = null;
    function typeKey(s) {
      const inp = lastInput && document.contains(lastInput) ? lastInput : $("gList").querySelector(".is-blank .bd-ex-in");
      if (!inp) return;
      const a = inp.selectionStart ?? inp.value.length, b = inp.selectionEnd ?? a;
      inp.value = inp.value.slice(0, a) + s + inp.value.slice(b);
      inp.focus();
      inp.setSelectionRange(a + s.length, a + s.length);
      inp.dispatchEvent(new Event("input", { bubbles: true }));
    }

    function fold(on) {
      $("gPanel").classList.toggle("is-folded", on);
      $("gFold").setAttribute("aria-expanded", String(!on));
      $("gFold").querySelector("i").className = on ? "fas fa-up-right-and-down-left-from-center" : "fas fa-minus";
    }

    function bind() {
      const list = $("gList");
      list.addEventListener("input", onInput);
      list.addEventListener("click", onClick);
      list.addEventListener("keydown", onKey);
      list.addEventListener("change", e => {
        // a line redrawn while it is typed in fires "change" for its old input: that is not a finished line
        // (it would turn the s of a half-typed "sin" into a slider)
        if (redrawing || !e.target.isConnected) return;
        if (e.target.dataset.act === "text") { const r = rows.find(x => x.id === e.target.closest(".bd-ex").dataset.id); if (r) commitText(r); }
        if (e.target.dataset.act === "min" || e.target.dataset.act === "max") renderList();
        settle();
      });
      list.addEventListener("focusin", e => {
        const el = e.target.closest(".bd-ex");
        if (e.target.classList.contains("bd-ex-in")) lastInput = e.target;
        if (!el) return;
        const r = rows.find(x => x.id === el.dataset.id), p = r && parsed.get(r.id);
        if (p && p.kind === "func") setActive(r.id);
      });
      $("gAdd").addEventListener("click", () => {
        const blank = rows[rows.length - 1];
        renderList(blank && !blank.text.trim() ? blank.id : null);
      });
      $("gTplMenu").innerHTML = TEMPLATES.map(t => `<button type="button" role="menuitem" data-tpl="${t.id}">${esc(t.label)}</button>`).join("");
      const menu = on => { $("gTplMenu").hidden = !on; $("gTplBtn").setAttribute("aria-expanded", String(on)); };
      $("gTplBtn").addEventListener("click", () => menu($("gTplMenu").hidden));
      $("gTplMenu").addEventListener("click", e => {
        const b = e.target.closest("[data-tpl]");
        if (!b) return;
        menu(false);
        applyTemplate(TEMPLATES.find(t => t.id === b.dataset.tpl));
      });
      document.addEventListener("pointerdown", e => { if (!e.target.closest("#gTplMenu, #gTplBtn")) menu(false); });
      document.addEventListener("keydown", e => { if (e.key === "Escape") menu(false); });
      $("gUndo").addEventListener("click", undo);
      window.addEventListener("pagehide", () => { if (saveTimer) flush(); });   // closing or reloading right after a change
      $("gFold").addEventListener("click", () => fold(!$("gPanel").classList.contains("is-folded")));
      $("gNew").addEventListener("click", () => { pushUndo(snapshot()); newChallenge(); renderList(); drawAll(); save(); settle(); });
      $("gShow").addEventListener("click", showAnswer);
      $("gEnd").addEventListener("click", () => { target = null; $("gChallenge").hidden = true; drawAll(); save(); });
      $("gKeys").innerHTML = KEYS.map(([l, s]) => `<button type="button" data-key="${esc(s)}"${l.length > 2 ? ' class="is-word"' : ""}>${esc(l)}</button>`).join("");
      $("gKeys").addEventListener("pointerdown", e => { if (e.target.closest("[data-key]")) e.preventDefault(); });   // keep the line focused
      $("gKeys").addEventListener("click", e => { const b = e.target.closest("[data-key]"); if (b) typeKey(b.dataset.key); });
      window.addEventListener("resize", () => { if (board && !$("panelGraph").hidden) { board.resizeContainer($("jxgbox").clientWidth, $("jxgbox").clientHeight); marksSoon(); } });
      new MutationObserver(() => { if (board) { renderList(); buildBoard(); } }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    }

    return {
      start() {
        if (tools.graph) { if (board) { board.resizeContainer(board.containerObj.clientWidth, board.containerObj.clientHeight); board.update(); } return; }
        tools.graph = true;
        const saved = store.get(KEY);
        if (roomState && roomState.rows.length) { load(roomState.rows); setTarget(roomState.target); roomState = null; }
        else if (roomState) { roomState = null; load([]); applyTemplate(TEMPLATES[0]); undoStack = []; }   // an empty room starts with the parabola
        else if (saved && saved.v === 2 && Array.isArray(saved.rows) && saved.rows.length) load(saved.rows);
        else { load([]); applyTemplate(TEMPLATES[0]); undoStack = []; }
        bind();
        renderList();
        settle();
        fold(false);
        loadJSX().then(() => {
          $("gLoading").hidden = true;
          buildBoard();
        }).catch(e => { console.error(e); $("gLoading").textContent = "გრაფიკის ბიბლიოთეკა ვერ ჩაიტვირთა. შეამოწმე ინტერნეტი და სცადე თავიდან."; });
      },
      undo,
      shared,
      /** The list as someone else in the room left it. The line I am typing in keeps my text. */
      remote(state) {
        if (!state || !Array.isArray(state.rows)) return;
        if (!tools.graph) { roomState = state; return; }
        const focused = document.activeElement && document.activeElement.closest && document.activeElement.closest("#gList .bd-ex");
        const fid = focused && focused.dataset.id, mine = fid && rows.find(r => r.id === fid);
        const caret = focused && document.activeElement.selectionStart;
        const sig = () => rows.map(r => [r.id, parsed.get(r.id).kind, r.hidden, r.color, parsed.get(r.id).kind === "slider" ? parsed.get(r.id).name : r.text].join("|")).join("~");
        const before = sig(), wasActive = active;
        load(state.rows.map(x => (mine && mine.typing && x && x.id === fid ? Object.assign({}, x, { text: mine.text }) : x)));
        if (mine && mine.typing && !rows.some(r => r.id === fid)) { rows.push(mine); parsed.set(mine.id, parseLine(mine.text)); }
        if (rows.some(r => r.id === wasActive)) active = wasActive;
        const hadTarget = JSON.stringify(target);
        setTarget(state.target);
        lastSnap = snapshot();
        if (sig() === before && hadTarget === JSON.stringify(target)) {
          // only slider values (or the text of lines nobody here is editing) changed: update in place, keep the focus
          rows.forEach(r => {
            const el = rowEl(r.id);
            if (!el) return;
            const inp = el.querySelector(".bd-ex-in"), range = el.querySelector("input[type=range]"), p = parsed.get(r.id);
            if (inp !== document.activeElement && inp.value !== r.text) inp.value = r.text;
            if (range && p.kind === "slider" && range !== document.activeElement) range.value = p.value;
          });
          cur = vars();
          if (board) board.update();
          marksSoon();
        } else {
          renderList(fid && rows.some(r => r.id === fid) ? fid : null, caret);
          drawAll();
        }
      },
    };
  })();

  // ================================================================ geometry builder
  const geometry = (function () {
    const deg = Math.PI / 180;
    const ink = () => cssVar("--text-primary");
    const blue = () => cssVar("--primary-color");
    const snap = v => Math.round(v * 2) / 2;
    const LABEL = () => ({ strokeColor: ink(), fontSize: 13 });

    // every object the student or a task made, as the checks see it:
    //   { kind: "point" | "line" | "circle", obj, constructed?, given?, eq?, circ?, centerObj? }
    //   line: eq() = { a, b, c } for ax + by + c = 0 (segments count as the line through them)
    //   circle: circ() = { x, y, r }
    let board = null, els = [], sel = [];
    let tool = "move", task = null, solved = false;
    // Everything on the board is made by a step (op): { id, k: "point" | "make" | "del" | "mv" | "undo" | "clear", ... }.
    // An object gets the id "<step id>.<n>" (_gid), so steps can point at objects ("r") and be replayed on another
    // screen in a room, in any order: a step whose objects aren't there yet waits until they are.
    let curOp = null, log = [], waiting = [];
    const byGid = new Map(), opObjs = new Map(), myOps = [];
    const newOpId = () => Math.random().toString(36).slice(2, 10);
    // a step as it may arrive from another person in the room
    const okStep = op => !!op && typeof op === "object" && typeof op.id === "string" && op.id.length <= 20 &&
      ["point", "make", "del", "mv", "undo", "clear"].includes(op.k) && (op.picks === undefined || (Array.isArray(op.picks) && op.picks.length <= 3));

    const entry = o => els.find(e => e.obj === o);
    const live = () => els.filter(e => board.objects[e.obj.id] === e.obj);
    const eqThrough = (p, q) => () => {
      const a = -(q.Y() - p.Y()), b = q.X() - p.X();
      return { a, b, c: -(a * p.X() + b * p.Y()) };
    };
    const eqNormal = (a, b, p) => () => ({ a: a(), b: b(), c: -(a() * p.X() + b() * p.Y()) });   // line through point p with normal (a, b)
    const track = o => {
      if (curOp) { o._gid = curOp.id + "." + curOp.n++; byGid.set(o._gid, o); curOp.objs.push(o); }
      return o;
    };
    const alive = o => o && board && board.objects[o.id] === o;
    const objOf = gid => { const o = typeof gid === "string" && byGid.get(gid); return alive(o) ? o : null; };
    const reg = (kind, obj, extra) => { els.push(Object.assign({ kind, obj }, extra)); return obj; };

    function point(x, y, attrs, extra) {
      const p = track(board.create("point", [x, y], Object.assign({ size: 4, color: blue(), showInfobox: false, label: LABEL(), highlight: false }, attrs)));
      p._base = (attrs && attrs.color) || blue();
      return reg("point", p, extra || {});
    }
    function glider(x, y, onObj) {
      const p = track(board.create("glider", [x, y, onObj], { size: 4, color: blue(), showInfobox: false, label: LABEL(), highlight: false }));
      p._base = blue();
      return reg("point", p, {});
    }
    function constructedPoint(type, args, label) {
      const p = track(board.create(type, args, { size: 4, color: blue(), fillColor: cssVar("--card-bg"), showInfobox: false, label: LABEL(), highlight: false }));
      p._base = blue();
      return reg("point", p, { constructed: true, label });
    }
    function line(type, p, q) {
      const l = track(board.create(type, [p, q], { strokeColor: blue(), strokeWidth: 2, highlight: false }));
      return reg("line", l, type === "segment" ? { eq: eqThrough(p, q), label: "მონაკვეთი", len: () => p.Dist(q) } : { eq: eqThrough(p, q), label: "წრფე" });
    }
    function lineEq(eq, label) {
      const l = track(board.create("line", [() => eq().c, () => eq().a, () => eq().b], { strokeColor: blue(), strokeWidth: 2, highlight: false, dash: 0 }));
      return reg("line", l, { eq, label });
    }
    const text = (x, y, fn) => track(board.create("text", [x, y, fn], { fontSize: 13, strokeColor: ink(), anchorX: "middle", anchorY: "middle", highlight: false, fixed: true }));

    const unit = (p, q) => { const d = Math.hypot(q.X() - p.X(), q.Y() - p.Y()) || 1; return [(q.X() - p.X()) / d, (q.Y() - p.Y()) / d]; };

    // ---- tools. pick: "point" (existing point, or a new free one) or "object" (a line or circle); n = how many
    const TOOLS = [
      { id: "move", ka: "გადაადგილება", icon: "fa-hand", hint: "გადაიტანე წერტილები. წრფეზე ან წრეწირზე მდებარე წერტილი მის გასწვრივ მოძრაობს." },
      { id: "point", ka: "წერტილი", icon: "fa-circle-dot", hint: "დააჭირე ცარიელ ადგილს. წრფეზე ან წრეწირზე დაჭერით წერტილი მასზე დაჯდება." },
      { id: "segment", ka: "მონაკვეთი", icon: "fa-slash", pick: "point", prompts: ["აირჩიე პირველი წერტილი", "აირჩიე მეორე წერტილი"],
        make: p => line("segment", p[0], p[1]) },
      { id: "line", ka: "წრფე", icon: "fa-ruler-horizontal", pick: "point", prompts: ["აირჩიე პირველი წერტილი", "აირჩიე მეორე წერტილი"],
        make: p => line("line", p[0], p[1]) },
      { id: "circle", ka: "წრეწირი", icon: "fa-circle-notch", pick: "point", prompts: ["აირჩიე ცენტრი", "აირჩიე წერტილი წრეწირზე"],
        make: p => {
          const c = track(board.create("circle", [p[0], p[1]], { strokeColor: blue(), strokeWidth: 2, highlight: false, fillOpacity: 0 }));
          reg("circle", c, { circ: () => ({ x: p[0].X(), y: p[0].Y(), r: p[0].Dist(p[1]) }), centerObj: p[0], label: "წრეწირი" });
        } },
      { id: "compass", ka: "ფარგალი: რადიუსის გადატანა", icon: "fa-compass-drafting", pick: "point",
        prompts: ["აირჩიე რადიუსის პირველი წერტილი", "აირჩიე რადიუსის მეორე წერტილი", "აირჩიე ახალი წრეწირის ცენტრი"],
        make: p => {
          const c = track(board.create("circle", [p[2], () => p[0].Dist(p[1])], { strokeColor: blue(), strokeWidth: 2, highlight: false, fillOpacity: 0 }));
          reg("circle", c, { circ: () => ({ x: p[2].X(), y: p[2].Y(), r: p[0].Dist(p[1]) }), centerObj: p[2], label: "ფარგალი" });
        } },
      { id: "circle3", ka: "წრეწირი სამ წერტილზე", icon: "fa-bullseye", pick: "point",
        prompts: ["აირჩიე პირველი წერტილი", "აირჩიე მეორე წერტილი", "აირჩიე მესამე წერტილი"],
        make: p => {
          // a shortcut (it finds the circumcentre by itself), so construction tasks never offer it
          const c = track(board.create("circumcircle", p, { strokeColor: blue(), strokeWidth: 2, highlight: false, fillOpacity: 0, center: { visible: false } }));
          reg("circle", c, { circ: () => ({ x: c.center.X(), y: c.center.Y(), r: c.Radius() }), centerObj: c.center, label: "სამ წერტილზე" });
        } },
      { id: "intersect", ka: "გადაკვეთა", icon: "fa-crosshairs", pick: "object", prompts: ["აირჩიე პირველი ხაზი", "აირჩიე მეორე ხაზი"],
        make: o => {
          const [a, b] = o;
          if (a.kind === "line" && b.kind === "line") constructedPoint("intersection", [a.obj, b.obj, 0], "გადაკვეთა");
          else [0, 1].forEach(i => constructedPoint("intersection", [a.obj, b.obj, i], "გადაკვეთა"));
        } },
      { id: "midpoint", ka: "შუაწერტილი", icon: "fa-circle-half-stroke", pick: "point", prompts: ["აირჩიე პირველი წერტილი", "აირჩიე მეორე წერტილი"],
        make: p => constructedPoint("midpoint", [p[0], p[1]], "შუაწერტილი") },
      { id: "perpbisector", ka: "შუამართობი", icon: "fa-arrows-left-right-to-line", pick: "point", prompts: ["აირჩიე პირველი წერტილი", "აირჩიე მეორე წერტილი"],
        make: p => {
          const mid = { X: () => (p[0].X() + p[1].X()) / 2, Y: () => (p[0].Y() + p[1].Y()) / 2 };
          lineEq(eqNormal(() => p[1].X() - p[0].X(), () => p[1].Y() - p[0].Y(), mid), "შუამართობი");
        } },
      { id: "anglebisector", ka: "ბისექტრისა", icon: "fa-angle-left", pick: "point", prompts: ["აირჩიე კუთხის ერთი წერტილი", "აირჩიე კუთხის წვერო", "აირჩიე მეორე გვერდის წერტილი"],
        make: p => {
          const dir = () => { const u = unit(p[1], p[0]), v = unit(p[1], p[2]); return [u[0] + v[0], u[1] + v[1]]; };
          lineEq(eqNormal(() => -dir()[1], () => dir()[0], p[1]), "ბისექტრისა");
        } },
      { id: "perpendicular", ka: "მართობი", icon: "fa-turn-up", pick: "point", prompts: ["აირჩიე წერტილი, რომლიდანაც გაივლის", "აირჩიე წრფის პირველი წერტილი", "აირჩიე წრფის მეორე წერტილი"],
        make: p => lineEq(eqNormal(() => p[2].X() - p[1].X(), () => p[2].Y() - p[1].Y(), p[0]), "მართობი") },
      { id: "parallel", ka: "პარალელური", icon: "fa-equals", pick: "point", prompts: ["აირჩიე წერტილი, რომლიდანაც გაივლის", "აირჩიე წრფის პირველი წერტილი", "აირჩიე წრფის მეორე წერტილი"],
        make: p => lineEq(eqNormal(() => -(p[2].Y() - p[1].Y()), () => p[2].X() - p[1].X(), p[0]), "პარალელური") },
      { id: "triangle", ka: "სამკუთხედი", icon: "fa-draw-polygon", pick: "point", prompts: ["აირჩიე პირველი წვერო", "აირჩიე მეორე წვერო", "აირჩიე მესამე წვერო"],
        make: p => {
          track(board.create("polygon", p, { fillColor: blue(), fillOpacity: 0.08, highlight: false, borders: { strokeColor: blue(), strokeWidth: 2, highlight: false }, vertices: { visible: true } }));
          const area = () => Math.abs((p[1].X() - p[0].X()) * (p[2].Y() - p[0].Y()) - (p[2].X() - p[0].X()) * (p[1].Y() - p[0].Y())) / 2;
          text(() => (p[0].X() + p[1].X() + p[2].X()) / 3, () => (p[0].Y() + p[1].Y() + p[2].Y()) / 3, () => `S = ${fmt(area())}`);
        } },
      { id: "ruler", ka: "სიგრძე", icon: "fa-ruler", pick: "point", prompts: ["აირჩიე პირველი წერტილი", "აირჩიე მეორე წერტილი"],
        make: p => text(() => (p[0].X() + p[1].X()) / 2, () => (p[0].Y() + p[1].Y()) / 2 + 0.4, () => fmt(p[0].Dist(p[1]))) },
      { id: "angle", ka: "კუთხე", icon: "fa-ruler-combined", pick: "point", prompts: ["აირჩიე კუთხის ერთი წერტილი", "აირჩიე კუთხის წვერო", "აირჩიე მეორე გვერდის წერტილი"],
        make: p => {
          track(board.create("angle", [p[0], p[1], p[2]], { radius: 0.8, withLabel: false, fillColor: blue(), fillOpacity: 0.15, strokeColor: blue(), highlight: false }));
          const value = () => { const u = unit(p[1], p[0]), v = unit(p[1], p[2]); return Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1]))) / deg; };
          const at = k => () => { const u = unit(p[1], p[0]), v = unit(p[1], p[2]); const d = [u[0] + v[0], u[1] + v[1]], n = Math.hypot(d[0], d[1]) || 1; return (k ? p[1].Y() : p[1].X()) + 1.35 * d[k] / n; };
          text(at(0), at(1), () => `${fmt(value())}°`);
        } },
      { id: "delete", ka: "წაშლა", icon: "fa-eraser", hint: "დააჭირე ობიექტს, რომ წაშალო (მასზე დამოკიდებული ობიექტებიც წაიშლება)." },
    ];
    const byId = Object.fromEntries(TOOLS.map(t => [t.id, t]));
    // the toolbar shows one button per group; a group with several tools drops its variants under the button
    const GROUPS = [
      { id: "move", tools: ["move"] },
      { id: "point", tools: ["point", "intersect", "midpoint"] },
      { id: "line", tools: ["segment", "line", "perpendicular", "parallel", "perpbisector", "anglebisector"] },
      { id: "circle", tools: ["circle", "compass", "circle3"] },
      { id: "polygon", tools: ["triangle"] },
      { id: "measure", tools: ["ruler", "angle"] },
      { id: "delete", tools: ["delete"] },
    ];
    const groupOf = id => GROUPS.find(g => g.tools.includes(id));
    const lastInGroup = {};

    // ---- construction tasks: compass-and-straightedge tools only; a point counts only if it was constructed (not placed by hand)
    const E = kind => live().filter(e => e.kind === kind);
    const dist = (p, x, y) => Math.hypot(p.X() - x, p.Y() - y);
    const through = (eq, x, y) => { const { a, b, c } = eq; return Math.abs(a * x + b * y + c) / Math.hypot(a, b) < 0.06; };
    // the line ax + by + c = 0 has direction (b, -a); d is a direction; 0.012 is about 0.7 degrees
    const parallelDir = (eq, d) => Math.abs(eq.b * d[1] + eq.a * d[0]) / (Math.hypot(eq.a, eq.b) * Math.hypot(d[0], d[1])) < 0.012;
    const perpendicularDir = (eq, d) => Math.abs(eq.b * d[0] - eq.a * d[1]) / (Math.hypot(eq.a, eq.b) * Math.hypot(d[0], d[1])) < 0.012;
    const COMPASS = ["move", "point", "segment", "line", "circle", "compass", "intersect", "delete"];
    const TASKS = [
      { id: "mid", ka: "მონაკვეთის შუაწერტილი", allowed: COMPASS,
        text: "ააგე AB მონაკვეთის შუაწერტილი ფარგლითა და სახაზავით. შენი წერტილი უნდა მიიღო გადაკვეთით, ხელით დადებული არ ჩაითვლება.",
        build(g) { g.seg(g.pt("A", -3, -1), g.pt("B", 3, 1)); },
        check: () => E("point").some(e => e.constructed && dist(e.obj, 0, 0) < 0.06) },
      { id: "equilateral", ka: "ტოლგვერდა სამკუთხედი", allowed: COMPASS,
        text: "ააგე წერტილი C ისე, რომ ABC იყოს ტოლგვერდა სამკუთხედი.",
        build(g) { g.seg(g.pt("A", -3, -2), g.pt("B", 3, -2)); },
        check: () => E("point").some(e => e.constructed && Math.abs(dist(e.obj, -3, -2) - 6) < 0.06 && Math.abs(dist(e.obj, 3, -2) - 6) < 0.06) },
      { id: "bisector", ka: "კუთხის ბისექტრისა", allowed: COMPASS,
        text: "ააგე ABC კუთხის ბისექტრისა: წრფე, რომელიც B წვეროდან გადის და კუთხეს ორ ტოლ ნაწილად ყოფს.",
        build(g) { const b = g.pt("B", -3, -2); g.seg(b, g.pt("A", 4, -2)); g.seg(b, g.pt("C", 1, 5)); },
        check() {
          const u = unit({ X: () => -3, Y: () => -2 }, { X: () => 4, Y: () => -2 }), v = unit({ X: () => -3, Y: () => -2 }, { X: () => 1, Y: () => 5 });
          const d = [u[0] + v[0], u[1] + v[1]];
          return E("line").some(e => !e.given && through(e.eq(), -3, -2) && parallelDir(e.eq(), d));
        } },
      { id: "perp", ka: "მართობი წერტილიდან", allowed: COMPASS,
        text: "ააგე წრფე, რომელიც გადის P წერტილზე და AB წრფის მართობულია.",
        build(g) { g.ln(g.pt("A", -5, -1), g.pt("B", 5, 2)); g.pt("P", -1, 4); },
        check: () => E("line").some(e => !e.given && through(e.eq(), -1, 4) && perpendicularDir(e.eq(), [10, 3])) },
      { id: "circum", ka: "შემოხაზული წრეწირი", allowed: COMPASS,
        text: "ააგე ABC სამკუთხედის შემოხაზული წრეწირი. ცენტრი უნდა მიიღო აგებით.",
        build(g) { const a = g.pt("A", -3, -0.5), b = g.pt("B", 3, -0.5), c = g.pt("C", 1, 3); g.seg(a, b); g.seg(b, c); g.seg(c, a); },
        check() {
          // circumcentre of A(-3, -0.5), B(3, -0.5), C(1, 3): on x = 0, equally far from A and C
          const oy = 0.75 / 7, R = Math.hypot(3, -0.5 - oy);
          return E("circle").some(e => { const c = e.circ(), ce = entry(e.centerObj); return ce && ce.constructed && Math.hypot(c.x, c.y - oy) < 0.08 && Math.abs(c.r - R) < 0.08; });
        } },
    ];

    function givens() {
      const g = {
        pt: (name, x, y) => point(x, y, { name, color: ink(), fixed: true, size: 4 }, { given: true }),
        seg: (p, q) => { line("segment", p, q); els[els.length - 1].given = true; els[els.length - 1].obj.setAttribute({ strokeColor: ink(), fixed: true }); },
        ln: (p, q) => { line("line", p, q); els[els.length - 1].given = true; els[els.length - 1].obj.setAttribute({ strokeColor: ink(), fixed: true }); },
      };
      return g;
    }

    // ---- board
    function buildBoard() {
      if (board) { JXG.JSXGraph.freeBoard(board); board = null; }
      els = []; sel = []; solved = false; temps = [];
      byGid.clear(); opObjs.clear(); waiting = [];
      const box = $("geoBox"), w = box.clientWidth || 600, h = box.clientHeight || 460;
      const s = Math.min(40, w / 17);          // pixels per unit: the whole task fits the width
      board = JXG.JSXGraph.initBoard("geoBox", {
        boundingbox: [-w / 2 / s, h / 2 / s, w / 2 / s, -h / 2 / s], axis: false, grid: false, showCopyright: false, showNavigation: w > 800,
        keepAspectRatio: true, zoom: { wheel: false, pinch: true }, pan: { enabled: true, needTwoFingers: true },
      });
      board.create("grid", [], { strokeColor: isDark() ? "rgba(255,255,255,.12)" : "rgba(37,39,46,.13)", majorStep: 1, highlight: false, strokeWidth: 1 });
      if (task) { curOp = { id: "g", n: 0, objs: [] }; task.build(givens()); curOp = null; }
      board.on("down", onDown);
      board.on("up", onUp);
      board.on("move", onMove);
      log.forEach(op => run(op));
      board.on("update", objectsSoon);
      applyFixed(); hint(); check();
    }

    // ---- objects list (name, what it is, its value); redrawn at most once a frame while points are dragged
    let objectsQueued = false;
    function objectsSoon() {
      if (objectsQueued || !$("geoObjects").open) return;
      objectsQueued = true;
      requestAnimationFrame(() => { objectsQueued = false; renderObjects(); });
    }
    const nameOf = o => esc(o.name || "").replace(/_\{([^}]*)\}/g, "<sub>$1</sub>");
    function renderObjects() {
      if (!board) return;
      const rows = live().map(e => {
        const o = e.obj;
        let what, value = "";
        if (e.kind === "point") {
          what = e.given ? "მოცემული" : e.label || "წერტილი";
          value = isFinite(o.X()) ? `(${fmt(o.X())}; ${fmt(o.Y())})` : "—";
        } else if (e.kind === "line") {
          what = e.given ? "მოცემული" : e.label || "წრფე";
          if (e.len) value = fmt(e.len());
        } else {
          what = e.label || "წრეწირი";
          const r = e.circ().r;
          value = isFinite(r) ? `r = ${fmt(r)}` : "";
        }
        return `<li><span>${nameOf(o)}</span><span>${what}</span><span>${value}</span></li>`;
      });
      $("geoList").innerHTML = rows.join("") || `<li class="empty">ჯერ არაფერია დახატული.</li>`;
    }

    const allowed = () => (task ? task.allowed : TOOLS.map(t => t.id));

    function renderTools() {
      const ok = allowed();
      const groups = GROUPS.map(g => {
        const ts = g.tools.filter(id => ok.includes(id));
        if (!ts.length) return "";
        const on = ts.includes(tool);
        const shown = byId[on ? tool : ts.includes(lastInGroup[g.id]) ? lastInGroup[g.id] : ts[0]];
        return `<button type="button" data-group="${g.id}" data-tools="${ts.join(" ")}" aria-pressed="${on}" title="${shown.ka}" aria-label="${shown.ka}"` +
          `${ts.length > 1 ? ' aria-haspopup="menu"' : ""}><i class="fas ${shown.icon}" aria-hidden="true"></i>${ts.length > 1 ? '<span class="more"></span>' : ""}</button>`;
      }).join("");
      $("geoTools").innerHTML = groups + `<span class="bd-sep"></span>` +
        `<button type="button" id="geoUndo" title="ბოლო ნაბიჯის გაუქმება" aria-label="გაუქმება"><i class="fas fa-rotate-left" aria-hidden="true"></i></button>` +
        `<button type="button" id="geoClear" title="ყველაფრის წაშლა" aria-label="გასუფთავება"><i class="fas fa-trash" aria-hidden="true"></i></button>`;
    }

    function openDrop(groupId) {
      const btn = $("geoTools").querySelector(`[data-group="${groupId}"]`), drop = $("geoDrop");
      drop.innerHTML = btn.dataset.tools.split(" ").map(id =>
        `<button type="button" role="menuitem" data-tool="${id}" aria-pressed="${id === tool}"><i class="fas ${byId[id].icon}" aria-hidden="true"></i>${byId[id].ka}</button>`).join("");
      const r = btn.getBoundingClientRect();
      drop.style.left = Math.max(8, Math.min(r.left, innerWidth - 270)) + "px";
      drop.style.top = r.bottom + 8 + "px";
      drop.hidden = false;
    }
    const closeDrop = () => { $("geoDrop").hidden = true; };

    function applyFixed() {   // while drawing, points don't move under the finger; only "move" drags them (never the given ones)
      els.forEach(e => { if (e.kind === "point") e.obj.setAttribute({ fixed: tool !== "move" || !!e.given }); });
    }

    function hint() {
      const t = byId[tool];
      $("geoHint").textContent = t.prompts ? `${t.ka}: ${t.prompts[sel.length]}` : t.hint;
    }

    function mark(o, on) {
      o.setAttribute(on ? { size: 6, color: "#d23a2c" } : { size: 4, color: o._base || blue() });
    }
    function clearSelection() {
      sel.forEach(o => {
        if (o.obj) { if (alive(o.obj)) o.obj.setAttribute({ strokeWidth: 2 }); }      // a picked line / circle (entry)
        else if (alive(o)) mark(o, false);
      });
      sel = [];
      if (board) dropTemps();
    }
    /** Applies one step; false if an object it needs isn't there yet. */
    function apply(op) {
      const fin = v => Number.isFinite(v) && Math.abs(v) < 1e4;
      if (op.k === "point") {
        if (!fin(op.x) || !fin(op.y)) return true;
        if (op.on) { const on = objOf(op.on); if (!on) return false; glider(op.x, op.y, on); } else point(op.x, op.y);
      } else if (op.k === "make") {
        const t = byId[op.tool];
        if (!t || !t.make || !Array.isArray(op.picks) || op.picks.length !== t.prompts.length) return true;
        if (op.picks.some(p => p && p.r && !objOf(p.r))) return false;
        if (t.pick === "point") {
          if (op.picks.some(p => !p || (p.r ? !isPoint(objOf(p.r)) : !(fin(p.x) && fin(p.y))))) return true;
          t.make(op.picks.map(p => (p.r ? objOf(p.r) : point(p.x, p.y))));
        } else {
          const chosen = op.picks.map(p => p && entry(objOf(p.r)));
          if (chosen.some(en => !en || (en.kind !== "line" && en.kind !== "circle"))) return true;
          t.make(chosen);
        }
      } else if (op.k === "del") {
        const o = objOf(op.r);
        if (o && !(entry(o) && entry(o).given)) { try { board.removeObject(o); } catch (err) { console.warn(err); } }
      } else if (op.k === "mv") {
        const o = objOf(op.r);
        if (o && isPoint(o) && fin(op.x) && fin(op.y) && !(entry(o) && entry(o).given)) { o.setPosition(JXG.COORDS_BY_USER, [op.x, op.y]); board.update(); }
      } else if (op.k === "undo") {
        (opObjs.get(op.op) || []).slice().reverse().forEach(o => { try { if (alive(o)) board.removeObject(o); } catch (err) { console.warn(err); } });
      }
      return true;
    }
    function run(op) {
      if (!op || typeof op.id !== "string") return;
      curOp = { id: op.id, n: 0, objs: [] };
      let done;
      try { done = apply(op); } catch (err) { console.warn(err); done = true; }
      if (curOp.objs.length) opObjs.set(op.id, curOp.objs);
      curOp = null;
      if (!done) { waiting.push(op); return; }
      for (let i = 0; i < waiting.length; i++) {           // a step that waited for this one can go now
        const w = waiting[i];
        curOp = { id: w.id, n: 0, objs: [] };
        let ok;
        try { ok = apply(w); } catch (err) { console.warn(err); ok = true; }
        if (curOp.objs.length) opObjs.set(w.id, curOp.objs);
        curOp = null;
        if (ok) { waiting.splice(i, 1); i = -1; }
      }
    }
    /** A step of mine: applied here, remembered for undo, and sent to the room. */
    function doOp(op) {
      op.id = newOpId();
      if (op.k === "clear") { log = []; buildBoard(); }
      else { run(op); log.push(op); }
      if (opObjs.has(op.id)) { myOps.push(op.id); if (myOps.length > 200) myOps.shift(); }
      sync.emit("geo", op);
      applyFixed(); hint(); check();
    }

    const under = e => board.getAllUnderMouse(e).filter(o => o instanceof JXG.GeometryElement);
    const isPoint = o => o.elementClass === JXG.OBJECT_CLASS_POINT;

    let temps = [];                                // preview points for picked empty spots
    function pickPoint(e) {
      const hits = under(e);
      const temp = hits.find(o => temps.includes(o));
      if (temp) return temp;
      const hit = hits.find(o => isPoint(o) && entry(o) && o._gid);
      if (hit) return hit;
      const [x, y] = board.getUsrCoordsOfMouse(e);
      const p = board.create("point", [snap(x), snap(y)], { size: 4, color: blue(), showInfobox: false, withLabel: false, highlight: false, fixed: true });
      p._base = blue();
      temps.push(p);
      return p;
    }
    function dropTemps() {
      temps.forEach(p => { try { if (alive(p)) board.removeObject(p); } catch (err) { console.warn(err); } });
      temps = [];
    }

    // dragging a point with "move": others see it move, and where it ends up is a step
    let dragged = null, dragFrom = null, moveTimer = 0;
    function onUp() {
      if (dragged) {
        const p = dragged;
        dragged = null;
        if (alive(p) && (Math.abs(p.X() - dragFrom[0]) > 1e-9 || Math.abs(p.Y() - dragFrom[1]) > 1e-9)) {
          const op = { k: "mv", r: p._gid, x: p.X(), y: p.Y(), id: newOpId() };
          log.push(op);
          sync.emit("geo", op);
        }
      }
      check();
    }
    function onMove() {
      if (!dragged || !sync.room || moveTimer) return;
      moveTimer = setTimeout(() => {
        moveTimer = 0;
        if (dragged && alive(dragged)) sync.emit("geomove", { r: dragged._gid, x: dragged.X(), y: dragged.Y() });
      }, 100);
    }

    function onDown(e) {
      const t = byId[tool], hits = under(e);
      if (tool === "move") {
        const p = hits.find(o => isPoint(o) && o._gid && entry(o) && !entry(o).given && !o.visProp.fixed);
        dragged = p || null;
        dragFrom = p ? [p.X(), p.Y()] : null;
        return;
      }
      if (tool === "point") {
        const on = hits.find(o => entry(o) && o._gid && (entry(o).kind === "line" || entry(o).kind === "circle"));
        const [x, y] = board.getUsrCoordsOfMouse(e);
        if (hits.some(o => isPoint(o) && entry(o))) return;
        doOp(on ? { k: "point", x, y, on: on._gid } : { k: "point", x: snap(x), y: snap(y) });
        return;
      }
      if (tool === "delete") {
        // a polygon's side or corner deletes the whole polygon; the given figure of a task stays
        const own = o => (o._gid ? o : o.parentPolygon && o.parentPolygon._gid ? o.parentPolygon : null);
        const hit = hits.sort((p, q) => isPoint(q) - isPoint(p)).map(own).find(o => o && !(entry(o) && entry(o).given));
        if (hit) doOp({ k: "del", r: hit._gid });
        return;
      }
      if (t.pick === "point") {
        const p = pickPoint(e);
        if (sel.includes(p)) return;
        sel.push(p); mark(p, true);
        if (sel.length < t.prompts.length) { hint(); return; }
        const picks = sel.map(q => (temps.includes(q) ? { x: q.X(), y: q.Y() } : { r: q._gid }));
        clearSelection();
        dropTemps();
        doOp({ k: "make", tool, picks });
      } else {
        const hit = hits.map(entry).find(en => en && en.obj._gid && (en.kind === "line" || en.kind === "circle"));
        if (!hit || sel.includes(hit)) return;
        sel.push(hit);
        hit.obj.setAttribute({ strokeWidth: 4 });
        if (sel.length < t.prompts.length) { hint(); return; }
        const picks = sel.map(en => ({ r: en.obj._gid }));
        sel.forEach(en => en.obj.setAttribute({ strokeWidth: 2 }));
        sel = [];
        doOp({ k: "make", tool, picks });
      }
    }

    function check() {
      const msg = $("geoMsg");
      if (!task) { msg.textContent = ""; msg.classList.remove("is-ok"); renderObjects(); return; }
      solved = !!task.check();
      renderObjects();
      msg.textContent = solved ? "ყოჩაღ! აგება სწორია." : "";
      msg.classList.toggle("is-ok", solved);
    }

    function setTool(id) {
      if (!allowed().includes(id)) id = "move";
      clearSelection();
      tool = id;
      lastInGroup[groupOf(id).id] = id;
      renderTools();
      applyFixed(); hint();
    }
    /** Takes back my last step that still has something on the board (never somebody else's). */
    function undo() {
      clearSelection();
      while (myOps.length) {
        const id = myOps.pop();
        if ((opObjs.get(id) || []).some(alive)) { doOp({ k: "undo", op: id }); return; }
      }
      hint(); check();
    }
    function setTask(id) {
      task = TASKS.find(t => t.id === id) || null;
      if (!sync.room) { log = []; myOps.length = 0; }       // in a room the shared construction stays
      $("geoText").textContent = task ? task.text : "თავისუფალი ნახაზი: ყველა ხელსაწყო ჩართულია.";
      tool = "move";
      renderTools();
      if (board) buildBoard();
    }

    function bind() {
      $("geoTask").innerHTML = `<option value="">თავისუფალი ნახაზი</option>` + TASKS.map(t => `<option value="${t.id}">${t.ka}</option>`).join("");
      $("geoTask").addEventListener("change", e => setTask(e.target.value));
      $("geoTools").addEventListener("click", e => {
        const b = e.target.closest("button");
        if (!b) return;
        if (b.id === "geoUndo") { closeDrop(); undo(); return; }
        if (b.id === "geoClear") { closeDrop(); clearSelection(); doOp({ k: "clear" }); return; }
        const ts = (b.dataset.tools || "").split(" ").filter(Boolean);
        if (!ts.length) return;
        // the group's last-used tool is picked at once; a group with variants also opens its menu
        setTool(ts.includes(lastInGroup[b.dataset.group]) ? lastInGroup[b.dataset.group] : ts[0]);
        if (ts.length > 1) openDrop(b.dataset.group); else closeDrop();
      });
      $("geoDrop").addEventListener("click", e => {
        const b = e.target.closest("button[data-tool]");
        if (!b) return;
        setTool(b.dataset.tool);
        closeDrop();
      });
      document.addEventListener("pointerdown", e => { if (!e.target.closest("#geoDrop, #geoTools")) closeDrop(); });
      document.addEventListener("keydown", e => { if (e.key === "Escape") closeDrop(); });
      $("geoObjects").addEventListener("toggle", () => { if ($("geoObjects").open) renderObjects(); });
      new MutationObserver(() => { if (board) buildBoard(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    }

    return {
      start() {
        if (tools.geometry) { if (board) board.update(); return; }
        tools.geometry = true;
        $("geoObjects").open = innerWidth > 800;   // a list beside the drawing on computers, a folded chip on phones
        bind();
        setTask("");
        loadJSX().then(() => { $("geoLoading").hidden = true; buildBoard(); })
          .catch(e => { console.error(e); $("geoLoading").textContent = "ბიბლიოთეკა ვერ ჩაიტვირთა. შეამოწმე ინტერნეტი და სცადე თავიდან."; });
      },
      undo,
      /** Joining a room: its construction (a list of steps) replaces mine; tasks are for practising alone. */
      setRoom(steps) {
        if (task) setTask("");
        $("geoTaskNote").classList.add("in-room");
        $("geoText").textContent = "ოთახის საერთო ნახაზი: ყველა ერთად აგებს. „გაუქმება“ შენს ბოლო ნაბიჯს აუქმებს.";
        log = (Array.isArray(steps) ? steps : []).filter(okStep);
        myOps.length = 0;
        if (board) buildBoard();
      },
      remote(op) {
        if (!okStep(op)) return;
        if (op.k === "clear") { log = []; if (board) buildBoard(); return; }
        log.push(op);
        if (board) { run(op); applyFixed(); hint(); check(); }
      },
      remoteMove(d) {
        const o = board && d && objOf(d.r);
        if (o && isPoint(o) && o !== dragged && [d.x, d.y].every(Number.isFinite)) { o.setPosition(JXG.COORDS_BY_USER, [d.x, d.y]); board.update(); }
      },
    };
  })();

  // ================================================================ start
  problem.start();
  openTool(["graph", "geometry"].includes(params.get("tool")) ? params.get("tool") : "draw", false);
  // for room.js (board rooms): the modules and the room link
  window.BoardHooks = { sync, problem, picker, draw, graph, geometry, currentProblem: () => problemId, openTool };
  document.body.dataset.boardReady = "1";   // for tests
})();
