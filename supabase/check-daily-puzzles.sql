-- check-daily-puzzles.sql — run in the Supabase SQL Editor any time (reads only, safe).
-- One row per day from today: which daily games have a scheduled puzzle and whether its answer is stored.
-- A day with a game missing (or "no answer") needs puzzles before it comes: run the tools in tools/ again.
-- Shows no puzzle content, so it gives nothing away.

with days as (
  select d::date as day
  from generate_series(public.tbilisi_today(), public.tbilisi_today() + 44, interval '1 day') d
)
select d.day,
       to_char(d.day, 'Dy')                                                    as weekday,
       string_agg(p.game_id || case when a.puzzle_id is null then ' (no answer!)' else '' end,
                  ', ' order by p.game_id) filter (where p.status = 'scheduled') as scheduled,
       count(distinct p.game_id) filter (where p.status = 'scheduled'
                          and p.game_id in ('estimate', 'make_number', 'sprint')
                          and a.puzzle_id is not null) = 3                     as launch_games_ok
from days d
left join public.puzzles        p on p.day = d.day
left join public.puzzle_answers a on a.puzzle_id = p.id
group by d.day
order by d.day;
