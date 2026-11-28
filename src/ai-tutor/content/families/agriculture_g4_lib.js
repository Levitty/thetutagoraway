// The family kit for Agriculture and Nutrition Grade 4 (shared kit: subject_kit.js). sfam({ id, cs, form, rung, gen }) builds a family;
// cs is the skill code without 'AGRI.G4.'. choose, typed and spot write the gen(): see subject_kit.js.
import { makeKit, movable, pick, shuffle, tbl } from './subject_kit.js';
import { SKILLS, OUTCOMES, MIS_FEEDBACK } from '../curriculumMap.agriculture.g4.js';
import { SIGNED } from './agriculture_g4_signed.js';

export { pick, shuffle, tbl };
export const { choose, typed, spot, sfam } = makeKit({
  subject: 'agriculture', grade: 4, prefix: 'AGRI', signed: SIGNED,
  map: { skills: SKILLS, outcomes: OUTCOMES, misFeedback: MIS_FEEDBACK },
});

// A family in one line: fam(tag, 'SUB.SKILL', form, rung, gen, oc?). The id is 'agriculture4.<tag>'; gen is choose(...), typed(...) or spot(...).
export const fam = (tag, cs, form, rung, gen, oc) => sfam({ id: `agriculture4.${tag}`, cs, form, rung, gen, ...(oc ? { oc } : {}) });   // oc: the outcome letter this family tests when the skill has several

// Compact writers (the same cases as choose and spot, with less punctuation).
//   Q(question, right, ['wrong text|CODE', ...], why, extra?)   CODE is the misconception without 'M_AG4_'
//   S(question, ['true step', '!false step', ...], fix, 'CODE')   a step that starts with ! is the false one
export const Q = (q, right, wrongs, why, extra) => [q, right, wrongs.map(w => { const [t, c] = w.split('|'); return [t, `M_AG4_${c}`]; }), why, ...(extra ? [extra] : [])];
// Unnumbered steps are separate statements, so the false one moves (second or last, never first: arrange() in subject_kit.js);
// numbered steps are a chain of reasoning written in order and stay as written (28 Nov 2026).
export const S = (q, steps, fix, code) => { const c = [q, steps.map(s => (s.startsWith('!') ? [s.slice(1), false] : [s, true])), fix, `M_AG4_${code}`]; return /^(Step|Hatua)\s+\d/.test(steps[0]) ? c : movable(c); };
