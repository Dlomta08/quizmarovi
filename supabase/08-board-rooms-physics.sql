-- =====================================================================
-- 08-board-rooms-physics.sql — physics problems on the shared board
-- Run once in the Supabase SQL Editor, AFTER 05-board-rooms.sql (and 07-physics-answers.sql).
-- =====================================================================
-- The board (board.html) now opens physics problems too. Their ids start with "physics-"
-- ("physics-10-2025-26-1-7", see progress.js), which the board room checks in 05 refused.
-- This widens those checks; nothing else changes. The three functions are copies of 05 with
-- only the id pattern changed.

-- ---------------------------------------------------------------------
-- 1. TABLE CHECKS
-- ---------------------------------------------------------------------
alter table public.board_rooms drop constraint if exists board_rooms_problem_check;
alter table public.board_rooms add constraint board_rooms_problem_check
  check (problem is null or problem ~ '^(physics-)?[0-9]+-[0-9]{4}-[0-9]{2}-[0-9]+-[0-9]+$');

alter table public.board_room_sheets drop constraint if exists board_room_sheets_sheet_check;
alter table public.board_room_sheets add constraint board_room_sheets_sheet_check
  check (sheet ~ '^(free|(physics-)?[0-9]+-[0-9]{4}-[0-9]{2}-[0-9]+-[0-9]+)$');


-- ---------------------------------------------------------------------
-- 2. FUNCTIONS THAT CHECK A PROBLEM ID
-- ---------------------------------------------------------------------

-- Creates a room with the creator's current problem and graph; returns its state.
create or replace function public.board_room_create(p_problem text default null, p_graph jsonb default '{}'::jsonb)
returns json language plpgsql security definer set search_path = public as $$
declare
  v_uid  uuid := auth.uid();
  v_code text;
  v_id   uuid;
begin
  if v_uid is null then raise exception 'login required'; end if;
  perform public.board_rooms_cleanup();
  if (select count(*) from public.board_rooms where created_by = v_uid) >= 10 then
    raise exception 'too many rooms';
  end if;
  if p_problem is not null and p_problem !~ '^(physics-)?[0-9]+-[0-9]{4}-[0-9]{2}-[0-9]+-[0-9]+$' then p_problem := null; end if;
  if p_graph is null or jsonb_typeof(p_graph) <> 'object' or pg_column_size(p_graph) > 100000 then p_graph := '{}'::jsonb; end if;
  loop                                         -- random unused code (no 0/O/1/I, easy to read out)
    select string_agg(substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', 1 + floor(random() * 32)::int, 1), '')
      into v_code from generate_series(1, 6);
    exit when not exists (select 1 from public.board_rooms where code = v_code);
  end loop;
  insert into public.board_rooms (code, created_by, problem, graph) values (v_code, v_uid, p_problem, p_graph)
    returning id into v_id;
  insert into public.board_room_members (room_id, user_id) values (v_id, v_uid);
  return public.board_room_state(v_id);
end $$;

-- Saves the room's problem ('problem', a JSON string or null) or function list ('graph', an object).
create or replace function public.board_room_set(p_code text, p_part text, p_value jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare v_id uuid := public.board_room_of(p_code);
begin
  if v_id is null then raise exception 'not a member'; end if;
  if p_part = 'problem' then
    if p_value is not null and jsonb_typeof(p_value) = 'string' and (p_value #>> '{}') ~ '^(physics-)?[0-9]+-[0-9]{4}-[0-9]{2}-[0-9]+-[0-9]+$' then
      update public.board_rooms set problem = p_value #>> '{}' where id = v_id;
    else
      update public.board_rooms set problem = null where id = v_id;
    end if;
  elsif p_part = 'graph' then
    if p_value is null or jsonb_typeof(p_value) <> 'object' or pg_column_size(p_value) > 100000 then raise exception 'bad graph'; end if;
    update public.board_rooms set graph = p_value where id = v_id;
  else
    raise exception 'unknown part';
  end if;
  perform public.board_room_touch(v_id);
end $$;

-- One drawing step: removes the strokes with ids in p_remove, adds p_add (strokes with an "id").
-- Steps from different people can't overwrite each other, whatever order they arrive in.
create or replace function public.board_room_draw(p_code text, p_sheet text, p_add jsonb, p_remove text[])
returns void language plpgsql security definer set search_path = public as $$
declare
  v_id  uuid := public.board_room_of(p_code);
  v_new jsonb;
begin
  if v_id is null then raise exception 'not a member'; end if;
  if p_sheet !~ '^(free|(physics-)?[0-9]+-[0-9]{4}-[0-9]{2}-[0-9]+-[0-9]+)$' then raise exception 'bad sheet'; end if;
  if p_add is null or jsonb_typeof(p_add) <> 'array' then p_add := '[]'::jsonb; end if;
  if pg_column_size(p_add) > 300000 then raise exception 'too big'; end if;
  insert into public.board_room_sheets (room_id, sheet) values (v_id, p_sheet) on conflict do nothing;
  select coalesce(jsonb_agg(e.s), '[]'::jsonb) into v_new
  from public.board_room_sheets t, jsonb_array_elements(t.strokes) as e(s)
  where t.room_id = v_id and t.sheet = p_sheet
    and not ((e.s ->> 'id') = any (coalesce(p_remove, '{}')))
    and not exists (select 1 from jsonb_array_elements(p_add) as a(v) where a.v ->> 'id' = e.s ->> 'id');
  v_new := v_new || p_add;
  if pg_column_size(v_new) > 2000000 then raise exception 'sheet full'; end if;
  update public.board_room_sheets set strokes = v_new where room_id = v_id and sheet = p_sheet;
  perform public.board_room_touch(v_id);
end $$;
