/*
 * Informatics theory pages (/informatics/<id>): C++ code blocks and step-by-step pictures. Used by theory.js.
 *
 * Code blocks (InformaticsUI.renderCode, the Markdown renderer for ``` blocks):
 *   ```cpp            a whole program                     ```cpp wrong      shown as a mistake
 *   ```cpp function   functions / structs only            ```cpp fragment   a few lines from inside main
 *   ```input / ```output   what the program above reads / prints (tools/check-cpp.mjs runs it and compares)
 *
 * Pictures: ":::viz <id>" with the C++ code inside. VIZ[id] (below) describes one:
 *   start            the first input, any object
 *   hint             one line under the picture: what can be clicked
 *   frames(input)    every step, worked out in advance: [{ at, text, vars, ... }]
 *                      at    piece of the code line being run (or a list of them): the first line containing it is marked
 *                      text  what happens, in Georgian; vars = { name: value } shown next to it
 *   mount(stage, set)  builds the picture once; set(input) restarts with another input
 *   draw(stage, frame, input)  shows one step
 * A new picture = a new VIZ["id"] entry; tools/validate-theory.js reads the ids from this file.
 */
(function () {
  "use strict";

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ================================================================ C++ colouring
  const KEYWORDS = new Set(("auto break case const constexpr continue default do else enum false for if namespace new nullptr " +
    "operator return sizeof static struct class public private switch template this true typename using while").split(" "));
  const TYPES = new Set(("bool char double float int long short signed unsigned void string vector queue stack deque pair tuple map set " +
    "multiset unordered_map unordered_set priority_queue array size_t").split(" "));
  // one line at a time (so no /* */ comments in the pages): comment | string or char | #include | number | word
  const TOKEN = /(\/\/.*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(^\s*#.*$)|(\b\d[\w.']*)|([A-Za-z_]\w*)/g;

  function colourLine(line) {
    let out = "", last = 0;
    for (const m of line.matchAll(TOKEN)) {
      out += esc(line.slice(last, m.index));
      last = m.index + m[0].length;
      const cls = m[1] ? "c" : m[2] ? "s" : m[3] ? "p" : m[4] ? "n" : KEYWORDS.has(m[5]) ? "k" : TYPES.has(m[5]) ? "t" : "";
      out += cls ? `<span class="cpp-${cls}">${esc(m[0])}</span>` : esc(m[0]);
    }
    return out + esc(line.slice(last));
  }

  /** marked's `code` renderer. */
  function renderCode(code, info) {
    const [lang, mode] = String(info || "").trim().split(/\s+/);
    const text = code.replace(/\n+$/, "");
    if (lang === "input" || lang === "output") {
      return `<figure class="inf-io"><figcaption>${lang === "input" ? "შესატანი მონაცემები" : "გამოტანილი შედეგი"}</figcaption>` +
        `<pre tabindex="0">${esc(text)}</pre></figure>`;
    }
    const cpp = lang === "cpp";
    const lines = text.split("\n").map(l => `<span class="inf-line">${cpp ? colourLine(l) : esc(l)}\n</span>`).join("");
    const wrong = mode === "wrong";
    return `<div class="inf-code${wrong ? " is-wrong" : ""}"><div class="inf-code-head"><span>${wrong ? "შეცდომა" : cpp ? "C++" : esc(lang || "")}</span>` +
      (wrong ? "" : `<button type="button" data-copy>კოპირება</button>`) +
      `</div><pre tabindex="0"><code>${lines}</code></pre></div>`;
  }

  // ================================================================ pictures
  const VIZ = {};

  VIZ["binary-search"] = {
    start: { a: [2, 5, 8, 12, 16, 23, 31, 38, 45, 56, 67, 72], x: 45 },
    hint: "დააჭირე მასივის რიცხვს ან ჩაწერე სხვა, რომ ის მოძებნო.",
    frames({ a, x }) {
      const out = [];
      let lo = 0, hi = a.length - 1, steps = 0;
      out.push({ at: "int lo = 0", lo, hi, text: `ვეძებთ ${x}-ს. თავიდან საძიებელი არე მთელი მასივია.`, vars: { lo, hi } });
      while (lo <= hi) {
        const mid = lo + Math.floor((hi - lo) / 2);
        steps++;
        out.push({ at: "int mid", lo, hi, mid, text: `შუა ინდექსია ${mid}, იქ წერია ${a[mid]}.`, vars: { lo, hi, mid, "a[mid]": a[mid] } });
        if (a[mid] === x) {
          out.push({ at: "return mid", lo, hi, mid, found: true, text: `${a[mid]} = ${x}: ვიპოვეთ! დაგვჭირდა ${steps} შემოწმება.`,
            vars: { lo, hi, mid, "a[mid]": a[mid] } });
          return out;
        }
        if (a[mid] < x) {
          lo = mid + 1;
          out.push({ at: "lo = mid + 1", lo, hi, text: `${a[mid]} < ${x}, ამიტომ ${x} მხოლოდ მარჯვნივ შეიძლება იყოს. მარცხენა ნაწილს ვტოვებთ.`, vars: { lo, hi } });
        } else {
          hi = mid - 1;
          out.push({ at: "hi = mid - 1", lo, hi, text: `${a[mid]} > ${x}, ამიტომ ${x} მხოლოდ მარცხნივ შეიძლება იყოს. მარჯვენა ნაწილს ვტოვებთ.`, vars: { lo, hi } });
        }
      }
      out.push({ at: "return -1", lo, hi, text: `lo > hi: საძიებელი არე ცარიელია, ${x} მასივში არ არის. დაგვჭირდა ${steps} შემოწმება.`, vars: { lo, hi } });
      return out;
    },
    mount(stage, set, input) {
      stage.innerHTML = `<label class="inf-field">საძიებელი x <input type="number" inputmode="numeric" min="-999" max="999" value="${input.x}"></label>
        <div class="inf-array">${input.a.map((v, i) =>
          `<button type="button" data-i="${i}" aria-label="მოძებნე ${v}"><b>${v}</b><small>${i}</small><em></em></button>`).join("")}</div>`;
      const field = stage.querySelector("input");
      field.addEventListener("input", () => {
        const x = Number(field.value);
        if (field.value.trim() && Number.isInteger(x) && Math.abs(x) <= 999) set({ a: input.a, x });
      });
      stage.querySelectorAll("[data-i]").forEach(b => b.addEventListener("click", () => {
        field.value = input.a[+b.dataset.i];
        set({ a: input.a, x: input.a[+b.dataset.i] });
      }));
    },
    draw(stage, f) {
      stage.querySelectorAll("[data-i]").forEach((b, i) => {
        b.classList.toggle("is-out", i < f.lo || i > f.hi);
        b.classList.toggle("is-mid", i === f.mid && !f.found);
        b.classList.toggle("is-found", i === f.mid && !!f.found);
        b.querySelector("em").textContent = [i === f.lo && "lo", i === f.mid && "mid", i === f.hi && "hi"].filter(Boolean).join(" ");
      });
    },
  };

  const GRAPH = {
    at: [[60, 110], [160, 45], [160, 175], [270, 45], [270, 175], [380, 45], [380, 175], [470, 110]],
    edges: [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 5], [4, 6], [3, 4], [5, 7], [6, 7]],
  };
  GRAPH.g = GRAPH.at.map((_, v) => GRAPH.edges.filter(e => e.includes(v)).map(e => (e[0] === v ? e[1] : e[0])).sort((a, b) => a - b));

  GRAPH.w = [4, 1, 2, 5, 8, 3, 2, 1, 6, 3];   // lengths of GRAPH.edges, for dijkstra
  const weight = (a, b) => GRAPH.w[GRAPH.edges.findIndex(e => e.includes(a) && e.includes(b))];

  function listItems(stage, items, empty) {
    stage.querySelector("ol").innerHTML = items.length ? items.map(v => `<li>${v}</li>`).join("") : `<li class="is-empty">${empty}</li>`;
  }

  /** GRAPH with clickable vertices (a click starts from that vertex) and a list under it. */
  function mountGraph(stage, set, listName, weighted) {
    const at = GRAPH.at;
    stage.innerHTML = `<svg class="inf-graph" viewBox="0 0 530 220" role="group" aria-label="გრაფი 8 წვეროთი">
      ${GRAPH.edges.map(([a, b]) => `<line data-e="${a}-${b}" x1="${at[a][0]}" y1="${at[a][1]}" x2="${at[b][0]}" y2="${at[b][1]}"/>`).join("")}
      ${weighted ? GRAPH.edges.map(([a, b], i) => `<text class="w" x="${(at[a][0] + at[b][0]) / 2}" y="${(at[a][1] + at[b][1]) / 2 + 6}">${GRAPH.w[i]}</text>`).join("") : ""}
      ${at.map(([x, y], v) => `<g data-v="${v}" transform="translate(${x} ${y})" role="button" tabindex="0" aria-label="დაიწყე ${v} წვეროდან">
        <circle r="20"/><text dy="6">${v}</text><text class="d" dy="-27"></text></g>`).join("")}</svg>
      <div class="inf-queue"><span>${listName}</span><ol></ol></div>`;
    stage.querySelectorAll("[data-v]").forEach(n => {
      const go = () => set({ s: +n.dataset.v });
      n.addEventListener("click", go);
      n.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });
  }

  /** f: v, u = the vertex and neighbour being looked at; seen, label = per vertex; list = under the graph; queued = waiting vertices (default list). */
  function drawGraph(stage, f, empty) {
    const queued = f.queued || f.list;
    stage.querySelectorAll("[data-v]").forEach((n, v) => {
      n.classList.toggle("is-seen", f.seen[v]);
      n.classList.toggle("is-queued", queued.includes(v));
      n.classList.toggle("is-now", v === f.v);
      n.classList.toggle("is-next", v === f.u);
      n.querySelector(".d").textContent = f.label[v];
    });
    stage.querySelectorAll("[data-e]").forEach(l => {
      const [a, b] = l.dataset.e.split("-").map(Number);
      l.classList.toggle("is-now", f.u !== undefined && ((a === f.v && b === f.u) || (b === f.v && a === f.u)));
    });
    listItems(stage, f.list, empty);
  }

  VIZ["bfs"] = {
    start: { s: 0 },
    hint: "დააჭირე წვეროს, რომ ძებნა იქიდან დაიწყოს. წვეროსთან წერია მისი ნომერი, მის ზემოთ კი მანძილი.",
    frames({ s }) {
      const g = GRAPH.g, dist = g.map(() => -1), out = [];
      let q = [];
      const push = f => out.push({ ...f, dist: dist.slice(), q: q.slice(), vars: { ...f.vars, "q": q.length ? q.join(", ") : "ცარიელი" } });
      dist[s] = 0;
      q.push(s);
      push({ at: ["dist[s] = 0", "q.push(s)"], text: `ვიწყებთ ${s} წვეროდან: მანძილი 0, ვამატებთ რიგში.`, vars: {} });
      while (q.length) {
        const v = q.shift();
        push({ at: ["int v = q.front()", "q.pop()"], v, text: `რიგის თავიდან ვიღებთ ${v}-ს, მისი მანძილია ${dist[v]}. ვნახოთ მეზობლები.`, vars: { v } });
        for (const u of g[v]) {
          if (dist[u] === -1) {
            dist[u] = dist[v] + 1;
            q.push(u);
            push({ at: ["dist[u] = dist[v] + 1", "q.push(u)"], v, u, text: `${u} ახალია: მანძილი ${dist[v]} + 1 = ${dist[u]}, ვამატებთ რიგის ბოლოში.`, vars: { v, u } });
          } else {
            push({ at: "if (dist[u] == -1)", v, u, text: `${u} უკვე ნანახია (მანძილი ${dist[u]}), გამოვტოვოთ.`, vars: { v, u } });
          }
        }
      }
      push({ at: "return dist", text: "რიგი ცარიელია: ყველა მანძილი ნაპოვნია.", vars: {} });
      return out;
    },
    mount(stage, set) { mountGraph(stage, set, "რიგი"); },
    draw(stage, f) {
      drawGraph(stage, { ...f, seen: f.dist.map(x => x !== -1), label: f.dist.map(x => (x === -1 ? "" : x)), list: f.q }, "ცარიელი");
    },
  };

  /** A row of numbers (no clicking): cells get classes and a label under them in paintArray. */
  const arrayHtml = (a, from = 0, cls = "") => `<div class="inf-array ${cls}">${a.map((v, i) =>
    `<div data-i="${i}"><b>${v}</b><small>${i + from}</small><em></em></div>`).join("")}</div>`;
  const paintArray = (stage, cell) => stage.querySelectorAll("[data-i]").forEach((b, i) => {
    const { cls = "", under = "", value } = cell(i);
    b.className = cls;
    b.querySelector("em").textContent = under;
    if (value !== undefined) b.querySelector("b").textContent = value;
  });

  // Pair the input with the auxiliary array used by the highlighted C++ code.
  function pairedArrays(stage, a, name, size, from) {
    stage.innerHTML = `<div class="inf-pair"><b>a</b>${arrayHtml(a, 0, "is-flat")}
      <b>${name}</b>${arrayHtml(Array(size).fill("·"), from, "is-flat")}</div>`;
  }

  VIZ["prefix-sums"] = {
    start: { a: [3, 1, 4, 1, 5, 9], queries: [[0, 2], [2, 4], [3, 3]] },
    hint: "ზედა რიგში მოცემულია მასივი, ქვედაში კი პირველი i ელემენტის ჯამი. დააკვირდი, რომ p-ს ერთი დამატებითი უჯრა აქვს.",
    frames({ a, queries }) {
      const p = Array(a.length + 1).fill(0);
      const out = [{ at: "vector<long long> p", values: p.slice(), text: "ცარიელი პრეფიქსის ჯამია 0.", vars: { "p[0]": 0 } }];
      a.forEach((x, i) => {
        p[i + 1] = p[i] + x;
        out.push({ at: "p[i + 1] =", i, values: p.slice(), vars: { i, x },
          text: `p[${i + 1}] = ${p[i]} + ${x} = ${p[i + 1]}. წინა ჯამს ერთი წევრი დავუმატეთ.` });
      });
      for (const [l, r] of queries) {
        const sum = p[r + 1] - p[l];
        out.push({ at: "cout << p", values: p, l, r, vars: { l, r, "ჯამი": sum },
          text: `[${l}, ${r}] მონაკვეთის ჯამია p[${r + 1}] − p[${l}] = ${p[r + 1]} − ${p[l]} = ${sum}.` });
      }
      return out;
    },
    mount(stage, set, { a }) { pairedArrays(stage, a, "p", a.length + 1, 0); },
    draw(stage, f) {
      const [input, sums] = stage.querySelectorAll(".inf-array");
      paintArray(input, i => ({ cls: i === f.i || (i >= f.l && i <= f.r) ? "is-mid" : "" }));
      paintArray(sums, i => ({ value: f.values[i],
        cls: f.l !== undefined ? (i === f.l || i === f.r + 1 ? "is-found" : "")
          : i === (f.i ?? -1) + 1 ? "is-found" : i === f.i ? "is-mid" : "" }));
    },
  };

  VIZ["lis"] = {
    start: { a: [8, 3, 6, 4, 5, 2, 7] },
    hint: "ქვედა რიგის ნომერი სიგრძეა. უჯრაში წერია ამ სიგრძის ქვემიმდევრობის უმცირესი შესაძლო ბოლო წევრი.",
    frames({ a }) {
      const tails = [], out = [{ at: "vector<int> tails", values: [], text: "თავიდან ქვემიმდევრობა ცარიელია.", vars: { n: a.length } }];
      a.forEach((x, i) => {
        const pos = tails.findIndex(v => v >= x);
        const j = pos < 0 ? tails.length : pos;
        out.push({ at: "auto it = lower_bound", i, j, values: tails.slice(), vars: { i, x },
          text: pos < 0 ? "ყველა შენახული ბოლო წევრი ნაკლებია. სიგრძე გაიზრდება."
            : `პირველი წევრი, რომელიც ${x}-ზე ნაკლები არ არის, არის ${tails[j]}.` });
        tails[j] = x;
        out.push({ at: pos < 0 ? "tails.push_back" : "else *it", i, j, updated: true, values: tails.slice(),
          vars: { i, x, "tails.size()": tails.length }, text: `სიგრძისთვის ${j + 1} საუკეთესო ბოლო წევრი ახლა არის ${x}.` });
      });
      out.push({ at: "cout << tails.size()", values: tails, vars: { "tails.size()": tails.length },
        text: `უგრძესი ზრდადი ქვემიმდევრობის სიგრძეა ${tails.length}. ქვედა რიგი მხოლოდ ბოლო წევრებს ინახავს.` });
      return out;
    },
    mount(stage, set, { a }) { pairedArrays(stage, a, "tails", a.length, 1); },
    draw(stage, f) {
      const [input, tails] = stage.querySelectorAll(".inf-array");
      paintArray(input, i => ({ cls: i === f.i ? "is-mid" : "" }));
      paintArray(tails, i => ({ value: f.values[i] ?? "·", cls: i === f.j ? (f.updated ? "is-found" : "is-mid") : "" }));
    },
  };

  VIZ["bubble-sort"] = {
    start: { a: [5, 1, 4, 2, 8, 3] },
    hint: "ყვითელია წყვილი, რომელსაც ახლა ვადარებთ, მწვანე კი უკვე თავის ადგილასაა.",
    frames({ a }) {
      a = a.slice();
      const n = a.length, out = [];
      const push = f => out.push({ ...f, a: a.slice() });
      push({ at: "int end = n - 1", done: n, text: "ვიწყებთ. ყოველი გავლა უდიდეს დარჩენილ რიცხვს ბოლოში წაიყვანს.", vars: { end: n - 1 } });
      for (let end = n - 1; end > 0; end--) {
        let swapped = false;
        push({ at: "bool swapped = false", done: end + 1, text: `ახალი გავლა: ვადარებთ მეზობლებს ${end} ინდექსამდე.`, vars: { end, swapped } });
        for (let i = 0; i < end; i++) {
          if (a[i] > a[i + 1]) {
            push({ at: "if (a[i] > a[i + 1])", i, done: end + 1, text: `${a[i]} > ${a[i + 1]}: თანმიმდევრობა არასწორია.`, vars: { end, i, swapped } });
            [a[i], a[i + 1]] = [a[i + 1], a[i]];
            swapped = true;
            push({ at: ["swap(a[i], a[i + 1])", "swapped = true"], i, done: end + 1, text: `გავცვალეთ: ახლა ${a[i]}, ${a[i + 1]}.`, vars: { end, i, swapped } });
          } else {
            push({ at: "if (a[i] > a[i + 1])", i, done: end + 1, text: `${a[i]} ≤ ${a[i + 1]}: ყველაფერი რიგზეა, მივდივართ შემდეგზე.`, vars: { end, i, swapped } });
          }
        }
        if (!swapped) {
          push({ at: "if (!swapped) break", done: 0, text: "მთელ გავლაში არაფერი გაცვლილა: მასივი სორტირებულია, ვჩერდებით.", vars: { end, swapped } });
          return out;
        }
        push({ at: "if (!swapped) break", done: end === 1 ? 0 : end, text: end === 1 ? "მასივი სორტირებულია." : `${a[end]} თავის საბოლოო ადგილასაა.`, vars: { end, swapped } });
      }
      return out;
    },
    mount(stage, set, input) {
      stage.innerHTML = `<button type="button" class="inf-new">სხვა რიცხვები</button>${arrayHtml(input.a, 0, "is-flat")}`;
      stage.querySelector(".inf-new").addEventListener("click", () =>
        set({ a: input.a.map(() => 1 + Math.floor(Math.random() * 99)) }));
    },
    draw(stage, f) {
      paintArray(stage, i => ({ value: f.a[i], cls: i >= f.done ? "is-found" : i === f.i || i === f.i + 1 ? "is-mid" : "" }));
    },
  };

  VIZ["sieve"] = {
    start: { n: 30 },
    hint: "მწვანე უჯრა ახლანდელი მარტივი რიცხვია, ყვითელი მისი ჯერადი, მკრთალი კი უკვე გადახაზულია.",
    frames({ n }) {
      const prime = Array(n + 1).fill(true), out = [];
      const push = f => out.push({ ...f, prime: prime.slice() });
      prime[0] = prime[1] = false;
      push({ at: "prime[0] = prime[1] = false", text: "თავიდან ყველა რიცხვს 2-დან მარტივად ვთვლით. 0 და 1 მარტივი არ არის.", vars: { n } });
      let i = 2;
      for (; i * i <= n; i++) {
        if (!prime[i]) {
          push({ at: "if (!prime[i]) continue", i, text: `${i} უკვე გადახაზულია, მისი ჯერადებიც. გამოვტოვოთ.`, vars: { i } });
          continue;
        }
        push({ at: "for (int j = i * i", i, text: `${i} მარტივია. გადავხაზოთ მისი ჯერადები ${i}·${i} = ${i * i}-დან.`, vars: { i, j: i * i } });
        for (let j = i * i; j <= n; j += i) {
          const was = prime[j];
          prime[j] = false;
          push({ at: "prime[j] = false", i, j, text: was ? `ვხაზავთ ${j}-ს: ${j} = ${i}·${j / i}.` : `${j} უკვე გადახაზული იყო.`, vars: { i, j } });
        }
      }
      push({ at: "return prime", end: true, text: `${i}·${i} > ${n}, ვჩერდებით. რაც დარჩა, მარტივია: ${prime.flatMap((p, k) => (p ? [k] : [])).join(", ")}.`, vars: { i } });
      return out;
    },
    mount(stage, set, input) {
      stage.innerHTML = arrayHtml(Array.from({ length: input.n }, (_, k) => k + 1), 1, "is-flat is-bare is-ten");
    },
    draw(stage, f) {
      paintArray(stage, k => {
        const v = k + 1;
        return { cls: v === f.i ? "is-found" : v === f.j ? "is-mid" : !f.prime[v] ? "is-out" : f.end ? "is-found" : "" };
      });
    },
  };

  VIZ["two-pointers"] = {
    start: { a: [2, 1, 3, 4, 1, 1, 5, 2, 1, 3], S: 9 },
    hint: "შეცვალე S და ნახე, როგორ მოძრაობს ფანჯარა.",
    frames({ a, S }) {
      const out = [];
      let sum = 0, l = 0, best = 0;
      const push = f => out.push({ ...f, l, vars: { ...f.vars, l, sum, best } });
      push({ at: ["long long sum = 0", "int l = 0"], r: -1, text: `ვეძებთ უგრძეს ნაწილს, რომლის ჯამი არ აღემატება ${S}-ს. ფანჯარა ჯერ ცარიელია.`, vars: {} });
      for (let r = 0; r < a.length; r++) {
        sum += a[r];
        push({ at: "sum += a[r]", r, text: `მარჯვნივ ვამატებთ ${a[r]}-ს: ჯამია ${sum}.`, vars: { r } });
        while (sum > S) {
          const gone = a[l];
          sum -= gone;
          l++;
          push({ at: ["sum -= a[l]", "l++"], r, text: `ჯამი ${sum + gone} > ${S}, ამიტომ მარცხნიდან ვაკლებთ ${gone}-ს: ${sum}.`, vars: { r } });
        }
        const len = r - l + 1, better = len > best;
        best = Math.max(best, len);
        push({ at: "best = max(", r, text: `ფანჯრის სიგრძეა ${len}. ${better ? "ეს საუკეთესოა აქამდე." : `საუკეთესო ისევ ${best}-ია.`}`, vars: { r } });
      }
      push({ at: "return best", r: a.length - 1, text: `მასივი დამთავრდა. პასუხია ${best}.`, vars: {} });
      return out;
    },
    mount(stage, set, input) {
      stage.innerHTML = `<label class="inf-field">S <input type="number" inputmode="numeric" min="0" max="99" value="${input.S}"></label>${arrayHtml(input.a)}`;
      const field = stage.querySelector("input");
      field.addEventListener("input", () => {
        const S = Number(field.value);
        if (field.value.trim() && Number.isInteger(S) && S >= 0 && S <= 99) set({ a: input.a, S });
      });
    },
    draw(stage, f) {
      paintArray(stage, i => ({ cls: i >= f.l && i <= f.r ? "is-mid" : "is-out", under: [i === f.l && "l", i === f.r && "r"].filter(Boolean).join(" ") }));
    },
  };

  VIZ["stack"] = {
    start: { s: "{[()]()}" },
    hint: "ჩაწერე სხვა ფრჩხილები, მაგალითად ([)].",
    frames({ s }) {
      const out = [], open = { ")": "(", "]": "[", "}": "{" };
      let st = [];
      const push = f => out.push({ ...f, st: st.slice() });
      push({ at: "stack<char> st", text: "სტეკი ცარიელია. ვკითხულობთ მარცხნიდან.", vars: {} });
      for (let i = 0; i < s.length; i++) {
        const c = s[i], need = open[c];
        if (!need) {
          st.push(c);
          push({ at: "st.push(c)", i, text: `${c} იხსნება: ვდებთ სტეკში.`, vars: { c } });
          continue;
        }
        push({ at: "char need", i, text: `${c} იხურება, ამიტომ თავში უნდა იყოს ${need}.`, vars: { c, need, "st.top()": st.length ? st[st.length - 1] : "ცარიელია" } });
        if (st[st.length - 1] !== need) {
          push({ at: "return false", i, bad: true, text: st.length ? `თავში ${st[st.length - 1]} არის და არა ${need}: ჩანაწერი არასწორია.` : "სტეკი ცარიელია, დასახური არაფერია: ჩანაწერი არასწორია.", vars: { c, need } });
          return out;
        }
        st.pop();
        push({ at: "st.pop()", i, text: `ემთხვევა. წყვილი დაიხურა, ${need} სტეკიდან ამოვიღეთ.`, vars: { c, need } });
      }
      push({ at: "return st.empty()", i: s.length, bad: st.length > 0, text: st.length ? "სტეკში ფრჩხილი დარჩა, ანუ რაღაც არ დაიხურა: ჩანაწერი არასწორია." : "სტეკი ცარიელია: ჩანაწერი სწორია.", vars: {} });
      return out;
    },
    mount(stage, set, input) {
      stage.innerHTML = `<label class="inf-field">ფრჩხილები <input class="is-wide" type="text" maxlength="12" autocomplete="off" spellcheck="false" value="${input.s}"></label>
        <div data-row></div><div class="inf-queue"><span>სტეკი (თავი მარჯვნივ)</span><ol></ol></div>`;
      const field = stage.querySelector("input");
      field.addEventListener("input", () => {
        const s = field.value.replace(/[^()[\]{}]/g, "");
        if (s !== field.value) field.value = s;
        if (s) set({ s });
      });
    },
    draw(stage, f, { s }) {
      const row = stage.querySelector("[data-row]");
      if (row.dataset.row !== s) { row.dataset.row = s; row.innerHTML = arrayHtml([...s], 0, "is-flat"); }
      paintArray(stage, i => ({ cls: i === f.i ? "is-mid" : i < f.i ? "is-out" : "" }));
      listItems(stage, f.st, "ცარიელი");
    },
  };

  VIZ["dfs"] = {
    start: { s: 0 },
    hint: "დააჭირე წვეროს, რომ ძებნა იქიდან დაიწყოს. წვეროს ზემოთ წერია, მერამდენედ შევედით მასში.",
    frames({ s }) {
      const g = GRAPH.g, order = g.map(() => 0), out = [], calls = [];
      let count = 0;
      const push = f => out.push({ ...f, label: order.map(x => x || ""), seen: order.map(Boolean), list: calls.slice() });
      const go = v => {
        calls.push(v);
        order[v] = ++count;
        push({ at: "used[v] = true", v, text: `შევდივართ ${v} წვეროში და ვნიშნავთ.`, vars: { v } });
        for (const u of g[v]) {
          if (order[u]) {
            push({ at: "if (!used[u])", v, u, text: `${v}-ის მეზობელი ${u} უკვე ნანახია, გამოვტოვოთ.`, vars: { v, u } });
          } else {
            push({ at: "dfs(u, g, used)", v, u, text: `${v}-ის მეზობელი ${u} ახალია: მივდივართ უფრო ღრმად.`, vars: { v, u } });
            go(u);
            push({ at: "for (int u : g[v])", v, text: `${u} დამთავრდა, დავბრუნდით ${v}-ში. ვნახოთ შემდეგი მეზობელი.`, vars: { v } });
          }
        }
        calls.pop();
      };
      go(s);
      push({ at: "void dfs", text: "დავბრუნდით დასაწყისში: ყველა წვერო ნანახია.", vars: {} });
      return out;
    },
    mount(stage, set) { mountGraph(stage, set, "გამოძახებები"); },
    draw(stage, f) { drawGraph(stage, f, "დამთავრდა"); },
  };

  VIZ["dijkstra"] = {
    start: { s: 0 },
    hint: "დააჭირე წვეროს, რომ იქიდან დავიწყოთ. წიბოზე წერია მისი წონა, წვეროს ზემოთ კი აქამდე ნაპოვნი მანძილი.",
    frames({ s }) {
      const d = GRAPH.g.map(() => Infinity), done = d.map(() => false), out = [];
      let pq = [];
      const push = f => out.push({ ...f, label: d.map(x => (x === Infinity ? "∞" : x)), seen: done.slice(), queued: pq.map(p => p[1]), list: pq.map(([x, v]) => `${x} : ${v}`) });
      d[s] = 0;
      pq.push([0, s]);
      push({ at: ["d[s] = 0", "pq.push({0, s})"], text: `${s}-მდე მანძილი 0-ია, დანარჩენებამდე ჯერ უსასრულობა.`, vars: {} });
      while (pq.length) {
        const [dist, v] = pq.shift();
        if (dist !== d[v]) {
          push({ at: "if (dist != d[v]) continue", v, text: `ჩანაწერი ${dist} : ${v} მოძველებულია, რადგან ${v}-მდე უკვე ${d[v]} ვიცით. გამოვტოვოთ.`, vars: { dist, v } });
          continue;
        }
        done[v] = true;
        push({ at: ["auto [dist, v] = pq.top()", "pq.pop()"], v, text: `უახლოესია ${v}, მანძილით ${dist}. ეს მანძილი საბოლოოა.`, vars: { dist, v } });
        for (const u of GRAPH.g[v]) {
          const w = weight(v, u), via = d[v] + w;
          if (via < d[u]) {
            const old = d[u];
            d[u] = via;
            pq.push([via, u]);
            pq.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
            push({ at: ["d[u] = d[v] + w", "pq.push({d[u], u})"], v, u, text: `${u}: ${dist} + ${w} = ${via} ${old === Infinity ? "პირველი ნაპოვნი გზაა" : `< ${old}, უფრო მოკლეა`}. ვინახავთ.`, vars: { dist, v, u, w } });
          } else {
            push({ at: "if (d[v] + w < d[u])", v, u, text: `${u}: ${dist} + ${w} = ${via}, უკვე გვაქვს ${d[u]}. არაფერი იცვლება.`, vars: { dist, v, u, w } });
          }
        }
      }
      push({ at: "return d;", text: "რიგი ცარიელია: ყველა უმოკლესი მანძილი ნაპოვნია.", vars: {} });
      return out;
    },
    mount(stage, set) { mountGraph(stage, set, "რიგი (მანძილი : წვერო)", true); },
    draw(stage, f) { drawGraph(stage, f, "ცარიელი"); },
  };

  VIZ["segment-tree"] = {
    start: { a: [5, 3, 8, 1, 4, 7, 2, 6], ql: 2, qr: 7 },
    hint: "შეცვალე ql და qr და ნახე, რომელი წვეროებით იკრიბება ჯამი. დააჭირე ქვედა რიგის რიცხვს, რომ ის შეიცვალოს.",
    // the tree itself: t[v] as in the code, and the part [l, r) of every vertex
    build(a) {
      const t = [], part = [];
      const go = (v, l, r) => {
        part[v] = [l, r];
        const m = (l + r) / 2;
        return (t[v] = r - l === 1 ? a[l] : go(2 * v, l, m) + go(2 * v + 1, m, r));
      };
      go(1, 0, a.length);
      return { t, part };
    },
    frames({ a, ql, qr, i, x }) {
      const { t, part } = this.build(a), out = [], mark = {};
      const push = f => out.push({ ...f, t: t.slice(), mark: { ...mark } });
      const name = v => `[${part[v].join(", ")})`;
      if (i !== undefined) {
        push({ at: "void update(int i, int x)", text: `a[${i}] = ${x}: ვიწყებთ ფესვიდან და ჩავდივართ ამ ელემენტამდე.`, vars: { i, x } });
        const go = v => {
          const [l, r] = part[v], m = (l + r) / 2;
          if (r - l === 1) {
            const old = t[v];
            t[v] = x;
            mark[v] = "take";
            return push({ at: "t[v] = x;", v, text: `მივედით: ${old}-ის ნაცვლად ვწერთ ${x}-ს.`, vars: { v, l, r } });
          }
          mark[v] = "path";
          push({ at: i < m ? "if (i < m) update" : "else update(", v, text: `${name(v)}: შუა წერტილია ${m}. ${i} ${i < m ? "<" : "≥"} ${m}, ამიტომ მივდივართ ${i < m ? "მარცხნივ" : "მარჯვნივ"}.`, vars: { v, l, r, m } });
          go(i < m ? 2 * v : 2 * v + 1);
          t[v] = t[2 * v] + t[2 * v + 1];
          mark[v] = "take";
          push({ at: "// მშობლის განახლება", v, text: `ვბრუნდებით ზემოთ: ${name(v)}-ის ჯამი ახლა ${t[2 * v]} + ${t[2 * v + 1]} = ${t[v]}.`, vars: { v, l, r } });
        };
        go(1);
        push({ at: "void update(int i, int x)", text: "მზადაა. შეიცვალა მხოლოდ ერთი გზა: ყოველ დონეზე ერთი წვერო.", vars: { i, x } });
        return out;
      }
      let total = 0;
      const taken = [];
      push({ at: "long long sum(int ql, int qr)", text: `გვინდა [${ql}, ${qr}) ნაწილის ჯამი. ვიწყებთ ფესვიდან.`, vars: { ql, qr } });
      const go = v => {
        const [l, r] = part[v];
        if (qr <= l || r <= ql) {
          mark[v] = "out";
          push({ at: "if (qr <= l || r <= ql)", v, text: `${name(v)}: საერთო არაფერი გვაქვს, ვაბრუნებთ 0-ს.`, vars: { v, l, r, "ჯამი აქამდე": total } });
        } else if (ql <= l && r <= qr) {
          mark[v] = "take";
          total += t[v];
          taken.push(t[v]);
          push({ at: "if (ql <= l && r <= qr)", v, text: `${name(v)} მთლიანად შიგნითაა: ვიღებთ მზა პასუხს, ${t[v]}-ს. ქვემოთ აღარ ჩავდივართ.`, vars: { v, l, r, "ჯამი აქამდე": total } });
        } else {
          mark[v] = "path";
          push({ at: "return sum(2 * v, l, m", v, text: `${name(v)} მხოლოდ ნაწილობრივ არის შიგნით: ვეკითხებით ორივე შვილს.`, vars: { v, l, r, "ჯამი აქამდე": total } });
          go(2 * v);
          go(2 * v + 1);
        }
      };
      go(1);
      push({ at: "long long sum(int ql, int qr)", text: `პასუხია ${taken.length > 1 ? `${taken.join(" + ")} = ${total}` : total}. ${qr - ql} ელემენტის ჯამისთვის დაგვჭირდა ${taken.length} მზა რიცხვი.`, vars: { "ჯამი": total } });
      return out;
    },
    mount(stage, set, input) {
      const { part } = this.build(input.a), n = input.a.length, W = 70;
      const x = v => (part[v][0] + part[v][1]) / 2 * W, y = v => 10 + Math.floor(Math.log2(v)) * 82;
      const all = part.map((_, v) => v).slice(1);
      stage.innerHTML = `<div class="inf-fields"><label class="inf-field">ql <input data-q="ql" type="number" inputmode="numeric" min="0" max="${n - 1}" value="${input.ql}"></label>
        <label class="inf-field">qr <input data-q="qr" type="number" inputmode="numeric" min="1" max="${n}" value="${input.qr}"></label></div>
        <svg class="inf-tree" viewBox="0 0 ${n * W} 330" role="group" aria-label="სეგმენტ ხე 8 ელემენტზე">
        ${all.slice(1).map(v => `<line data-e="${v}" x1="${x(v >> 1)}" y1="${y(v >> 1) + 52}" x2="${x(v)}" y2="${y(v)}"/>`).join("")}
        ${all.map(v => `<g data-v="${v}" transform="translate(${x(v)} ${y(v)})"${v >= n ? ` role="button" tabindex="0" aria-label="შეცვალე a[${v - n}]"` : ""}>
          <rect x="-31" width="62" height="52" rx="8"/><text y="24"></text><text class="r" y="44">[${part[v].join(",")})</text></g>`).join("")}
        <rect class="q" y="316" height="8" rx="4"/></svg>`;
      const cur = input.a.slice(), fields = [...stage.querySelectorAll("[data-q]")];
      fields.forEach(el => el.addEventListener("input", () => {
        const [ql, qr] = fields.map(e => (e.value.trim() ? Number(e.value) : NaN));
        if (Number.isInteger(ql) && Number.isInteger(qr) && ql >= 0 && ql < qr && qr <= n) set({ a: cur.slice(), ql, qr });
      }));
      stage.querySelectorAll('[role="button"]').forEach((el, i) => {
        const go = () => {
          const x = cur[i] === 10 ? input.a[i] : 10, a = cur.slice();
          cur[i] = x;
          set({ a, i, x });
        };
        el.addEventListener("click", go);
        el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
      });
    },
    draw(stage, f, { ql, qr }) {
      stage.querySelectorAll("[data-v]").forEach(g => {
        const v = +g.dataset.v;
        for (const k of ["out", "take", "path"]) g.classList.toggle(`is-${k}`, f.mark[v] === k);
        g.classList.toggle("is-now", v === f.v);
        g.querySelector("text").textContent = f.t[v];
      });
      stage.querySelectorAll("[data-e]").forEach(l => l.classList.toggle("is-now", !!f.mark[l.dataset.e]));
      const q = stage.querySelector(".q"), on = ql !== undefined;
      q.setAttribute("x", on ? ql * 70 + 4 : 0);
      q.setAttribute("width", on ? (qr - ql) * 70 - 8 : 0);
    },
  };

  /** Turns one .inf-viz element (with its code block inside) into a player. */
  function player(el) {
    const def = VIZ[el.dataset.viz];
    if (!def) { console.error(`no visualization "${el.dataset.viz}"`); return; }
    const codeBox = el.querySelector(".inf-code");
    const lines = [...el.querySelectorAll(".inf-line")];
    const lineOf = piece => {
      const l = lines.find(x => x.textContent.includes(piece));
      if (!l) console.error(`visualization "${el.dataset.viz}": no code line with "${piece}"`);
      return l;
    };
    const icon = (name, label, act) => `<button type="button" data-act="${act}" aria-label="${label}" title="${label}"><i class="fas ${name}" aria-hidden="true"></i></button>`;
    codeBox.insertAdjacentHTML("beforebegin", `<div class="inf-stage"></div><p class="inf-hint">${def.hint}</p>
      <div class="inf-controls">${icon("fa-backward-step", "თავიდან", "first")}${icon("fa-chevron-left", "წინა ბიჯი", "prev")}
        <button type="button" class="inf-play" data-act="play"></button>${icon("fa-chevron-right", "შემდეგი ბიჯი", "next")}
        <label class="inf-speed">სიჩქარე <select><option value="2600">ნელა</option><option value="1500" selected>ჩვეულებრივ</option><option value="700">სწრაფად</option></select></label>
        <span class="inf-count"></span></div>
      <p class="inf-say" aria-live="polite"></p><dl class="inf-vars"></dl>`);
    const $ = s => el.querySelector(s);
    const stage = $(".inf-stage"), playBtn = $(".inf-play"), speed = $(".inf-speed select");
    let input = def.start, frames = def.frames(input), at = 0, timer = 0;

    function show(i) {
      at = Math.max(0, Math.min(frames.length - 1, i));
      const f = frames[at];
      def.draw(stage, f, input);
      lines.forEach(l => l.classList.remove("is-now"));
      [].concat(f.at).forEach(p => { const l = lineOf(p); if (l) l.classList.add("is-now"); });
      $(".inf-say").textContent = f.text;
      $(".inf-vars").innerHTML = Object.entries(f.vars).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
      $(".inf-count").textContent = `${at + 1} / ${frames.length}`;
      $('[data-act="first"]').disabled = $('[data-act="prev"]').disabled = at === 0;
      $('[data-act="next"]').disabled = at === frames.length - 1;
    }
    function label() {
      playBtn.innerHTML = timer ? '<i class="fas fa-pause" aria-hidden="true"></i> პაუზა' : '<i class="fas fa-play" aria-hidden="true"></i> გაშვება';
    }
    function stop() { clearTimeout(timer); timer = 0; label(); }
    function tick() {
      timer = setTimeout(() => {
        show(at + 1);
        if (at === frames.length - 1) stop(); else tick();
      }, +speed.value);
      label();
    }
    const set = next => { stop(); input = next; frames = def.frames(input); show(0); };

    def.mount(stage, set, input);
    $(".inf-controls").addEventListener("click", e => {
      const b = e.target.closest("[data-act]");
      if (!b) return;
      const act = b.dataset.act;
      if (act === "play") {
        if (timer) return stop();
        if (at === frames.length - 1) show(0);
        return tick();
      }
      stop();
      show(act === "first" ? 0 : at + (act === "next" ? 1 : -1));
    });
    stop();
    show(0);
  }

  /** After the page is in the document: copy buttons and players. */
  function enhance(root) {
    root.querySelectorAll(".inf-viz").forEach(player);
    root.addEventListener("click", e => {
      const b = e.target.closest("[data-copy]");
      if (!b) return;
      const text = b.closest(".inf-code").querySelector("code").textContent;
      const say = t => { b.textContent = t; setTimeout(() => { b.textContent = "კოპირება"; }, 1500); };
      if (!navigator.clipboard) return say("ვერ დაკოპირდა");
      navigator.clipboard.writeText(text).then(() => say("დაკოპირდა"), () => say("ვერ დაკოპირდა"));
    });
  }

  window.InformaticsUI = { renderCode, colourLine, enhance, VIZ };
})();
