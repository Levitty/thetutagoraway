-- ============================================================================
-- A child's things stay the family's (3 Dec 2026, a read of the family side).
--
-- 1. A tablet link opens on a tablet only: open_child_link accepted any signed-in account, so whoever received a
--    forwarded link could make their own full account the child's "tablet" and read the child's practice.
-- 2. Deleting a child deletes their answers: response_events.learner_id was ON DELETE SET NULL, so the child's history
--    became the account holder's own evidence (null means the account holder answered).
-- 3. A composition belongs to a child of the family: learner_id had no foreign key, so a child's essays outlived the
--    child. Answers and essays of a child who no longer exists are deleted first (as the cascade would have), so
--    the keys can be added.
-- Safe to run twice.
-- ============================================================================

create or replace function public.open_child_link(p_token text)
returns table (parent_id uuid, child_id uuid, name text, grade text)
language plpgsql
security definer
set search_path = public
as $$
#variable_conflict use_column
declare
  l child_links;
begin
  if auth.uid() is null then raise exception 'signed_out'; end if;
  -- A tablet signs in anonymously; a full account never becomes a child's tablet.
  if not coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) then raise exception 'not_a_tablet'; end if;
  select * into l from child_links where token = p_token for update;
  if l.token is null then raise exception 'link_not_found'; end if;
  if l.used_at is not null then raise exception 'link_used'; end if;
  if l.expires_at < now() then raise exception 'link_expired'; end if;
  update child_links set used_at = now() where token = p_token;
  insert into child_devices (device_uid, parent_id, child_id)
  values (auth.uid(), l.parent_id, l.child_id)
  on conflict (device_uid) do update set parent_id = excluded.parent_id, child_id = excluded.child_id, created_at = now();
  return query select l.parent_id, c.id, c.name, c.grade from children c where c.id = l.child_id;
end;
$$;
grant execute on function public.open_child_link(text) to authenticated;

do $$
declare c text;
begin
  select conname into c from pg_constraint
   where conrelid = 'public.response_events'::regclass and contype = 'f'
     and conkey = array[(select attnum from pg_attribute where attrelid = 'public.response_events'::regclass and attname = 'learner_id')];
  if c is not null then execute format('alter table public.response_events drop constraint %I', c); end if;
  -- Answers of a child who no longer exists go (second pass): null would make them the account holder's own,
  -- and a stray id would stop the key being added.
  delete from public.response_events re
   where re.learner_id is not null and not exists (select 1 from public.children ch where ch.id = re.learner_id);
  alter table public.response_events add constraint response_events_learner_id_fkey
    foreign key (learner_id) references public.children(id) on delete cascade;
end $$;

-- Essays of a child who no longer exists go too, as the cascade would have done (null would make them the parent's own).
delete from public.compositions co
 where learner_id is not null and not exists (select 1 from public.children ch where ch.id = co.learner_id);
alter table public.compositions drop constraint if exists compositions_learner_id_fkey;
alter table public.compositions add constraint compositions_learner_id_fkey
  foreign key (learner_id) references public.children(id) on delete cascade;
