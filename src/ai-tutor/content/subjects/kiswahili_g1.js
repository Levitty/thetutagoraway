// ============================================================================
// SUBJECT-GRADE ENTRY: Kiswahili, Grade 1. The one file that wires this subject-grade into HOREB.
// See docs/adding-a-subject.md. Mapped 18 Nov 2026 from KICD outcomes only: the map has skills, prerequisites and misconceptions
// (all proposed or draft). Question families written 19 Nov 2026 (kiswahili_g1_a to _c, all drafts); the speaking, reading-aloud
// and handwriting skills stay in the awaiting list (docs/qa/kiswahili-g1-non-question-outcomes-2026-11-19.md).
// ============================================================================
import { SKILLS, SUBSTRANDS, OUTCOMES, MIS_FEEDBACK } from '../curriculumMap.kiswahili.g1.js';
import { FAMILIES as A } from '../families/kiswahili_g1_a.js';
import { FAMILIES as B } from '../families/kiswahili_g1_b.js';
import { FAMILIES as C } from '../families/kiswahili_g1_c.js';
import { SIGNED } from '../families/kiswahili_g1_signed.js';
import { AWAITING } from '../families/kiswahili_g1_awaiting.js';

export default {
  subject: 'kiswahili', grade: 1, prefix: 'KISW', order: 3,
  name: 'Kiswahili', shortName: 'Kiswahili', icon: 'book',
  description: 'Grade 1 Kiswahili from the CBC design',
  map: { skills: SKILLS, substrands: SUBSTRANDS, outcomes: OUTCOMES, misFeedback: MIS_FEEDBACK },
  families: [...A, ...B, ...C],                // add each family file you write: [...A, ...B]
  familyFiles: ['kiswahili_g1_a.js', 'kiswahili_g1_b.js', 'kiswahili_g1_c.js'],   // the same files by name (a phone build drops them while nothing is signed)
  signed: SIGNED, signedFile: 'kiswahili_g1_signed.js',
  awaiting: AWAITING,                        // the skills with no family yet: build-kiswahili-grade.mjs 1 --awaiting writes it
  checks: 'text',
  idPrefix: 'kiswahili1.',
  marker: 'text',
  bank: false,
  curriculumDir: 'kiswahili',
  misconceptionsFile: 'engine/data/curriculum/kiswahili.g1.misconceptions.json',
  reviewDoc: 'docs/qa/kiswahili-g1-review-2026-11-19.md',   // the pack a teacher reads (build-subject-review-doc.mjs, plus the native-speaker list at its end)
  precheckLabel: 'Kiswahili 1',
};
