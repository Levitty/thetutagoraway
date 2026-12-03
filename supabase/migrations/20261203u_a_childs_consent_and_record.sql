-- ============================================================================
-- A child's record: the parent's consent, the child it belongs to, and how long it is kept
-- (3 Dec 2026, a read of HOREB's family side).
--
-- 1. Progress names its child. ai_tutor_progress.profile_key is "<parent>_c<child>[_<subject>]" for a child, but
--    learner_id was left null when progress was first written from loadProgress's push-back, so a child's row
--    looked like the parent's and did not go when the child was removed. A trigger fills learner_id from the
--    _c<uuid> part when it is null and refuses a learner_id that differs from it, or a child of another family.
--    Existing rows are filled in (only where the child is the owning parent's).
-- 2. Consent. children gains consent_by, consent_at and consent_text_version: who agreed, when, to which wording
--    (src/family/consent.js). Children added before today are filled in as consent_by = parent_id,
--    consent_at = created_at, version 'pre-2026-12': the parent added the child, but no wording was shown, so that
--    version marks "no recorded wording" rather than a consent anyone read. Every new child must carry all three
--    (a CHECK), consent_by must be the parent, and consent_at is the database's clock. The app cannot change them later.
-- 3. Retention. purge_child_learning_data() deletes the live tutor's notes older than 90 days, a learner_profile
--    untouched for 12 months and lesson_reports older than 12 months. pg_cron is already used here (20261004), so
--    it runs nightly at 03:37 UTC when pg_cron is installed.
-- 4. A removed child leaves nothing keyed to them: voice_tutor_usage.child_key (the profile key, which holds the
--    child's id) is cut back to the parent's part (split_part(child_key, '_c', 1)), so the cost rows stay with the
--    account for the caps and the bill but no longer name the child, and their answers in response_events, which
--    only set learner_id to null and stayed under the parent, are deleted. The app already told parents removing a
--    child deletes their practice (owner decision: that it deletes their answers is listed for him).
-- 5. A deleted composition keeps its safeguarding record: compositions are deleted by the parent, by removing the
--    child, or by deleting the account (cascade from auth.users). A safeguarding event that pointed at the
--    composition instead of keeping a copy (text_snapshot is null when source_id is set) would lose the child's
--    words, so a BEFORE DELETE trigger copies old.body into text_snapshot first.
--
-- UPLOAD ORDER: the new app (src/family/consent.js, which sends consent_by, consent_at and consent_text_version on
-- every children insert) must be uploaded with or before this migration. The old app sends none of them, and from
-- this migration on the database refuses a child without them.
-- Safe to run twice. The last statement is a read-only check (counts only).
-- ============================================================================

-- 1. Progress names its child --------------------------------------------------
create or replace function public.progress_child_from_key(p_key text) returns uuid
language sql immutable as $$
  select (regexp_match(p_key, '_c([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})'))[1]::uuid
$$;

create or replace function public.ai_tutor_progress_learner() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_child uuid := public.progress_child_from_key(new.profile_key);
begin
  if v_child is null then return new; end if;
  if new.learner_id is null then
    new.learner_id := v_child;
  elsif new.learner_id <> v_child then
    raise exception 'This progress belongs to another child.' using errcode = '42501';
  end if;
  if not exists (select 1 from children c where c.id = new.learner_id and c.parent_id = new.user_id) then
    raise exception 'Choose one of your own children.' using errcode = '42501';
  end if;
  return new;
end $$;

drop trigger if exists ai_tutor_progress_learner on public.ai_tutor_progress;
create trigger ai_tutor_progress_learner before insert or update of profile_key, learner_id, user_id on public.ai_tutor_progress
  for each row execute function public.ai_tutor_progress_learner();

update public.ai_tutor_progress p
   set learner_id = public.progress_child_from_key(p.profile_key)
 where p.learner_id is null
   and public.progress_child_from_key(p.profile_key) is not null
   and exists (select 1 from public.children c
                where c.id = public.progress_child_from_key(p.profile_key) and c.parent_id = p.user_id);

-- 2. Consent ----------------------------------------------------------------------
alter table public.children add column if not exists consent_by uuid;
alter table public.children add column if not exists consent_at timestamptz;
alter table public.children add column if not exists consent_text_version text;

update public.children
   set consent_by = parent_id,
       consent_at = coalesce(created_at, now()),
       consent_text_version = 'pre-2026-12'
 where consent_by is null or consent_at is null or consent_text_version is null;

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'children_consent_given' and conrelid = 'public.children'::regclass) then
    alter table public.children add constraint children_consent_given
      check (consent_by is not null and consent_at is not null and consent_text_version is not null);
  end if;
end $$;

create or replace function public.children_consent() returns trigger
language plpgsql set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    if new.consent_by is null or new.consent_text_version is null then
      raise exception 'A parent or guardian must agree before a child is added.' using errcode = '23514';
    end if;
    if new.consent_by is distinct from new.parent_id then
      raise exception 'Only the child''s own parent can agree for them.' using errcode = '42501';
    end if;
    if current_user in ('authenticated', 'anon') then
      new.consent_at := now();
    else
      new.consent_at := coalesce(new.consent_at, now());
    end if;
  elsif current_user in ('authenticated', 'anon') then
    new.consent_by := old.consent_by;
    new.consent_at := old.consent_at;
    new.consent_text_version := old.consent_text_version;
  end if;
  return new;
end $$;

drop trigger if exists children_consent on public.children;
create trigger children_consent before insert or update on public.children
  for each row execute function public.children_consent();

comment on column public.children.consent_text_version is
  'The wording the parent agreed to (src/family/consent.js). pre-2026-12: added before consent was recorded; no wording was shown.';

-- 3. Retention ------------------------------------------------------------------------
create or replace function public.purge_child_learning_data() returns table (notes_deleted bigint, profiles_deleted bigint, reports_deleted bigint)
language plpgsql security definer set search_path = public as $$
declare n1 bigint := 0; n2 bigint := 0; n3 bigint := 0;
begin
  if to_regclass('public.learner_session_notes') is not null then
    delete from learner_session_notes where created_at < now() - interval '90 days';
    get diagnostics n1 = row_count;
  end if;
  if to_regclass('public.learner_profile') is not null then
    delete from learner_profile where updated_at < now() - interval '12 months';
    get diagnostics n2 = row_count;
  end if;
  if to_regclass('public.lesson_reports') is not null then
    delete from lesson_reports where created_at < now() - interval '12 months';
    get diagnostics n3 = row_count;
  end if;
  return query select n1, n2, n3;
end $$;
revoke all on function public.purge_child_learning_data() from public, anon, authenticated;

do $$
begin
  if exists (select 1 from pg_extension where extname = 'pg_cron') then
    perform cron.unschedule(jobid) from cron.job where jobname = 'purge-child-learning-data';
    perform cron.schedule('purge-child-learning-data', '37 3 * * *', 'select public.purge_child_learning_data()');
  else
    raise notice 'pg_cron is not installed: purge_child_learning_data() is not scheduled';
  end if;
end $$;

-- 4. A removed child leaves nothing keyed to them -----------------------------------------
create or replace function public.forget_removed_child() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if to_regclass('public.voice_tutor_usage') is not null then
    update voice_tutor_usage set child_key = split_part(child_key, '_c', 1) where strpos(child_key, '_c' || old.id::text) > 0;
  end if;
  if to_regclass('public.response_events') is not null then
    delete from response_events where learner_id = old.id;
  end if;
  return old;
end $$;

drop trigger if exists forget_removed_child on public.children;
create trigger forget_removed_child before delete on public.children
  for each row execute function public.forget_removed_child();

-- 5. A deleted composition keeps its safeguarding record -------------------------------------
create or replace function public.compositions_keep_safeguarding_text() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if to_regclass('public.safeguarding_events') is not null then
    update safeguarding_events set text_snapshot = old.body
     where source_id = old.id and text_snapshot is null;
  end if;
  return old;
end $$;

do $$
begin
  if to_regclass('public.compositions') is not null then
    drop trigger if exists compositions_keep_safeguarding_text on public.compositions;
    create trigger compositions_keep_safeguarding_text before delete on public.compositions
      for each row execute function public.compositions_keep_safeguarding_text();
  end if;
  if to_regclass('public.safeguarding_events') is not null then
    comment on column public.safeguarding_events.text_snapshot is
      'The child''s text, kept when no composition row exists (allowance spent or marker failed), or copied from the composition when it is deleted (20261203u), so it is never lost.';
  end if;
end $$;

-- Check (read only, counts only).
select (select count(*) from public.children where consent_text_version = 'pre-2026-12') as children_consent_pre_2026_12,
       (select count(*) from public.children where consent_text_version <> 'pre-2026-12') as children_consent_recorded,
       (select count(*) from public.ai_tutor_progress
         where public.progress_child_from_key(profile_key) is not null and learner_id is null) as progress_rows_child_unnamed,
       (select count(*) from public.ai_tutor_progress
         where learner_id is not null and public.progress_child_from_key(profile_key) is distinct from learner_id) as progress_rows_key_mismatch;
