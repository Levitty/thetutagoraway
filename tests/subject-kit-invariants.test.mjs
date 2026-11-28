// Rules for the subject kits (subject_kit.js and the <subject>_g<N>_lib.js files that build on it), from the blind review of
// the non-language subjects (28 Nov 2026: docs/qa/blind-review-queue-2026-11-28-subjects.md on qa/blind-review-nov28-subjects).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { ALL_FAMILIES } from './lib/all-family-draws.mjs';

const FAM_DIR = new URL('../src/ai-tutor/content/families/', import.meta.url);
const short = (rows) => [...new Set(rows)].slice(0, 15);
// The subject-grades whose families are built by T() (and, before 28 Nov, S()) in their _lib.js.
const KIT_LIBS = readdirSync(FAM_DIR).filter(f => /^[a-z]+_g\d_lib\.js$/.test(f) && !/^(english|kiswahili|eng)_/.test(f));
const kitOf = (f) => `${f.subject}_g${f.grade ?? String(f.cskill || '').match(/\.G(\d)\./)?.[1]}`;
const KITS = new Set(KIT_LIBS.map(f => f.replace('_lib.js', '')));
const kitFamilies = (b = "T") => ALL_FAMILIES.filter(f => f.builder === b);
const draws = (f, n) => { const out = []; for (let i = 0; i < n; i++) { const d = f.draw(); if (d) out.push(d); } return out; };

// 2. T() put the false step at a place chosen by a hash of the question, so a procedure could open with its false step
//    ("She spread them on the bare ground. | She washed and peeled the mangoes. | ..."). It goes second or last, never first.
test('in every subject-kit find-the-mistake family the false step is never the first step, and it moves', () => {
  const bad = [], fixed = [];
  const spots = kitFamilies().filter(f => f.form === 'spot');
  assert.ok(spots.length >= 81, `only ${spots.length} kit spot families found`);
  for (const f of spots) {
    const places = new Set();
    for (const d of draws(f, 40)) {
      const w = d.working || [];
      if (w.length < 3) continue;
      const at = w.findIndex(s => !s.ok);
      places.add(at);
      if (at === 0) bad.push(`${f.id}: ${w.map(s => s.text).join(' | ').slice(0, 120)}`);
    }
    if (places.size === 1) fixed.push(f.id);
  }
  assert.deepEqual(short(bad), []);
  assert.deepEqual(short(fixed), []);
});

// 3. Science Grade 5 causal chains were all observation, wrong rule, conclusion: the false step was Step 2 in every draw.
test('every Science Grade 5 find-the-mistake family puts its false step in more than one place', () => {
  const one = [];
  const fams = ALL_FAMILIES.filter(f => f.id.startsWith('sci5.') && f.form === 'spot');
  assert.ok(fams.length >= 10);
  for (const f of fams) {
    const places = new Set(draws(f, 80).map(d => (d.working || []).findIndex(s => !s.ok)));
    if (places.size < 2) one.push(`${f.id}: always step ${[...places][0] + 1}`);
  }
  assert.deepEqual(short(one), []);
});

// 5. Safeguarding (scripts/lib/audience-lint.mjs, extended 28 Nov 2026): corporal punishment as a motive or as normal,
//    colourism, an emergency number made light of, a child scavenging, and the deprivation the first lint missed.
import { readFileSync } from 'node:fs';
import { audienceProblem } from '../scripts/lib/audience-lint.mjs';

