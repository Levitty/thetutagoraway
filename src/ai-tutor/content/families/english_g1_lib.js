// The family kit for English Grade 1 (shared kit for Grades 1-3: english_lower_kit.js). S(key, 'SKILL_ID', { h, ask, text, gap, ... })
// returns the families of one skill; SKILL_ID is the last part of the skill code in curriculum/english/g1.json.
import { lowerKit } from './english_lower_kit.js';
import { SKILLS, MIS_FEEDBACK } from '../curriculumMap.english.g1.js';
import { SIGNED } from './english_g1_signed.js';

export const { S, skillCode } = lowerKit({ grade: 1, SKILLS, MIS_FEEDBACK, SIGNED });
