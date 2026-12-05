-- 5 Dec 2026: the live group_class_enrollments table was made in the dashboard with enrolled_at, not created_at,
-- so 20261203o (column grant) and 20261203q (group_class_earnings) failed to apply. Add created_at, filled from
-- enrolled_at where there is one. Runs before o. Safe to run twice.
alter table public.group_class_enrollments add column if not exists created_at timestamptz not null default now();
do $$ begin
  if exists (select 1 from information_schema.columns where table_schema='public' and table_name='group_class_enrollments' and column_name='enrolled_at') then
    update public.group_class_enrollments set created_at = enrolled_at where enrolled_at is not null and created_at <> enrolled_at;
  end if;
end $$;
