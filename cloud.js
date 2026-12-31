// cloud.js — saves answers to the database and reads them back (for logged-in students).
//
// What this file does:
//  - recordAttempt(): called by quiz.js after every graded answer.
//      * logged in  -> saved right away through the record_attempt() database function
//                      (which also updates XP and the daily streak).
//      * guest      -> kept for a while in this tab (sessionStorage). If the guest then logs
//                      in (e.g. from the "save to your mistakes notebook" note), those answers
//                      are saved to their new account automatically.
//  - fetchAll(): reads a whole view/table page by page (Supabase returns at most 1000 rows
//    per request). Used by the progress and mistakes pages.
//  - deleteAccount(): calls delete_my_account() and logs out.
//
// Needs auth.js (window.QuizAuth). If accounts are unavailable it quietly does nothing.
(function () {
  'use strict';

  const GUEST_KEY = 'guest-attempts';     // sessionStorage: answers given before logging in
  const GUEST_MAX = 200;

  function auth() { return window.QuizAuth || null; }

  // ---------------------------------------------------------------- guest buffer
  function readGuest() {
    try {
      const list = JSON.parse(sessionStorage.getItem(GUEST_KEY));
      return Array.isArray(list) ? list.filter(a => a && typeof a.problemId === 'string') : [];
    } catch { return []; }
  }
  function writeGuest(list) {
    try {
      if (list.length) sessionStorage.setItem(GUEST_KEY, JSON.stringify(list.slice(-GUEST_MAX)));
      else sessionStorage.removeItem(GUEST_KEY);
      return true;
    } catch { return false; }
  }

  // ---------------------------------------------------------------- saving
  // The database checks the answer itself (record_attempt, see supabase/02-daily-problem.sql)
  // and returns { is_correct, xp, daily }. Resolves to that object, to { rejected: true } when the
  // database refuses the answer for good, or to null when it could not be sent (worth trying again).
  async function send(a) {
    const args = {
      p_problem_id: a.problemId,
      p_answer: a.answer == null ? null : String(a.answer),
      p_is_correct: !!a.isCorrect,
      p_time: a.seconds == null ? null : Math.round(a.seconds),
      // physics ids start with "physics-" (progress.js); the database keeps their answer key apart
      p_subject: /^physics-/.test(a.problemId) ? 'physics' : 'math'
    };
    // topic practice (mastery.html): the answer counts only for this topic (supabase/04-topic-practice.sql)
    if (a.topic) args.p_topic = a.topic;
    try {
      const { data, error } = await auth().client.rpc('record_attempt', args);
      if (error) throw error;
      return data || {};
    } catch (error) {
      console.warn('cloud.js: attempt not saved', error);
      // P0001 = refused by record_attempt itself, e.g. 'unknown problem' (a new quiz whose answer key isn't in
      // the database yet). It would fail again every time and hold up the answers queued behind it.
      return error?.code === 'P0001' && error.message !== 'not logged in' ? { rejected: true } : null;
    }
  }

  // After a correct answer the streak/XP changed: refresh the header (once, not per answer).
  let refreshTimer = null;
  function refreshSoon() {
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(async () => {
      if (!auth()) return;
      await auth().refreshProfile();
      // new badge? (badges.js, loaded on the quiz pages) -> "ახალი ბეჯი!" popup
      if (window.QuizBadges) window.QuizBadges.lightCheck();
    }, 1500);
  }

  /**
   * Save one graded answer.
   * @param {string} problemId  e.g. "10-2025-26-1-7" (same id as progress.js)
   * @param {number} answer     chosen option index (0 = ა)
   * @param {boolean} isCorrect
   * @param {number|null} seconds  time spent, or null if unknown (simulation mode)
   * @param {string|null} topic    topic id when practising one topic on the topic map, else null
   */
  async function recordAttempt(problemId, answer, isCorrect, seconds, topic) {
    if (!problemId) return false;
    const a = { problemId, answer, isCorrect, seconds, topic: topic || null };
    const A = auth();
    if (!A) return false;
    await A.ready;                       // wait until we know whether someone is logged in
    if (!A.isLoggedIn() || (!A.profile && !A.profileFailed)) {
      // A first login creates the auth user before onboarding creates the profile.
      // record_attempt would consume the first try without awarding XP in between.
      // (profileFailed = the profile exists but didn't load: the database can still save the answer.)
      if (A.user) a.uid = A.user.id;
      const list = readGuest(); list.push(a); writeGuest(list);
      return false;
    }
    const res = await send(a);
    if (res && res.is_correct) refreshSoon();
    return res;
  }

  // Save answers given as a guest in this tab, once the user has logged in.
  const flushing = new Set();
  async function flushGuest() {
    const A = auth();
    const uid = A?.user?.id;
    if (!uid || flushing.has(uid)) return;
    const list = readGuest();
    if (!list.length) return;
    // Bind guest answers to this login, even if onboarding isn't finished yet.
    // A later account in the same tab must never inherit a failed upload.
    if (list.some(a => !a.uid)) {
      for (const a of list) if (!a.uid) a.uid = uid;
      writeGuest(list);
    }
    if (A.profile?.id !== uid) return;
    flushing.add(uid);
    let anyCorrect = false;
    try {
      // Remove only the request being sent. Navigating away leaves the rest queued.
      while (A.user?.id === uid && A.profile?.id === uid) {
        const pending = readGuest();
        const i = pending.findIndex(a => a.uid === uid);
        if (i === -1) break;
        const [a] = pending.splice(i, 1);
        if (!writeGuest(pending)) break;
        const res = await send(a);
        if (!res) {
          writeGuest([a, ...readGuest()]);
          break;  // preserve first-answer order on retry
        }
        if (res.is_correct) anyCorrect = true;
      }
    } finally {
      flushing.delete(uid);
      if (anyCorrect && A.user?.id === uid) refreshSoon();
    }
  }

  // ---------------------------------------------------------------- reading
  /** All rows of a table/view (only the user's own, thanks to RLS), 1000 at a time. */
  async function fetchAll(table, columns, orderBy) {
    const A = auth();
    if (!A || !A.isLoggedIn()) return [];
    const rows = [];
    const PAGE = 1000;
    for (let from = 0; ; from += PAGE) {
      let q = A.client.from(table).select(columns || '*').range(from, from + PAGE - 1);
      if (orderBy) q = q.order(orderBy, { ascending: false });
      // Pagination needs a stable tie-breaker, even for equal timestamps or
      // several practice topics on the same problem.
      if (['my_problem_stats', 'my_topic_stats', 'my_mistakes'].includes(table)) {
        if (orderBy !== 'problem_id') q = q.order('problem_id');
        if (table === 'my_topic_stats') q = q.order('practice_topic');
      }
      const { data, error } = await q;
      if (error) throw error;
      rows.push(...data);
      if (data.length < PAGE) return rows;
    }
  }

  /** The most recent attempt (for "continue where you left off"), or null. */
  async function lastAttempt() {
    const A = auth();
    if (!A || !A.isLoggedIn()) return null;
    const { data, error } = await A.client
      .from('attempts').select('problem_id, created_at')
      .order('created_at', { ascending: false }).limit(1).maybeSingle();
    if (error) { console.warn('cloud.js', error); return null; }
    return data;
  }

  // ---------------------------------------------------------------- daily problem
  /** Today's problem id for a grade, e.g. "10-2025-26-2-3" (works for guests too), or null. */
  async function dailyProblem(grade) {
    const A = auth();
    if (!A) return null;
    const { data, error } = await A.client.rpc('daily_problem', { p_grade: Number(grade) });
    if (error) { console.warn('cloud.js: daily problem', error); return null; }
    return data || null;
  }

  /** Tbilisi days ('YYYY-MM-DD') since `fromDay` on which the student solved something (streak days). */
  async function activeDays(fromDay) {
    const A = auth();
    if (!A || !A.isLoggedIn()) return [];
    const { data, error } = await A.client.from('my_active_days').select('day').gte('day', fromDay);
    if (error) { console.warn('cloud.js', error); return []; }
    return data.map(r => r.day);
  }

  /** First answer and actual XP today (Tbilisi day), or null if not answered. */
  async function firstAnswerToday(problemId) {
    const A = auth();
    if (!A || !A.isLoggedIn()) return null;
    const since = A.tbilisiDate(0) + 'T00:00:00+04:00';
    const { data, error } = await A.client.from('attempts')
      .select('is_correct, xp_awarded')
      .eq('problem_id', problemId).gte('created_at', since)
      .order('created_at', { ascending: true }).order('id').limit(1);
    if (error) { console.warn('cloud.js', error); return null; }
    return data?.[0] || null;
  }

  async function deleteAccount() {
    const A = auth();
    if (!A || !A.isLoggedIn()) return 'ჯერ შედი ანგარიშზე.';
    const { error } = await A.client.rpc('delete_my_account');
    if (error) { console.warn('cloud.js: delete failed', error); return 'ვერ წავშალეთ. სცადე თავიდან.'; }
    try { sessionStorage.removeItem(GUEST_KEY); } catch {}
    await A.signOut();
    return null;
  }

  // ---------------------------------------------------------------- start
  function start() {
    const A = auth();
    if (!A) return;
    A.ready.then(flushGuest);
    A.onChange(flushGuest);              // e.g. logged in on this page without a reload
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();

  window.QuizCloud = { recordAttempt, fetchAll, lastAttempt, deleteAccount, flushGuest,
                       dailyProblem, activeDays, firstAnswerToday };
})();
