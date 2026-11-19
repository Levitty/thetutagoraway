// ============================================================================
// SUBJECT-GRADE ENTRY: Environmental Activities, Grade 2. The one file that wires this subject-grade into HOREB.
// See docs/adding-a-subject.md. Nothing else shared is edited to add or change a subject-grade.
// Added 19 Nov 2026 with the first question families (lower-subjects, HOREB_QUESTIONS_PLAN.md). Grade 2 children are six to
// eight: short questions, read aloud. Every family is a draft and off for children until a teacher signs it off.
// ============================================================================
import { SKILLS, SUBSTRANDS, OUTCOMES, MIS_FEEDBACK } from '../curriculumMap.environmentalactivities.g2.js';
import { FAMILIES as A } from '../families/environmentalactivities_g2_a.js';
import { FAMILIES as B } from '../families/environmentalactivities_g2_b.js';
import { SIGNED } from '../families/environmentalactivities_g2_signed.js';
import { AWAITING } from '../families/environmentalactivities_g2_awaiting.js';

export default {
  subject: 'environmentalactivities', grade: 2, prefix: 'ENVI', order: 100,
  name: 'Environmental Activities', shortName: 'Environmental', icon: 'book',
  description: 'Grade 2 Environmental Activities from the CBC design',
  map: { skills: SKILLS, substrands: SUBSTRANDS, outcomes: OUTCOMES, misFeedback: MIS_FEEDBACK },
  families: [...A, ...B],
  familyFiles: ['environmentalactivities_g2_a.js', 'environmentalactivities_g2_b.js'],              // the same files by name (a phone build drops them while nothing is signed)
  signed: SIGNED, signedFile: 'environmentalactivities_g2_signed.js',
  awaiting: AWAITING,                        // skills with no family yet: listed, not failed
  checks: 'family',
  idPrefix: 'environmentalactivities2.',
  marker: null,
  bank: false,
  curriculumDir: 'environmental_activities',
  misconceptionsFile: 'engine/data/curriculum/environmentalactivities.g2.misconceptions.json',
  reviewDoc: 'docs/qa/environmentalactivities-g2-review-2026-11-19.md',
  precheckLabel: 'Environmental 2',
};
