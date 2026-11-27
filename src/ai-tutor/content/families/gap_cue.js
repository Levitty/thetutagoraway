// ============================================================================
// TYPE-THE-GAP ITEMS MUST SAY WHICH WORD IS WANTED (27 Nov 2026).
// The blind review found typed gaps that marked good English wrong: "Kamau is ___ Baraka." keyed "taller than", so a
// child who typed "older than" was told no. Nothing in the sentence picks the adjective. The same happened in Kiswahili
// ("Wanafunzi ___ walichelewa." keyed "wawili"; "watatu" is right too). Every gap builder (eng_lib.js, english_g4/6/7/8_lib.js,
// kiswahili_g4/5/6_lib.js, english_lower_kit.js, kiswahili_lower_kit.js) now goes through this file, so the rule is one rule:
//
//   A typed gap is drawn only from items that carry a cue, or that the author has promised admit one answer.
//     - a cue already written into the sentence, in brackets: "Yesterday Mama ___ the baby. (carry)"
//     - {word} at the end of an item's text: shown as "___ (word)" in the typed question, removed from the choose and
//       find-the-mistake families of the same pool (their sentences stay clean)
//     - {!} at the end of an item's text: the author's promise that only the keyed answer(s) (right|alt) fit
//     - closed: true on a gap() call: the whole pool is fixed wording (a proverb, an idiom, a simile), so one answer fits
//     - letters: true on a gap() call: a spelling builder; the cue is the word's letters, jumbled
//     - closedPool(POOL) / letterPool(POOL) where a pool is handed to a builder: the same two promises, made for the
//       pool itself, so a trio() that builds choose, gap and spot from one pool needs no extra option (28 Nov 2026).
//       letterPool suits a word-meaning pool (first aid, synonyms): the jumbled letters pick the one word meant, and
//       an item whose answer is several words is not typed.
//   A pool with fewer than MIN_TYPED such items is drawn as a tap question instead (the item's own wrong answers, with
//   their misconception feedback). A child is then never marked wrong for good English. Typing comes back for that pool
//   as soon as its items are given cues.
// tests/builder-invariants.test.mjs holds every family of every subject to this.
// ============================================================================

const TAIL = /\s*\{([^{}]*)\}\s*$/;
const BRACKET = /\([^()]+\)/;
export const MIN_TYPED = 4;   // the checks want at least four different questions from a family

/** An item's text split into the sentence and its {cue}. cue is null when there is none, '!' for "only this answer". */
export const splitCue = (t) => {
  const s = String(t);
  const m = TAIL.exec(s);
  return m ? { text: s.slice(0, m.index), cue: m[1].trim() || null } : { text: s, cue: null };
};

/** True when a typed question built from the item cannot take a second right answer. */
export const hasCue = (it) => !!it.cue || BRACKET.test(it.text);

/** The word's letters, jumbled (never in the right order), as a cue: "(a, e, t)". */
export const letterCue = (w) => {
  const L = [...String(w)];
  if (new Set(L).size < 2) return L.join(', ');
  for (let k = 0; k < 20; k++) {
    const b = [...L];
    for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
    if (b.join('') !== L.join('')) return b.join(', ');
  }
  return [...L].reverse().join(', ');
};

/** The sentence a typed gap shows: the cue right after the gap. */
export const showCue = (it) => (it.cue && it.cue !== '!' ? it.text.replace('___', `___ (${it.cue})`) : it.text);

/**
 * Which items of a parsed pool a typed gap may use.
 * Returns { typed: items } to type, or { typed: null } when the pool must be drawn as a tap question.
 */
export const gapPlan = (list, { closed = false, letters = false } = {}) => {
  if (closed) return { typed: list.map(it => ({ ...it, closed: true })) };
  const ready = letters
    ? list.map(it => (hasCue(it) || /\s/.test(it.right) ? it : { ...it, cue: letterCue(it.right) }))
    : list;
  const typed = ready.filter(hasCue).map(it => (it.cue === '!' ? { ...it, closed: true } : it));
  return typed.length >= Math.min(MIN_TYPED, list.length) ? { typed } : { typed: null };
};

/** Mark a whole pool as fixed wording (only the keyed answers fit), or as cued by the jumbled letters of its answer. */
export const closedPool = (pool) => Object.assign(pool, { closed: true });
export const letterPool = (pool) => Object.assign(pool, { letters: true });

/** The stem of a typed gap, turned into the stem of a tap question ("Type the missing word" -> "Choose the missing word"). */
export const chooseStem = (stem, lang = 'en') => (lang === 'sw'
  ? (/^Andika\b/.test(stem) ? stem.replace(/^Andika\b/, 'Chagua') : `Chagua jibu sahihi: ${stem}`)
  : (/^Type\b/.test(stem) ? stem.replace(/^Type\b/, 'Choose') : `Choose the right answer. ${stem}`));