test('the safeguarding lint flags a person shown in want or harmed, and leaves curriculum facts, abuse taught as wrong, cooking, animals and similes alone', () => {
  for (const t of ['Only so they are not beaten', 'Only to avoid a beating', 'A beating', 'Only no beating', 'Only my fair skin',
    '999 only for sweets', 'Call 116 for fun', 'The father beat the boy so he would obey',
    'A father spends money on alcohol and the family goes hungry.', 'Kioko\'s family has little food but shares with a visitor.',
    'Achieng\'s family farms a small plot that may not feed everyone.', 'She keeps one pad on all day to save money.', 'Mercy uses one pad from morning until night to save pads.',
    'Juma says he has no toy because he has no money.', 'A gunny-bag mattress', 'Mtoto huyu hana chakula leo.',
    'Mary shares her lunch with a hungry friend.', 'A pupil came to school hungry. What should the teacher do?',
    'Amina gave her last coin away, though she had not eaten all day.', 'Wekesa says his family cannot afford a balanced meal.',
    'Otieno sees broken glass bottles at a dump. Should he collect them to sell?', 'You see a used syringe on the dumping site. Pick it to sell'])
    assert.ok(audienceProblem(t), t);
  for (const t of ['Ali beats the ox so it ploughs faster. Is this caring?', 'Beat the eggs until they are fluffy.', 'The eggs are beaten.',
    'Her heart is beating fast.', 'The beating of drums', 'Dial 999 in an emergency.', 'Jesus fed the hungry crowd.',
    // Maths counts that happen to contain a help number (precheck false positives, merge of 28 Nov)
    'She has 4 packets and 12 loose sweets, 112 sweets in all.', 'There are 53,116 sweets to share between 2 children.', 'Is 60,911 sweets an even number?',
    'A girl is beaten badly at home. Which right is broken?', 'Elias says a hard caning is good discipline. Which step has the mistake?',
    'He had no money and could not pay for his needs', 'Take waste to the dump or collection point.',
    // curriculum facts about causes and effects (Social Studies, Agriculture), animal stories and similes (builder-fixes review)
    'Children go without food when crops fail.', 'Some children have no food during drought.', 'Families go hungry when the rains fail.',
    'When a family cannot afford school fees, a child may drop out.', 'Sungura alikuwa na njaa kali.', 'Simba hana chakula.',
    'The hare ran on, though he had not eaten.', 'Every day Hare grew more hungry.', 'He was as hungry as a wolf.'])
    assert.equal(audienceProblem(t), null, t);
});

