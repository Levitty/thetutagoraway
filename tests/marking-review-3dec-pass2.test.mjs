// ============================================================================
// MARKING AND MASTERY REVIEW, SECOND PASS (3 Dec 2026): one test for each fault,
// with the worked examples the reviewer gave.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { markItem } from '../src/school/homeworkSitting.js';
import { skillState, timeOf, CLIENT_TS_MAX_LAG_DAYS } from '../src/learner/mastery.js';
import { readSkills } from '../src/learner/model.js';
import { memoryStore, allPages, supabaseStore } from '../src/school/homeworkStore.js';
import { doorEvidence } from '../src/school/evidenceDoor.js';
import { practiceStatus } from '../src/school/schoolDoor.js';
import { checkAnswerMatch } from '../src/ai-tutor/answerCheck.js';

const DAY = 86400000;
const NOW = Date.parse('2026-12-03T12:00:00Z');
const iso = (ms) => new Date(ms).toISOString();
const row = (t, extra = {}) => ({ cskill: 'S', correct: true, created_at: iso(t), ...extra });

// 1 ------------------------------------------------------------------------
test('1. rows with no difficulty still count under the old rule when the skill has some with one', () => {
  const prac = [];
  for (let i = 0; i < 8; i++) prac.push(row(NOW - 30 * DAY + i * 3600e3, { id: `p${i}` }));
  for (let i = 0; i < 3; i++) prac.push(row(NOW - 10 * DAY + i * 3600e3, { id: `r${i}` }));
  assert.equal(skillState(prac, { now: NOW }).state, 'mastered');
  // One right easy homework answer must keep it mastered.
  const withHw = [...prac, row(NOW - DAY, { id: 'hw', difficulty: 'easy' })];
  const st = skillState(withHw, { now: NOW });
  assert.equal(st.difficultyKnown, true);
  assert.equal(st.state, 'mastered');
  assert.equal(readSkills(withHw, ['S'], { now: NOW }).skills.S.state, 'mastered');
  // Easy rows alone, however many, are not the old rule's rows: they carry a difficulty.
  const easy = Array.from({ length: 10 }, (_, i) => row(NOW - 30 * DAY + i * 3600e3, { id: `e${i}`, difficulty: 'easy' }));
  assert.notEqual(skillState(easy, { now: NOW }).state, 'mastered');
});

// 2 ------------------------------------------------------------------------
test('2. a phone time is used only when it is up to 7 days before the server time', () => {
  assert.equal(CLIENT_TS_MAX_LAG_DAYS, 7);
  const s = '2026-11-10T10:00:00Z';
  assert.equal(timeOf({ created_at: s, client_ts: '2026-11-08T10:00:00Z' }), Date.parse('2026-11-08T10:00:00Z'));   // synced 2 days late
  assert.equal(timeOf({ created_at: s, client_ts: '2026-11-03T10:00:00Z' }), Date.parse('2026-11-03T10:00:00Z'));   // exactly 7 days
  assert.equal(timeOf({ created_at: s, client_ts: '2026-11-01T10:00:00Z' }), Date.parse(s));                       // 9 days: not believed
  assert.equal(timeOf({ created_at: s, client_ts: '2025-01-01T00:00:00Z' }), Date.parse(s));                       // phone clock in 2025
  assert.equal(timeOf({ created_at: s, client_ts: '2026-11-10T10:00:01Z' }), Date.parse(s));                       // phone clock ahead
  // Phone clock set to 2025, eight right today: judged today, not a year ago.
  const bad = Array.from({ length: 8 }, (_, i) => row(NOW - i * 3600e3, { id: `b${i}`, client_ts: '2025-01-01T00:00:00Z' }));
  const st = skillState(bad, { now: NOW });
  assert.equal(st.state, 'developing');
  assert.match(st.reason, /3 December/);
  // A slow clock (three weeks behind) cannot make an hour-later re-check count as one two weeks on.
  const lag = [];
  for (let i = 0; i < 8; i++) lag.push(row(NOW - 2 * 3600e3 + i * 60e3, { id: `l${i}`, client_ts: iso(NOW - 21 * DAY + i * 60e3) }));
  for (let i = 0; i < 3; i++) lag.push(row(NOW - 3600e3 + i * 60e3, { id: `m${i}` }));
  assert.equal(skillState(lag, { now: NOW }).state, 'developing');
});

// 3 ------------------------------------------------------------------------
test('3. an older exam mark arriving late does not overwrite a newer one', async () => {
  const Q = '0f8fad5b-d9cb-469f-a165-70867728950e';
  const door = { id: 'd1' };
  const item = (marks, at) => ({ learner_ref: 'ABCDEFGH', question_id: Q, outcome_code: 'MATH.G5.NUMBER.FRACTIONS', marks, max_marks: 4, ...(at ? { at } : {}) });
  const store = memoryStore();
  await doorEvidence(door, { action: 'evidence', items: [item(3, '2026-11-20T10:00:00Z')] }, { store });
  // The read sees the newer row: skipped as the same.
  let out = await doorEvidence(door, { action: 'evidence', items: [item(1, '2026-11-10T10:00:00Z')] }, { store });
  assert.equal(out.body.updated, 0);
  assert.equal(out.body.same, 1);
  assert.equal(store.evidence[0].marks, 3);
  // A store whose read missed the row (a parallel call): the insert's correction is refused and counted as the same.
  const racing = { ...store, examEvidence: async () => [] };
  out = await doorEvidence(door, { action: 'evidence', items: [item(1, '2026-11-10T10:00:00Z')] }, { store: racing });
  assert.equal(out.body.saved, 0);
  assert.equal(out.body.updated, 0);
  assert.equal(out.body.same, 1);
  assert.equal(store.evidence[0].marks, 3);
  // A newer correction is written; one with no time does not blank the stored time.
  out = await doorEvidence(door, { action: 'evidence', items: [item(4, '2026-11-25T10:00:00Z')] }, { store });
  assert.equal(out.body.updated, 1);
  assert.equal(store.evidence[0].marks, 4);
  out = await doorEvidence(door, { action: 'evidence', items: [item(2)] }, { store: racing });
  assert.equal(out.body.updated, 1);
  assert.equal(store.evidence[0].marks, 2);
  assert.equal(store.evidence[0].client_ts, '2026-11-25T10:00:00.000Z');
});

