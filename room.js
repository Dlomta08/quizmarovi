/*
 * room.js — board rooms ("ერთად ვარჯიში") on board.html. Login required; everyone in a room is equal.
 *   board.html?room=K7P2QX   that room: the same problem, drawing, graphs and geometry for everyone in it
 * Saved state lives in Supabase (supabase/05-board-rooms.sql: board_room_* functions, kept 7 days); live traffic
 * (strokes as they are drawn, pointers, slider moves, who is online) goes through the private Realtime channel
 * "board-room:<code>". board.js reports its changes through BoardHooks.sync.emit -> send() here, and gets other
 * people's changes back through BoardHooks.<module>.remote*().
 * Test mode (localhost only): ?roomtest=<name> fakes the login and replaces Supabase with localStorage + a
 * BroadcastChannel, so two tabs of the same browser can play two people (tests/rooms.spec.js).
 */
(function () {
  "use strict";

  const H = window.BoardHooks;
  if (!H) return;
  const $ = id => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const CODE_RE = /^[A-Z0-9]{6}$/;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const testName = local && params.get("roomtest");
  const PALETTE = ["#2563c9", "#c2410c", "#15803d", "#7c3aed", "#be185d", "#0e7490", "#a16207", "#4d7c0f"];
  const colorOf = uid => { let h = 0; for (const ch of String(uid)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return PALETTE[h % PALETTE.length]; };
  const AVATARS = { fox: "🦊", panda: "🐼", owl: "🦉", turtle: "🐢", cat: "🐱", dog: "🐶", lion: "🦁", frog: "🐸", penguin: "🐧", koala: "🐨", octopus: "🐙", unicorn: "🦄" };
  const emoji = key => (window.QuizAuth && QuizAuth.avatarEmoji ? QuizAuth.avatarEmoji(key) : AVATARS[key] || "🙂");

  // ================================================================ backend: Supabase, or the local test fake
  const backend = testName ? testBackend(testName) : supabaseBackend();

  function supabaseBackend() {
    const auth = () => window.QuizAuth;
    const rpc = async (fn, args) => {
      const { data, error } = await auth().client.rpc(fn, args || {});
      if (error) throw error;
      return data;
    };
    return {
      ready: () => (auth() ? auth().ready : Promise.resolve()),
      me() {
        const a = auth();
        if (!a || !a.user) return null;
        const p = a.profile;
        return { id: a.user.id, username: (p && p.username) || "მოსწავლე", avatar: (p && p.avatar) || "fox" };
      },
      signIn: () => auth() && auth().signIn(),
      onAuth: fn => auth() && auth().onChange(fn),
      create: (problem, graph) => rpc("board_room_create", { p_problem: problem, p_graph: graph }),
      join: code => rpc("board_room_join", { p_code: code }),
      leave: code => rpc("board_room_leave", { p_code: code }),
      set: (code, part, value) => rpc("board_room_set", { p_code: code, p_part: part, p_value: value }),
      sheet: (code, sheet) => rpc("board_room_sheet", { p_code: code, p_sheet: sheet }),
      draw: (code, sheet, add, remove) => rpc("board_room_draw", { p_code: code, p_sheet: sheet, p_add: add, p_remove: remove }),
      geo: (code, op) => rpc("board_room_geo", { p_code: code, p_op: op }),
      mine: () => rpc("my_board_rooms"),
      channel(code, me, on) {
        const ch = auth().client.channel("board-room:" + code, {
          config: { private: true, broadcast: { self: false }, presence: { key: me.id } },
        });
        ch.on("broadcast", { event: "m" }, ({ payload }) => on.message(payload));
        ch.on("presence", { event: "sync" }, () => {
          const st = ch.presenceState(), list = [];
          Object.values(st).forEach(metas => { if (metas && metas[0]) list.push(metas[0]); });
          on.presence(list);
        });
        ch.subscribe(status => {
          if (status === "SUBSCRIBED") { ch.track({ id: me.id, username: me.username, avatar: me.avatar }); on.status("ok"); }
          else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") on.status("error");
          else if (status === "CLOSED") on.status("closed");
        });
        return {
          send: payload => ch.send({ type: "broadcast", event: "m", payload }),
          close: () => auth().client.removeChannel(ch),
        };
      },
    };
  }

  /** Two tabs on localhost: "database" in localStorage, live messages over a BroadcastChannel. */
  function testBackend(name) {
    const me = { id: "test-" + name, username: name, avatar: "fox" };
    const KEY = "roomtest:db";
    const db = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
    const put = d => localStorage.setItem(KEY, JSON.stringify(d));
    const state = (code, r) => ({ code, problem: r.problem, graph: r.graph, geo: r.geo, members: r.members, created_by: r.members[0] && r.members[0].id });
    const room = code => { const d = db(), r = d[code]; if (!r || !r.members.some(m => m.id === me.id)) throw new Error("not a member"); return [d, r]; };
    const later = v => new Promise(res => setTimeout(() => res(v), 5));
    return {
      ready: () => Promise.resolve(),
      me: () => me,
      signIn() {}, onAuth() {},
      create(problem, graph) {
        const d = db(), code = "T" + Math.random().toString(36).slice(2, 7).toUpperCase().padEnd(5, "X");
        d[code] = { problem, graph: graph || {}, geo: [], sheets: {}, members: [me], at: Date.now() };
        put(d);
        return later(state(code, d[code]));
      },
      join(code) {
        const d = db(), r = d[code];
        if (!r) return later(null);
        if (!r.members.some(m => m.id === me.id)) r.members.push(me);
        put(d);
        return later(state(code, r));
      },
      leave(code) { const d = db(), r = d[code]; if (r) { r.members = r.members.filter(m => m.id !== me.id); if (!r.members.length) delete d[code]; put(d); } return later(); },
      set(code, part, value) { const [d, r] = room(code); r[part] = value; put(d); return later(); },
      sheet(code, sheet) { const [, r] = room(code); return later(r.sheets[sheet] || []); },
      draw(code, sheet, add, remove) {
        const [d, r] = room(code), ids = new Set(remove.concat(add.map(s => s.id)));
        r.sheets[sheet] = (r.sheets[sheet] || []).filter(s => !ids.has(s.id)).concat(add);
        put(d);
        return later();
      },
      geo(code, op) { const [d, r] = room(code); r.geo = op.k === "clear" ? [] : r.geo.concat([op]); put(d); return later(); },
      mine() {
        const d = db();
        return later(Object.entries(d).filter(([, r]) => r.members.some(m => m.id === me.id))
          .map(([code, r]) => ({ code, problem: r.problem, last_active: new Date(r.at).toISOString(), members: r.members })));
      },
      channel(code, who, on) {
        const bc = new BroadcastChannel("roomtest:" + code), here = new Map([[who.id, who]]);
        const push = () => on.presence([...here.values()]);
        bc.onmessage = ({ data }) => {
          if (data.hello) { here.set(data.hello.id, data.hello); push(); if (!data.reply) bc.postMessage({ hello: who, reply: true }); return; }
          if (data.bye) { here.delete(data.bye); push(); return; }
          on.message(data);
        };
        bc.postMessage({ hello: who });
        addEventListener("pagehide", () => bc.postMessage({ bye: who.id }));
        setTimeout(() => { push(); on.status("ok"); }, 0);
        return { send: payload => bc.postMessage(payload), close: () => { bc.postMessage({ bye: who.id }); bc.close(); } };
      },
    };
  }

  // ================================================================ the room
  let room = null;           // { code, members: [...], online: Map(id -> person), link }
  let me = null;

  const toast = (() => {
    let timer = 0;
    return (text, bad) => {
      const t = $("rmToast");
      t.textContent = text;
      t.classList.toggle("is-bad", !!bad);
      t.hidden = false;
      clearTimeout(timer);
      timer = setTimeout(() => { t.hidden = true; }, 3200);
    };
  })();
  const failed = e => { console.warn("room:", e); toast("ვერ შეინახა. შეამოწმე ინტერნეტი.", true); };

  // ---- saving: what must outlast the visit goes to the database; everything is also sent live
  let graphTimer = 0, cursorTimer = 0, lastCursor = null;
  function send(type, data) {
    if (!room || !room.link) return;
    const msg = { t: type, d: data, from: me.id };
    // Supabase's free plan allows ~100 live messages a second for the whole site, so pointers, live strokes,
    // slider and point drags go out at most 10 times a second each
    if (type === "cursor") {
      lastCursor = msg;
      if (cursorTimer) return;
      cursorTimer = setTimeout(() => { cursorTimer = 0; if (lastCursor && room && room.link) room.link.send(lastCursor); }, 100);
      return;
    }
    room.link.send(msg);
    const code = room.code;
    if (type === "problem") backend.set(code, "problem", data).catch(failed);
    else if (type === "draw") backend.draw(code, data.sheet, data.add, data.remove).catch(failed);
    else if (type === "geo") backend.geo(code, data).catch(failed);
    else if (type === "graph") {
      clearTimeout(graphTimer);
      graphTimer = setTimeout(() => backend.set(code, "graph", data).catch(failed), 600);
    }
  }

  function receive(msg) {
    if (!msg || typeof msg !== "object" || !room || msg.from === me.id) return;
    const d = msg.d;
    switch (msg.t) {
      case "problem": H.problem.show(typeof d === "string" ? d : null, true, true); break;
      case "draw": H.draw.remoteStep(d); break;
      case "ink": H.draw.remoteInk(d); break;
      case "cursor": cursor(msg.from, d); break;
      case "graph": H.graph.remote(d); break;
      case "geo": H.geometry.remote(d); break;
      case "geomove": H.geometry.remoteMove(d); break;
    }
  }

  // ---- other people's pointers on the drawing
  const cursors = new Map();
  function cursor(uid, d) {
    let c = cursors.get(uid);
    const person = room.online.get(uid) || room.members.find(m => m.id === uid);
    if (!c) {
      c = document.createElement("div");
      c.className = "rm-cursor";
      c.style.setProperty("--c", colorOf(uid));
      c.innerHTML = `<svg width="18" height="20" viewBox="0 0 20 22" aria-hidden="true"><path d="M2 2l14 8-6 2-3 7z"/></svg><b></b>`;
      $("rmCursors").appendChild(c);
      cursors.set(uid, c);
    }
    c.querySelector("b").textContent = person ? person.username : "";
    const box = H.draw.canvasBox();
    const show = d && Number.isFinite(d.x) && Number.isFinite(d.y) && d.sheet === H.draw.sheet() && box && !$("panelDraw").hidden;
    c.hidden = !show;
    if (!show) return;
    c.style.transform = `translate(${box.rect.left + d.x * box.W}px, ${box.rect.top + d.y * box.W}px)`;
    clearTimeout(c._t);
    c._t = setTimeout(() => { c.hidden = true; }, 4000);
  }

  // ---- pill, invite card, member list
  function avatar(p, online) {
    return `<span class="rm-av${online ? " is-on" : ""}" style="--c:${colorOf(p.id)}" title="${esc(p.username)}">${emoji(p.avatar)}</span>`;
  }
  function renderPill() {
    const online = room.online, people = room.members.slice().sort((a, b) => online.has(b.id) - online.has(a.id));
    $("rmPillAv").innerHTML = people.slice(0, 4).map(p => avatar(p, online.has(p.id))).join("") +
      (people.length > 4 ? `<span class="rm-av rm-more">+${people.length - 4}</span>` : "");
    $("rmPillCode").textContent = room.code;
    $("rmPopCode").textContent = room.code;
    $("rmPopLink").value = linkOf(room.code);
    $("rmWho").innerHTML = people.map(p =>
      `<li>${avatar(p, online.has(p.id))}<span>${esc(p.username)}${p.id === me.id ? " (შენ)" : ""}</span>` +
      `<small>${online.has(p.id) ? "ონლაინ" : "არ არის აქ"}</small></li>`).join("");
  }
  const linkOf = code => `${location.origin}${location.pathname.replace(/board(\.html)?$/, "board" + (local ? ".html" : ""))}?room=${code}`;

  function setPresence(list) {
    if (!room) return;
    const before = new Set(room.online.keys());
    room.online = new Map(list.filter(p => p && p.id).map(p => [p.id, { id: p.id, username: String(p.username || "მოსწავლე").slice(0, 20), avatar: p.avatar }]));
    room.online.forEach((p, id) => {
      if (!room.members.some(m => m.id === id)) room.members.push(p);
      if (room.ready && !before.has(id) && id !== me.id) toast(`${p.username} შემოვიდა ოთახში`);
    });
    before.forEach(id => {
      if (!room.online.has(id) && id !== me.id) {
        const p = room.members.find(m => m.id === id);
        if (p && room.ready) toast(`${p.username} გავიდა`);
        const c = cursors.get(id);
        if (c) c.hidden = true;
      }
    });
    room.ready = true;
    renderPill();
  }

  // ---- entering and leaving
  async function enter(state) {
    if (!state || !CODE_RE.test(state.code || "") && !(testName && /^T[A-Z0-9]{5}$/.test(state.code))) throw new Error("bad room");
    room = { code: state.code, members: Array.isArray(state.members) ? state.members : [], online: new Map(), ready: false, link: null };
    const q = new URLSearchParams(location.search);
    q.set("room", room.code);
    history.replaceState(null, "", location.pathname + "?" + q);
    document.body.classList.add("in-room");
    const hint = document.querySelector("#panelDraw .bd-hint");
    if (hint) hint.textContent = "ოთახის საერთო ნახატი. „გაუქმება“ შენს ხაზებს აუქმებს.";
    H.sync.room = { send, loadSheet: sheet => backend.sheet(room.code, sheet).catch(e => { failed(e); return []; }) };
    // the room's state replaces this device's board
    H.problem.show(state.problem || null, true, true);
    H.draw.reload();
    H.graph.remote(state.graph && Array.isArray(state.graph.rows) ? state.graph : { rows: [] });
    H.geometry.setRoom(Array.isArray(state.geo) ? state.geo : []);
    renderPill();
    let first = true;
    room.link = backend.channel(room.code, me, {
      message: receive,
      presence: setPresence,
      status(s) {
        if (s === "ok") {
          $("rmPill").classList.remove("is-off");
          if (!first) resync();                     // back after a lost connection: fetch what was missed
          first = false;
        } else if (s === "error") { $("rmPill").classList.add("is-off"); toast("კავშირი დაიკარგა. ვცდილობ თავიდან...", true); }
      },
    });
  }
  async function resync() {
    try {
      const st = await backend.join(room.code);
      if (!st) return;
      room.members = st.members || room.members;
      H.problem.show(st.problem || null, true, true);
      H.draw.reload();
      H.graph.remote(st.graph && Array.isArray(st.graph.rows) ? st.graph : { rows: [] });
      H.geometry.setRoom(st.geo || []);
      renderPill();
    } catch (e) { console.warn(e); }
  }

  async function create() {
    $("rmCreate").disabled = true;
    try {
      // the room starts with my problem and my function list (from this device if the graph tab isn't open)
      let rows = H.graph.shared().rows;
      if (!rows.length) { try { const g = JSON.parse(localStorage.getItem("board:graph")); if (g && g.v === 2 && Array.isArray(g.rows)) rows = g.rows; } catch { /* none */ } }
      const st = await backend.create(H.currentProblem(), { rows, target: null });
      closeDialog();
      await enter(st);
      openPop();
    } catch (e) {
      console.warn(e);
      toast(/too many/.test(e && e.message) ? "ერთდროულად 10-ზე მეტ ოთახს ვერ შექმნი. ძველი დატოვე." : "ოთახი ვერ შეიქმნა.", true);
    } finally { $("rmCreate").disabled = false; }
  }
  async function join(code) {
    code = String(code || "").trim().toUpperCase();
    if (!CODE_RE.test(code) && !(testName && /^T[A-Z0-9]{5}$/.test(code))) { dialogMsg("კოდი 6 ასო-ციფრია, მაგ.: K7P2QX"); return; }
    try {
      const st = await backend.join(code);
      if (!st) { dialogMsg(`ოთახი კოდით ${code} ვერ მოიძებნა (ან 7 დღეზე მეტია არავინ შესულა).`); return; }
      if (room) { location.href = linkOf(code); return; }      // switching rooms: start clean
      closeDialog();
      await enter(st);
    } catch (e) {
      console.warn(e);
      dialogMsg(/full/.test(e && e.message) ? "ოთახი სავსეა (12 კაცი)." : "ოთახში შესვლა ვერ მოხერხდა.");
    }
  }
  function backHome() {                     // my own board again (still a member; the room stays in "my rooms")
    const q = new URLSearchParams(location.search);
    q.delete("room");
    location.href = location.pathname + (q.toString() ? "?" + q : "");
  }
  async function leave() {
    if (!confirm("დატოვო ოთახი? ის აღარ იქნება შენს ოთახებში (ბოლო გამსვლელისთვის ოთახი წაიშლება).")) return;
    try { await backend.leave(room.code); } catch (e) { console.warn(e); }
    backHome();
  }

  // ---- the "ერთად" window
  /** A message in the "ერთად" window (opened for it if it was closed, e.g. a wrong link). */
  async function dialogMsg(text) {
    if (text && $("rmDlg").hidden) await openDialog();
    const m = $("rmMsg");
    m.textContent = text;
    m.hidden = !text;
  }
  async function openDialog() {
    $("rmScrim").hidden = $("rmDlg").hidden = false;
    dialogMsg("");
    await backend.ready();
    me = backend.me();
    $("rmLogin").hidden = !!me;
    $("rmStart").hidden = !me;
    if (!me) { $("rmLoginBtn").focus(); return; }
    $("rmJoinCode").focus();
    $("rmMine").innerHTML = `<p class="rm-muted">იტვირთება...</p>`;
    try {
      const list = (await backend.mine()) || [];
      $("rmMineBox").hidden = !list.length;
      $("rmMine").innerHTML = list.map(r => {
        const ppl = (r.members || []).slice(0, 4).map(p => avatar(p, false)).join("");
        const when = r.last_active ? new Date(r.last_active) : null;
        const ago = when ? Math.max(0, Math.round((Date.now() - when) / 864e5)) : null;
        // problem ids: "10-2025-26-1-7", physics "physics-10-2025-26-1-7"
        const pid = r.problem ? String(r.problem).replace(/^physics-/, "") : "";
        const what = r.problem ? `${r.problem.startsWith("physics-") ? "ფიზიკა · " : ""}ამოცანა №${esc(pid.split("-").pop())} · მე-${esc(pid.split("-")[0])} კლ.` : "თავისუფალი დაფა";
        return `<button type="button" class="rm-item" data-code="${esc(r.code)}"><span class="rm-avs">${ppl}</span>` +
          `<span class="rm-item-t"><b class="rm-code">${esc(r.code)}</b><span>${what} · ${ago === 0 ? "დღეს" : ago === 1 ? "გუშინ" : `${ago} დღის წინ`}</span></span>` +
          `<span class="rm-go">${room && room.code === r.code ? "აქ ხარ" : "შესვლა"}</span></button>`;
      }).join("");
    } catch (e) { console.warn(e); $("rmMineBox").hidden = true; }
  }
  function closeDialog() { $("rmScrim").hidden = $("rmDlg").hidden = true; }

  function openPop() { $("rmPop").hidden = false; $("rmPill").setAttribute("aria-expanded", "true"); }
  function closePop() { $("rmPop").hidden = true; $("rmPill").setAttribute("aria-expanded", "false"); }

  function bind() {
    $("rmOpen").addEventListener("click", openDialog);
    $("rmClose").addEventListener("click", closeDialog);
    $("rmScrim").addEventListener("click", closeDialog);
    $("rmDlg").addEventListener("keydown", e => { if (e.key === "Escape") closeDialog(); });
    $("rmLoginBtn").addEventListener("click", () => backend.signIn());
    $("rmCreate").addEventListener("click", create);
    $("rmJoin").addEventListener("submit", e => { e.preventDefault(); join($("rmJoinCode").value); });
    $("rmJoinCode").addEventListener("input", e => { e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6); });
    $("rmMine").addEventListener("click", e => { const b = e.target.closest("[data-code]"); if (b) join(b.dataset.code); });
    $("rmPill").addEventListener("click", () => ($("rmPop").hidden ? openPop() : closePop()));
    document.addEventListener("pointerdown", e => { if (!$("rmPop").hidden && !e.target.closest("#rmPop, #rmPill")) closePop(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closePop(); });
    $("rmCopy").addEventListener("click", async () => {
      const url = $("rmPopLink").value;
      try { await navigator.clipboard.writeText(url); } catch { $("rmPopLink").select(); document.execCommand("copy"); }
      toast("ბმული დაკოპირდა");
    });
    backend.onAuth(() => { if (!$("rmDlg").hidden) openDialog(); });   // logged in from the window: show the rest
    if (navigator.share) {
      $("rmShare").hidden = false;
      $("rmShare").addEventListener("click", () => navigator.share({ title: "ერთად ვარჯიში", text: "შემოდი ჩემს დაფაზე: ერთად ვიმეცადინოთ!", url: $("rmPopLink").value }).catch(() => {}));
    }
    $("rmHome").addEventListener("click", backHome);
    $("rmLeave").addEventListener("click", leave);
    window.addEventListener("resize", () => cursors.forEach(c => { c.hidden = true; }));
  }

  // ---- start: ?room=CODE opens that room (after login)
  async function start() {
    bind();
    const code = (params.get("room") || "").trim().toUpperCase();
    await backend.ready();
    me = backend.me();
    if (!code) return;
    if (!me) {
      openDialog();
      dialogMsg(`ოთახში (${code.replace(/[^A-Z0-9]/g, "")}) შესასვლელად ჯერ შედი Google-ით.`);
      backend.onAuth(() => { me = backend.me(); if (me) join(code); });
      return;
    }
    await join(code);
  }
  start();
  window.BoardRoom = { get code() { return room && room.code; }, get online() { return room ? [...room.online.keys()] : []; } };
})();
