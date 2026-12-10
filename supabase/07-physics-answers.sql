-- =====================================================================
-- 07-physics-answers.sql — save physics answers too (XP and streak like math)
-- Run once in the Supabase SQL Editor, AFTER 06-duel-leaderboard.sql,
-- then re-run answer-key.sql (it now also fills physics_problem_keys).
-- =====================================================================
-- Physics problem ids start with "physics-" ("physics-10-2025-26-1-7", see progress.js), because
-- the same grade-year-quiz-n numbers are math problems too.
--
--  1. physics_problem_keys: the private physics answer key. A table of its own, so physics
--     problems never become daily problems or duel problems (both pick from problem_keys).
--  2. record_attempt(): accepts p_subject 'physics', checks the answer against that table and
--     stores the subject. Everything else (XP, first-correct, burst limit, daily cap, streak) is
--     the same as in 04-topic-practice.sql.

-- ---------------------------------------------------------------------
-- 1. PHYSICS ANSWER KEY (filled by answer-key.sql)
-- ---------------------------------------------------------------------
create table if not exists public.physics_problem_keys (
  problem_id  text primary key,          -- 'physics-10-2025-26-1-7', same id as attempts
  grade       smallint not null,
  correct     smallint[] not null,       -- accepted option indexes (0 = ა); several when the organizers accepted several
  has_options boolean not null
);
alter table public.physics_problem_keys enable row level security;
revoke all on public.physics_problem_keys from anon, authenticated;


-- ---------------------------------------------------------------------
-- 2. record_attempt() for both subjects
-- ---------------------------------------------------------------------
create or replace function public.record_attempt(
  p_problem_id text,
  p_answer     text,
  p_is_correct boolean default null,   -- ignored: the database checks the answer itself
  p_time       integer default null,
  p_subject    text    default 'math',
  p_topic      text    default null    -- topic practised on the topic map / theory page, or null
) returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid         uuid := auth.uid();
  v_today       date := public.tbilisi_today();
  v_day_start   timestamptz := (public.tbilisi_today()::timestamp at time zone 'Asia/Tbilisi');
  v_keys        smallint[];
  v_has_options boolean;
  v_idx         integer;
  v_correct     boolean;
  v_xp          integer := 0;
  v_daily       boolean := false;
  v_first       boolean;
  v_profile     public.profiles%rowtype;
  v_streak      integer;
  v_today_xp    integer;
begin
  if v_uid is null then raise exception 'not logged in'; end if;
  if p_subject is null or p_subject not in ('math', 'physics') then raise exception 'bad subject'; end if;
  if p_topic is not null and p_topic !~ '^[a-z0-9-]{1,40}$' then raise exception 'bad topic'; end if;

  if p_subject = 'physics' then
    select correct, has_options into v_keys, v_has_options
    from public.physics_problem_keys where problem_id = p_problem_id;
  else
    select correct, has_options into v_keys, v_has_options
    from public.problem_keys where problem_id = p_problem_id;
  end if;
  if not found or not v_has_options then raise exception 'unknown problem'; end if;
  if p_answer is null or p_answer !~ '^[0-9]$' then raise exception 'bad answer'; end if;
  v_idx := p_answer::integer;
  v_correct := v_idx = any (v_keys);

  select * into v_profile from public.profiles where id = v_uid for update;

  -- daily problems are math only (physics ids never appear in daily_problems)
  if v_profile.id is not null and p_subject = 'math' then
    v_daily := exists (select 1 from public.daily_problems
                       where day = v_today and grade = v_profile.grade and problem_id = p_problem_id);
  end if;

  if v_correct and v_profile.id is not null then
    if v_daily then
      -- daily problem: 20 XP, only if this is the first answer to it today
      v_first := not exists (select 1 from public.attempts
                             where user_id = v_uid and problem_id = p_problem_id and created_at >= v_day_start);
      if v_first then v_xp := public.xp_daily_bonus(); end if;
    elsif not exists (select 1 from public.attempts
                      where user_id = v_uid and problem_id = p_problem_id and is_correct) then
      -- any other problem: +10 for the first correct answer on it
      v_xp := public.xp_per_correct();
    end if;
    -- too many answers in 10 minutes (scripted?) -> no XP
    if (select count(*) from public.attempts
        where user_id = v_uid and created_at > now() - interval '10 minutes') >= public.burst_limit() then
      v_xp := 0;
    end if;
    -- daily cap
    select coalesce(sum(xp_awarded), 0) into v_today_xp from public.attempts
    where user_id = v_uid and created_at >= v_day_start;
    v_xp := greatest(0, least(v_xp, public.xp_daily_cap() - v_today_xp));
  end if;

  insert into public.attempts (user_id, subject, problem_id, answer, is_correct, time_spent_seconds, xp_awarded, practice_topic)
  values (v_uid, p_subject, p_problem_id, p_answer, v_correct,
          case when p_time is null then null else least(greatest(p_time, 0), 86400) end, v_xp, p_topic);

  -- streak + xp (needs a profile; onboarding may not be finished yet)
  if v_correct and v_profile.id is not null then
    if v_profile.last_active_date = v_today then
      v_streak := v_profile.current_streak;
    elsif v_profile.last_active_date = v_today - 1 then
      v_streak := v_profile.current_streak + 1;
    else
      v_streak := 1;
    end if;
    update public.profiles
    set current_streak   = v_streak,
        longest_streak   = greatest(longest_streak, v_streak),
        last_active_date = v_today,
        xp               = xp + v_xp
    where id = v_uid;
  end if;

  return jsonb_build_object('is_correct', v_correct, 'xp', v_xp, 'daily', v_daily);
end;
$$;

revoke all on function public.record_attempt(text, text, boolean, integer, text, text) from public, anon;
grant execute on function public.record_attempt(text, text, boolean, integer, text, text) to authenticated;
