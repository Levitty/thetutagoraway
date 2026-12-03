-- ============================================================================
-- Bookings: no clash, no past starts, and a lesson completes only once it has happened (3 Dec 2026, booking review).
--
-- 1. prevent_double_booking() (20261003) compared exact start times only, so a 10:30 hour could be booked over a
--    10:00 hour, and two checkouts at the same moment could both pass. It now takes a lock per tutor and day, compares
--    time ranges ([start, start + length) overlap), refuses a start that has already passed in Kenya, and refuses a
--    30-minute lesson with a tutor who does not offer them. It also runs when a booking becomes 'confirmed', so a
--    payment for a time another family has since paid for is refused (verify-payment keeps that money for a refund).
--    The 30-minute check runs only for a new booking or a changed length, so a tutor who stops offering 30 minutes
--    never blocks the payment for a 30-minute lesson already booked. A family's own unpaid checkout (a second try at
--    the same time) does not block them. The trigger is now zz_bookings_no_double_booking (the old name is dropped):
--    triggers run in name order, so it runs after protect_booking_status and checks the row as that leaves it.
-- 2. taken_slots() also returns each lesson's length, so the booking pages hide every start that would overlap.
-- 3. protect_booking_status() (20261203p): a browser may move confirmed -> completed only once half the lesson has
--    passed (Kenya time). Leaving the room early, or a tutor alone in the room before the start, never completes it.
--    A browser also cannot move a booking's date or start time (there is no reschedule; a family books again).
-- Safe to run twice.
-- ============================================================================

-- 1 --------------------------------------------------------------------------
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

-- Named zz_ so it runs after protect_booking_status (same-event BEFORE triggers run in name order).
drop trigger if exists bookings_no_double_booking on public.bookings;
drop trigger if exists zz_bookings_no_double_booking on public.bookings;
create trigger zz_bookings_no_double_booking
  before insert or update of status, lesson_date, start_time, duration_minutes, tutor_id on public.bookings
  for each row execute function public.prevent_double_booking();

-- 2 --------------------------------------------------------------------------
-- The return type changes (a length column), so the old function is dropped first. Dates, times and lengths only,
-- never who booked.
drop function if exists public.taken_slots(text, date, date);
create function public.taken_slots(p_tutor text, p_from date, p_to date)
returns table (lesson_date date, start_time time, duration_minutes integer)
language sql
stable
security definer
set search_path = public
as $$
  select b.lesson_date::date, left(b.start_time::text, 5)::time, coalesce(b.duration_minutes, 60)
  from public.bookings b
  where b.tutor_id::text = p_tutor
    and b.lesson_date::date between p_from and p_to
    and (b.status in ('confirmed', 'completed')
         or (b.status = 'pending' and b.created_at > now() - interval '20 minutes'));
$$;
grant execute on function public.taken_slots(text, date, date) to anon, authenticated;

-- 3 --------------------------------------------------------------------------
-- protect_booking_status() from 20261203p, with the completion time added.
create or replace function public.protect_booking_status() returns trigger language plpgsql set search_path = public as $$
declare v_rate numeric;
begin
  -- The price is the tutor's rate for the lesson's length when it is booked. Set for every new booking a browser
  -- makes (whatever it sent) and for any other insert that did not name one.
  if tg_op = 'INSERT' and (new.price is null or (current_user in ('authenticated', 'anon') and not public.is_admin())) then
    v_rate := public.tutor_rate(new.tutor_id);
    new.price := case when coalesce(v_rate, 0) > 0 then round(v_rate * coalesce(new.duration_minutes, 60) / 60.0) end;
  end if;
  if current_user in ('authenticated', 'anon') and not public.is_admin() then
    -- The people on a booking never change from the browser (swapping the tutor or the student on a confirmed booking
    -- opened another person's whole profile). Nor does its price or length once made.
    if tg_op = 'UPDATE' and (new.student_id is distinct from old.student_id or new.tutor_id is distinct from old.tutor_id) then
      raise exception 'A booking keeps its tutor and family. Make a new booking instead.' using errcode = '42501';
    end if;
    if tg_op = 'UPDATE' then
      new.price := old.price;
      new.duration_minutes := old.duration_minutes;
      -- Nor its date or start time: there is no reschedule, and a moved lesson skipped the payment's slot check.
      new.lesson_date := old.lesson_date;
      new.start_time := old.start_time;
    end if;
    if tg_op = 'INSERT' then
      new.status := 'pending';
    elsif new.status is distinct from old.status
      and not ((old.status = 'confirmed' and new.status = 'completed'
                -- Completed only once half the lesson has passed, Kenya time.
                and (now() at time zone 'Africa/Nairobi')
                    >= old.lesson_date::date + left(old.start_time::text, 5)::time
                       + make_interval(mins => coalesce(old.duration_minutes, 60)) / 2)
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

-- Check (counts only): paid lessons that overlap another paid lesson with the same tutor, and lessons marked
-- completed before half their time had passed.
select
  (select count(*) from public.bookings a join public.bookings b
      on a.tutor_id = b.tutor_id and a.lesson_date::date = b.lesson_date::date and a.id < b.id
     and a.status in ('confirmed', 'completed') and b.status in ('confirmed', 'completed')
     and left(a.start_time::text, 5)::time < left(b.start_time::text, 5)::time + make_interval(mins => coalesce(b.duration_minutes, 60))
     and left(b.start_time::text, 5)::time < left(a.start_time::text, 5)::time + make_interval(mins => coalesce(a.duration_minutes, 60))
  ) as overlapping_paid_lessons,
  (select count(*) from public.bookings
    where status = 'completed'
      and (lesson_date::date + left(start_time::text, 5)::time) > (now() at time zone 'Africa/Nairobi')) as completed_before_start;
