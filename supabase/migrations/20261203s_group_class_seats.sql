-- ============================================================================
-- Group classes: the last seat goes to one payment, and a class with paid places cannot be deleted (3 Dec 2026,
-- booking review).
--
-- 1. verify-payment and the Paystack webhook counted the seats and then inserted, so two payments at once could both
--    take the last seat. enrol_paid_group_class() locks the class row, counts places that are not cancelled, and
--    inserts, in one transaction. Called by the server (service role) only, after Paystack has confirmed the money.
-- 2. Deleting a class deleted its enrolments with it (on delete cascade), payment references and all, so the families
--    who paid lost the record of it. A class with paid places that are not cancelled can no longer be deleted; the
--    tutor closes or cancels it instead. Free classes and classes with no places delete as before.
--    Deleting a tutor deletes their classes (group_classes.tutor_id on delete cascade), so this also refuses to delete
--    a tutor who has a class with paid places: cancel those classes (and refund) first, then delete the tutor.
--    Deleting a learner is unchanged: their enrolments go with them (group_class_enrollments.student_id on delete
--    cascade), paid or not, so the class keeps no record of that learner's payment. unapplied_payments and
--    Paystack's own records still hold the money.
-- 3. A learner who cancelled a place and pays again gets that same row back (the table allows one row per class and
--    learner), with the new payment on it. Before, the cancelled row made the insert fail and the payment was
--    recorded as "already enrolled".
-- Safe to run twice.
-- ============================================================================

-- 1 --------------------------------------------------------------------------
create or replace function public.enrol_paid_group_class(p_class uuid, p_student uuid, p_amount numeric, p_reference text)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_max    integer;
  v_status text;
  v_count  integer;
  v_id     uuid;
begin
  select max_students, status into v_max, v_status from public.group_classes where id = p_class for update;
  if v_status is null or v_status <> 'open' then
    raise exception 'class_not_open' using errcode = 'P0001';
  end if;
  select count(*) into v_count from public.group_class_enrollments
   where group_class_id = p_class and coalesce(status, 'enrolled') <> 'cancelled';
  if v_count >= coalesce(v_max, 0) then
    raise exception 'class_full' using errcode = 'P0001';
  end if;
  -- A cancelled place for this learner is taken back with the new payment (3).
  update public.group_class_enrollments
     set status = 'enrolled', amount_paid = p_amount, payment_reference = p_reference
   where group_class_id = p_class and student_id = p_student and status = 'cancelled'
  returning id into v_id;
  if v_id is not null then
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

-- 2 --------------------------------------------------------------------------
create or replace function public.keep_paid_group_classes() returns trigger language plpgsql set search_path = public as $$
begin
  if exists (select 1 from public.group_class_enrollments e
              where e.group_class_id = old.id and coalesce(e.amount_paid, 0) > 0
                and coalesce(e.status, 'enrolled') <> 'cancelled') then
    raise exception 'class_has_paid_places' using errcode = 'P0001',
      hint = 'Families have paid for this class. Close or cancel it instead of deleting it.';
  end if;
  return old;
end $$;
drop trigger if exists keep_paid_group_classes on public.group_classes;
create trigger keep_paid_group_classes before delete on public.group_classes
  for each row execute function public.keep_paid_group_classes();

-- Check (counts only): open classes with more places taken than seats.
select count(*) as overfull_open_classes
  from public.group_classes g
 where g.status = 'open'
   and (select count(*) from public.group_class_enrollments e
         where e.group_class_id = g.id and coalesce(e.status, 'enrolled') <> 'cancelled') > g.max_students;
