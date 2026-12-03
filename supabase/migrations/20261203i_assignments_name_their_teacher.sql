-- A teacher's assignment names that teacher (3 Dec 2026, a read of the teacher side): the policy did not pin
-- teacher_id, so a teacher could record another user as the one who set the work in their own class. Safe to run twice.
drop policy if exists "Teachers manage assignments for own classes" on public.assignments;
create policy "Teachers manage assignments for own classes" on public.assignments
  for all
  using (public.is_class_teacher(class_id))
  with check (
    public.is_class_teacher(class_id)
    and teacher_id = auth.uid()
    and public.learners_in_class(class_id, student_ids)
  );
