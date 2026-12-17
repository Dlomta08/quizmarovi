-- 15-admin-leaderboard-switch.sql — run after 14-everyone-on-leaderboard.sql.
-- The "ვჩანვარ ლიდერბორდზე" switch is back on the games hub, for admins only (profiles.is_admin,
-- set by hand). Students still can't change hide_from_leaderboard (14 took that right away);
-- an admin changes only their own row, through this function.

create or replace function public.set_leaderboard_hidden(p_hide boolean)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then
    raise exception 'not logged in' using errcode = '42501';
  end if;
  if not coalesce((select is_admin from public.profiles where id = auth.uid()), false) then
    raise exception 'admins only' using errcode = '42501';
  end if;
  update public.profiles set hide_from_leaderboard = coalesce(p_hide, false) where id = auth.uid();
end $$;

revoke all on function public.set_leaderboard_hidden(boolean) from public, anon;
grant execute on function public.set_leaderboard_hidden(boolean) to authenticated;
