// The family kit for Kiswahili Grade 7 (shared kit: subject_kit.js). sfam({ id, cs, form, rung, gen }) builds a family;
// cs is the skill code without 'KISW.G7.'. choose, typed and spot write the gen(): see subject_kit.js.
import { makeKit, movable, pick, shuffle, tbl } from './subject_kit.js';
import { SKILLS, OUTCOMES, MIS_FEEDBACK } from '../curriculumMap.kiswahili.g7.js';
import { SIGNED } from './kiswahili_g7_signed.js';

export { pick, shuffle, tbl };
export const { choose, typed, spot, sfam, rowCase } = makeKit({
  subject: 'kiswahili', grade: 7, prefix: 'KISW', signed: SIGNED,
  map: { skills: SKILLS, outcomes: OUTCOMES, misFeedback: MIS_FEEDBACK },
});

export const fam = (tag, cs, form, rung, gen, oc, extra) => sfam({ id: `kiswahili7.${tag}`, cs, form, rung, gen, native: true, ...(oc ? { oc } : {}), ...(extra || {}) });
export const m = (code, ...texts) => texts.map(t => [t, code]);
export const c = (q, right, why, ...groups) => [q, right, groups.flatMap(([code, ...t]) => m(code, ...t)), why];
export const sp = (q, a, b, f, fix, mis) => movable([q, [[a, true], [b, true], [f, false]], fix, mis]);   // the false step's place changes each draw (subject_kit.js)

// S(tag, 'SUB.', 'SKILL', ['SUFFIX', ...], [hint1, hint2], directRows, storyRows, spotRows, oc?)
// A direct or story row is [question, right, wrong for code 1, wrong for code 2, wrong for code 3]; the second hint is the reason shown.
// A spot row is [question, true step 1, true step 2, the false step 3, fix, index of the misconception it shows].
// oc is a letter or [story letter, spot letter, direct letter] to spread the official outcomes over the families.
export const S = (tag, sub, skill, codes, h, direct, story, spots, oc) => {
  const mc = (i) => `M_KS7_${codes[i]}`;
  const cases = (rows) => rows.map(([q, r, ...w]) => rowCase(q, r, w, h[1], codes.map((_, i) => mc(i))));   // each wrong answer coded for its own row (subject_kit.js rowCase)
  const hint = { h, s1: h[0] };
  return [
    fam(`${tag}.direct`, `${sub}${skill}`, 'direct', 1, choose(cases(direct), hint), [].concat(oc || [])[2]),
    fam(`${tag}.story`, `${sub}${skill}`, 'word', 2, choose(cases(story), hint), [].concat(oc || [])[0]),
    fam(`${tag}.spot`, `${sub}${skill}`, 'spot', 3, spot(spots.map(([q, a, b, f, fix, i]) => sp(q, a, b, f, fix, mc(i))), hint), [].concat(oc || [])[1]),
  ];
};
