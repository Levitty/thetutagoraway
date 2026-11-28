// ============================================================================
// THE FAMILY KIT FOR ANY SUBJECT-GRADE WHOSE ANSWERS ARE TAPPED OR TYPED WORDS (written 12 Nov 2026 from sci_lib.js,
// which Science Grade 5 was first written in; sci_lib.js is now one call to this).
//   const kit = makeKit({ subject, grade, prefix, map: { skills, outcomes, misFeedback }, signed });
//   kit.sfam({ id, cs, form, rung, gen })      cs is the skill code without '<PREFIX>.G<N>.'
// A family carries `subject`, `cskill` (the skill code), `outcome` (the official outcome code) and `skill` (= cskill: these
// skills are not in the practice engine's Maths graph). reviewed is true only when its id is in `signed` (the subject-grade's
// signed list); the one switch is in core.js, as for Maths.
//
// Three ways to write the gen():
//   choose(cases, opt)   a tap question. A case is [question, right, wrongs, why, extra?], a wrong is
//                        [text, 'M_CODE', ownFeedback?]. The feedback a child reads is the library's line for that
//                        misconception (map.misFeedback) unless the wrong carries its own.
//   typed(cases, opt)    a short typed answer. A case is [question, answer, accepted[], wrongs, why, extra?].
//   spot(cases, opt)     a child's explanation with one false step. A case is [question, steps, fix, 'M_CODE'];
//                        a step is [text, ok].
// opt: { h: [hint1, hint2], s1: first solution step, instruction }. extra: { t: { head, rows } } adds a table.
// A draw picks a case at random and shuffles the options, so a family needs at least five cases.
// Answers marked as words (English) use `marker: 'text'` and a different kit (eng_lib.js); this kit marks like Maths.
// ============================================================================
import { pick, randInt } from '../schema.js';
import { family } from './core.js';

export { pick };
export const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
export const tbl = (head, rows) => ({ type: 'table', data: { head, rows: rows.map(cells => ({ cells })) } });
const wrongs3 = (w) => (w.length > 3 ? shuffle(w).slice(0, 3) : w);
// A working written true, true, false (sp() in the Grade 7-9 kits) put the false step last in every draw, so a child could
// learn the place and not the idea (blind review 27 Nov 2026, Kiswahili Grade 7). movable(case) marks such a case; each draw
// puts the false step second or last, at random, and numbers the steps again. It never goes first: the first step sets the
// scene (who "she" is, what "it" is). When it is not last, a leading "so" ("Kwa hiyo ...", "So ...") is dropped, so it
// reads as a claim to check.
const LABEL = /^(Hatua|Step)\s+\d+:\s*/;
const SO = /^(Kwa hiyo|Kwa sababu hiyo|Hivyo|So|Therefore|This means|That means|Hence),?\s+/i;
const cap1 = (t) => t.charAt(0).toUpperCase() + t.slice(1);
export const movable = (c) => Object.assign(c, { movable: true });
export const arrange = (steps) => {
  const fi = steps.findIndex(([, ok]) => !ok);
  if (fi < 0 || steps.filter(([, ok]) => !ok).length !== 1) return steps;
  const label = LABEL.exec(steps[0][0])?.[1];
  const bare = steps.map(([t, ok]) => [String(t).replace(LABEL, ''), ok]);
  const [ft] = bare[fi], rest = bare.filter((_, i) => i !== fi);
  const so = SO.test(ft), at = randInt(1, rest.length);
  const out = [...rest];
  out.splice(at, 0, [at === rest.length || !so ? ft : cap1(ft.replace(SO, '')), false]);
  return out.map(([t, ok], i) => [label ? `${label} ${i + 1}: ${t}` : t, ok]);
};
const hintsOf = (opt) => [opt.h?.[0], opt.h?.[1]].filter(Boolean);

