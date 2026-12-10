/*
 * gate.js — "sign in first" wall. Only the quizzes are open to guests (home, classes, grade and quiz pages,
 * random-quiz, privacy, 404); every other page loads this: problems, theory (+ theory/<id>.html), the random
 * quiz generator, training (train, board, lab, drills, formulas), duel, mistakes, my-progress, mastery, teacher-tool.
 *
 * Load it in <head> WITHOUT defer (so the page never flashes before the check), and load
 * supabase-js + supabase-config.js + auth.js (defer) on the same page.
 *   - a saved login in localStorage -> the page shows at once, without waiting for supabase-js
 *     (QuizAuth.ready later covers it with the card if that login no longer works)
 *   - no saved login -> a card with "შესვლა Google-ით" covers the page as soon as the HTML is parsed
 *   - back from Google's redirect (?code=) -> the page is hidden (html.gate-wait) until QuizAuth.ready
 *   - logging in on the card opens the page at once; logging out on the page closes it again
 * The site's top bar and tab bar stay visible, so the visitor can go elsewhere.
 * This is only a door for the browser: the tools are static files and keep nothing private.
 *
 * Off (localhost only): localStorage "login-gate" = "off" (the Playwright tests set it),
 * and ?roomtest=<name> (room.js fakes the login there).
 */
(function () {
  "use strict";

  const root = document.documentElement;
  const local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  let off = false;
  if (local) {
    try { off = localStorage.getItem("login-gate") === "off"; } catch (e) { /* storage blocked */ }
    if (new URLSearchParams(location.search).has("roomtest")) off = true;
  }
  if (off) return;

  // Decide at once, without waiting for supabase-js and the database (that took seconds on phones):
  //   - a saved login (supabase-js keeps it in localStorage as sb-<project>-auth-token) -> show the page now;
  //     if QuizAuth.ready later finds no user (expired / revoked), the card covers it then
  //   - back from Google's redirect (?code=…, finished by supabase-js) -> hide the page until QuizAuth.ready
  //   - neither -> a guest: the card right away
  function savedLogin() {
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (/^sb-[a-z0-9]+-auth-token$/.test(k) && localStorage.getItem(k)) return true;
      }
    } catch (e) { /* storage blocked */ }
    return false;
  }
  const loggedIn = savedLogin();
  const mode = loggedIn ? "open" : /[?&]code=/.test(location.search) ? "wait" : "card";

  if (mode === "wait") root.classList.add("gate-wait", "gate-on");
  else if (mode === "card") root.classList.add("gate-on");

  const css = `
html.gate-on body > *:not(.main-nav):not(.tabbar):not(.gate):not(.auth-backdrop):not(script):not(style){visibility:hidden !important}
html.gate-wait .gate{display:none}
.gate{position:fixed;inset:0;z-index:1200;display:grid;place-items:center;padding:calc(var(--nav-h,0px) + 16px) 16px 90px;overflow:auto;pointer-events:none}
.gate-card{pointer-events:auto;max-width:400px;width:100%;background:var(--card-bg,#fffdf8);border:1.5px solid var(--border-color,#d9cfc2);
  border-radius:18px;box-shadow:4px 5px 0 rgba(46,38,32,.12);padding:1.7rem 1.4rem 1.4rem;text-align:center;
  font-family:'Noto Sans Georgian',sans-serif;color:var(--text-primary,#2e2620)}
.gate-ic{font-size:2.1rem;line-height:1;margin-bottom:.6rem}
.gate-card h1{font:700 1.3rem 'Noto Serif Georgian',serif;margin:0 0 .5rem}
.gate-card p{margin:0 0 1.1rem;color:var(--text-secondary,#6b5f55);font-size:.95rem;line-height:1.55}
.gate-go{display:inline-flex;align-items:center;gap:.5rem;padding:.6rem 1.15rem;border-radius:12px;border:0;cursor:pointer;
  background:var(--primary-color,#3d6fb4) !important;color:#fff !important;font:600 .95rem 'Noto Sans Georgian',sans-serif !important}
.gate-go:hover{filter:brightness(1.07)}
.gate-quiz{display:block;margin-top:.9rem;font-size:.9rem;font-weight:600;color:var(--primary-color,#3d6fb4)}
.gate-back{display:block;margin-top:1rem;font-size:.88rem;color:var(--text-secondary,#6b5f55)}
.gate-err{margin-top:.8rem;font-size:.85rem;color:#b3412f}`;

  const style = document.createElement("style");
  style.textContent = css;
  (document.head || root).appendChild(style);

  let card = null;
  let started = false;      // start() has run (deferred scripts, incl. auth.js, are done)
  let signInSoon = false;

  function showCard(err) {
    if (!card) {
      card = document.createElement("div");
      card.className = "gate";
      card.innerHTML = `
<div class="gate-card" role="dialog" aria-labelledby="gate-title">
  <div class="gate-ic" aria-hidden="true">🔒</div>
  <h1 id="gate-title">შედი ანგარიშზე</h1>
  <p>ქვიზები ყველასთვის ღიაა. ამოცანები, თეორია, ვარჯიში და პროგრესი — მხოლოდ შესული მომხმარებლისთვის. შესვლა უფასოა და წამიერია.</p>
  <button type="button" class="gate-go"><i class="fab fa-google"></i>შესვლა Google-ით</button>
  <div class="gate-err" role="alert" hidden></div>
  <a class="gate-quiz" href="classes.html" data-direct>ქვიზებზე გადასვლა</a>
  <a class="gate-back" href="index.html" data-direct>← მთავარ გვერდზე</a>
</div>`;
      card.querySelector(".gate-go").addEventListener("click", () => {
        if (window.QuizAuth) window.QuizAuth.signIn();
        else if (!started) signInSoon = true;   // the card came before auth.js: log in once it has run
        else location.reload();
      });
      document.body.appendChild(card);
    }
    const e = card.querySelector(".gate-err");
    e.hidden = !err;
    e.textContent = err || "";
    card.hidden = false;
    root.classList.add("gate-on");
  }

  function open() {
    if (!root.classList.contains("gate-on")) return;   // already showing (saved login)
    root.classList.remove("gate-on");
    if (card) card.hidden = true;
    // canvases measured while hidden (board, lab) size themselves again
    window.dispatchEvent(new Event("resize"));
  }

  function update(state) {
    root.classList.remove("gate-wait");
    if (state && state.user) open(); else showCard();
  }

  function start() {
    started = true;
    const auth = window.QuizAuth;
    if (!auth) {   // supabase-js didn't load (offline / blocked); a saved login keeps the page
      root.classList.remove("gate-wait");
      if (!loggedIn) showCard("შესვლის სერვისი ვერ ჩაიტვირთა. შეამოწმე ინტერნეტი და განაახლე გვერდი.");
      return;
    }
    if (mode === "card") showCard();
    if (signInSoon) auth.signIn();
    auth.ready.then(update);
    auth.onChange(update);
  }

  // A guest gets the card as soon as the HTML is parsed ("interactive" comes before the deferred
  // scripts run; DOMContentLoaded waits for supabase-js from the CDN).
  if (mode === "card") {
    if (document.readyState === "loading") {
      document.addEventListener("readystatechange", () => { if (!card && document.body) showCard(); }, { once: true });
    } else showCard();
  }

  // deferred scripts (auth.js) have run by DOMContentLoaded
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
