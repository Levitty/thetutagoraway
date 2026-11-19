// ============================================================================
// SUBJECT-GRADE ENTRY: Creative Activities, Grade 3. The one file that wires this subject-grade into HOREB.
// See docs/adding-a-subject.md. Added 19 Nov 2026 with the first question families (lower-subjects, HOREB_QUESTIONS_PLAN.md).
// KICD's Grades 1-3 Creative Activities and Grades 4-9 Creative Arts share one code prefix (CREA) and are one subject for
// the learner, so this is the creativearts subject at Grade 3; its files keep the creativeactivities name of the map
// (curriculumMap.creativeactivities.g3.js, families/creativeactivities_g3_*.js). Families are written only for skills whose knowledge a
// tapped answer can honestly check; the rest are in the awaiting list and the non-question note. Every family is a draft.
// ============================================================================
import { SKILLS, SUBSTRANDS, OUTCOMES, MIS_FEEDBACK } from '../curriculumMap.creativeactivities.g3.js';
import { FAMILIES as A } from '../families/creativeactivities_g3_a.js';
import { SIGNED } from '../families/creativeactivities_g3_signed.js';
import { AWAITING } from '../families/creativeactivities_g3_awaiting.js';

export default {
  subject: 'creativearts', grade: 3, prefix: 'CREA',
  name: 'Creative Arts', shortName: 'Creative Arts', icon: 'book',
  description: 'Grade 3 Creative Activities from the CBC design',
  map: { skills: SKILLS, substrands: SUBSTRANDS, outcomes: OUTCOMES, misFeedback: MIS_FEEDBACK },
  families: [...A],
  familyFiles: ['creativeactivities_g3_a.js'],              // the same files by name (a phone build drops them while nothing is signed)
  signed: SIGNED, signedFile: 'creativeactivities_g3_signed.js',
  awaiting: AWAITING,                        // skills with no family: movement, listening and performance, marked by the teacher
  checks: 'family',
  idPrefix: 'creativearts3.',
  marker: null,
  bank: false,
  curriculumDir: 'creative_activities',
  misconceptionsFile: 'engine/data/curriculum/creativeactivities.g3.misconceptions.json',
  reviewDoc: 'docs/qa/creativearts-g3-review-2026-11-19.md',
  precheckLabel: 'Creative Activities 3',
};
