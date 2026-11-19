// The family kit for Environmental Activities Grade 1 (shared kit: subject_kit.js). sfam({ id, cs, form, rung, gen }) builds a family;
// cs is the skill code without 'ENVI.G1.'. choose, typed and spot write the gen(): see subject_kit.js.
// Grade 1 children are six to eight years old: every question is short, one idea, and read aloud by a parent or the voice tutor.
import { makeKit, pick, shuffle, tbl } from './subject_kit.js';
import { SKILLS, OUTCOMES, MIS_FEEDBACK } from '../curriculumMap.environmentalactivities.g1.js';
import { SIGNED } from './environmentalactivities_g1_signed.js';

export { pick, shuffle, tbl };
export const { choose, typed, spot, sfam } = makeKit({
  subject: 'environmentalactivities', grade: 1, prefix: 'ENVI', signed: SIGNED,
  map: { skills: SKILLS, outcomes: OUTCOMES, misFeedback: MIS_FEEDBACK },
});

// A case, written short: C(question, right, why, [wrong, 'M_CODE'], ...) -> the case choose() takes.
export const C = (q, r, why, ...wrongs) => [q, r, wrongs, why];
// A misconception-code helper: const b = w('M_E1_BED_'); b('wrong text', 'FOOD_OK') -> ['wrong text', 'M_E1_BED_FOOD_OK'].
export const w = (prefix) => (text, code) => [text, prefix + code];
// A family, written short: F(id, skill, form, rung, kind, [hint1, hint2], cases, outcomeLetter?).
export const F = (id, cs, form, rung, kind, h, cases, oc) => sfam({ id: `environmentalactivities1.${id}`, cs, oc, form, rung, kind, gen: choose(cases, { h }) });
