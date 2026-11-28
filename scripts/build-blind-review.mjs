// ============================================================================
// THE BLIND REVIEW, written down (27 Nov 2026). Point 4 of the question-quality standard: a strict reviewer solves each
// family without the key, then judges it. The verdicts are data, one file per subject-grade:
//   docs/qa/blind-review/<subject>-g<N>.json   { subject, grade, date, reviewer, scope, families: [{ id, verdict, reason, fix, note }] }
//     verdict: keep | fix | drop. reason: one line (fix and drop). fix: the exact corrected text. note: anything else.
// This script turns one file into what a teacher reads and signs:
//   node scripts/build-blind-review.mjs <subject> <grade>      subject is 'maths' or a registry subject id (english, kiswahili, ...)
//   writes docs/qa/blind-review-<subject>-g<N>-<date of the JSON>.md   (worst first: wrong keys, then drops, then fixes)
//      and docs/qa/blind-review/<subject>-g<N>-sign-off.xlsx         (the sign-off sheet apply-question-review.mjs reads:
//                                                                       Family, Decision, Comment; Decision is left EMPTY)
// The blind verdict is advice. It never signs anything off: only a teacher's OK in the Decision column does, and only
// when someone runs apply-question-review.mjs on the returned sheet. Every id must exist (tests/blind-review.test.mjs).
// ============================================================================
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { writeXlsx } from './lib/xlsx.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const [subject, gradeArg] = process.argv.slice(2);
if (!subject || !gradeArg) { console.error('Usage: node scripts/build-blind-review.mjs <maths|subject> <grade>'); process.exit(2); }
const grade = Number(gradeArg);
const file = resolve(root, `docs/qa/blind-review/${subject}-g${grade}.json`);
if (!existsSync(file)) { console.error(`no verdicts at ${file}`); process.exit(1); }
const data = JSON.parse(readFileSync(file, 'utf8'));

async function familiesById(subj, g) {
  const { drawFamily, setFamilyMode } = await import(resolve(root, 'src/ai-tutor/content/families/core.js'));
  let list;
  if (subj === 'maths') {
    const { FAMILIES } = await import(resolve(root, 'src/ai-tutor/content/families/index.js'));
    list = FAMILIES.filter(f => !f.subject || f.subject === 'math');
  } else {
    const { entryFor } = await import(resolve(root, 'src/ai-tutor/content/subjects/registry.js'));
    list = entryFor(subj, g)?.families || [];
  }
  return { byId: new Map(list.map(f => [f.id, f])), drawFamily, setFamilyMode };
}

const warn = console.warn; console.warn = () => {};
const { byId, drawFamily, setFamilyMode } = await familiesById(subject, grade);
const missing = data.families.filter(v => !byId.has(v.id)).map(v => v.id);
if (missing.length) { console.error(`ids not found: ${missing.join(', ')}`); process.exit(1); }
setFamilyMode('all');
const sample = (id) => { try { const p = drawFamily(byId.get(id)).p; return { q: String(p.question).replace(/\s+/g, ' '), a: p.parts ? p.parts.map(x => x.answer).join(' / ') : String(p.answer), choices: p.choices || null }; } catch { return null; } };
setFamilyMode('reviewed');
console.warn = warn;

