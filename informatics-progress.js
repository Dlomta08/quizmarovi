/*
 * Informatics progress (only on /informatics pages; theory.js calls it): which practice problems a student has solved,
 * which topics they have opened, and the topic map.
 *
 *   localStorage
 *     inf-cf-handle   the student's Codeforces handle (typed once on any informatics page)
 *     inf-cf-solved   { handle, at, keys: ["cf:1829E", …] }: accepted problems from the Codeforces API, refreshed when
 *                     older than CF_FRESH or by the "განახლება" button
 *     inf-solved      { "<key>": 1 }: problems ticked by hand (CSES has no API; a Codeforces problem solved in a
 *                     parallel division has another id, so those can be ticked too)
 *     inf-read        { "<topic-id>": <time first opened> }
 *     inf-view        "list" | "map": the last view of /informatics (?view=map / ?view=list win)
 *   Problem keys: "cf:<contest><index>" (codeforces.com/problemset/problem/1829/E → cf:1829E), "cses:<task>", else "url:<url>".
 *   Nothing goes to our database: the only request is to codeforces.com/api/user.status, with the handle the student typed.
 *
 *   InfProgress.enhanceTopic(app, row)   topic page: marks it opened, adds the Codeforces bar and the tick boxes to "ივარჯიშე"
 *   InfProgress.mountIndex(opts)         /informatics: the bar, the list / map switch, the progress on each topic
 * Data: data/informatics-theory.json rows carry `pre` (prerequisites) and `practice` ([[name, url]…], tools/build-theory-index.js).
 */
