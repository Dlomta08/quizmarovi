-- 14-everyone-on-leaderboard.sql — run after 13-daily-games-midnight.sql.
-- Everyone who plays the daily games is shown on the leaderboard: the "ვჩანვარ ლიდერბორდზე"
-- switch is gone from the site. This shows everyone who had hidden themselves and takes away
-- the students' right to change hide_from_leaderboard. The column stays (the view still reads it),
-- so an admin can still hide someone by hand if ever needed:
--   update public.profiles set hide_from_leaderboard = true where username = '…';

update public.profiles set hide_from_leaderboard = false where hide_from_leaderboard;

revoke update (hide_from_leaderboard) on public.profiles from authenticated;
