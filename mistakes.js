/*
 * mistakes.js — the "mistakes notebook" page (mistakes.html).
 *
 * Shows the problems the logged-in student answered wrong and hasn't solved correctly yet
 * (the my_mistakes view in the database). Each subject has its own problem index.
 * "თავიდან ცდა" opens a practice quiz with that problem (practice.js); a correct answer there
 * is saved like any other, so the problem disappears from this list.
 */
(function () {
  "use strict";

  const content = document.getElementById("content");
  const MAX_RETRY_ALL = 25;               // "retry all" uses at most this many (most recent first)

  const indexes = new Map();
  const subjectNames = { math: "მათემატიკა", physics: "ფიზიკა" };

  async function loadProblems(subject) {
    if (indexes.has(subject)) return indexes.get(subject);
    const prefix = subject === "physics" ? "physics-" : "";
    const response = await fetch(`data/${prefix}problems.json`, { cache: "no-cache" });
    if (!response.ok) throw new Error("HTTP " + response.status);
    const list = await response.json();
    const byId = new Map(list.map(p => [`${prefix}${p.g}-${p.y}-${p.q}-${p.n}`, p]));
    indexes.set(subject, byId);
    return byId;
  }

  function note(html) {
    content.innerHTML = `<div class="acc-note">${html}</div>`;
  }

  function showLoggedOut() {
    note(`<p>შეცდომების რვეულის სანახავად შედი ანგარიშზე.</p>
          <button type="button" class="acc-btn" id="login"><i class="fab fa-google"></i>შესვლა Google-ით</button>`);
    document.getElementById("login").addEventListener("click", () => QuizAuth.signIn());
  }

  // "1-ელი" / "მე-3" (Georgian ordinals for quiz numbers)
  const ord = n => (Number(n) === 1 ? "1-ელი" : `მე-${n}`);

  function shortDate(iso) {
    return new Intl.DateTimeFormat("ka-GE", { day: "numeric", month: "short", timeZone: "Asia/Tbilisi" })
      .format(new Date(iso));
  }

  // Name of the topic group, e.g. "ტრიგონომეტრია" (from the first topic of the problem).
  function topicGroupLabel(p) {
    const t = (p.t || [])[0];
    if (!t || !TagUI.state.topic.has(t)) return "";
    const info = TagUI.state.topic.get(t);
    return TagUI.label("topic", info.parent || t);
  }

  function retry(list, button, subject) {
    const label = button.innerHTML;
    button.disabled = true;
    button.textContent = "იტვირთება...";
    QuizPractice.start(list, { subject, back: "mistakes.html", title: "შეცდომების გამეორება" }).catch(err => {
      console.error(err);
      alert("ქვიზის შედგენა ვერ მოხერხდა. სცადე თავიდან.");
      button.innerHTML = label;
      button.disabled = false;
    });
  }

  function card(p, m) {
    const li = document.createElement("li");
    li.className = "mistake";

    const meta = document.createElement("div");
    meta.className = "mistake-meta";
    meta.append(`მე-${p.g} კლასი · ${p.y} · ${ord(p.q)} ქვიზი · №${p.n}`);
    const group = m.subject === "physics" ? subjectNames.physics : topicGroupLabel(p);
    if (group) {
      const tag = document.createElement("span");
      tag.className = "mistake-tag";
      tag.textContent = group;
      meta.appendChild(tag);
    }

    // question text is HTML from our own quiz files (same as on the quiz page)
    const q = document.createElement("div");
    q.className = "mistake-q";
    q.innerHTML = (p.in ? `<div>${quizHTML(p.in)}</div>` : "") + quizHTML(p.x);
    if (p.i) {
      const img = document.createElement("img");
      img.src = p.i;
      img.alt = `${p.n}-ე ამოცანის ნახაზი`;
      img.loading = "lazy";
      q.appendChild(img);
    }

    const row = document.createElement("div");
    row.className = "mistake-row";
    row.innerHTML = '<i class="fas fa-xmark" aria-hidden="true"></i><span></span>' +
      '<button type="button" class="acc-btn"><i class="fas fa-rotate-right"></i>თავიდან ცდა</button>';
    row.querySelector("span").textContent = `${m.attempts} ცდა · ბოლოს: ${shortDate(m.last_attempt_at)}`;
    const btn = row.querySelector("button");
    btn.addEventListener("click", () => retry([p], btn, m.subject));

    li.append(meta, q, row);
    return li;
  }

  let latestRequest = 0;
  async function show() {
    const request = ++latestRequest;
    if (!QuizAuth.isLoggedIn()) { showLoggedOut(); return; }
    note("<p>იტვირთება...</p>");
    try {
      const [rows] = await Promise.all([
        QuizCloud.fetchAll("my_mistakes", "subject, problem_id, attempts, last_attempt_at", "last_attempt_at"),
        TagUI.ready,
      ]);
      if (request !== latestRequest) return;
      const subjects = Object.keys(subjectNames).filter(subject => rows.some(m => m.subject === subject));
      await Promise.all(subjects.map(loadProblems));
      if (request !== latestRequest) return;
      // Preserve most-recent-first order across subjects.
      const items = rows.map(m => ({ m, p: indexes.get(m.subject)?.get(m.problem_id) })).filter(x => x.p);

      if (!items.length) {
        note(`<p>შეცდომები არ გაქვს 🎉</p>
              <p>როცა რომელიმე ამოცანას არასწორად უპასუხებ, აქ გამოჩნდება.</p>
              <a class="acc-btn" href="classes.html"><i class="fas fa-play"></i>ქვიზების ამოხსნა</a>`);
        return;
      }

      content.textContent = "";
      const toolbar = document.createElement("div");
      toolbar.className = "acc-toolbar";
      toolbar.innerHTML = `<span class="acc-count">${items.length} ამოცანა</span>`;
      // Each practice quiz loads source files and records answers for one subject.
      for (const subject of subjects) {
        const list = items.filter(x => x.m.subject === subject).map(x => x.p);
        if (!list.length) continue;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "acc-btn";
        btn.innerHTML = '<i class="fas fa-rotate-right"></i>';
        btn.append(list.length > MAX_RETRY_ALL ? `ბოლო ${MAX_RETRY_ALL} შეცდომის გამეორება` : "ყველას თავიდან ცდა");
        if (subjects.length > 1 || subject === "physics") btn.prepend(subjectNames[subject] + " · ");
        btn.addEventListener("click", () => retry(list.slice(0, MAX_RETRY_ALL), btn, subject));
        toolbar.appendChild(btn);
      }

      const ul = document.createElement("ul");
      ul.className = "mistake-list";
      items.forEach(({ p, m }) => ul.appendChild(card(p, m)));
      content.append(toolbar, ul);

      if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([ul]).catch(() => {});
      else window.addEventListener("load", () => window.MathJax && MathJax.typesetPromise && MathJax.typesetPromise([ul]), { once: true });
    } catch (err) {
      if (request !== latestRequest) return;
      console.error(err);
      note("<p>ჩატვირთვა ვერ მოხერხდა. სცადე გვერდის განახლება.</p>");
    }
  }

  if (!window.QuizAuth || !window.QuizCloud) {
    note("<p>ანგარიშები ახლა მიუწვდომელია. სცადე მოგვიანებით.</p>");
    return;
  }
  QuizAuth.ready.then(show);
  window.addEventListener("pageshow", e => { if (e.persisted) show(); });
  QuizAuth.onChange(() => show());       // logged in / out on this page
})();
