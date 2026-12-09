// ============================================================================
// NOTHING A CHILD SEES CHANGES BY ACCIDENT.
//
// tests/fixtures/question-snapshot-598b578.json fingerprints, per skill, what
// every skill served at commit 598b578. With only reviewed families on, every
// skill must still match, except the ones listed here, whose content was
// changed on purpose. Adding a skill to CHANGED is a claim that you meant it.
// When a family is marked reviewed, its skill moves into REVIEWED_SO_FAR by
// itself: a skill with a reviewed family is meant to change.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { snapshotSkill } from './helpers/questionSnapshot.mjs';
import { SKILLS } from '../src/ai-tutor/knowledgeGraph.js';
import { FAMILIES } from '../src/ai-tutor/content/families/index.js';
import { setFamilyMode, allOnFrom, isOn } from '../src/ai-tutor/content/families/core.js';
import { EXAMPLE_REDRAWS } from '../src/ai-tutor/content/exampleKind.js';

const BASE = JSON.parse(readFileSync(new URL('./fixtures/question-snapshot-598b578.json', import.meta.url)));
// The 18 mislabelled skills (engine evaluation, 5 Nov 2026), and their aliases.
export const CHANGED = new Set(['G8_SIMULTANEOUS_INTRO', 'G7_TEMPERATURE', 'G9_APPROX_ERRORS', 'G8_SCALE_DRAWING', 'G6_3D_OBJECTS', 'G6_INEQUALITIES', 'G6_MONEY', 'G6_ANGLE_MEASURE', 'G6_MASS', 'G5_MONEY', 'G4_LETTERS', 'G7_DATA_REPRESENT', 'G8_LINEAR_GRAPHS', 'G8_SURFACE_AREA', 'G8_PROBABILITY_COMBINED', 'G9_SPEED_VELOCITY', 'G9_PROBABILITY_ADV', 'G7_CONSTRUCTIONS', 'G9_CONSTRUCTION',
  // F12 (20 Nov 2026): one solution step each, the question and key unchanged.
  'G7_FRACTIONS_COMPARE', 'G7_ANGLE_CONSTRUCTION',
  // F14, 27 Nov 2026: more variants so a sitting does not repeat a question.
  'G8_CONGRUENCE', 'G9_COMPOUND_INTEREST',
  // 2 Dec 2026: "Read the clock." now carries a clock face; the question and key unchanged.
  'G1_TIME', 'G2_TIME', 'G3_TIME',
  // F13, 4 Dec 2026: each question teaches its own skill, in full sentences and shillings.
  'G6_UNIT_CONVERSIONS', 'G6_DATA_COLLECTION', 'G7_INTEGERS_MUL_DIV', 'G7_MONEY_TRANSACTIONS', 'G8_SIMPLE_INTEREST', 'G9_RATES_OF_WORK',
  // F24, 7 Dec 2026: the thing bought fits its price (no 500-shilling mango); the sums are the same kind.
  'G2_MONEY', 'G3_MONEY', 'G4_MONEY', 'G5_MULTIPLICATION', 'G6_MULTIPLICATION', 'G8_RATIO_PROPORTION', 'G8_PROFIT_LOSS',
  // F13, 9 Dec 2026: the last bare legacy items authored (instruction, two hints, steps); the bar-graph difference says so.
  'G6_SQUARES', 'G6_PATTERNS', 'G6_LINES', 'G6_SYMMETRY', 'G6_CAPACITY', 'G6_PIE_CHARTS', 'G8_CUBES_CUBE_ROOTS', 'G8_NUMBER_BASES', 'G8_DATA_GRAPHS']);

test('with only reviewed families on, no other skill serves anything different', () => {
  setFamilyMode('reviewed');
  // Redrawing a worked example (F11, 18 Nov 2026) consumes the seeded stream
  // and shifts every later draw, so fingerprint with redraws off: this test
  // guards the questions; tests/worked-example-kind.test.mjs guards the example.
  const redraws = EXAMPLE_REDRAWS.max; EXAMPLE_REDRAWS.max = 0;
  try {
  const reviewed = new Set(FAMILIES.filter(f => f.reviewed === true).map(f => f.skill));
  const moved = Object.keys(SKILLS).filter(id => !CHANGED.has(id) && !reviewed.has(id) && snapshotSkill(id) !== BASE[id]);
  assert.deepEqual(moved, [], `these skills changed without anyone saying so: ${moved.join(', ')}`);
  } finally { EXAMPLE_REDRAWS.max = redraws; }
});

test('unreviewed families are off for children, and every switch that turns them on is local', () => {
  setFamilyMode('reviewed');
  assert.deepEqual(FAMILIES.filter(f => f.reviewed === false && !f.core && isOn(f)).map(f => f.id), []);
  assert.equal(allOnFrom({ DEV: false, VITE_HOREB_ALL_FAMILIES: '1' }), false, 'a production build must ignore the switch');
  assert.equal(allOnFrom({ DEV: true }), false);
  assert.equal(allOnFrom(undefined), false);
  assert.equal(allOnFrom({ DEV: true, VITE_HOREB_ALL_FAMILIES: '1' }), true);
});
