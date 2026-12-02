-- ============================================================================
-- 2 Dec 2026: child-safety and evidence fixes from a security read of HOREB. Safe to run twice.
--
-- 1. Evidence a family writes is its own practice only. response_events took any row whose student_id was the
--    caller: a parent could file 'school_exam' or 'school_homework' evidence with any school door and learner
--    reference, and Tuta's learner states and class rechecks reported the faked marks for another child.
--    A restrictive rule now requires, for every insert from the app: source practice or visual, no door, no
--    learner reference, and a learner_id (when given) that is a child of that family. School evidence is written
--    by the server (service role), which this does not touch.
-- 2. A school slip code cannot take a learner from the family already linked. "The latest link wins" let whoever
--    held a lost or photographed slip relink the learner to their own child and silently unlink the real family.
--    A reference already linked to another family is refused (the school issues a new slip if it changed hands).
-- 3. Rocket team codes are checked through rocket_join_check, which counts wrong codes (10 an hour per account)
--    and is required within 15 minutes before rocket_join_team; a joiner without a child must be a learner's own
--    account (any adult could take the open seat beside a child).
-- ============================================================================
begin;

-- 1. Evidence ----------------------------------------------------------------
drop policy if exists "Own practice only" on public.response_events;
create policy "Own practice only" on public.response_events as restrictive for insert to authenticated
  with check (
    coalesce(source, 'practice') in ('practice', 'visual')
    and door_id is null and learner_ref is null
    and (learner_id is null
         or exists (select 1 from public.children c where c.id = response_events.learner_id and c.parent_id::text = response_events.student_id::text))
  );

