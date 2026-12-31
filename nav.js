// Site navigation: the same five sections on every page.
// - Computers (wider than 1100px): links in the top bar, after the logo or the back link (theme.css .nav-links).
// - Phones and tablets: a bottom tab bar (theme.css .tabbar), because the top bar has no room for the links.
//   Quiz pages (quiz.html, random-quiz.html) get no tab bar: solving keeps the whole screen,
//   and the top bar (logo and menu links) leads out.
// Also keeps --nav-h (the top bar's height) on <html> for things placed under it (quiz.js, feedback.js).
(function () {
  "use strict";

  const icon = (paths) =>
    `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" ` +
    `stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths}</svg>`;

  // informatics pages keep the theory tab on informatics (clean URLs only work on Vercel)
  const INFORMATICS = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) ? "/informatics.html" : "/informatics";

  // Absolute paths, so the links also work from 404.html (served at any URL).
  const SECTIONS = [
    { href: "/", label: "ქვიზები", page: "index",
      pages: ["index", "classes", "class-quizzes", "random-quiz-generator", "quiz", "random-quiz"],
      icon: icon('<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>') },
    // on physics pages the problems and theory tabs open the physics ones
    { href: window.QUIZ_SUBJECT === "physics" ? "/problems.html?subject=physics" : "/problems.html", label: "ამოცანები", page: "problems", pages: ["problems"],
      icon: icon('<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>') },
    // (subjects.js sets QUIZ_SUBJECT)
    { href: { physics: "/theory.html?subject=physics", informatics: INFORMATICS }[window.QUIZ_SUBJECT] || "/theory.html",
      label: "თეორია", page: window.QUIZ_SUBJECT === "informatics" ? "informatics" : "theory", pages: ["theory", "informatics"],
      icon: icon('<path d="M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3z"/><path d="M21 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z"/>') },
    { href: "/train.html", label: "ვარჯიში", page: "train", pages: ["train", "board", "formulas", "drills", "lab", "algo"],
      icon: icon('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>') },
    { href: "/my-progress.html", label: "ჩემი პროგრესი", short: "პროგრესი", page: "my-progress",
      pages: ["my-progress", "mistakes", "mastery", "duel"],
      icon: icon('<path d="M4 20V11"/><path d="M10 20V5"/><path d="M16 20v-6"/><path d="M21 20H3"/>') },
  ];
  const NO_TAB_BAR = ["quiz", "random-quiz"];

  // "/classes", "/classes.html" and "/" -> "classes" / "index"
  // generated grade / quiz pages (/quiz/9, /quiz/9/2024-25/3) say what they are in window.QUIZ_PAGE
  const page = window.QUIZ_PAGE ? (window.QUIZ_PAGE.number ? "quiz" : "class-quizzes")
    : window.THEORY_TOPIC ? (window.QUIZ_SUBJECT === "informatics" ? "informatics" : "theory")
    : location.pathname.replace(/\/+$/, "").split("/").pop().replace(/\.html$/, "") || "index";
  const current = SECTIONS.find((s) => s.pages.includes(page));

  function link(s, cls, text) {
    const a = document.createElement("a");
    a.href = s.href;
    if (cls) a.className = cls;
    a.innerHTML = text;
    if (s === current) a.setAttribute("aria-current", s.page === page ? "page" : "true");
    return a;
  }

  function trackNavHeight(nav) {
    const set = () => document.documentElement.style.setProperty("--nav-h", nav.offsetHeight + "px");
    set();
    if (window.ResizeObserver) new ResizeObserver(set).observe(nav);
    else window.addEventListener("resize", set);
  }

  // "❤ დონაცია" (donations, kisa.ge) in the top bar before the login button, for guests and logged-in users;
  // at ≤1280px a heart with the word under it (theme.css). auth.js may run before or after this and wraps
  // the login + theme switch in .nav-actions; it keeps its avatar chip small so this fits.
  const DONATE_URL = "https://www.kisa.ge/donate/qbem5lh7jz";
  function addDonate(content) {
    if (content.querySelector(".nav-donate")) return;
    const a = document.createElement("a");
    a.className = "nav-donate";
    a.href = DONATE_URL;
    a.target = "_blank";
    a.rel = "noopener";
    a.title = "დონაცია: დაეხმარე საიტს";
    a.setAttribute("aria-label", "დონაცია (იხსნება ახალ ჩანართში)");
    a.innerHTML = '<i class="fas fa-heart" aria-hidden="true"></i><span>დონაცია</span>';
    const anchor = content.querySelector(".nav-actions") || document.getElementById("toggle-dark");
    if (anchor && anchor.parentNode === content) anchor.before(a); else content.appendChild(a);
  }

  // "თამაშები" (daily games) in the top bar before the donate button, on every page from launch on (before it only
  // where ?games=1 turned the games on, localStorage "daily-games"). A red dot while the games are open (00:00–24:00
  // Tbilisi, GAMES_OPEN_HOUR = OPEN_HOUR in games.js) and today's are not all played: games.js stores the day they were all finished in localStorage "games-done".
  const GAMES_LAUNCH = Date.parse("2026-12-17T08:00:00+04:00");   // = LAUNCH in games.js
  const GAMES_OPEN_HOUR = 0;
  const GAME_PAGES = ["games", "estimate", "make-number", "sprint", "chess"];
  function tbilisi() {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tbilisi", year: "numeric",
      month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map(x => [x.type, x.value]));
    return { day: `${p.year}-${p.month}-${p.day}`, hour: +p.hour };
  }
  function addGames(content) {
    if (content.querySelector(".nav-games")) return;
    let on = Date.now() >= GAMES_LAUNCH;
    try { on = on || localStorage.getItem("daily-games") === "on"; } catch (e) { /* storage blocked */ }
    if (!on) return;
    const a = document.createElement("a");
    a.className = "nav-games";
    a.href = "/games.html";
    a.title = "დღის თამაშები";
    a.setAttribute("aria-label", "დღის თამაშები");
    a.innerHTML = '<i class="fas fa-dice" aria-hidden="true"></i><span>თამაშები</span>';
    if (GAME_PAGES.includes(page)) a.setAttribute("aria-current", "page");
    let done = null;
    try { done = localStorage.getItem("games-done"); } catch (e) { /* storage blocked */ }
    const t = tbilisi();
    if (t.hour >= GAMES_OPEN_HOUR && done !== t.day && !GAME_PAGES.includes(page)) {
      a.classList.add("has-dot");
      a.setAttribute("aria-label", "დღის თამაშები: დღევანდელი ჯერ არ გითამაშია");
    }
    const donate = content.querySelector(".nav-donate");
    if (donate) donate.before(a); else content.appendChild(a);
  }

  function build() {
    const bar = document.querySelector(".main-nav");
    const content = bar && bar.querySelector(".nav-content");
    if (!content) return;
    trackNavHeight(bar);

    // top-bar links: the home page has them in its HTML (kept as they are without JS), other pages get them here
    let links = content.querySelector(".nav-links");
    if (!links) {
      links = document.createElement("div");
      links.className = "nav-links";
      const logo = content.querySelector(".logo");
      if (logo) logo.after(links); else content.prepend(links);
    }
    links.replaceChildren(...SECTIONS.map((s) => {
      const a = link(s, "", "");
      a.textContent = s.label;
      return a;
    }));

    addDonate(content);
    addGames(content);

    if (NO_TAB_BAR.includes(page)) return;
    const tabs = document.createElement("nav");
    tabs.className = "tabbar";
    tabs.setAttribute("aria-label", "მთავარი მენიუ");
    SECTIONS.forEach((s) => {
      const a = link(s, "tab", s.icon + "<span></span>");
      a.querySelector("span").textContent = s.short || s.label;
      tabs.appendChild(a);
    });
    document.body.appendChild(tabs);
    document.body.classList.add("has-tabbar");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
