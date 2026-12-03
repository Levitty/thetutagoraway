-- ============================================================================
-- Bookings, payments and class enrolments hold (3 Dec 2026, a test of the access rules as a new account on a copy).
--
-- 1. A browser user could insert a booking already 'confirmed', or set their pending booking to 'confirmed', and a
--    confirmed booking opens the tutor's whole profile (email, phone) under 20261203l. Now, for a signed-in or anonymous
--    browser user who is not an admin: a new booking starts 'pending', and status only moves confirmed -> completed
--    (the lesson room's "end lesson") or pending/confirmed -> cancelled. Payment confirmation (verify-payment, service
--    role) and admins are unchanged. A booking may name only one of the booker's own children.
-- 2. The public key could read every group-class enrolment with its payment reference and amount (the open-class
--    count rule). Now the public sees only id and class (enough to count), signed-in users id, class, learner, status,
--    created_at; payment columns stay with the service role and admins' own functions.
-- 3. Payments are written by the server only: browser users cannot insert or delete payment rows.
-- Safe to run twice.
-- ============================================================================

create or replace function public.protect_booking_status() returns trigger language plpgsql set search_path = public as $$
begin
  if current_user in ('authenticated', 'anon') and not public.is_admin() then
    -- The people on a booking never change from the browser (second pass, 3 Dec: swapping the tutor or the student on
    -- a confirmed booking opened another person's whole profile).
    if tg_op = 'UPDATE' and (new.student_id is distinct from old.student_id or new.tutor_id is distinct from old.tutor_id) then
      raise exception 'A booking keeps its tutor and family. Make a new booking instead.' using errcode = '42501';
    end if;
    if tg_op = 'INSERT' then
      new.status := 'pending';
    elsif new.status is distinct from old.status
      and not ((old.status = 'confirmed' and new.status = 'completed')
            or (old.status in ('pending', 'confirmed') and new.status = 'cancelled')) then
      new.status := old.status;
    end if;
    if new.child_id is not null and (tg_op = 'INSERT' or new.child_id is distinct from old.child_id)
       and not exists (select 1 from public.children c where c.id = new.child_id and c.parent_id = auth.uid()) then
      raise exception 'Choose one of your own children for this lesson.' using errcode = '42501';
    end if;
  end if;
  return new;
end $$;
drop trigger if exists protect_booking_status on public.bookings;
create trigger protect_booking_status before insert or update on public.bookings
  for each row execute function public.protect_booking_status();

revoke select on public.group_class_enrollments from anon, authenticated;
grant select (id, group_class_id) on public.group_class_enrollments to anon;
grant select (id, group_class_id, student_id, status, created_at) on public.group_class_enrollments to authenticated;

revoke insert, delete on public.payments from anon, authenticated;

-- Check (counts only): bookings confirmed without a payment on record, which a browser could have set.
select count(*) as confirmed_without_payment
  from public.bookings b
 where b.status in ('confirmed', 'completed')
   and not exists (select 1 from public.payments p where p.booking_id = b.id);
