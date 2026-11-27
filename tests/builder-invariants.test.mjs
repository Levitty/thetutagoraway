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
