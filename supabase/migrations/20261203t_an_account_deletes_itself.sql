-- ============================================================================
-- An account deletes itself, and the weekly-report number is the parent's (3 Dec 2026, a read of HOREB's family side).
--
-- 1. Payments survive an account's deletion. The delete-account edge function cuts payments.student_id and then
--    deletes the sign-in (auth.admin.deleteUser), so every row that references it cascades. A payment must never go
--    with it and must never stop it: every foreign key out of public.payments (to auth.users, profiles, bookings,
--    tutors or children) becomes ON DELETE SET NULL, and its columns may be null. The money record stays, without
--    the person.
-- 2. report_settings: the app may write only parent_id, phone, channel, active and updated_at. last_test_at (the
--    one-test-a-day limit, 20261203c) and opted_in_at are the server's: a parent could reset the limit by writing
--    last_test_at = null and send unlimited paid SMS. No delete either (turning reports off is active = false; the
--    row goes with the account), since a delete and a fresh insert would also clear the limit.
-- 3. opted_in_at is the moment the parent agreed for THIS number: it is set on insert and again whenever the
--    phone changes (the app now asks for the agree tick on every new number). A code sent to the number and typed
--    back is the owner's decision and not built.
-- Safe to run twice. The last statement is a read-only check (counts and constraint names, no personal data).
-- ============================================================================

-- 1. Payments keep their rows when a person, a booking or a tutor is deleted.
do $$
declare
  r record;
  v_def text;
  v_col text;
begin
  if to_regclass('public.payments') is null then
    raise notice 'payments: no table, nothing to do';
    return;
  end if;
  for r in
    select c.conname, c.confrelid::regclass::text as target, c.confdeltype, c.conkey, c.convalidated,
           c.condeferrable, c.condeferred
      from pg_constraint c
     where c.conrelid = 'public.payments'::regclass and c.contype = 'f'
       and c.confrelid in (select x from (values (to_regclass('auth.users')), (to_regclass('public.profiles')),
                                                 (to_regclass('public.bookings')), (to_regclass('public.tutors')),
                                                 (to_regclass('public.children'))) v(x) where x is not null)
  loop
    -- Every column of the key may be null.
    for v_col in select a.attname from pg_attribute a
                  where a.attrelid = 'public.payments'::regclass and a.attnum = any(r.conkey) and a.attnotnull
    loop
      execute format('alter table public.payments alter column %I drop not null', v_col);
    end loop;
    if r.confdeltype <> 'n' then   -- n = SET NULL already
      v_def := pg_get_constraintdef((select oid from pg_constraint where conname = r.conname and conrelid = 'public.payments'::regclass));
      v_def := regexp_replace(v_def, '\s+NOT VALID', '', 'i');
      v_def := regexp_replace(v_def, '\s+ON DELETE\s+(CASCADE|RESTRICT|NO ACTION|SET NULL|SET DEFAULT)(\s*\([^)]*\))?', '', 'i');
      -- DEFERRABLE / INITIALLY must come after the ON DELETE clause: take them off and put them back from the catalogue.
      v_def := regexp_replace(v_def, '\s+(NOT\s+)?DEFERRABLE', '', 'gi');
      v_def := regexp_replace(v_def, '\s+INITIALLY\s+(DEFERRED|IMMEDIATE)', '', 'gi');
      execute format('alter table public.payments drop constraint %I', r.conname);
      -- A key that was NOT VALID stays so (old rows are not re-checked).
      execute format('alter table public.payments add constraint %I %s ON DELETE SET NULL%s%s', r.conname, v_def,
                     case when r.condeferrable then ' DEFERRABLE' || case when r.condeferred then ' INITIALLY DEFERRED' else ' INITIALLY IMMEDIATE' end
                          else '' end,
                     case when r.convalidated then '' else ' NOT VALID' end);
      raise notice 'payments: % (to %) is now ON DELETE SET NULL', r.conname, r.target;
    end if;
  end loop;
  -- The person's link is cut by delete-account even where no foreign key exists.
  if exists (select 1 from information_schema.columns
              where table_schema = 'public' and table_name = 'payments' and column_name = 'student_id' and is_nullable = 'NO') then
    alter table public.payments alter column student_id drop not null;
  end if;
end $$;

-- 2. and 3. report_settings: what the app may write, and when the parent agreed.
do $$
begin
  if to_regclass('public.report_settings') is null then
    raise notice 'report_settings: no table, nothing to do';
    return;
  end if;
  revoke all on public.report_settings from anon, authenticated;
  grant select on public.report_settings to authenticated;
  grant insert (parent_id, phone, channel, active, updated_at) on public.report_settings to authenticated;
  grant update (parent_id, phone, channel, active, updated_at) on public.report_settings to authenticated;
end $$;

create or replace function public.report_settings_opt_in() returns trigger
language plpgsql set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    new.opted_in_at := now();
  elsif new.phone is distinct from old.phone then
    -- A new number: the agreement is for this number, from now. TODO(owner): confirm the number with a code.
    new.opted_in_at := now();
  elsif current_user in ('authenticated', 'anon') then
    new.opted_in_at := old.opted_in_at;
  end if;
  if tg_op = 'UPDATE' and current_user in ('authenticated', 'anon') then
    new.last_test_at := old.last_test_at;   -- the column grant already refuses it; this keeps it if grants drift
  end if;
  return new;
end $$;

do $$
begin
  if to_regclass('public.report_settings') is not null then
    drop trigger if exists report_settings_opt_in on public.report_settings;
    create trigger report_settings_opt_in before insert or update on public.report_settings
      for each row execute function public.report_settings_opt_in();
  end if;
end $$;

-- Check (read only). What would still stop auth.admin.deleteUser: foreign keys to auth.users or public.profiles
-- that neither cascade nor set null. Each one named here refuses a delete while a row points at the person.
select c.conrelid::regclass::text as from_table,
       c.conname as constraint_name,
       c.confrelid::regclass::text as to_table,
       case c.confdeltype when 'a' then 'NO ACTION' when 'r' then 'RESTRICT' when 'd' then 'SET DEFAULT' end as on_delete
  from pg_constraint c
 where c.contype = 'f'
   and c.confrelid in (select x from (values (to_regclass('auth.users')), (to_regclass('public.profiles'))) v(x) where x is not null)
   and c.confdeltype not in ('c', 'n')
 order by 1, 2;
