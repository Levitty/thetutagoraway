// Creative Activities Grade 3 against the curriculum map HOREB owns (curriculum/creative_activities/g3.json), built on 19 Nov 2026
// from the KICD Grade 3 outcomes to the Grade 5 Maths standard: two or more prerequisites per skill reaching Grade 2 (and Grade 2-3
// Maths and Environmental Activities), four misconceptions per skill, a teaching pack for every sub-strand, practical outcomes
// marked by the teacher with the KICD rubric. First question families 19 Nov 2026 (entry creativearts_g3.js, one subject with
// Creative Arts); the skills with none (movement, listening, performance) are in creativeactivities_g3_awaiting.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { creativeArtsDepthTests } from './helpers/creativeArtsDepth.mjs';

const { AWAITING } = await import('../src/ai-tutor/content/families/creativeactivities_g3_awaiting.js');

creativeArtsDepthTests({ grade: 3, outcomes: 61, dir: 'creative_activities', subject: 'creativeactivities', entrySubject: 'creativearts', noFamilies: AWAITING });

const J = (n) => JSON.parse(readFileSync(new URL(`../curriculum/creative_activities/g${n}.json`, import.meta.url), 'utf8'));
test('creativeactivities Grade 3: prerequisites name Grade 1 and 2 skills, never their outcomes', () => {
  const lower = new Set([J(1), J(2)].flatMap(g => g.sub_strands.flatMap(s => s.skills.map(k => k.code))));
  const pre = J(3).sub_strands.flatMap(s => s.skills.flatMap(k => k.prerequisites)).filter(p => /^CREA\.G[12]\./.test(p.requires));
  assert.ok(pre.length >= 20);
  for (const p of pre) assert.ok(lower.has(p.requires) && p.kind === 'skill', `${p.requires} is not a Grade 1 or 2 skill`);
});
