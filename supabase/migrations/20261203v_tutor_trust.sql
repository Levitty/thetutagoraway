-- ============================================================================
-- The tutor side can be trusted: reviews, ratings, documents, bookings, messages and payouts
-- (3 Dec 2026, a review of HOREB's tutor side).
--
-- reviews, availability, messages, bookings and the storage rules were made in the dashboard and are not in this
-- repository, so every step checks the table is there (to_regclass) and the columns it touches.
--
--  1. Reviews. A browser may add a review only as itself, for its own booking, naming that booking's tutor, once the
--     lesson is completed or has ended (Kenya time); it cannot move a review to another booking, tutor or learner.
--     One review per booking: duplicates are removed first (the earliest is kept; the removed rows are copied into
--     reviews_duplicates_removed and counted in a NOTICE). protect_booking_status() (20261203r) also refuses a
--     booking with a tutor row that is the caller's own, so a tutor cannot book and then review themselves.
--  2. Ratings come from reviews. An AFTER trigger on reviews recounts tutors.rating and review_count (and
--     total_reviews where it exists) through a SECURITY DEFINER function. That function runs as its owner, not as
--     'authenticated', so protect_tutor_approval() lets its update through (it stops browser users only).
--     Every tutor is recounted once here, so a rating typed in from the browser is replaced by the reviews' average.
--  3. protect_tutor_approval() (20261203b): a browser cannot change rating, review_count, total_reviews,
--     lessons_completed, students_total or top_rated; a new tutor row starts with none (null / 0 / false). Columns
--     that are not on the live table are skipped.
--  4. Documents. id_document_url and credential_url must be paths in the caller's own folder (<uid>/...), or null;
--     a value already on the row may stay. Changing either on an approved tutor puts them back to pending
--     (unverified) for an admin to look at again.
--  5. tutor-documents bucket. The open read policy "Admins can read all tutor documents" (bucket only, no admin
--     check) is dropped, and any other SELECT policy whose condition is only the bucket (or the bucket and
--     auth.role() = 'authenticated'). Open policies for ALL commands, or on every bucket, are reported, not dropped.
--     Reading stays for a tutor's own folder and for admins. A tutor may delete files in their own folder, but not
--     the ID or certificate their tutor row still points to (the app removes the old files when a tutor applies
--     again, after saving the new ones). Rejected tutors' files are counted at the end, not deleted.
--  6. A booking can only be made with an approved tutor (prevent_double_booking), and a paid group place only in a
--     class of an approved tutor (enrol_paid_group_class, which answers 'class_not_open' so the server records the
--     money for a refund). Paid lessons already booked with a tutor who is no longer approved are NOT cancelled:
--     they are counted at the end.
--  7. A browser may cancel a paid (confirmed) lesson only before it starts (Kenya time).
--  8. Contact details are masked by the database on every new message and lesson chat line a browser user sends
--     (not the server or an admin), with the same rules as the app (src/contactFilter.js): chat and social links,
--     emails, handle-shaped @names, Kenyan phone numbers (not dates, times, decimals or sums), "call me on ...".
--     A tutor no longer reads a family's whole profile row (email, phone) after a paid
--     lesson: profile_row_visible() keeps the family -> tutor side only, and profile_cards() gives the tutor the
--     family's name and photo. The "lesson starting now" email the tutor's browser sent to the family stops (the
--     push and the in-app message stay).
--  9. A new booking must sit inside the tutor's weekly hours for that weekday (Kenya time), when the availability
--     table exists and the tutor has set any hours.
-- 10. mark_payout_paid() (20261203q): a lesson payment is marked paid only once the lesson has ended, and a group
--     place only when the place and its class are not cancelled (as group_class_earnings()).
--
-- UPLOAD ORDER: upload the new app with or after this migration. Its tutor screens read the family's name through
-- profile_cards() and the old app's tutor screens would show the family as "Student" after step 8.
-- Safe to run twice.
-- ============================================================================

begin;

-- 1 --------------------------------------------------------------------------
-- One review per booking. Duplicates are kept in a side table, then removed (the earliest stays).
do $$
declare
  n integer := 0;
  c record;
  v_cols text;
begin
  if to_regclass('public.reviews') is null then
    raise notice 'reviews: table not found, step 1 skipped';
    return;
  end if;
  if exists (select 1 from public.reviews where booking_id is not null group by booking_id having count(*) > 1) then
    if to_regclass('public.reviews_duplicates_removed') is null then
      execute 'create table public.reviews_duplicates_removed as select * from public.reviews where false';
      execute 'alter table public.reviews_duplicates_removed enable row level security';
    end if;
    -- A column reviews has gained since the side table was made is added to it, and the copy names its columns, so a
    -- later run still lines up.
    for c in
      select a.attname, format_type(a.atttypid, a.atttypmod) as typ
        from pg_attribute a
       where a.attrelid = 'public.reviews'::regclass and a.attnum > 0 and not a.attisdropped
         and not exists (select 1 from pg_attribute d
                          where d.attrelid = 'public.reviews_duplicates_removed'::regclass
                            and d.attname = a.attname and not d.attisdropped)
    loop
      execute format('alter table public.reviews_duplicates_removed add column %I %s', c.attname, c.typ);
    end loop;
    select string_agg(quote_ident(a.attname), ', ' order by a.attnum) into v_cols
      from pg_attribute a
     where a.attrelid = 'public.reviews'::regclass and a.attnum > 0 and not a.attisdropped;
    execute format($q$
      with ranked as (
        select ctid as rid, row_number() over (partition by booking_id order by created_at nulls last, ctid) as rn
          from public.reviews where booking_id is not null
      ), gone as (
        delete from public.reviews r using ranked where r.ctid = ranked.rid and ranked.rn > 1
        returning r.*
      )
      insert into public.reviews_duplicates_removed (%1$s) select %1$s from gone $q$, v_cols);
    get diagnostics n = row_count;
  end if;
  raise notice 'reviews: % duplicate review(s) removed (kept in reviews_duplicates_removed)', n;
  execute 'create unique index if not exists reviews_one_per_booking on public.reviews (booking_id)';
end $$;

-- Who may write a review.
create or replace function public.protect_review() returns trigger language plpgsql set search_path = public as $$
begin
  if current_user not in ('authenticated', 'anon') or public.is_admin() then
    return new;
  end if;
  if tg_op = 'UPDATE' then
    -- A review stays on its booking, its tutor and its writer.
    new.booking_id := old.booking_id;
    new.tutor_id := old.tutor_id;
    new.student_id := old.student_id;
    return new;
  end if;
  if new.student_id is distinct from auth.uid() then
    raise exception 'Write a review as yourself.' using errcode = '42501';
  end if;
  if not exists (
    select 1 from public.bookings b
     where b.id = new.booking_id
       and b.student_id = auth.uid()
       and b.tutor_id = new.tutor_id
       and (b.status = 'completed'
            or (b.status = 'confirmed'
                and b.lesson_date::date + left(b.start_time::text, 5)::time + make_interval(mins => coalesce(b.duration_minutes, 60))
                    <= (now() at time zone 'Africa/Nairobi')))
  ) then
    raise exception 'You can review a lesson you booked once it has happened.' using errcode = '42501';
  end if;
  return new;
end $$;

do $$
begin
  if to_regclass('public.reviews') is not null then
    execute 'drop trigger if exists protect_review on public.reviews';
    execute 'create trigger protect_review before insert or update on public.reviews
               for each row execute function public.protect_review()';
  end if;
end $$;

-- protect_booking_status() from 20261203r, with: no booking with your own tutor row (1), and a paid lesson is
-- cancelled from the browser only before it starts (7).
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
    -- A tutor never books themselves (a booking with yourself opened a review of yourself).
    if tg_op = 'INSERT' and exists (select 1 from public.tutors t where t.id = new.tutor_id and t.user_id = auth.uid()) then
      raise exception 'You cannot book a lesson with yourself.' using errcode = '42501';
    end if;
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
            or (old.status = 'pending' and new.status = 'cancelled')
            -- A paid lesson is cancelled from the browser only before it starts, Kenya time.
            or (old.status = 'confirmed' and new.status = 'cancelled'
                and (now() at time zone 'Africa/Nairobi') < old.lesson_date::date + left(old.start_time::text, 5)::time)) then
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

