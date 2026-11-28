// Rules that hold across EVERY question family of every subject and grade, because the problems they catch come from
// shared builders, not single questions (blind review, 27 Nov 2026: docs/qa/blind-review-queue-2026-11-27.md).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { allDraws, isTyped } from './lib/all-family-draws.mjs';
import { splitCue, gapPlan, showCue, letterCue } from '../src/ai-tutor/content/families/gap_cue.js';

const LANG = new Set(['english', 'kiswahili']);
const short = (rows) => [...new Set(rows)].slice(0, 15);

// 1. A typed gap must say which word is wanted, or a correct answer the author did not think of is marked wrong.
test('no typed gap in English or Kiswahili without a cue, unless its author promised one answer (gap_cue.js)', () => {
  const bad = allDraws().filter(({ f, p }) => LANG.has(f.subject) && isTyped(p) && /___/.test(p.question) && !/\([^()]+\)/.test(p.question) && !p.gapClosed)
    .map(({ f, p }) => `${f.id}: ${p.question.slice(0, 90)}`);
  assert.deepEqual(short(bad), []);
});

test('the gap cue kit: {cue} is shown after the gap and never left in the sentence; an uncued pool is not typed', () => {
  assert.deepEqual(splitCue('Kamau is ___ Baraka. {tall}'), { text: 'Kamau is ___ Baraka.', cue: 'tall' });
  assert.equal(showCue({ text: 'Kamau is ___ Baraka.', cue: 'tall' }), 'Kamau is ___ (tall) Baraka.');
  const plain = Array.from({ length: 6 }, (_, i) => ({ text: `Sentence ${i} ___.`, cue: null, right: 'word' }));
  assert.equal(gapPlan(plain).typed, null);
  assert.equal(gapPlan(plain, { closed: true }).typed.length, 6);
  assert.ok(gapPlan(plain, { letters: true }).typed.every(it => it.cue && it.cue.split(', ').sort().join('') === 'dorw'));
  for (let i = 0; i < 50; i++) assert.notEqual(letterCue('bed').replace(/, /g, ''), 'bed');
  for (const { p } of allDraws()) assert.ok(!/\{[^{}]*\}/.test(p.question), `a {cue} left in: ${p.question}`);
});

// 2. No wrong option is the key rearranged or solved ("x = 40 ÷ 5" beside "5x = 40"): two options would be right.
import { equivalentWrongs, parseEquation, solve } from '../src/ai-tutor/content/families/equation_check.js';
import { toProblem } from '../src/ai-tutor/content/families/core.js';
import { ALL_FAMILIES } from './lib/all-family-draws.mjs';

test('the equation checker solves the key and finds a wrong option that is equivalent to it', () => {
  assert.equal(solve(parseEquation('5x = 40')), 8);
  assert.equal(solve(parseEquation('x ÷ 6 = 7')), 42);
  assert.equal(solve(parseEquation('m − 50 = 100')), 150);
  const opts = (key, ...wrong) => [{ text: key, right: true }, ...wrong.map(text => ({ text, right: false }))];
  assert.deepEqual(equivalentWrongs(opts('5x = 40', 'x = 40 ÷ 5', 'x = 5 × 40', '5 + x = 40')), ['x = 40 ÷ 5']);
  assert.deepEqual(equivalentWrongs(opts('m − 50 = 100', 'm = 150', '50 − m = 100')), ['m = 150']);
  assert.deepEqual(equivalentWrongs(opts('a + 6 = 23', 'a = 23 + 6', 'a − 6 = 23')), []);
  assert.equal(parseEquation('5 1/4 m'), null);
});

test('no wrong option equals the key numerically, in any family (the raw draws, before drawFamily filters them)', () => {
  const bad = [];
  for (const f of ALL_FAMILIES) for (let i = 0; i < 12; i++) {
    let d; try { d = f.draw(); } catch { break; }
    if (!d) continue;
    let p; try { p = toProblem(f, d); } catch { break; }
    if (!p.choices || !p.optionTruth) continue;
    const e = equivalentWrongs(p.choices.map((text, j) => ({ text, right: p.optionTruth[j] })));
    if (e.length) bad.push(`${f.id}: key ${p.answer}, also true ${e.join(', ')}`);
  }
  assert.deepEqual(short(bad), []);
});

// 3. The right amount written another way is not a wrong option (g6.mixed.add-cloth offered 6 5/4 m beside 7 1/4 m),
//    a "mistake" is a real mistake (g6d.mass.multiply-spot called 900 kg "more than 1,000 kg"), and a key answers the
//    question asked (g5c.dat.tf.complete asked for a total and keyed one row).
import { sameValueWrongs, numberValue } from '../src/ai-tutor/content/families/equation_check.js';
import { drawFamily } from '../src/ai-tutor/content/families/core.js';

