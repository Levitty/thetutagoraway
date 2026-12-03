// ============================================================================
// MARKING AND MASTERY REVIEW (3 Dec 2026): one test for each reviewed fault, with
// the worked examples the review gave.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { markItem } from '../src/school/homeworkSitting.js';
import { skillState, learnerMastery, timeOf } from '../src/learner/mastery.js';
import { readSkills } from '../src/learner/model.js';
import { homeworkEvidence, practiceEvidence, difficultyOfRung } from '../src/learner/evidence.js';
import { memoryStore, allPages } from '../src/school/homeworkStore.js';
import { doorEvidence } from '../src/school/evidenceDoor.js';
import { practiceStatus } from '../src/school/schoolDoor.js';
import { checkAnswerMatch } from '../src/ai-tutor/answerCheck.js';
import { checkTextAnswer } from '../src/ai-tutor/answerCheckText.js';
import { reportWeek } from '../src/family/weeklyReport.js';
import { weekDates, nairobiDay } from '../src/ai-tutor/gamification.js';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const typed = (question, answer, extra = {}) => ({ n: 1, kind: 'typed', question, instruction: '', answer, accepts: [answer], wrong: [], ...extra });
const DAY = 86400000;
const T0 = Date.parse('2026-11-01T08:00:00Z');
const iso = (ms) => new Date(ms).toISOString();

// 1 ------------------------------------------------------------------------
test('1. homework marks with the whole item: simplest form, exact value and unit rules hold', () => {
  assert.equal(markItem(typed('Write 3/12 in its simplest form.', '1/4'), '3/12').correct, false);
  assert.equal(markItem(typed('Write 3/12 in its simplest form.', '1/4'), '1/4').correct, true);
  assert.equal(markItem(typed('Write 4/5 as a decimal.', '0.8'), '0.75').correct, false);
  assert.equal(markItem(typed('Write 4/5 as a decimal.', '0.8'), '0.8').correct, true);
  assert.equal(markItem(typed('What is the length of the rope in cm?', '12'), '12 kg').correct, false);
  assert.equal(markItem(typed('What is the length of the rope in cm?', '12'), '12 cm').correct, true);
  // The wrong answer a misconception explains is still found with the whole item.
  const it = typed('Write 3/12 in its simplest form.', '1/4', { wrong: [{ value: '3/12', mis: 'MATH.X.NOT_SIMPLIFIED' }] });
  assert.equal(markItem(it, '3/12').mis, 'MATH.X.NOT_SIMPLIFIED');
});

// 2 ------------------------------------------------------------------------
test('2. a mark is timed min(client_ts, created_at), created_at alone when there is no client time', () => {
  const s = '2026-11-10T10:00:00Z';
  assert.equal(timeOf({ created_at: s, client_ts: '2026-11-08T10:00:00Z' }), Date.parse('2026-11-08T10:00:00Z'));   // synced late
  assert.equal(timeOf({ created_at: s, client_ts: '2027-01-01T00:00:00Z' }), Date.parse(s));                     // phone clock ahead
  assert.equal(timeOf({ created_at: s }), Date.parse(s));
  assert.equal(timeOf({ client_ts: s }), Date.parse(s));
  // A future phone clock cannot hold a mark out of the window: it is judged at the server's time.
  const rows = Array.from({ length: 4 }, (_, i) => ({ id: `r${i}`, cskill: 'A', correct: true, created_at: iso(T0 + i * 60000), client_ts: '2030-01-01T00:00:00Z' }));
  assert.equal(skillState(rows, { now: T0 + DAY }).marks, 4);
  assert.match(read('src/ai-tutor/LearnerStates.jsx'), /timeOf\(b\) \?\? 0\) - \(timeOf\(a\)/);
});

