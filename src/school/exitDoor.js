// ============================================================================
// LEARNERS WHO LEFT, the door action `learner_exits` (27 Nov 2026).
//
// Tuta stops access for a learner who leaves a school (learnerAccessOpen() in Tuta: status 'exited' loses it;
// active, blank and graduated keep it). Tuta then sets no new homework for them, but the links it already
// handed out (the learner home /hw/?l=..., and each homework's /hw/?c=...) would still open on HOREB.
// This is how Tuta tells HOREB, so those links close too.
//
//   POST school-practice (signed like every door call)
//   { action: "learner_exits",
//     exits:    [{ learner_ref: "ABCD2345", reason?: "left" | "revoked", left_on?: "2026-11-20" }, ...],
//     returned: ["ABCD2345", ...] }      a learner back at the school: their links open again
//   -> { success: true, closed, reopened }
//
// The same call again changes nothing. Only references cross, never names. A learner who left one school and
// joined another has a new reference at the new school (another door), so only the old school's links close.
//
// After this, for an exited learner at this door:
//   learner_home (link or family app)  -> 410 { left: true, school, error: exitWords(...) }, no homework
//   open | start | answer | leave      -> the same, nothing saved
//
// store: saveExits(doorId, rows), clearExits(doorId, refs), learnerExit(doorId, ref) -> { reason, left_on } | null
// ============================================================================

export const EXITS_MAX = 500;
const REF = /^[A-Z2-9]{8}$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
export const EXIT_REASONS = ['left', 'revoked'];

const ok = (body) => ({ status: 200, body: { success: true, ...body } });
const no = (status, error) => ({ status, body: { success: false, error } });

/** What the learner's link says, in plain words. HOREB has no names: "this learner". */
export const exitWords = (school, reason) => reason === 'revoked'
  ? 'This link no longer works because ' + (school || 'the school') + ' has stopped it. Ask the school if you think this is wrong.'
  : 'This link no longer works because this learner has left ' + (school || 'the school') + '. Ask the school if you think this is wrong.';

/** The refusal an exited learner's links get: no homework, no counts, only the school's name. */
export const exitAnswer = (school, exit) => ({ status: 410, body: { success: false, left: true, school: school || '', error: exitWords(school, exit?.reason) } });

/** The `learner_exits` action. Returns null when the action is not this one. */
export async function doorLearnerExits(door, p, deps) {
  if (p.action !== 'learner_exits') return null;
  const rows = []; const seen = new Set();
  for (const e of Array.isArray(p.exits) ? p.exits : []) {
    const ref = String(e?.learner_ref || '');
    if (!REF.test(ref) || seen.has(ref)) continue;
    seen.add(ref);
    rows.push({ learner_ref: ref, reason: EXIT_REASONS.includes(e.reason) ? e.reason : 'left', left_on: DAY.test(String(e.left_on || '')) ? e.left_on : null });
  }
  const back = [...new Set((Array.isArray(p.returned) ? p.returned : []).map(String).filter(r => REF.test(r) && !seen.has(r)))];
  if (!rows.length && !back.length) return no(400, 'No learners given');
  if (rows.length + back.length > EXITS_MAX) return no(413, `${EXITS_MAX} learners at most in one call`);
  if (rows.length) await deps.store.saveExits(door.id, rows);
  if (back.length) await deps.store.clearExits(door.id, back);
  return ok({ closed: rows.length, reopened: back.length });
}
