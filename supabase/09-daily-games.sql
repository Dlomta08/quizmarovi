-- =====================================================================
-- 09-daily-games.sql — daily games, step 1 (tables, security rules, games list, helpers)
-- Run once in the Supabase SQL Editor, AFTER 08-board-rooms-physics.sql. Safe to run again only before
-- 10-games-leaderboard-avatar.sql: after it the leaderboard view has more columns and this file fails with
-- "cannot drop columns from view". Changes after that go in new numbered files.
-- Plan: docs/daily-games-plan.md. The Edge Function is supabase/functions/play.
--
-- Every day at midnight Tbilisi time five games open; each closes at the next midnight (Asia/Tbilisi),
-- when the next day's puzzles take their place. (Until 13-daily-games-midnight.sql they opened at 08:00.)
-- Who may do what:
--   games            everyone reads
--   puzzles          everyone reads a puzzle once it is scheduled and its day has begun (00:00 Tbilisi)
--                    (admins read all, incl. drafts)
--   puzzle_answers   nobody from the browser (no policies): only the Edge Function (service key)
--   plays            a student reads own rows; only the Edge Function writes (through the functions below)
--   sprint_sessions  nobody from the browser
--   streaks          a student reads own row; only the Edge Function writes
--   daily_games_leaderboard  logged-in students read nickname, grade and points (no ids)
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1. PROFILES: three new columns
-- ---------------------------------------------------------------------
-- username (already there) is the nickname shown on the leaderboard.
alter table public.profiles
  add column if not exists class                 text
    constraint profiles_class_format check (class is null or char_length(class) between 1 and 20),  -- optional, e.g. '9ბ'
  add column if not exists hide_from_leaderboard boolean not null default false,  -- false = shown
  add column if not exists is_admin              boolean not null default false;  -- set by hand in the dashboard only

-- students may set class and hide_from_leaderboard on their own row; never is_admin
grant update (class, hide_from_leaderboard) on public.profiles to authenticated;

-- "is the logged-in user an admin?" (security definer: works without reading other profiles)
create or replace function public.is_daily_games_admin()
returns boolean language sql stable security definer set search_path = public as
  $$ select coalesce((select is_admin from public.profiles where id = auth.uid()), false) $$;
revoke all on function public.is_daily_games_admin() from public, anon;
grant execute on function public.is_daily_games_admin() to authenticated;


-- ---------------------------------------------------------------------
-- 2. OPEN / CLOSE TIMES (Asia/Tbilisi)
-- ---------------------------------------------------------------------
-- A puzzle of day D opens at D 00:00 and closes at D+1 00:00, Tbilisi time.
create or replace function public.daily_games_opens_at(p_day date)
returns timestamptz language sql stable as
  $$ select (p_day::timestamp) at time zone 'Asia/Tbilisi' $$;

create or replace function public.daily_games_closes_at(p_day date)
returns timestamptz language sql stable as
  $$ select ((p_day + 1)::timestamp) at time zone 'Asia/Tbilisi' $$;


-- ---------------------------------------------------------------------
-- 3. TABLES
-- ---------------------------------------------------------------------
create table if not exists public.games (
  id         text primary key check (id in ('estimate', 'chess', 'sprint', 'make_number', 'olympiad', 'weekend')),
  name       text not null,
  max_points smallint not null check (max_points >= 0),
  is_daily   boolean not null default true,   -- one of the five daily games (weekend is not)
  sort       smallint not null default 0      -- order of the cards
);

-- The five daily games add up to 105. The weekend game's points are not decided yet (0 for now).
insert into public.games (id, name, max_points, is_daily, sort) values
  ('estimate',    'დღის შეფასება',        20, true,  1),
  ('chess',       'ჭადრაკის ამოცანა',     20, true,  2),
  ('sprint',      'სწრაფი ანგარიში',      20, true,  3),
  ('make_number', 'შეადგინე რიცხვი',      15, true,  4),
  ('olympiad',    'ოლიმპიადის ამოცანა',   30, true,  5),
  ('weekend',     'შაბათ-კვირის ამოცანა',  0, false, 6)
on conflict (id) do update
  set name = excluded.name, max_points = excluded.max_points, is_daily = excluded.is_daily, sort = excluded.sort;

-- One puzzle per game per Tbilisi day. payload = what the browser may see:
--   estimate    { "question": "...", "unit": "..." }
--   chess       { "fen": "...", "to_move": "w" | "b", "goal": "mate2" | "tactic" }
--   sprint      { }   (questions are made per student by the Edge Function)
--   make_number { "numbers": [3, 7, 8, 11], "target": 24 }
--   olympiad    { "statement": "Markdown + LaTeX", "options": [...] or absent }
create table if not exists public.puzzles (
  id         bigint generated always as identity primary key,
  game_id    text not null references public.games (id),
  day        date not null,                   -- the Tbilisi day it is played on
  payload    jsonb not null default '{}'::jsonb,
  status     text not null default 'draft' check (status in ('draft', 'checked', 'scheduled')),
  author     uuid references auth.users (id) on delete set null,
  checked_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  unique (game_id, day)
);
create index if not exists puzzles_day_idx on public.puzzles (day);

