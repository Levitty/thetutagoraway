// ============================================================================
// SUBJECT-GRADE ENTRY: Christian Religious Education, Grade 1. The one file that wires this subject-grade into HOREB.
// See docs/adding-a-subject.md. Nothing else shared is edited to add or change a subject-grade.
// Added 19 Nov 2026 with the first question families (lower-subjects, HOREB_QUESTIONS_PLAN.md). Grade 1 children are six to
// eight: short questions, read aloud. Every family is a draft and off for children until a teacher signs it off.
// ============================================================================
import { SKILLS, SUBSTRANDS, OUTCOMES, MIS_FEEDBACK } from '../curriculumMap.cre.g1.js';
import { FAMILIES as A } from '../families/cre_g1_a.js';
import { FAMILIES as B } from '../families/cre_g1_b.js';
import { SIGNED } from '../families/cre_g1_signed.js';
import { AWAITING } from '../families/cre_g1_awaiting.js';

export default {
  subject: 'cre', grade: 1, prefix: 'CRES', order: 100,
  name: 'Christian Religious Education', shortName: 'CRE', icon: 'book',
  description: 'Grade 1 Christian Religious Education from the CBC design',
  map: { skills: SKILLS, substrands: SUBSTRANDS, outcomes: OUTCOMES, misFeedback: MIS_FEEDBACK },
  families: [...A, ...B],
  familyFiles: ['cre_g1_a.js', 'cre_g1_b.js'],              // the same files by name (a phone build drops them while nothing is signed)
  signed: SIGNED, signedFile: 'cre_g1_signed.js',
  awaiting: AWAITING,                        // skills with no family yet: listed, not failed
  checks: 'family',
  idPrefix: 'cre1.',
  marker: null,
  bank: false,
  curriculumDir: 'cre',
  misconceptionsFile: 'engine/data/curriculum/cre.g1.misconceptions.json',
  reviewDoc: 'docs/qa/cre-g1-review-2026-11-19.md',
  precheckLabel: 'CRE 1',
};