-- 2 --------------------------------------------------------------------------
-- recount_tutor_reviews(tutor): written from the columns the live tutors table has.
do $$
declare
  sets text[] := '{}';
  avg_expr text := '(select round(avg(r.rating)::numeric, 1) from public.reviews r where r.tutor_id = t.id)';
  cnt_expr text := '(select count(*) from public.reviews r where r.tutor_id = t.id)';
  nn boolean;
  diffs text[] := '{}';
  n_change integer;
begin
  if to_regclass('public.reviews') is null then
    raise notice 'reviews: table not found, step 2 skipped';
    return;
  end if;
  select a.attnotnull into nn from pg_attribute a
   where a.attrelid = 'public.tutors'::regclass and a.attname = 'rating' and not a.attisdropped;
  if nn is not null then
    sets := sets || format('rating = %s', case when nn then 'coalesce(' || avg_expr || ', 0)' else avg_expr end);
    diffs := diffs || format('t.rating is distinct from %s', case when nn then 'coalesce(' || avg_expr || ', 0)' else avg_expr end);
  end if;
  if exists (select 1 from pg_attribute where attrelid = 'public.tutors'::regclass and attname = 'review_count' and not attisdropped) then
    sets := sets || ('review_count = ' || cnt_expr);
    diffs := diffs || ('t.review_count is distinct from ' || cnt_expr);
  end if;
  if exists (select 1 from pg_attribute where attrelid = 'public.tutors'::regclass and attname = 'total_reviews' and not attisdropped) then
    sets := sets || ('total_reviews = ' || cnt_expr);
    diffs := diffs || ('t.total_reviews is distinct from ' || cnt_expr);
  end if;
  if cardinality(sets) = 0 then
    raise notice 'tutors: no rating or review count column, step 2 skipped';
    return;
  end if;
  execute format($f$
    create or replace function public.recount_tutor_reviews(p_tutor uuid) returns void
    language plpgsql security definer set search_path = public as $b$
    begin
      update public.tutors t set %s where t.id = p_tutor;
    end $b$ $f$, array_to_string(sets, ', '));
  execute 'revoke all on function public.recount_tutor_reviews(uuid) from public, anon, authenticated';

  execute $f$
    create or replace function public.reviews_recount() returns trigger
    language plpgsql security definer set search_path = public as $b$
    begin
      if tg_op in ('INSERT', 'UPDATE') then
        perform public.recount_tutor_reviews(new.tutor_id);
      end if;
      if tg_op = 'DELETE' or (tg_op = 'UPDATE' and old.tutor_id is distinct from new.tutor_id) then
        perform public.recount_tutor_reviews(old.tutor_id);
      end if;
      return null;
    end $b$ $f$;
  execute 'revoke all on function public.reviews_recount() from public, anon, authenticated';
  execute 'drop trigger if exists reviews_recount on public.reviews';
  execute 'create trigger reviews_recount after insert or update or delete on public.reviews
             for each row execute function public.reviews_recount()';
  -- Once now, for every tutor. How many change is counted first (the check 'tutors_rating_not_from_reviews' at the
  -- end, run before this file, gives the same number for the rating alone).
  execute format('select count(*) from public.tutors t where %s', array_to_string(diffs, ' or ')) into n_change;
  raise notice 'tutors: % tutor(s) get a new rating or review count from their reviews', n_change;
  perform public.recount_tutor_reviews(t.id) from public.tutors t;