-- The secret part. answer examples:
--   estimate { "value": 8848 }          olympiad { "value": 42 } or { "option": 2 }
--   chess    { "moves": ["Qh5+", ...] } make_number: none needed (any correct expression counts)
create table if not exists public.puzzle_answers (
  puzzle_id   bigint primary key references public.puzzles (id) on delete cascade,
  answer      jsonb not null default '{}'::jsonb,
  explanation text                                -- Markdown + LaTeX, shown only after the puzzle closes
);

create table if not exists public.plays (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references auth.users (id) on delete cascade,
  puzzle_id   bigint not null references public.puzzles (id) on delete cascade,
  started_at  timestamptz not null default now(),
  finished_at timestamptz,                        -- set when solved or out of tries
  tries       smallint not null default 0,
  last_answer jsonb,
  is_correct  boolean,
  points      smallint not null default 0,        -- given when the play finishes
  unique (user_id, puzzle_id)
);
create index if not exists plays_puzzle_idx on public.plays (puzzle_id);

create table if not exists public.sprint_sessions (
  user_id     uuid not null references auth.users (id) on delete cascade,
  day         date not null,
  questions   jsonb not null,                     -- the 10 generated questions, with their answers
  answers     jsonb,                              -- what the student sent
  started_at  timestamptz not null default now(),
  finished_at timestamptz,
  primary key (user_id, day)
);

create table if not exists public.streaks (
  user_id  uuid primary key references auth.users (id) on delete cascade,
  current  integer not null default 0,
  longest  integer not null default 0,
  last_day date,                                  -- last Tbilisi day a game was played
  freezes  smallint not null default 0            -- used in step 5
);


-- ---------------------------------------------------------------------
-- 4. PERMISSIONS + ROW LEVEL SECURITY
-- ---------------------------------------------------------------------
-- Supabase gives new tables to anon/authenticated by default: take everything back first.
revoke all on public.games, public.puzzles, public.puzzle_answers, public.plays,
              public.sprint_sessions, public.streaks from anon, authenticated;

grant select on public.games   to anon, authenticated;
grant select on public.puzzles to anon, authenticated;
grant select on public.plays   to authenticated;
grant select on public.streaks to authenticated;
-- puzzle_answers, sprint_sessions: no grants at all

alter table public.games           enable row level security;
alter table public.puzzles         enable row level security;
alter table public.puzzle_answers  enable row level security;
alter table public.plays           enable row level security;
alter table public.sprint_sessions enable row level security;
alter table public.streaks         enable row level security;

drop policy if exists "games: read all" on public.games;
create policy "games: read all" on public.games for select to anon, authenticated
  using (true);

drop policy if exists "puzzles: read open" on public.puzzles;
create policy "puzzles: read open" on public.puzzles for select to anon, authenticated
  using (status = 'scheduled' and now() >= public.daily_games_opens_at(day));

drop policy if exists "puzzles: admins read all" on public.puzzles;
create policy "puzzles: admins read all" on public.puzzles for select to authenticated
  using (public.is_daily_games_admin());

drop policy if exists "plays: read own" on public.plays;
create policy "plays: read own" on public.plays for select to authenticated
  using (user_id = auth.uid());

drop policy if exists "streaks: read own" on public.streaks;
create policy "streaks: read own" on public.streaks for select to authenticated
  using (user_id = auth.uid());

-- puzzle_answers and sprint_sessions: RLS on and no policy = no rows for anyone but the service key.


-- ---------------------------------------------------------------------
-- 5. LEADERBOARD VIEW
-- ---------------------------------------------------------------------
-- Runs with its owner's rights (not security_invoker), so it can sum everyone's plays; it shows only
-- nickname, grade and points (no user ids), skips hide_from_leaderboard, and marks the caller's own row.
-- Week starts Monday 00:00 Tbilisi; month on the 1st.
create or replace view public.daily_games_leaderboard as
  select pr.username                                                          as nickname,
         pr.grade,
         coalesce(sum(pl.points) filter (where pz.day >= date_trunc('week',  public.tbilisi_today())::date), 0)::int as week_points,
         coalesce(sum(pl.points) filter (where pz.day >= date_trunc('month', public.tbilisi_today())::date), 0)::int as month_points,
         coalesce(sum(pl.points), 0)::int                                     as all_points,
         (pr.id = auth.uid())                                                 as is_me
  from public.plays pl
  join public.puzzles  pz on pz.id = pl.puzzle_id
  join public.profiles pr on pr.id = pl.user_id
  where not pr.hide_from_leaderboard
  group by pr.id, pr.username, pr.grade;

revoke all on public.daily_games_leaderboard from anon, authenticated;
grant select on public.daily_games_leaderboard to authenticated;