test('numbers in options are read as values: mixed numbers, fractions, decimals, units', () => {
  assert.deepEqual(numberValue('7 1/4 m'), { v: 7.25, unit: 'm' });
  assert.deepEqual(numberValue('30/16'), { v: 30 / 16, unit: '' });
  assert.deepEqual(numberValue('1,250 kg'), { v: 1250, unit: 'kg' });
  assert.equal(numberValue('Step 3'), null);
  const opts = [{ text: '7 1/4 m', right: true }, { text: '6 5/4 m', right: false }, { text: '6 1/4 m', right: false }];
  assert.deepEqual(sameValueWrongs(opts, 'How much rope does she have now?'), ['6 5/4 m']);
  assert.deepEqual(sameValueWrongs(opts, 'Give the answer as a mixed number in its simplest form.'), []);
});

test('no wrong option has the value and unit of the key unless the question asks for a form, in any family', () => {
  const bad = [];
  for (const f of ALL_FAMILIES) for (let i = 0; i < 12; i++) {
    let d; try { d = f.draw(); } catch { break; }
    if (!d) continue;
    let p; try { p = toProblem(f, d); } catch { break; }
    if (!p.choices || !p.optionTruth) continue;
    const e = sameValueWrongs(p.choices.map((text, j) => ({ text, right: p.optionTruth[j] })), p.question);
    if (e.length) bad.push(`${f.id}: key ${p.answer}, same value ${e.join(', ')}`);
  }
  assert.deepEqual(short(bad), []);
});

const n = (s) => Number(String(s).replace(/,/g, ''));
test('no explanation a child reads states a false "more than" or "less than" between two amounts in one unit', () => {
  const RE = /(\d[\d,]*(?:\.\d+)?)\s*([a-z]+)\s+is\s+(more|less|bigger|smaller|greater)\s+than\s+(\d[\d,]*(?:\.\d+)?)\s*([a-z]+)/gi;
  const bad = [];
  for (const { f, p } of allDraws()) for (const t of [p.explain, ...(p.solutionSteps || []), ...(p.misconceptions || []).map(m => m.feedback)].filter(Boolean)) {
    for (const m of String(t).matchAll(RE)) {
      if (m[2].toLowerCase() !== m[5].toLowerCase()) continue;
      const up = /more|bigger|greater/i.test(m[3]);
      if (up ? !(n(m[1]) > n(m[4])) : !(n(m[1]) < n(m[4]))) bad.push(`${f.id}: ${m[0]}`);
    }
  }
  assert.deepEqual(short(bad), []);
});

test('g5c.dat.tf.complete keys the frequency it asks for', () => {
  const f = ALL_FAMILIES.find(x => x.id === 'g5c.dat.tf.complete');
  for (let i = 0; i < 30; i++) {
    const { p } = drawFamily(f);
    const row = p.model.data.rows.find(r => r.cells[2] === '?');
    assert.match(p.question, new RegExp(`frequency of ${row.cells[0]}`));
    const tally = row.cells[1];
    assert.equal(Number(p.answer), (tally.match(/\[\|\|\|\|\/\]/g) || []).length * 5 + (tally.replace(/\[\|\|\|\|\/\]/g, '').match(/\|/g) || []).length);
  }
});

// 4. The false step of a find-the-mistake working moves from draw to draw, or a child learns the place, not the idea
//    (Kiswahili Grade 7 S() put it last every time; sp() in every Grade 7-9 kit now uses subject_kit.js movable()).
import { arrange } from '../src/ai-tutor/content/families/subject_kit.js';

test('arrange() moves a false step to second or last, renumbers, and keeps the first step first', () => {
  const steps = [['Hatua 1: Wanjiru ni jina la msichana.', true], ['Hatua 2: Ni jina mahususi.', true], ['Hatua 3: Kwa hiyo ni nomino ya kawaida.', false]];
  const seen = new Set();
  for (let i = 0; i < 60; i++) {
    const s = arrange(steps);
    const at = s.findIndex(([, ok]) => !ok);
    seen.add(at);
    assert.equal(s[0][0], 'Hatua 1: Wanjiru ni jina la msichana.');
    s.forEach(([t], j) => assert.match(t, new RegExp(`^Hatua ${j + 1}: `)));
    if (at === 1) assert.equal(s[1][0], 'Hatua 2: Ni nomino ya kawaida.');
  }
  assert.deepEqual([...seen].sort(), [1, 2]);
});

