-- ============================================================================
-- Classes: who makes one, what a teacher sees of a learner, and the join code (3 Dec 2026, a read of the class paths).
--
-- 1. create_class checked only profiles.role = 'tutor', which every user may set on their own row (protect_profile_role
--    stops only admin). It now needs an approved tutor (a tutors row the organiser approved, as group classes in
--    20261203f) or a teacher (a teacher_profiles row, written by teacher_save_profile). Independent teachers, whose
--    role is 'teacher', were refused before; they now pass. Anonymous sign-ins are refused.
-- 2. "Teachers read enrolled students profiles" gave a class teacher the whole profile row of each learner, email and
--    phone included. It is dropped; class_learner_names() gives the id and the display name of the learners in the
--    caller's own classes, nothing else. The two leaderboards no longer fall back to the learner's email: "Learner".
-- 3. join_class refuses anonymous sign-ins (a throwaway session could guess codes 10 an hour, again and again).
-- 4. Join codes: 8 characters from 31 (no 0/O, 1/I/L), drawn from gen_random_bytes. rotate_class_code(class) gives
--    the teacher of that class a new one; a teacher can no longer write join_code directly (a code of their choosing,
--    or another class's old code), only the server functions can.
-- Safe to run twice.
-- ============================================================================

-- A code of p_len characters from the 31-letter alphabet, without bias (bytes 248 and above are drawn again).
create or replace function public.horeb_random_code(p_len int default 8)
returns text language plpgsql volatile set search_path = public as $$
declare
  v_abc constant text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  v_out text := '';
  v_b   bytea;
  v_i   int;
  v_n   int;
begin
  if p_len is null or p_len < 8 then p_len := 8; end if;
  while length(v_out) < p_len loop
    v_b := extensions.gen_random_bytes(32);
    for v_i in 0 .. 31 loop
      v_n := get_byte(v_b, v_i);
      if v_n < 248 and length(v_out) < p_len then
        v_out := v_out || substr(v_abc, (v_n % 31) + 1, 1);
      end if;
    end loop;
  end loop;
  return v_out;
end;
$$;
revoke all on function public.horeb_random_code(int) from public, anon, authenticated;

-- 1. + 4. ---------------------------------------------------------------------
create or replace function public.create_class(p_name text)
returns table (id uuid, name text, join_code text)
language plpgsql security definer set search_path = public as $$
declare
  v_code text;
  v_id   uuid;
begin
  if auth.uid() is null then raise exception 'Sign in first'; end if;
  if coalesce(auth.jwt() ->> 'is_anonymous', 'false') = 'true' then
    raise exception 'Sign in with your own account to make a class';
  end if;
  if not exists (select 1 from tutors t where t.user_id = auth.uid() and t.verification_status = 'approved')
     and not exists (select 1 from teacher_profiles tp where tp.user_id = auth.uid()) then
    raise exception 'Only teachers and approved tutors can create classes';
  end if;
  if nullif(btrim(coalesce(p_name, '')), '') is null then raise exception 'Give the class a name'; end if;

  loop
    v_code := public.horeb_random_code(8);
    begin
      insert into classes (teacher_id, name, join_code)
      values (auth.uid(), btrim(p_name), v_code)
      returning classes.id into v_id;
      exit;
    exception when unique_violation then
      -- try another code
    end;
  end loop;

  return query select c.id, c.name, c.join_code from classes c where c.id = v_id;
end;
$$;
revoke all on function public.create_class(text) from public, anon;
grant execute on function public.create_class(text) to authenticated;

create or replace function public.rotate_class_code(p_class uuid)
returns text
language plpgsql security definer set search_path = public as $$
declare
  v_code text;
begin
  if auth.uid() is null then raise exception 'Sign in first'; end if;
  if not exists (select 1 from classes c where c.id = p_class and c.teacher_id = auth.uid()) then
    raise exception 'Not your class';
  end if;
  loop
    v_code := public.horeb_random_code(8);
    begin
      update classes set join_code = v_code where id = p_class;
      exit;
    exception when unique_violation then
    end;
  end loop;
  return v_code;
end;
$$;
revoke all on function public.rotate_class_code(uuid) from public, anon;
grant execute on function public.rotate_class_code(uuid) to authenticated;

-- A teacher may rename their class through the API, not choose its code. The two functions above run as the owner.
create or replace function public.classes_code_is_the_servers()
returns trigger language plpgsql as $$
begin
  if new.join_code is distinct from old.join_code and current_user in ('authenticated', 'anon') then
    raise exception 'A join code is changed with New code (rotate_class_code), not written directly';
  end if;
  return new;
end;
$$;
drop trigger if exists classes_code_is_the_servers on public.classes;
create trigger classes_code_is_the_servers
  before update on public.classes
  for each row execute function public.classes_code_is_the_servers();

-- 3. ------------------------------------------------------------------------
create or replace function public.join_class(p_code text)
returns uuid
language plpgsql security definer set search_path = public as $$
declare
  v_class uuid;
begin
  if auth.uid() is null then raise exception 'Sign in first'; end if;
  if coalesce(auth.jwt() ->> 'is_anonymous', 'false') = 'true' then
    raise exception 'Sign in with your own account to join a class';
  end if;
  if exists (select 1 from children ch where ch.parent_id = auth.uid()) then
    raise exception 'A parent account cannot join a class: it holds your children''s progress';
  end if;
  if (select count(*) from class_join_attempts a where a.user_id = auth.uid() and not a.ok and a.created_at > now() - interval '1 hour') >= 10 then
    raise exception 'Too many wrong codes. Try again in an hour, or ask your teacher for the code.';
  end if;

  select c.id into v_class from classes c where c.join_code = upper(btrim(coalesce(p_code, '')));
  insert into class_join_attempts (user_id, ok) values (auth.uid(), v_class is not null);
  -- A wrong code answers null rather than an error, so the attempt above is kept (an error would roll it back).
  if v_class is null then
    return null;
  end if;

  insert into class_members (class_id, student_id)
  values (v_class, auth.uid())
  on conflict (class_id, student_id) do nothing;

  return v_class;
end;
$$;
revoke all on function public.join_class(text) from public, anon;
grant execute on function public.join_class(text) to authenticated;

-- 2. ------------------------------------------------------------------------
drop policy if exists "Teachers read enrolled students profiles" on public.profiles;

create or replace function public.class_learner_names()
returns table (id uuid, name text)
language sql stable security definer set search_path = public as $$
  select distinct pr.id, coalesce(nullif(btrim(pr.full_name), ''), 'Learner')
    from class_members cm
    join classes c on c.id = cm.class_id and c.teacher_id = auth.uid()
    join profiles pr on pr.id = cm.student_id
   where auth.uid() is not null;
$$;
revoke all on function public.class_learner_names() from public, anon;
grant execute on function public.class_learner_names() to authenticated;

create or replace function public.class_leaderboard(p_class uuid, p_days int default 7)
returns table (student_id uuid, name text, points bigint, problems bigint)
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from classes c where c.id = p_class and c.teacher_id = auth.uid()) then
    raise exception 'Not your class';
  end if;
  return query
    with scored as (
      select e.student_id as sid, e.skill_id,
             least(count(*) filter (where e.correct and coalesce(e.time_ms, 99999) >= 1500), 10) as pts,
             count(*) filter (where e.correct) as probs
      from response_events e
      join class_members cm on cm.student_id = e.student_id and cm.class_id = p_class
      where e.created_at >= now() - (p_days || ' days')::interval
        and e.learner_id is null
      group by e.student_id, e.skill_id
    )
    select s.sid, coalesce(nullif(btrim(pr.full_name), ''), 'Learner'),
           sum(s.pts)::bigint, sum(s.probs)::bigint
    from scored s
    left join profiles pr on pr.id = s.sid
    group by s.sid, pr.full_name
    order by 3 desc;