-- ---------------------------------------------------------------------
-- 6. FUNCTIONS FOR THE EDGE FUNCTION (service key only)
-- ---------------------------------------------------------------------
-- Errors are short codes the Edge Function turns into answers:
--   missing, not_open, closed, finished, conflict

-- The puzzle with its state right now: not_scheduled | not_open | open | closed.
create or replace function public.daily_games_puzzle(p_puzzle bigint)
returns table (id bigint, game_id text, day date, payload jsonb, max_points smallint, state text)
language sql stable security definer set search_path = public as $$
  select pz.id, pz.game_id, pz.day, pz.payload, g.max_points,
         case when pz.status <> 'scheduled'                         then 'not_scheduled'
              when now() <  public.daily_games_opens_at(pz.day)    then 'not_open'
              when now() >= public.daily_games_closes_at(pz.day)   then 'closed'
              else 'open' end
  from public.puzzles pz join public.games g on g.id = pz.game_id
  where pz.id = p_puzzle
$$;

-- Open a play (sets started_at the first time; later calls return the same row).
create or replace function public.daily_games_start(p_user uuid, p_puzzle bigint)
returns public.plays
language plpgsql security definer set search_path = public as $$
declare
  v_state text;
  v_row   public.plays;
begin
  select state into v_state from public.daily_games_puzzle(p_puzzle);
  if v_state is null then raise exception 'missing'; end if;
  if v_state <> 'open' then raise exception '%', case when v_state = 'closed' then 'closed' else 'not_open' end; end if;

  insert into public.plays (user_id, puzzle_id) values (p_user, p_puzzle)
  on conflict (user_id, puzzle_id) do nothing;
  select * into v_row from public.plays where user_id = p_user and puzzle_id = p_puzzle;
  return v_row;
end;
$$;

-- Save one checked try.
--   p_expected_tries: tries the Edge Function saw before checking (so two tries sent at once can't both count)
--   p_max_tries:      the game's limit; the play finishes when it is reached
--   p_finished:       true = finish now (solved, or a game with one try)
--   p_points:         points if the play finishes with this try (clamped to the game's max)
-- Also counts today for the streak.
create or replace function public.daily_games_save_try(
  p_user           uuid,
  p_puzzle         bigint,
  p_expected_tries integer,
  p_max_tries      integer,
  p_answer         jsonb,
  p_correct        boolean,
  p_points         integer,
  p_finished       boolean
) returns public.plays
language plpgsql security definer set search_path = public as $$
declare
  v_state  text;
  v_max    smallint;
  v_row    public.plays;
  v_today  date := public.tbilisi_today();
  v_done   boolean;
begin
  select state, max_points into v_state, v_max from public.daily_games_puzzle(p_puzzle);
  if v_state is null then raise exception 'missing'; end if;
  if v_state <> 'open' then raise exception '%', case when v_state = 'closed' then 'closed' else 'not_open' end; end if;
  if p_max_tries is null or p_max_tries < 1 then raise exception 'bad max tries'; end if;

  insert into public.plays (user_id, puzzle_id) values (p_user, p_puzzle)
  on conflict (user_id, puzzle_id) do nothing;

  select * into v_row from public.plays where user_id = p_user and puzzle_id = p_puzzle for update;
  if v_row.finished_at is not null or v_row.tries >= p_max_tries then raise exception 'finished'; end if;
  if v_row.tries <> p_expected_tries then raise exception 'conflict'; end if;

  v_done := coalesce(p_finished, false) or v_row.tries + 1 >= p_max_tries;

  update public.plays
  set tries       = tries + 1,
      last_answer = p_answer,
      is_correct  = p_correct,
      finished_at = case when v_done then now() end,
      points      = case when v_done then least(greatest(coalesce(p_points, 0), 0), v_max) else 0 end
  where id = v_row.id
  returning * into v_row;

  -- streak: today counts (once); yesterday played -> +1, otherwise start again at 1
  insert into public.streaks as s (user_id, current, longest, last_day)
  values (p_user, 1, 1, v_today)
  on conflict (user_id) do update
    set current  = case when s.last_day = v_today     then s.current
                        when s.last_day = v_today - 1 then s.current + 1
                        else 1 end,
        longest  = greatest(s.longest,
                     case when s.last_day = v_today     then s.current
                          when s.last_day = v_today - 1 then s.current + 1
                          else 1 end),
        last_day = v_today;

  return v_row;
end;
$$;

revoke all on function public.daily_games_puzzle(bigint)        from public, anon, authenticated;
revoke all on function public.daily_games_start(uuid, bigint)   from public, anon, authenticated;
revoke all on function public.daily_games_save_try(uuid, bigint, integer, integer, jsonb, boolean, integer, boolean)
  from public, anon, authenticated;
grant execute on function public.daily_games_puzzle(bigint)      to service_role;
grant execute on function public.daily_games_start(uuid, bigint) to service_role;
grant execute on function public.daily_games_save_try(uuid, bigint, integer, integer, jsonb, boolean, integer, boolean)
  to service_role;
