-- =====================================================================
-- komaroviqvizebi.ge  -  Board rooms ("ერთად ვარჯიში" on board.html)
-- Run in: Supabase Dashboard -> SQL Editor -> New query -> Run (safe to run again),
-- AFTER schema.sql.
--
-- How a room works:
--   * a logged-in student creates a room and gets a 6-character code / link to share.
--   * friends open the link (login required) and become members. Everyone is equal:
--     all can draw, change the problem, edit the graphs and build geometry.
--   * live traffic (strokes being drawn, pointers, slider moves, who is online) goes through
--     Supabase Realtime on the PRIVATE channel "board-room:<code>"; only members may listen
--     or send (policies at the end of this file).
--   * what should still be there when you come back is saved here, through the functions
--     below (the browser has no direct access to these tables):
--       problem  - the problem id everyone sees
--       graph    - the function list ({ rows, target })
--       geo      - the geometry construction as a list of steps (replayed in the browser)
--       sheets   - the strokes of each drawing sheet (one per problem, "free" without one)
--   * a room is deleted 7 days after it was last used, or when its last member leaves.
--
-- Privacy: members see each other's username and avatar, nothing else.
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1. TABLES (no policies: only the security-definer functions below touch them)
-- ---------------------------------------------------------------------

create table if not exists public.board_rooms (
  id           uuid primary key default gen_random_uuid(),
  code         text not null unique check (code ~ '^[A-Z0-9]{6}$'),
  created_by   uuid references auth.users (id) on delete set null,
  created_at   timestamptz not null default now(),
  last_active  timestamptz not null default now(),
  problem      text check (problem is null or problem ~ '^[0-9]+-[0-9]{4}-[0-9]{2}-[0-9]+-[0-9]+$'),
  graph        jsonb not null default '{}'::jsonb,
  geo          jsonb not null default '[]'::jsonb
);

create table if not exists public.board_room_members (
  room_id    uuid not null references public.board_rooms (id) on delete cascade,
  user_id    uuid not null references auth.users (id) on delete cascade,
  joined_at  timestamptz not null default now(),
  last_seen  timestamptz not null default now(),
  primary key (room_id, user_id)
);
create index if not exists board_room_members_user on public.board_room_members (user_id);

create table if not exists public.board_room_sheets (
  room_id  uuid not null references public.board_rooms (id) on delete cascade,
  sheet    text not null check (sheet ~ '^(free|[0-9]+-[0-9]{4}-[0-9]{2}-[0-9]+-[0-9]+)$'),
  strokes  jsonb not null default '[]'::jsonb,
  primary key (room_id, sheet)
);

alter table public.board_rooms        enable row level security;
alter table public.board_room_members enable row level security;
alter table public.board_room_sheets  enable row level security;
revoke all on public.board_rooms, public.board_room_members, public.board_room_sheets from anon, authenticated;


-- ---------------------------------------------------------------------
-- 2. HELPERS
-- ---------------------------------------------------------------------

-- Deletes rooms nobody used for 7 days (called by create / join / my_board_rooms).
create or replace function public.board_rooms_cleanup()
returns void language sql security definer set search_path = public as $$
  delete from public.board_rooms where last_active < now() - interval '7 days';
$$;

-- The room id if the current user is a member of the (live) room with this code, else null.
create or replace function public.board_room_of(p_code text)
returns uuid language sql stable security definer set search_path = public as $$
  select r.id from public.board_rooms r
  join public.board_room_members m on m.room_id = r.id and m.user_id = auth.uid()
  where r.code = upper(p_code) and r.last_active >= now() - interval '7 days';
$$;

-- For the Realtime policies: may the current user use the channel of this room?
create or replace function public.is_board_room_member(p_code text)
returns boolean language sql stable security definer set search_path = public as $$
  select public.board_room_of(p_code) is not null;
$$;

-- Members with name and avatar (a member without a profile yet shows as "მოსწავლე").
create or replace function public.board_room_people(p_room uuid)
returns json language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(json_build_object(
           'id', m.user_id, 'username', coalesce(p.username, 'მოსწავლე'), 'avatar', coalesce(p.avatar, 'fox'),
           'joined_at', m.joined_at) order by m.joined_at), '[]'::json)
  from public.board_room_members m left join public.profiles p on p.id = m.user_id
  where m.room_id = p_room;
$$;

create or replace function public.board_room_state(p_room uuid)
returns json language sql stable security definer set search_path = public as $$
  select json_build_object('code', r.code, 'created_by', r.created_by, 'created_at', r.created_at,
    'problem', r.problem, 'graph', r.graph, 'geo', r.geo, 'members', public.board_room_people(r.id))
  from public.board_rooms r where r.id = p_room;
$$;

-- every write keeps the room alive for another 7 days
create or replace function public.board_room_touch(p_room uuid)
returns void language sql security definer set search_path = public as $$
  update public.board_rooms set last_active = now() where id = p_room and last_active < now() - interval '1 minute';
  update public.board_room_members set last_seen = now() where room_id = p_room and user_id = auth.uid();
$$;


-- ---------------------------------------------------------------------
-- 3. FUNCTIONS FOR THE PAGE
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
  if p_problem is not null and p_problem !~ '^[0-9]+-[0-9]{4}-[0-9]{2}-[0-9]+-[0-9]+$' then p_problem := null; end if;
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

-- Joins a room (or re-opens one you are in); returns its state, or null if there is no such room.
create or replace function public.board_room_join(p_code text)
returns json language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v_id  uuid;
begin
  if v_uid is null then raise exception 'login required'; end if;
  perform public.board_rooms_cleanup();
  select id into v_id from public.board_rooms where code = upper(p_code);
  if v_id is null then return null; end if;
  if not exists (select 1 from public.board_room_members where room_id = v_id and user_id = v_uid) then
    if (select count(*) from public.board_room_members where room_id = v_id) >= 12 then raise exception 'room full'; end if;
    insert into public.board_room_members (room_id, user_id) values (v_id, v_uid);
  end if;
  update public.board_rooms set last_active = now() where id = v_id;
  return public.board_room_state(v_id);