test('no string in any family source breaks the audience or safeguarding lint (every case, not only the ones a draw shows)', () => {
  const bad = [];
  for (const file of readdirSync(FAM_DIR).filter(x => x.endsWith('.js'))) {
    const src = readFileSync(new URL(file, FAM_DIR), 'utf8').split('\n').filter(l => !/^\s*\/\//.test(l)).join('\n');
    for (const m of src.matchAll(/'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\]|\\.)*)`/g)) {
      const w = audienceProblem((m[1] ?? m[2] ?? m[3]).replace(/\\'/g, "'"));
      if (w) bad.push(`${file}: ${w}`);
    }
  }
  assert.deepEqual(short(bad), []);
});

// 1. S() in the ten Grade 7-9 kits showed one family-wide explanation for every case and tagged each wrong option with the
//    misconception at its list position. Its 183 trios (549 families) now use T(): own explanation, own misconception.
const S_KITS = ['integratedscience_g9', 'socialstudies_g9', 'cre_g7', 'cre_g8', 'agriculture_g7', 'agriculture_g8', 'creativearts_g7',
  'creativearts_g8', 'pretechnical_g8', 'pretechnical_g9'];

test('S() is gone from the ten Grade 7-9 subject kits and nothing calls it', () => {
  for (const k of S_KITS) {
    const lib = readFileSync(new URL(`${k}_lib.js`, FAM_DIR), 'utf8');
    assert.ok(!/export const S\b/.test(lib), `${k}_lib.js still exports S()`);
    for (const f of readdirSync(FAM_DIR).filter(x => x.startsWith(`${k}_`) && /_[a-z]\.js$/.test(x)))
      assert.ok(!/\.\.\.S\(/.test(readFileSync(new URL(f, FAM_DIR), 'utf8')), `${f} still calls S()`);
  }
});

const caseView = (f, n = 80) => {
  const byQ = new Map();
  for (const d of draws(f, n)) byQ.set(d.question, { why: d.steps?.[1], wrongs: (d.options || []).filter(o => !o.right) });
  return byQ;
};
const chooseT = () => kitFamilies().filter(f => f.form !== 'spot');

test('every former S() case carries its own explanation; only the 19 Nov T() trios keep the skill summary', () => {
  let own = 0, summary = 0; const partial = [];
  for (const f of chooseT()) {
    const v = caseView(f), whys = new Set([...v.values()].map(x => x.why));
    if (v.size < 2) continue;
    if (whys.size === v.size) own++;
    else if (whys.size === 1) summary++;
    else partial.push(`${f.id}: ${v.size} questions, ${whys.size} explanations`);
  }
  assert.deepEqual(short(partial), []);
  assert.ok(own >= 366, `only ${own} T() families carry their own explanation per case (366 came from S())`);
  assert.ok(summary <= 230, `${summary} T() families share one explanation (the 115 trios of 19 Nov have 230; no new ones)`);
});

test('no T() family tags its wrong options by list position, as S() did (each row 0, 1, 2 in the order written)', () => {
  const bad = chooseT().filter(f => f.tagRows?.length >= 3 && f.tagRows.every(t => t.length >= 3 && t.every((x, k) => x === k)))
    .map(f => f.id);
  assert.deepEqual(short(bad), []);
  assert.ok(chooseT().every(f => Array.isArray(f.tagRows)), 'T() records each row\'s misconception tags');
});

test('the explanation a child reads after a wrong option starts with that case\'s own reason', () => {
  const bad = [];
  for (const f of chooseT()) for (const [q, { why, wrongs }] of caseView(f, 30))
    for (const w of wrongs) if (why && !w.why.startsWith(why)) bad.push(`${f.id}: ${q.slice(0, 60)} / ${w.text}`);
  assert.deepEqual(short(bad), []);
});

// 2b. The compact S() writers (Social Studies G4-G8, Agriculture G4-G6): unnumbered steps are separate statements, so the
//     false one moves; numbered steps are a chain of reasoning and need cases written with the false step last (listed in
//     the 28 Nov report: Science G4, Creative Arts G4-G5, Social Studies G4-G7).
test('unnumbered find-the-mistake steps in Social Studies and Agriculture never keep the false step in one place', () => {
  const fixed = [];
  for (const f of ALL_FAMILIES.filter(f => /^(socialstudies|agriculture)[4-8]\./.test(f.id) && f.form === 'spot')) {
    const ws = draws(f, 40).map(d => d.working || []).filter(w => w.length >= 3 && !/^(Step|Hatua)\s+\d/.test(w[0].text));
    if (ws.length < 10) continue;
    const places = new Set(ws.map(w => w.findIndex(s => !s.ok)));
    if (places.size === 1) fixed.push(`${f.id}: always step ${[...places][0] + 1}`);
    if (places.has(0)) fixed.push(`${f.id}: false step first`);
  }
  assert.deepEqual(short(fixed), []);
});

// 4. The same for the numbered reasoning chains in the other kits (28 Nov 2026): each family gained cases with the false step last.
const CHAIN_KITS = ['socialstudies4.', 'socialstudies6.', 'socialstudies7.', 'socialstudies5.', 'science4.', 'creativearts4.', 'creativearts5.'];
test('numbered find-the-mistake chains in the fixed kits put the false step in more than one place', () => {
  const one = [];
  for (const pre of CHAIN_KITS) {
    for (const f of ALL_FAMILIES.filter(f => f.id.startsWith(pre) && f.form === 'spot')) {
      const places = new Set(draws(f, 80).map(d => (d.working || []).findIndex(s => !s.ok)));
      if (places.size < 2) one.push(`${f.id}: always step ${[...places][0] + 1}`);
    }
  }
  assert.deepEqual(short(one), []);
});