// 3 ------------------------------------------------------------------------
test('3. difficulty is known per skill, and a homework rung becomes its difficulty', () => {
  const mk = (cskill, n, difficulty) => Array.from({ length: n }, (_, i) => ({ id: `${cskill}${i}`, cskill, correct: true, independent: true, created_at: iso(T0 + i * 60000), ...(difficulty ? { difficulty } : {}) }));
  // Skill B has 8 unaided right answers and no difficulty; one exam row with a difficulty on skill A must not change B's rule.
  const rows = [...mk('A', 1, 'easy'), ...mk('B', 8)];
  const late = 20 * DAY;   // B's re-check, 2 weeks on
  rows.push(...Array.from({ length: 3 }, (_, i) => ({ id: `Bre${i}`, cskill: 'B', correct: true, independent: true, created_at: iso(T0 + late + i * 60000) })));
  const m = learnerMastery(rows, { now: T0 + late + DAY });
  const b = m.skills.find(s => s.key === 'B');
  assert.equal(b.difficultyKnown, false);
  assert.equal(b.state, 'mastered');
  assert.equal(m.skills.find(s => s.key === 'A').difficultyKnown, true);
  assert.equal(readSkills(rows, ['B'], { now: T0 + late + DAY }).skills.B.state, 'mastered');

  assert.deepEqual([1, 2, 3, 4, null].map(difficultyOfRung), ['easy', 'medium', 'hard', 'hard', null]);
  const row = homeworkEvidence({ homework: { id: 'h1', door_id: 'd1' }, sitting: { learner_ref: 'ABCDEFGH', items: [{ n: 1, cskill: 'MATH.G5.X.Y.Z', rung: 3 }] }, answer: { n: 1, correct: true, chosen: '4' } });
  assert.equal(row.difficulty, 'hard');
});

// 4 ------------------------------------------------------------------------
test('4. evidence reads page past 1000 rows, and a duplicate exam row is corrected, not counted as saved', async () => {
  // A fake PostgREST: 2500 rows, 1000 at most a request.
  const all = Array.from({ length: 2500 }, (_, i) => ({ id: i }));
  const q = () => ({ range: async (a, b) => ({ data: all.slice(a, Math.min(b + 1, a + 1000)), error: null }) });
  assert.equal((await allPages(q)).length, 2500);
  const src = read('src/school/homeworkStore.js');
  assert.doesNotMatch(src, /\.limit\(20000\)/);

  const store = memoryStore();
  store.evidence.push({ id: 'ev-1', source: 'school_exam', door_id: 'd1', learner_ref: 'ABCDEFGH', item_ref: 'exam:q1', marks: 1, max_marks: 4 });
  const res = await store.insertEvidence([{ source: 'school_exam', door_id: 'd1', learner_ref: 'ABCDEFGH', item_ref: 'exam:q1', marks: 3, max_marks: 4, correct: false }]);
  assert.deepEqual(res, { inserted: 0, updated: 1, same: 0 });
  assert.equal(store.evidence.length, 1);
  assert.equal(store.evidence[0].marks, 3);
  // The door reports it as updated (a store whose read missed the row, as a parallel call's would).
  const Q = '0f8fad5b-d9cb-469f-a165-70867728950e';
  store.evidence.push({ id: 'ev-9', source: 'school_exam', door_id: 'd1', learner_ref: 'ABCDEFGH', item_ref: `exam:${Q}`, marks: 1, max_marks: 4 });
  const racing = { ...store, examEvidence: async () => [] };
  const out = await doorEvidence({ id: 'd1' }, { action: 'evidence', items: [{ learner_ref: 'ABCDEFGH', question_id: Q, outcome_code: 'MATH.G5.NUMBER.FRACTIONS', marks: 2, max_marks: 4 }] }, { store: racing });
  assert.equal(out.body.saved, 0);
  assert.equal(out.body.updated, 1);
  assert.equal(store.evidence.find(e => e.id === 'ev-9').marks, 2);
});

// 5 ------------------------------------------------------------------------
test('5. the recent[] mastery rule counts only first-try right answers with no hint', () => {
  const src = read('src/ai-tutor/AIMastery.jsx');
  assert.match(src, /const recent = \[\.\.\.\(sp\.recent \|\| \[\]\), !!correct && attemptNo === 1 && !hintsUsed\]\.slice\(-10\)/);
});

// 6 ------------------------------------------------------------------------
test('6. an answer under heavy support (below ORIENT) is logged not independent', () => {
  assert.equal(practiceEvidence({ scaffold: 0 }).independent, false);
  assert.equal(practiceEvidence({ scaffold: 1 }).independent, false);
  assert.equal(practiceEvidence({ scaffold: 2 }).independent, undefined);
  assert.equal(practiceEvidence({ scaffold: 3 }).independent, undefined);
  assert.equal(practiceEvidence({}).independent, undefined);
});

// 7 ------------------------------------------------------------------------
test('7. a diagnostic question answered again after Previous is logged as attempt 2 with a hint', () => {
  const src = read('src/ai-tutor/AIMastery.jsx');
  assert.match(src, /diagRedoRef\.current\.add\(prev\.problem\)/);
  assert.match(src, /\.\.\.\(redo \? \{ attemptNo: 2, hintsUsed: 1 \} : \{\}\)/);
});

