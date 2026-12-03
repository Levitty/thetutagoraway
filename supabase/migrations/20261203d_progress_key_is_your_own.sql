-- ============================================================================
-- A progress row's key is the account's own (3 Dec 2026, a read of the AI tutors).
--
-- profile_key is unique across ai_tutor_progress, but the policies only checked user_id. Any signed-in account
-- (a tablet's anonymous one included) could insert a row with its own user_id and another family's key
-- ('<parent>_c<child>'): the real parent's saves then hit a row they cannot update and failed without a word, and
-- the voice tutor and the school status read the planted progress by key. Now a row written by a signed-in user
-- must carry a key that begins with its own user_id, and a learner_id that is a child of that user_id.
-- A restrictive policy, so it narrows every existing one (the parent's, the tablet's) and loosens none.
-- Ends with a read-only count of rows whose key does not match their owner (send it).
-- Safe to run twice.
-- ============================================================================

DROP POLICY IF EXISTS "Progress key is the owner's" ON public.ai_tutor_progress;
CREATE POLICY "Progress key is the owner's" ON public.ai_tutor_progress
  AS RESTRICTIVE FOR ALL TO authenticated
  USING (true)
  WITH CHECK (
    (profile_key IS NULL OR profile_key = user_id::text OR left(profile_key, length(user_id::text) + 1) = user_id::text || '_')
    AND (learner_id IS NULL OR EXISTS (SELECT 1 FROM public.children c WHERE c.id = learner_id AND c.parent_id = user_id))
  );

SELECT count(*) AS rows_whose_key_is_not_their_owners
  FROM public.ai_tutor_progress
 WHERE profile_key IS NOT NULL AND profile_key <> user_id::text AND left(profile_key, length(user_id::text) + 1) <> user_id::text || '_';
