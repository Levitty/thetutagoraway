-- ============================================================================
-- The parent PIN is checked on the server (3 Dec 2026, a read of the family tablet).
--
-- The PIN was hashed in the browser (SHA-256 of a fixed text, the account id and the 4 digits) and kept in the
-- account's user metadata, which the session on the tablet reads. With 10,000 possible PINs, anyone holding that
-- hash had the PIN in a moment, and the five-tries lock was a localStorage entry a child could clear.
-- Now:
--   * parent_pins holds a bcrypt hash (pgcrypto crypt, gen_salt('bf')) per account; nobody reads it from the app;
--   * set_parent_pin(pin), parent_pin_status() and verify_parent_pin(pin) are the only ways in;
--   * verify_parent_pin allows 5 wrong PINs in 15 minutes per account, counted on the server (parent_pin_attempts);
--   * existing PINs move over here, once: the old hash is matched against the 10,000 PINs on the server, stored as
--     bcrypt, and the old hash is taken out of the user metadata. A hash that matches no PIN is left where it is
--     and counted; verify_parent_pin still accepts it until that parent sets the PIN again.
-- Deploy the app before running this: the old app reads the PIN from the user metadata, which this empties.
-- Safe to run twice.
-- ============================================================================

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.parent_pins (
  user_id uuid primary key,
  pin_hash text not null,
  updated_at timestamptz not null default now()
);
alter table public.parent_pins enable row level security;
revoke all on public.parent_pins from anon, authenticated;

create table if not exists public.parent_pin_attempts (
  id bigserial primary key,
  user_id uuid not null,
  ok boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists parent_pin_attempts_user on public.parent_pin_attempts (user_id, created_at desc);
alter table public.parent_pin_attempts enable row level security;
revoke all on public.parent_pin_attempts from anon, authenticated;

-- The old browser hash of this PIN for this account (only to recognise PINs set before this file).
create or replace function public.parent_pin_legacy_hash(p_user uuid, p_pin text)
returns text language sql immutable set search_path = public, extensions as $$
  select encode(extensions.digest('tutagora-parent-pin:' || p_user::text || ':' || p_pin, 'sha256'), 'hex');
$$;
revoke all on function public.parent_pin_legacy_hash(uuid, text) from public, anon, authenticated;

create or replace function public.parent_pin_status()
returns boolean language sql stable security definer set search_path = public, extensions as $$
  select auth.uid() is not null and (
       exists (select 1 from parent_pins where user_id = auth.uid())
    or exists (select 1 from auth.users u where u.id = auth.uid() and u.raw_user_meta_data ? 'parent_pin_hash'));
$$;
revoke all on function public.parent_pin_status() from public;
grant execute on function public.parent_pin_status() to authenticated;

create or replace function public.set_parent_pin(p_pin text)
returns void language plpgsql volatile security definer set search_path = public, extensions as $$
begin
  if auth.uid() is null or coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) then
    raise exception 'Sign in with your own account to set the PIN.' using errcode = '42501';
  end if;
  if p_pin is null or p_pin !~ '^[0-9]{4}$' then
    raise exception 'The PIN must be 4 digits.' using errcode = '22023';
  end if;
  insert into parent_pins (user_id, pin_hash, updated_at)
  values (auth.uid(), extensions.crypt(p_pin, extensions.gen_salt('bf', 8)), now())
  on conflict (user_id) do update set pin_hash = excluded.pin_hash, updated_at = now();
  update auth.users set raw_user_meta_data = raw_user_meta_data - 'parent_pin_hash'
   where id = auth.uid() and raw_user_meta_data ? 'parent_pin_hash';
  delete from parent_pin_attempts where user_id = auth.uid();
end;
$$;
revoke all on function public.set_parent_pin(text) from public;
grant execute on function public.set_parent_pin(text) to authenticated;

-- { ok: true|false, locked_seconds: n }. locked_seconds > 0 means no PIN was checked.
create or replace function public.verify_parent_pin(p_pin text)
returns jsonb language plpgsql volatile security definer set search_path = public, extensions as $$
declare
  v_uid uuid := auth.uid();
  v_fails int;
  v_first timestamptz;
  v_hash text;
  v_legacy text;
  v_ok boolean := false;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'locked_seconds', 0);
  end if;
  -- One check at a time per account, so parallel calls cannot slip past the count.
  perform pg_advisory_xact_lock(hashtext('parent_pin:' || v_uid::text));
  select count(*), min(created_at) into v_fails, v_first
    from parent_pin_attempts
   where user_id = v_uid and not ok and created_at > now() - interval '15 minutes';
  if v_fails >= 5 then
    return jsonb_build_object('ok', false,
      'locked_seconds', greatest(1, ceil(extract(epoch from (v_first + interval '15 minutes' - now())))::int));
  end if;

  select pin_hash into v_hash from parent_pins where user_id = v_uid;
  if v_hash is not null then
    v_ok := p_pin ~ '^[0-9]{4}$' and extensions.crypt(p_pin, v_hash) = v_hash;
  else
    select raw_user_meta_data ->> 'parent_pin_hash' into v_legacy from auth.users where id = v_uid;
    v_ok := v_legacy is not null and p_pin ~ '^[0-9]{4}$' and public.parent_pin_legacy_hash(v_uid, p_pin) = v_legacy;
    if v_ok then  -- move it over on the first right PIN
      insert into parent_pins (user_id, pin_hash) values (v_uid, extensions.crypt(p_pin, extensions.gen_salt('bf', 8)))
      on conflict (user_id) do nothing;
      update auth.users set raw_user_meta_data = raw_user_meta_data - 'parent_pin_hash' where id = v_uid;
    end if;
  end if;

  if v_ok then
    delete from parent_pin_attempts where user_id = v_uid;
  else
    insert into parent_pin_attempts (user_id, ok) values (v_uid, false);
    delete from parent_pin_attempts where user_id = v_uid and created_at < now() - interval '1 day';
  end if;
  return jsonb_build_object('ok', v_ok,
    'locked_seconds', case when not v_ok and v_fails + 1 >= 5
      then greatest(1, ceil(extract(epoch from (coalesce(v_first, now()) + interval '15 minutes' - now())))::int)
      else 0 end);
end;
$$;
revoke all on function public.verify_parent_pin(text) from public;
grant execute on function public.verify_parent_pin(text) to authenticated;

-- Existing PINs, once: match each old hash to its PIN here, store it as bcrypt, take the old hash out.
insert into public.parent_pins (user_id, pin_hash)
select u.id, extensions.crypt(m.pin, extensions.gen_salt('bf', 8))
  from auth.users u
  cross join lateral (
    select lpad(g::text, 4, '0') as pin
      from generate_series(0, 9999) g
     where public.parent_pin_legacy_hash(u.id, lpad(g::text, 4, '0')) = u.raw_user_meta_data ->> 'parent_pin_hash'
     limit 1) m
 where u.raw_user_meta_data ? 'parent_pin_hash'
   and not exists (select 1 from public.parent_pins p where p.user_id = u.id)
on conflict (user_id) do nothing;

update auth.users u set raw_user_meta_data = u.raw_user_meta_data - 'parent_pin_hash'
 where u.raw_user_meta_data ? 'parent_pin_hash'
   and exists (select 1 from public.parent_pins p where p.user_id = u.id);

-- Check (counts only): PINs now on the server, and old hashes left in user metadata (each is a PIN that matched
-- nothing; that parent sets it again through "Forgot the PIN?").
select
  (select count(*) from public.parent_pins) as pins_on_server,
  (select count(*) from auth.users where raw_user_meta_data ? 'parent_pin_hash') as old_hashes_left;
