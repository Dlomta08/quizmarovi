/*
 * Algorithm lab (algo.html, informatics; looks like the physics lab: lab.css + algo.css).
 *   ?sim=graph-bfs | graph-dfs | graph-dijkstra   your own graph: add vertices and edges, pick start / target, run it
 *   ?sim=maze                                      a grid: walls, swamps (cost 5), random maze; BFS / DFS / Dijkstra
 *   ?sim=knapsack | lcs                            DP tables filling cell by cell, arrows to the cells each value comes from
 * Every run is worked out at once into a list of frames (snapshots); the play bar walks through them, so stepping back
 * is free. Any edit computes the frames again from the start.
 * Saved in localStorage: algo:graph, algo:maze, algo:knapsack, algo:lcs (the inputs only), algo:speed.
 * Links in: /informatics (the list's bar) and the bfs, dfs, dijkstra, dp-intro, knapsack pages (informatics-progress.js).
 */
(function () {
  "use strict";

  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } };
  const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const topicUrl = id => LOCAL ? `/informatics/${id}.html` : `/informatics/${id}`;
  const NS = "http://www.w3.org/2000/svg";
  const num = v => (v === Infinity ? "∞" : v == null ? "" : String(v));

  const SIMS = [
    { id: "graph-bfs", group: "graphs", icon: "fa-water", title: "BFS შენს გრაფზე", sim: "graph", alg: "bfs", topic: "bfs" },
    { id: "graph-dfs", group: "graphs", icon: "fa-route", title: "DFS შენს გრაფზე", sim: "graph", alg: "dfs", topic: "dfs" },
    { id: "graph-dijkstra", group: "graphs", icon: "fa-weight-hanging", title: "დეიქსტრა წონიან გრაფზე", sim: "graph", alg: "dijkstra", topic: "dijkstra" },
    { id: "maze", group: "graphs", icon: "fa-border-all", title: "ლაბირინთი: BFS, DFS, დეიქსტრა", sim: "maze", topic: "bfs" },
    { id: "knapsack", group: "dp", icon: "fa-suitcase", title: "ზურგჩანთა (0/1)", sim: "dp", prob: "knapsack", topic: "knapsack" },
    { id: "lcs", group: "dp", icon: "fa-table-cells", title: "უდიდესი საერთო ქვემიმდევრობა", sim: "dp", prob: "lcs", topic: "dp-intro" },
  ];
  const GROUPS = { graphs: "გრაფები", dp: "დინამიური პროგრამირება" };
  const ALG = { bfs: "BFS (სიგანეში)", dfs: "DFS (სიღრმეში)", dijkstra: "დეიქსტრა" };

  // ================================================================ player: walks through the frames
  const player = {
    frames: [], i: 0, timer: 0, render: null,
    set(frames, render) { this.stop(); this.frames = frames; this.render = render; this.show(0); },
    show(i) {
      this.i = Math.max(0, Math.min(this.frames.length - 1, i));
      const f = this.frames[this.i];
      if (!f) return;
      this.render(f, this.i);
      $("#alSay").innerHTML = f.say || "";
      $("#alCount").textContent = `${this.i + 1} / ${this.frames.length}`;
      $("#alBack1").disabled = this.i === 0;
      $("#alNext").disabled = this.i === this.frames.length - 1;
      this.label();
    },
    label() {
      const end = this.i === this.frames.length - 1;
      $("#alPlay").classList.toggle("is-on", !!this.timer);
      $("#alPlay").innerHTML = this.timer ? `<i class="fas fa-pause" aria-hidden="true"></i><span>პაუზა</span>`
        : end && this.frames.length > 1 ? `<i class="fas fa-rotate-left" aria-hidden="true"></i><span>თავიდან</span>`
        : `<i class="fas fa-play" aria-hidden="true"></i><span>${this.i ? "გაგრძელება" : "გაშვება"}</span>`;
    },
    delay() { return 900 / +$("#alSpeed").value; },
    play() {
      if (this.i === this.frames.length - 1) this.show(0);
      const tick = () => {
        if (this.i >= this.frames.length - 1) { this.stop(); return; }
        this.show(this.i + 1);
        this.timer = setTimeout(tick, this.delay());
      };
      this.timer = setTimeout(tick, Math.min(300, this.delay()));
      this.label();
    },
    stop() { clearTimeout(this.timer); this.timer = 0; if (this.frames.length) this.label(); },
    toggle() { if (this.timer) this.stop(); else this.play(); },
    step(d) { this.stop(); this.show(this.i + d); },
  };

  // ================================================================ graph algorithms → frames
  // adj[u] = [{ v, w }] (sorted), L(u) = the vertex's name. Frame: { cur, edge, st, d, p, ds, say, path }
  // st: 0 not seen, 1 waiting (queue / stack / heap), 2 done
  function runGraph(alg, n, adj, s, t, L) {
    const F = [];
    const st = Array(n).fill(0), p = Array(n).fill(-1);
    const d = Array(n).fill(alg === "dijkstra" ? Infinity : null);
    let cur = -1, edge = null, ds = () => [];
    const snap = (say, extra) => F.push(Object.assign({ cur, edge, st: st.slice(), d: d.slice(), p: p.slice(), ds: ds(), say }, extra || {}));
    const pathTo = v => { const out = []; for (let x = v; x !== -1; x = p[x]) out.unshift(x); return out; };
    if (s < 0 || s >= n) { F.push({ cur: -1, edge: null, st, d, p, ds: [], say: "აირჩიე საწყისი წვერო." }); return F; }
    const found = (v, what) => snap(`მივედით <b>${L(v)}</b>-მდე! ${what}`, { path: pathTo(v) });

    if (alg === "bfs") {
      const q = []; let head = 0;
      ds = () => q.slice(head).map(L);
      d[s] = 0; st[s] = 1; q.push(s);
      snap(`ვიწყებთ <b>${L(s)}</b>-დან: d[${L(s)}] = 0, ის რიგში ჩავდეთ.`);
      while (head < q.length) {
        const u = q[head++]; cur = u; edge = null; st[u] = 2;
        snap(`რიგის თავიდან ამოვიღეთ <b>${L(u)}</b> (d = ${d[u]}). ახლა მის მეზობლებს ვნახავთ.`);
        if (u === t) { found(u, `უმოკლესი გზა ${d[u]} წიბოსგან შედგება.`); return F; }
        for (const { v } of adj[u]) {
          edge = [u, v];
          if (st[v] === 0) {
            st[v] = 1; d[v] = d[u] + 1; p[v] = u; q.push(v);
            snap(`<b>${L(v)}</b> ახალია: d[${L(v)}] = d[${L(u)}] + 1 = ${d[v]}. ჩავდეთ რიგის ბოლოში.`);
          } else snap(`<b>${L(v)}</b> უკვე ვნახეთ — გამოვტოვებთ.`);
        }
        edge = null;
      }
      cur = -1;
      snap(t >= 0 ? `რიგი დაცარიელდა, <b>${L(t)}</b>-მდე გზა არ არსებობს.` : "რიგი დაცარიელდა: ყველა მიღწევადი წვეროს მანძილი ვიცით.");
      return F;
    }

    if (alg === "dfs") {
      const stack = []; let time = 0;
      ds = () => stack.map(x => L(x.u));
      st[s] = 1; d[s] = ++time; stack.push({ u: s, i: 0 }); cur = s;
      snap(`ვიძახებთ dfs(<b>${L(s)}</b>). წვეროს გვერდით რიცხვი = რიგით მერამდენედ შევედით.`);
      if (s === t) { found(s, ""); return F; }
      while (stack.length) {
        const top = stack[stack.length - 1], u = top.u; cur = u;
        if (top.i < adj[u].length) {
          const v = adj[u][top.i++].v; edge = [u, v];
          if (st[v] === 0) {
            p[v] = u; st[v] = 1; d[v] = ++time; stack.push({ u: v, i: 0 }); cur = v;
            snap(`<b>${L(v)}</b> ჯერ არ გვინახავს — შევდივართ: dfs(${L(v)}).`);
            if (v === t) { found(v, `ეს გზა ${pathTo(v).length - 1} წიბოსია — DFS უმოკლესს არ ეძებს.`); return F; }
          } else snap(`<b>${L(v)}</b> ${st[v] === 1 ? "ახლა სტეკშია (მისი გამოძახება ჯერ არ დასრულებულა)" : "უკვე დასრულდა"} — გამოვტოვებთ.`);
        } else {
          st[u] = 2; stack.pop(); edge = null;
          cur = stack.length ? stack[stack.length - 1].u : -1;
          snap(`<b>${L(u)}</b>-ის ყველა მეზობელი ვნახეთ: dfs(${L(u)}) დასრულდა${cur >= 0 ? `, ვბრუნდებით <b>${L(cur)}</b>-ში` : ""}.`);
        }
      }
      snap(t >= 0 ? `<b>${L(t)}</b>-მდე გზა არ არსებობს.` : "სტეკი დაცარიელდა: ყველა მიღწევადი წვერო მოვიარეთ.");
      return F;
    }

    // dijkstra: the heap as a sorted list of [d, v] (small graphs)
    const pq = [];
    ds = () => pq.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(([x, v]) => `${x}·${L(v)}`);
    d[s] = 0; st[s] = 1; pq.push([0, s]);
    snap(`d[${L(s)}] = 0, დანარჩენი ∞. რიგში ჩავდეთ (0, ${L(s)}).`);
    while (pq.length) {
      pq.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      const [du, u] = pq.shift(); cur = u; edge = null;
      if (st[u] === 2) { snap(`ამოვიღეთ (${du}, ${L(u)}) — ძველი ჩანაწერია, ${L(u)} უკვე საბოლოოა. გამოვტოვებთ.`); continue; }
      st[u] = 2;
      snap(`რიგში ყველაზე პატარაა (${du}, <b>${L(u)}</b>): d[${L(u)}] = ${du} უკვე საბოლოოა.`);
      if (u === t) { found(u, `უმოკლესი გზის სიგრძეა ${du}.`); return F; }
      for (const { v, w } of adj[u]) {
        edge = [u, v];
        if (st[v] === 2) { snap(`<b>${L(v)}</b> უკვე საბოლოოა — გამოვტოვებთ.`); continue; }
        const nd = du + w;
        if (nd < d[v]) {
          const old = d[v]; d[v] = nd; p[v] = u; st[v] = 1; pq.push([nd, v]);
          snap(`d[${L(u)}] + ${w} = ${nd} &lt; ${num(old)} — d[<b>${L(v)}</b>] = ${nd}, რიგში ჩავდეთ (${nd}, ${L(v)}).`);
        } else snap(`d[${L(u)}] + ${w} = ${nd} ≥ ${num(d[v])} — <b>${L(v)}</b>-ის მანძილი არ გაუმჯობესდა.`);
      }
      edge = null;
    }
    cur = -1;
    snap(t >= 0 ? `<b>${L(t)}</b>-მდე გზა არ არსებობს.` : "რიგი დაცარიელდა: ყველა მანძილი საბოლოოა.");
    return F;
  }
  const DS_NAME = { bfs: "რიგი (queue)", dfs: "გამოძახებების სტეკი", dijkstra: "პრიორიტეტული რიგი (მანძილი·წვერო)" };

  /** The data-structure card + a legend of the colours. */
  function dsCard(alg, f, extra) {
    $("#alDsTitle").textContent = DS_NAME[alg];
    const items = f.ds.length ? f.ds.map((x, k) => `<li${k === 0 && alg !== "dfs" ? ' class="is-first"' : k === f.ds.length - 1 && alg === "dfs" ? ' class="is-first"' : ""}>${esc(x)}</li>`).join("")
      : `<li class="is-empty">ცარიელია</li>`;
    $("#alDs").innerHTML = `<ol class="al-ds-list${alg === "dfs" ? " is-stack" : ""}">${items}</ol>
      <div class="al-legend">
        <span><i class="al-k is-cur"></i>ახლა ვამუშავებთ</span><span><i class="al-k is-wait"></i>${alg === "dfs" ? "სტეკში" : "რიგში"}</span>
        <span><i class="al-k is-done"></i>${alg === "dijkstra" ? "საბოლოო" : alg === "dfs" ? "დასრულებული" : "დამუშავებული"}</span>
        <span><i class="al-k is-tree"></i>საიდან მივედით</span><span><i class="al-k is-path"></i>ნაპოვნი გზა</span>${extra || ""}
      </div>`;
  }

  // ================================================================ sim: your own graph
  const GRAPH_DEFAULT = {
    nodes: [[.08, .5], [.3, .18], [.3, .82], [.5, .5], [.72, .16], [.72, .84], [.93, .5], [.5, .97]],
    edges: [[0, 1, 4], [0, 2, 2], [1, 3, 5], [2, 3, 8], [2, 7, 3], [1, 4, 10], [3, 4, 2], [3, 5, 6], [7, 5, 1], [5, 6, 3], [4, 6, 4]],
    start: 0, target: 6,
  };
  function graphSim(def) {
    const alg = def.alg;
    let G = load("algo:graph", null);
    if (!G || !Array.isArray(G.nodes)) G = JSON.parse(JSON.stringify(GRAPH_DEFAULT));
    let tool = "move", picked = -1, svg = null, size = { w: 1, h: 1 }, frame = null;
    const L = u => String(u + 1);
    const TOOLS = [
      ["move", "fa-hand", "გადატანა"], ["node", "fa-circle-plus", "წვერო"], ["edge", "fa-slash", "წიბო"],
      ...(alg === "dijkstra" ? [["weight", "fa-weight-hanging", "წონა +1"]] : []),
      ["start", "fa-play", "საწყისი"], ["target", "fa-flag-checkered", "მიზანი"], ["del", "fa-eraser", "წაშლა"],
    ];
    const HINT = {
      move: "გადაათრიე წვეროები.", node: "დააჭირე ცარიელ ადგილს — ახალი წვერო.", edge: "დააჭირე ორ წვეროს — წიბო (ისევ იგივე ორს — წაიშლება).",
      weight: "დააჭირე წიბოს — წონა 1-ით გაიზრდება (9-ის მერე ისევ 1).", start: "დააჭირე წვეროს, საიდანაც დავიწყებთ.",
      target: "დააჭირე წვეროს, რომლამდეც გზას ვეძებთ (ისევ დააჭირე — მიზნის გარეშე).", del: "დააჭირე წვეროს ან წიბოს — წაიშლება.",
    };

    function params() {
      $("#alParams").innerHTML = `<div class="lab-tools" id="alTools">${TOOLS.map(([id, ic, name]) =>
        `<button type="button" class="lab-tool" data-tool="${id}" aria-pressed="${id === tool}"><i class="fas ${ic}" aria-hidden="true"></i><span>${name}</span></button>`).join("")}</div>
        <p class="al-hint" id="alHint">${HINT[tool]}</p>
        <div class="al-row"><button type="button" class="lab-btn" data-act="example"><i class="fas fa-shapes" aria-hidden="true"></i>მაგალითი</button>
        <button type="button" class="lab-btn" data-act="clear"><i class="fas fa-trash-can" aria-hidden="true"></i>გასუფთავება</button></div>`;
      $("#alTools").onclick = e => {
        const b = e.target.closest("[data-tool]"); if (!b) return;
        tool = b.dataset.tool; picked = -1;
        $("#alTools").querySelectorAll("[data-tool]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
        $("#alHint").textContent = HINT[tool];
        draw(frame);
      };
      $("#alParams").querySelector('[data-act="example"]').onclick = () => { G = JSON.parse(JSON.stringify(GRAPH_DEFAULT)); changed(); };
      $("#alParams").querySelector('[data-act="clear"]').onclick = () => { G = { nodes: [], edges: [], start: -1, target: -1 }; tool = "node"; params(); changed(); };
    }

    function adjacency() {
      const adj = G.nodes.map(() => []);
      G.edges.forEach(([a, b, w]) => { adj[a].push({ v: b, w }); adj[b].push({ v: a, w }); });
      adj.forEach(l => l.sort((x, y) => x.v - y.v));
      return adj;
    }
    function changed() {
      save("algo:graph", G);
      picked = -1;
      player.set(runGraph(alg, G.nodes.length, adjacency(), G.start, G.target, L), f => { frame = f; draw(f); dsCard(alg, f); });
    }

    const R = () => Math.max(15, Math.min(24, Math.min(size.w, size.h) / 18));
    const P = u => [G.nodes[u][0] * (size.w - 2 * R() - 20) + R() + 10, G.nodes[u][1] * (size.h - 2 * R() - 30) + R() + 20];
    function draw(f) {
      const board = $("#alBoard");
      size = { w: board.clientWidth, h: board.clientHeight };
      if (!svg) {
        svg = document.createElementNS(NS, "svg"); svg.classList.add("al-graph"); board.appendChild(svg);
        svg.addEventListener("pointerdown", down);
      }
      svg.setAttribute("viewBox", `0 0 ${size.w} ${size.h}`);
      const r = R();
      const tree = new Set(), path = new Set();
      if (f) {
        f.p.forEach((u, v) => { if (u >= 0) tree.add(Math.min(u, v) + "-" + Math.max(u, v)); });
        (f.path || []).forEach((v, k, a) => { if (k) path.add(Math.min(v, a[k - 1]) + "-" + Math.max(v, a[k - 1])); });
      }
      const key = (a, b) => Math.min(a, b) + "-" + Math.max(a, b);
      const curEdge = f && f.edge ? key(f.edge[0], f.edge[1]) : "";
      let html = "";
      G.edges.forEach(([a, b, w], k) => {
        const [x1, y1] = P(a), [x2, y2] = P(b), id = key(a, b);
        const cls = path.has(id) ? "is-path" : id === curEdge ? "is-now" : tree.has(id) ? "is-tree" : "";
        html += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}" data-e="${k}"/>`;
        if (alg === "dijkstra") html += `<text class="al-w${id === curEdge ? " is-now" : ""}" x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 + 5}" data-e="${k}">${w}</text>`;
      });
      G.nodes.forEach((_, u) => {
        const [x, y] = P(u);
        const st = f ? f.st[u] : 0;
        const cls = ["al-v", f && f.cur === u ? "is-cur" : st === 2 ? "is-done" : st === 1 ? "is-wait" : "",
          f && (f.path || []).includes(u) ? "is-path" : "", picked === u ? "is-picked" : "",
          u === G.start ? "is-start" : "", u === G.target ? "is-target" : ""].join(" ");
        const dv = f ? num(f.d[u]) : "";
        html += `<g class="${cls}" data-v="${u}">
          ${u === G.target ? `<circle class="al-ring" cx="${x}" cy="${y}" r="${r + 6}"/>` : ""}
          <circle cx="${x}" cy="${y}" r="${r}"/><text x="${x}" y="${y + 6}">${L(u)}</text>
          ${dv !== "" ? `<text class="al-d" x="${x + r * .95}" y="${y - r * .9}">${alg === "dfs" ? "#" + dv : dv}</text>` : ""}
          ${u === G.start ? `<text class="al-tag" x="${x}" y="${y + r + 16}">საწყისი</text>` : u === G.target ? `<text class="al-tag" x="${x}" y="${y + r + 20}">მიზანი</text>` : ""}
        </g>`;
      });
      if (!G.nodes.length) html += `<text class="al-empty" x="${size.w / 2}" y="${size.h / 2}">დააჭირე აქ — დაამატე წვერო</text>`;
      svg.innerHTML = html;
    }

    function pointAt(e) { const b = svg.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; }
    function nodeAt([x, y]) {
      let best = -1, bd = (R() + 8) ** 2;
      G.nodes.forEach((_, u) => { const [px, py] = P(u), dd = (px - x) ** 2 + (py - y) ** 2; if (dd < bd) { bd = dd; best = u; } });
      return best;
    }
    function edgeAt([x, y]) {
      let best = -1, bd = 12 ** 2;
      G.edges.forEach(([a, b], k) => {
        const [x1, y1] = P(a), [x2, y2] = P(b), dx = x2 - x1, dy = y2 - y1;
        const t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy || 1)));
        const dd = (x1 + t * dx - x) ** 2 + (y1 + t * dy - y) ** 2;
        if (dd < bd) { bd = dd; best = k; }
      });
      return best;
    }
    const toNorm = ([x, y]) => [Math.max(0, Math.min(1, (x - R() - 10) / (size.w - 2 * R() - 20))), Math.max(0, Math.min(1, (y - R() - 20) / (size.h - 2 * R() - 30)))];
    function down(e) {
      const pt = pointAt(e), u = nodeAt(pt);
      if (tool === "move") {
        if (u < 0) return;
        player.stop();
        svg.setPointerCapture(e.pointerId);
        const move = ev => { G.nodes[u] = toNorm(pointAt(ev)); draw(frame); };
        const up = () => { svg.removeEventListener("pointermove", move); svg.removeEventListener("pointerup", up); save("algo:graph", G); };
        svg.addEventListener("pointermove", move); svg.addEventListener("pointerup", up);
        return;
      }
      if (tool === "node") {
        if (u >= 0) return;
        if (G.nodes.length >= 30) { $("#alHint").textContent = "მეტი წვერო აღარ ეტევა (30)."; return; }
        G.nodes.push(toNorm(pt)); if (G.start < 0) G.start = 0; changed(); return;
      }
      if (tool === "edge") {
        if (u < 0) { picked = -1; draw(frame); return; }
        if (picked < 0 || picked === u) { picked = picked === u ? -1 : u; draw(frame); return; }
        const a = picked, k = G.edges.findIndex(([x, y]) => (x === a && y === u) || (x === u && y === a));
        if (k >= 0) G.edges.splice(k, 1);
        else {
          const [x1, y1] = G.nodes[a], [x2, y2] = G.nodes[u];
          G.edges.push([a, u, Math.max(1, Math.min(9, Math.round(Math.hypot(x2 - x1, y2 - y1) * 12)))]);
        }
        changed(); return;
      }
      if (tool === "weight") { const k = edgeAt(pt); if (k >= 0) { G.edges[k][2] = G.edges[k][2] % 9 + 1; changed(); } return; }
      if (tool === "start") { if (u >= 0) { G.start = u; if (G.target === u) G.target = -1; changed(); } return; }
      if (tool === "target") { if (u >= 0 && u !== G.start) { G.target = G.target === u ? -1 : u; changed(); } return; }
      if (tool === "del") {
        if (u >= 0) {
          G.nodes.splice(u, 1);
          G.edges = G.edges.filter(([a, b]) => a !== u && b !== u).map(([a, b, w]) => [a > u ? a - 1 : a, b > u ? b - 1 : b, w]);
          const fix = x => (x === u ? -1 : x > u ? x - 1 : x);
          G.start = fix(G.start); G.target = fix(G.target);
          if (G.start < 0 && G.nodes.length) G.start = 0;
          changed(); return;
        }
        const k = edgeAt(pt); if (k >= 0) { G.edges.splice(k, 1); changed(); }
      }
    }

    return {
      start() { params(); changed(); },
      resize() { draw(frame); },
      lead: {
        bfs: "BFS გრაფს ფენებად უვლის: ჯერ საწყისის მეზობლები, მერე მათი მეზობლები… ამიტომ პოულობს გზას ყველაზე ცოტა წიბოთი.",
        dfs: "DFS რაც შეიძლება ღრმად მიდის და ჩიხში უკან ბრუნდება. აქ ჩანს გამოძახებების სტეკი — სწორედ ის, რასაც რეკურსია აკეთებს.",
        dijkstra: "დეიქსტრა ყოველ ჯერზე იღებს ყველაზე ახლო ჯერ დაუმთავრებელ წვეროს და მისი წიბოებით მეზობლების მანძილს აუმჯობესებს.",
      }[alg],
      try: {
        bfs: "დაამატე წიბო საწყისიდან მიზნამდე პირდაპირ — როგორ შეიცვალა რიგი და მანძილები?",
        dfs: "გაუშვი იგივე გრაფზე BFS-იც: რომელი პოულობს უფრო მოკლე გზას? DFS-ის გზა ხშირად გრძელია.",
        dijkstra: "გაზარდე ერთ-ერთი წიბოს წონა „წონა +1“-ით და ნახე, როგორ შეიცვლება უმოკლესი გზა.",
      }[alg],
    };
  }

  // ================================================================ sim: the maze (a grid graph)
  function mazeSim() {
    const ROWS = 11, COLS = 17;
    let M = load("algo:maze", null);
    if (!M || M.rows !== ROWS || M.cols !== COLS) M = { rows: ROWS, cols: COLS, cell: Array(ROWS * COLS).fill(0), start: 0, target: ROWS * COLS - 1, alg: "bfs" };
    // cell: 0 free, 1 wall, 2 swamp (costs 5 to enter)
    let tool = "wall", svg = null, frame = null, geo = null;
    const L = u => `(${Math.floor(u / COLS) + 1}, ${u % COLS + 1})`;
    const TOOLS = [["wall", "fa-square", "კედელი"], ["swamp", "fa-water", "ჭაობი (5)"], ["erase", "fa-eraser", "წაშლა"], ["start", "fa-play", "საწყისი"], ["target", "fa-flag-checkered", "მიზანი"]];

    function params() {
      $("#alParams").innerHTML = `<div class="lab-param"><label for="alAlg">ალგორითმი</label>
          <select id="alAlg">${Object.entries(ALG).map(([k, v]) => `<option value="${k}"${k === M.alg ? " selected" : ""}>${v}</option>`).join("")}</select></div>
        <div class="lab-tools" id="alTools">${TOOLS.map(([id, ic, name]) =>
          `<button type="button" class="lab-tool" data-tool="${id}" aria-pressed="${id === tool}"><i class="fas ${ic}" aria-hidden="true"></i><span>${name}</span></button>`).join("")}</div>
        <p class="al-hint">ხატე თითით ან მაუსით. ჭაობში შესვლა 5 ღირს — ამას მხოლოდ დეიქსტრა ითვალისწინებს.</p>
        <div class="al-row"><button type="button" class="lab-btn" data-act="maze"><i class="fas fa-shuffle" aria-hidden="true"></i>ახალი ლაბირინთი</button>
        <button type="button" class="lab-btn" data-act="clear"><i class="fas fa-trash-can" aria-hidden="true"></i>გასუფთავება</button></div>`;
      $("#alAlg").onchange = e => { M.alg = e.target.value; changed(); };
      $("#alTools").onclick = e => {
        const b = e.target.closest("[data-tool]"); if (!b) return;
        tool = b.dataset.tool;
        $("#alTools").querySelectorAll("[data-tool]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      };
      $("#alParams").querySelector('[data-act="maze"]').onclick = () => { generate(); changed(); };
      $("#alParams").querySelector('[data-act="clear"]').onclick = () => { M.cell.fill(0); changed(); };
    }

    /** A random maze (passages on even rows / columns, randomized DFS), then some walls knocked out so there are loops
     *  (otherwise every algorithm finds the same single path) and a few swamps. */
    function generate() {
      M.cell.fill(1);
      const id = (r, c) => r * COLS + c;
      const seen = new Set(), stack = [[0, 0]];
      M.cell[0] = 0; seen.add(0);
      while (stack.length) {
        const [r, c] = stack[stack.length - 1];
        const next = [[0, 2], [0, -2], [2, 0], [-2, 0]].map(([dr, dc]) => [r + dr, c + dc, r + dr / 2, c + dc / 2])
          .filter(([nr, nc]) => nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && !seen.has(id(nr, nc)));
        if (!next.length) { stack.pop(); continue; }
        const [nr, nc, wr, wc] = next[Math.floor(Math.random() * next.length)];
        seen.add(id(nr, nc)); M.cell[id(nr, nc)] = 0; M.cell[id(wr, wc)] = 0; stack.push([nr, nc]);
      }
      for (let k = 0; k < M.cell.length; k++) {
        const r = Math.floor(k / COLS), c = k % COLS;
        if (M.cell[k] === 1 && (r % 2) !== (c % 2) && Math.random() < .14) M.cell[k] = 0;
        else if (M.cell[k] === 0 && Math.random() < .07) M.cell[k] = 2;
      }
      M.start = 0; M.target = ROWS * COLS - 1; M.cell[M.start] = 0; M.cell[M.target] = 0;
    }

    function adjacency() {
      const adj = M.cell.map(() => []);
      M.cell.forEach((x, u) => {
        if (x === 1) return;
        const r = Math.floor(u / COLS), c = u % COLS;
        // the order the neighbours are tried: up, right, down, left
        [[-1, 0], [0, 1], [1, 0], [0, -1]].forEach(([dr, dc]) => {
          const nr = r + dr, nc = c + dc;
          if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) return;
          const v = nr * COLS + nc;
          if (M.cell[v] !== 1) adj[u].push({ v, w: M.cell[v] === 2 ? 5 : 1 });
        });
      });
      return adj;
    }
    function changed() {
      save("algo:maze", M);
      $("#alSpeed").value = load("algo:speed", null) || "4";
      player.set(runGraph(M.alg, M.cell.length, adjacency(), M.start, M.target, L), f => { frame = f; draw(f); dsCard(M.alg, f, `<span><i class="al-k is-wall"></i>კედელი</span><span><i class="al-k is-swamp"></i>ჭაობი</span>`); });
      $("#alTitle").textContent = `ლაბირინთი: ${ALG[M.alg]}`;
    }

    function draw(f) {
      const board = $("#alBoard");
      const w = board.clientWidth, h = board.clientHeight;
      const s = Math.floor(Math.min(w / COLS, h / ROWS));
      geo = { s, x0: Math.floor((w - s * COLS) / 2), y0: Math.floor((h - s * ROWS) / 2) };
      if (!svg) {
        svg = document.createElementNS(NS, "svg"); svg.classList.add("al-grid"); board.appendChild(svg);
        svg.addEventListener("pointerdown", down);
      }
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      const onPath = new Set(f && f.path || []);
      let html = "";
      for (let u = 0; u < M.cell.length; u++) {
        const r = Math.floor(u / COLS), c = u % COLS, x = geo.x0 + c * s, y = geo.y0 + r * s;
        const st = f ? f.st[u] : 0;
        const cls = M.cell[u] === 1 ? "is-wall" : [M.cell[u] === 2 ? "is-swamp" : "", f && f.cur === u ? "is-cur" : onPath.has(u) ? "is-path" : st === 2 ? "is-done" : st === 1 ? "is-wait" : ""].join(" ");
        html += `<rect x="${x}" y="${y}" width="${s}" height="${s}" class="${cls}"/>`;
        const dv = f && M.cell[u] !== 1 ? num(f.d[u]) : "";
        if (dv !== "" && dv !== "∞" && s >= 18 && u !== M.start && u !== M.target) html += `<text x="${x + s / 2}" y="${y + s / 2 + 4}" style="font-size:${Math.min(13, s * .42)}px">${dv}</text>`;
      }
      if (f && f.path && f.path.length > 1) {
        const pts = f.path.map(u => `${geo.x0 + (u % COLS + .5) * s},${geo.y0 + (Math.floor(u / COLS) + .5) * s}`).join(" ");
        html += `<polyline class="al-route" points="${pts}"/>`;
      }
      const mark = (u, cls, txt) => `<g class="${cls}"><rect x="${geo.x0 + (u % COLS) * s + 2}" y="${geo.y0 + Math.floor(u / COLS) * s + 2}" width="${s - 4}" height="${s - 4}" rx="4"/>` +
        `<text x="${geo.x0 + (u % COLS + .5) * s}" y="${geo.y0 + (Math.floor(u / COLS) + .5) * s + 5}">${txt}</text></g>`;
      html += mark(M.start, "al-mark is-start", "S") + mark(M.target, "al-mark is-target", "F");
      svg.innerHTML = html;
    }

    function cellAt(e) {
      const b = svg.getBoundingClientRect();
      const c = Math.floor((e.clientX - b.left - geo.x0) / geo.s), r = Math.floor((e.clientY - b.top - geo.y0) / geo.s);
      return r >= 0 && r < ROWS && c >= 0 && c < COLS ? r * COLS + c : -1;
    }
    function down(e) {
      const u = cellAt(e);
      if (u < 0) return;
      player.stop();
      if (tool === "start" || tool === "target") {
        if (u === M.start || u === M.target) return;
        M[tool] = u; M.cell[u] = 0; changed(); return;
      }
      const value = tool === "wall" ? (M.cell[u] === 1 ? 0 : 1) : tool === "swamp" ? (M.cell[u] === 2 ? 0 : 2) : 0;
      const paint = v => { if (v >= 0 && v !== M.start && v !== M.target && M.cell[v] !== value) { M.cell[v] = value; frame = null; draw(null); } };
      paint(u);
      svg.setPointerCapture(e.pointerId);
      const move = ev => paint(cellAt(ev));
      const up = () => { svg.removeEventListener("pointermove", move); svg.removeEventListener("pointerup", up); changed(); };
      svg.addEventListener("pointermove", move); svg.addEventListener("pointerup", up);
    }

    return {
      start() { if (!load("algo:maze", null)) generate(); params(); changed(); },
      resize() { draw(frame); },
      lead: "ბადე იგივე გრაფია: ყოველი უჯრა წვეროა, მეზობელ უჯრებს შორის — წიბო. BFS ტალღასავით ვრცელდება, DFS ერთ დერეფანს მიჰყვება ბოლომდე, დეიქსტრა ჭაობს უვლის გვერდს.",
      try: "გაუშვი სამივე ალგორითმი ერთსა და იმავე ლაბირინთზე და შეადარე ნაბიჯების რაოდენობა და ნაპოვნი გზა.",
    };
  }

  // ================================================================ sim: DP tables
  const KNAP_DEFAULT = { cap: 7, items: [[1, 1], [3, 4], [4, 5], [5, 7]] };
  const LCS_DEFAULT = { a: "ABCBDAB", b: "BDCABA" };

  /** Frames: { cur: [i, j], from: [{ i, j, v, label }], pick, dp, say, path, done } */
  function knapFrames({ cap, items }) {
    const n = items.length, F = [];
    const dp = Array.from({ length: n + 1 }, () => Array(cap + 1).fill(null));
    const snap = o => F.push(Object.assign({ cur: null, from: [], pick: -1, dp: dp.map(r => r.slice()), path: [] }, o));
    dp[0].fill(0);
    snap({ say: "პირველი სტრიქონი: ნივთები ჯერ არ გვაქვს, ამიტომ ნებისმიერი ტევადობისთვის ფასი 0-ია." });
    for (let i = 1; i <= n; i++) {
      const [w, v] = items[i - 1];
      for (let j = 0; j <= cap; j++) {
        const a = dp[i - 1][j];
        const from = [{ i: i - 1, j, v: a, label: "არ ვიღებთ" }];
        let val = a, pick = 0, say;
        if (w <= j) {
          const b = dp[i - 1][j - w] + v;
          from.push({ i: i - 1, j: j - w, v: b, label: `ვიღებთ: ${dp[i - 1][j - w]} + ${v}` });
          if (b > a) { val = b; pick = 1; }
          say = `dp[${i}][${j}] = max(dp[${i - 1}][${j}], dp[${i - 1}][${j - w}] + ${v}) = max(${a}, ${b}) = <b>${val}</b> — ${pick ? `${i}-ე ნივთი ვიღებთ` : `${i}-ე ნივთს არ ვიღებთ`}.`;
        } else say = `${i}-ე ნივთი (წონა ${w}) ${j}-ში არ ეტევა: dp[${i}][${j}] = dp[${i - 1}][${j}] = <b>${a}</b>.`;
        dp[i][j] = val;
        snap({ cur: [i, j], from, pick, say });
      }
    }
    // the way back: which items the best answer takes
    const path = [[n, cap]], take = [];
    let j = cap;
    for (let i = n; i >= 1; i--) {
      const [w] = items[i - 1];
      if (dp[i][j] !== dp[i - 1][j]) { take.unshift(i); j -= w; }
      path.push([i - 1, j]);
    }
    const total = take.reduce((s, i) => s + items[i - 1][0], 0);
    snap({ path, take, done: true,
      say: `პასუხი: dp[${n}][${cap}] = <b>${dp[n][cap]}</b>. უკან სვლით: ვიღებთ ${take.length ? take.map(i => `${i}-ე`).join(", ") + " ნივთს" : "არაფერს"} (წონა ${total} ≤ ${cap}).` });
    return F;
  }
  function lcsFrames({ a, b }) {
    const n = a.length, m = b.length, F = [];
    const dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(null));
    const snap = o => F.push(Object.assign({ cur: null, from: [], pick: -1, dp: dp.map(r => r.slice()), path: [] }, o));
    for (let i = 0; i <= n; i++) dp[i][0] = 0;
    dp[0].fill(0);
    snap({ say: "ნულოვანი სტრიქონი და სვეტი: ცარიელ სტრიქონთან საერთო ქვემიმდევრობის სიგრძე 0-ია." });
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
      let from, pick, say;
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
        from = [{ i: i - 1, j: j - 1, v: dp[i][j], label: "+1" }]; pick = 0;
        say = `${a[i - 1]} = ${b[j - 1]} — ასოები ემთხვევა: dp[${i}][${j}] = dp[${i - 1}][${j - 1}] + 1 = <b>${dp[i][j]}</b>.`;
      } else {
        const up = dp[i - 1][j], left = dp[i][j - 1];
        dp[i][j] = Math.max(up, left);
        from = [{ i: i - 1, j, v: up, label: "ზემოდან" }, { i, j: j - 1, v: left, label: "მარცხნიდან" }]; pick = up >= left ? 0 : 1;
        say = `${a[i - 1]} ≠ ${b[j - 1]}: dp[${i}][${j}] = max(dp[${i - 1}][${j}], dp[${i}][${j - 1}]) = max(${up}, ${left}) = <b>${dp[i][j]}</b>.`;
      }
      snap({ cur: [i, j], from, pick, say });
    }
    const path = [[n, m]], letters = [];
    let i = n, j = m;
    while (i > 0 && j > 0) {
      if (a[i - 1] === b[j - 1]) { letters.unshift(a[i - 1]); i--; j--; }
      else if (dp[i - 1][j] >= dp[i][j - 1]) i--; else j--;
      path.push([i, j]);
    }
    snap({ path, done: true, letters,
      say: `პასუხი: dp[${n}][${m}] = <b>${dp[n][m]}</b>. უკან სვლით (დიაგონალზე სვლა = საერთო ასო): <b>${letters.join("") || "—"}</b>.` });
    return F;
  }

  function dpSim(def) {
    const prob = def.prob, KEY = "algo:" + prob;
    let D = load(KEY, null);
    const fresh = () => JSON.parse(JSON.stringify(prob === "knapsack" ? KNAP_DEFAULT : LCS_DEFAULT));
    if (!D || (prob === "knapsack" ? !Array.isArray(D.items) : typeof D.a !== "string")) D = fresh();
    let frame = null, frames = [];

    function params() {
      if (prob === "knapsack") {
        $("#alParams").innerHTML = `<div class="lab-param"><label for="alCap">ჩანთის ტევადობა</label><output id="alCapOut">${D.cap}</output>
            <input type="range" id="alCap" min="1" max="15" value="${D.cap}"></div>
          <div class="al-items"><div class="al-items-head"><span>ნივთი</span><span>წონა</span><span>ფასი</span><span></span></div>
          ${D.items.map(([w, v], k) => `<div class="al-item" data-k="${k}"><span>${k + 1}</span>
            <input type="number" min="1" max="15" value="${w}" data-f="0" aria-label="${k + 1}-ე ნივთის წონა">
            <input type="number" min="0" max="99" value="${v}" data-f="1" aria-label="${k + 1}-ე ნივთის ფასი">
            <button type="button" class="lab-ib" data-del aria-label="წაშლა"${D.items.length < 2 ? " disabled" : ""}><i class="fas fa-xmark" aria-hidden="true"></i></button></div>`).join("")}</div>
          <div class="al-row"><button type="button" class="lab-btn" data-act="add"${D.items.length >= 6 ? " disabled" : ""}><i class="fas fa-plus" aria-hidden="true"></i>ნივთი</button>
          <button type="button" class="lab-btn" data-act="reset"><i class="fas fa-shapes" aria-hidden="true"></i>მაგალითი</button></div>`;
        $("#alCap").oninput = e => { D.cap = +e.target.value; $("#alCapOut").textContent = D.cap; changed(); };
        $("#alParams").querySelectorAll(".al-item input").forEach(inp => inp.addEventListener("change", () => {
          const k = +inp.closest(".al-item").dataset.k, f = +inp.dataset.f;
          const lo = f ? 0 : 1, hi = f ? 99 : 15;
          D.items[k][f] = Math.max(lo, Math.min(hi, Math.round(+inp.value) || lo));
          inp.value = D.items[k][f];
          changed();
        }));
        $("#alParams").querySelectorAll("[data-del]").forEach(b => b.onclick = () => { D.items.splice(+b.closest(".al-item").dataset.k, 1); params(); changed(); });
        $("#alParams").querySelector('[data-act="add"]').onclick = () => { D.items.push([2, 3]); params(); changed(); };
      } else {
        $("#alParams").innerHTML = `<div class="lab-param"><label for="alA">პირველი სტრიქონი (სტრიქონები ცხრილში)</label>
            <input id="alA" class="al-text" maxlength="10" value="${esc(D.a)}" autocomplete="off" spellcheck="false"></div>
          <div class="lab-param"><label for="alB">მეორე სტრიქონი (სვეტები)</label>
            <input id="alB" class="al-text" maxlength="10" value="${esc(D.b)}" autocomplete="off" spellcheck="false"></div>
          <div class="al-row"><button type="button" class="lab-btn" data-act="reset"><i class="fas fa-shapes" aria-hidden="true"></i>მაგალითი</button></div>`;
        const clean = s => s.toUpperCase().replace(/\s+/g, "").slice(0, 10);
        ["a", "b"].forEach(k => { $("#al" + k.toUpperCase()).oninput = e => { const v = clean(e.target.value); if (v) { D[k] = v; changed(); } }; });
      }
      $("#alParams").querySelector('[data-act="reset"]').onclick = () => { D = fresh(); params(); changed(); };
    }

    function changed() {
      save(KEY, D);
      frames = prob === "knapsack" ? knapFrames(D) : lcsFrames(D);
      player.set(frames, f => { frame = f; draw(f); card(f); });
    }
    function card(f) {
      $("#alDsTitle").textContent = "ფორმულა";
      const formula = prob === "knapsack"
        ? `dp[i][j] = max(dp[i−1][j], dp[i−1][j−w<sub>i</sub>] + v<sub>i</sub>)`
        : `ასოები ტოლია: dp[i][j] = dp[i−1][j−1] + 1<br>სხვაგვარად: dp[i][j] = max(dp[i−1][j], dp[i][j−1])`;
      const meaning = prob === "knapsack"
        ? "dp[i][j] = საუკეთესო ფასი, თუ მხოლოდ პირველ i ნივთს ვიყენებთ და ჩანთა j-ს იტევს."
        : "dp[i][j] = პირველი სტრიქონის i ასოსა და მეორის j ასოს უდიდესი საერთო ქვემიმდევრობის სიგრძე.";
      const from = f.from.length ? `<ul class="al-from">${f.from.map((x, k) => `<li class="${k === f.pick ? "is-pick" : ""}">dp[${x.i}][${x.j}] · ${esc(x.label)} → <b>${x.v}</b></li>`).join("")}</ul>` : "";
      $("#alDs").innerHTML = `<p class="al-formula">${formula}</p><p class="al-hint">${meaning}</p>${from}
        <p class="al-hint">შევსებულ უჯრაზე დაჭერით ნახავ, როგორ გამოითვალა.</p>`;
    }

    function draw(f) {
      const board = $("#alBoard");
      const n = f.dp.length - 1, m = f.dp[0].length - 1;
      const rowHead = i => prob === "knapsack"
        ? (i ? `<b>${i}</b><small>w=${D.items[i - 1][0]}, v=${D.items[i - 1][1]}</small>` : `<b>0</b><small>ნივთი არ არის</small>`)
        : (i ? `<b>${esc(D.a[i - 1])}</b><small>${i}</small>` : `<small>∅</small>`);
      const colHead = j => prob === "knapsack" ? `<b>${j}</b>` : (j ? `<b>${esc(D.b[j - 1])}</b><small>${j}</small>` : `<small>∅</small>`);
      const onPath = new Set((f.path || []).map(([i, j]) => i + "," + j));
      const isCur = (i, j) => f.cur && f.cur[0] === i && f.cur[1] === j;
      const fromK = (i, j) => f.from.findIndex(x => x.i === i && x.j === j);
      let html = `<div class="al-dp-wrap"><table class="al-dp${prob === "lcs" ? " is-lcs" : ""}"><thead><tr><th class="al-corner">${prob === "knapsack" ? "i \\ j" : ""}</th>`;
      for (let j = 0; j <= m; j++) html += `<th>${colHead(j)}</th>`;
      html += `</tr></thead><tbody>`;
      for (let i = 0; i <= n; i++) {
        const taken = f.done && f.take && f.take.includes(i);
        html += `<tr><th class="${taken ? "is-take" : ""}">${rowHead(i)}</th>`;
        for (let j = 0; j <= m; j++) {
          const v = f.dp[i][j], k = fromK(i, j);
          const cls = [v == null ? "is-empty" : "", isCur(i, j) ? "is-cur" : "", k >= 0 ? (k === f.pick ? "is-pick" : "is-from") : "", onPath.has(i + "," + j) ? "is-path" : "",
            prob === "lcs" && i && j && D.a[i - 1] === D.b[j - 1] ? "is-match" : ""].join(" ");
          html += `<td class="${cls}" data-i="${i}" data-j="${j}">${v == null ? "" : v}</td>`;
        }
        html += `</tr>`;
      }
      html += `</tbody></table><svg class="al-arrows" aria-hidden="true"></svg></div>`;
      if (prob === "lcs" && f.done) html += `<p class="al-answer">საერთო ქვემიმდევრობა: <b>${esc((f.letters || []).join("")) || "—"}</b></p>`;
      if (prob === "knapsack" && f.done) html += `<p class="al-answer">ვიღებთ: ${f.take.length ? f.take.map(i => `<b>${i}</b> (w=${D.items[i - 1][0]}, v=${D.items[i - 1][1]})`).join(", ") : "არაფერს"}</p>`;
      board.innerHTML = html;
      arrows(f);
      board.querySelector(".al-dp").addEventListener("click", e => {
        const td = e.target.closest("td"); if (!td || td.classList.contains("is-empty")) return;
        const i = +td.dataset.i, j = +td.dataset.j;
        const k = frames.findIndex(x => x.cur && x.cur[0] === i && x.cur[1] === j);
        if (k >= 0) player.step(k - player.i);
      });
    }
    /** Arrows from the cells the current value comes from (the chosen one solid). */
    function arrows(f) {
      const wrap = $("#alBoard .al-dp-wrap"), svg = wrap.querySelector(".al-arrows");
      const box = wrap.getBoundingClientRect();
      if (!f.cur) { svg.innerHTML = ""; return; }
      const cell = (i, j) => { const r = wrap.querySelector(`td[data-i="${i}"][data-j="${j}"]`).getBoundingClientRect(); return { x: r.left - box.left + wrap.scrollLeft + r.width / 2, y: r.top - box.top + wrap.scrollTop + r.height / 2, r }; };
      const to = cell(f.cur[0], f.cur[1]);
      let html = `<defs><marker id="alHead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z"/></marker></defs>`;
      f.from.forEach((x, k) => {
        const a = cell(x.i, x.j);
        const dx = to.x - a.x, dy = to.y - a.y, len = Math.hypot(dx, dy) || 1;
        const pad = Math.min(to.r.width, to.r.height) * .42;
        const x1 = a.x + dx / len * pad, y1 = a.y + dy / len * pad, x2 = to.x - dx / len * pad, y2 = to.y - dy / len * pad;
        // a long knapsack jump bends a little, so it doesn't run through the cells between
        const bend = Math.abs(dx) > to.r.width * 1.5 ? -18 : 0;
        html += `<path class="${k === f.pick ? "is-pick" : ""}" d="M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + bend} ${x2} ${y2}" marker-end="url(#alHead)"/>`;
      });
      svg.innerHTML = html;
    }

    return {
      start() { params(); changed(); $("#alSpeed").value = load("algo:speed", null) || "2"; },
      resize() { if (frame) draw(frame); },
      lead: prob === "knapsack"
        ? "0/1 ზურგჩანთა: ყოველ ნივთს ან ვიღებთ, ან არა. ცხრილის ყოველი უჯრა ორი უკვე ცნობილი უჯრიდან გამოითვლება — ისრები აჩვენებს, რომელიდან."
        : "უდიდესი საერთო ქვემიმდევრობა (LCS): ასოები ორივე სტრიქონში იმავე რიგით უნდა გვხვდებოდეს, მაგრამ არა აუცილებლად გვერდიგვერდ.",
      try: prob === "knapsack"
        ? "დაამატე ძალიან ძვირი, მაგრამ მძიმე ნივთი. როდის ღირს მისი აღება?"
        : "ჩაწერე ორი სიტყვა, მაგალითად KOMAROVI და OLYMPIAD, და ნახე, რომელ უჯრებზე ემთხვევა ასოები.",
    };
  }

  // ================================================================ page
  let sim = null;
  const topicTitles = fetch("data/informatics-theory.json").then(r => r.json())
    .then(rows => Object.fromEntries(rows.filter(r => r.reviewed).map(r => [r.id, r.title]))).catch(() => ({}));
  function open(id, push) {
    const def = SIMS.find(s => s.id === id) || SIMS[0];
    player.stop();
    $("#alBoard").innerHTML = "";
    $("#alBoard").className = "al-board al-board--" + def.sim;
    $("#alTitle").textContent = def.title;
    $("#alIcon").className = "fas " + def.icon;
    document.title = `${def.title} · ალგორითმების ლაბორატორია`;
    $("#alSpeed").value = load("algo:speed", null) || "1";
    sim = def.sim === "graph" ? graphSim(def) : def.sim === "maze" ? mazeSim() : dpSim(def);
    $("#alLead").textContent = sim.lead;
    $("#alTry").textContent = sim.try;
    $("#alTheory").innerHTML = "";
    topicTitles.then(t => { if (t[def.topic]) $("#alTheory").innerHTML = `<a href="${topicUrl(def.topic)}"><i class="fas fa-book" aria-hidden="true"></i> თეორია: ${esc(t[def.topic])}</a>`; });
    sim.start();
    const u = new URL(location.href);
    u.searchParams.set("sim", def.id);
    history[push ? "pushState" : "replaceState"](null, "", u.pathname + u.search);
  }

  function buildPicker() {
    const cur = new URLSearchParams(location.search).get("sim");
    $("#alPickList").innerHTML = Object.entries(GROUPS).map(([g, name]) => `<div class="lab-pick-area"><h3>${name}</h3><div class="lab-pick-grid">
      ${SIMS.filter(s => s.group === g).map(s => `<button type="button" class="lab-pick-item${s.id === cur ? " is-on" : ""}" data-sim="${s.id}"><i class="fas ${s.icon}" aria-hidden="true"></i>${esc(s.title)}</button>`).join("")}
      </div></div>`).join("");
  }

  function init() {
    $("#alBack").href = LOCAL ? "/informatics.html" : "/informatics";
    $("#alPlay").onclick = () => player.toggle();
    $("#alNext").onclick = () => player.step(1);
    $("#alBack1").onclick = () => player.step(-1);
    $("#alReset").onclick = () => { player.stop(); player.show(0); };
    $("#alSpeed").onchange = e => save("algo:speed", e.target.value);
    $("#alPickOpen").onclick = () => { buildPicker(); $("#alPick").showModal(); };
    $("#alPickClose").onclick = () => $("#alPick").close();
    $("#alPick").addEventListener("click", e => {
      if (e.target.id === "alPick") { $("#alPick").close(); return; }
      const b = e.target.closest("[data-sim]");
      if (b) { $("#alPick").close(); open(b.dataset.sim, true); }
    });
    $("#alSideToggle").onclick = () => { document.body.classList.toggle("side-folded"); setTimeout(() => sim && sim.resize(), 50); };
    document.addEventListener("keydown", e => {
      if (e.target.closest("input, select, textarea, dialog") || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === " ") { e.preventDefault(); player.toggle(); }
      else if (e.key === "ArrowRight") player.step(1);
      else if (e.key === "ArrowLeft") player.step(-1);
      else if (e.key === "r" || e.key === "R") { player.stop(); player.show(0); }
    });
    let t = 0;
    window.addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => sim && sim.resize(), 120); });
    window.addEventListener("popstate", () => open(new URLSearchParams(location.search).get("sim")));
    open(new URLSearchParams(location.search).get("sim"));
  }

  window.AlgoLab = { runGraph, knapFrames, lcsFrames, player };   // for tests
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
