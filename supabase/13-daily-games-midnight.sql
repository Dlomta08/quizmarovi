-- Daily games open at midnight (00:00 Tbilisi) instead of 08:00.
-- Run once in the Supabase SQL Editor, AFTER 12-leaderboard-admin.sql. Safe to run again.
-- The puzzles policy and daily_games_save_try read this function, so nothing else changes.
-- 09-daily-games.sql now has the same function, so running it again keeps midnight.
-- Keep in step with OPEN_HOUR in games.js and GAMES_OPEN_HOUR in nav.js.

create or replace function public.daily_games_opens_at(p_day date)
returns timestamptz language sql stable as
  $$ select (p_day::timestamp) at time zone 'Asia/Tbilisi' $$;
