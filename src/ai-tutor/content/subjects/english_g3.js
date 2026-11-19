// ============================================================================
// SUBJECT-GRADE ENTRY: English, Grade 3. The one file that wires this subject-grade into HOREB.
// See docs/adding-a-subject.md. Nothing else shared is edited to add or change a subject-grade.
// Added 18 Nov 2026 with the depth map (scripts/build-english-lower.mjs 3). Question families written 19 Nov 2026
// (english_g3_a.js, _b, _c, kit english_lower_kit.js), all drafts off for children until a teacher signs them.
// Skills assessed by voice, composition or the teacher stay nofamily (docs/qa/english-g3-non-question-outcomes-2026-11-19.md);
// a question skill still without a family is listed in english_g3_awaiting.js (build-english-lower.mjs writes it).
// ============================================================================
import { SKILLS, SUBSTRANDS, OUTCOMES, MIS_FEEDBACK } from '../curriculumMap.english.g3.js';
import { FAMILIES as A } from '../families/english_g3_a.js';
import { FAMILIES as B } from '../families/english_g3_b.js';
import { FAMILIES as C } from '../families/english_g3_c.js';
import { SIGNED } from '../families/english_g3_signed.js';
import { AWAITING } from '../families/english_g3_awaiting.js';

export default {
  subject: 'english', grade: 3, prefix: 'ENGL', order: 2,
  name: 'English', shortName: 'English', icon: 'book',
  description: 'Grade 3 English from the CBC design',
  map: { skills: SKILLS, substrands: SUBSTRANDS, outcomes: OUTCOMES, misFeedback: MIS_FEEDBACK },
  families: [...A, ...B, ...C],
  familyFiles: ['english_g3_a.js', 'english_g3_b.js', 'english_g3_c.js'],
  signed: SIGNED, signedFile: 'english_g3_signed.js',
  awaiting: AWAITING,                        // question skills with no family yet: listed, not failed
  checks: 'text',                            // word-answer checks (english_checks.mjs), as English Grades 4-8
  idPrefix: 'english3.',
  marker: 'text',
  bank: false,
  curriculumDir: 'english',
  misconceptionsFile: 'engine/data/curriculum/english.g3.misconceptions.json',
  reviewDoc: 'docs/qa/english-g3-review-2026-11-19.md',
  precheckLabel: 'English 3',
};
