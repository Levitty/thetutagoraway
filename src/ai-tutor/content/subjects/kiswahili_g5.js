// ============================================================================
// SUBJECT-GRADE ENTRY: Kiswahili, Grade 5. The one file that wires this subject-grade into HOREB.
// See docs/adding-a-subject.md. Nothing else shared is edited to add or change a subject-grade.
// ============================================================================
import { SKILLS, SUBSTRANDS, OUTCOMES, MIS_FEEDBACK } from '../curriculumMap.kiswahili.g5.js';
import { FAMILIES as A } from '../families/kiswahili_g5_a.js';
import { FAMILIES as B } from '../families/kiswahili_g5_b.js';
import { FAMILIES as C } from '../families/kiswahili_g5_c.js';
import { FAMILIES as D } from '../families/kiswahili_g5_d.js';
import { FAMILIES as E } from '../families/kiswahili_g5_e.js';
import { FAMILIES as F } from '../families/kiswahili_g5_f.js';
import { FAMILIES as G } from '../families/kiswahili_g5_g.js';
import { SIGNED } from '../families/kiswahili_g5_signed.js';
import { AWAITING } from '../families/kiswahili_g5_awaiting.js';

export default {
  subject: 'kiswahili', grade: 5, prefix: 'KISW', order: 3,
  name: 'Kiswahili', shortName: 'Kiswahili', icon: 'book',
  description: 'Grade 5 Kiswahili from the CBC design',
  map: { skills: SKILLS, substrands: SUBSTRANDS, outcomes: OUTCOMES, misFeedback: MIS_FEEDBACK },
  families: [...A, ...B, ...C, ...D, ...E, ...F, ...G],                          // add each family file you write: [...A, ...B]
  familyFiles: ['kiswahili_g5_a.js', 'kiswahili_g5_b.js', 'kiswahili_g5_c.js', 'kiswahili_g5_d.js', 'kiswahili_g5_e.js', 'kiswahili_g5_f.js', 'kiswahili_g5_g.js'],              // the same files by name (a phone build drops them while nothing is signed)
  signed: SIGNED, signedFile: 'kiswahili_g5_signed.js',
  awaiting: AWAITING,                        // skills of the deeper map (18 Nov 2026) with no family yet: listed, not failed (build-kiswahili-grade.mjs writes it)
  checks: 'text',                            // word answers (marker 'text'): checked by english_checks.mjs, which is language-neutral except the reading-level rule (skipped for Kiswahili)
  idPrefix: 'kiswahili5.',          // every family id starts with this
  marker: 'text',                            // 'text' when answers are marked as words by answerCheckText.js
  bank: false,                               // true only to also list the families in the shared bank (FAMILIES): Science G5 only
  curriculumDir: 'kiswahili',                   // curriculum/<dir>/g<N>.json
  misconceptionsFile: 'engine/data/curriculum/kiswahili.g5.misconceptions.json',
  reviewDoc: 'docs/qa/kiswahili-g5-review-2026-11-19.md',   // the pack a teacher reads: node scripts/build-subject-review-doc.mjs <subject> <grade> writes docs/qa/<subject>-g<N>-review-<date>.md
  precheckLabel: 'Kiswahili 5',
};
