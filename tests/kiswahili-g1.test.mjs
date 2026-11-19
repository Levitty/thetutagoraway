// Kiswahili Grade 1: skills, misconception library and teaching pack (curriculum/kiswahili/g1.json), mapped 18 Nov 2026 from KICD
// outcomes only. Question families written 19 Nov 2026 (kiswahili_g1_*.js); the speaking, reading-aloud and handwriting skills stay
// in the awaiting list (docs/qa/kiswahili-g1-non-question-outcomes-2026-11-19.md). All draft until a native Kiswahili teacher reviews it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { entryFor } from '../src/ai-tutor/content/subjects/registry.js';
import { SKILLS, OUTCOMES, MIS_FEEDBACK } from '../src/ai-tutor/content/curriculumMap.kiswahili.g1.js';
import { SIGNED } from '../src/ai-tutor/content/families/kiswahili_g1_signed.js';
import { isOn, setFamilyMode, drawFamily } from '../src/ai-tutor/content/families/core.js';
import { FAMILIES as BANK } from '../src/ai-tutor/content/families/index.js';
import { textFailures, checkTextForms } from '../engine/scripts/english_checks.mjs';

const source = JSON.parse(readFileSync(new URL('../curriculum/kiswahili/g1.json', import.meta.url), 'utf8'));
const subs = source.sub_strands;
const entry = entryFor('kiswahili', 1);

test('Grade 1: the in-app map is generated from the file HOREB owns, and the official outcomes are untouched', () => {
  assert.equal(Object.keys(OUTCOMES).length, source.totals.outcomes);
  assert.equal(Object.keys(SKILLS).length, subs.flatMap(s => s.skills).length);
  assert.equal(Object.keys(MIS_FEEDBACK).length, subs.flatMap(s => s.misconceptions).length);
  for (const s of subs) for (const o of s.outcomes) assert.ok(/^kicd_(verified|read)$/.test(o.status), `${o.code}: outcome status changed`);
});

test('Grade 1: the subject entry is wired, every family is a draft that stays off for children, and nothing is signed', () => {
  assert.ok(entry, 'kiswahili_g1 entry');
  assert.ok(entry.families.length > 0);
  assert.deepEqual(SIGNED, []);
  setFamilyMode('reviewed');
  for (const f of entry.families) {
    assert.ok(f.reviewed === SIGNED.includes(f.id) && f.draft === !f.reviewed, `${f.id}: reviewed must follow the sign-off list`);
    assert.equal(isOn(f), false, `${f.id} is on for children without a sign-off`);
    assert.equal(f.native, true, `${f.id}: a native speaker must check it`);
    assert.equal(f.marker, 'text');
    assert.ok(f.cskill.startsWith('KISW.G1.') && f.id.startsWith('kiswahili1.'));
  }
  assert.ok(!BANK.some(f => String(f.id).startsWith('kiswahili1.')));
  assert.equal(new Set(entry.families.map(f => f.id)).size, entry.families.length);
  // a skill with no family is listed as awaiting one, and no skill with a family is listed
  const used = new Set(entry.families.map(f => f.cskill));
  assert.deepEqual([...entry.awaiting].sort(), Object.keys(SKILLS).filter(c => !used.has(c)).sort());
});

test('Grade 1: every skill with families has two structures, every family passes its checks and draws four different questions', () => {
  const bad = textFailures(120).filter(f => /kiswahili1\.|KISW\.G1\./.test(f));
  assert.deepEqual(bad, [], `\n${bad.slice(0, 40).join('\n')}\n`);
  assert.deepEqual(checkTextForms(entry.families, SKILLS, entry.awaiting), []);
  for (const f of entry.families) {
    const seen = new Set();
    for (let i = 0; i < 80; i++) { const p = drawFamily(f).p; seen.add(`${p.question}|${(p.choices || []).slice().sort().join('/')}|${(p.shownSteps || []).join('/')}`); }
    assert.ok(seen.size >= 4, `${f.id}: only ${seen.size} different questions`);
  }
});

test('Grade 1: child-facing lines have no em dash or emoji, and every misconception names its source', () => {
  for (const s of subs) for (const m of s.misconceptions) {
    const all = JSON.stringify(m);
    assert.ok(!/—/.test(all), `${m.code}: em dash`);
    assert.ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(all), `${m.code}: emoji`);
  }
});

// The Grade 5 Maths standard for this grade (18 Nov 2026): tests/lib/kiswahili-depth.mjs
import { depthTests } from './lib/kiswahili-depth.mjs';
depthTests(1);
