-- ============================================================================
-- A payment is applied once, at the price booked, or kept for a person (3 Dec 2026, a read of the money paths).
--
-- 1. unapplied_payments: money Paystack took that could not be applied (class full or closed, booking not the payer's,
--    a lesson paid twice, paid less than the price, no price). verify-payment, verify-subscription and paystack-webhook
--    write here with the service role. No browser access; admins read it (count on the admin payouts screen).
-- 2. One completed payment per booking (partial unique index). If two already exist, a NOTICE says so and the rest runs.
-- 3. bookings.price: the lesson price is set by the database when the booking is made (the tutor's rate x length), and a
--    browser cannot change it. verify-payment checks the payment against it, not the tutor's rate on the day of payment.
--    Existing bookings without a price get today's rate (what was checked before).
-- 4. extend_pass(): a pass is extended in one statement, pro_until = greatest(pro_until, now()) + days, so two payments
--    at once both count. Service role only.
-- Safe to run twice.
-- ============================================================================

-- 1 --------------------------------------------------------------------------
create table if not exists public.unapplied_payments (
  id          uuid primary key default gen_random_uuid(),
  reference   text not null unique,
  user_id     uuid,
  amount      numeric,
  currency    text,
  reason      text not null,
  created_at  timestamptz not null default now(),
  resolved_at timestamptz,
  note        text
);
alter table public.unapplied_payments enable row level security;
revoke all on public.unapplied_payments from anon, authenticated;
grant select on public.unapplied_payments to authenticated;
drop policy if exists "Admin reads unapplied payments" on public.unapplied_payments;
create policy "Admin reads unapplied payments" on public.unapplied_payments
  for select to authenticated using ( public.is_admin() );

-- 2 --------------------------------------------------------------------------
do $$
begin
  begin
    create unique index if not exists payments_one_completed_per_booking
      on public.payments (booking_id) where status = 'completed' and booking_id is not null;
  exception when unique_violation then
    raise notice 'payments: a booking already has two completed payments; index not made';
  end;
end $$;

-- 3 --------------------------------------------------------------------------
alter table public.bookings add column if not exists price numeric;

update public.bookings b
   set price = round(t.hourly_rate * coalesce(b.duration_minutes, 60) / 60.0)
  from public.tutors t
 where t.id = b.tutor_id and b.price is null and coalesce(t.hourly_rate, 0) > 0;

-- A tutor's hourly rate, for the booking trigger: the trigger runs as the browser user, and since 20261203m that user
-- cannot read another tutor's row, so the rate came back empty and every new lesson had no price (second pass, 3 Dec).
create or replace function public.tutor_rate(p_tutor uuid) returns numeric
language sql stable security definer set search_path = public as $$
  select hourly_rate from public.tutors where id = p_tutor
$$;
revoke all on function public.tutor_rate(uuid) from public;
grant execute on function public.tutor_rate(uuid) to authenticated, service_role;

-- protect_booking_status() from 20261203o, with the price added.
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
      -- Nor its date or start time: there is no reschedule (20261203r keeps this).
      new.lesson_date := old.lesson_date;
      new.start_time := old.start_time;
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

-- 4 --------------------------------------------------------------------------
create or replace function public.extend_pass(p_user uuid, p_days integer, p_plan text)
returns timestamptz language sql security definer set search_path = public as $$
  insert into public.subscriptions as s (user_id, pro_until, plan, updated_at)
  values (p_user, now() + make_interval(days => p_days), p_plan, now())
  on conflict (user_id) do update
     set pro_until  = greatest(coalesce(s.pro_until, now()), now()) + make_interval(days => p_days),
         plan       = excluded.plan,
         updated_at = now()
  returning pro_until;
$$;
revoke all on function public.extend_pass(uuid, integer, text) from public, anon, authenticated;
grant execute on function public.extend_pass(uuid, integer, text) to service_role;

-- Check (counts only).
select (select count(*) from public.unapplied_payments where resolved_at is null) as unapplied_open,
       (select count(*) from public.bookings where price is null and status in ('pending', 'confirmed')) as open_bookings_without_price,
       (select count(*) from (select booking_id from public.payments where status = 'completed' and booking_id is not null
                              group by booking_id having count(*) > 1) d) as bookings_paid_twice;
