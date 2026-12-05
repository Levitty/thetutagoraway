-- 5 Dec 2026, from the live audit: two doors no migration closed.
-- 1. "Students can enroll" (dashboard-made) let any signed-in user insert their own place in a paid group class with any amount. Places are made only by enrol_paid_group_class (service role, after Paystack confirms); the app never inserts directly.
-- 2. learners_in_class was executable by signed-out (anon) callers.
-- Safe to run twice.
drop policy if exists "Students can enroll" on public.group_class_enrollments;
revoke execute on function public.learners_in_class(uuid, uuid[]) from anon, public;
select (select count(*) from pg_policies where tablename='group_class_enrollments' and cmd='INSERT') as insert_policies_left,
       has_function_privilege('anon', 'public.learners_in_class(uuid,uuid[])', 'execute') as anon_can_call;
