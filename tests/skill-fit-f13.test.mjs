// ============================================================================
// EACH QUESTION TEACHES ITS OWN SKILL, IN FULL SENTENCES (feedback F13)
//
// The tester found items that passed every marking check while teaching
// something else: "1 × 3" for multiplying integers, "24 chairs in 2 hours, how
// many in one hour?" for Grade 9 rates of work, "if she had exactly KSh 5,000
// plus the charge" for mobile money, "simple interest on 1000" with no
// shillings, and shorthand legacy items ("football=7, volleyball=?",
// "Convert 5.5 km to meters"). Each rule below is the skill's own idea, checked
// over many draws so a template that drifts back fails here.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateProblem } from '../src/ai-tutor/problemGenerators.js';

const draws = (id, n = 300) => Array.from({ length: n }, () => generateProblem(id));
const text = (p) => `${p.instruction || ''} ${p.question}`;

test('G7_INTEGERS_MUL_DIV always has a negative number, and no factor of 0 or 1', () => {
  for (const p of draws('G7_INTEGERS_MUL_DIV')) {
    if (p.choices || p.options || !/^[()\-\d\s×÷]+$/.test(p.question.trim())) continue; // families ask in words
    assert.match(p.question, /-\d/, `no negative number: ${p.question}`);
    assert.doesNotMatch(p.question, /(^|[^\d])[01]\)?\s*[×÷]|[×÷]\s*\(?-?[01](?!\d)/, `trivial factor: ${p.question}`);
  }
});

test('G9_RATES_OF_WORK never asks a one-step "how many in ONE hour" sum', () => {
  for (const p of draws('G9_RATES_OF_WORK')) {
    assert.doesNotMatch(text(p), /in ONE hour\?|rate per hour\./, p.question);
    if (/already run for/.test(p.question)) assert.fail(`subtraction-only remaining-work item: ${p.question}`);
  }
});

test('G7_MONEY_TRANSACTIONS withdrawal is one clear question', () => {
  for (const p of draws('G7_MONEY_TRANSACTIONS')) assert.doesNotMatch(p.question, /If she had exactly/, p.question);
});

test('G8_SIMPLE_INTEREST is in shillings', () => {
  for (const p of draws('G8_SIMPLE_INTEREST', 100)) {
    if (/simple interest/i.test(p.question) && /\d{4}/.test(p.question.replace(/,/g, ''))) assert.match(p.question, /KSh|shilling/, p.question);
  }
});

test('G6_UNIT_CONVERSIONS and G6_DATA_COLLECTION are full sentences with Kenyan spelling and help', () => {
  for (const id of ['G6_UNIT_CONVERSIONS', 'G6_DATA_COLLECTION']) {
    for (const p of draws(id, 150)) {
      assert.doesNotMatch(p.question, /\bmeters?\b|\w=\d|=\?/, `${id}: ${p.question}`);
      assert.match(p.question, /\?$/, `${id}: not a sentence question: ${p.question}`);
      assert.ok(p.instruction, `${id}: no instruction`);
      assert.ok((p.hints || []).length >= 2, `${id}: fewer than two hints`);
      assert.ok(p.solution?.steps?.length, `${id}: no solution steps`);
    }
  }
});

test('every new rate-of-work and money key is a whole, positive number that follows from the question', () => {
  for (const p of draws('G9_RATES_OF_WORK')) {
    const v = Number(p.answer);
    assert.ok(Number.isInteger(v) && v > 0, `${p.question} => ${p.answer}`);
    const m = p.question.match(/^(\d+) workers take (\d+) days .* would (\d+) workers take\?$/);
    if (m) assert.equal(v * Number(m[3]), Number(m[1]) * Number(m[2]), p.question);
    const t = p.question.match(/in (\d+) hours and tap B fills it in (\d+) hours\. Tap A runs alone for (\d+) hours/);
    if (t) { const [a, b, w] = t.slice(1).map(Number); assert.ok(Math.abs(w / a + v * (1 / a + 1 / b) - 1) < 1e-9, p.question); }
  }
  for (const p of draws('G7_MONEY_TRANSACTIONS')) {
    const m = p.question.replace(/,/g, '').match(/has KSh (\d+) .* withdraws KSh (\d+) .* charge of KSh (\d+)/);
    if (m) assert.equal(Number(p.answer), Number(m[1]) - Number(m[2]) - Number(m[3]), p.question);
  }
});