(function () {
  "use strict";

  const K = { handle: "inf-cf-handle", cf: "inf-cf-solved", manual: "inf-solved", read: "inf-read", view: "inf-view" };
  const CF_FRESH = 10 * 60 * 1000;
  // the algorithm lab (algo.html): its link on /informatics, and the simulation each topic page opens
  const LAB = "algo.html";
  const LAB_SIM = { bfs: "graph-bfs", dfs: "graph-dfs", dijkstra: "graph-dijkstra", knapsack: "knapsack", "dp-intro": "lcs", "graph-representation": "graph-bfs" };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, typeof v === "string" ? v : JSON.stringify(v)); } catch (e) { /* private mode */ } };
  const changed = () => window.dispatchEvent(new Event("inf-progress"));

  // ================================================================ store
  function keyOf(url) {
    let m = /codeforces\.com\/(?:problemset\/problem|contest|gym)\/(\d+)\/(?:problem\/)?([A-Za-z]\d?)/.exec(url);
    if (m) return `cf:${m[1]}${m[2].toUpperCase()}`;
    m = /cses\.fi\/problemset\/task\/(\d+)/.exec(url);
    if (m) return `cses:${m[1]}`;
    return "url:" + url;
  }
  const isCF = key => key.startsWith("cf:");
  const handle = () => { try { return localStorage.getItem(K.handle) || ""; } catch (e) { return ""; } };
  let cfSet = null;
  function cfKeys() {
    const c = load(K.cf, null);
    if (!c || c.handle !== handle()) { cfSet = new Set(); return cfSet; }
    if (!cfSet || cfSet._at !== c.at) { cfSet = new Set(c.keys || []); cfSet._at = c.at; }
    return cfSet;
  }
  const byCF = key => isCF(key) && cfKeys().has(key);
  const byHand = key => !!load(K.manual, {})[key];
  const solved = key => byCF(key) || byHand(key);
  function tick(key, on) {
    const m = load(K.manual, {});
    if (on) m[key] = 1; else delete m[key];
    save(K.manual, m);
    changed();
  }
  const isRead = id => !!load(K.read, {})[id];
  function markRead(id) {
    const r = load(K.read, {});
    if (!r[id]) { r[id] = Date.now(); save(K.read, r); }
  }
  /** { solved, total } of a topic row's practice links */
  function count(row) {
    const links = row.practice || [];
    return { solved: links.filter(l => solved(keyOf(l[1]))).length, total: links.length };
  }

  // ================================================================ Codeforces
  let syncing = null, lastError = "";
  /** Fetches the handle's accepted problems. force = even if the cache is fresh. Resolves to "" or an error message. */
  function sync(force) {
    const h = handle();
    if (!h) return Promise.resolve("");
    const c = load(K.cf, null);
    if (!force && c && c.handle === h && Date.now() - c.at < CF_FRESH) return Promise.resolve("");
    if (syncing) return syncing;
    changed();
    syncing = fetch(`https://codeforces.com/api/user.status?handle=${encodeURIComponent(h)}`)
      .then(r => r.json().catch(() => ({ status: "FAILED", comment: "HTTP " + r.status })))
      .then(d => {
        if (d.status !== "OK") {
          return /not found/i.test(d.comment || "") ? "ასეთი მომხმარებელი Codeforces-ზე ვერ მოიძებნა." : "Codeforces ახლა არ პასუხობს. სცადე მოგვიანებით.";
        }
        const keys = new Set();
        d.result.forEach(s => { if (s.verdict === "OK" && s.problem && s.problem.contestId) keys.add(`cf:${s.problem.contestId}${s.problem.index}`); });
        save(K.cf, { handle: h, at: Date.now(), keys: [...keys] });
        return "";
      })
      .catch(() => "Codeforces-თან კავშირი ვერ შედგა. სცადე მოგვიანებით.")
      .then(err => { lastError = err; syncing = null; changed(); return err; });
    return syncing;
  }
  function setHandle(h) {
    h = h.trim().replace(/^@/, "");
    if (h) save(K.handle, h); else { try { localStorage.removeItem(K.handle); localStorage.removeItem(K.cf); } catch (e) { /* */ } }
    lastError = "";
    cfSet = null;
    changed();
    return h ? sync(true) : Promise.resolve("");
  }
  const ago = t => {
    const m = Math.round((Date.now() - t) / 60000);
    return m < 1 ? "ახლახან" : m < 60 ? `${m} წთ-ის წინ` : m < 60 * 24 ? `${Math.round(m / 60)} სთ-ის წინ` : `${Math.round(m / 1440)} დღის წინ`;
  };

  /** The Codeforces bar: a handle form, or the connected handle with refresh / disconnect. `summary()` = text after it. */
  function cfBar(el, summary) {
    function draw() {
      const h = handle();
      const c = load(K.cf, null);
      const extra = summary ? summary() : "";
      if (!h) {
        el.innerHTML = `<form class="inf-cf-form">
            <label for="infCf"><i class="fas fa-link" aria-hidden="true"></i> შენი Codeforces-ის სახელი — ამოხსნილი ამოცანები თავისით მოინიშნება</label>
            <span><input id="infCf" name="h" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="handle" maxlength="24" required>
            <button type="submit" class="inf-cf-btn">დაკავშირება</button></span>
          </form>
          <small>CSES-ის ამოცანებს ხელით მონიშნავ <i class="fas fa-check" aria-hidden="true"></i>.${extra ? " " + extra : ""}</small>`;
        el.querySelector("form").addEventListener("submit", e => { e.preventDefault(); setHandle(e.target.h.value); });
        return;
      }
      const state = syncing ? `<span class="inf-cf-state"><i class="fas fa-spinner fa-spin" aria-hidden="true"></i> მოწმდება…</span>`
        : lastError ? `<span class="inf-cf-state is-error">${esc(lastError)}</span>`
        : c && c.handle === h ? `<span class="inf-cf-state">განახლდა ${ago(c.at)}</span>` : "";
      el.innerHTML = `<div class="inf-cf-on">
          <span><i class="fas fa-link" aria-hidden="true"></i> Codeforces: <a href="https://codeforces.com/profile/${encodeURIComponent(h)}" target="_blank" rel="noopener">${esc(h)}</a></span>
          ${state}
          <span class="inf-cf-actions"><button type="button" data-cf="sync"${syncing ? " disabled" : ""}>განახლება</button><button type="button" data-cf="off">გათიშვა</button></span>
        </div>${extra ? `<small>${extra}</small>` : ""}`;
      el.querySelector('[data-cf="sync"]').addEventListener("click", () => sync(true));
      el.querySelector('[data-cf="off"]').addEventListener("click", () => setHandle(""));
    }
    // a redraw while the handle is being typed would wipe it
    window.addEventListener("inf-progress", () => {
      const input = el.querySelector("input");
      if (!handle() && input && document.activeElement === input) return;
      draw();
    });
    draw();
    sync(false);
  }

  // ================================================================ topic page
  function enhanceTopic(app, row) {
    markRead(row.id);
    const head = [...app.querySelectorAll(".th-content h2")].find(h => h.textContent.trim() === "ივარჯიშე");
    const ul = head && head.nextElementSibling && head.nextElementSibling.tagName === "UL" ? head.nextElementSibling : null;
    if (!ul) return;
    const items = [...ul.children].map(li => ({ li, a: li.querySelector('a[href^="http"]') })).filter(x => x.a);
    ul.classList.add("inf-practice");
    const bar = document.createElement("div");
    bar.className = "inf-cf";
    ul.before(bar);
    items.forEach(({ li, a }) => {
      const key = keyOf(a.href);
      li.dataset.key = key;
      li.insertAdjacentHTML("afterbegin", `<button type="button" class="inf-tick"><i class="fas fa-check" aria-hidden="true"></i></button>`);
      li.querySelector(".inf-tick").addEventListener("click", () => { if (!byCF(key)) tick(key, !byHand(key)); });
    });
    const lab = LAB_SIM[row.id];
    if (lab) {
      const meta = app.querySelector(".th-meta");
      if (meta) meta.insertAdjacentHTML("beforeend", `<a class="th-btn inf-lab-btn" href="${LAB}?sim=${lab}"><i class="fas fa-shapes" aria-hidden="true"></i> ლაბორატორიაში</a>`);
    }
    const pill = document.createElement("span");
    pill.className = "inf-solved-pill";
    const metaBtn = app.querySelector(".th-meta .th-btn");
    if (metaBtn) metaBtn.after(pill);

    const done = () => items.filter(x => solved(x.li.dataset.key)).length;
    function paint() {
      items.forEach(({ li }) => {
        const key = li.dataset.key, auto = byCF(key), on = auto || byHand(key);
        const b = li.querySelector(".inf-tick");
        li.classList.toggle("is-solved", on);
        b.setAttribute("aria-pressed", String(on));
        b.classList.toggle("is-auto", auto);
        b.title = auto ? "Codeforces-ზე ამოხსნილია" : on ? "მონიშნულია ამოხსნილად — მოხსენი მონიშვნა" : "მონიშნე ამოხსნილად";
        b.setAttribute("aria-label", b.title);
      });
      const n = done();
      pill.hidden = !n;
      pill.innerHTML = `<i class="fas fa-check" aria-hidden="true"></i> ${n}/${items.length} ამოხსნილი`;
      pill.classList.toggle("is-all", n === items.length);
    }
    window.addEventListener("inf-progress", paint);
    paint();
    cfBar(bar, () => `ამ თემიდან ამოხსნილია ${done()} / ${items.length}.`);
  }

  // ================================================================ /informatics: list / map
  /** opts: { app, list, rows, visible, topicHref, tags, renderList } — theory.js's own list renderer is renderList(). */
  function mountIndex(opts) {
    const { app, list, rows, visible, topicHref, tags, renderList } = opts;
    const shown = () => rows.filter(r => visible(r.id));
    const q = new URLSearchParams(location.search).get("view");
    let view = q === "map" || q === "list" ? q : load(K.view, "list") === "map" ? "map" : "list";

    const head = app.querySelector(".th-index-head");
    head.insertAdjacentHTML("afterend", `<div class="inf-index-bar">
        <div class="inf-views" role="group" aria-label="ხედი">
          <button type="button" data-view="list"><i class="fas fa-list" aria-hidden="true"></i> სია</button>
          <button type="button" data-view="map"><i class="fas fa-diagram-project" aria-hidden="true"></i> რუკა</button>
        </div>
        <div class="inf-totals" aria-live="polite"></div>
        <a class="inf-lab-link" href="${LAB}"><i class="fas fa-shapes" aria-hidden="true"></i> ალგორითმების ლაბორატორია</a>
      </div>
      <div class="inf-cf"></div>`);
    const totals = app.querySelector(".inf-totals");
    const views = app.querySelector(".inf-views");

    function summary() {
      const rs = shown();
      let s = 0, t = 0;
      rs.forEach(r => { const c = count(r); s += c.solved; t += c.total; });
      return { read: rs.filter(r => isRead(r.id)).length, topics: rs.length, solved: s, total: t };
    }
    function paint() {
      views.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.view === view)));
      const s = summary();
      totals.innerHTML = `<span><b>${s.read}</b>/${s.topics} თემა გახსნილი</span><span><b>${s.solved}</b>/${s.total} ამოცანა ამოხსნილი</span>`;
      app.querySelector(".th-index").classList.toggle("is-map", view === "map");
      if (view === "map") renderMap(list, shown(), topicHref, tags);
      else { renderList(); decorateList(); }
    }
    function decorateList() {
      list.querySelectorAll("a.th-topic").forEach(a => {
        const r = rows.find(x => x.id === a.dataset.id);
        if (!r) return;
        const c = count(r);
        a.classList.toggle("is-read", isRead(r.id));
        a.classList.toggle("is-done", c.total > 0 && c.solved === c.total);
        const small = a.querySelector("small:last-child");
        if (small) small.innerHTML = c.solved ? `<i class="fas fa-check" aria-hidden="true"></i> ${c.solved}/${c.total}` : isRead(r.id) ? "გახსნილი" : "";
      });
    }
    views.addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b || b.dataset.view === view) return;
      view = b.dataset.view;
      save(K.view, view);
      const u = new URLSearchParams(location.search);
      u.set("view", view);
      history.replaceState(null, "", location.pathname + "?" + u + location.hash);
      paint();
    });
    window.addEventListener("inf-progress", () => paint());
    let w = window.innerWidth, timer = 0;
    window.addEventListener("resize", () => {
      if (view !== "map" || Math.abs(window.innerWidth - w) < 40) return;
      w = window.innerWidth;
      clearTimeout(timer);
      timer = setTimeout(paint, 150);
    });
    cfBar(app.querySelector(".inf-cf"));
    paint();
  }

  // ---------------------------------------------------------------- the map
  /** Status of a topic: done (all its problems solved), started (some), read (opened), next (not opened, every
   *  prerequisite opened), new. */
  function statusOf(r) {
    const c = count(r);
    if (c.total && c.solved === c.total) return "done";
    if (c.solved) return "started";
    if (isRead(r.id)) return "read";
    return (r.pre || []).every(isRead) ? "next" : "new";
  }

  /** Layered layout: a topic sits below all its prerequisites; at most `cols` per row (a full row pushes it down);
   *  in a row, ordered by the mean position of its prerequisites. Edges: only the direct ones (transitive reduction). */
  function layout(rows, cols) {
    const byId = new Map(rows.map((r, i) => [r.id, { r, i, pre: (r.pre || []).filter(p => rows.some(x => x.id === p)) }]));
    const depth = new Map();
    const dep = id => {
      if (depth.has(id)) return depth.get(id);
      depth.set(id, 0);
      const n = byId.get(id);
      const d = n.pre.length ? 1 + Math.max(...n.pre.map(dep)) : 0;
      depth.set(id, d);
      return d;
    };
    rows.forEach(r => dep(r.id));
    const order = rows.slice().sort((a, b) => depth.get(a.id) - depth.get(b.id) || byId.get(a.id).i - byId.get(b.id).i);
    const layers = [], layerOf = new Map(), x = new Map();
    order.forEach(r => {
      const n = byId.get(r.id);
      let L = n.pre.length ? 1 + Math.max(...n.pre.map(p => layerOf.get(p))) : 0;
      while ((layers[L] || []).length >= cols) L++;
      (layers[L] = layers[L] || []).push(r.id);
      layerOf.set(r.id, L);
    });
    layers.forEach(ids => {
      const bary = id => { const p = byId.get(id).pre; return p.length ? p.reduce((s, q) => s + x.get(q), 0) / p.length : (cols - 1) / 2; };
      ids.sort((a, b) => bary(a) - bary(b) || byId.get(a).i - byId.get(b).i);
      // slots centred in the row, then pulled toward the prerequisites where there is room
      const k = ids.length, start = (cols - k) / 2;
      const want = ids.map(id => bary(id));
      const pos = ids.map((_, j) => start + j);
      for (let pass = 0; pass < 3; pass++) {
        for (let j = 0; j < k; j++) {
          const lo = j ? pos[j - 1] + 1 : 0, hi = j < k - 1 ? pos[j + 1] - 1 : cols - 1;
          pos[j] = Math.min(hi, Math.max(lo, (pos[j] + want[j]) / 2));
        }
      }
      ids.forEach((id, j) => x.set(id, pos[j]));
    });
    // direct edges only: drop p → c when p is also reached through another prerequisite of c
    const anc = new Map();
    const ancestors = id => {
      if (anc.has(id)) return anc.get(id);
      const s = new Set();
      byId.get(id).pre.forEach(p => { s.add(p); ancestors(p).forEach(a => s.add(a)); });
      anc.set(id, s);
      return s;
    };
    const edges = [];
    rows.forEach(r => {
      const pre = byId.get(r.id).pre;
      pre.forEach(p => { if (!pre.some(o => o !== p && ancestors(o).has(p))) edges.push([p, r.id]); });
    });
    return { layers, layerOf, x, edges, ancestors };
  }

  const STATUS_TEXT = { done: "ყველა ამოხსნილი", started: "ამოხსნას იწყებ", read: "გახსნილი", next: "შეგიძლია დაიწყო", new: "ჯერ ადრეა" };
  function renderMap(list, rows, topicHref, tags) {
    const avail = list.clientWidth;   // the whole column between the page margins (.th-index.is-map has no max-width)
    const phone = avail < 600;
    const GAP = phone ? 7 : 10, VGAP = phone ? 30 : 40, NH = phone ? 80 : 86;
    const cols = Math.max(2, Math.min(7, Math.floor((avail + GAP) / ((phone ? 96 : 124) + GAP))));
    const NW = Math.floor((avail - (cols - 1) * GAP) / cols);
    const L = layout(rows, cols);
    const W = cols * NW + (cols - 1) * GAP, H = L.layers.length * (NH + VGAP) - VGAP;
    const px = id => L.x.get(id) * (NW + GAP), py = id => L.layerOf.get(id) * (NH + VGAP);
    const path = ([a, b]) => {
      const x1 = px(a) + NW / 2, y1 = py(a) + NH, x2 = px(b) + NW / 2, y2 = py(b);
      const m = Math.max(24, (y2 - y1) / 2);
      return `M${x1} ${y1} C${x1} ${y1 + m} ${x2} ${y2 - m} ${x2} ${y2}`;
    };
    const legend = Object.keys(STATUS_TEXT).map(s => `<span class="inf-map-key" data-status="${s}"><i></i>${STATUS_TEXT[s]}</span>`).join("") +
      tags.area.map(a => `<span class="inf-map-key inf-map-area" data-area="${a.id}"><i></i>${esc(a.ka)}</span>`).join("");
    list.innerHTML = `<div class="inf-map-wrap">
      <p class="inf-map-help">ისარი აჩვენებს, რომელი თემა რომელს სჭირდება. მიიტანე თემაზე — გამოჩნდება, რა უნდა იცოდე მანამდე.</p>
      <div class="inf-map-legend">${legend}</div>
      <div class="inf-map" style="width:${W}px;height:${H}px">
        <svg class="inf-map-edges" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">
          ${L.edges.map(e => `<path d="${path(e)}" data-from="${e[0]}" data-to="${e[1]}"/>`).join("")}
        </svg>
        ${rows.map(r => {
          const c = count(r), st = statusOf(r);
          return `<a class="inf-node" href="${topicHref(r.id)}" data-id="${r.id}" data-area="${r.area}" data-status="${st}"
              style="left:${px(r.id)}px;top:${py(r.id)}px;width:${NW}px;height:${NH}px" title="${esc(r.title)} — ${STATUS_TEXT[st]}">
            <span class="inf-node-title">${esc(r.title)}</span>
            <span class="inf-node-foot">${c.total ? `<span class="inf-node-bar"><i style="width:${(100 * c.solved / c.total).toFixed(0)}%"></i></span><small>${c.solved}/${c.total}</small>` : ""}
              ${st === "done" ? `<i class="fas fa-check" aria-hidden="true"></i>` : st === "next" ? `<i class="fas fa-arrow-right" aria-hidden="true"></i>` : ""}</span>
          </a>`;
        }).join("")}
      </div></div>`;
    // hover / focus: the topic's whole chain of prerequisites
    const map = list.querySelector(".inf-map");
    function light(id) {
      map.classList.toggle("is-tracing", !!id);
      const set = id ? new Set([id, ...L.ancestors(id)]) : new Set();
      map.querySelectorAll(".inf-node").forEach(n => n.classList.toggle("is-on", set.has(n.dataset.id)));
      map.querySelectorAll("path").forEach(p => p.classList.toggle("is-on", set.has(p.dataset.from) && set.has(p.dataset.to)));
    }
    map.addEventListener("pointerover", e => { const n = e.target.closest(".inf-node"); light(n && n.dataset.id); });
    map.addEventListener("pointerleave", () => light(null));
    map.addEventListener("focusin", e => { const n = e.target.closest(".inf-node"); light(n && n.dataset.id); });
    map.addEventListener("focusout", () => light(null));
  }

  window.InfProgress = { keyOf, solved, tick, isRead, markRead, count, sync, setHandle, handle, enhanceTopic, mountIndex, layout, statusOf };
})();
