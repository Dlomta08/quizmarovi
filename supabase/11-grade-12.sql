-- =====================================================================
-- 11. Grade 12 (math)
-- Run once in the Supabase SQL Editor, after 10-games-leaderboard-avatar.sql
-- and before the website with grade 12 goes online. Then run answer-key.sql again.
--
-- Profiles, the daily problem and duels accepted grades 7–11 only.
-- The two functions are the same as before except for the grade check.
-- Safe to run twice.
-- =====================================================================
begin;

alter table public.profiles       drop constraint if exists profiles_grade_check;
alter table public.profiles       add  constraint profiles_grade_check       check (grade between 7 and 12);
alter table public.daily_problems drop constraint if exists daily_problems_grade_check;
alter table public.daily_problems add  constraint daily_problems_grade_check check (grade between 7 and 12);
alter table public.duels          drop constraint if exists duels_grade_check;
alter table public.duels          add  constraint duels_grade_check          check (grade between 7 and 12);

create or replace function public.daily_problem(p_grade integer)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_today date := public.tbilisi_today();
  v_id    text;
begin
  if p_grade is null or p_grade not between 7 and 12 then
    raise exception 'bad grade';
  end if;

  select problem_id into v_id from public.daily_problems where day = v_today and grade = p_grade;
  if v_id is not null then
    return v_id;
  end if;

  -- pick a random multiple-choice problem of this grade not used as a daily problem before
  select k.problem_id into v_id
  from public.problem_keys k
  where k.grade = p_grade and k.has_options
    and not exists (select 1 from public.daily_problems d where d.grade = p_grade and d.problem_id = k.problem_id)
  order by random()
  limit 1;
  if v_id is null then           -- every problem was used once: allow repeats
    select problem_id into v_id from public.problem_keys
    where grade = p_grade and has_options order by random() limit 1;
  end if;
  if v_id is null then
    return null;                 -- answer key not loaded yet
  end if;

  insert into public.daily_problems (day, grade, problem_id) values (v_today, p_grade, v_id)
  on conflict (day, grade) do nothing;           -- two people at the same moment: first one wins
  select problem_id into v_id from public.daily_problems where day = v_today and grade = p_grade;
  return v_id;
end;
$$;

create or replace function public.create_duel(
  p_grade       integer,
  p_count       integer,
  p_topic_group text    default null,
  p_difficulty  integer default null,
  p_rematch_of  uuid    default null
) returns json
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid     uuid := auth.uid();
  v_players uuid[];
  v_other   uuid;
  v_ids     text[];
  v_code    text;
  v_id      uuid;
  v_chars   constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   -- no 0/O, 1/I
begin
  if v_uid is null then raise exception 'not logged in'; end if;
  if not exists (select 1 from public.profiles where id = v_uid) then raise exception 'no profile'; end if;
  if p_grade not between 7 and 12 then raise exception 'bad grade'; end if;
  if p_count not in (5, 10, 15) then raise exception 'bad count'; end if;
  if p_difficulty is not null and p_difficulty not between 1 and 3 then raise exception 'bad difficulty'; end if;
  if p_topic_group is not null and char_length(p_topic_group) > 40 then raise exception 'bad topic'; end if;

  -- at most 10 unfinished duels per student
  if (select count(*) from public.duel_players p join public.duels d on d.id = p.duel_id
      where p.user_id = v_uid and d.status in ('open', 'active') and d.expires_at > now()) >= 10 then
    raise exception 'too many open duels';
  end if;

  v_players := array[v_uid];
  if p_rematch_of is not null then
    if not exists (select 1 from public.duel_players p join public.duels d on d.id = p.duel_id
                   where p.duel_id = p_rematch_of and p.user_id = v_uid and d.status = 'finished') then
      raise exception 'bad rematch';
    end if;
    select user_id into v_other from public.duel_players
     where duel_id = p_rematch_of and user_id <> v_uid limit 1;
    if v_other is null then raise exception 'bad rematch'; end if;
    v_players := v_players || v_other;
  end if;

  select array_agg(problem_id order by difficulty nulls last, rnd) into v_ids
  from (
    select k.problem_id, k.difficulty, random() as rnd,
           exists (select 1 from public.attempts t
                   where t.user_id = any (v_players) and t.subject = 'math' and t.problem_id = k.problem_id) as seen
    from public.problem_keys k
    where k.grade = p_grade
      and k.has_options and cardinality(k.correct) > 0
      and k.area is not null                       -- tagged = shown on the duel page (data/problems.json)
      and (p_topic_group is null or p_topic_group = any (k.topic_groups))
      and (p_difficulty is null or k.difficulty = p_difficulty)
    order by seen, rnd
    limit p_count
  ) s;
  if coalesce(array_length(v_ids, 1), 0) < 3 then
    raise exception 'not enough problems';
  end if;

  loop                                         -- random unused code
    select string_agg(substr(v_chars, 1 + floor(random() * length(v_chars))::int, 1), '')
      into v_code from generate_series(1, 6);
    exit when not exists (select 1 from public.duels where code = v_code);
  end loop;

  insert into public.duels (code, created_by, grade, topic_group, difficulty, problem_ids,
                            time_limit_seconds, status, rematch_of)
  values (v_code, v_uid, p_grade, p_topic_group, p_difficulty, v_ids,
          array_length(v_ids, 1) * public.duel_seconds_per_problem(),
          case when v_other is null then 'open' else 'active' end, p_rematch_of)
  returning id into v_id;

  insert into public.duel_players (duel_id, user_id) values (v_id, v_uid);
  if v_other is not null then
    insert into public.duel_players (duel_id, user_id, joined_at) values (v_id, v_other, now() + interval '1 millisecond');
  end if;

  return json_build_object('code', v_code, 'count', array_length(v_ids, 1));
end;
$$;

commit;