end $$;

-- 3, 4 -----------------------------------------------------------------------
-- protect_tutor_approval() from 20261203b, with the counts (3) and the documents (4). The counts are set through
-- jsonb_populate_record, which skips any column the live table does not have.
create or replace function public.protect_tutor_approval()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  v_mine text := coalesce(auth.uid()::text, '') || '/';
  v_keep jsonb;
  v_start jsonb := '{"rating": null, "review_count": 0, "total_reviews": 0, "lessons_completed": 0, "students_total": 0, "top_rated": false}';
begin
  if current_user not in ('authenticated', 'anon') or public.is_admin() then
    return new;
  end if;
  if coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) then
    raise exception 'Sign in with your own account to apply as a tutor.' using errcode = '42501';
  end if;
  -- Documents are files in the tutor's own folder of tutor-documents (a value already on the row may stay).
  if new.id_document_url is not null and (tg_op = 'INSERT' or new.id_document_url is distinct from old.id_document_url)
     and left(new.id_document_url, length(v_mine)) <> v_mine then
    raise exception 'Upload your ID document again from the tutor form.' using errcode = '42501';
  end if;
  if new.credential_url is not null and (tg_op = 'INSERT' or new.credential_url is distinct from old.credential_url)
     and left(new.credential_url, length(v_mine)) <> v_mine then
    raise exception 'Upload your certificate again from the tutor form.' using errcode = '42501';
  end if;
  if tg_op = 'INSERT' then
    new.verification_status := 'pending';
    new.verified := false;
    new.rejection_reason := null;
    if exists (select 1 from pg_attribute where attrelid = 'public.tutors'::regclass and attname = 'rating' and attnotnull) then
      v_start := v_start || '{"rating": 0}';
    end if;
    new := jsonb_populate_record(new, v_start);
    return new;
  end if;
  if new.verification_status is distinct from old.verification_status and new.verification_status is distinct from 'pending' then
    new.verification_status := old.verification_status;
  end if;
  if new.verified is distinct from old.verified and new.verified is not false then
    new.verified := old.verified;
  end if;
  new.rejection_reason := old.rejection_reason;
  select coalesce(jsonb_object_agg(k, v), '{}'::jsonb) into v_keep
    from jsonb_each(to_jsonb(old)) as e(k, v)
   where k = any (array['rating', 'review_count', 'total_reviews', 'lessons_completed', 'students_total', 'top_rated']);
  new := jsonb_populate_record(new, v_keep);
  -- New documents on an approved tutor are looked at again.
  if old.verification_status = 'approved'
     and (new.id_document_url is distinct from old.id_document_url or new.credential_url is distinct from old.credential_url) then
    new.verification_status := 'pending';
    new.verified := false;
  end if;
  return new;