test('3b. the Supabase store conditions the update on client_ts, reads client_ts, and counts zero rows as the same', async () => {
  const calls = [];
  // A fake client: the insert is always a duplicate; the update matches no row (the stored one is newer).
  const q = (log) => {
    const b = { _log: log };
    for (const m of ['eq', 'is', 'in', 'order', 'or', 'select', 'update', 'insert']) b[m] = (...a) => { log.push([m, ...a]); if (m === 'select' && log.some(x => x[0] === 'update')) return Promise.resolve({ data: [], error: null }); return b; };
    b.then = (res) => res(log.some(x => x[0] === 'insert') ? { error: { code: '23505' } } : { data: [], error: null });
    return b;
  };
  const admin = { from: () => { const log = []; calls.push(log); return q(log); } };
  const res = await supabaseStore(admin).insertEvidence([{ source: 'school_exam', door_id: 'd1', learner_ref: 'ABCDEFGH', item_ref: 'exam:q', marks: 1, max_marks: 4, client_ts: '2026-11-10T10:00:00Z' }]);
  assert.deepEqual(res, { inserted: 0, updated: 0, same: 1 });
  const upd = calls.find(l => l.some(x => x[0] === 'update'));
  assert.deepEqual(upd.find(x => x[0] === 'or'), ['or', 'client_ts.is.null,client_ts.lte.2026-11-10T10:00:00.000Z']);
  // No time on the incoming row: no condition, and client_ts is not in the patch.
  calls.length = 0;
  await supabaseStore(admin).insertEvidence([{ source: 'school_exam', door_id: 'd1', learner_ref: 'ABCDEFGH', item_ref: 'exam:q', marks: 1, max_marks: 4, client_ts: null }]);
  const upd2 = calls.find(l => l.some(x => x[0] === 'update'));
  assert.equal(upd2.find(x => x[0] === 'or'), undefined);
  assert.equal('client_ts' in upd2.find(x => x[0] === 'update')[1], false);
});

// 4 ------------------------------------------------------------------------
test('4. pages: a short page is not the end, and a row seen twice is kept once', async () => {
  // A server whose max-rows is 500, under PAGE: every page is short.
  const all = Array.from({ length: 1700 }, (_, i) => ({ id: i }));
  const capped = () => ({ range: async (a, b) => ({ data: all.slice(a, Math.min(b + 1, a + 500)), error: null }) });
  assert.equal((await allPages(capped)).length, 1700);
  // A row written between two pages shifts the offsets: the second page repeats one row.
  let n = 0;
  const shifting = () => ({ range: async (a) => { n++; return { data: n === 1 ? all.slice(0, 1000) : n === 2 ? all.slice(999, 1500) : [], error: null }; } });
  const got = await allPages(shifting);
  assert.equal(got.length, 1500);
  assert.equal(new Set(got.map(r => r.id)).size, 1500);
});

// 5 ------------------------------------------------------------------------
test('5. a fraction key lets numbersMatch decide, even with an exact value or a division question', () => {
  assert.equal(checkAnswerMatch('0.67', { answer: '2/3' }), true);
  assert.equal(checkAnswerMatch('0.67', { answer: '2/3', verify: { value: 2 / 3 } }), true);
  assert.equal(checkAnswerMatch('0.67', { answer: '2/3', question: '2 ÷ 3' }), true);
  assert.equal(checkAnswerMatch('0.66', { answer: '2/3', verify: { value: 2 / 3 } }), false);
  // A decimal key with an exact value stays exact.
  assert.equal(checkAnswerMatch('0.75', { answer: '0.8', question: 'Write 4/5 as a decimal.' }), false);
});

// 6 ------------------------------------------------------------------------
test('6. an ambiguous learner reference reads linked: false', () => {
  const practices = [{ practice_ref: 'p', skill_ids: ['S1'], learner_refs: ['ABCDEFGH'] }];
  const links = [{ learner_ref: 'ABCDEFGH', parent_id: 'u1', child_id: 'c1' }, { learner_ref: 'ABCDEFGH', parent_id: 'u2', child_id: 'c2' }];
  const st = practiceStatus(practices, links, {}).p.ABCDEFGH;
  assert.equal(st.ambiguous, true);
  assert.equal(st.linked, false);
});

// 7 ------------------------------------------------------------------------
test('7. a typed answer equal in value to a listed wrong fraction is tagged with its misconception', () => {
  const it = { n: 1, kind: 'typed', question: 'Write 3/12 in its simplest form.', instruction: '', answer: '1/4', accepts: ['1/4'], wrong: [{ value: '3/12', mis: 'MATH.X.NOT_SIMPLIFIED' }] };
  assert.equal(markItem(it, '6/24').mis, 'MATH.X.NOT_SIMPLIFIED');
  assert.equal(markItem(it, '3/12').mis, 'MATH.X.NOT_SIMPLIFIED');
  assert.equal(markItem(it, '1/4').correct, true);
  // A different number is not tagged.
  assert.equal(markItem(it, '1/3').mis, null);
});
