// The family kit for Creative Activities Grade 3 (shared kit: subject_kit.js). sfam({ id, cs, form, rung, gen }) builds a family;
// cs is the skill code without 'CREA.G3.'. choose, typed and spot write the gen(): see subject_kit.js.
// Creative Activities is mostly doing: families are written only for skills whose knowledge a tapped answer can honestly
// check (colours, materials, tools, rhythm names, patterns, safety). Grade 3 children are six to eight: short questions,
// read aloud by a parent or the voice tutor.
import { makeKit, pick, shuffle, tbl } from './subject_kit.js';
import { SKILLS, OUTCOMES, MIS_FEEDBACK } from '../curriculumMap.creativeactivities.g3.js';
import { SIGNED } from './creativeactivities_g3_signed.js';

export { pick, shuffle, tbl };
export const { choose, typed, spot, sfam } = makeKit({
  subject: 'creativearts', grade: 3, prefix: 'CREA', signed: SIGNED,
  map: { skills: SKILLS, outcomes: OUTCOMES, misFeedback: MIS_FEEDBACK },
});

// A case, written short: C(question, right, why, [wrong, 'M_CODE'], ...) -> the case choose() takes.
export const C = (q, r, why, ...wrongs) => [q, r, wrongs, why];
// A misconception-code helper: const m = w('M_CAC3_XX_'); m('wrong text', 'CODE') -> ['wrong text', 'M_CAC3_XX_CODE'].
export const w = (prefix) => (text, code) => [text, prefix + code];
// A family, written short: F(id, skill, form, rung, kind, [hint1, hint2], cases, outcomeLetter?).
export const F = (id, cs, form, rung, kind, h, cases, oc) => sfam({ id: `creativearts3.${id}`, cs, oc, form, rung, kind, gen: choose(cases, { h }) });
