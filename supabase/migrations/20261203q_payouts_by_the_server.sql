-- ============================================================================
-- Tutor payouts are marked by the server, and only money that was kept is owed (3 Dec 2026, a read of the money paths).
--
-- 1. payments.refunded_at / refund_note: a refunded payment stays on record but is never owed to a tutor. The same on
--    group_class_enrollments. (The status column's allowed values are not in the repository, so a column, not a status.)
-- 2. Group-class money is paid out too: group_class_enrollments get payout_status / payout_date / payout_reference, and
--    group_class_earnings() lists paid places (admin: every tutor; a tutor: their own classes), leaving out refunded
--    places, cancelled places and cancelled classes. The amount column stays closed to browsers (20261203o).
-- 3. mark_payout_paid(p_ids, p_ref, p_enrolment_ids): admin only (is_admin()). Marks completed, unrefunded, unpaid lesson
--    payments whose booking is not cancelled, and paid group places, with the payout reference. Returns how many.
-- 4. Browsers can no longer UPDATE payments: "Mark Paid" used to write payout_status straight from the admin page, and the
--    same grant let any signed-in user try. Nothing else in the app updates payments.
-- Safe to run twice.
-- ============================================================================

-- 1, 2 -----------------------------------------------------------------------
alter table public.payments add column if not exists refunded_at      timestamptz;
alter table public.payments add column if not exists refund_note      text;
alter table public.payments add column if not exists payout_status    text;
alter table public.payments add column if not exists payout_date      timestamptz;
alter table public.payments add column if not exists payout_reference text;

alter table public.group_class_enrollments add column if not exists refunded_at      timestamptz;
alter table public.group_class_enrollments add column if not exists refund_note      text;
alter table public.group_class_enrollments add column if not exists payout_status    text;
alter table public.group_class_enrollments add column if not exists payout_date      timestamptz;
alter table public.group_class_enrollments add column if not exists payout_reference text;

create or replace function public.group_class_earnings()
returns table (enrolment_id uuid, group_class_id uuid, tutor_id uuid, title text, lesson_date date,
               amount_paid numeric, payout_status text, payout_date timestamptz, created_at timestamptz)
language sql stable security definer set search_path = public as $$
  select e.id, c.id, c.tutor_id, c.title, c.lesson_date, e.amount_paid, e.payout_status, e.payout_date, e.created_at
    from public.group_class_enrollments e
    join public.group_classes c on c.id = e.group_class_id
   where coalesce(e.amount_paid, 0) > 0
     and e.refunded_at is null
     and coalesce(e.status, 'enrolled') <> 'cancelled'
     and coalesce(c.status, 'open') <> 'cancelled'
     and (public.is_admin()
          or exists (select 1 from public.tutors t where t.id = c.tutor_id and (t.id = auth.uid() or t.user_id = auth.uid())))
   order by e.created_at desc;
$$;
revoke all on function public.group_class_earnings() from public, anon;
grant execute on function public.group_class_earnings() to authenticated;

-- 3 --------------------------------------------------------------------------
create or replace function public.mark_payout_paid(p_ids uuid[], p_ref text, p_enrolment_ids uuid[] default '{}')
returns integer language plpgsql security definer set search_path = public as $$
declare n1 integer := 0; n2 integer := 0;
begin
  if not public.is_admin() then
    raise exception 'Only an admin can mark a payout paid.' using errcode = '42501';
  end if;
  update public.payments p
     set payout_status = 'paid', payout_date = now(), payout_reference = nullif(trim(coalesce(p_ref, '')), '')
   where p.id = any(coalesce(p_ids, '{}'))
     and p.status = 'completed'
     and p.refunded_at is null
     and p.payout_status is distinct from 'paid'
     and not exists (select 1 from public.bookings b where b.id = p.booking_id and b.status = 'cancelled');
  get diagnostics n1 = row_count;
  update public.group_class_enrollments e
     set payout_status = 'paid', payout_date = now(), payout_reference = nullif(trim(coalesce(p_ref, '')), '')
   where e.id = any(coalesce(p_enrolment_ids, '{}'))
     and coalesce(e.amount_paid, 0) > 0
     and e.refunded_at is null
     and e.payout_status is distinct from 'paid';
  get diagnostics n2 = row_count;
  return n1 + n2;
end $$;
revoke all on function public.mark_payout_paid(uuid[], text, uuid[]) from public, anon;
grant execute on function public.mark_payout_paid(uuid[], text, uuid[]) to authenticated;

-- 4 --------------------------------------------------------------------------
revoke update on public.payments from anon, authenticated;

-- Check (counts only).
select (select count(*) from public.payments where status = 'completed' and refunded_at is null
           and payout_status is distinct from 'paid') as lesson_payments_owed,
       (select count(*) from public.payments p join public.bookings b on b.id = p.booking_id
         where p.status = 'completed' and b.status = 'cancelled') as paid_lessons_cancelled,
       (select count(*) from public.group_class_enrollments where coalesce(amount_paid, 0) > 0
           and payout_status is distinct from 'paid') as class_places_owed;