-- 2. School links: no silent takeover ----------------------------------------
create or replace function public.link_school_learner(p_child uuid, p_code text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_code text := upper(regexp_replace(coalesce(p_code, ''), '[^A-Za-z0-9]', '', 'g'));
  v_door public.school_doors%rowtype;
  v_ref text; v_chk text; v_tries int;
begin
  if auth.uid() is null then return jsonb_build_object('success', false, 'error', 'Sign in first.'); end if;
  if not exists (select 1 from public.children c where c.id = p_child and c.parent_id = auth.uid()) then
    return jsonb_build_object('success', false, 'error', 'Pick one of your own children.');
  end if;
  select count(*) into v_tries from public.school_link_attempts a where a.parent_id = auth.uid() and a.at > now() - interval '1 hour' and not a.ok;
  if v_tries >= 10 then return jsonb_build_object('success', false, 'error', 'Too many tries. Wait an hour, or ask the school for the slip again.'); end if;
  -- DOOR (2 to 6 letters) + REF (8) + CHECK (4), dashes optional.
  if length(v_code) < 14 or length(v_code) > 18 then
    insert into public.school_link_attempts (parent_id, ok) values (auth.uid(), false);
    return jsonb_build_object('success', false, 'error', 'That code is not complete. It looks like WSL-K7QM2XPA-H3RT.');
  end if;
  v_chk := right(v_code, 4); v_ref := left(right(v_code, 12), 8);
  select * into v_door from public.school_doors d where d.code = left(v_code, length(v_code) - 12) and d.active;
  if v_door.id is null or public.school_link_check(v_door.secret, v_door.code, v_ref) <> v_chk then
    insert into public.school_link_attempts (parent_id, ok) values (auth.uid(), false);
    return jsonb_build_object('success', false, 'error', 'That code does not match. Check it against the slip from the school.');
  end if;
  -- 2 Dec 2026: a learner already linked to another family is not taken by a second slip holder.
  if exists (select 1 from public.school_learner_links l where l.door_id = v_door.id and l.learner_ref = v_ref and l.parent_id <> auth.uid()) then
    insert into public.school_link_attempts (parent_id, ok) values (auth.uid(), false);
    return jsonb_build_object('success', false, 'error', 'This learner is already linked to another family. If that is wrong, ask the school for a new slip.');
  end if;
  insert into public.school_link_attempts (parent_id, ok) values (auth.uid(), true);
  -- One child per learner reference, one reference per child at a school (within this family).
  delete from public.school_learner_links l where l.door_id = v_door.id and (l.learner_ref = v_ref or l.child_id = p_child);
  insert into public.school_learner_links (door_id, learner_ref, parent_id, child_id) values (v_door.id, v_ref, auth.uid(), p_child);
  return jsonb_build_object('success', true, 'school', v_door.name);
end;
$$;

-- 3. Rocket joins -----------------------------------------------------------
create table if not exists public.rocket_join_attempts (
  account_id uuid not null,
  code       text not null,
  ok         boolean not null,
  at         timestamptz not null default now()
);
create index if not exists rocket_join_attempts_acct on public.rocket_join_attempts (account_id, at);
alter table public.rocket_join_attempts enable row level security;
revoke all on public.rocket_join_attempts from anon, authenticated;

create or replace function public.rocket_join_check(p_code text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_code text := upper(trim(coalesce(p_code, ''))); v_ok boolean;
begin
  if auth.uid() is null then return jsonb_build_object('success', false, 'error', 'Sign in first.'); end if;
  if (select count(*) from rocket_join_attempts a where a.account_id = auth.uid() and not a.ok and a.at > now() - interval '1 hour') >= 10 then
    return jsonb_build_object('success', false, 'error', 'Too many tries. Wait an hour, or ask the teacher for the code again.');
  end if;
  v_ok := exists (select 1 from rocket_teams t where t.join_code = v_code);
  insert into rocket_join_attempts (account_id, code, ok) values (auth.uid(), v_code, v_ok);
  return case when v_ok then jsonb_build_object('success', true) else jsonb_build_object('success', false, 'error', 'That team code is not right') end;
end;
$$;
revoke all on function public.rocket_join_check(text) from public, anon;
grant execute on function public.rocket_join_check(text) to authenticated;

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
  if p_consent is distinct from true then
    raise exception 'A parent or guardian must agree before a learner joins';
  end if;
  if p_grade is null or p_grade < 6 or p_grade > 9 then
    raise exception 'The challenge is for Grades 6 to 9';
  end if;

  -- 2 Dec 2026: the code must have been checked through rocket_join_check (which counts wrong codes and stops
  -- guessing) in the last 15 minutes; and a joiner with no child on the account must be a learner's own account.
  if not exists (select 1 from rocket_join_attempts a where a.account_id = auth.uid() and a.code = upper(trim(p_code))
                  and a.ok and a.at > now() - interval '15 minutes') then
    raise exception 'Check the team code first';
  end if;
  if p_child is null and coalesce((select p.role from profiles p where p.id = auth.uid()), '') <> 'student' then
    raise exception 'Join as one of the children on your account';
  end if;
  select t.id into v_team from rocket_teams t where t.join_code = upper(trim(p_code));
  if v_team is null then raise exception 'That team code is not right'; end if;

  if p_child is not null then
    select split_part(trim(c.name), ' ', 1) into v_name from children c where c.id = p_child and c.parent_id = auth.uid();
    if v_name is null then raise exception 'That child is not on your account'; end if;
  else
    select split_part(trim(coalesce(p.full_name, 'Learner')), ' ', 1) into v_name from profiles p where p.id = auth.uid();
    v_name := coalesce(v_name, 'Learner');
  end if;

  -- Already on this team: nothing to do.
  select m.id into v_id from rocket_members m
   where m.team_id = v_team and m.account_id = auth.uid()
     and coalesce(m.child_id, '00000000-0000-0000-0000-000000000000'::uuid) = coalesce(p_child, '00000000-0000-0000-0000-000000000000'::uuid);
  if v_id is not null then return v_team; end if;

  -- One team per learner in a challenge.
  if exists (
    select 1 from rocket_members m join rocket_teams t on t.id = m.team_id
     where t.challenge_id = (select challenge_id from rocket_teams where id = v_team)
       and m.account_id = auth.uid()
       and coalesce(m.child_id, '00000000-0000-0000-0000-000000000000'::uuid) = coalesce(p_child, '00000000-0000-0000-0000-000000000000'::uuid)
  ) then
    raise exception 'This learner is already on a team';
  end if;

  -- Lock the team row so two families joining at once cannot both take seat B.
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

commit;
