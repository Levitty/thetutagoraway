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

// ENGLISH GRADES 1-3: AN EXAMPLE WORD NEEDS NO QUOTE MARKS (blind reviews, English G1-G3, 28 Nov 2026). The lower-grade
// library lines were written as "Those cows.", "In English: chief.", "Rain: stay inside.": the example of one item, unquoted,
// so the quoted-word check above let them through to every item. For a Grade 1-3 English family a line also fits only when
// every word in it is either in the item or a teaching word (the sound, letter and grammar talk any item can use: below),
// and a word spelt out with hyphens (w-a-s, c-a-t) is in the item. A new library line that needs a new teaching word adds
// it here, on purpose; a line that names another item's thing, name or answer is cut, and the child reads the item's own.
export const LOWER_WORDS = new Set((
  'about above across action acts add adults adverb after afternoon again agree air alas all alone already always am '+
  'an and animal another answer anybody anyone anything apart apostrophe are around as ask asking asks at away back '+
  'backwards bad be beat beats because before beginning behind being belly belongs below bend bent beside best '+
  'between bit block blow both bottom boy but buzz buzzes by call came can cannot capital capitals change changes '+
  'character characters check child children choose clap clean click close closed clue clues comes comma command '+
  'commas consonant count cover covers cross crossed curl curled curls dark day days decide describes describing '+
  'detail did difference different do doer does doing done dot double down each ear edit eer elbow elders else end '+
  'ends english est even evening event every everyone except exclamation extra face fact facts far feel feeling '+
  'feelings feet female festivals few fifth fill finally find finger fingers first fists fit fits five fix floor for '+
  'form free from front full future gap gaps general get gets girl give gives glide glides glued go goes going good '+
  'greeting ground group guess had half hand hands hang hangs happen happened happens has have he head hear heard '+
  'helper helping helps her here hers his hiss hisses hold holds hook how humps hurray idea ideas if improve in ing '+
  'inside into is it item its job join joy just keep keeps kept kiswahili know last late later leave left letter '+
  'letters life light like likely line lines lip lips list listen little living long longer look lot lunch madam main '+
  'make makes male man many margin mark marks me meaning meanings means middle mine missing mistake moment more '+
  'morning most mouth moving much must my name names naming nasty nch near neat need needs never new next nice night '+
  'nnn no nobody nose not noun now nsh number object of often oh on once one only open opinions opposite opposites or '+
  'order other ouch ours out outside own pain pair paper paragraph part parts past people person pick picture '+
  'pictures pinch place places plain plural point puff puffs put question questions quick reach reaches read readers '+
  'real reason relaxed repeats rest revise right roof roots round said same say says scr second see seen self sense '+
  'sentence sentences setting shall shapes share she short show shows side silent sir sit skw sky sleep slide slides '+
  'slowly small smile so some somebody something sound sounds space special spelling spelt spl spr squ stand stands '+
  'start starts statement stay stays step steps stick stop stopped stops story str straight stretch strong subject '+
  'surprise tail tails take takes talk talks teeth tell telling tells ten tenth text than that the their theirs them '+
  'then there these they thing things think third this those three throat thumb thumbs time tip title to today '+
  'together tomorrow tongue too top touch touches true try turn two ugh ugly uh under understand until up us use used '+
  'verb verbs very voice vowel wants warning warnings was watch way we weak weather week were what when where which '+
  'who whole whose why wide with without woman word words wow write writing written wrong year yes yesterday you '+
  'young your yours yuck'
).split(' '));
const LOWER_FAMILY = /^english[123]\./;
const plainWords = (s) => String(s).toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) || [];
const stemOf = (w) => w.replace(/(ies|es|s|ed|ing|er|est|ly)$/, '');
const SPELT = /\b[a-z]{1,4}(?:-[a-z]{1,4})+\b/gi;   // w-a-s, gar-den, t-sh, e-ee
/** The words of a line that are neither in the item nor teaching words (English Grades 1-3). */
export const foreignWords = (line, context) => {
  const ctx = new Set(plainWords([].concat(context).filter(x => x != null).join(' ')));
  const stems = new Set([...ctx].map(stemOf));
  const inItem = (w) => ctx.has(w) || stems.has(stemOf(w)) || ctx.has(w.replace(/'s$/, ''));
  const known = (w) => LOWER_WORDS.has(w) || LOWER_WORDS.has(stemOf(w));
  const text = String(line).replace(QUOTED, ' ');   // quoted words are checked by fits()
  const out = [];
  for (const [m] of text.matchAll(SPELT)) {
    const w = m.replace(/-/g, '').toLowerCase().replace(/(.)\1{2,}/g, '$1');   // s-lll-ip: slip
    const letters = m.split('-').every(x => x.length === 1);   // c-a-t: a word spelt out, which must be this item's word
    if (w.length >= 3 && /[aeiouy]/.test(w) && /[^aeiou]/.test(w) && (letters || !known(w)) && !inItem(w)) out.push(m);   // e-ee, t-sh, s-t-r: sounds
  }
  for (const w of plainWords(text.replace(SPELT, ' '))) if (w.length > 2 && !/(.)\1\1/.test(w) && !known(w) && !inItem(w)) out.push(w);
  return out;
};

const norm = (s) => String(s).toLowerCase().replace(/[.,;:!?]/g, ' ').replace(/\s+/g, ' ').trim();

/** The quoted words of a line. */
export const quotedIn = (line) => [...String(line).matchAll(QUOTED)].map(m => m[1]);

/**
 * True when every word the line quotes is in the item (its sentence, the right answer, the wrong answers), and, for a
 * Kiswahili family, the line has no English in it.
 */
export const fits = (line, context, lang = 'en', strict = false) => {
  if (strict && foreignWords(line, context).length) return false;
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
export const fitFeedback = (line, context, own, lang = 'en', strict = false) => {
  const kept = String(line).split(SENTENCES).filter(t => fits(t, context, lang, strict));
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
  const strict = lang === 'en' && LOWER_FAMILY.test(p.familyId || '');   // a library line (it names its misconception) or a fix
  if (p.misconceptions) out.misconceptions = p.misconceptions.map(m => (m.feedback ? { ...m, feedback: fitFeedback(m.feedback, context, own, lang, strict && !!m.mis) } : m));
  if (p.explain) out.explain = fitFeedback(p.explain, context, p.explain, lang, strict);   // a working's fix: "Step 2 has the mistake." stays
  return out;
};
