// ============================================================================
// A LIBRARY FEEDBACK LINE IS SHOWN ONLY WHEN IT FITS THE QUESTION (27 Nov 2026).
// The misconception library gives each misconception one child-facing line, and some lines carry a worked example from
// the item they were written for: "Neno lenye maana ya 'a coat' ni 'koti'. 'goti' lina maana ya 'a knee'.", "'kivuli' hapa
// ni mahali pasipo na jua". Shown for another item, the child is told about words that are not in the question, and in
// Kiswahili sometimes in English (blind review, Kiswahili G4-G6 and English G5). Every word-answer kit (eng_lib.js,
// english_g4/6/7/8_lib.js, kiswahili_g4/5/6_lib.js, english_lower_kit.js, kiswahili_lower_kit.js, subject_kit.js) asks
// fits() before it uses a library line; when the line does not fit, the child reads the item's own explanation instead,
// which is always about this question. The library still names the misconception (the evidence is unchanged).
// ============================================================================

// A quoted word or phrase: "koti", 'goti', ‘kivuli’, “fua”. A quote mark inside a word (aren't, writer's) is not a quote.
const QUOTED = /(?<![\p{L}\p{N}])["'‘“]([^"'’”\n]{1,40}?)["'’”](?![\p{L}\p{N}])/gu;
// English in a Kiswahili line: a gloss such as 'a coat' or "to wash clothes". These words are not Kiswahili.
const ENGLISH = /\b(the|to|of|is|and|with|for|a coat|a knee|means?)\b/i;

const norm = (s) => String(s).toLowerCase().replace(/[.,;:!?]/g, ' ').replace(/\s+/g, ' ').trim();

/** The quoted words of a line. */
export const quotedIn = (line) => [...String(line).matchAll(QUOTED)].map(m => m[1]);

/**
 * True when every word the line quotes is in the item (its sentence, the right answer, the wrong answers), and, for a
 * Kiswahili family, the line has no English in it.
 */
export const fits = (line, context, lang = 'en') => {
  const ctx = ` ${norm([].concat(context).filter(x => x != null).join(' '))} `;
  if (lang === 'sw' && ENGLISH.test(String(line).replace(QUOTED, ''))) return false;
  if (lang === 'sw' && quotedIn(line).some(q => ENGLISH.test(q) && !ctx.includes(` ${norm(q)} `))) return false;
  // In English a quoted phrase of two or more words is usually a gloss ("hardly any", "some, enough to use"), not a word
  // from another item; a quoted single word ("Hour", "Uniform") must be in the item.
  return quotedIn(line).filter(q => lang === 'sw' || !/\s/.test(q.trim())).every(q => ctx.includes(norm(q)));
};

// A line is judged sentence by sentence: "Listen to the sound, not the letter." fits any article question; the next
// sentence, about "Hour" and "Uniform", fits only an item that has those words.
const SENTENCES = /(?<=[.!?])\s+(?=["'‘“(]?[\p{Lu}\d])/u;
const STEP_ONLY = /^(The answer is|Jibu ni|The correct sentence is|Sentensi sahihi ni)\b/;

/** What a child reads after a wrong answer, keeping only the sentences that fit this problem. */
export const fitFeedback = (line, context, own, lang = 'en') => {
  const kept = String(line).split(SENTENCES).filter(t => fits(t, context, lang));
  const out = kept.join(' ').trim();
  return out.length >= 12 ? out : own;
};

/** Every wrong-answer line of a built problem, fitted to it (core.js toProblem, every family with a subject). */
export const fitProblem = (p, lang = 'en') => {
  if (!(p.misconceptions || []).length && !p.explain) return p;
  const context = [p.question, ...(p.choices || []), p.answer, ...(p.accepts || []), p.passage?.text, p.passage?.title, ...(p.shownSteps || []), ...(p.solutionSteps || []), ...(p.misconceptions || []).map(m => m.when)];
  const own = (p.solutionSteps || []).find(t => !STEP_ONLY.test(t) && t.length >= 12)
    || (lang === 'sw' ? 'Soma swali tena, kisha linganisha jibu lako na jibu sahihi.' : 'Read the question again, then compare your answer with the right one.');
  const out = { ...p };
  if (p.misconceptions) out.misconceptions = p.misconceptions.map(m => (m.feedback ? { ...m, feedback: fitFeedback(m.feedback, context, own, lang) } : m));
  if (p.explain) out.explain = fitFeedback(p.explain, context, p.explain, lang);   // a working's fix: "Step 2 has the mistake." stays
  return out;
};
