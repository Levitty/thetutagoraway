// ============================================================================
// THE FAMILY KIT FOR ENGLISH GRADES 1, 2 AND 3 (19 Nov 2026), modelled on english_g4_lib.js and on the young Maths families
// (g1_3.js): every family is young (read aloud by a parent or the voice tutor, big buttons), so a tap question has at most
// three short options and one idea. Each grade's english_g<N>_lib.js calls lowerKit() once with its own map and signed list.
//
// One authored pool of items serves one or more families, each a different structure (kind):
//   an item is [text, right, [wrong, 'CODE'], [wrong, 'CODE'], ..., because]
//   text with ___     a sentence with a gap: choose the word, type it (typed: true), or find it wrong among three sentences
//   text without ___  a whole question: choose the answer
//   CODE is the library misconception the wrong answer reveals, short code with or without its M<N>_ start
//   (curriculum/english/g<N>.json); it must belong to the skill or its sub-strand, or the kit throws.
// S(key, 'SKILL_ID', { h, ask, text, gap, stem, topic, typed, spot }) returns the skill's families:
//   ask   question items      -> kind 'choose'      form direct, rung 1
//   text  question items set in a short sentence or text (a second, different structure) -> kind 'in-text', form word, rung 2
//   gap   gap items           -> kind 'gap-choose'  form direct; typed: true adds kind 'type'; spot (Grades 2-3 by default) adds kind 'spot'
// The official outcomes of the skill are spread over its families in turn. Everything is reviewed:false until a Kenyan
// English teacher signs the id in english_g<N>_signed.js. Checks: engine/scripts/english_checks.mjs and family_checks.mjs.
// ============================================================================
import { randInt, pick } from '../schema.js';
import { family } from './core.js';
import { splitCue, hasCue, letterCue, showCue } from './gap_cue.js';   // a typed gap needs a cue (27 Nov 2026)
import { person } from './kenya.js';

export const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const blankOf = (t) => t.includes('___');
const fillIn = (text, w) => text.replace('___', w);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// The jumbled-letter cue of a typed answer, word by word: "a lot of" shows "a / t, l, o / f, o", never a space jumbled in
// among the letters (blind review, English G3 quantifiers, 28 Nov 2026).
export const wordsCue = (right) => String(right).trim().split(/\s+/).map(letterCue).join(' / ');