// Causal chains (observation, wrong rule, what follows) keep the wrong rule in the middle by design: their content must be
// rewritten to move it. They are listed so the list can only shrink.
const CHAIN_GRADES = new Set(['sci5', 'g5c', 'science4', 'socialstudies4', 'socialstudies5', 'socialstudies6', 'socialstudies7']);
test('in every subject-grade the false step is not in one place in more than 80% of draws (chain-style grades listed)', () => {
  const by = {};
  for (const { f, p } of allDraws()) {
    if (!p.workingTruth) continue;
    const g = f.id.split('.')[0], at = p.workingTruth.indexOf(false);
    (by[g] ||= { n: 0, at: {} }).n++;
    by[g].at[at] = (by[g].at[at] || 0) + 1;
  }
  const fixed = Object.entries(by).filter(([, v]) => v.n >= 20 && Math.max(...Object.values(v.at)) / v.n > 0.8).map(([g]) => g);
  assert.deepEqual(fixed.filter(g => !CHAIN_GRADES.has(g)), []);
});

// 5. Templates: no prefix that exists only to pass a gate, no computer floats, no unit symbol standing as a word.
import { kidNumbers, unitWords } from '../src/ai-tutor/content/families/child_text.js';
import { childText } from './lib/all-family-draws.mjs';

test('no question starts with a "Practising" label (it existed only to get past the gate, which now compares workings properly)', () => {
  const bad = allDraws().filter(({ p }) => /^Practising\b/.test(p.question)).map(({ f, p }) => `${f.id}: ${p.question.slice(0, 70)}`);
  assert.deepEqual(short(bad), []);
});

test('child_text: floats become the number a child reads; unit symbols standing as words become words', () => {
  assert.equal(kidNumbers('16 ÷ 3 = 5.333333333333333'), '16 ÷ 3 = 5 1/3');
  assert.equal(kidNumbers('x ≤ 14.333333333333334'), 'x ≤ 14 1/3');
  assert.equal(kidNumbers('0.1 + 0.2 = 0.30000000000000004'), '0.1 + 0.2 = 0.3');
  assert.equal(kidNumbers('log 0.00001 and 0.424242...'), 'log 0.00001 and 0.424242...');
  assert.equal(unitWords('Musa uses a quarter of a km. How many m is that?'), 'Musa uses a quarter of a kilometre. How many metres is that?');
  assert.equal(unitWords('It reads 3 km 26 m. A g/cm³ value. a t-shirt.'), 'It reads 3 km 26 m. A g/cm³ value. a t-shirt.');
});

test('no computer float (a number kidNumbers would still rewrite) in any text a child reads, in any family', () => {
  const bad = [];
  for (const { f, p } of allDraws()) for (const t of childText(p)) if (kidNumbers(t) !== t) bad.push(`${f.id}: ${t.slice(0, 80)}`);
  assert.deepEqual(short(bad), []);
});

test('no unit symbol stands as a word ("a l", "How many m") in any Maths text a child reads', () => {
  const bad = [];
  for (const { f, p } of allDraws()) if (!f.subject || /^math/.test(f.subject)) for (const t of childText(p)) if (unitWords(t) !== t) bad.push(`${f.id}: ${t.slice(0, 80)}`);
  assert.deepEqual(short(bad), []);
});

// 6. Wrong-answer feedback is about this question: no word from another item, no English inside Kiswahili.
import { fits, fitFeedback } from '../src/ai-tutor/content/families/feedback_fit.js';

test('feedback_fit: a library line about koti/goti is not shown for kitapu; an English gloss is not shown in Kiswahili', () => {
  const line = "Neno lenye maana ya 'a coat' ni 'koti'. 'goti' lina maana ya 'a knee'.";
  assert.equal(fitFeedback(line, ['Andika neno kwa tahajia sahihi: kitapu', 'kitabu'], 'Kitabu kina sauti /b/.', 'sw'), 'Kitabu kina sauti /b/.');
  assert.equal(fits('Neno lenye maana ya "to wash clothes" ni "fua".', ['Mama ___ nguo.', 'anafua'], 'sw'), false);
  assert.equal(fits('Listen to the sound, not the letter.', ['She ate ___ apple.'], 'en'), true);
  assert.equal(fits('"Uniform" starts with the sound "yoo".', ['She ate ___ apple.'], 'en'), false);
});

