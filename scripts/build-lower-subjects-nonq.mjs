// Writes docs/qa/<subject>-g<N>-non-question-outcomes-2026-11-19.md for the Grades 1-3 subjects that got their first question
// families on 19 Nov 2026 (Environmental Activities, CRE, Creative Activities):
//   node scripts/build-lower-subjects-nonq.mjs environmentalactivities 3      (or cre 2, creativeactivities 1, ...)
// Kind: P when the curriculum map sends the outcome to the teacher's KICD rubric (teacher_rubric on a skill), A for an attitude
// (the subject's not-tested verbs), O for an outcome shown by speaking, singing, praying or retelling, otherwise Q.
import { readFileSync, appendFileSync } from 'node:fs';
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
    oral: /^(sing|recite|hum|chant)/i, entry: 'creativearts', note: 'Creative Activities is mostly doing: drawing, painting, singing, playing, moving, making. Questions are written only where knowledge can honestly be checked (colours, tools, materials, sounds, safety); the making, singing and moving are marked by the teacher with the KICD rubric. Native-speaker check: the Grade 3 Kenya National Anthem families (anthem.text, anthem.message) quote the Kiswahili lines and their meanings.' },
}[subject];
if (!CONF || ![1, 2, 3].includes(grade)) { console.error('usage: node scripts/build-lower-subjects-nonq.mjs environmentalactivities|cre|creativeactivities 1|2|3'); process.exit(1); }
// Creative Activities skills left without families on purpose (19 Nov 2026): [kind, why]. P = movement or performance the
// teacher marks with the KICD rubric; O = a listening (aural) skill a tapped text answer cannot honestly check.
const LEFT = {
  creativeactivities: {
    'HOP_DIRECTIONS': ['P', 'hopping is shown by moving; naming directions alone would not show the skill'],
    'SAME_DIFFERENT': ['O', 'the child must hear two tunes'], 'NEW_WORDS': ['P', 'fitting new words to a tune is shown by singing'],
    'WESTERN_GAMES': ['P', 'a singing game is played and sung'], 'KICK': ['P', 'kicking is a movement skill'],
    'EGG_ROLL': ['P', 'a gymnastics movement'], 'SWAN': ['P', 'a gymnastics balance'],
    'SONG_MESSAGE': ['O', 'the message of a song the class knows is told aloud'], 'SONG_TECHNIQUES': ['P', 'performance techniques are seen in a performance'],
    'GAME_PARTS': ['P', 'parts, props and costumes of a singing game are seen in play'], 'GAME_MESSAGE': ['O', 'told aloud after playing the game'],
    'JUMP_WAYS': ['P', 'a movement skill'], 'STRETCH': ['P', 'a movement skill'], 'LIKE_UNLIKE': ['O', 'the child must hear the tunes'],
    'ECHO': ['P', 'echoing is singing back'], 'KENYAN_GAMES': ['P', 'a singing game is played and sung'], 'THROW_CATCH': ['P', 'a movement skill'],
    'ROLL_T': ['P', 'a gymnastics roll and balance'], 'ACTION_SONG': ['P', 'an action song is performed'],
    'MUSIC_ELEMENTS': ['O', 'loud and soft, fast and slow, high and low must be heard'], 'MOOD': ['O', 'the mood of a song must be heard'],
    'SKIP_DIRECTIONS': ['P', 'skipping is shown by moving'], 'MELODY_VARIATION': ['O', 'the child must hear the changed tune'],
    'PERF_DIRECTIONS': ['P', 'following performance directions is seen while singing'], 'ROUND': ['O', 'a round is identified by ear and sung'],
    'GALLOP': ['P', 'a movement skill'], 'ROLL_BALANCE': ['P', 'a gymnastics roll and balance: the teacher watches for a safe roll'],
  },
}[subject] || {};
const curriculumFile = `curriculum/${CONF.dir}/g${grade}.json`;
const cur = JSON.parse(readFileSync(new URL(`../${curriculumFile}`, import.meta.url), 'utf8'));
const practical = new Set(cur.sub_strands.flatMap(s => s.skills.flatMap(k => k.teacher_rubric?.outcomes || [])));
const asked = new Set(cur.sub_strands.flatMap(s => s.skills.flatMap(k => k.outcomes)));
const leftOf = new Map(cur.sub_strands.flatMap(s => s.skills.filter(k => LEFT[k.code.split('.').pop()]).flatMap(k => k.outcomes.map(o => [o, LEFT[k.code.split('.').pop()][0]]))));
const classify = (t, sub, code) => {
  const x = t.trim();
  if (CONF.attitude.test(x)) return 'A';
  if (leftOf.has(code)) return leftOf.get(code);
  if (practical.has(code) && !asked.has(code)) return 'P';
  if (CONF.oral.test(x)) return 'O';
  if (!asked.has(code)) return 'P';
  return 'Q';
};
await writeNonQ({
  subject, grade, title: `${CONF.title} Grade ${grade}`, prefix: `${CONF.code}.G${grade}.`, date: '2026-11-19',
  curriculumFile, entryFile: `src/ai-tutor/content/subjects/${CONF.entry || subject}_g${grade}.js`, classify,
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
const left = cur.sub_strands.flatMap(s => s.skills.filter(k => LEFT[k.code.split('.').pop()]).map(k => [k, LEFT[k.code.split('.').pop()]]));
if (left.length) appendFileSync(new URL(`../docs/qa/${subject}-g${grade}-non-question-outcomes-2026-11-19.md`, import.meta.url), `
## Skills left without question families (${left.length}), and why

These knowledge skills stay in the awaiting list on purpose: what they ask is shown by moving, singing or listening, so a tapped
or typed answer read from a phone would not honestly check it. The teacher marks them with the KICD rubric.

| Skill | Kind | Why no question |
|---|---|---|
${left.map(([k, [kind, why]]) => `| ${k.code.slice(`${CONF.code}.G${grade}.`.length)} | ${kind} | ${why} |`).join('\n')}
`);