end;
$$;

drop trigger if exists protect_tutor_approval on public.tutors;
create trigger protect_tutor_approval
  before insert or update on public.tutors
  for each row execute function public.protect_tutor_approval();

-- 5 --------------------------------------------------------------------------
-- A rule is "open" when its condition, without spaces, brackets and ::text, is exactly one of:
--   bucket_id='tutor-documents'                                  (on the bucket, anyone it applies to)
--   bucket_id='tutor-documents' and auth.role()='authenticated'  (either order)
--   true  /  auth.role()='authenticated'                         (every bucket)
-- Open SELECT rules on tutor-documents are dropped, with "Admins can read all tutor documents" by name. Open rules
-- for ALL commands, and open rules on every bucket (they may be what serves a public bucket such as avatars), are
-- reported in a NOTICE and left for the owner. Rules with owner = auth.uid(), a folder check, is_admin() or a role
-- check of their own are left alone. The check 'open_document_read_rules' at the end counts the same rules.
create or replace function public.tutor_document_in_use(p_name text)
returns boolean language sql stable security definer set search_path = public as $$
  -- The caller's tutor row still points at this file (a path, or an older full link ending in it).
  select exists (
    select 1 from public.tutors t
     where t.user_id = auth.uid()
       and p_name is not null
       and (t.id_document_url = p_name or t.credential_url = p_name
            or right(coalesce(t.id_document_url, ''), length(p_name) + 17) = '/tutor-documents/' || p_name
            or right(coalesce(t.credential_url, ''), length(p_name) + 17) = '/tutor-documents/' || p_name));
$$;
revoke all on function public.tutor_document_in_use(text) from public, anon;
grant execute on function public.tutor_document_in_use(text) to authenticated;

