// play — the one Edge Function that checks every try of the daily games (docs/daily-games-plan.md).
//
// The browser calls it with the student's login token (QuizAuth.client.functions.invoke("play", …)).
// It reads the secret answers with the service key, which lives only in this function's settings
// (SUPABASE_SERVICE_ROLE_KEY is set by Supabase itself) and never reaches the browser.
//
// Requests (POST, JSON):
//   { action: "start",    puzzle_id }          open a play (records started_at); for the sprint also makes the
//                                              student's 10 questions and returns them without answers
//                                              (+ elapsed_ms, and the review once finished);
//                                              for an answered estimate also its clues and stats
//   { action: "try",      puzzle_id, answer }  check one try
//   { action: "solution", puzzle_id }          answer + explanation, only after the puzzle has closed
//                                              (estimate: + stats)
// stats (estimate only): { players, avg, top } = how many finished, their average points, how many got all 20
// Answers to a try:
//   { result: "correct", points }              solved
//   { result: "scored", points, detail? }      a one-try game with partial points (estimate, sprint)
//   { result: "good", reply }                  chess: a right move, the game goes on (reply = the other side's move)
//   { result: "not_yet", tries_left }          wrong, may try again (nothing more is said)
//   { result: "out_of_tries", points: 0 }      wrong and no tries left
//   { error: "not_open" | "closed" | "finished" | "not_ready" | "bad_answer" (+ reason) | … }
// Open/close times (00:00–24:00 Asia/Tbilisi, 13-daily-games-midnight.sql) and try limits are checked in the database
// (supabase/09-daily-games.sql), so two tries sent at once can't both count.
//
// Deploy: supabase functions deploy play --no-verify-jwt   (the login is checked below instead)

import { createClient } from "npm:@supabase/supabase-js@2";
import { RULES, estimateClues } from "./games.ts";
import * as sprint from "./sprint.mjs";

const CORS = {
  "Access-Control-Allow-Origin": "*",   // no cookies are used; the login token travels in the header
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function reply(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });
}

