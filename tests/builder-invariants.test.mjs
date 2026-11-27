// Rules that hold across EVERY question family of every subject and grade, because the problems they catch come from
// shared builders, not single questions (blind review, 27 Nov 2026: docs/qa/blind-review-queue-2026-11-27.md).
import { test } from 'node:test';
import assert from 'node:assert/strict';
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
