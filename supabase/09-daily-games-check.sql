-- =====================================================================
-- 09-daily-games-check.sql — check the daily games security rules on the real database.
-- Run in the Supabase SQL Editor AFTER 09-daily-games.sql. It changes nothing: it acts as a normal
-- student (the first non-admin profile) and tries what a student must NOT be able to do.
-- The result is a small table: every line should say OK.
-- =====================================================================

drop table if exists pg_temp.dg_check;
create temp table dg_check (n int, test text, result text);
grant select, insert on dg_check to authenticated;

-- act as a normal, logged-in student
select set_config('request.jwt.claim.sub',
                  (select id::text from public.profiles where not is_admin order by created_at limit 1), false),
       set_config('request.jwt.claims',
                  json_build_object('sub', (select id from public.profiles where not is_admin order by created_at limit 1),
                                    'role', 'authenticated')::text, false);
set role authenticated;

do $$
declare
  v_ok boolean;
begin
  -- 1. the answers table
  begin
    perform 1 from public.puzzle_answers limit 1;
    insert into dg_check values (1, 'read puzzle_answers', 'FAIL: a student can read the answers');
  exception when insufficient_privilege then
    insert into dg_check values (1, 'read puzzle_answers', 'OK: permission denied');
  end;

  -- 2. the sprint questions
  begin
    perform 1 from public.sprint_sessions limit 1;
    insert into dg_check values (2, 'read sprint_sessions', 'FAIL: readable');
  exception when insufficient_privilege then
    insert into dg_check values (2, 'read sprint_sessions', 'OK: permission denied');
  end;

  -- 3. writing a play with points (inside a block that is always undone)
  v_ok := false;
  begin
    insert into public.plays (user_id, puzzle_id, points) values (auth.uid(), 1, 100);
    raise exception 'undo';
  exception
    when insufficient_privilege then v_ok := true;
    when others then v_ok := false;
  end;
  insert into dg_check values (3, 'write own play with 100 points', case when v_ok then 'OK: permission denied' else 'FAIL: allowed' end);

  -- 4. making yourself admin
  v_ok := false;
  begin
    update public.profiles set is_admin = true where id = auth.uid();
    raise exception 'undo';
  exception
    when insufficient_privilege then v_ok := true;
    when others then v_ok := false;
  end;
  insert into dg_check values (4, 'set own is_admin', case when v_ok then 'OK: permission denied' else 'FAIL: allowed' end);

  -- 5. calling the Edge Function's save function directly
  v_ok := false;
  begin
    perform public.daily_games_save_try(auth.uid(), 1, 0, 3, '{}'::jsonb, true, 30, true);
    raise exception 'undo';
  exception
    when insufficient_privilege then v_ok := true;
    when others then v_ok := false;
  end;
  insert into dg_check values (5, 'call daily_games_save_try', case when v_ok then 'OK: permission denied' else 'FAIL: allowed' end);

  -- 6. puzzles that are not open yet (drafts, or days that have not begun)
  insert into dg_check
  select 6, 'see unopened puzzles',
         case when count(*) = 0 then 'OK: none visible' else 'FAIL: ' || count(*) || ' visible' end
  from public.puzzles
  where status <> 'scheduled' or now() < public.daily_games_opens_at(day);

  -- 7. other students' plays
  insert into dg_check
  select 7, 'see other students'' plays',
         case when count(*) = 0 then 'OK: none visible' else 'FAIL: ' || count(*) || ' visible' end
  from public.plays where user_id <> auth.uid();
end $$;

reset role;
select test, result from dg_check order by n;