end $$;

-- Leaves a room; the last one out deletes it.
create or replace function public.board_room_leave(p_code text)
returns void language plpgsql security definer set search_path = public as $$
declare v_id uuid := public.board_room_of(p_code);
begin
  if v_id is null then return; end if;
  delete from public.board_room_members where room_id = v_id and user_id = auth.uid();
  if not exists (select 1 from public.board_room_members where room_id = v_id) then
    delete from public.board_rooms where id = v_id;
  end if;
end $$;

-- Saves the room's problem ('problem', a JSON string or null) or function list ('graph', an object).
create or replace function public.board_room_set(p_code text, p_part text, p_value jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare v_id uuid := public.board_room_of(p_code);
begin
  if v_id is null then raise exception 'not a member'; end if;
  if p_part = 'problem' then
    if p_value is not null and jsonb_typeof(p_value) = 'string' and (p_value #>> '{}') ~ '^[0-9]+-[0-9]{4}-[0-9]{2}-[0-9]+-[0-9]+$' then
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

-- Strokes of one sheet.
create or replace function public.board_room_sheet(p_code text, p_sheet text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v_id uuid := public.board_room_of(p_code);
begin
  if v_id is null then raise exception 'not a member'; end if;
  return coalesce((select strokes from public.board_room_sheets where room_id = v_id and sheet = p_sheet), '[]'::jsonb);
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
  if p_sheet !~ '^(free|[0-9]+-[0-9]{4}-[0-9]{2}-[0-9]+-[0-9]+)$' then raise exception 'bad sheet'; end if;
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

-- One geometry step (appended); a "clear" step empties the list.
create or replace function public.board_room_geo(p_code text, p_op jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare v_id uuid := public.board_room_of(p_code);
begin
  if v_id is null then raise exception 'not a member'; end if;
  if p_op is null or jsonb_typeof(p_op) <> 'object' or pg_column_size(p_op) > 4000 then raise exception 'bad step'; end if;
  if p_op ->> 'k' = 'clear' then
    update public.board_rooms set geo = '[]'::jsonb where id = v_id;
  else
    update public.board_rooms set geo = geo || jsonb_build_array(p_op)
    where id = v_id and jsonb_array_length(geo) < 5000;
  end if;
  perform public.board_room_touch(v_id);
end $$;

-- My rooms (newest activity first).
create or replace function public.my_board_rooms()
returns json language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then return '[]'::json; end if;
  perform public.board_rooms_cleanup();
  return coalesce((
    select json_agg(json_build_object('code', r.code, 'problem', r.problem, 'last_active', r.last_active,
             'members', public.board_room_people(r.id)) order by r.last_active desc)
    from public.board_rooms r join public.board_room_members m on m.room_id = r.id and m.user_id = auth.uid()), '[]'::json);
end $$;


-- ---------------------------------------------------------------------
-- 4. PERMISSIONS
-- ---------------------------------------------------------------------

revoke all on function public.board_rooms_cleanup() from public, anon, authenticated;
revoke all on function public.board_room_people(uuid) from public, anon, authenticated;
revoke all on function public.board_room_state(uuid) from public, anon, authenticated;
revoke all on function public.board_room_touch(uuid) from public, anon, authenticated;
revoke all on function public.board_room_of(text) from public, anon, authenticated;
revoke all on function public.is_board_room_member(text) from public, anon;
revoke all on function public.board_room_create(text, jsonb) from public, anon;
revoke all on function public.board_room_join(text) from public, anon;
revoke all on function public.board_room_leave(text) from public, anon;
revoke all on function public.board_room_set(text, text, jsonb) from public, anon;
revoke all on function public.board_room_sheet(text, text) from public, anon;
revoke all on function public.board_room_draw(text, text, jsonb, text[]) from public, anon;
revoke all on function public.board_room_geo(text, jsonb) from public, anon;
revoke all on function public.my_board_rooms() from public, anon;

grant execute on function public.is_board_room_member(text) to authenticated;
grant execute on function public.board_room_create(text, jsonb) to authenticated;
grant execute on function public.board_room_join(text) to authenticated;
grant execute on function public.board_room_leave(text) to authenticated;
grant execute on function public.board_room_set(text, text, jsonb) to authenticated;
grant execute on function public.board_room_sheet(text, text) to authenticated;
grant execute on function public.board_room_draw(text, text, jsonb, text[]) to authenticated;
grant execute on function public.board_room_geo(text, jsonb) to authenticated;
grant execute on function public.my_board_rooms() to authenticated;


-- ---------------------------------------------------------------------
-- 5. REALTIME: only members may use the private channel "board-room:<code>"
-- (the page joins it with { config: { private: true } }; broadcast = live strokes,
-- pointers and changes, presence = who is online)
-- ---------------------------------------------------------------------

drop policy if exists "board room members can listen" on realtime.messages;
create policy "board room members can listen" on realtime.messages
  for select to authenticated
  using (
    realtime.messages.extension in ('broadcast', 'presence')
    and realtime.topic() like 'board-room:%'
    and public.is_board_room_member(substr(realtime.topic(), 12))
  );

drop policy if exists "board room members can send" on realtime.messages;
create policy "board room members can send" on realtime.messages
  for insert to authenticated
  with check (
    realtime.messages.extension in ('broadcast', 'presence')
    and realtime.topic() like 'board-room:%'
    and public.is_board_room_member(substr(realtime.topic(), 12))
  );
