// Writes docs/qa/<subject>-g<N>-non-question-outcomes-2026-11-19.md for the Grades 1-3 subjects that got their first question
// families on 19 Nov 2026 (Environmental Activities, CRE, Creative Activities):
//   node scripts/build-lower-subjects-nonq.mjs environmentalactivities 3      (or cre 2, creativeactivities 1, ...)
// Kind: P when the curriculum map sends the outcome to the teacher's KICD rubric (teacher_rubric on a skill), A for an attitude
// (the subject's not-tested verbs), O for an outcome shown by speaking, singing, praying or retelling, otherwise Q.
import { readFileSync } from 'node:fs';
import { writeNonQ } from './lib/nonq.mjs';
import { EA_NOT_TESTED } from './data/environmental-depth/common.mjs';
import { CRE_NOT_TESTED_ATTITUDE } from './data/cre-depth/common.mjs';

const [subject, gradeArg] = process.argv.slice(2);
const grade = Number(gradeArg);
const CONF = {
  environmentalactivities: { dir: 'environmental_activities', title: 'Environmental Activities', code: 'ENVI', attitude: EA_NOT_TESTED,
    oral: /^(describe how people express|talk about)/i, note: 'Safety content (strangers, secrets, water, fire, wires, roads, poisonous plants, bedwetting) carries SAFE in the library: a teacher reads those families first.' },
  cre: { dir: 'cre', title: 'Christian Religious Education', code: 'CRE', attitude: CRE_NOT_TESTED_ATTITUDE,
    oral: /^(recite|retell|narrate|sing|pray|say|discuss|tell|read)/i, note: 'Bible facts asked are those of the Good News Bible passages the KICD design names. Nothing denominational is asked. Prayers, songs, memory verses and retelling are heard by the teacher, never tapped.' },
  creativeactivities: { dir: 'creative_activities', title: 'Creative Activities', code: 'CREA', attitude: /^(appreciate|enjoy|value|acknowledge|realise|show interest|participate|have fun|develop)/i,
    oral: /^(sing|recite|hum|chant)/i, note: 'Creative Activities is mostly doing: drawing, painting, singing, playing, moving, making. Questions are written only where knowledge can honestly be checked (colours, tools, materials, sounds, safety); the making, singing and moving are marked by the teacher with the KICD rubric.' },
}[subject];
if (!CONF || ![1, 2, 3].includes(grade)) { console.error('usage: node scripts/build-lower-subjects-nonq.mjs environmentalactivities|cre|creativeactivities 1|2|3'); process.exit(1); }
const curriculumFile = `curriculum/${CONF.dir}/g${grade}.json`;
const cur = JSON.parse(readFileSync(new URL(`../${curriculumFile}`, import.meta.url), 'utf8'));
const practical = new Set(cur.sub_strands.flatMap(s => s.skills.flatMap(k => k.teacher_rubric?.outcomes || [])));
const asked = new Set(cur.sub_strands.flatMap(s => s.skills.flatMap(k => k.outcomes)));
const classify = (t, sub, code) => {
  const x = t.trim();
  if (CONF.attitude.test(x)) return 'A';
  if (practical.has(code) && !asked.has(code)) return 'P';
  if (CONF.oral.test(x)) return 'O';
  if (!asked.has(code)) return 'P';
  return 'Q';
};
await writeNonQ({
  subject, grade, title: `${CONF.title} Grade ${grade}`, prefix: `${CONF.code}.G${grade}.`, date: '2026-11-19',
  curriculumFile, entryFile: `src/ai-tutor/content/subjects/${subject}_g${grade}.js`, classify,
  needs: {
    W: 'Writing marked by the teacher with the KICD rubric indicator.',
    O: 'An oral check: the child says, sings, prays or retells and the teacher listens and scores with the KICD rubric; a tapped answer cannot show it.',
    P: 'A practical task, performance or product marked by the teacher with the KICD rubric indicator (teacher_rubric in the curriculum map); a phone question cannot test it.',
    A: 'Teacher observation over the term; attitudes and values are never scored by a tapped answer.',
  },
  notes: [
    'Kind comes from the curriculum map: P where a skill sends the outcome to the teacher\'s KICD rubric, A for the attitude verbs, O for saying, singing, praying or retelling. It is a first sort for the reviewer, not the KICD\'s own tag.',
    'Grade 1 to 3 children are six to eight years old: every question is short, has one idea and three options, and is read aloud by a parent or the voice tutor.',
    CONF.note,
  ],
});