export function makeKit({ subject, grade, prefix, map, signed }) {
  const { skills: SKILLS, outcomes: OUTCOMES, misFeedback: MIS_FEEDBACK } = map;
  // What a child reads after a wrong answer: the explanation for this very question first (the case's own "why"), then the
  // library's line naming the idea behind the mistake. The library line alone could miss the option picked, so it never
  // stands by itself; a wrong answer may still carry its own feedback in place of both.
  // A library line is often the worked example of one row ("Choose a gentle expression: passed away."); shown under
  // another row it names a word the child never saw (blind reviews, 28 Nov 2026). It is shown only when it shares a word
  // of four or more letters with the question or its options; else the case's own "why" stands alone.
  const STOP = new Set(['that', 'this', 'with', 'from', 'which', 'what', 'when', 'where', 'word', 'words', 'answer', 'they', 'their', 'there', 'them', 'have', 'does', 'only', 'about', 'into', 'your', 'will', 'should', 'would', 'because', 'kwa', 'ambayo', 'hiyo', 'hili', 'neno', 'maneno', 'jibu', 'sentensi', 'lakini', 'kama']);
  const content = (t) => new Set([...String(t).toLowerCase().matchAll(/[\p{L}]{4,}/gu)].map(m => m[0]).filter(w => !STOP.has(w)));
  const feedback = (code, own, why, ctx) => {
    if (own) return own;
    const f = MIS_FEEDBACK[code];
    if (!f) throw new Error(`${subject} family: no misconception ${code}`);
    if (ctx && why) { const c = content(ctx); if (![...content(f)].some(w => c.has(w))) return why; }
    return why ? `${why} ${f}` : f;
  };

  const choose = (cases, opt = {}) => () => {
    const [q, r, w, why, extra = {}] = pick(cases);
    const ctx = [q, r, ...w.map(x => x[0])].join(' ');
    const wrong = wrongs3(w).map(([text, mis, own]) => ({ text: String(text), right: false, why: feedback(mis, own, why, ctx), mis }));
    const texts = [String(r), ...wrong.map(x => x.text)];
    if (new Set(texts).size !== texts.length) return null;
    const options = shuffle([{ text: String(r), right: true }, ...wrong]);
    return { question: q, options, instruction: extra.i || opt.instruction || 'Choose the best answer.', fixedOrder: !!extra.fixed,
      hints: hintsOf(opt), steps: [opt.s1 || 'Read the question and think about what it is asking.', why], ...(extra.t ? { model: tbl(extra.t.head, extra.t.rows) } : {}) };
  };

  const typed = (cases, opt = {}) => () => {
    const [q, a, ok = [], w, why, extra = {}] = pick(cases);
    const ctx = [q, a, ...w.map(x => x[0])].join(' ');
    const wrong = wrongs3(w).map(([text, mis, own]) => [String(text), feedback(mis, own, why, ctx), mis]);
    if (new Set([a, ...wrong.map(x => x[0])]).size !== wrong.length + 1) return null;
    const the = String(a).replace(/^(the|a|an) /i, '');
    return { question: q, answer: a, accepts: [...new Set([the, `the ${the}`, ...ok])], wrong, instruction: extra.i || opt.instruction || 'Type your answer.',
      hints: hintsOf(opt), steps: [opt.s1 || 'Read the question and think about what it is asking.', why], ...(extra.t ? { model: tbl(extra.t.head, extra.t.rows) } : {}) };
  };

  const spot = (cases, opt = {}) => () => {
    const c = pick(cases), [q, , fix, mis] = c, steps = c.movable ? arrange(c[1]) : c[1];
    feedback(mis);
    return { question: q, working: steps.map(([text, ok]) => ({ text, ok })), fix, mis, hints: hintsOf(opt), steps: [opt.s1 || 'Check each step against what you know.'], topicDone: true };
  };

  const sfam = (d) => {
    const { cs, gen, id, form, rung, oc, ...rest } = d;
    const code = `${prefix}.G${grade}.${cs}`;
    const ck = SKILLS[code];
    if (!ck) throw new Error(`${id}: no ${subject} skill ${code}`);
    const outcome = oc ? ck.outcomes.find(o => o.endsWith(`.${oc}`)) : ck.outcome;
    if (!outcome || !OUTCOMES[outcome]) throw new Error(`${id}: outcome ${oc} not on ${cs}`);
    const draw = () => gen();
    return family({ reviewed: signed.includes(id), subject, ...rest, id, form, rung, skill: code, cskill: code, outcome, draw, make: x => x, check: () => true });
  };
  // An S() row (Grade 7-9 kits) is [question, right, wrong, wrong, wrong] with no code per wrong answer. The 27 Nov kits
  // coded each wrong by its column and showed that code's library line, which is the worked example of another row
  // (blind reviews 28 Nov 2026: a child who picked "yule" for "huyu" read "Sisi ni nafsi ya kwanza wingi."). Now a wrong
  // answer is filed under the skill's code whose library line is about this row (it names the row's right answer, else the
  // wrong answer), and the child reads the family reason with that line only when it names this row, else a line built
  // from the row itself.
  const lang = subject === 'kiswahili' ? 'sw' : 'en';
  const esc = (x) => String(x).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const names = (line, word) => !!line && new RegExp(`(^|[^\\p{L}])${esc(word)}($|[^\\p{L}])`, 'iu').test(line);
  const rowCase = (q0, r, w, why, codes) => {
    // A gap glued to its verb stem ("Aliamka ___oga.") with whole words as options read "akaogaoga" (Kiswahili G9 blind
    // review): the stem becomes the cue after the gap ("Aliamka ___ (-oga).").
    const glued = /___(\p{L}+)/u.exec(q0);
    const q = glued && String(r).endsWith(glued[1]) && String(r).length > glued[1].length ? q0.replace(glued[0], `___ (-${glued[1]})`) : q0;
    const forRight = codes.find(c => names(MIS_FEEDBACK[c], r));
    const wrongs = w.map((t, i) => {
      const code = forRight || codes.find(c => names(MIS_FEEDBACK[c], t)) || codes[i % codes.length];
      if (!MIS_FEEDBACK[code]) throw new Error(`${subject} family: no misconception ${code}`);
      const lib = MIS_FEEDBACK[code];
      const line = names(lib, r) || names(lib, t) ? lib : lang === 'sw' ? `Jibu ni "${r}", si "${t}".` : `The answer is "${r}", not "${t}".`;
      return [t, code, why ? `${why} ${line}` : line];
    });
    return [q, r, wrongs, why];
  };
  return { choose, typed, spot, sfam, pick, shuffle, tbl, rowCase };
}
