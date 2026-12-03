-- ============================================================================
-- Rocket Challenge: who joins, the team code, and what a family sees of the other family (3 Dec 2026).
--
-- 1. rocket_join_team refuses anonymous sign-ins (a throwaway session could take a seat beside a child).
-- 2. A learner joins as a child on the family's account, always. The old "own login" path trusted
--    profiles.role = 'student', which every user writes on their own row: any adult could set it and take the
--    open seat. Nothing the server owns marks an account as a learner's own (role is self-chosen; a child's
--    tablet is anonymous), so the path is closed: the parent adds the learner as a child and joins with them.
--    Seats already taken through it stay.
-- 3. New team codes: R + 8 characters from 31 (no 0/O, 1/I/L), from gen_random_bytes (horeb_random_code,
--    20261203j). Codes already given out keep working.
-- 4. A family reads the other family's learner through rocket_team_members: id, team, label, first name, grade,
--    whether it is their own; never the other account's id, who consented, or a deletion note. Teachers read it
--    the same way. rocket_members itself is read only by the account that holds the seat and the organiser.
-- Needs 20261203j (horeb_random_code). Safe to run twice.
-- ============================================================================

create or replace function public.rocket_join_team(p_code text, p_child uuid, p_grade int, p_consent boolean)
returns uuid
language plpgsql security definer set search_path = public as $$
declare
  v_team  uuid;
  v_name  text;
  v_label text;
  v_id    uuid;
begin
  if auth.uid() is null then raise exception 'Sign in first'; end if;
  if coalesce(auth.jwt() ->> 'is_anonymous', 'false') = 'true' then
    raise exception 'A parent or guardian joins with their own account';
  end if;
  if p_consent is distinct from true then
    raise exception 'A parent or guardian must agree before a learner joins';
  end if;
  if p_grade is null or p_grade < 6 or p_grade > 9 then
    raise exception 'The challenge is for Grades 6 to 9';
  end if;
  if p_child is null then
    raise exception 'Add the learner as a child on your account first, then join with them';
  end if;

  if not exists (select 1 from rocket_join_attempts a where a.account_id = auth.uid() and a.code = upper(trim(p_code))
                  and a.ok and a.at > now() - interval '15 minutes') then
    raise exception 'Check the team code first';
  end if;
  select t.id into v_team from rocket_teams t where t.join_code = upper(trim(p_code));
  if v_team is null then raise exception 'That team code is not right'; end if;

  select split_part(trim(c.name), ' ', 1) into v_name from children c where c.id = p_child and c.parent_id = auth.uid();
  if v_name is null then raise exception 'That child is not on your account'; end if;

  select m.id into v_id from rocket_members m
   where m.team_id = v_team and m.account_id = auth.uid() and m.child_id = p_child;
  if v_id is not null then return v_team; end if;

  if exists (
    select 1 from rocket_members m join rocket_teams t on t.id = m.team_id
     where t.challenge_id = (select challenge_id from rocket_teams where id = v_team)
       and m.account_id = auth.uid() and m.child_id = p_child
  ) then
    raise exception 'This learner is already on a team';
  end if;

  perform 1 from rocket_teams where id = v_team for update;
  select case
           when not exists (select 1 from rocket_members where team_id = v_team and label = 'A') then 'A'
           when not exists (select 1 from rocket_members where team_id = v_team and label = 'B') then 'B'
         end into v_label;
  if v_label is null then raise exception 'This team already has two learners'; end if;

  insert into rocket_members (team_id, label, account_id, child_id, first_name, grade, consent_at, consent_by, consent_version)
  values (v_team, v_label, auth.uid(), p_child, v_name, p_grade, now(), auth.uid(), 'rocket-2026-v1');
  return v_team;
end;
$$;
revoke all on function public.rocket_join_team(text, uuid, int, boolean) from public, anon;
grant execute on function public.rocket_join_team(text, uuid, int, boolean) to authenticated;

create or replace function public.rocket_create_team(p_school uuid, p_name text, p_teacher uuid default null)
returns table (id uuid, join_code text)
language plpgsql security definer set search_path = public as $$
declare v_code text; v_id uuid; v_challenge uuid;
begin
  if not public.is_admin() then raise exception 'Organiser only'; end if;
  select s.challenge_id into v_challenge from rocket_schools s where s.id = p_school;
  if v_challenge is null then raise exception 'No such school'; end if;
  loop
    v_code := 'R' || public.horeb_random_code(8);
    begin
      insert into rocket_teams (challenge_id, school_id, name, join_code, teacher_id)
      values (v_challenge, p_school, trim(p_name), v_code, p_teacher)
      returning rocket_teams.id into v_id;
      exit;
    exception when unique_violation then
    end;
  end loop;
  return query select v_id, v_code;
end;
$$;
revoke all on function public.rocket_create_team(uuid, text, uuid) from public, anon;
grant execute on function public.rocket_create_team(uuid, text, uuid) to authenticated;

-- 4. ------------------------------------------------------------------------
-- Runs as its owner (not security_invoker), so it reads past rocket_members' narrowed rule, and filters itself.
create or replace view public.rocket_team_members as
  select m.id, m.team_id, m.label, m.first_name, m.grade, m.created_at,
         (m.account_id = auth.uid()) as is_mine,
         case when m.account_id = auth.uid() then m.child_id end as child_id,
         case when m.account_id = auth.uid() or public.rocket_is_staff(m.team_id) or public.is_admin()
              then m.deletion_requested_at end as deletion_requested_at,
         case when m.account_id = auth.uid() then m.consent_at end as consent_at
    from public.rocket_members m
   where auth.uid() is not null and public.rocket_can_read(m.team_id);
revoke all on public.rocket_team_members from public, anon;
grant select on public.rocket_team_members to authenticated;

drop policy if exists "rocket members: read" on public.rocket_members;
create policy "rocket members: read" on public.rocket_members
  for select using (account_id = auth.uid() or public.is_admin());

-- Check (counts only): seats taken without a child (the closed path), and team codes shorter than the new kind.
select
  (select count(*) from public.rocket_members where child_id is null) as seats_without_child,
  (select count(*) from public.rocket_teams where length(join_code) < 9) as short_team_codes,
  (select count(*) from pg_views where schemaname = 'public' and viewname = 'rocket_team_members') as members_view;