// 8 ------------------------------------------------------------------------
test('8. a placeholder problem is never logged', () => {
  assert.match(read('src/ai-tutor/AIMastery.jsx'), /if \(!problem\?\.placeholder\) logResponse\(/);
});

// 9 ------------------------------------------------------------------------
test('9. the teacher\'s one-learner page reads the account holder\'s rows only', () => {
  assert.match(read('src/ai-tutor/LearnerStates.jsx'), /\.eq\('student_id', userId\)\.is\('learner_id', null\)/);
});

// 10 -----------------------------------------------------------------------
test('10. a fraction key takes a decimal only correctly rounded to 2+ places; a whole key is exact', () => {
  const k = (a) => ({ answer: a, accepts: [a], question: 'Work it out.' });
  for (const x of ['0.67', '0.667', '0.6667']) assert.equal(checkAnswerMatch(x, k('2/3')), true, x);
  for (const x of ['0.66', '0.68', '0.7', '0.6']) assert.equal(checkAnswerMatch(x, k('2/3')), false, x);
  assert.equal(checkAnswerMatch('0.5', k('1/2')), true);
  assert.equal(checkAnswerMatch('0.33', k('1/3')), true);
  assert.equal(checkAnswerMatch('0.34', k('1/3')), false);
  assert.equal(checkAnswerMatch('150.009', k('150')), false);
  assert.equal(checkAnswerMatch('150.0', k('150')), true);
  assert.equal(checkAnswerMatch('12.33', k('12.3')), true);   // a decimal key keeps its half-place margin
});

// 11 -----------------------------------------------------------------------
test('11. the weekly-report template carries the three guards, so a build equals the deployed file', () => {
  const t = read('scripts/weekly-report.template.ts');
  assert.match(t, /is_anonymous\) return \[\]/);
  assert.match(t, /\.slice\(0, 6\)/);
  assert.match(t, /last_test_at/);
  const fn = read('supabase/functions/weekly-report/index.ts');
  assert.ok(fn.includes(t.split('/*__REPORT_LIB__*/')[1].split('/*__SKILL_NAMES__*/')[1].trim().slice(0, 2000)));
});

// 12 -----------------------------------------------------------------------
test('12a. weeks and days are Nairobi ones', () => {
  // Monday 1 a.m. in Nairobi is Sunday 22:00 UTC: the new week has begun.
  const mon1am = new Date('2026-11-29T22:00:00Z');
  assert.equal(nairobiDay(mon1am.getTime()), '2026-11-30');
  assert.equal(reportWeek(mon1am).start, '2026-11-30');
  assert.equal(weekDates(mon1am)[0], '2026-11-30');
  assert.equal(reportWeek(mon1am).startMs, Date.parse('2026-11-29T21:00:00Z'));
});

test('12b. typed words are NFC-normalised', () => {
  assert.equal(checkTextAnswer('café', { answer: 'café' }), true);
});

test('12c. "secure" counts only right answers without help', () => {
  // Four right on their own, one wrong, then three right only with a hint: developing, and the newest four hold 3 right.
  const rows = Array.from({ length: 8 }, (_, i) => ({ id: `s${i}`, cskill: 'A', correct: i !== 4, independent: true, hints_used: i >= 5 ? 1 : 0, created_at: iso(T0 + i * 60000) }));
  const r = readSkills(rows, ['A'], { now: T0 + DAY });
  assert.equal(r.skills.A.state, 'developing');
  assert.equal(r.skills.A.secure, false);
});

test('12d. a learner reference linked to two children reports neither', () => {
  const practices = [{ practice_ref: 'p', skill_ids: ['S1'], learner_refs: ['ABCDEFGH', 'JKMNPQRS'] }];
  const links = [{ learner_ref: 'ABCDEFGH', parent_id: 'u1', child_id: 'c1' }, { learner_ref: 'ABCDEFGH', parent_id: 'u2', child_id: 'c2' },
    { learner_ref: 'JKMNPQRS', parent_id: 'u3', child_id: 'c3' }];
  const progress = { u1_cc1: { skills: { S1: { mastered: true, attempts: 3 } } }, u3_cc3: { skills: { S1: { mastered: true, attempts: 3 } } } };
  const st = practiceStatus(practices, links, progress).p;
  assert.equal(st.ABCDEFGH.ambiguous, true);
  assert.deepEqual(st.ABCDEFGH.mastered, []);
  assert.deepEqual(st.JKMNPQRS.mastered, ['S1']);
});
