// English Grades 1-3 (19 Nov 2026): the word-answer checks (engine/scripts/english_checks.mjs) on one grade's families, with the
// structure check per skill, and a sample of each family to read.   node scripts/check-english-lower.mjs 3 [--sample]
import { checkEnglishFamily, checkTextForms } from '../engine/scripts/english_checks.mjs';
import { drawFamily } from '../src/ai-tutor/content/families/core.js';
const g = Number(process.argv[2]);
const e = (await import(`../src/ai-tutor/content/subjects/english_g${g}.js`)).default;
const fails = [...checkTextForms(e.families, e.map.skills, e.awaiting || []), ...e.families.flatMap(f => checkEnglishFamily(f, 120))];
const skills = new Set(e.families.map(f => f.cskill));
console.log(`English Grade ${g}: ${e.families.length} families on ${skills.size} skills; ${e.awaiting.length} awaiting.`);
console.log(fails.length ? `FAILS (${fails.length}):\n  ${fails.slice(0, 80).join('\n  ')}` : 'No failures.');
if (process.argv.includes('--sample')) for (const f of e.families) { const { p } = drawFamily(f); console.log(`[${f.id}] ${p.question}${p.choices ? ' | ' + p.choices.join(' / ') : ''}${p.shownSteps ? ' | ' + p.shownSteps.join(' / ') : ''} => ${p.answer ?? ''}`); }
process.exit(fails.length ? 1 : 0);
