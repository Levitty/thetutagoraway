// The family kit for Integrated Science Grade 9 (shared kit: subject_kit.js). sfam({ id, cs, form, rung, gen }) builds a family;
// cs is the skill code without 'INTE.G9.'. choose, typed and spot write the gen(): see subject_kit.js.
import { makeKit, movable, pick, shuffle, tbl } from './subject_kit.js';
import { SKILLS, OUTCOMES, MIS_FEEDBACK } from '../curriculumMap.integratedscience.g9.js';
import { SIGNED } from './integratedscience_g9_signed.js';

export { pick, shuffle, tbl };
export const { choose, typed, spot, sfam, rowCase } = makeKit({
  subject: 'integratedscience', grade: 9, prefix: 'INTE', signed: SIGNED,
  map: { skills: SKILLS, outcomes: OUTCOMES, misFeedback: MIS_FEEDBACK },
});
export const fam = (tag, cs, form, rung, gen, oc) => sfam({ id: `integratedscience9.${tag}`, cs, form, rung, gen, ...(oc ? { oc } : {}) });
export const m = (code, ...texts) => texts.map(t => [t, code]);
export const c = (q, right, why, ...groups) => [q, right, groups.flatMap(([code, ...t]) => m(code, ...t)), why];
export const sp = (q, a, b, f, fix, mis) => movable([q, [[a, true], [b, true], [f, false]], fix, mis]);   // the false step's place changes each draw (subject_kit.js)

// S() was the first trio builder (one explanation for every case, wrong options tagged by list position). Its trios were moved
// to T() on 28 Nov 2026 (blind review, docs/qa/blind-review-queue-2026-11-28-subjects.md); every row now names its own
// misconception and carries its own explanation. Do not bring S() back.

// T(tag, 'SUB.SKILL', ['M_CODE', ...], [hint1, hint2], directRows, storyRows, spotRows, oc?)  (19 Nov 2026, the depth-pass skills)
// A direct or story row is [question, right, 'wrong|i', 'wrong|i', 'wrong|i', why]: i is the index in the codes of the misconception
// that wrong answer reveals, so every wrong option names its own. why (default: the second hint) is the reason shown.
// A spot row is [question, true step, true step, false step, fix, i], true steps in the order of the work; the false step goes second or last.
// oc is one outcome letter for all three families, or [direct, story, spot] letters.
export const T = (tag, cs, codes, h, direct, story, spots, oc) => {
  const o = [].concat(oc || []);
  const ocOf = (i) => (o.length > 1 ? o[i] : o[0]);
  const code = (i) => codes[i] || (() => { throw new Error(`${tag}: no misconception ${i}`); })();
  const cases = (rows) => rows.map(([q, r, ...w]) => {
    const why = w.length > 3 && !w[w.length - 1].includes('|') ? w.pop() : h[1];
    return [q, r, w.map(x => { const [t, i] = x.split('|'); return [t, code(Number(i))]; }), why];
  });
  // The false step goes second or last at random each draw, never first: the first step sets the scene (arrange() in subject_kit.js).
  const spotCase = ([q, a, b, f, fix, i]) => movable([q, [[a, true], [b, true], [f, false]], fix, code(i)]);
  const hint = { h, s1: h[0] };
  return [
    fam(`${tag}.direct`, cs, 'direct', 1, choose(cases(direct), hint), ocOf(0)),
    fam(`${tag}.story`, cs, 'word', 2, choose(cases(story), hint), ocOf(1)),
    fam(`${tag}.spot`, cs, 'spot', 3, spot(spots.map(spotCase), hint), ocOf(2)),
  ].map((f, k) => Object.assign(f, { builder: "T", ...(k < 2 ? { tagRows: [direct, story][k].map(([, , ...w]) => w.filter(x => x.includes('|')).map(x => Number(x.split('|')[1]))) } : {}) }));
};
