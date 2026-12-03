// The child's door for school homework (10 Nov 2026): open, start, answer, leave, keyed by the sitting's
// code alone. See homeworkDoor.js for the deps; this file carries no family bank.
// The learner home (learnerHome.js) answers here too: action 'learner_home'.
import { step, sittingView, resultsFor, whyOf } from './homeworkSitting.js';
import { learnerHome } from './learnerHome.js';
import { homeworkEvidence } from '../learner/evidence.js';
import { exitAnswer } from './exitDoor.js';

export const CODE = /^[A-Z2-9]{10}$/;
const ok = (body) => ({ status: 200, body: { success: true, ...body } });
const no = (status, error, more = {}) => ({ status, body: { success: false, error, ...more } });

/** The results of one homework, as Tuta's door takes them. */
export const resultsBody = (hw, sittings) => ({ action: 'homework_results', results: { [hw.homework_ref]: resultsFor(sittings) } });

export async function learnerHomework(p, deps) {
  const { store } = deps;
  // The learner home (11 Nov 2026): all of one learner's homework, keyed by the link code or the parent's sign-in.
  if (p?.action === 'learner_home') return learnerHome(p, deps);
  const code = String(p?.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (!CODE.test(code)) return no(404, 'This link is not right. Ask the teacher for it again.');
  const found = await store.sittingByCode(code);
  if (!found) return no(404, 'This link is not right. Ask the teacher for it again.');
  const { sitting, homework, door } = found;
  // A learner who left the school (Tuta's learner_exits): the old homework link closes, nothing is saved.
  const gone = store.learnerExit && door?.id ? await store.learnerExit(door.id, sitting.learner_ref) : null;
  if (gone) return exitAnswer(door.name, gone);
  const s0 = { ...sitting, mode: homework.mode };
  const head = { title: homework.title, due_on: homework.due_on, count: (sitting.items || []).length, mode: homework.mode };
  if (homework.mode === 'paper') return ok({ ...head, view: { status: 'paper' } });

  // Saved only over the sitting as it was read (sitting): false means it changed meanwhile (a leave, a second tap), and
  // nothing is shown as if saved (3 Dec 2026). A store that answers nothing counts as saved.
  const done = async (s) => {
    if ((await store.saveSitting(s, sitting)) === false) return false;
    if ((s.status === 'submitted' || s.status === 'locked') && deps.push && door?.results_url) {
      try { if (await deps.push(door, resultsBody(homework, [s]))) await store.saveSitting({ ...s, pushed_at: new Date(deps.now()).toISOString() }); }
      catch { /* Tuta's teacher can ask for the results with "Check for results" */ }
    }
    return true;
  };
  const stale = () => ok({ ...head, refused: 'This page was out of date. Open the link again.', view: sittingView(s0) });

  if (p.action === 'open') return ok({ ...head, view: sittingView(s0) });
  if (p.action === 'start') {
    const r = step(s0, { type: 'start' }, deps.now());
    if (!r.ok) return ok({ ...head, view: sittingView(s0) });
    if (r.s !== s0 && (await store.saveSitting(r.s, sitting)) === false) return stale();
    return ok({ ...head, view: sittingView(r.s) });
  }
  if (p.action === 'answer') {
    const r = step(s0, { type: 'answer', n: p.n, response: p.response }, deps.now());
    if (!r.ok) return ok({ ...head, refused: r.error, view: sittingView(s0) });
    if ((await done(r.s)) === false) return stale();   // not saved: the answer is not marked or shown
    // The answer joins the learner's evidence log. Never allowed to fail the child's answer.
    try {
      const row = homeworkEvidence({ homework, sitting, answer: r.s.answers[r.s.answers.length - 1] });
      if (row && store.saveEvidence) await store.saveEvidence(row);
    } catch { /* the sitting keeps the answer: the backfill in 20261111_learner_evidence.sql shows how to rebuild a missing row */ }
    const it = s0.items[Number(p.n) - 1];
    const right = it.kind === 'choice' ? it.options.find(o => o.right) : null;
    const reason = whyOf(it, r.mark);
    return ok({ ...head, mark: { correct: r.mark.correct, answer: right ? `${right.key}. ${right.text}` : it.answer, why: reason || '' }, view: sittingView(r.s) });
  }
  if (p.action === 'leave') {
    const r = step(s0, { type: 'leave', reason: p.reason }, deps.now());
    if (r.ok && r.s !== s0 && (await done(r.s)) === false) return stale();
    return ok({ ...head, view: sittingView(r.ok ? r.s : s0) });
  }
  return no(400, 'Unknown action');
}

