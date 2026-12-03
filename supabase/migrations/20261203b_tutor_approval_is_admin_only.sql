-- ============================================================================
-- A tutor is approved by an admin, never by themselves (3 Dec 2026, a read of the tutor side).
--
-- The tutor's own form writes verification_status and verified from the browser, and nothing guarded those
-- columns: a direct insert or update with verification_status 'approved', verified true and rating 5 put an
-- unchecked tutor in the public directory at the top. Now, for a signed-in user who is not an admin
-- (public.is_admin(), the email allowlist):
--   * a new tutor row starts pending and unverified, with no rejection reason;
--   * on an update, verification_status may only go back to 'pending' (applying again after a rejection),
--     verified only to false, and rejection_reason and rating stay as they were.
-- Admins (the approve, reject and reset buttons) and server-side code are unchanged. An anonymous session
-- (child tablets) cannot write a tutor row at all.
-- Safe to run twice.
-- ============================================================================

create or replace function public.protect_tutor_approval()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if current_user not in ('authenticated', 'anon') or public.is_admin() then
    return new;
  end if;
  if coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) then
    raise exception 'Sign in with your own account to apply as a tutor.' using errcode = '42501';
  end if;
  if tg_op = 'INSERT' then
    new.verification_status := 'pending';
    new.verified := false;
    new.rejection_reason := null;
    return new;
  end if;
  if new.verification_status is distinct from old.verification_status and new.verification_status is distinct from 'pending' then
    new.verification_status := old.verification_status;
  end if;
  if new.verified is distinct from old.verified and new.verified is not false then
    new.verified := old.verified;
  end if;
  new.rejection_reason := old.rejection_reason;
  new.rating := old.rating;
  return new;
end;
$$;

drop trigger if exists protect_tutor_approval on public.tutors;
create trigger protect_tutor_approval
  before insert or update on public.tutors
  for each row execute function public.protect_tutor_approval();

-- Check (read only): tutors approved, by whether an approval was ever recorded by an admin action. Send the counts.
select verification_status, verified, count(*) from public.tutors group by 1, 2 order by 1, 2;
