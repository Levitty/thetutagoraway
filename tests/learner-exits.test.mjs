// ============================================================================
// LEARNERS WHO LEFT (27 Nov 2026): Tuta's learner_exits closes their HOREB links.
//
// What must hold:
//   the door action takes references only, cleans them, and is the same twice
//   an exited learner's home link (and the family app) shows the polite words,
//   the school's name and nothing of theirs: no homework, no counts, no codes
//   their old homework links (/hw/?c=) close too, and nothing is saved
//   a wrong link still gets the same "not right" answer (nothing learnt about who left)
//   a learner at another school with the same reference is not touched
//   a learner back at the school (returned) opens again
//   the page draws the words as given, escaped
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { learnerHomework } from '../src/school/homeworkLearner.js';
import { doorLearnerExits, exitWords, EXITS_MAX } from '../src/school/exitDoor.js';
import { memoryStore } from '../src/school/homeworkStore.js';
import { linkCheck } from '../src/school/schoolDoor.js';

const SECRET = 'test-secret-0123456789abcdef0123456789abcdef';
const NOW = Date.parse('2026-11-27T09:00:00Z');
const FR = 'MATH.G5.NUMBER.FRACTIONS.EQUIVALENT_FRACTIONS';
const PARENT = '11111111-1111-4111-8111-111111111111';
const CHILD = '22222222-2222-4222-8222-222222222222';
const item = (n) => ({ n, cskill: FR, kind: 'typed', question: `Q${n}`, answer: `A${n}`, wrong: [] });

async function world() {
  const doors = [
    { id: 'd1', code: 'WSL', name: 'Example Academy', secret: SECRET, active: true },
    { id: 'd2', code: 'OTH', name: 'Other School', secret: SECRET, active: true },
  ];
  const store = memoryStore(doors, [{ door_id: 'd1', learner_ref: 'AAAAAAAA', parent_id: PARENT, child_id: CHILD }]);
  const h1 = await store.saveHomework({ door_id: 'd1', homework_ref: crypto.randomUUID(), title: 'Fractions homework', mode: 'online', cskills: [FR], count: 2, versions: 0, due_on: '2026-11-30', approved: [], created_at: '2026-11-25T06:00:00Z' });
  const h2 = await store.saveHomework({ door_id: 'd2', homework_ref: crypto.randomUUID(), title: 'Other homework', mode: 'online', cskills: [FR], count: 2, versions: 0, due_on: '2026-11-30', approved: [], created_at: '2026-11-25T06:00:00Z' });
  await store.saveSittings([
    { homework_id: h1.id, learner_ref: 'AAAAAAAA', code: 'CODEAAAA22', seed: 's', items: [item(1), item(2)], answers: [], status: 'issued' },
    { homework_id: h1.id, learner_ref: 'BBBBBBBB', code: 'CODEBBBB22', seed: 's', items: [item(1), item(2)], answers: [], status: 'issued' },
    { homework_id: h2.id, learner_ref: 'AAAAAAAA', code: 'CODEOTHR22', seed: 's', items: [item(1), item(2)], answers: [], status: 'issued' },
  ]);
  return { store, doors };
}
const linkOf = async (door, ref) => `${door}-${ref}-${await linkCheck(SECRET, door, ref)}`;
const deps = (store, extra = {}) => ({ store, now: () => NOW, ipKey: 'ip-1', userId: async () => null, ...extra });

test('the door takes references only, cleaned, and the same call twice changes nothing', async () => {
  const { store, doors } = await world();
  const r = await doorLearnerExits(doors[0], { action: 'learner_exits', exits: [
    { learner_ref: 'AAAAAAAA', left_on: '2026-11-20', first_name: 'Never kept' }, { learner_ref: 'AAAAAAAA' }, { learner_ref: 'bad' },
    { learner_ref: 'CCCCCCCC', reason: 'revoked', left_on: 'soon' }, { learner_ref: 'DDDDDDDD', reason: 'expelled' }] }, { store });
  assert.deepEqual(r.body, { success: true, closed: 3, reopened: 0 });
  assert.deepEqual(store.exits, [
    { door_id: 'd1', learner_ref: 'AAAAAAAA', reason: 'left', left_on: '2026-11-20' },
    { door_id: 'd1', learner_ref: 'CCCCCCCC', reason: 'revoked', left_on: null },
    { door_id: 'd1', learner_ref: 'DDDDDDDD', reason: 'left', left_on: null },
  ], 'no names kept, an unknown reason is "left", a bad date is dropped');
  await doorLearnerExits(doors[0], { action: 'learner_exits', exits: [{ learner_ref: 'AAAAAAAA', left_on: '2026-11-20' }] }, { store });
  assert.equal(store.exits.length, 3, 'the same again adds nothing');
  assert.equal((await doorLearnerExits(doors[0], { action: 'learner_exits' }, { store })).status, 400);
  const CH = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const many = Array.from({ length: EXITS_MAX + 1 }, (_, i) => ({ learner_ref: 'EEEEEE' + CH[Math.floor(i / 31) % 31] + CH[i % 31] }));
  assert.equal((await doorLearnerExits(doors[0], { action: 'learner_exits', exits: many }, { store })).status, 413);
  assert.equal(store.exits.length, 3, 'too many: nothing saved');
  assert.equal(await doorLearnerExits(doors[0], { action: 'homework_set' }, { store }), null, 'another action is not this one');
});