// database error codes raised by 09-daily-games.sql
const DB_ERRORS = new Set(["missing", "not_open", "closed", "finished", "conflict"]);
function dbError(e: { message?: string } | null): Response {
  const code = e?.message ?? "";
  if (DB_ERRORS.has(code)) return reply({ error: code }, code === "missing" ? 404 : 409);
  console.error(e);
  return reply({ error: "server" }, 500);
}

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false, autoRefreshToken: false },
});

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return reply({ error: "method" }, 405);

  // who is asking (a real, logged-in student)
  const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  const { data: auth } = token ? await db.auth.getUser(token) : { data: { user: null } };
  const user = auth?.user;
  if (!user) return reply({ error: "not_logged_in" }, 401);

  let body: { action?: string; puzzle_id?: unknown; answer?: unknown };
  try { body = await req.json(); } catch { return reply({ error: "bad_request" }, 400); }
  const puzzleId = Number(body.puzzle_id);
  if (!Number.isSafeInteger(puzzleId) || puzzleId <= 0) return reply({ error: "bad_request" }, 400);

  const { data: puzzle, error: pErr } = await db.rpc("daily_games_puzzle", { p_puzzle: puzzleId }).maybeSingle();
  if (pErr) return dbError(pErr);
  if (!puzzle || puzzle.state === "not_scheduled") return reply({ error: "missing" }, 404);

  const rule = RULES[puzzle.game_id];

  switch (body.action) {
    case "start": {
      const { data, error } = await db.rpc("daily_games_start", { p_user: user.id, p_puzzle: puzzleId });
      if (error) return dbError(error);
      if (puzzle.game_id === "estimate" && data?.finished_at) {
        // already answered: the clues again (as with the score), so a reload or another device shows them
        const { data: key } = await db.from("puzzle_answers").select("answer").eq("puzzle_id", puzzleId).maybeSingle();
        return reply({ play: publicPlay(data), clues: estimateClues(key?.answer), stats: await stats(puzzleId) });
      }
      if (puzzle.game_id !== "sprint") return reply({ play: publicPlay(data) });

      // sprint: the student's own 10 questions, made once; the clock starts now and runs on the server.
      // The day's secret salt (puzzle_answers) keeps future questions unpredictable; without one, a random one.
      const { data: key } = await db.from("puzzle_answers").select("answer").eq("puzzle_id", puzzleId).maybeSingle();
      const salt = typeof key?.answer?.salt === "string" ? key.answer.salt : crypto.randomUUID();
      const { error: insErr } = await db.from("sprint_sessions").upsert(
        { user_id: user.id, day: puzzle.day, questions: sprint.questions(user.id, puzzle.day, salt) },
        { onConflict: "user_id,day", ignoreDuplicates: true },
      );
      if (insErr) return dbError(insErr);
      const { data: s, error: sErr } = await db.from("sprint_sessions")
        .select("questions, answers, started_at, finished_at").eq("user_id", user.id).eq("day", puzzle.day).single();
      if (sErr) return dbError(sErr);
      const qs = s.questions as { q: string; a: number }[];
      const review = s.finished_at
        ? { given: s.answers, answers: qs.map(q => q.a), right: sprint.score(qs, (s.answers ?? []) as unknown[], 0).right }
        : null;
      return reply({
        play: publicPlay(data),
        questions: qs.map(q => q.q),
        elapsed_ms: Date.now() - Date.parse(s.started_at),
        review,
      });
    }

    case "try": {
      if (!rule) return reply({ error: "not_ready" }, 501);
      if (puzzle.state !== "open") return reply({ error: puzzle.state === "closed" ? "closed" : "not_open" }, 409);
      if (body.answer === undefined || JSON.stringify(body.answer).length > 2000) return reply({ error: "bad_answer" }, 400);

      const { data: play } = await db.from("plays").select("tries, finished_at")
        .eq("user_id", user.id).eq("puzzle_id", puzzleId).maybeSingle();
      const tries = play?.tries ?? 0;
      if (play?.finished_at || tries >= rule.maxTries) return reply({ error: "finished" }, 409);

      let secret = null;
      let sprintDay: string | null = null;
      if (puzzle.game_id === "sprint") {
        const { data: s, error } = await db.from("sprint_sessions")
          .select("questions, started_at, finished_at").eq("user_id", user.id).eq("day", puzzle.day).maybeSingle();
        if (error) return dbError(error);
        if (!s) return reply({ error: "not_started" }, 409);
        if (s.finished_at) return reply({ error: "finished" }, 409);
        secret = { questions: s.questions, ms: Date.now() - Date.parse(s.started_at) };
        sprintDay = puzzle.day;
      } else if (rule.needsAnswer) {
        const { data: row, error } = await db.from("puzzle_answers").select("answer").eq("puzzle_id", puzzleId).maybeSingle();
        if (error) return dbError(error);
        if (!row) { console.error("no answer for puzzle", puzzleId); return reply({ error: "server" }, 500); }
        secret = row.answer;
      }

      const tryNo = tries + 1;
      const r = rule.check({ payload: puzzle.payload, secret, answer: body.answer as never, tryNo });
      if (r.kind === "not_ready") return reply({ error: "not_ready" }, 501);   // no try used
      if (r.kind === "invalid") return reply({ error: "bad_answer", reason: r.reason ?? null }, 400);   // no try used
      if (r.kind === "progress") return reply({ result: "good", reply: r.reply });                     // no try used

      const finished = r.correct || !!r.finish || tryNo >= rule.maxTries;
      const { data: saved, error } = await db.rpc("daily_games_save_try", {
        p_user: user.id, p_puzzle: puzzleId, p_expected_tries: tries, p_max_tries: rule.maxTries,
        p_answer: body.answer, p_correct: r.correct, p_points: r.points, p_finished: finished,
      });
      if (error) return dbError(error);

      if (sprintDay) {
        const { error: upErr } = await db.from("sprint_sessions")
          .update({ answers: (body.answer as { answers: unknown }).answers, finished_at: new Date().toISOString() })
          .eq("user_id", user.id).eq("day", sprintDay);
        if (upErr) console.error(upErr);
      }

      const detail = puzzle.game_id === "estimate" && r.detail && typeof r.detail === "object"
        ? { ...(r.detail as Record<string, unknown>), stats: await stats(puzzleId) }
        : r.detail ?? null;
      if (r.correct) return reply({ result: "correct", points: saved.points, detail });
      if (finished && r.finish) return reply({ result: "scored", points: saved.points, detail });
      if (finished) return reply({ result: "out_of_tries", points: 0 });
      return reply({ result: "not_yet", tries_left: rule.maxTries - saved.tries });
    }

    case "solution": {
      if (puzzle.state !== "closed") return reply({ error: "not_closed" }, 409);
      const { data: row, error } = await db.from("puzzle_answers").select("answer, explanation")
        .eq("puzzle_id", puzzleId).maybeSingle();
      if (error) return dbError(error);
      const extra = puzzle.game_id === "estimate" ? { stats: await stats(puzzleId) } : {};
      return reply({ answer: row?.answer ?? null, explanation: row?.explanation ?? null, ...extra });
    }

    default:
      return reply({ error: "bad_request" }, 400);
  }
});

// everyone's finished plays of one puzzle, without names: { players, avg, top }
async function stats(puzzleId: number) {
  const { data, error } = await db.from("plays").select("points")
    .eq("puzzle_id", puzzleId).not("finished_at", "is", null).limit(20000);
  if (error || !data) { if (error) console.error(error); return null; }
  const pts = data.map(r => Number(r.points) || 0);
  const sum = pts.reduce((a, b) => a + b, 0);
  return { players: pts.length, avg: pts.length ? Math.round(sum / pts.length * 10) / 10 : 0, top: pts.filter(p => p >= 20).length };
}

// what the browser may see of a play (it can read its own plays anyway)
function publicPlay(p: Record<string, unknown> | null) {
  if (!p) return null;
  const { puzzle_id, started_at, finished_at, tries, is_correct, points } = p;
  return { puzzle_id, started_at, finished_at, tries, is_correct, points };
}
