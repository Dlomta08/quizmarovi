-- 12-leaderboard-admin.sql — run after 10-games-leaderboard-avatar.sql.
-- Adds `is_admin` to the daily games leaderboard, so the site can show "ადმინი" instead of
-- the grade for admins. Same view as in 10, with `is_admin` added as the last column
-- (create or replace view may only add columns at the end). Admins are set by hand:
--   update public.profiles set is_admin = true where username in ('…', '…');

create or replace view public.daily_games_leaderboard as
  select pr.username                                                          as nickname,
         pr.grade,
         coalesce(sum(pl.points) filter (where pz.day >= date_trunc('week',  public.tbilisi_today())::date), 0)::int as week_points,
         coalesce(sum(pl.points) filter (where pz.day >= date_trunc('month', public.tbilisi_today())::date), 0)::int as month_points,
         coalesce(sum(pl.points), 0)::int                                     as all_points,
         (pr.id = auth.uid())                                                 as is_me,
         pr.avatar,
         pr.is_admin
  from public.plays pl
  join public.puzzles  pz on pz.id = pl.puzzle_id
  join public.profiles pr on pr.id = pl.user_id
  where not pr.hide_from_leaderboard
  group by pr.id, pr.username, pr.grade, pr.avatar, pr.is_admin;

revoke all on public.daily_games_leaderboard from anon, authenticated;
grant select on public.daily_games_leaderboard to authenticated;
