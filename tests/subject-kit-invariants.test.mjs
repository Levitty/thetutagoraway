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