do $$
declare p record;
begin
  if to_regclass('storage.objects') is null then
    raise notice 'storage.objects not found, step 5 skipped';
    return;
  end if;
  execute 'drop policy if exists "Admins can read all tutor documents" on storage.objects';
  for p in
    select policyname, cmd,
           lower(regexp_replace(replace(coalesce(qual, ''), '::text', ''), '[[:space:]()]', '', 'g')) as q
      from pg_policies
     where schemaname = 'storage' and tablename = 'objects' and cmd in ('SELECT', 'ALL')
  loop
    if p.q in ('bucket_id=''tutor-documents''',
               'bucket_id=''tutor-documents''andauth.role=''authenticated''',
               'auth.role=''authenticated''andbucket_id=''tutor-documents''') then
      if p.cmd = 'SELECT' then
        execute format('drop policy if exists %I on storage.objects', p.policyname);
        raise notice 'storage.objects: dropped open read rule %', p.policyname;
      else
        raise notice 'storage.objects: rule % (ALL) is open on tutor-documents, not dropped: the owner decides', p.policyname;
      end if;
    elsif p.q in ('true', 'auth.role=''authenticated''') then
      raise notice 'storage.objects: rule % (%) is open on every bucket, tutor-documents too; not dropped: the owner decides',
                   p.policyname, p.cmd;
    end if;
  end loop;
  -- What stays open to read: a tutor's own folder, and admins.
  execute 'drop policy if exists "Tutors read their own documents" on storage.objects';
  execute $p$create policy "Tutors read their own documents" on storage.objects for select to authenticated
             using (bucket_id = 'tutor-documents' and (storage.foldername(name))[1] = auth.uid()::text)$p$;
  execute 'drop policy if exists "Admins read all tutor documents" on storage.objects';
  execute $p$create policy "Admins read all tutor documents" on storage.objects for select to authenticated
             using (bucket_id = 'tutor-documents' and public.is_admin())$p$;
  -- A tutor deletes files in their own folder, except the ID and certificate their tutor row still points to.
  execute 'drop policy if exists "Tutors delete their own documents" on storage.objects';
  execute $p$create policy "Tutors delete their own documents" on storage.objects for delete to authenticated
             using (bucket_id = 'tutor-documents' and (storage.foldername(name))[1] = auth.uid()::text
                    and not public.tutor_document_in_use(name))$p$;
end $$;

-- 6, 9 -----------------------------------------------------------------------
-- prevent_double_booking() from 20261203r, with: an approved tutor only (6) and inside the tutor's hours (9),
-- both for a new booking.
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

drop trigger if exists bookings_no_double_booking on public.bookings;
drop trigger if exists zz_bookings_no_double_booking on public.bookings;
create trigger zz_bookings_no_double_booking
  before insert or update of status, lesson_date, start_time, duration_minutes, tutor_id on public.bookings
  for each row execute function public.prevent_double_booking();

-- enrol_paid_group_class() from 20261203s, with the tutor's approval checked (6). It answers 'class_not_open', which
-- verify-payment and the webhook already record as money to refund.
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
begin
  select max_students, status, tutor_id into v_max, v_status, v_tutor from public.group_classes where id = p_class for update;
  if v_status is null or v_status <> 'open' then
    raise exception 'class_not_open' using errcode = 'P0001';
  end if;
  if not public.tutor_is_approved(v_tutor) then
    raise exception 'class_not_open' using errcode = 'P0001', hint = 'The tutor of this class is not approved.';
  end if;
  select count(*) into v_count from public.group_class_enrollments
   where group_class_id = p_class and coalesce(status, 'enrolled') <> 'cancelled';
  if v_count >= coalesce(v_max, 0) then
    raise exception 'class_full' using errcode = 'P0001';
  end if;
  -- A cancelled place for this learner is taken back with the new payment.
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