test('an exited learner\'s home link shows the polite words and nothing of theirs', async () => {
  const { store, doors } = await world();
  await doorLearnerExits(doors[0], { action: 'learner_exits', exits: [{ learner_ref: 'AAAAAAAA' }] }, { store });
  const r = await learnerHomework({ action: 'learner_home', link: await linkOf('WSL', 'AAAAAAAA') }, deps(store));
  assert.equal(r.status, 410);
  assert.deepEqual(r.body, { success: false, left: true, school: 'Example Academy',
    error: 'This link no longer works because this learner has left Example Academy. Ask the school if you think this is wrong.' });
  // The family app: the same, for the linked child.
  const app = await learnerHomework({ action: 'learner_home', child: CHILD }, deps(store, { userId: async () => PARENT }));
  assert.equal(app.status, 410); assert.equal(app.body.left, true); assert.equal(app.body.home, undefined);
  // Someone else at the school, and the same reference at another school, still open.
  assert.equal((await learnerHomework({ action: 'learner_home', link: await linkOf('WSL', 'BBBBBBBB') }, deps(store))).status, 200);
  const other = await learnerHomework({ action: 'learner_home', link: await linkOf('OTH', 'AAAAAAAA') }, deps(store));
  assert.equal(other.status, 200); assert.equal(other.body.home.todo[0].title, 'Other homework');
  // A wrong check on the exited learner is still just wrong: nothing to learn about who has left.
  const wrong = await learnerHomework({ action: 'learner_home', link: 'WSL-AAAAAAAA-ZZZZ' }, deps(store));
  assert.equal(wrong.status, 404); assert.equal(wrong.body.left, undefined);
});

test('their old homework links close too, and nothing is saved', async () => {
  const { store, doors } = await world();
  await doorLearnerExits(doors[0], { action: 'learner_exits', exits: [{ learner_ref: 'AAAAAAAA', reason: 'revoked' }] }, { store });
  for (const action of ['open', 'start', 'answer', 'leave']) {
    const r = await learnerHomework({ action, code: 'CODEAAAA22', n: 1, response: 'A1' }, deps(store));
    assert.equal(r.status, 410); assert.equal(r.body.left, true);
    assert.equal(r.body.error, 'This link no longer works because Example Academy has stopped it. Ask the school if you think this is wrong.');
    assert.equal(r.body.title, undefined, 'not even the title');
  }
  const s = store.sittings.find(x => x.code === 'CODEAAAA22');
  assert.equal(s.status, 'issued'); assert.deepEqual(s.answers, []);
  assert.equal(store.evidence.length, 0);
  assert.equal((await learnerHomework({ action: 'open', code: 'CODEOTHR22' }, deps(store))).status, 200, 'the same reference at another school is another learner');
  assert.equal((await learnerHomework({ action: 'open', code: 'CODEBBBB22' }, deps(store))).status, 200);
});

test('a learner back at the school opens again', async () => {
  const { store, doors } = await world();
  await doorLearnerExits(doors[0], { action: 'learner_exits', exits: [{ learner_ref: 'AAAAAAAA' }] }, { store });
  assert.deepEqual((await doorLearnerExits(doors[0], { action: 'learner_exits', returned: ['AAAAAAAA', 'nope'] }, { store })).body, { success: true, closed: 0, reopened: 1 });
  assert.equal((await learnerHomework({ action: 'learner_home', link: await linkOf('WSL', 'AAAAAAAA') }, deps(store))).status, 200);
  assert.equal((await learnerHomework({ action: 'open', code: 'CODEAAAA22' }, deps(store))).status, 200);
  // Exits at one school are never cleared by another.
  await doorLearnerExits(doors[0], { action: 'learner_exits', exits: [{ learner_ref: 'AAAAAAAA' }] }, { store });
  await doorLearnerExits(doors[1], { action: 'learner_exits', returned: ['AAAAAAAA'] }, { store });
  assert.equal((await learnerHomework({ action: 'open', code: 'CODEAAAA22' }, deps(store))).status, 410);
});

test('the words, and the page draws them escaped with nothing else', () => {
  assert.equal(exitWords('', 'left'), 'This link no longer works because this learner has left the school. Ask the school if you think this is wrong.');
  for (const w of [exitWords('A & B', 'left'), exitWords('A & B', 'revoked')]) assert.ok(!/[—\u{1F300}-\u{1FAFF}]/u.test(w), 'no em dashes, no emojis');
  const page = readFileSync(new URL('../public/hw/index.html', import.meta.url), 'utf8');
  assert.match(page, /var gone = function \(r\) \{ return '<p class="brand">HOREB<\/p><h1>This link no longer works<\/h1><p class="lead">' \+ esc\(r\.error\) \+ '<\/p>'; \};/);
  assert.equal((page.match(/if \(r\.left\) \{ app\.innerHTML = gone\(r\); return; \}/g) || []).length, 2, 'both the home and the homework page');
  const tpl = readFileSync(new URL('../scripts/school-practice.template.ts', import.meta.url), 'utf8');
  assert.match(tpl, /p\.action === "learner_exits"/);
  const mig = readFileSync(new URL('../supabase/migrations/20261127_school_learner_exits.sql', import.meta.url), 'utf8');
  assert.match(mig, /create table if not exists public\.school_learner_exits/);
  assert.match(mig, /revoke all on public\.school_learner_exits from anon, authenticated/);
});
