// The subject registry (src/ai-tutor/content/subjects/): adding a subject-grade is adding files, never editing shared ones.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { SUBJECT_GRADES, entryFor, entryOfCskill, allFamilies, bankFamilies, familiesOutsideBank, SUBJECT_ORDER, subjectDef } from '../src/ai-tutor/content/subjects/registry.js';
import { FAMILIES } from '../src/ai-tutor/content/families/index.js';
import { GRADE_FAMILIES } from '../src/ai-tutor/content/families/bank.js';
import { ENGLISH_FAMILIES } from '../src/ai-tutor/content/families/english.js';
import { isSigned } from '../src/ai-tutor/content/families/core.js';
import { subjectOfCskill, SUBJECT_IDS, SUBJECT_PREFIXES } from '../src/learner/subject.js';
import { SUBJECT_DEFS, EXTRA_SUBJECTS } from '../src/ai-tutor/subjectPractice.js';

const root = new URL('..', import.meta.url).pathname;

test('the generated registry files are up to date with the entry files', () => {
  const out = execFileSync('node', ['scripts/build-subject-registry.mjs', '--check'], { cwd: root, encoding: 'utf8' });
  assert.match(out, /up to date/);
});

test('Science Grade 5 and English Grade 5 are the registry entries they were, with the same families', () => {
  assert.deepEqual(SUBJECT_GRADES.map(e => `${e.subject}_g${e.grade}`).sort().filter(k => ['english_g5', 'science_g5'].includes(k)), ['english_g5', 'science_g5']);   // later subject-grades add entries: this one is about these two
  assert.equal(entryFor('science', 5).families.length, 84);
  assert.equal(entryFor('english', 5).families.length, 114);
  assert.deepEqual(SUBJECT_ORDER.slice(0, 2), ['science', 'english']);
  assert.deepEqual(SUBJECT_IDS.slice(0, 3), ['math', 'science', 'english']);
  assert.deepEqual({ MATH: SUBJECT_PREFIXES.MATH, SCIE: SUBJECT_PREFIXES.SCIE, ENGL: SUBJECT_PREFIXES.ENGL }, { MATH: 'math', SCIE: 'science', ENGL: 'english' });
  assert.equal(subjectOfCskill('SCIE.G5.X.Y.Z'), 'science');
  assert.equal(subjectOfCskill('ENGL.G5.X.Y.Z'), 'english');
});

test('the bank holds the science families (as before) and not the English ones; English keeps its own list', () => {
  const sci = entryFor('science', 5).families;
  assert.deepEqual(bankFamilies(), sci);
  assert.deepEqual(GRADE_FAMILIES.slice(0, sci.length), sci);   // first in the grade bank, as SCIENCE_G5 was
  assert.equal(FAMILIES.filter(f => f.subject === 'science').length, 84);
  assert.equal(FAMILIES.filter(f => f.subject === 'english').length, 0);
  assert.deepEqual(familiesOutsideBank().filter(f => f.subject === 'english'), [...entryFor('english', 1).families, ...entryFor('english', 2).families, ...entryFor('english', 3).families, ...entryFor('english', 4).families, ...entryFor('english', 5).families, ...entryFor('english', 6).families, ...entryFor('english', 7).families, ...entryFor('english', 8).families, ...entryFor('english', 9).families]);   // Grade 4, Grade 6 and Grade 7 English joined Grade 5 on 12 Nov 2026; Grades 1-3 on 19 Nov 2026
  assert.deepEqual(ENGLISH_FAMILIES, [...entryFor('english', 1).families, ...entryFor('english', 2).families, ...entryFor('english', 3).families, ...entryFor('english', 4).families, ...entryFor('english', 5).families, ...entryFor('english', 6).families, ...entryFor('english', 7).families, ...entryFor('english', 8).families, ...entryFor('english', 9).families]);
});

test('every entry is complete and every family sits in its own entry', async () => {
  const ids = new Set();
  for (const e of SUBJECT_GRADES) {
    // A subject-grade mapped before any family is written (Kiswahili and English Grades 1-3, 18-19 Nov 2026): allowed while every skill is listed as awaiting or marked nofamily.
    assert.ok(e.families.length > 0 || (e.awaiting?.length && e.awaiting.length === Object.keys(e.map.skills).length) || Object.values(e.map.skills).every(k => k.nofamily), `${e.subject} g${e.grade} has families, or every skill is awaiting or nofamily`);
    for (const f of e.families) {
      assert.ok(!ids.has(f.id), `duplicate family id ${f.id}`);
      ids.add(f.id);
      assert.equal(f.subject, e.subject, f.id);
      assert.equal(entryOfCskill(f.cskill), e, `${f.id} belongs to ${e.subject} g${e.grade}`);
      assert.ok(e.map.skills[f.cskill], `${f.id}: cskill in the map`);
      assert.ok(e.map.outcomes[f.outcome], `${f.id}: outcome in the map`);
    }
    // the declared family files hold exactly the entry's families
    const declared = [];
    for (const file of e.familyFiles) {
      assert.ok(existsSync(new URL(`../src/ai-tutor/content/families/${file}`, import.meta.url)), `${file} exists`);
      declared.push(...(await import(`../src/ai-tutor/content/families/${file}`)).FAMILIES);
    }
    assert.deepEqual(declared.map(f => f.id).sort(), e.families.map(f => f.id).sort(), `${e.subject} g${e.grade}: familyFiles match families`);
  }
  assert.equal(allFamilies().length, ids.size);
});

test('no registry family is on for children while no signed list has an id (the one rule)', () => {
  for (const e of SUBJECT_GRADES) assert.deepEqual(e.signed, [], `${e.signedFile} is empty`);
  assert.equal(allFamilies().filter(isSigned).length, 0);
  for (const s of Object.values(EXTRA_SUBJECTS)) assert.equal(s.skillCount, 0);
});

test('the practice engine reads its subjects from the registry', () => {
  assert.deepEqual(Object.keys(SUBJECT_DEFS).slice(0, 2), ['science', 'english']);
  assert.equal(SUBJECT_DEFS.science.description, 'Science and Technology for Grades 4, 5, 6 from the CBC design');   // Grade 4 joined Grade 5 on 12 Nov 2026, Grade 6 after it
  assert.equal(Object.keys(subjectDef('science').map).length, 93);   // 33 skills in Grade 5, 25 in Grade 4 and 35 in Grade 6
  // Every English skill of Grades 1 to 9 (294 for Grades 4-9 before the depth pass of 18 Nov 2026, which added the speaking, reading-aloud and
  // composition skills; Grades 1-3 joined the same day). A grade with no entry yet has no skills in its file, so it adds nothing.
  assert.equal(Object.keys(subjectDef('english').map).length, [1, 2, 3, 4, 5, 6, 7, 8, 9].reduce((n, g) => n + JSON.parse(readFileSync(new URL(`../curriculum/english/g${g}.json`, import.meta.url), 'utf8')).totals.skills, 0));
});

test('the phone-bundle list names every family file and its signed list', async () => {
  const strip = (await import('../src/ai-tutor/content/subjects/strip.generated.js')).default;
  for (const e of SUBJECT_GRADES) for (const f of e.familyFiles) assert.equal(strip[f], e.signedFile);
});