test('no English or Kiswahili wrong-answer feedback quotes a word that is not in its question, and none in Kiswahili has English', () => {
  const bad = [];
  for (const { f, p } of allDraws()) {
    if (f.subject !== 'english' && f.subject !== 'kiswahili') continue;
    const lang = f.subject === 'kiswahili' ? 'sw' : 'en';
    const ctx = [p.question, ...(p.choices || []), p.answer, ...(p.accepts || []), p.passage?.text, p.passage?.title, ...(p.shownSteps || []), ...(p.solutionSteps || []), ...(p.misconceptions || []).map(m => m.when)];
    for (const m of p.misconceptions || []) for (const s of String(m.feedback || '').split(/(?<=[.!?])\s+(?=["'‘“(]?[\p{Lu}\d])/u)) if (!fits(s, ctx, lang)) bad.push(`${f.id}: ${s.slice(0, 90)}`);
  }
  assert.deepEqual(short(bad), []);
});

// 7. The Whitestar audience rule: no learner, classmate or friend going hungry, no child's family unable to afford basics.
import { audienceProblem } from '../scripts/lib/audience-lint.mjs';
import { precheckItem } from '../scripts/lib/item-precheck.mjs';

test('the audience lint flags a hungry or deprived child and leaves the curriculum topic alone', () => {
  for (const t of ['Mary shares her lunch with a hungry friend.', 'A classmate comes to school without lunch.', 'Wekesa says his family cannot afford a balanced meal.', 'Mwanafunzi mmoja ana njaa darasani.', 'Baraka sees a hungry child at school.'])
    assert.ok(audienceProblem(t), t);
  for (const t of ['Which is a cause of poverty?', 'Jesus cares for the hungry, and we should care too.', 'Every day Hare grew more hungry.', 'Join "I was hungry." and "I ate." with because.', 'Njaa ni ya ngeli ya I-I: njaa inauma.'])
    assert.equal(audienceProblem(t), null, t);
  assert.ok(precheckItem({ question: 'A pupil came to school hungry. What should the teacher do?', answer: 'x' }).some(f => f.id === 'audience' && f.level === 'hard'));
});

test('no family of any subject shows a hungry or deprived child (Whitestar audience rule)', () => {
  const bad = [];
  for (const { f, p } of allDraws()) for (const t of childText(p)) { const w = audienceProblem(t); if (w) bad.push(`${f.id}: ${w}`); }
  assert.deepEqual(short(bad), []);
});

// 8. Typed gaps again (28 Nov 2026): the ~210 Grade 4-8 English and Grade 4-6 Kiswahili gap pools drawn as tap
//    questions on 27 Nov were given cues ({cue}, closedPool, letterPool). A gap family may draw as a tap question only
//    if it is listed here with its reason, so the list can only shrink.
const TAP_ONLY_GAPS = {
  'english4.ref.gap': 'answers are phrases with an article: a newspaper, the newspaper',
  'english6.affix.gap': 'the gap is inside a word: a cue there would split it',
  'english8.silent.gap': 'castle, write and knife have a silent e as well',
  'kiswahili4.nomino.gap': 'any noun fits; the skill is telling which word is a noun',
  'kiswahili4.vielezi.gap': 'any adverb fits (haraka, mbio, upesi)',
  'kiswahili5.nomino.pekee.gap': 'any name fits',
  'kiswahili5.nomino.kawaida.gap': 'any noun fits',
  // Grades 1-3 Kiswahili (kiswahili_lower_kit.js): not yet cued (the one-answer frames wingi, wingi2, angu, huyo, ako, yule
  // and ake are closed pools and typed since 28 Nov 2026)
  ...Object.fromEntries(['kiswahili1.huyu', 'kiswahili1.kanusha', 'kiswahili1.hiki', 'kiswahili1.vitendo', 'kiswahili1.kinyume',
    'kiswahili2.nafsi.kitenzi', 'kiswahili2.vifungu.milki', 'kiswahili2.kanusha', 'kiswahili2.huu', 'kiswahili2.vielezi', 'kiswahili2.kinyume',
    'kiswahili3.nafsi.kitenzi', 'kiswahili3.wingi4.kitenzi', 'kiswahili3.kanusha', 'kiswahili3.hili', 'kiswahili3.mahali', 'kiswahili3.kinyume'].map(k => [`${k}.gap`, 'lower kit, not yet cued'])),
};
const gapDraws = () => allDraws().filter(({ f, p }) => LANG.has(f.subject) && f.kind === 'type' && /___/.test(p.question));

test('a type-the-gap family draws as a tap question only if it is listed with its reason (the list can only shrink)', () => {
  const tapped = [...new Set(gapDraws().filter(({ p }) => !isTyped(p)).map(({ f }) => f.id))].sort();
  assert.deepEqual(tapped.filter(id => !TAP_ONLY_GAPS[id]), [], 'a gap family that is not listed draws as a tap question');
  assert.ok(tapped.length <= 31, `${tapped.length} tap-only gap families (31 on 28 Nov 2026, 212 the day before)`);
  const stale = Object.keys(TAP_ONLY_GAPS).filter(id => !tapped.includes(id) && ALL_FAMILIES.some(f => f.id === id));
  assert.deepEqual(stale, [], 'listed as tap only but now typed: take it off the list');
});

test('every typed gap has one accepted-answer set, no listed mistake in it, and its cue in the stem unless closed', () => {
  const bad = [];
  for (const { f, p } of gapDraws()) {
    if (!isTyped(p)) continue;
    const ok = new Set([p.answer, ...(p.accepts || [])].map(String));
    if (!p.answer) bad.push(`${f.id}: no answer`);
    for (const m of p.misconceptions || []) if (ok.has(String(m.when))) bad.push(`${f.id}: the mistake "${m.when}" is also accepted: ${p.question.slice(0, 70)}`);
    if (!p.gapClosed && !/\([^()]+\)/.test(p.question)) bad.push(`${f.id}: no cue: ${p.question.slice(0, 70)}`);
    if (!p.gapClosed && !/___ \([^()]+\)|\([^()]+\)"?$|\([^()]+\)\W*$/.test(p.question.replace(/"$/, ''))) bad.push(`${f.id}: the cue is not by the gap or at the end: ${p.question.slice(0, 70)}`);
  }
  assert.deepEqual(short(bad), []);
});

test('closedPool and letterPool mark a pool for every gap builder that reads it', async () => {
  const { closedPool, letterPool } = await import('../src/ai-tutor/content/families/gap_cue.js');
  const a = closedPool([['x ___.', 'y', ['z', 'M'], 'b']]), b = letterPool([]);
  assert.equal(a.closed, true); assert.equal(b.letters, true);
  for (const lib of ['eng_lib', 'english_g4_lib', 'english_g6_lib', 'english_g7_lib', 'english_g8_lib', 'kiswahili_g4_lib', 'kiswahili_g5_lib', 'kiswahili_g6_lib', 'kiswahili_lower_kit'])
    assert.match(readFileSync(new URL(`../src/ai-tutor/content/families/${lib}.js`, import.meta.url), 'utf8'), /closed: closed \|\| pool\.closed, letters: letters \|\| pool\.letters/, lib);
});

import { asQuestion } from '../src/ai-tutor/content/families/core.js';
test('"Do not ..." keeps its full stop; "Do you ..." becomes a question', () => {
  assert.equal(asQuestion('Be careful. Do not hurt yourselves.'), 'Be careful. Do not hurt yourselves.');
  assert.equal(asQuestion('Do you like tea.'), 'Do you like tea?');
});

// 9. The audience rule holds in what a teacher reads too: every curriculum map and teaching pack (curriculum/**.json,
//    engine/data/curriculum/*.json). A teacher showing "a classmate with no lunch" to a Whitestar class breaks it as much
//    as a question does.
import { readdirSync, statSync } from 'node:fs';
test('no curriculum map or teaching pack shows a hungry or deprived child (Whitestar audience rule)', () => {
  const root = new URL('../', import.meta.url).pathname;
  const walk = (d) => readdirSync(d).flatMap(n => { const p = `${d}/${n}`; return statSync(p).isDirectory() ? walk(p) : p.endsWith('.json') ? [p] : []; });
  const strings = (v, out = []) => { if (typeof v === 'string') out.push(v); else if (v && typeof v === 'object') for (const x of Object.values(v)) strings(x, out); return out; };
  const files = [...walk(`${root}curriculum`), ...walk(`${root}engine/data/curriculum`)];
  assert.ok(files.some(f => f.includes('/teaching/')) && files.length > 100, 'the curriculum files were not found');
  const bad = [];
  for (const f of files) for (const s of strings(JSON.parse(readFileSync(f, 'utf8')))) { const w = audienceProblem(s); if (w) bad.push(`${f.slice(root.length)}: ${w}`); }
  assert.deepEqual(short(bad), []);
  for (const t of ['Point at the picture of a child with no lunch.', 'Write: She gave her lunch to a hungry boy.']) assert.ok(audienceProblem(t), t);
  assert.equal(audienceProblem('He was as hungry as a wolf.'), null);
});

// 10. kidNumbers rewrites only floating-point artefacts (28 Nov 2026: g8c.dec.to-standard-form showed "a width of 0 m"
//     for 0.0000047 m, and g8c.dec.recurring-to-fraction showed "0.59..." for 0.59595959...).
test('kidNumbers leaves small and recurring numbers the builder meant, and still fixes computer floats', () => {
  for (const t of ['a width of 0.0000047 m', '0.000000315 kg', '0.59595959...', '0.59595959…', '0.142857142857 recurring', '3.1415926', '1.2345678 × 10⁻⁷'])
    assert.equal(kidNumbers(t), t);
  assert.equal(kidNumbers('2.0000000000000004'), '2');
  assert.equal(kidNumbers('0.7000000000000001 m'), '0.7 m');
  assert.equal(kidNumbers('100 ÷ 7 = 14.285714285714286'), '100 ÷ 7 = 14 2/7');
  assert.equal(kidNumbers('55.55555555555556 ml'), '55 5/9 ml');   // 14 decimals, 16 digits: still a float
  assert.equal(kidNumbers('166.66666666666666 ml'), '166 2/3 ml');
  assert.equal(kidNumbers('123456.7890123 m'), '123456.7890123 m');   // a long number written on purpose is not rounded
});

const supsToInt = (s) => Number(s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]/g, (c) => ({ '⁻': '-' }[c] ?? '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c))));
test('g8c.dec.to-standard-form shows the number its key is, and g8c.dec.recurring-to-fraction the decimal of its key', () => {
  const sf = ALL_FAMILIES.find(x => x.id === 'g8c.dec.to-standard-form'), rec = ALL_FAMILIES.find(x => x.id === 'g8c.dec.recurring-to-fraction');
  for (let i = 0; i < 40; i++) {
    const { p } = drawFamily(sf);
    const shown = Number(/(\d[\d,]*(?:\.\d+)?)\s*(?:m|kg|g|shillings|people|s|km|litres)?\b[^\d]*Which is this number/.exec(p.question)[1].replace(/,/g, ''));
    const [, a, e] = /^([\d.]+) × 10([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)$/.exec(p.answer);
    assert.ok(shown > 0 && Math.abs(shown - Number(a) * 10 ** supsToInt(e)) < 1e-12 * Math.max(1, shown), `${p.question} | ${p.answer}`);
  }
  for (let i = 0; i < 40; i++) {
    const { p } = drawFamily(rec);
    const [, dec] = /(\d+\.\d{4,})(?:\.\.\.|…)/.exec(p.question);
    const [n, d] = p.answer.split('/').map(Number);
    assert.ok(Math.abs(Number(dec) - n / d) < 1e-3, `${p.question} | ${p.answer}`);
  }
});

// 11. Maths Grade 7-9 find-the-mistake (blind review 28 Nov 2026): the false step moves (spot_openings.js), the question
//     asks for the FIRST mistake because a mistake is carried into later lines, and g7.construct.arc-reasons has one true reason.
import { OPENINGS } from '../src/ai-tutor/content/families/spot_openings.js';
const mathsSpot = (re) => ALL_FAMILIES.filter(f => (!f.subject || /^math/.test(f.subject)) && re.test(f.id));
test('no Grade 5-9 Maths find-the-mistake family puts its false step in one place in more than 80% of draws', () => {
  const stuck = [];
  for (const f of mathsSpot(/^(g[789]|g5c\.|g6d\.)/)) {
    const at = {}; let n = 0;
    for (let i = 0; i < 40; i++) { let r; try { r = drawFamily(f, 200); } catch { break; } if (!r.p.workingTruth) break; n++; const b = r.p.workingTruth.indexOf(false); at[b] = (at[b] || 0) + 1; }
    if (n >= 20 && Math.max(...Object.values(at)) / n > 0.8) stuck.push(`${f.id} ${JSON.stringify(at)}`);
  }
  assert.deepEqual(stuck, []);
  for (const id of Object.keys(OPENINGS)) assert.ok(ALL_FAMILIES.some(f => f.id === id), `spot_openings.js names no family ${id}`);
});
test('an opening line given by gen() goes in front in about half the draws, and "Step N:" lines are renumbered', async () => {
  const { withOpening } = await import('../src/ai-tutor/content/families/spot_openings.js');
  const w = [{ text: 'Step 1: A.', ok: true }, { text: 'Step 2: B.', ok: false }];
  let front = 0;
  for (let i = 0; i < 200; i++) { const r = withOpening('no-such-family', {}, w, 'The sum is 3 + 4.');
    if (r.length === 3) { front++; assert.deepEqual(r.map(s => s.text), ['Step 1: The sum is 3 + 4.', 'Step 2: A.', 'Step 3: B.']); assert.deepEqual(r.map(s => s.ok), [true, true, false]); }
    else assert.deepEqual(r, w); }
  assert.ok(front > 60 && front < 140, String(front));
  assert.deepEqual(withOpening('no-such-family', {}, w), w);
});
test('the opening line is true, never the false step, and the steps are renumbered', () => {
  for (const id of Object.keys(OPENINGS)) {
    const f = ALL_FAMILIES.find(x => x.id === id);
    for (let i = 0; i < 20; i++) {
      const { p } = drawFamily(f);
      assert.equal(p.workingTruth.filter(t => !t).length >= 1, true);
      assert.equal(p.mc.length, p.shownSteps.length);
      assert.equal(p.answer, `Step ${p.workingTruth.indexOf(false) + 1}`);
      if (p.workingTruth.length && !/undefined|NaN/.test(p.shownSteps[0])) continue;
      assert.fail(`${id}: ${p.shownSteps[0]}`);
    }
  }
});
test('Maths find-the-mistake questions ask for the first mistake', () => {
  const bad = [];
  for (const f of mathsSpot(/^g\d/)) for (let i = 0; i < 3; i++) { let r; try { r = drawFamily(f, 200); } catch { break; } const p = r.p; if (!p.workingTruth) break;
    if (/One step is wrong|Which step has the mistake\?|Which step is wrong\?/.test(p.question)) bad.push(`${f.id}: ${p.question.slice(-60)}`);
    if (!/first step that has a mistake/.test(p.instruction)) bad.push(`${f.id}: instruction ${p.instruction}`); }
  assert.deepEqual(short(bad), []);
});
test('g7.construct.arc-reasons offers one true reason: the same-width reason is not a wrong option for the joining step', () => {
  const f = ALL_FAMILIES.find(x => x.id === 'g7.construct.arc-reasons');
  let seen = 0;
  for (let i = 0; i < 80; i++) { const { p } = drawFamily(f); if (!/join the corner/.test(p.question)) continue; seen++;
    assert.ok(!p.choices.includes('So that the crossing point is the same distance from each of the two marks on the arms'));
    assert.ok(p.choices.includes('So that the new line is as long as the two arms')); }
  assert.ok(seen > 5);
});

// 12. A question after a closing quotation mark, or ending with a quoted sentence, ends with "?" (English G7-8 blind reviews).
test('asQuestion adds "?" after a closing quote and after a quoted sentence that ends a question', () => {
  assert.equal(asQuestion('Asha says, "Homework does not help anyone." Which is the polite way to disagree.'), 'Asha says, "Homework does not help anyone." Which is the polite way to disagree?');
  assert.equal(asQuestion('Which word is the conjunction in this sentence: "We ran because it rained."'), 'Which word is the conjunction in this sentence: "We ran because it rained."?');
  assert.equal(asQuestion('Type the missing word in the sentence. "How ___ you?"'), 'Type the missing word in the sentence. "How ___ you?"');
  assert.equal(asQuestion('Choose the word: "Mama is cooking."'), 'Choose the word: "Mama is cooking."');
  // a quote with no end mark of its own is a punctuation item: no "?" beside it (english7.endmark.mark)
  assert.equal(asQuestion('Which mark ends this sentence: "Look out, the glass is falling"'), 'Which mark ends this sentence: "Look out, the glass is falling"');
  const bad = allDraws().filter(({ f, p }) => f.subject === 'english' && /(^|[.?!]["”]?\s+)(Which|What|Who|Why|How)\b[^.?!"]*\.$/.test(p.question)).map(({ f, p }) => `${f.id}: ${p.question.slice(-70)}`);
  assert.deepEqual(short(bad), []);
});
test('the audience lint also flags a child who has not eaten or wears torn clothes', () => {
  assert.ok(audienceProblem('Amina gave her last coin away, though she had not eaten all day.'));
  assert.ok(audienceProblem("Wanjiru laughed at the new girl's torn shoes."));
});

// 13. S() kits (Grades 7-9): each wrong answer is coded for its own row, and no library line names another row
//     (blind reviews of Kiswahili G8-G9 and English G9, 28 Nov 2026).
import { makeKit } from '../src/ai-tutor/content/families/subject_kit.js';
test('rowCase files a wrong answer under the code about its row and never shows another row\'s worked example', () => {
  const MIS = { M_A: 'Sisi ni nafsi ya kwanza wingi.', M_B: 'Huyu huonyesha aliye karibu.', M_C: 'Wawili ni kiwakilishi cha idadi.' };
  const kit = makeKit({ subject: 'kiswahili', grade: 8, prefix: 'KISW', signed: [], map: { skills: {}, outcomes: {}, misFeedback: MIS } });
  const [, , w] = kit.rowCase('Ni kiwakilishi kipi cha kuonyesha mtu aliye karibu?', 'huyu', ['yule', 'wao', 'ninyi'], 'Huyu, huyo na yule huonyesha.', ['M_A', 'M_B', 'M_C']);
  assert.deepEqual(w.map(x => x[1]), ['M_B', 'M_B', 'M_B']);
  assert.ok(w.every(x => !x[2].includes('Sisi ni nafsi')));
  const [, , w2] = kit.rowCase('Wanafunzi walifika. ___ walikaa mbele.', 'Wao', ['Sisi', 'Mimi', 'Wewe'], 'Wao ni nafsi ya tatu wingi.', ['M_A', 'M_B', 'M_C']);
  assert.equal(w2[0][1], 'M_A'); assert.match(w2[0][2], /Sisi ni nafsi/);
  assert.match(w2[1][2], /Jibu ni "Wao", si "Mimi"\./);
});
test('in every Grade 7-9 subject-kit family a wrong answer\'s library line shares a word with its question or options', () => {
  const bad = [];
  const words = (t) => new Set([...String(t).toLowerCase().matchAll(/[\p{L}]{4,}/gu)].map(m => m[0]));
  for (const { f, p } of allDraws()) {
    if (!/^(agriculture|cre|creativearts|english|integratedscience|kiswahili|pretechnical|socialstudies)[789]\./.test(f.id) || !p.choices) continue;
    const ctx = words([p.question, ...p.choices].join(' '));
    for (const m of p.misconceptions || []) if (/Sisi ni nafsi ya kwanza wingi/.test(m.feedback) && !ctx.has('sisi')) bad.push(`${f.id}: ${m.when} | ${m.feedback}`);
  }
  assert.deepEqual(short(bad), []);
  const vn = ALL_FAMILIES.find(x => x.id === 'kiswahili8.vn.direct');
  for (let i = 0; i < 40; i++) { const { p } = drawFamily(vn); if (p.answer !== 'huyu') continue;
    for (const m of p.misconceptions) assert.ok(!/Sisi ni nafsi/.test(m.feedback), m.feedback); }
});

// 14. Kiswahili G8-G9 reading: a skill about one kind of text draws only that kind (persuasion, debate, instructions).
test('Kiswahili Grade 8 and 9 persuasion, debate and instructions families draw only texts of their kind, in both halves', async () => {
  for (const g of [8, 9]) {
    const { PASSAGES, LISTENS } = await import(`../src/ai-tutor/content/families/kiswahili_g${g}_passages.js`);
    const kindOf = new Map([...PASSAGES, ...(LISTENS || [])].map(p => [p.title, p.kind]));
    for (const [tag, kind] of [['ushawishi', 'ushawishi'], ['mjadala', 'mjadala'], ['maagizo', 'maagizo']]) for (const half of ['a', 'b']) {
      const f = ALL_FAMILIES.find(x => x.id === `kiswahili${g}.read.${tag}.${half}`);
      if (!f) continue;
      for (let i = 0; i < 25; i++) { const d = f.draw(); if (!d) continue; const t = (d.listening || d.passage).title; assert.equal(kindOf.get(t), kind, `${f.id}: ${t}`); }
    }
  }
});

// 15. English Grade 9 reading keys are whole answers (blind review 28 Nov 2026: "The writer suggests.", "a deep hole
//     drilled", "People are discussing whether." keyed as right, often the shortest option).
test('no English Grade 9 reading key stops mid-phrase, and the key is not the shortest option in most rows', async () => {
  const { PASSAGES, LISTENS } = await import('../src/ai-tutor/content/families/english_g9_passages.js');
  const rows = [...PASSAGES, ...LISTENS].flatMap(p => Object.values(p.q).flat());
  const END = /\b(the|a|an|of|and|or|but|with|for|from|in|on|at|by|whether|that|suggests|uses|send|showing|drilled|collect)\.?"?$/i;
  const OK = new Set(['gave a job to', 'stop the flow of']);   // word meanings that stand in for a verb (employed, block)
  assert.deepEqual(rows.filter(r => END.test(r[1]) && !OK.has(r[1])).map(r => r[1]), []);
  assert.deepEqual(rows.filter(r => /^"[^"]*\.$/.test(r[1])).map(r => r[1]), [], 'a quotation that is not closed');
  const shortest = rows.filter(r => r[1].length < Math.min(...r.slice(2).filter(x => typeof x === 'string').map(x => x.length))).length;
  assert.ok(shortest / rows.length < 0.25, `${shortest} of ${rows.length} keys are the shortest option`);
  const summaries = rows.filter(r => /best summary/.test(r[0]));
  assert.ok(summaries.every(r => r[1].split(/\s+/).length >= 8), 'a "best summary" key that is one short detail');
});

// 16. A gap glued to its verb stem with whole words as options ("Aliamka ___oga." + "akaoga") shows the stem as the cue.
test('no subject-kit tap question glues the gap to a stem its options already contain', () => {
  const bad = [];
  for (const { f, p } of allDraws()) { if (!p.choices) continue; const g = /___(\p{L}+)/u.exec(p.question);
    if (g && p.choices.some(c => c.length > g[1].length && c.endsWith(g[1]))) bad.push(`${f.id}: ${p.question.slice(0, 70)}`); }
  assert.deepEqual(short(bad), []);
  const kk = ALL_FAMILIES.find(x => x.id === 'kiswahili9.kk.direct');
  for (let i = 0; i < 30; i++) { const { p } = drawFamily(kk); assert.ok(!/___\p{L}/u.test(p.question), p.question); }
});
