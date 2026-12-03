-- ============================================================================
-- Tutors: who reads whose row (3 Dec 2026, seen live).
--
-- The tutors table answered the public key with every row and every column: phone number, ID document and
-- certificate paths, verification status, rejection reason. The open policy was made in the dashboard, so its
-- name is not in the repository. This file:
--   a. turns row security on (it is a no-op if it already is);
--   b. drops every read policy that lets anyone in: permissive SELECT or ALL policies whose rule is empty or
--      'true', or that name the anon role (a DO block over pg_policies, so the dashboard name does not matter);
--   c. adds the rules the app needs: a tutor reads, adds, changes and deletes their own row; the admin
--      (public.is_admin()) reads, changes and deletes any row (approve, reject, reset, remove);
--   d. adds one RESTRICTIVE select rule (ANDed with all others): whatever open policy is still live, a caller
--      sees only their own row, or every row if they are the admin;
--   e. adds tutor_directory(ids), the public face of a tutor: named safe columns only, for approved tutors
--      (signed in or out), plus, for a signed-in caller, the tutors they have a booking with. Never phone,
--      documents, verification notes, rejection reason or payout details;
--   f. a group class is shown when its tutor is approved: that check read tutors as the caller, which (d) now
--      hides, so it moves into a security definer function.
-- Service-role callers (the edge functions) are not touched by row rules.
-- Safe to run twice.
-- ============================================================================

-- a.
alter table public.tutors enable row level security;

-- b.
do $$
declare p record;
begin
  for p in
    select policyname from pg_policies
     where schemaname = 'public' and tablename = 'tutors'
       and cmd in ('SELECT', 'ALL') and permissive = 'PERMISSIVE'
       and (coalesce(btrim(qual), '') in ('', 'true', '(true)') or 'anon' = any (roles))
  loop
    execute format('drop policy if exists %I on public.tutors', p.policyname);
  end loop;
end $$;
-- Names known from the Supabase starter and this repository's history, in case one is written differently.
drop policy if exists "Tutors are viewable by everyone" on public.tutors;
drop policy if exists "Tutors are viewable by everyone." on public.tutors;
drop policy if exists "Anyone can view tutors" on public.tutors;
drop policy if exists "Public tutors are viewable by everyone" on public.tutors;
drop policy if exists "Enable read access for all users" on public.tutors;
drop policy if exists "Allow public read access" on public.tutors;
drop policy if exists "Public read tutors" on public.tutors;

-- c.
drop policy if exists "tutors: own row read" on public.tutors;
create policy "tutors: own row read" on public.tutors for select using (user_id = auth.uid());
drop policy if exists "tutors: own row add" on public.tutors;
create policy "tutors: own row add" on public.tutors for insert with check (user_id = auth.uid());
drop policy if exists "tutors: own row change" on public.tutors;
create policy "tutors: own row change" on public.tutors for update using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "tutors: own row delete" on public.tutors;
create policy "tutors: own row delete" on public.tutors for delete using (user_id = auth.uid());
drop policy if exists "Admin reads all tutors" on public.tutors;
create policy "Admin reads all tutors" on public.tutors for select using (public.is_admin());
drop policy if exists "tutors: admin changes" on public.tutors;
create policy "tutors: admin changes" on public.tutors for update using (public.is_admin()) with check (public.is_admin());
drop policy if exists "tutors: admin deletes" on public.tutors;
create policy "tutors: admin deletes" on public.tutors for delete using (public.is_admin());

-- d.
drop policy if exists "tutors: no row outside these" on public.tutors;
create policy "tutors: no row outside these" on public.tutors as restrictive for select to anon, authenticated
  using (user_id = auth.uid() or public.is_admin());

-- e. The safe columns are an allow-list picked out of the row as JSON, so a column missing on the live table
-- is simply absent, and a column added later stays private until it is named here.
create or replace function public.tutor_directory(p_ids uuid[] default null)
returns setof jsonb
language sql stable security definer set search_path = public as $$
  select (select coalesce(jsonb_object_agg(k, v), '{}'::jsonb)
            from jsonb_each(to_jsonb(t)) as e(k, v)
           where k = any (array[
             'id', 'user_id', 'subject', 'subjects', 'headline', 'bio', 'hourly_rate', 'degree',
             'experience_years', 'teaching_style', 'languages', 'grade_levels', 'specialties',
             'rating', 'review_count', 'total_reviews', 'lessons_completed', 'students_total', 'top_rated',
             'offers_30_min', 'verified', 'verification_status', 'created_at']))
    from tutors t
   where (p_ids is null or t.id = any (p_ids[1:500]))
     and (t.verification_status = 'approved'
          or (p_ids is not null and auth.uid() is not null and (
                t.user_id = auth.uid()
             or public.is_admin()
             or exists (select 1 from bookings b where b.tutor_id = t.id and b.student_id = auth.uid())
          )))
   order by t.rating desc nulls last;
$$;
revoke all on function public.tutor_directory(uuid[]) from public;
grant execute on function public.tutor_directory(uuid[]) to anon, authenticated;

-- f.
create or replace function public.tutor_is_approved(p_tutor uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from tutors t where t.id = p_tutor and t.verification_status = 'approved');
$$;
revoke all on function public.tutor_is_approved(uuid) from public;
grant execute on function public.tutor_is_approved(uuid) to anon, authenticated;

drop policy if exists "Open group classes of approved tutors" on public.group_classes;
create policy "Open group classes of approved tutors" on public.group_classes as restrictive for select
  using (tutor_id in (select id from public.tutors where user_id = auth.uid())
         or public.tutor_is_approved(tutor_id)
         or public.is_admin());

-- Check (counts only): the ceiling rule must be 1; other_read_policies counts permissive read policies this file
-- did not make (their names are for the owner to read in the dashboard; the ceiling holds whatever they say);
-- directory_rows is what the public directory now returns.
select
  (select count(*) from pg_policies where schemaname = 'public' and tablename = 'tutors'
     and policyname = 'tutors: no row outside these' and permissive = 'RESTRICTIVE') as ceiling_rule,
  (select count(*) from pg_policies where schemaname = 'public' and tablename = 'tutors'
     and cmd in ('SELECT', 'ALL') and permissive = 'PERMISSIVE'
     and policyname not in ('tutors: own row read', 'Admin reads all tutors')) as other_read_policies,
  (select count(*) from public.tutor_directory()) as directory_rows;