const NAME = { maths: 'Mathematics', integratedscience: 'Integrated Science', socialstudies: 'Social Studies', creativearts: 'Creative Arts', pretechnical: 'Pre-Technical', environmentalactivities: 'Environmental Activities', cre: 'CRE' };
const name = NAME[subject] || subject[0].toUpperCase() + subject.slice(1);
const fams = data.families;
const by = (v) => fams.filter(x => x.verdict === v);
const wrongKey = fams.filter(x => x.key === 'wrong');
const cell = (t) => String(t ?? '').replace(/\|/g, '/').replace(/\s+/g, ' ').trim();
const out = [], P = (s = '') => out.push(s);
P(`# Blind review, ${name} Grade ${grade} (${data.date})`);
P();
P(`Reviewer: ${data.reviewer}. ${data.scope}`);
P();
P('Nothing here is signed off. Every family stays a draft, off for children, until a teacher marks it OK. A blind verdict only says where to look first.');
P();
P('## Counts');
P();
P('| Verdict | Families |');
P('|---|---|');
P(`| Keep as written | ${by('keep').length} |`);
P(`| Fix (corrected text below) | ${by('fix').length} |`);
P(`| Drop | ${by('drop').length} |`);
P(`| **Reviewed** | **${fams.length}** |`);
P();
const bf = fams.filter(x => x.builder === 'fixed');
if (bf.length) { P(`Fixed by the qa/builder-fixes branch once it is merged (no change to the family itself): **${bf.length}** of the families above, marked "fixed by builder-fixes" below.`); P(); }
P(`Wrong or non-unique keys found: **${wrongKey.length}**.`);
P();
const section = (title, rows, intro) => {
  if (!rows.length) return;
  P(`## ${title}`);
  P();
  if (intro) { P(intro); P(); }
  for (const v of rows) {
    const s = sample(v.id);
    P(`### ${v.id}${v.live ? ' (ALREADY LIVE for children)' : ''}`);
    P();
    if (s) P(`Sample draw: ${cell(s.q)}${/[.?!:]$/.test(cell(s.q)) ? '' : '.'}${s.choices ? ` Options: ${s.choices.map(cell).join(' / ')}.` : ''} Key: ${cell(s.a)}.`);
    P();
    P(`- **${v.verdict === 'drop' ? 'Drop' : 'Fix'}:** ${cell(v.reason)}`);
    if (v.fix) P(`- **Corrected text:** ${cell(v.fix)}`);
    if (v.note) P(`- Note: ${cell(v.note)}`);
    P();
  }
};
section('Wrong or non-unique keys (read these first)', wrongKey, 'The key a child would be marked against is wrong, or a second option is also right.');
section('Drop', by('drop').filter(v => v.key !== 'wrong'));
section('Fix', by('fix').filter(v => v.key !== 'wrong'));
P('## Keep as written');
P();
P(by('keep').map(v => `\`${v.id}\`${v.note ? ` (${cell(v.note)})` : ''}`).join(', ') || 'none');
P();
if (data.notes?.length) { P('## Across the families'); P(); for (const n of data.notes) P(`- ${n}`); P(); }
P('## How to sign off');
P();
P(`The sheet \`docs/qa/blind-review/${subject}-g${grade}-sign-off.xlsx\` has one row per family with the blind verdict, the reason and the corrected text. Fill **Decision** (OK, Change or Drop) and **Comment** yourself. ${subject === 'maths' ? '`node scripts/apply-question-review.mjs <sheet>` then switches on only the rows you marked OK.' : 'The Decision column is the same one apply-question-review.mjs reads; for this subject the OK ids go into its signed list.'} The blind verdict column is never read by any script.`);
P();
const md = resolve(root, `docs/qa/blind-review-${subject}-g${grade}-${data.date}.md`);
writeFileSync(md, out.join('\n'));

const rows = [['Family', 'Grade', 'Subject', 'Blind verdict', 'Key check', 'Blind reason', 'Corrected text', 'Decision', 'Comment', 'Reviewer', 'Date']];
for (const v of fams) rows.push([v.id, `Grade ${grade}`, name, v.verdict, v.key === 'wrong' ? 'WRONG' : 'right', [v.builder === 'fixed' ? `(fixed by builder-fixes) ${v.note || ''}`.trim() : '', v.reason || ''].filter(Boolean).join(' '), v.fix || '', '', '', '', '']);
writeFileSync(resolve(root, `docs/qa/blind-review/${subject}-g${grade}-sign-off.xlsx`), writeXlsx(rows, { lists: { 7: ['OK', 'Change', 'Drop'] }, widths: [34, 9, 12, 10, 9, 50, 60, 10, 30, 12, 11] }));
console.log(`${name} G${grade}: ${fams.length} families (keep ${by('keep').length}, fix ${by('fix').length}, drop ${by('drop').length}, wrong keys ${wrongKey.length}) -> ${md.replace(root + '/', '')}`);