end;
$$;
grant execute on function public.class_leaderboard(uuid, int) to authenticated;

create or replace function public.class_most_improved(p_class uuid, p_days int default 7)
returns table (student_id uuid, name text, gain numeric)
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from classes c where c.id = p_class and c.teacher_id = auth.uid()) then
    raise exception 'Not your class';
  end if;
  return query
    with win as (
      select s.student_id as sid, s.overall_level, s.captured_at,
             first_value(s.overall_level) over (partition by s.student_id order by s.captured_at) as start_lv,
             last_value(s.overall_level)  over (partition by s.student_id order by s.captured_at
                                                rows between unbounded preceding and unbounded following) as end_lv
      from progress_snapshots s
      join class_members cm on cm.student_id = s.student_id and cm.class_id = p_class
      where s.captured_at >= now() - (p_days || ' days')::interval
    )
    select distinct w.sid, coalesce(nullif(btrim(pr.full_name), ''), 'Learner'),
           round((w.end_lv - w.start_lv)::numeric, 2) as gain
    from win w left join profiles pr on pr.id = w.sid
    where w.end_lv > w.start_lv
    order by gain desc;
end;
$$;
grant execute on function public.class_most_improved(uuid, int) to authenticated;

-- Check (counts only): the teachers' profile policy is gone (0), the code trigger is on (1), and how many class
-- codes are still the old 6-character kind (teachers press New code to replace them).
select
  (select count(*) from pg_policies where schemaname = 'public' and tablename = 'profiles'
     and policyname = 'Teachers read enrolled students profiles') as teacher_profile_policy,
  (select count(*) from pg_trigger where tgname = 'classes_code_is_the_servers') as code_trigger,
  (select count(*) from public.classes where length(join_code) < 8) as short_class_codes;
