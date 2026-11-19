// ============================================================================
// SUBJECT-GRADE ENTRY: Christian Religious Education, Grade 2. The one file that wires this subject-grade into HOREB.
// See docs/adding-a-subject.md. Nothing else shared is edited to add or change a subject-grade.
// Added 19 Nov 2026 with the first question families (lower-subjects, HOREB_QUESTIONS_PLAN.md). Grade 2 children are six to
// eight: short questions, read aloud. Every family is a draft and off for children until a teacher signs it off.
// ============================================================================
import { SKILLS, SUBSTRANDS, OUTCOMES, MIS_FEEDBACK } from '../curriculumMap.cre.g2.js';
import { FAMILIES as A } from '../families/cre_g2_a.js';
import { FAMILIES as B } from '../families/cre_g2_b.js';
import { FAMILIES as Cc } from '../families/cre_g2_c.js';
import { SIGNED } from '../families/cre_g2_signed.js';
import { AWAITING } from '../families/cre_g2_awaiting.js';

export default {
  subject: 'cre', grade: 2, prefix: 'CRES', order: 100,
  name: 'Christian Religious Education', shortName: 'CRE', icon: 'book',
  description: 'Grade 2 Christian Religious Education from the CBC design',
  map: { skills: SKILLS, substrands: SUBSTRANDS, outcomes: OUTCOMES, misFeedback: MIS_FEEDBACK },
  families: [...A, ...B, ...Cc],
  familyFiles: ['cre_g2_a.js', 'cre_g2_b.js', 'cre_g2_c.js'],              // the same files by name (a phone build drops them while nothing is signed)
  signed: SIGNED, signedFile: 'cre_g2_signed.js',
  awaiting: AWAITING,                        // skills with no family yet: listed, not failed
  checks: 'family',
  idPrefix: 'cre2.',
  marker: null,
  bank: false,
  curriculumDir: 'cre',
  misconceptionsFile: 'engine/data/curriculum/cre.g2.misconceptions.json',
  reviewDoc: 'docs/qa/cre-g2-review-2026-11-19.md',
  precheckLabel: 'CRE 2',
};
