-- ============================================================================
-- LEARNERS WHO LEFT A SCHOOL (27 Nov 2026): their HOREB links close.
--
-- Tuta stops access for a learner who leaves (learnerAccessOpen(): status
-- 'exited'). It then sets them no new homework, but the links it already handed
-- out, the learner home tutagora.com/hw/?l=... and each homework's /hw/?c=...,
-- would still open here. Tuta now says who has left through the school-practice
-- door (action learner_exits, src/school/exitDoor.js), and those links show
-- "This link no longer works because this learner has left <school>. Ask the
-- school if you think this is wrong." with nothing of the learner's shown.
--
--   school_learner_exits   one row per door and learner reference that has left
--                          (reason 'left') or whose link the school stopped
--                          ('revoked'); a learner back at the school is deleted
--                          (returned: [...]). References only, never names.
--
-- Service role only (the edge functions). Idempotent: safe to run twice.
-- Needs 20261102_school_practice.sql (school_doors) first.
-- ============================================================================

create table if not exists public.school_learner_exits (
  door_id      uuid not null references public.school_doors(id) on delete cascade,
  learner_ref  text not null check (learner_ref ~ '^[A-Z2-9]{8}$'),
  reason       text not null default 'left' check (reason in ('left', 'revoked')),
  left_on      date,
  recorded_at  timestamptz not null default now(),
  primary key (door_id, learner_ref)
);
alter table public.school_learner_exits enable row level security;   -- no policies: service role only
revoke all on public.school_learner_exits from anon, authenticated;

comment on table public.school_learner_exits is 'Learners a school (Tuta) says have left, or whose link it stopped: their learner home and homework links close. Service role only. See src/school/exitDoor.js.';
