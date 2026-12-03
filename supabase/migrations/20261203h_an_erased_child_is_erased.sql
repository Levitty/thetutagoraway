-- ============================================================================
-- An erased child's photos go with them, and the erase can be run (3 Dec 2026, a read of the Rocket challenge).
--
-- 1. rocket_erase_member set photo_path to null but left the files in rocket-photos, still readable by the other
--    family, the school's staff and the organiser. Now the erase records each photo's path, and the bucket's read
--    rule hides any recorded path at once. Supabase does not let SQL delete storage files: the files listed in
--    rocket_erased_photos are deleted from Storage (dashboard, bucket rocket-photos) by the organiser.
-- 2. The app tells the organiser to run the erase in the SQL editor, but it checked is_admin(), which reads the
--    signed-in email: the SQL editor has none, so every erase failed with "Organiser only". The editor and the
--    server may now run it as well.
-- Safe to run twice.
-- ============================================================================

create table if not exists public.rocket_erased_photos (
  path text primary key,
  erased_at timestamptz not null default now()
);
alter table public.rocket_erased_photos enable row level security;
revoke all on public.rocket_erased_photos from anon, authenticated;

create or replace function public.rocket_photo_erased(p_path text)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from rocket_erased_photos where path = p_path);
$$;
grant execute on function public.rocket_photo_erased(text) to authenticated, anon;

drop policy if exists "rocket photos: read" on storage.objects;
create policy "rocket photos: read" on storage.objects
  for select using (
    bucket_id = 'rocket-photos'
    and public.rocket_can_read(nullif(split_part(name, '/', 1), '')::uuid)
    and not public.rocket_photo_erased(name)
  );

create or replace function public.rocket_erase_member(p_member uuid)
returns void language plpgsql security definer set search_path = public as $$
declare v_team uuid; v_label text;
begin
  if not (public.is_admin() or session_user in ('postgres', 'supabase_admin') or coalesce(auth.role(), '') = 'service_role') then
    raise exception 'Organiser only';
  end if;
  select team_id, label into v_team, v_label from rocket_members where id = p_member;
  if v_team is null then raise exception 'No such learner'; end if;
  insert into rocket_erased_photos (path)
    select photo_path from rocket_log
     where team_id = v_team and member_label = v_label and photo_path is not null
  on conflict (path) do nothing;
  update rocket_messages set body = '[Removed at a parent''s request]', guard = '{}'
   where team_id = v_team and role = 'team' and author_label = v_label;
  update rocket_log set what_changed = '[Removed at a parent''s request]', result = '[Removed]', learned = '[Removed]',
         fins_notes = null, nose_notes = null, weight_notes = null, photo_path = null
   where team_id = v_team and member_label = v_label;
  delete from rocket_members where id = p_member;
end;
$$;
grant execute on function public.rocket_erase_member(uuid) to authenticated;

-- Check (read only): photos waiting to be deleted from Storage.
select count(*) as photos_to_delete_from_storage from public.rocket_erased_photos;
