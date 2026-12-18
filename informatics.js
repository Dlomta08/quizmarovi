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
    mount(stage, set) {
      stage.innerHTML = `<svg class="inf-graph" viewBox="0 0 530 220" role="group" aria-label="გრაფი 8 წვეროთი">
        ${GRAPH.edges.map(([a, b]) => `<line data-e="${a}-${b}" x1="${GRAPH.at[a][0]}" y1="${GRAPH.at[a][1]}" x2="${GRAPH.at[b][0]}" y2="${GRAPH.at[b][1]}"/>`).join("")}
        ${GRAPH.at.map(([x, y], v) => `<g data-v="${v}" transform="translate(${x} ${y})" role="button" tabindex="0" aria-label="დაიწყე ${v} წვეროდან">
          <circle r="20"/><text dy="6">${v}</text><text class="d" dy="-27"></text></g>`).join("")}</svg>
        <div class="inf-queue"><span>რიგი</span><ol></ol></div>`;
      stage.querySelectorAll("[data-v]").forEach(n => {
        const go = () => set({ s: +n.dataset.v });
        n.addEventListener("click", go);
        n.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
      });
    },
    draw(stage, f) {
      stage.querySelectorAll("[data-v]").forEach((n, v) => {
        n.classList.toggle("is-seen", f.dist[v] !== -1);
        n.classList.toggle("is-queued", f.q.includes(v));
        n.classList.toggle("is-now", v === f.v);
        n.classList.toggle("is-next", v === f.u);
        n.querySelector(".d").textContent = f.dist[v] === -1 ? "" : f.dist[v];
      });
      stage.querySelectorAll("[data-e]").forEach(l => {
        const [a, b] = l.dataset.e.split("-").map(Number);
        l.classList.toggle("is-now", f.u !== undefined && ((a === f.v && b === f.u) || (b === f.v && a === f.u)));
      });
      stage.querySelector("ol").innerHTML = f.q.length ? f.q.map(v => `<li>${v}</li>`).join("") : `<li class="is-empty">ცარიელი</li>`;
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
      <div class="inf-controls">${icon("fa-backward-step", "თავიდან", "first")}${icon("fa-chevron-left", "წინა ნაბიჯი", "prev")}
        <button type="button" class="inf-play" data-act="play"></button>${icon("fa-chevron-right", "შემდეგი ნაბიჯი", "next")}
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

  window.InformaticsUI = { renderCode, enhance, VIZ };
})();
