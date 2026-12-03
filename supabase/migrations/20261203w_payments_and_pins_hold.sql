-- ============================================================================
-- Payments and PINs hold (3 Dec 2026, findings of a local attack test of HOREB's server code; not live).
--
--  1. enrol_paid_group_class() (from 20261203v): a cancelled place is taken back only by a NEW payment
--     (payment_reference is distinct from the one it was cancelled with) and only when it was not refunded.
--     Otherwise it answers 'already_used', which verify-payment and the webhook record as money for a person.
--     Before this, re-sending the old reference (or the webhook re-sending it) re-opened a cancelled, refunded place.
--  2. set_parent_pin(p_pin, p_old_pin default null): when a PIN is already set (or an old browser hash is still on
--     the account), changing it needs the current PIN or a sign-in within the last 5 minutes (the sign-in time of
--     the token's amr claim, else its iat). A wrong current PIN counts towards the same 5-in-15-minutes lock as
--     verify_parent_pin, so set_parent_pin cannot be used to try PINs. The one-argument call
--     set_parent_pin(p_pin => ...) keeps working: the old (text) function is replaced by this one, which answers
--     { ok, reason, locked_seconds }; a wrong current PIN is answered (not raised) so the try is counted.
--  3. prevent_double_booking() (from 20261203v): a new pending booking is refused with 'too_many_pending' when the
--     same account already holds two pending bookings made in the last 20 minutes.
--  4. progress_child_from_key() (from 20261203u) and the teacher policy on ai_tutor_progress (20261021) match a
--     child's id in a profile key in upper or lower case. An upper-case id slipped past both before.
--  5. parent_pin_status, set_parent_pin and verify_parent_pin: no execute for anon (Supabase grants functions in
--     public to anon directly, so revoking from PUBLIC alone left it). tutor_rate is left as it is: the app does
--     not call it, and only the booking trigger uses it.
-- Safe to run twice. The last statement is a read-only check (counts only).
-- ============================================================================

-- 1 ---------------------------------------------------------------------------
create or replace function public.enrol_paid_group_class(p_class uuid, p_student uuid, p_amount numeric, p_reference text)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_max    integer;
  v_status text;
  v_tutor  uuid;
  v_count  integer;
  v_id     uuid;
  v_old    record;
begin
  select max_students, status, tutor_id into v_max, v_status, v_tutor from public.group_classes where id = p_class for update;
  if v_status is null or v_status <> 'open' then
    raise exception 'class_not_open' using errcode = 'P0001';
  end if;
  if not public.tutor_is_approved(v_tutor) then
    raise exception 'class_not_open' using errcode = 'P0001', hint = 'The tutor of this class is not approved.';
  end if;
  -- A cancelled place for this learner: taken back only by a new payment, and only if it was not refunded.
  select e.id, e.payment_reference, e.refunded_at into v_old
    from public.group_class_enrollments e
   where e.group_class_id = p_class and e.student_id = p_student and e.status = 'cancelled'
   limit 1;
  if v_old.id is not null
     and (v_old.payment_reference is not distinct from p_reference or v_old.refunded_at is not null) then
    raise exception 'already_used' using errcode = 'P0001',
      hint = 'This place was cancelled with this payment, or refunded: a person must look at it.';
  end if;
  select count(*) into v_count from public.group_class_enrollments
   where group_class_id = p_class and coalesce(status, 'enrolled') <> 'cancelled';
  if v_count >= coalesce(v_max, 0) then
    raise exception 'class_full' using errcode = 'P0001';
  end if;
  if v_old.id is not null then
    update public.group_class_enrollments
       set status = 'enrolled', amount_paid = p_amount, payment_reference = p_reference
     where id = v_old.id
    returning id into v_id;
    return v_id;
  end if;
  insert into public.group_class_enrollments (group_class_id, student_id, amount_paid, payment_reference, status)
  values (p_class, p_student, p_amount, p_reference, 'enrolled')
  returning id into v_id;
  return v_id;
end;
$$;
revoke all on function public.enrol_paid_group_class(uuid, uuid, numeric, text) from public, anon, authenticated;
grant execute on function public.enrol_paid_group_class(uuid, uuid, numeric, text) to service_role;

-- 2 ---------------------------------------------------------------------------
drop function if exists public.set_parent_pin(text);
create or replace function public.set_parent_pin(p_pin text, p_old_pin text default null)
returns jsonb language plpgsql volatile security definer set search_path = public, extensions as $$
declare
  v_uid uuid := auth.uid();
  v_hash text;
  v_legacy text;
  v_signed_in bigint;
  v_fails int;
  v_ok boolean;
begin
  if v_uid is null or coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) then
    raise exception 'Sign in with your own account to set the PIN.' using errcode = '42501';
  end if;
  if p_pin is null or p_pin !~ '^[0-9]{4}$' then
    raise exception 'The PIN must be 4 digits.' using errcode = '22023';
  end if;

  perform pg_advisory_xact_lock(hashtext('parent_pin:' || v_uid::text));
  select pin_hash into v_hash from parent_pins where user_id = v_uid;
  select raw_user_meta_data ->> 'parent_pin_hash' into v_legacy from auth.users where id = v_uid;

  if v_hash is not null or v_legacy is not null then
    -- When the person signed in: the latest amr timestamp (kept across token refreshes), else the token's iat.
    select coalesce(
             (select max((a ->> 'timestamp')::bigint) from jsonb_array_elements(
                case when jsonb_typeof(auth.jwt() -> 'amr') = 'array' then auth.jwt() -> 'amr' else '[]'::jsonb end) a
               where (a ->> 'timestamp') ~ '^[0-9]+$'),
             case when (auth.jwt() ->> 'iat') ~ '^[0-9]+$' then (auth.jwt() ->> 'iat')::bigint end,
             0)
      into v_signed_in;
    if v_signed_in <= extract(epoch from now())::bigint - 300 then
      if p_old_pin is null then
        raise exception 'sign_in_again' using errcode = '42501',
          hint = 'Enter the current PIN, or sign out and sign in again to choose a new one.';
      end if;
      select count(*) into v_fails from parent_pin_attempts
       where user_id = v_uid and not ok and created_at > now() - interval '15 minutes';
      if v_fails >= 5 then
        raise exception 'pin_locked' using errcode = '42501', hint = 'Too many tries. Wait a few minutes.';
      end if;
      v_ok := p_old_pin ~ '^[0-9]{4}$' and (
                (v_hash is not null and extensions.crypt(p_old_pin, v_hash) = v_hash)
             or (v_hash is null and public.parent_pin_legacy_hash(v_uid, p_old_pin) = v_legacy));
      if not v_ok then
        -- Answered, not raised: an exception would roll this attempt back, and set_parent_pin would become a way to
        -- try PINs without the lock. Only the app that sends p_old_pin reads this answer.
        insert into parent_pin_attempts (user_id, ok) values (v_uid, false);
        return jsonb_build_object('ok', false, 'reason', 'wrong_old_pin',
          'locked_seconds', case when v_fails + 1 >= 5 then 900 else 0 end);
      end if;
    end if;
  end if;

  insert into parent_pins (user_id, pin_hash, updated_at)
  values (v_uid, extensions.crypt(p_pin, extensions.gen_salt('bf', 8)), now())
  on conflict (user_id) do update set pin_hash = excluded.pin_hash, updated_at = now();
  update auth.users set raw_user_meta_data = raw_user_meta_data - 'parent_pin_hash'
   where id = v_uid and raw_user_meta_data ? 'parent_pin_hash';
  delete from parent_pin_attempts where user_id = v_uid;
  return jsonb_build_object('ok', true);
end;
$$;
revoke all on function public.set_parent_pin(text, text) from public, anon;
grant execute on function public.set_parent_pin(text, text) to authenticated;

-- 3 ---------------------------------------------------------------------------
-- prevent_double_booking() from 20261203v, with the limit of two unpaid checkouts per account. The trigger
-- zz_bookings_no_double_booking (20261203v) already calls it.
create or replace function public.prevent_double_booking()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_start timestamp;
  v_end   timestamp;
  v_len   integer;
  v_offers_half text;
  v_has_hours boolean;
  v_inside boolean;
begin
  -- Nothing to check for a booking that holds no time. This runs after protect_booking_status (zz_ name), so a
  -- browser's insert is already 'pending', and a status, date, time or length a browser may not set is already undone.
  if tg_op = 'UPDATE' and new.status not in ('pending', 'confirmed') then
    return new;
  end if;
  if tg_op = 'UPDATE'
     and new.status = old.status
     and new.lesson_date is not distinct from old.lesson_date
     and new.start_time::text is not distinct from old.start_time::text
     and new.duration_minutes is not distinct from old.duration_minutes
     and new.tutor_id is not distinct from old.tutor_id then
    return new;
  end if;

  -- A new booking only with a tutor an admin has approved (a rejected or pending tutor was still bookable by id).
  if tg_op = 'INSERT' and not public.tutor_is_approved(new.tutor_id) then
    raise exception 'tutor_not_approved' using errcode = 'P0001',
      hint = 'This tutor is not taking bookings.';
  end if;

  -- A family holds at most two unpaid checkouts at a time (20261203w). Each pending booking holds its tutor's time for
  -- 20 minutes, so one account could otherwise hold a tutor's whole day without paying.
  if tg_op = 'INSERT' and new.status = 'pending' and new.student_id is not null then
    perform pg_advisory_xact_lock(hashtext('pending_bookings:' || new.student_id::text));
    if (select count(*) from public.bookings b
         where b.student_id = new.student_id
           and b.status = 'pending'
           and b.id is distinct from new.id
           and b.created_at > now() - interval '20 minutes') >= 2 then
      raise exception 'too_many_pending' using errcode = 'P0001',
        hint = 'You have two bookings waiting for payment. Pay for one or wait a few minutes, then try again.';
    end if;
  end if;

  -- One booking at a time per tutor and day: two checkouts at once wait for each other here.
  perform pg_advisory_xact_lock(hashtext(new.tutor_id::text || new.lesson_date::text));

  v_len := coalesce(new.duration_minutes, 60);
  v_start := new.lesson_date::date + left(new.start_time::text, 5)::time;
  v_end := v_start + make_interval(mins => v_len);

  -- A new time must still be ahead (Kenya time). Confirming an existing booking is not refused for this: the money
  -- has been paid and the lesson room decides what happens next.
  if (tg_op = 'INSERT'
      or new.lesson_date is distinct from old.lesson_date
      or new.start_time::text is distinct from old.start_time::text)
     and v_start < (now() at time zone 'Africa/Nairobi') then
    raise exception 'start_in_past' using errcode = 'P0001',
      hint = 'That time has already passed. Please pick a later time.';
  end if;

  -- 30 minutes only with a tutor who offers them. Read through to_jsonb so this works before 20261002 has run.
  if v_len = 30 and (tg_op = 'INSERT' or new.duration_minutes is distinct from old.duration_minutes) then
    select to_jsonb(t) ->> 'offers_30_min' into v_offers_half from public.tutors t where t.id = new.tutor_id;
    if coalesce(v_offers_half, 'false') <> 'true' then
      raise exception 'no_half_hour' using errcode = 'P0001',
        hint = 'This tutor teaches one-hour lessons only.';
    end if;
  end if;

  -- Inside the tutor's weekly hours for that weekday (0 = Sunday, as the app stores it). Only when the tutor has set
  -- hours; read through EXECUTE so this works where the availability table is missing.
  if tg_op = 'INSERT' and to_regclass('public.availability') is not null then
    execute $q$
      select exists (select 1 from public.availability a where a.tutor_id = $1),
             exists (select 1 from public.availability a
                      where a.tutor_id = $1
                        and a.day_of_week::int = extract(dow from $2)::int
                        and $2 + left(a.start_time::text, 5)::time <= $3
                        and $4 <= $2 + left(a.end_time::text, 5)::time)$q$
      into v_has_hours, v_inside
      using new.tutor_id, new.lesson_date::date, v_start, v_end;
    if v_has_hours and not v_inside then
      raise exception 'outside_hours' using errcode = 'P0001',
        hint = 'That time is outside this tutor''s hours. Please pick another time.';
    end if;
  end if;

  -- A paid (or completed) lesson always holds its time. A pending one holds it for 20 minutes (someone is paying),
  -- but only against new bookings, and only another family's: a payment is never refused because of another
  -- family's unpaid checkout, and a family trying again after an abandoned checkout is not blocked by their own.
  if exists (
    select 1 from public.bookings b
     where b.tutor_id = new.tutor_id
       and b.lesson_date::date = new.lesson_date::date
       and b.id is distinct from new.id
       and b.lesson_date::date + left(b.start_time::text, 5)::time < v_end
       and v_start < b.lesson_date::date + left(b.start_time::text, 5)::time + make_interval(mins => coalesce(b.duration_minutes, 60))
       and (b.status in ('confirmed', 'completed')
            or ((tg_op = 'INSERT' or new.status = 'pending') and b.status = 'pending'
                and b.created_at > now() - interval '20 minutes'
                and b.student_id is distinct from new.student_id))
  ) then
    raise exception 'slot_taken' using errcode = 'P0001',
      hint = 'This tutor was just booked at that time. Please pick another time.';
  end if;
  return new;
end;
$$;

-- 4 ---------------------------------------------------------------------------
create or replace function public.progress_child_from_key(p_key text) returns uuid
language sql immutable as $$
  select (regexp_match(p_key, '_c([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})', 'i'))[1]::uuid
$$;

-- Rows whose key names a child in upper case were not linked by 20261203u: link them now (same rule as there).
update public.ai_tutor_progress p
   set learner_id = public.progress_child_from_key(p.profile_key)
 where p.learner_id is null
   and public.progress_child_from_key(p.profile_key) is not null
   and exists (select 1 from public.children c
                where c.id = public.progress_child_from_key(p.profile_key) and c.parent_id = p.user_id);

drop policy if exists "Teachers read enrolled students progress" on public.ai_tutor_progress;
create policy "Teachers read enrolled students progress"
  on public.ai_tutor_progress for select
  using (
    ai_tutor_progress.learner_id is null
    and coalesce(ai_tutor_progress.profile_key, '') !~* '_c[0-9a-f]{8}-[0-9a-f]{4}-'
    and exists (
      select 1
        from class_members cm
        join classes c on c.id = cm.class_id
       where cm.student_id = ai_tutor_progress.user_id
         and c.teacher_id = auth.uid()
    )
  );

-- 5 ---------------------------------------------------------------------------
revoke execute on function public.parent_pin_status() from public, anon;
revoke execute on function public.verify_parent_pin(text) from public, anon;
grant execute on function public.parent_pin_status() to authenticated;
grant execute on function public.verify_parent_pin(text) to authenticated;

-- Check (read-only, counts only). All but the last should be 0.
--   pin_functions_anon_can_run          the three PIN functions anon may still execute;
--   one_arg_set_parent_pin_left         the old set_parent_pin(text) still there;
--   teacher_policy_case_sensitive       the teacher progress policy still matching child ids in lower case only;
--   progress_child_key_unlinked         progress rows whose key names one of the account's children but no learner;
--   refunded_places_not_cancelled       for the owner: places with a refund recorded that are not cancelled.
select
  (select count(*) from (values ('parent_pin_status()'), ('verify_parent_pin(text)'), ('set_parent_pin(text,text)')) f(sig)
     where has_function_privilege('anon', 'public.' || f.sig, 'execute')) as pin_functions_anon_can_run,
  (select count(*) from pg_proc where proname = 'set_parent_pin' and pronamespace = 'public'::regnamespace
     and pg_get_function_identity_arguments(oid) = 'p_pin text') as one_arg_set_parent_pin_left,
  (select count(*) from pg_policies where schemaname = 'public' and tablename = 'ai_tutor_progress'
     and policyname = 'Teachers read enrolled students progress' and coalesce(qual, '') not like '%~*%') as teacher_policy_case_sensitive,
  (select count(*) from public.ai_tutor_progress p
     where p.learner_id is null and public.progress_child_from_key(p.profile_key) is not null
       and exists (select 1 from public.children c where c.id = public.progress_child_from_key(p.profile_key)
                     and c.parent_id = p.user_id)) as progress_child_key_unlinked,
  (select count(*) from public.group_class_enrollments e
     where e.refunded_at is not null and coalesce(e.status, 'enrolled') <> 'cancelled') as refunded_places_not_cancelled;