-- 8 --------------------------------------------------------------------------
-- The same rules as src/contactFilter.js, in the same order (JS \b is \y here). Non-breaking and other Unicode
-- spaces (U+00A0, U+2000-U+200B, U+202F) become a normal space before any rule runs.
create or replace function public.mask_contact_info(p text) returns text
language sql immutable set search_path = public as $$
  select regexp_replace(regexp_replace(regexp_replace(regexp_replace(regexp_replace(regexp_replace(
    regexp_replace(p, '[\u00a0\u2000-\u200b\u202f]', ' ', 'g'),
    '(^|[^a-z0-9.@])(https?://)?(www\.)?(wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com|whatsapp\.com|t\.me|telegram\.me|telegram\.org|instagram\.com|instagr\.am|facebook\.com|fb\.com|fb\.me|m\.me|tiktok\.com|twitter\.com|x\.com|snapchat\.com|linkedin\.com)(/[^\s]*)?',
      '\1[Contact info removed — please use Tutagora to communicate]', 'gi'),
    '[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}',
      '[Contact info removed — please use Tutagora to communicate]', 'gi'),
    '(^|[^a-z0-9._])@(?=[a-z0-9_.]*(?:[_\d]|\.[a-z0-9]))[a-z][a-z0-9_.]{2,29}',
      '\1[Contact info removed — please use Tutagora to communicate]', 'gi'),
    '(\y(?:insta(?:gram)?|ig|tiktok|snapchat|telegram|twitter|facebook)\y[^@\n]{0,20})@[a-z][a-z0-9_.]{2,29}',
      '\1[Contact info removed — please use Tutagora to communicate]', 'gi'),
    '(?<![\d.:])(?:(?:\+?254[\s.-]?|0[\s-]?)(?:7(?:\s?[.-]\s?|[\s_/])?\d|1(?:\s?[.-]\s?|[\s_/])?[01])(?:(?:\s?[.-]\s?|[\s_/])?\d){7}|\((?:\+?254[\s.-]?|0)(?:7\d|1[01])\d\)(?:\s?[.-]\s?|[\s_/])?\d(?:(?:\s?[.-]\s?|[\s_/])?\d){5}|(?:7\d|1[01])\d{7})(?![\d:])',
      '[Contact info removed — please use Tutagora to communicate]', 'g'),
    '\y(?:call|text|whatsapp|telegram|sms)\s+me\y\s*(?:on|at|@)?\s*[\d+(][\d\s()-]{6,}',
      '[Contact info removed — please use Tutagora to communicate]', 'gi');
$$;

-- The trigger is told the text column (and, for lesson chat, its length limit).
create or replace function public.mask_contact_on_insert() returns trigger language plpgsql set search_path = public as $$
declare
  v_col text := tg_argv[0];
  v_max integer := nullif(coalesce(tg_argv[1], ''), '')::integer;
  v_text text := to_jsonb(new) ->> v_col;
  v_masked text;
begin
  -- Browser users only: the server and admins write as they are.
  if v_text is null or current_user not in ('authenticated', 'anon') or public.is_admin() then
    return new;
  end if;
  v_masked := public.mask_contact_info(v_text);
  if v_max is not null then
    v_masked := left(v_masked, v_max);
  end if;
  if v_masked is distinct from v_text then
    new := jsonb_populate_record(new, jsonb_build_object(v_col, v_masked));
  end if;
  return new;
end $$;

do $$
declare
  t record;
  v_col text;
begin
  for t in select * from (values ('messages', null::text), ('lesson_messages', '1000')) as x(tbl, maxlen) loop
    if to_regclass('public.' || t.tbl) is null then
      raise notice '%: table not found, contact filter skipped', t.tbl;
      continue;
    end if;
    select c.column_name into v_col from information_schema.columns c
     where c.table_schema = 'public' and c.table_name = t.tbl
       and c.column_name in ('content', 'body', 'message', 'text')
     order by array_position(array['content', 'body', 'message', 'text'], c.column_name::text)
     limit 1;
    if v_col is null then
      raise notice '%: no text column found, contact filter skipped', t.tbl;
      continue;
    end if;
    execute format('drop trigger if exists mask_contact_info on public.%I', t.tbl);
    execute format('create trigger mask_contact_info before insert on public.%I for each row execute function public.mask_contact_on_insert(%L%s)',
                   t.tbl, v_col, case when t.maxlen is null then '' else format(', %L', t.maxlen) end);
    raise notice '%: contact filter on column %', t.tbl, v_col;
  end loop;
end $$;

