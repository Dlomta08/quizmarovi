-- =====================================================================
-- komaroviqvizebi.ge  -  Duel leaderboard
-- Run in: Supabase Dashboard -> SQL Editor -> New query -> Run (safe to run again),
-- AFTER duels.sql.
--
-- Points: win 3, draw 1, loss 0. Only finished duels that BOTH players started count,
-- so a duel against someone who never pressed "start" (e.g. a second account that only
-- accepted) gives nothing. Ties: more wins first, then fewer duels played.
-- Periods: 'all' (all time) or 'month' (the current calendar month, Tbilisi time).
--
-- Shown: username, avatar and the duel record of every student with a counted duel
-- (see privacy.html). Logged-in students only. Reads only: no new tables or columns.
-- =====================================================================

create or replace function public.duel_leaderboard(
  p_period text    default 'all',
  p_limit  integer default 50
) returns json
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid   uuid := auth.uid();
  v_since timestamptz;
  r       record;
  v_rows  json;
  v_me    json;
begin
  if v_uid is null then raise exception 'not logged in'; end if;

  -- bring overdue duels up to date first (nobody may ever open them again)
  for r in select id from public.duels
           where status in ('open', 'active') and expires_at < now() loop
    perform public.duel_settle(r.id);
  end loop;

  if p_period = 'month' then
    v_since := date_trunc('month', now() at time zone 'Asia/Tbilisi') at time zone 'Asia/Tbilisi';
  end if;

  with counted as (                       -- finished duels both players played
    select d.id, d.winner
    from public.duels d
    where d.status = 'finished'
      and (v_since is null or d.finished_at >= v_since)
      and (select count(*) from public.duel_players p
           where p.duel_id = d.id and p.started_at is not null) = 2
  ),
  per_player as (
    select p.user_id,
           count(*) filter (where c.winner = p.user_id)                   as wins,
           count(*) filter (where c.winner is null)                       as draws,
           count(*) filter (where c.winner is not null and c.winner <> p.user_id) as losses,
           count(*)                                                       as played
    from counted c
    join public.duel_players p on p.duel_id = c.id
    group by p.user_id
  ),
  ranked as (
    select pr.username, pr.avatar, x.user_id,
           (3 * x.wins + x.draws)::integer as points,
           x.wins::integer, x.draws::integer, x.losses::integer, x.played::integer,
           rank() over (order by 3 * x.wins + x.draws desc, x.wins desc, x.played asc)::integer as rank,
           row_number() over (order by 3 * x.wins + x.draws desc, x.wins desc, x.played asc,
                                       lower(pr.username)) as pos
    from per_player x
    join public.profiles pr on pr.id = x.user_id
  )
  select
    coalesce((select json_agg(json_build_object(
                'rank', rank, 'username', username, 'avatar', avatar, 'points', points,
                'wins', wins, 'draws', draws, 'losses', losses, 'played', played,
                'me', user_id = v_uid) order by pos)
              from ranked where pos <= least(greatest(p_limit, 1), 100)), '[]'::json),
    (select json_build_object(
                'rank', rank, 'username', username, 'avatar', avatar, 'points', points,
                'wins', wins, 'draws', draws, 'losses', losses, 'played', played, 'me', true)
       from ranked where user_id = v_uid)
  into v_rows, v_me;

  return json_build_object('rows', v_rows, 'me', v_me);
end;
$$;

revoke all on function public.duel_leaderboard(text, integer) from public, anon;
grant execute on function public.duel_leaderboard(text, integer) to authenticated;
