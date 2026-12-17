# Daily games — test before launch

What a computer can't check: the real database, the `play` Edge Function and two real accounts.
Use the live site (komaroviqvizebi.ge) after these changes are deployed, or localhost if Google login works there.
Two Google accounts (A and B) make the leaderboard and privacy checks possible. Tick each box.

Already checked automatically (14 Dec 2026): the rules of every game (`node --test tests/daily-games-rules.test.mjs`, 15/15),
the hub, estimate, sprint and make-the-number pages in demo mode on computer and phone (no errors),
and the quiz / board-room tests (13/13).

## 0. Before testing

- [ ] `supabase/10-games-leaderboard-avatar.sql` run in the SQL Editor
- [ ] `supabase/13-daily-games-midnight.sql` run in the SQL Editor (games open at 00:00, not 08:00)
- [ ] `private/daily-puzzles-2026-12-15-2027-01-28.sql` run, then deleted
- [ ] `private/estimate-puzzles-2026-12-20-2027-01-29.sql` run, then deleted
- [ ] `supabase/check-daily-puzzles.sql`: make_number and sprint on every day from 15 Dec; `launch_games_ok` true from 20 Dec
- [ ] The Edge Function is the latest one: `supabase functions deploy play --no-verify-jwt`
- [ ] Open the hub on the live site once with `?games=1` (shows the home section for this browser)

## 1. Just after midnight (Tbilisi)

- [ ] Hub: today's notes are open at once (no "იხსნება" note) and the clock counts down "იხურება … -ში" to the next midnight
- [ ] The hub's intro says "ყოველ შუაღამეს ახალი თამაშები იხსნება"
- [ ] The red dot is on the top-bar "თამაშები" button right after midnight (until today's games are all played)
- [ ] Tomorrow's puzzle page (`make-number.html?p=<tomorrow's id>`) does not show the puzzle yet

## 2. During the day — account A

Hub
- [ ] Three playable notes, chess and olympiad say "მალე", total "/ 55" (before 20 Dec the estimate note says "დღეს არ არის")
- [ ] The strip shows A's name, grade and class letter; the switch is on

Make the number (10 tries, 15 points)
- [ ] A typo (e.g. `3+`) or using a number twice says what's wrong and does not use a try
- [ ] A wrong result says only "not yet" and the tries left go down by one
- [ ] A right expression gives 15 points; the note on the hub shows "✓ 15 / 15"
- [ ] Reloading the page keeps the result; no more tries are possible

Sprint (1 try, up to 20 points)
- [ ] Start, answer a few, reload the page in the middle: the answers typed so far are still there and the clock didn't restart
- [ ] Send: the score and the right answers appear; the hub note shows the points
- [ ] Opening the sprint again shows the review, not new questions

Estimate (1 try, up to 20 points, from 20 Dec)
- [ ] The slider, −10% / +10% and "✎ ზუსტად" all work
- [ ] After answering: points and the clues appear, not the exact value

Streak and total
- [ ] After the first game the hub shows "🔥 1 დღე ზედიზედ" (or one more than yesterday)
- [ ] "დღეს: X / 55 ქულა" adds up the games played

## 3. Account B (another browser or a private window)

- [ ] B's sprint questions are different from A's
- [ ] B plays one game with fewer points than A
- [ ] Leaderboard "ამ კვირის": A above B, both with avatars; B's own row is highlighted and says "(შენ)"
- [ ] Grade chip of A's grade: only players of that grade
- [ ] B: "✎ შეცვლა" → change the name → it shows in the strip and on the leaderboard after saving
- [ ] B: a name A already uses → "ეს სახელი უკვე დაკავებულია"
- [ ] B: switch off "ვჩანვარ ლიდერბორდზე" → B disappears from A's leaderboard (A reloads); switch on → back

## 4. After midnight

- [ ] Yesterday's notes close and today's open at the same moment (00:00), with no gap
- [ ] Yesterday's puzzle page shows the solution / exact value (estimate: value + explanation; make the number: a solution)
- [ ] Playing a game today makes the streak 2; skipping a whole day sets it back to 0 on the hub

## 5. Before launch (20 Dec)

- [ ] The estimate puzzles of 12–19 Dec are test copies of the 20 Dec question ("რამდენჯერ ცემს ადამიანის გული…"):
      fine for testing, students never see them (the section is hidden until launch)
- [ ] Delete the test plays, so the leaderboard and the month start at zero for everyone (Claude writes the SQL)

## 6. Anything wrong

Write down the page, the time, what you did and what you saw (a screenshot helps), and send it to Claude.