-- A tutor reads a family as a name card, not the whole profile row. profile_row_visible() from 20261203l without
-- the tutor -> family branch.
create or replace function public.profile_row_visible(p_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select auth.uid() is not null and (
       p_id = auth.uid()
    or public.is_admin()
    -- The family of a paid (or completed) lesson reads its tutor's row (the app mails the tutor after payment).
    -- The tutor reads the family through profile_cards() only: name and photo, never email or phone.
    or exists (select 1 from bookings b join tutors t on t.id = b.tutor_id
                where b.status in ('confirmed', 'completed')
                  and b.student_id = auth.uid() and t.user_id = p_id)
  );
$$;
revoke all on function public.profile_row_visible(uuid) from public;
grant execute on function public.profile_row_visible(uuid) to anon, authenticated;

-- profile_cards() from 20261203l, with the tutor of a paid lesson seeing the family's card.
create or replace function public.profile_cards(p_ids uuid[])
returns table (id uuid, full_name text, avatar_url text, avatar text)
language sql stable security definer set search_path = public as $$
  select pr.id, pr.full_name, pr.avatar_url, pr.avatar::text
    from profiles pr
   where pr.id = any (coalesce(p_ids[1:500], '{}'))
     and (
          exists (select 1 from tutors t where t.user_id = pr.id and t.verification_status = 'approved')
       or exists (select 1 from reviews r join tutors t on t.id = r.tutor_id
                   where r.student_id = pr.id and t.verification_status = 'approved')
       or (auth.uid() is not null and (
             public.profile_row_visible(pr.id)
          or exists (select 1 from bookings b join tutors t on t.id = b.tutor_id
                      where b.status in ('confirmed', 'completed')
                        and t.user_id = auth.uid() and b.student_id = pr.id)
          or exists (select 1 from messages m
                      where (m.sender_id = auth.uid() and m.receiver_id = pr.id)
                         or (m.receiver_id = auth.uid() and m.sender_id = pr.id))
          or exists (select 1 from group_class_enrollments e
                       join group_classes g on g.id = e.group_class_id
                       join tutors t on t.id = g.tutor_id
                      where (t.user_id = auth.uid() and e.student_id = pr.id)
                         or (e.student_id = auth.uid() and t.user_id = pr.id))
          or exists (select 1 from class_members cm join classes c on c.id = cm.class_id
                      where c.teacher_id = auth.uid() and cm.student_id = pr.id)
       ))
     );
$$;
revoke all on function public.profile_cards(uuid[]) from public;
grant execute on function public.profile_cards(uuid[]) to anon, authenticated;

-- 10 -------------------------------------------------------------------------
-- mark_payout_paid() from 20261203q: a lesson is paid out once it has ended; a group place only when the place and
-- its class are not cancelled.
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
     and not exists (select 1 from public.bookings b
                      where b.id = p.booking_id
                        and (b.status = 'cancelled'
                             or b.lesson_date::date + left(b.start_time::text, 5)::time
                                + make_interval(mins => coalesce(b.duration_minutes, 60))
                                > (now() at time zone 'Africa/Nairobi')));
  get diagnostics n1 = row_count;
  update public.group_class_enrollments e
     set payout_status = 'paid', payout_date = now(), payout_reference = nullif(trim(coalesce(p_ref, '')), '')
   where e.id = any(coalesce(p_enrolment_ids, '{}'))
     and coalesce(e.amount_paid, 0) > 0
     and e.refunded_at is null
     and e.payout_status is distinct from 'paid'
     and coalesce(e.status, 'enrolled') <> 'cancelled'
     and exists (select 1 from public.group_classes c
                  where c.id = e.group_class_id and coalesce(c.status, 'open') <> 'cancelled');
  get diagnostics n2 = row_count;
  return n1 + n2;
end $$;
revoke all on function public.mark_payout_paid(uuid[], text, uuid[]) from public, anon;
grant execute on function public.mark_payout_paid(uuid[], text, uuid[]) to authenticated;

commit;

-- Checks (read only, counts and ids only) ------------------------------------
-- Every trigger this file adds should be listed (protect_review and reviews_recount on reviews, mask_contact_info on
-- messages and lesson_messages, protect_booking_status and zz_bookings_no_double_booking on bookings,
-- protect_tutor_approval on tutors).
select event_object_table as on_table, trigger_name
  from information_schema.triggers
 where trigger_schema = 'public'
   and trigger_name in ('protect_review', 'reviews_recount', 'mask_contact_info', 'protect_booking_status',
                        'zz_bookings_no_double_booking', 'protect_tutor_approval')
 group by 1, 2 order by 1, 2;

-- The first two should be 0 (open_document_read_rules counts the rules step 5 drops or reports: anything left is
-- one it reported in a NOTICE for the owner). tutors_with_document_links_not_paths are older rows holding a full
-- link instead of a path: they may stay as they are (the admin's View buttons read the path out of the link), but a tutor who changes
-- one must upload the file again. The last two are for the owner to decide on (nothing was
-- cancelled):
--   paid_lessons_tutor_not_approved   paid lessons still ahead with a tutor who is not approved;
--   paid_places_tutor_not_approved    paid group places, not cancelled, in open classes of a tutor not approved.
select
  (select count(*) from (select booking_id from public.reviews where booking_id is not null
                          group by booking_id having count(*) > 1) d) as bookings_with_two_reviews,
  (select count(*) from pg_policies where schemaname = 'storage' and tablename = 'objects' and cmd in ('SELECT', 'ALL')
     and lower(regexp_replace(replace(coalesce(qual, ''), '::text', ''), '[[:space:]()]', '', 'g'))
         in ('bucket_id=''tutor-documents''', 'bucket_id=''tutor-documents''andauth.role=''authenticated''',
             'auth.role=''authenticated''andbucket_id=''tutor-documents''', 'true', 'auth.role=''authenticated''')
  ) as open_document_read_rules,
  (select count(*) from public.tutors where coalesce(id_document_url, '') like 'http%'
      or coalesce(credential_url, '') like 'http%') as tutors_with_document_links_not_paths,
  (select count(*) from public.bookings b
     where b.status = 'confirmed' and not public.tutor_is_approved(b.tutor_id)
       and b.lesson_date::date + left(b.start_time::text, 5)::time > (now() at time zone 'Africa/Nairobi')) as paid_lessons_tutor_not_approved,
  (select count(*) from public.group_class_enrollments e join public.group_classes c on c.id = e.group_class_id
     where coalesce(e.amount_paid, 0) > 0 and coalesce(e.status, 'enrolled') <> 'cancelled'
       and coalesce(c.status, 'open') = 'open' and not public.tutor_is_approved(c.tutor_id)) as paid_places_tutor_not_approved;

-- Tutors whose rating is not the average of their reviews. Run this before the file to see how many ratings the
-- recount in step 2 changes; after it, 0.
select count(*) as tutors_rating_not_from_reviews
  from public.tutors t
 where coalesce(t.rating, 0) <> coalesce((select round(avg(r.rating)::numeric, 1) from public.reviews r
                                          where r.tutor_id = t.id), 0);

-- Every trigger on bookings, and whether its function writes lessons_completed or students_total. A browser can no
-- longer change those tutor columns (step 3), so a trigger that counts them and is not SECURITY DEFINER keeps the
-- old value when a browser user changes a booking; the owner looks at any row with touches_tutor_counts = true.
select tg.tgname as trigger_name, p.proname as function_name, p.prosecdef as security_definer,
       (p.prosrc ~ '(lessons_completed|students_total)') as touches_tutor_counts
  from pg_trigger tg join pg_proc p on p.oid = tg.tgfoid
 where tg.tgrelid = 'public.bookings'::regclass and not tg.tgisinternal
 order by tg.tgname;

-- Rejected tutors' files still in tutor-documents (tutor id and file count only). Nothing is deleted here.
select t.id as tutor_id, count(o.id) as files
  from public.tutors t
  join storage.objects o on o.bucket_id = 'tutor-documents' and (storage.foldername(o.name))[1] = t.user_id::text
 where t.verification_status = 'rejected'
 group by t.id
 order by files desc;
