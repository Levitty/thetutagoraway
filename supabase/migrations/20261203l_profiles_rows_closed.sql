-- ============================================================================
-- Profiles: who reads whose row (3 Dec 2026). The second half of 20261026_profiles_columns.
--
-- 20261026 narrowed what the signed-out key may read to id, name and photo, but left the rows open, and left
-- `authenticated` reading every column of every row: email, phone, role. Anonymous sign-ins exist (a child's
-- tablet), so anyone can be `authenticated` with no account at all.
--
-- The live row policies are not in the repository (the table was made in the dashboard), so this does two things:
--   a. drops the policy names known to have been used for open reads, and adds the reads the app needs;
--   b. adds one RESTRICTIVE select rule. Restrictive rules are ANDed with every other rule, so whatever open
--      policy is still on the live table, no caller sees a row outside it.
--
-- A whole profile row is read by: its owner; the admin (is_admin()); and the two sides of a booking, each the
-- other's (the app mails the other person of a booking and shows them on the lesson). Everyone else is a card
-- (id, name, photo) through tutor_cards() and profile_cards(ids):
--   tutor_cards()        approved tutors, signed in or out: the tutor directory and the group class lists.
--   profile_cards(ids)   of those ids, the ones the caller has a reason to see: approved tutors, reviewers (shown
--                        on a tutor's page), the other side of a booking, of a message, of a group class, and the
--                        learners in the caller's own classes. Signed out: approved tutors and reviewers only.
-- The checks run inside security definer functions, so they read bookings, tutors and messages past those
-- tables' own rules (a rule on profiles that read tables whose rules read profiles would loop).
-- Service-role callers (the edge functions) are not touched by row rules.
-- Safe to run twice.
-- ============================================================================

-- Whose whole row the caller may read.
create or replace function public.profile_row_visible(p_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select auth.uid() is not null and (
       p_id = auth.uid()
    or public.is_admin()
    -- Only a booking that is paid and real (second pass, 3 Dec: any signed-in account could open a pending booking
    -- with any tutor, read their email and phone, then delete it). A pending request shows names through profile_cards.
    or exists (select 1 from bookings b join tutors t on t.id = b.tutor_id
                where b.status in ('confirmed', 'completed')
                  and ((b.student_id = auth.uid() and t.user_id = p_id)
                    or (t.user_id = auth.uid() and b.student_id = p_id)))
  );
$$;
revoke all on function public.profile_row_visible(uuid) from public;
grant execute on function public.profile_row_visible(uuid) to anon, authenticated;

-- a. Known open read policies (names used by the Supabase starter and in this repository's history).
drop policy if exists "Public profiles are viewable by everyone." on public.profiles;
drop policy if exists "Public profiles are viewable by everyone" on public.profiles;
drop policy if exists "Profiles are viewable by everyone" on public.profiles;
drop policy if exists "Profiles are viewable by everyone." on public.profiles;
drop policy if exists "Anyone can view profiles" on public.profiles;
drop policy if exists "Enable read access for all users" on public.profiles;
drop policy if exists "Allow public read access" on public.profiles;
drop policy if exists "Public read profiles" on public.profiles;
drop policy if exists "Authenticated users can view profiles" on public.profiles;
drop policy if exists "Teachers read enrolled students profiles" on public.profiles;

drop policy if exists "profiles: own row" on public.profiles;
create policy "profiles: own row" on public.profiles for select using (id = auth.uid());
drop policy if exists "Admin reads all profiles" on public.profiles;
create policy "Admin reads all profiles" on public.profiles for select using (public.is_admin());
drop policy if exists "profiles: the other side of a booking" on public.profiles;
create policy "profiles: the other side of a booking" on public.profiles for select using (public.profile_row_visible(id));

-- b. The ceiling, whatever else is on the table.
drop policy if exists "profiles: no row outside these" on public.profiles;
create policy "profiles: no row outside these" on public.profiles as restrictive for select to anon, authenticated
  using (public.profile_row_visible(id));

-- Cards ---------------------------------------------------------------------
create or replace function public.tutor_cards()
returns table (tutor_id uuid, user_id uuid, full_name text, avatar_url text, avatar text)
language sql stable security definer set search_path = public as $$
  select t.id, t.user_id, pr.full_name, pr.avatar_url, pr.avatar::text
    from tutors t join profiles pr on pr.id = t.user_id
   where t.verification_status = 'approved';
$$;
revoke all on function public.tutor_cards() from public;
grant execute on function public.tutor_cards() to anon, authenticated;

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

-- Check (counts only): the select policies now on profiles (the restrictive one must be there), and how many
-- permissive select policies are not ones this file made (their names are for the owner to read in the dashboard).
select
  (select count(*) from pg_policies where schemaname = 'public' and tablename = 'profiles'
     and policyname = 'profiles: no row outside these' and permissive = 'RESTRICTIVE') as ceiling_rule,
  (select count(*) from pg_policies where schemaname = 'public' and tablename = 'profiles'
     and cmd in ('SELECT', 'ALL') and permissive = 'PERMISSIVE'
     and policyname not in ('profiles: own row', 'Admin reads all profiles', 'profiles: the other side of a booking')) as other_read_policies;
