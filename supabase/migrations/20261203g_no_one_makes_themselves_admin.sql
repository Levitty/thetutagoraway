-- ============================================================================
-- No one gives themselves the admin role (3 Dec 2026, a read of sign-up).
-- Every user may change profiles.role on their own row (student, parent, tutor, teacher are chosen by the person),
-- and the check constraint allows 'admin'. Nothing grants admin powers by this column (is_admin() reads the email
-- allowlist), but code and people read it as a label. A signed-in user may no longer set or remove 'admin' or
-- 'superadmin' on any row; the server and the SQL editor still can. Safe to run twice.
-- ============================================================================

create or replace function public.protect_profile_role()
returns trigger language plpgsql set search_path = public as $$
begin
  if current_user in ('authenticated', 'anon') and not public.is_admin() then
    if tg_op = 'INSERT' and new.role in ('admin', 'superadmin') then
      new.role := 'student';
    elsif tg_op = 'UPDATE' and new.role is distinct from old.role
          and (new.role in ('admin', 'superadmin') or old.role in ('admin', 'superadmin')) then
      new.role := old.role;
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists protect_profile_role on public.profiles;
create trigger protect_profile_role
  before insert or update on public.profiles
  for each row execute function public.protect_profile_role();

-- Check (read only): profiles marked admin or superadmin. Expect only the owner's; send the count, and any other is
-- set back by hand after a look.
select role, count(*) from public.profiles where role in ('admin', 'superadmin') group by role;
