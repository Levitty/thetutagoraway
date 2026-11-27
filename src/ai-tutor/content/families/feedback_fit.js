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
  return quotedIn(line).every(q => ctx.includes(norm(q)));
};

/** The line to show: the library's when it fits, else the item's own explanation. */
export const fitted = (line, context, own, lang = 'en') => (fits(line, context, lang) ? line : own);
