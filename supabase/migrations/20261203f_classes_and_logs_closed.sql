-- ============================================================================
-- Classes, group classes and the Rocket log (3 Dec 2026, a read of the admin and content paths).
--
-- 1. A group class is published only by an approved tutor: any applicant has a tutors row (pending), so an
--    unvetted adult could list an open class for children. Families see open classes of approved tutors only.
-- 2. A class is made through create_class only (it checks the teacher); the "Teachers manage own classes" policy let
--    anyone insert a class with a join code of their choosing, and the children who joined it were seen by them.
-- 3. Join codes: 10 wrong codes an hour per account, as link_school_learner (6 hex characters, no limit before).
-- 4. A Rocket log author corrects their entry in its own team only (team_id could be changed to another team's log).
-- Safe to run twice.
-- ============================================================================

-- 1.
drop policy if exists "Tutors manage own group classes" on public.group_classes;
create policy "Tutors manage own group classes" on public.group_classes for all
  using (tutor_id in (select id from public.tutors where user_id = auth.uid()))
  with check (tutor_id in (select id from public.tutors where user_id = auth.uid() and verification_status = 'approved'));

drop policy if exists "Open group classes of approved tutors" on public.group_classes;
create policy "Open group classes of approved tutors" on public.group_classes as restrictive for select
  using (tutor_id in (select id from public.tutors where user_id = auth.uid())
         or exists (select 1 from public.tutors t where t.id = group_classes.tutor_id and t.verification_status = 'approved')
         or public.is_admin());

-- 2.
drop policy if exists "Teachers manage own classes" on public.classes;
create policy "Teachers manage own classes" on public.classes for select using (auth.uid() = teacher_id);
drop policy if exists "Teachers change own classes" on public.classes;
create policy "Teachers change own classes" on public.classes for update using (auth.uid() = teacher_id) with check (auth.uid() = teacher_id);
drop policy if exists "Teachers delete own classes" on public.classes;
create policy "Teachers delete own classes" on public.classes for delete using (auth.uid() = teacher_id);

-- 3.
create table if not exists public.class_join_attempts (
  id bigserial primary key,
  user_id uuid not null,
  ok boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists class_join_attempts_user on public.class_join_attempts (user_id, created_at desc);
alter table public.class_join_attempts enable row level security;
revoke all on public.class_join_attempts from anon, authenticated;

create or replace function public.join_class(p_code text)
returns uuid
language plpgsql security definer set search_path = public as $$
declare
  v_class uuid;
begin
  if auth.uid() is null then raise exception 'Sign in first'; end if;
  if exists (select 1 from children ch where ch.parent_id = auth.uid()) then
    raise exception 'A parent account cannot join a class: it holds your children''s progress';
  end if;
  if (select count(*) from class_join_attempts a where a.user_id = auth.uid() and not a.ok and a.created_at > now() - interval '1 hour') >= 10 then
    raise exception 'Too many wrong codes. Try again in an hour, or ask your teacher for the code.';
  end if;

  select c.id into v_class from classes c where c.join_code = upper(p_code);
  insert into class_join_attempts (user_id, ok) values (auth.uid(), v_class is not null);
  -- A wrong code answers null rather than an error, so the attempt above is kept (an error would roll it back);
  -- the page says "Invalid class code" when nothing comes back.
  if v_class is null then
    return null;
  end if;

  insert into class_members (class_id, student_id)
  values (v_class, auth.uid())
  on conflict (class_id, student_id) do nothing;

  return v_class;
end;
$$;
grant execute on function public.join_class(text) to authenticated;

-- 4.
drop policy if exists "rocket log: author corrects" on public.rocket_log;
create policy "rocket log: author corrects" on public.rocket_log
  for update using (created_by = auth.uid())
  with check (created_by = auth.uid() and (public.rocket_is_family(team_id) or public.rocket_is_staff(team_id) or public.is_admin()));
