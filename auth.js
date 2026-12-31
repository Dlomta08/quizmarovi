// auth.js — optional student accounts (Google login through Supabase).
//
// What this file does:
//  1. Creates the Supabase client (the library itself is loaded from a CDN by a
//     <script> tag before this file, and the URL/key come from supabase-config.js).
//  2. Puts a "შესვლა" (log in) button — or, when logged in, the avatar + username +
//     streak with a small menu — into the page header, next to the dark-mode button.
//  3. On the first login, shows the onboarding window (username, grade, avatar)
//     and saves it to the `profiles` table.
//  4. Exposes window.QuizAuth so other scripts (quiz.js, the progress page...) can
//     ask "who is logged in?" and react to login/logout.
//
// Login is OPTIONAL: if anything here fails (offline, CDN blocked...), the site
// simply works as before for guests.
(function () {
  'use strict';

  // ---------------------------------------------------------------- setup
  const cfg = window.SUPABASE_CONFIG;
  if (!cfg || !window.supabase || !window.supabase.createClient) {
    console.warn('auth.js: Supabase library or config missing; accounts disabled.');
    return;
  }

  // Saving an answer must finish even if the student leaves the page right after answering
  // (e.g. answers, then clicks "back"). `keepalive` lets the browser complete that request.
  const fetchWithKeepalive = (url, opts) =>
    fetch(url, String(url).includes('/rpc/record_attempt') ? { ...opts, keepalive: true } : opts);

  const client = window.supabase.createClient(cfg.url, cfg.anonKey, {
    auth: {
      persistSession: true,       // stay logged in after closing the tab (stored in localStorage)
      autoRefreshToken: true,
      detectSessionInUrl: true,   // finish the login when Google sends the user back here
      flowType: 'pkce'            // returns ?code=... instead of tokens in the URL #hash
    },
    global: { fetch: fetchWithKeepalive }
  });

  // Preset avatars (key saved in the DB -> emoji shown). Keep keys short and stable:
  // changing a key would break existing profiles that use it.
  const AVATARS = {
    fox: '🦊', panda: '🐼', owl: '🦉', turtle: '🐢', cat: '🐱', dog: '🐶',
    lion: '🦁', frog: '🐸', penguin: '🐧', koala: '🐨', octopus: '🐙', unicorn: '🦄'
  };
  const GRADES = [7, 8, 9, 10, 11, 12];
  // Same rule as the username_format CHECK in supabase/schema.sql.
  const USERNAME_RE = /^[A-Za-z0-9_ა-ჰ-]{3,20}$/;

  // Current state, shared with the rest of the site through window.QuizAuth.
  const state = { user: null, profile: null };
  let profileFailed = false;     // the last profile request failed: "unknown", not "no profile yet"
  const listeners = [];

  // Today's date in Tbilisi as 'YYYY-MM-DD' (the same "day" the database uses for streaks).
  // Built from parts: what a locale's own short date looks like differs between browser versions.
  const dateFormat = new Intl.DateTimeFormat('en', { timeZone: 'Asia/Tbilisi', year: 'numeric', month: '2-digit', day: '2-digit' });
  function tbilisiDate(offsetDays) {
    const parts = dateFormat.formatToParts(Date.now() + (offsetDays || 0) * 86400000);
    const p = Object.fromEntries(parts.map(x => [x.type, x.value]));
    return `${p.year}-${p.month}-${p.day}`;
  }

  // The DB only updates the streak when you solve something, so an old streak may
  // still be stored after a missed day. Show it only if it is still "alive".
  function liveStreak(p) {
    if (!p || !p.last_active_date) return 0;
    const alive = p.last_active_date === tbilisiDate(0) || p.last_active_date === tbilisiDate(-1);
    return alive ? p.current_streak : 0;
  }

  // ---------------------------------------------------------------- data
  async function loadProfile(userId) {
    const { data, error } = await client
      .from('profiles')
      .select('id, username, grade, avatar, xp, current_streak, longest_streak, last_active_date, show_on_leaderboard')
      .eq('id', userId)
      .maybeSingle();            // null (not an error) when the row doesn't exist yet
    if (error) { console.warn('auth.js: profile load failed', error); return undefined; }
    return data;
  }

  async function refreshProfile() {
    const uid = state.user?.id;
    const profile = uid ? await loadProfile(uid) : null;
    if (uid !== state.user?.id) return state.profile;
    profileFailed = profile === undefined;
    if (!profileFailed) state.profile = profile;   // a failed refresh keeps the profile we had
    render();
    return state.profile;
  }

  function notify() {
    listeners.forEach(fn => { try { fn(state); } catch (e) { console.error(e); } });
  }

  // ---------------------------------------------------------------- actions
  // Old way (fallback): full-page redirect through Supabase. Google's screen then says
  // "to continue to ...supabase.co", which is why the login window below is preferred.
  function signInRedirect() {
    // Google sends the user back to this exact page after login.
    return client.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: location.href.split('#')[0] }
    });
  }

  // "შესვლა" opens our login window with Google's own button (Google Identity Services).
  // The login happens on our site, so Google says "to continue to komaroviqvizebi.ge".
  // Without a Google client id in supabase-config.js, the old redirect is used instead.
  function signIn() {
    if (!cfg.googleClientId) return signInRedirect();
    openLogin();
  }

  // ---------------------------------------------------------------- Google button (GIS)
  // Google's script is loaded only when the login window is opened for the first time.
  let gisPromise = null;
  function loadGis() {
    if (!gisPromise) {
      gisPromise = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://accounts.google.com/gsi/client';
        s.async = true;
        s.onload = () => (window.google && google.accounts && google.accounts.id ? resolve() : reject(new Error('GIS missing')));
        s.onerror = () => reject(new Error('GIS failed to load'));
        document.head.appendChild(s);
      });
      gisPromise.catch(() => { gisPromise = null; });   // allow a retry next time
    }
    return gisPromise;
  }

  // A "nonce" is a random one-time value: Google puts its SHA-256 hash inside the login
  // token, and Supabase checks it against the original. This stops a stolen token from
  // being reused. One per page is enough.
  let nonce = null;
  async function getNonce() {
    if (nonce) return nonce;
    const raw = Array.from(crypto.getRandomValues(new Uint8Array(32)), b => b.toString(16).padStart(2, '0')).join('');
    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw));
    const hashed = Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, '0')).join('');
    nonce = { raw, hashed };
    return nonce;
  }

  let gisReady = false;
  async function initGis(onCredential) {
    await loadGis();
    const n = await getNonce();
    if (!gisReady) {
      google.accounts.id.initialize({
        client_id: cfg.googleClientId,
        nonce: n.hashed,
        auto_select: false,
        callback: (resp) => onCredential(resp.credential, n.raw)
      });
      gisReady = true;
    }
  }

  // ---------------------------------------------------------------- login window
  let loginModal = null;
  let loginHandler = null;     // what to do with Google's answer (set by the open window)

  function closeLogin() {
    if (loginModal) { loginModal.remove(); loginModal = null; }
    document.removeEventListener('keydown', escLogin);
  }
  function escLogin(e) { if (e.key === 'Escape') closeLogin(); }

  function openLogin() {
    if (loginModal) return;
    loginModal = document.createElement('div');
    loginModal.className = 'auth-backdrop';
    loginModal.innerHTML = `
<div class="auth-modal auth-login-modal" role="dialog" aria-modal="true" aria-labelledby="auth-login-title">
  <button type="button" class="auth-x" aria-label="დახურვა">✕</button>
  <div class="auth-login-ic" aria-hidden="true">🎓</div>
  <h2 id="auth-login-title">შესვლა</h2>
  <p class="sub">შედი, რომ შეინახო პროგრესი, შეცდომების რვეული, XP და სერია. შესვლა არ არის სავალდებულო.</p>
  <div class="auth-gsi"><span class="auth-gsi-wait">იტვირთება...</span></div>
  <div class="auth-err" role="alert"></div>
  <p class="auth-privacy">ვინახავთ მხოლოდ მეტსახელს, კლასს, ავატარს და პასუხებს.
    <a href="privacy.html" target="_blank" rel="noopener" style="color:var(--primary-color)">კონფიდენციალურობა</a></p>
  <p class="auth-privacy auth-alt" hidden>ღილაკი არ ჩანს? <button type="button" class="auth-redirect">სხვა გზით შესვლა</button></p>
</div>`;
    const box = loginModal.querySelector('.auth-gsi');
    const err = loginModal.querySelector('.auth-err');
    const alt = loginModal.querySelector('.auth-alt');
    loginModal.querySelector('.auth-x').addEventListener('click', closeLogin);
    loginModal.addEventListener('click', e => { if (e.target === loginModal) closeLogin(); });
    loginModal.querySelector('.auth-redirect').addEventListener('click', signInRedirect);
    document.addEventListener('keydown', escLogin);
    document.body.appendChild(loginModal);

    // Google's answer: a signed token (JWT) for the chosen account -> give it to Supabase.
    loginHandler = async (credential, rawNonce) => {
      err.textContent = '';
      const { error } = await client.auth.signInWithIdToken({ provider: 'google', token: credential, nonce: rawNonce });
      if (error) {
        console.warn('auth.js: signInWithIdToken failed', error);
        err.textContent = 'შესვლა ვერ მოხერხდა. სცადე თავიდან.';
        alt.hidden = false;
        return;
      }
      closeLogin();   // onAuthStateChange (below) updates the header / shows onboarding
    };

    initGis((cred, raw) => loginHandler && loginHandler(cred, raw)).then(() => {
      if (!loginModal) return;
      box.textContent = '';
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      google.accounts.id.renderButton(box, {
        type: 'standard', theme: dark ? 'filled_black' : 'outline', size: 'large', shape: 'pill',
        text: 'signin_with', logo_alignment: 'center', locale: 'ka',
        width: Math.min(320, box.clientWidth || 320)
      });
      // If Google refuses this address (e.g. not in "Authorized JavaScript origins"),
      // the button stays empty: offer the old way after a moment.
      setTimeout(() => { if (loginModal && !box.querySelector('iframe')) alt.hidden = false; }, 4000);
    }).catch(e => {
      console.warn('auth.js: Google button unavailable', e);
      if (!loginModal) return;
      box.textContent = '';
      alt.hidden = false;
    });
  }

  async function signOut() {
    await client.auth.signOut();
  }

  // Creates the profile on first login. Returns an error message (Georgian) or null.
  async function createProfile({ username, grade, avatar }) {
    if (!state.user) return 'ჯერ შედი ანგარიშზე.';
    const { error } = await client
      .from('profiles')
      .insert({ id: state.user.id, username, grade, avatar });
    if (error) {
      if (error.code === '23505') return 'ეს სახელი უკვე დაკავებულია — სცადე სხვა.';
      if (error.code === '23514') return 'სახელი: 3–20 სიმბოლო (ასოები, ციფრები, _ ან -).';
      console.warn('auth.js: profile insert failed', error);
      return 'ვერ შევინახეთ. სცადე თავიდან.';
    }
    await refreshProfile();
    notify();
    return null;
  }

  // ---------------------------------------------------------------- styles
  function injectStyles() {
    if (document.getElementById('auth-styles')) return;
    const css = `
.nav-actions{display:flex;align-items:center;gap:.6rem}
#auth-slot{display:flex;align-items:center;position:relative}
.auth-login{display:inline-flex;align-items:center;gap:.45rem;font:600 .95rem 'Noto Sans Georgian',sans-serif;
  color:var(--primary-color);background:transparent;border:1.5px solid rgba(var(--primary-rgb),.55);
  border-radius:999px;padding:.38rem .95rem;cursor:pointer;white-space:nowrap}
.auth-login:hover{background:rgba(var(--primary-rgb),.08)}
.auth-login i{font-size:.9rem}
.auth-user{display:inline-flex;align-items:center;gap:.5rem;background:var(--card-bg);border:1px solid var(--border-color);
  border-radius:999px;padding:.22rem .75rem .22rem .25rem;cursor:pointer;font:600 .95rem 'Noto Sans Georgian',sans-serif;
  color:var(--text-primary)}
.auth-avatar{width:32px;height:32px;border-radius:50%;display:inline-grid;place-items:center;font-size:1.15rem;
  background:rgba(var(--primary-rgb),.12);flex:none}
.auth-name{max-width:140px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.auth-streak,.auth-xp{color:var(--primary-color);font-size:.85rem;font-weight:600;white-space:nowrap}
.auth-xp:empty,.auth-streak:empty{display:none}
.auth-caret{color:var(--text-secondary);font-size:.7rem}
/* the chip: avatar + streak only (name and XP are at the top of the menu), so the donate button fits */
.nav-content .auth-name,.nav-content .auth-xp{display:none}
.auth-menu-head{display:flex;gap:.6rem;align-items:center;padding:.45rem .7rem .6rem;margin-bottom:.3rem;
  border-bottom:1px solid var(--border-color);font-family:'Noto Sans Georgian',sans-serif}
.auth-menu-head b{display:block;max-width:180px;overflow:hidden;text-overflow:ellipsis;color:var(--text-primary)}
.auth-menu-head small{color:var(--text-secondary);font-size:.82rem}
.auth-menu .auth-feedback{display:none}
@media (max-width:1100px){
  .auth-menu .auth-feedback{display:flex}
  .nav-content:has(.auth-user) #fb-nav-button{display:none !important}
}
.auth-menu{position:absolute;right:0;top:calc(100% + 8px);min-width:250px;white-space:nowrap;background:var(--card-bg);
  border:1px solid var(--border-color);border-radius:12px;box-shadow:0 12px 30px rgba(0,0,0,.14);padding:.4rem;z-index:1500}
.auth-menu[hidden]{display:none}
.auth-menu a,.auth-menu button{display:flex;width:100%;gap:.6rem;align-items:center;padding:.55rem .7rem;border-radius:8px;
  color:var(--text-primary);text-decoration:none;font:500 .95rem 'Noto Sans Georgian',sans-serif;background:none;border:0;cursor:pointer;text-align:left}
.auth-menu i{color:var(--primary-color);width:1.1rem;text-align:center}
.auth-menu a:hover,.auth-menu button:hover{background:var(--card-bg-secondary)}
.auth-menu hr{border:0;border-top:1px solid var(--border-color);margin:.3rem 0}
.auth-menu .auth-out{color:var(--text-secondary)}
@media (max-width:600px){
  .nav-content .auth-name,.nav-content .auth-caret{display:none}
  .auth-user{padding-right:.55rem}
}
/* narrow phones: login becomes a round icon so the logo stays on one line */
@media (max-width:480px){
  .auth-login span{display:none}
  .auth-login{width:38px;height:38px;padding:0;justify-content:center}
  .nav-actions{gap:.2rem}
  .auth-xp-unit{display:none}
  .auth-user{gap:.3rem;padding:.15rem .5rem .15rem .15rem}
  .auth-avatar{width:26px;height:26px;font-size:.95rem}
  .auth-streak,.auth-xp{font-size:.78rem}
  .nav-content .logo span{white-space:nowrap}
}
@media (max-width:400px){
  .nav-content{padding-left:1rem;padding-right:1rem}
  .nav-content .logo{gap:.4rem}
  .nav-content .logo span{font-size:1.05rem}
  .nav-content .logo i{font-size:1.3rem !important}
}
/* onboarding window */
.auth-backdrop{position:fixed;inset:0;background:rgba(46,38,32,.35);display:grid;place-items:center;z-index:2000;padding:16px;overflow:auto}
.auth-modal{width:min(440px,100%);background:var(--card-bg);border:1px solid var(--border-color);border-radius:16px;
  padding:1.6rem 1.5rem 1.4rem;box-shadow:0 20px 50px rgba(0,0,0,.22);font-family:'Noto Sans Georgian',sans-serif;
  color:var(--text-primary);box-sizing:border-box}
.auth-modal h2{margin:0 0 .25rem;font-size:1.4rem;font-family:var(--heading-font)}
.auth-modal .sub{margin:0 0 .6rem;color:var(--text-secondary);font-size:.92rem}
.auth-modal label{display:block;font-weight:600;font-size:.92rem;margin:1rem 0 .4rem}
.auth-modal input{width:100%;box-sizing:border-box;padding:.6rem .8rem;border-radius:10px;border:1px solid var(--border-color);
  background:var(--background-light);color:var(--text-primary);font:inherit}
.auth-modal input:focus{outline:2px solid rgba(var(--primary-rgb),.4);outline-offset:1px}
.auth-hint{font-size:.8rem;color:var(--text-secondary);margin-top:.3rem}
.auth-err{font-size:.85rem;color:var(--bad-fg);background:var(--bad-bg);border:1px solid var(--bad-border);
  border-radius:8px;padding:.45rem .7rem;margin-top:.9rem}
.auth-err:empty{display:none}
.auth-chips{display:flex;gap:.45rem;flex-wrap:wrap}
.auth-chips button{padding:.4rem .9rem;border-radius:8px;border:1px solid var(--border-color);background:var(--card-bg-secondary);
  font:600 1rem 'Noto Sans Georgian',sans-serif;color:var(--text-primary);cursor:pointer}
.auth-avatars{display:grid;grid-template-columns:repeat(6,1fr);gap:.45rem}
.auth-avatars button{aspect-ratio:1;border-radius:12px;display:grid;place-items:center;font-size:1.5rem;cursor:pointer;
  background:var(--card-bg-secondary);border:2px solid transparent;padding:0}
.auth-chips button.on,.auth-avatars button.on{border-color:var(--primary-color);background:rgba(var(--primary-rgb),.14);color:var(--primary-color)}
.auth-go{display:flex;align-items:center;justify-content:center;gap:.5rem;width:100%;margin-top:1.3rem;padding:.7rem 1rem;
  border-radius:10px;border:0;cursor:pointer;background:var(--primary-color);color:var(--on-primary,#fffaf3);
  font:600 1rem 'Noto Sans Georgian',sans-serif}
.auth-go:disabled{opacity:.6;cursor:default}
.auth-privacy{font-size:.78rem;color:var(--text-secondary);text-align:center;margin:.8rem 0 0}
.auth-privacy button{background:none;border:0;color:var(--primary-color);cursor:pointer;font:inherit;text-decoration:underline;padding:0}
/* login window (Google's button inside) */
.auth-login-modal{width:min(380px,100%);text-align:center;position:relative}
.auth-login-ic{font-size:2rem;line-height:1;margin-bottom:.3rem}
.auth-login-modal .sub{margin-bottom:1.1rem;line-height:1.55}
.auth-x{position:absolute;top:.8rem;right:.9rem;background:none;border:0;color:var(--text-secondary);font-size:1.05rem;cursor:pointer;padding:.2rem .4rem;border-radius:6px}
.auth-x:hover{background:var(--card-bg-secondary)}
.auth-gsi{display:flex;justify-content:center;min-height:44px;align-items:center}
.auth-gsi-wait{color:var(--text-secondary);font-size:.9rem}
.auth-alt[hidden]{display:none}
/* my profile window */
.auth-profile-modal{position:relative}
.auth-modal [hidden]{display:none}
.auth-opt{font-weight:400;color:var(--text-secondary)}
.auth-modal input.auth-short{max-width:150px}
.auth-modal label.auth-switch{display:flex;align-items:center;gap:.65rem;margin-top:1.1rem;cursor:pointer;font-weight:500}
.auth-modal label.auth-switch[hidden]{display:none}
.auth-switch input{position:absolute;opacity:0;width:1px;height:1px}
.auth-switch-ui{position:relative;width:42px;height:24px;border-radius:12px;background:var(--border-color);flex:none;transition:background .15s}
.auth-switch-ui::after{content:"";position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#fff;
  box-shadow:0 1px 2px rgba(0,0,0,.2);transition:transform .15s}
.auth-switch input:checked + .auth-switch-ui{background:#3fae8c}
.auth-switch input:checked + .auth-switch-ui::after{transform:translateX(18px)}
.auth-switch input:focus-visible + .auth-switch-ui{outline:2px solid rgba(var(--primary-rgb),.5);outline-offset:2px}
`;
    const style = document.createElement('style');
    style.id = 'auth-styles';
    style.textContent = css;
    document.head.appendChild(style);
  }

  // ---------------------------------------------------------------- header widget
  let slot = null;   // <div id="auth-slot"> inside the header
  let currentMenu = null;

  // Close the user menu when clicking elsewhere or pressing Escape (added once).
  document.addEventListener('click', (e) => {
    if (currentMenu && !currentMenu.contains(e.target)) currentMenu.hidden = true;
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && currentMenu) currentMenu.hidden = true;
  });

  function ensureSlot() {
    if (slot) return slot;
    const nav = document.querySelector('.nav-content');
    if (!nav) return null;
    // Wrap the dark-mode button and our widget together on the right side of the header.
    const actions = document.createElement('div');
    actions.className = 'nav-actions';
    slot = document.createElement('div');
    slot.id = 'auth-slot';
    actions.appendChild(slot);
    const toggle = document.getElementById('toggle-dark');
    if (toggle && toggle.parentNode === nav) {
      nav.insertBefore(actions, toggle);
      actions.appendChild(toggle);    // moving the element keeps its click handler
    } else {
      nav.appendChild(actions);
    }
    return slot;
  }

  function render() {
    if (!ensureSlot()) return;
    slot.textContent = '';
    currentMenu = null;
    if (!state.user) {
      const btn = document.createElement('button');
      btn.className = 'auth-login';
      btn.type = 'button';
      btn.title = 'შესვლა Google-ით';
      btn.setAttribute('aria-label', 'შესვლა Google-ით');
      btn.innerHTML = '<i class="fab fa-google"></i><span>შესვლა</span>';
      btn.addEventListener('click', signIn);
      slot.appendChild(btn);
      closeOnboarding();
      return;
    }

    const p = state.profile;
    const chip = document.createElement('button');
    chip.className = 'auth-user';
    chip.type = 'button';
    chip.setAttribute('aria-haspopup', 'true');
    chip.innerHTML = '<span class="auth-avatar"></span><span class="auth-name"></span>' +
                     '<span class="auth-xp"></span><span class="auth-streak"></span><i class="fas fa-chevron-down auth-caret"></i>';
    chip.querySelector('.auth-avatar').textContent = p ? (AVATARS[p.avatar] || '🙂') : '🙂';
    chip.querySelector('.auth-name').textContent = p ? p.username : '…';   // textContent = safe, no HTML injection
    const streak = liveStreak(p);
    chip.querySelector('.auth-streak').textContent = streak > 0 ? '🔥 ' + streak : '';
    if (p) {   // "⭐ 130 XP" (the word "XP" is hidden on phones, see CSS)
      const xpEl = chip.querySelector('.auth-xp');
      xpEl.textContent = '⭐ ' + (p.xp || 0);
      const unit = document.createElement('span');
      unit.className = 'auth-xp-unit';
      unit.textContent = ' XP';
      xpEl.appendChild(unit);
    }
    chip.title = streak > 0 ? `${streak} დღე ზედიზედ · ${p.xp || 0} XP` : (p ? `${p.xp || 0} XP` : '');

    const menu = document.createElement('div');
    menu.className = 'auth-menu';
    menu.hidden = true;
    // the chip shows only the avatar and streak (room for the donate button), so the name and XP head the menu
    menu.innerHTML =
      '<div class="auth-menu-head"><span class="auth-avatar"></span><span><b></b><small></small></span></div>' +
      '<a href="my-progress.html"><i class="fas fa-chart-line"></i>ჩემი პროგრესი</a>' +
      '<a href="mastery.html"><i class="fas fa-map"></i>თემების რუკა</a>' +
      '<a href="mistakes.html"><i class="fas fa-book"></i>შეცდომების რვეული</a>' +
      '<a href="duel.html"><i class="fas fa-bolt"></i>დუელები</a>' +
      '<button type="button" class="auth-profile"><i class="fas fa-user-pen"></i>ჩემი პროფილი</button>' +
      // phones: the top bar's "write to us" icon (feedback.js) is hidden for logged-in users, it is here instead
      '<button type="button" class="auth-feedback"><i class="fas fa-comment-dots"></i>მოგვწერეთ</button>' +
      '<hr><button type="button" class="auth-out"><i class="fas fa-right-from-bracket"></i>გასვლა</button>';
    menu.querySelector('.auth-menu-head .auth-avatar').textContent = chip.querySelector('.auth-avatar').textContent;
    menu.querySelector('.auth-menu-head b').textContent = p ? p.username : '…';
    menu.querySelector('.auth-menu-head small').textContent =
      p ? '⭐ ' + (p.xp || 0) + ' XP' + (streak > 0 ? ' · 🔥 ' + streak + ' დღე' : '') : '';
    menu.querySelector('.auth-feedback').addEventListener('click', (e) => {
      e.stopPropagation();
      menu.hidden = true;
      const fb = document.getElementById('fb-nav-button');
      if (fb) fb.click();
    });
    menu.querySelector('.auth-profile').addEventListener('click', (e) => {
      e.stopPropagation();
      menu.hidden = true;
      openProfile();
    });
    menu.querySelector('.auth-out').addEventListener('click', signOut);

    chip.addEventListener('click', (e) => {
      e.stopPropagation();
      menu.hidden = !menu.hidden;
      chip.setAttribute('aria-expanded', String(!menu.hidden));
    });
    currentMenu = menu;
    slot.append(chip, menu);

    if (p) closeOnboarding();
    else if (!profileFailed) openOnboarding();   // no registration window just because the network failed
  }

  // ---------------------------------------------------------------- onboarding
  let modal = null;

  function closeOnboarding() {
    if (modal) { modal.remove(); modal = null; }
  }

  function openOnboarding() {
    if (modal) return;
    let grade = null;
    let avatar = 'fox';

    modal = document.createElement('div');
    modal.className = 'auth-backdrop';
    modal.innerHTML = `
<div class="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title">
  <h2 id="auth-title">მოგესალმებით! 👋</h2>
  <p class="sub">სამი პატარა ნაბიჯი და დავიწყოთ.</p>
  <label for="auth-username">მომხმარებლის სახელი</label>
  <input id="auth-username" maxlength="20" autocomplete="off" spellcheck="false" placeholder="მაგ. nika_math">
  <div class="auth-hint">3–20 სიმბოლო: ასოები, ციფრები, _ ან - · ნამდვილი სახელი საჭირო არ არის</div>
  <label>კლასი</label>
  <div class="auth-chips">${GRADES.map(g => `<button type="button" data-grade="${g}">${g}</button>`).join('')}</div>
  <label>ავატარი</label>
  <div class="auth-avatars">${Object.entries(AVATARS).map(([k, e]) =>
    `<button type="button" data-avatar="${k}" aria-label="${k}">${e}</button>`).join('')}</div>
  <div class="auth-err" role="alert"></div>
  <button type="button" class="auth-go">დაწყება <i class="fas fa-arrow-right"></i></button>
  <p class="auth-privacy">ვინახავთ მხოლოდ სახელს, კლასს, ავატარს და შენს პასუხებს.
    <a href="privacy.html" target="_blank" rel="noopener" style="color:var(--primary-color)">დაწვრილებით</a> ·
    <button type="button" class="auth-cancel">გასვლა</button></p>
</div>`;

    const input = modal.querySelector('#auth-username');
    const err = modal.querySelector('.auth-err');
    const go = modal.querySelector('.auth-go');

    function mark(container, attr, value) {
      container.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset[attr] === String(value)));
    }
    const chips = modal.querySelector('.auth-chips');
    const avatars = modal.querySelector('.auth-avatars');
    chips.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      grade = Number(b.dataset.grade); mark(chips, 'grade', grade);
    });
    avatars.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      avatar = b.dataset.avatar; mark(avatars, 'avatar', avatar);
    });
    mark(avatars, 'avatar', avatar);

    go.addEventListener('click', async () => {
      const username = input.value.trim();
      err.textContent = '';
      if (!USERNAME_RE.test(username)) { err.textContent = 'სახელი: 3–20 სიმბოლო (ასოები, ციფრები, _ ან -).'; input.focus(); return; }
      if (!grade) { err.textContent = 'აირჩიე კლასი.'; return; }
      go.disabled = true;
      const msg = await createProfile({ username, grade, avatar });
      go.disabled = false;
      if (msg) { err.textContent = msg; if (modal) input.focus(); }
      // on success refreshProfile() -> render() closes the window
    });
    input.addEventListener('keydown', e => { if (e.key === 'Enter') go.click(); });
    modal.querySelector('.auth-cancel').addEventListener('click', signOut);

    document.body.appendChild(modal);
    setTimeout(() => input.focus(), 50);
  }

  // ---------------------------------------------------------------- my profile window
  // The daily-games columns (class, hide_from_leaderboard; supabase/09-daily-games.sql) are read
  // apart from loadProfile(), so the site keeps working where that file hasn't been run.
  async function profileExtra() {
    if (!state.user) return null;
    const { data, error } = await client.from('profiles')
      .select('class, hide_from_leaderboard, is_admin').eq('id', state.user.id).maybeSingle();
    if (error) { console.warn('auth.js: profile extra failed', error); return null; }
    return data;
  }

  // Changes one's own profile. Returns an error message (Georgian) or null.
  async function updateProfile(fields) {
    if (!state.user) return 'ჯერ შედი ანგარიშზე.';
    const { error } = await client.from('profiles').update(fields).eq('id', state.user.id);
    if (error) {
      if (error.code === '23505') return 'ეს სახელი უკვე დაკავებულია — სცადე სხვა.';
      if (error.code === '23514') return 'სახელი: 3–20 სიმბოლო (ასოები, ციფრები, _ ან -).';
      console.warn('auth.js: profile update failed', error);
      return 'ვერ შევინახეთ. სცადე თავიდან.';
    }
    await refreshProfile();
    notify();
    return null;
  }

  // Admins only (supabase/15-admin-leaderboard-switch.sql): hide or show oneself on the games leaderboard.
  // Returns an error message (Georgian) or null.
  async function setLeaderboardHidden(hide) {
    if (!state.user) return 'ჯერ შედი ანგარიშზე.';
    const { error } = await client.rpc('set_leaderboard_hidden', { p_hide: !!hide });
    if (error) {
      console.warn('auth.js: leaderboard switch failed', error);
      return 'ვერ შევინახეთ. სცადე თავიდან.';
    }
    notify();
    return null;
  }

  // "ჩემი პროფილი": name, grade, class letter, avatar.
  // opts.demo = a made-up profile (games demo on localhost): nothing is loaded or saved.
  let profileModal = null;
  function closeProfile() {
    if (profileModal) { profileModal.remove(); profileModal = null; }
    document.removeEventListener('keydown', escProfile);
  }
  function escProfile(e) { if (e.key === 'Escape') closeProfile(); }

  async function openProfile(opts) {
    opts = opts || {};
    const demo = opts.demo || null;
    if (profileModal || (!demo && !state.profile)) return;
    const p = demo || state.profile;
    let grade = p.grade;
    let avatar = p.avatar in AVATARS ? p.avatar : 'fox';

    profileModal = document.createElement('div');
    profileModal.className = 'auth-backdrop';
    profileModal.innerHTML = `
<div class="auth-modal auth-profile-modal" role="dialog" aria-modal="true" aria-labelledby="auth-profile-title">
  <button type="button" class="auth-x" aria-label="დახურვა">✕</button>
  <h2 id="auth-profile-title">ჩემი პროფილი <span class="auth-profile-av"></span></h2>
  <p class="sub">შეცვალე როცა გინდა.</p>
  <label for="auth-p-username">მომხმარებლის სახელი</label>
  <input id="auth-p-username" maxlength="20" autocomplete="off" spellcheck="false">
  <div class="auth-hint">ასე გამოჩნდები ლიდერბორდზე და დუელებში · ნამდვილი სახელი საჭირო არ არის</div>
  <label>კლასი</label>
  <div class="auth-chips">${GRADES.map(g => `<button type="button" data-grade="${g}">${g}</button>`).join('')}</div>
  <div class="auth-extra" hidden>
    <label for="auth-p-class">კლასის ასო <span class="auth-opt">(არასავალდებულო)</span></label>
    <input id="auth-p-class" class="auth-short" maxlength="20" autocomplete="off" placeholder="მაგ. 9ბ">
  </div>
  <label>ავატარი</label>
  <div class="auth-avatars">${Object.entries(AVATARS).map(([k, e]) =>
    `<button type="button" data-avatar="${k}" aria-label="${k}">${e}</button>`).join('')}</div>
  <div class="auth-err" role="alert"></div>
  <button type="button" class="auth-go">შენახვა</button>
  <p class="auth-privacy"><button type="button" class="auth-cancel">გაუქმება</button></p>
</div>`;
    const m = profileModal;
    const $ = s => m.querySelector(s);
    const input = $('#auth-p-username');
    const clsInput = $('#auth-p-class');
    const err = $('.auth-err');
    const go = $('.auth-go');
    input.value = p.username || '';

    function mark(container, attr, value) {
      container.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset[attr] === String(value)));
    }
    const chips = $('.auth-chips');
    const avatars = $('.auth-avatars');
    const head = $('.auth-profile-av');
    chips.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      grade = Number(b.dataset.grade); mark(chips, 'grade', grade);
    });
    avatars.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      avatar = b.dataset.avatar; mark(avatars, 'avatar', avatar); head.textContent = AVATARS[avatar];
    });
    mark(chips, 'grade', grade);
    mark(avatars, 'avatar', avatar);
    head.textContent = AVATARS[avatar];

    $('.auth-x').addEventListener('click', closeProfile);
    $('.auth-cancel').addEventListener('click', closeProfile);
    m.addEventListener('click', e => { if (e.target === m) closeProfile(); });
    document.addEventListener('keydown', escProfile);
    document.body.appendChild(m);
    setTimeout(() => input.focus(), 50);

    // the class letter only once we know that column exists
    const extra = demo || await profileExtra();
    if (profileModal !== m) return;
    if (extra) {
      clsInput.value = extra.class || '';
      m.querySelectorAll('.auth-extra').forEach(n => { n.hidden = false; });
    }

    go.addEventListener('click', async () => {
      const username = input.value.trim();
      const cls = clsInput.value.trim();
      err.textContent = '';
      if (!USERNAME_RE.test(username)) { err.textContent = 'სახელი: 3–20 სიმბოლო (ასოები, ციფრები, _ ან -).'; input.focus(); return; }
      if (!grade) { err.textContent = 'აირჩიე კლასი.'; return; }
      if (demo) { closeProfile(); return; }
      const fields = { username, grade, avatar };
      if (extra) fields.class = cls || null;
      go.disabled = true;
      const msg = await updateProfile(fields);
      go.disabled = false;
      if (msg) { err.textContent = msg; return; }
      closeProfile();
    });
    input.addEventListener('keydown', e => { if (e.key === 'Enter') go.click(); });
  }

  // ---------------------------------------------------------------- start
  let readyResolve;
  const ready = new Promise(r => { readyResolve = r; });

  // Fires once at start (INITIAL_SESSION) and on every login/logout/token refresh.
  client.auth.onAuthStateChange((event, session) => {
    const newUser = session ? session.user : null;
    const changed = (newUser && newUser.id) !== (state.user && state.user.id);
    if (changed) { state.profile = null; profileFailed = false; }
    state.user = newUser;
    // Run outside the callback (Supabase recommends not awaiting other calls inside it).
    if (event === 'INITIAL_SESSION') {
      // first check on page load -> resolves QuizAuth.ready (pages wait for this)
      setTimeout(async () => { await refreshProfile(); readyResolve(state); }, 0);
    } else if (changed) {
      // later login/logout on this page -> tell the listeners (QuizAuth.onChange)
      setTimeout(async () => { await refreshProfile(); notify(); }, 0);
    }
  });

  function start() { injectStyles(); render(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();

  // ---------------------------------------------------------------- public API
  window.QuizAuth = {
    client,                                   // the Supabase client (used by cloud.js later)
    ready,                                    // Promise: resolves once we know if someone is logged in
    get user() { return state.user; },
    get profile() { return state.profile; },
    get profileFailed() { return profileFailed; },   // logged in, but the profile could not be loaded
    isLoggedIn() { return !!state.user; },
    signIn, signOut, refreshProfile,
    openProfile, profileExtra, updateProfile,  // "ჩემი პროფილი" window; class + admin flags; save own row
    setLeaderboardHidden,                      // admins only: hide/show oneself on the games leaderboard
    onChange(fn) { listeners.push(fn); },     // fn({user, profile}) after login/logout/profile change
    AVATARS, avatarEmoji: key => AVATARS[key] || '🙂',
    liveStreak: () => liveStreak(state.profile),
    tbilisiDate
  };
})();
