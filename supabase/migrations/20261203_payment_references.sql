-- ============================================================================
-- One payment pays for one thing (2 Dec 2026, a read of the money paths).
--
-- 1. A family could put itself into a PAID group class by inserting its own
--    enrolment row: the "Students enrol themselves" policy only checked that the
--    row was their own. Every real enrolment goes through enroll_in_group_class()
--    (security definer, free classes only, since 20260718) or the verify-payment
--    edge function (service role), so the policy is not needed by anything.
-- 2. A Paystack reference can be used once: once for a lesson, once for a group
--    class, never for both, never twice. verify-payment checks this too; these
--    indexes make it hold when two calls arrive together.
--
-- Safe to run twice. If an index cannot be made because a reference is already
-- used twice, it says so (NOTICE) and the rest still runs: send the notice to
-- Tutagora and the duplicate rows are looked at by hand.
-- ============================================================================

DROP POLICY IF EXISTS "Students enrol themselves" ON public.group_class_enrollments;

DO $$
BEGIN
  BEGIN
    CREATE UNIQUE INDEX IF NOT EXISTS payments_reference_once
      ON public.payments (mpesa_reference) WHERE mpesa_reference IS NOT NULL;
  EXCEPTION WHEN unique_violation THEN
    RAISE NOTICE 'payments: a reference is already recorded twice; index not made';
  END;
  BEGIN
    CREATE UNIQUE INDEX IF NOT EXISTS group_enrolment_reference_once
      ON public.group_class_enrollments (payment_reference)
      WHERE payment_reference IS NOT NULL AND COALESCE(amount_paid, 0) > 0;
  EXCEPTION WHEN unique_violation THEN
    RAISE NOTICE 'group_class_enrollments: a paid reference is already used twice; index not made';
  END;
END $$;

-- Check (read only): references used for more than one thing.
SELECT 'lesson and class' AS used_for, count(*) AS references
  FROM public.payments p JOIN public.group_class_enrollments g ON g.payment_reference = p.mpesa_reference
 WHERE COALESCE(g.amount_paid, 0) > 0;
