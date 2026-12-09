// ============================================================================
// EVERY GRADE 4–9 QUESTION COMES WITH HELP (feedback F13, 9 Dec 2026)
//
// The tester found legacy items served bare: "Survey of 50 students:
// football=7 ...", Grade 6 capacity with no instruction or worked example, and
// a Grade 8 bar-graph question whose instruction said "Read the value" while it
// asked for a difference. Nine skills still served such items on 9 Dec. This
// draws every Grade 4–9 skill from its own content (families off) and fails any
// question with no instruction, fewer than two hints or no solution steps, so a
// bare item cannot come back. Skills that only serve families
// (REPLACED_SKILLS) are covered by the family tests.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateProblem } from '../src/ai-tutor/problemGenerators.js';
import { SKILLS } from '../src/ai-tutor/knowledgeGraph.js';
import { REPLACED_SKILLS } from '../src/ai-tutor/content/families/index.js';

const ids = Object.keys(SKILLS).filter(id => SKILLS[id].grade >= 4 && SKILLS[id].grade <= 9 && !REPLACED_SKILLS.has(id));

test('every Grade 4–9 question has an instruction, two hints and steps', () => {
  const bare = [];
  for (const id of ids) {
    for (let i = 0; i < 30; i++) {
      const p = generateProblem(id, { noFamilies: true });
      const why = !p.instruction ? 'no instruction' : (p.hints || []).length < 2 ? 'fewer than two hints' : !(p.solution?.steps?.length) ? 'no steps' : null;
      if (why) { bare.push(`${id}: ${why} (${p.question})`); break; }
    }
  }
  assert.deepEqual(bare, [], bare.join('\n'));
});

const num = (s) => Number(String(s).replace(/,/g, ''));

test('the newly authored skills answer their own questions', () => {
  for (let i = 0; i < 200; i++) {
    const c = generateProblem('G6_CAPACITY', { noFamilies: true });
    const m = c.question.match(/^Write (\d+) l (\d+) ml in millilitres\.$/);
    if (m) assert.equal(num(c.answer), Number(m[1]) * 1000 + Number(m[2]), c.question);
    const pie = generateProblem('G6_PIE_CHARTS', { noFamilies: true });
    const a = pie.question.match(/shows (\d+) \w+\. The sector .* angle of (\d+)°/);
    if (a) assert.equal(num(pie.answer), Math.round(Number(a[2]) * Number(a[1]) / 360), pie.question);
    const b = generateProblem('G8_NUMBER_BASES', { noFamilies: true });
    const to = b.question.match(/^Write (\d+) \(base ten\) in base (\d)\.$/);
    if (to) assert.equal(b.answer, Number(to[1]).toString(Number(to[2])), b.question);
    const from = b.question.match(/^Write (\d+) \(base (\d)\) in base ten\.$/);
    if (from) assert.equal(num(b.answer), parseInt(from[1], Number(from[2])), b.question);
    const s = generateProblem('G8_SIMULTANEOUS_INTRO', { noFamilies: true });
    const [x, y] = s.answer.match(/x=(-?\d+), y=(-?\d+)/).slice(1).map(Number);
    for (const e of s.question.match(/(\d*)x \+ (\d*)y = (\d+)/g)) {
      const [, p, q, r] = e.match(/(\d*)x \+ (\d*)y = (\d+)/);
      assert.equal((Number(p || 1)) * x + (Number(q || 1)) * y, Number(r), s.question);
    }
    const pat = generateProblem('G6_PATTERNS', { noFamilies: true });
    const seq = pat.question.match(/pattern ([\d, ]+), \.\.\.\?/);
    if (seq) { const v = seq[1].split(', ').map(Number); assert.equal(num(pat.answer), v[4] + (v[1] - v[0]), pat.question); }
  }
});

test('the Grade 8 bar-graph difference question says it is a difference', () => {
  for (let i = 0; i < 200; i++) {
    const p = generateProblem('G8_DATA_GRAPHS', { noFamilies: true });
    if (/How many more/.test(p.question)) assert.match(p.instruction, /difference/i, p.instruction);
  }
});