export function lowerKit({ grade, SKILLS, MIS_FEEDBACK, SIGNED }) {
  const code = (c) => (/^M\d_/.test(c) ? c : `M${grade}_${c}`);
  const byId = {};
  for (const c of Object.keys(SKILLS)) (byId[c.split('.').pop()] ||= []).push(c);
  const skillCode = (id) => {
    const hit = byId[id];
    if (!hit || hit.length !== 1) throw new Error(`no single English Grade ${grade} skill ${id}`);
    return hit[0];
  };
  const near = (cskill) => { const sub = SKILLS[cskill].sub; return new Set(Object.values(SKILLS).filter(k => k.sub === sub).flatMap(k => k.mis)); };

  const parse = (cskill, it) => {
    const ok = near(cskill);
    const because = it[it.length - 1];
    if (typeof because !== 'string' || it.length < 5) throw new Error(`${cskill}: item "${it[0]}" needs two wrongs and a because`);
    const wrongs = it.slice(2, -1).map(([w, c]) => {
      const mc = code(c);
      if (!ok.has(mc)) throw new Error(`${cskill}: ${mc} is not a misconception of the skill or its sub-strand`);
      if (String(w) === String(it[1])) throw new Error(`${cskill}: wrong answer is the right one in "${it[0]}"`);
      const line = MIS_FEEDBACK[mc];
      return [String(w), mc, line.length < 30 ? `${line} ${because}` : line];   // a very short library line is read with the reason
    });
    return { ...splitCue(it[0]), right: String(it[1]), wrongs, because };
  };

  const choices = (right, wrongs) => {
    const texts = [right, ...wrongs.map(w => w[0])];
    if (new Set(texts).size !== texts.length) return null;
    return shuffle([{ text: right, right: true }, ...wrongs.map(([text, mis, why]) => ({ text, right: false, why, mis }))]);
  };
  const steps = (it) => [it.because, `The answer is "${it.right}".`];

  // a tap question: up to three options
  // lead: the in-text family puts a lead before a question that starts "Read:" (it reads a sentence first, then asks).
  // "then find the answer in it" only when the answer is written there: a prediction, a feeling, a word's meaning or a
  // lesson is not, so those read "Read this sentence:" (blind reviews, English G1-G3, 28 Nov 2026).
  const readLead = (text, right) => {
    const said = (text.match(/^Read: "([^"]*)"/) || [, ''])[1];
    const many = said.split(/(?<=[.!?])\s+(?=\S)/).length > 1;
    const word = String(right).trim().replace(/[.!?]+$/, '');
    const inIt = word && new RegExp(`(^|[^A-Za-z'])${esc(word)}([^A-Za-z']|$)`, 'i').test(said);
    return `Read ${many ? 'these sentences' : 'this sentence'}${inIt ? `, then find the answer in ${many ? 'them' : 'it'}` : ''}:`;
  };
  const choose = (pool, { stem, hints, lead }) => (cskill) => {
    const it = pick(pool.map(x => parse(cskill, x)));
    if (lead && it.text.startsWith('Read: ')) it.text = `${readLead(it.text, it.right)} ${it.text.slice(6)}`;
    const options = choices(it.right, shuffle(it.wrongs).slice(0, 2));
    if (!options) return null;
    return { question: blankOf(it.text) ? `${stem} "${it.text}"` : it.text, options, instruction: 'Choose the best answer.', hints, steps: steps(it) };
  };
  // type the missing word. This family is spelling practice beside a tap family on the same pool, so an item with no
  // cue of its own shows the word's letters, jumbled: the child spells a known word, never guesses which word (gap_cue.js).
  const typed = (pool, { hints }) => (cskill) => {
    const raw = pick(pool.map(x => parse(cskill, x)));
    const it = hasCue(raw) ? raw : { ...raw, cue: wordsCue(raw.right) };
    const n = it.right.trim().split(/\s+/).length;   // "a lot of": three words, each jumbled on its own
    const what = n > 1 ? `the ${['', 'one', 'two', 'three', 'four', 'five'][n] || n} missing words` : 'the one missing word';
    const names = (h) => it.right.length >= 3 && new RegExp(`(^|[^A-Za-z])${esc(it.right)}([^A-Za-z]|$)`, 'i').test(h);
    const safe = [...hints, 'Look at the words around the gap.', 'Try each word you know in the gap. Which one fits?', 'Say the sentence out loud, then fill the gap.'].filter(h => !names(h)).slice(0, 2);
    return { question: `Spell it yourself. Type ${what} into the box below, then press check. "${showCue(it)}"`, answer: it.right, accepts: [], wrong: it.wrongs.map(([w, mis, why]) => [w, why, mis]),
      instruction: 'Type your answer.', hints: [...safe, `The ${n > 1 ? 'first word' : 'word'} starts with "${it.right[0]}".`], steps: steps(it), chk: (a) => String(a) === it.right };
  };
  // three short sentences by a child, one with the mistake
  const spot = (pool, { topic, hints }) => (cskill) => {
    const three = shuffle(pool.map(x => parse(cskill, x))).slice(0, 3);
    if (three.length < 3) return null;
    const at = randInt(0, 2), bad = three[at], [wrong, mis, why] = pick(bad.wrongs);
    const p = person();
    const say = (it, w) => fillIn(it.text, w).replace(/\s*\([^()]*\)/g, '');   // what a child wrote has no bracket cue in it
    return { question: `${p.name} wrote three sentences ${topic.replace(/\{her\}/g, p.her)}. One of them has a mistake. Which one?`,
      working: three.map((it, i) => ({ text: say(it, i === at ? wrong : it.right), ok: i !== at })), sentences: true, mis: [mis],
      fix: `Sentence ${at + 1} has the mistake. ${why} ${bad.because}`, steps: [`The correct sentence is: ${say(bad, bad.right)}`], hints };
  };

  const fam = (id, cskill, kind, form, rung, gen, oi, extra = {}) => {
    const k = SKILLS[cskill];
    const outcome = k.outcomes[oi % k.outcomes.length];
    const draw = () => { const x = gen(cskill); return x && x.options !== null ? x : null; };
    return family({ reviewed: SIGNED.includes(id), draft: !SIGNED.includes(id), young: true, subject: 'english', grade, marker: 'text', ...extra,
      id, kind, form, rung, skill: cskill, cskill, outcome, draw, make: x => x, check: () => true });
  };

  // The families of one skill.
  const S = (key, skillId, { h, ask, text, gap, stem = 'Which word fits in the gap?', topic = '', typed: withTyped = false, spot: withSpot = grade >= 2 }) => {
    const cskill = skillCode(skillId);
    if (!h || h.length < 2) throw new Error(`${skillId}: two hints`);
    // the person who wrote the sentences is a boy or a girl: a topic says {her} (his or her), never her or his
    if (/\b(her|his|she|he)\b/i.test(topic)) throw new Error(`${skillId}: the spot topic "${topic}" names a pronoun; write {her}`);
    for (const pool of [ask, text, gap].filter(Boolean)) { if (pool.length < 5) throw new Error(`${skillId}: a pool needs at least five items`); pool.forEach(x => parse(cskill, x)); }
    if (gap) for (const it of gap) if (!blankOf(it[0])) throw new Error(`${skillId}: gap item with no ___: ${it[0]}`);
    const id = (s) => `english${grade}.${key}.${s}`;
    const out = [];
    let oi = 0;
    if (ask) out.push(fam(id('choose'), cskill, 'choose', 'direct', 1, choose(ask, { stem, hints: h }), oi++));
    if (text) out.push(fam(id('text'), cskill, 'in-text', 'word', 2, choose(text, { stem, hints: h, lead: true }), oi++));
    if (gap) {
      out.push(fam(id('gap'), cskill, 'gap-choose', 'direct', ask ? 2 : 1, choose(gap, { stem, hints: h }), oi++));
      if (withTyped) out.push(fam(id('type'), cskill, 'type', 'direct', 2, typed(gap, { hints: h }), oi++, { thinOk: true }));
      if (withSpot) out.push(fam(id('spot'), cskill, 'spot', 'spot', 3, spot(gap, { topic, hints: h }), oi++));
    }
    if (new Set(out.map(f => f.kind)).size < 2) throw new Error(`${skillId}: needs two families of different structure`);
    return out;
  };
  return { S, skillCode };
}
