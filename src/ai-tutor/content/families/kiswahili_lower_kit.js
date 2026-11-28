// ============================================================================
// KISWAHILI GRADES 1 TO 3: the small kit kiswahili_g1_*.js, kiswahili_g2_*.js and kiswahili_g3_*.js are written in.
// The same kit as kiswahili_g4_lib.js (an item is [text, right, [wrong, 'M_CODE', why?], ..., because]), made once for the three
// lower grades: kiswahili_g<n>_lib.js calls kit() with its own map and sign-off list. Authored offline, no model call (19 Nov 2026).
// Every family is DRAFT (reviewed:false) and native:true until a native Kiswahili teacher signs it off.
//
// For children of 6 to 8: a question is short enough for a parent or the voice tutor to read aloud, options are a word or one
// short sentence, and a passage is a few short sentences. The child's instructions are in Kiswahili.
//   text  with ___    a sentence with a gap: choose it, type it, or find it wrong among a child's four sentences
//   text  ''          the options are whole sentences: the stem asks which is right
//   text  without ___ a complete question: choose it
//   right may be 'a|b': the first is shown, every one is accepted when typed
// The map's child-facing misconception lines end with the example answer in brackets, "(Viatu vimechafuka.)": that example
// belongs to the map's own reveal question, so feedbackOf() drops it, and the item's because says what is right for this item.
// ============================================================================
import { randInt, pick } from '../schema.js';
import { family } from './core.js';
import { splitCue, gapPlan, showCue, chooseStem } from './gap_cue.js';   // a typed gap needs a cue (27 Nov 2026)
import { person } from './kenya.js';

export { randInt, pick, person };
export const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
export const H = (a, b) => [a, b];

// general: for a code whose map line names its own example word ("ndoo" lina sauti ya pua), a line that fits every item of
// the grade's pools; the map itself is not changed.
export function kit({ grade, SKILLS, OUTCOMES, MIS_FEEDBACK, SIGNED, general = {} }) {
  const prefix = `kiswahili${grade}.`;
  const skillCode = (cs) => {
    const code = `KISW.G${grade}.${cs}`;
    if (!SKILLS[code]) throw new Error(`no Kiswahili Grade ${grade} skill ${cs}`);
    return code;
  };
  const outcomeLetters = (cs, n) => {
    const k = SKILLS[skillCode(cs)];
    const L = k.outcomes.filter(o => o.startsWith(`${k.sub}.`)).map(o => o.split('.').pop());
    return Array.from({ length: n }, (_, i) => L[i % L.length]);
  };
  // The child-facing line of a library misconception, without the map's own example in brackets.
  const feedbackOf = (cskill, code) => {
    const f = MIS_FEEDBACK[code];
    const sub = SKILLS[cskill].sub;
    const near = Object.values(SKILLS).some(k => k.sub === sub && k.mis.includes(code));
    if (!f || !near) throw new Error(`${cskill}: no misconception ${code} in its skill or sub-strand`);
    return general[code] || f.replace(/\s*\([^()]*\)\s*$/, '').trim();
  };
  const jibu = (r) => (/[.?!]$/.test(r) ? `Jibu ni: ${r}` : `Jibu ni "${r}".`);
  const mc = (right, wrongs) => {
    const texts = [String(right), ...wrongs.map(w => String(w[0]))];
    if (new Set(texts).size !== texts.length) return null;
    return shuffle([{ text: String(right), right: true }, ...wrongs.map(([text, why, mis]) => ({ text: String(text), right: false, why, mis }))]);
  };

  const kw = (d) => {
    const { cs, oc, gen, ...rest } = d;
    const cskill = skillCode(cs);
    const kind = d.kind || ({ choose: 'choose', gap: 'type', spot: 'spot' })[d.id.split('.').pop()];
    if (!kind) throw new Error(`${d.id}: needs a kind`);
    const k = SKILLS[cskill];
    const letter = oc || k.outcomes[0].split('.').pop();
    const outcome = k.outcomes.find(o => o.endsWith(`.${letter}`) && o.startsWith(`${k.sub}.`)) || k.outcomes.find(o => o.endsWith(`.${letter}`));
    if (!outcome || !OUTCOMES[outcome]) throw new Error(`${d.id}: outcome ${letter} is not on ${cskill}`);
    const id = d.id.startsWith(prefix) ? d.id : `${prefix}${d.id}`;
    const draw = () => { const x = gen(cskill); return x && x.options !== null ? x : null; };
    const reviewed = SIGNED.includes(id);
    return family({ reviewed, draft: !reviewed, native: true, subject: 'kiswahili', grade, marker: 'text', ...rest, id, kind, skill: cskill, cskill, outcome, draw, make: x => x, check: () => true });
  };

  // ---- reading an item
  const parse = (cskill, it) => {
    const last = it[it.length - 1];
    const because = typeof last === 'string' && it.length > 2 ? last : '';
    const wrongs = it.slice(2).filter(Array.isArray).map(([w, code, why]) => [w, code, why || feedbackOf(cskill, code)]);
    const rights = String(it[1]).split('|');
    if (!because) throw new Error(`item "${it[0]}" has no because`);
    return { ...splitCue(it[0]), right: rights[0], alt: rights.slice(1), wrongs, because, label: it.label };
  };
  const items = (cskill, pool) => pool.map(it => parse(cskill, it));
  const blankOf = (t) => t.includes('___');
  const noCue = (t) => t.replace(/\s*\([^()]*\)/g, '');
  const fillIn = (text, w) => (blankOf(text) ? text.replace('___', w) : w);

  // choose: tap one of up to four options.
  // A whole-sentence item (text '') is asked with one of several stems, so the same stem is not read every time.
  const SENT_STEMS = ['Chagua sentensi sahihi.', 'Ni sentensi ipi imeandikwa vizuri?', 'Sentensi ipi haina kosa?', 'Gusa sentensi iliyo sahihi.'];
  const choose = (pool, { stem = 'Chagua neno sahihi.', hints, n = 3, instruction }) => (cskill) => {
    const it = pick(items(cskill, pool));
    const options = mc(it.right, shuffle(it.wrongs).slice(0, n).map(([w, code, why]) => [w, why, code]));
    if (!options) return null;
    const q = it.text === '' ? (stem === 'Chagua sentensi sahihi.' ? pick(SENT_STEMS) : stem)
      : blankOf(it.text) ? pick([`${stem} "${it.text}"`, `"${it.text}" ${stem.replace(/:$/, '.')}`]) : it.text;
    return { question: q, options, instruction: instruction || 'Chagua jibu sahihi.', hints, steps: [it.because, jibu(it.right)] };
  };
  // gap: type the missing word. Only items with a gap.
  const gap = (pool, { stem = 'Andika neno linalokosekana:', hints, closed, letters }) => (cskill) => {
    const list = items(cskill, pool.filter(x => blankOf(x[0])));
    const { typed } = gapPlan(list, { closed: closed || pool.closed, letters: letters || pool.letters });
    if (!typed) {   // no cue in this pool, so a typed answer could be good Kiswahili and still marked wrong: a tap question (gap_cue.js)
      const it = pick(list);
      const options = mc(it.right, shuffle(it.wrongs).slice(0, 3).map(([w, code, why]) => [w, why, code]));
      if (!options) return null;
      return { question: pick([`${chooseStem(stem, 'sw')} "${it.text}"`, `Jaza pengo kwa kuchagua neno moja: "${it.text}"`]), options, instruction: 'Chagua jibu sahihi.', hints, steps: [it.because, jibu(it.right)] };
    }
    const it = pick(typed), shown = showCue(it);
    return { question: pick([`${stem} "${shown}"`, `Jaza pengo kwa kuandika neno moja: "${shown}"`]), answer: it.right, accepts: it.alt, wrong: it.wrongs.map(([w, code, why]) => [w, why, code]), ...(it.closed ? { gapClosed: true } : {}),
      instruction: 'Andika jibu lako.', hints: [...hints, `Jibu linaanza na herufi "${it.right[0]}".`], steps: [it.because, `Jibu ni "${it.right}".`], chk: (a) => [it.right, ...it.alt].includes(String(a)) };
  };

  // spot: a child's four sentences, one wrong.
  const spot = (pool, { topic, hints }) => (cskill) => {
    const four = shuffle(items(cskill, pool.filter(x => x.length > 2))).slice(0, 4);
    if (four.length < 4) return null;
    const badAt = randInt(0, 3), bad = four[badAt], [wrong, code, why] = pick(bad.wrongs);   // why: the item's own line, else the library's
    const say = (it, w) => noCue(fillIn(it.text, w));   // what a child wrote has no bracket cue in it
    const working = four.map((it, i) => ({ text: say(it, i === badAt ? wrong : it.right), ok: i !== badAt }));
    if (new Set(working.map(w => w.text)).size !== 4) return null;
    const p = person();
    return { question: `${p.name} aliandika sentensi nne ${topic}. Moja ina kosa. Ni ipi?`, working, sentences: true, mis: [code],
      fix: `Kosa liko katika sentensi ya ${badAt + 1}. ${why} ${bad.because}`, steps: [`Sentensi sahihi ni: ${say(bad, bad.right)}`], hints };
  };
  const kindOf = (name, tag) => (tag ? `${name}-${tag}` : ({ choose: 'choose', gap: 'type', spot: 'spot' })[name]);
  // The tap family and the typed family share no sentence (even and odd items of the pool), so the two never read alike.
  const half = (pool, r) => pool.filter((_, i) => i % 2 === r);
  const trio = (key, cs, pool, { stem, hints, topic, rungs = [1, 2, 3], thinOk = false, oc = outcomeLetters(cs, 3), gapStem, tag }) => [
    kw({ id: `${key}.choose`, cs, oc: oc[0], form: 'direct', rung: rungs[0], kind: kindOf('choose', tag), gen: choose(half(pool, 0), { stem, hints }) }),
    kw({ id: `${key}.gap`, cs, oc: oc[1], form: 'direct', rung: rungs[1], thinOk, kind: kindOf('gap', tag), gen: gap(half(pool, 1), { ...(gapStem ? { stem: gapStem } : {}), closed: pool.closed, letters: /tahajia/.test(gapStem || ''), hints }) }),   // a spelling gap: the letters are the cue; a closed pool (closedPool) stays typed
    kw({ id: `${key}.spot`, cs, oc: oc[2], form: 'spot', rung: rungs[2], kind: kindOf('spot', tag), gen: spot(pool, { topic, hints }) }),
  ];
  const duo = (key, cs, pool, { stem = 'Chagua sentensi sahihi.', hints, topic, oc = outcomeLetters(cs, 2), tag, rung = 1 }) => [
    kw({ id: `${key}.choose`, cs, oc: oc[0], form: 'direct', rung, kind: kindOf('choose', tag), gen: choose(pool, { stem, hints }) }),
    kw({ id: `${key}.spot`, cs, oc: oc[1], form: 'spot', rung: 3, kind: kindOf('spot', tag), gen: spot(pool, { topic, hints }) }),
  ];
  const one = (key, cs, pool, { stem, hints, oc, rung = 1, tag, n = 3, form = 'direct' }) => [
    kw({ id: `${key}.choose`, cs, oc: oc || outcomeLetters(cs, 1)[0], form, rung, kind: kindOf('choose', tag), gen: choose(pool, { stem, hints, n }) }),
  ];

  // ---- a short passage and its questions. P = { title, text, word: [...], msg: [...], guess: [...], lesson: [...], fact: [...] };
  // an entry is [question, right, [wrong, 'M_CODE', why?]..., because, {t:1}?]; {t:1}: a short answer that can also be typed.
  // An entry whose question is '' is asked in one of the usual ways for its kind (the message, the lesson); a prediction is
  // sometimes led in with "Tabiri:". The options are the entry's own.
  const ASK = {
    msg: ['Ujumbe wa kifungu ni upi?', 'Kifungu kinahusu nini hasa?', 'Ni sentensi ipi inaeleza ujumbe wa kifungu?', 'Mwandishi anataka tujue nini?'],
    lesson: ['Tunajifunza nini kutokana na kifungu?', 'Funzo la kifungu ni lipi?', 'Kifungu kinatufunza nini?', 'Ni funzo gani tunapata kutoka kifungu hiki?'],
  };
  const norm = (cskill, e, key) => {
    const a = [...e];
    const flags = !Array.isArray(a[a.length - 1]) && typeof a[a.length - 1] === 'object' ? a.pop() : {};
    const because = a.pop();
    const wrongs = a.slice(2).map(([w, code, why]) => [w, why || feedbackOf(cskill, code), code]);
    let q = a[0] || pick(ASK[key] || ['']);
    if (key === 'guess') q = pick(['', 'Tabiri: ']) + q;
    if (key === 'word') q = pick([`Katika kifungu, neno "${a[0]}" lina maana gani?`, `Soma tena sentensi yenye neno "${a[0]}". Neno hilo lina maana gani?`]);
    return { q, right: String(a[1]), wrongs, because, flags };
  };
  const showP = (P) => ({ title: P.title, text: P.text });
  const readChoose = (P, key, { hints, label = 'Soma kifungu. Kisha chagua jibu sahihi.' }) => (cskill) => {
    const n = norm(cskill, pick(P[key]), key);
    const right = n.right.split('|')[0];
    const options = mc(right, shuffle(n.wrongs).slice(0, 3));
    if (!options) return null;
    return { passage: showP(P), question: n.q, options, instruction: label, hints, steps: [n.because, jibu(right)] };
  };
  const readType = (P, key, { hints, label = 'Soma kifungu. Kisha andika jibu fupi.' }) => (cskill) => {
    const n = norm(cskill, pick(P[key].filter(e => { const l = e[e.length - 1]; return l && l.t; })), key);
    const [shown, ...alt] = n.right.split('|');
    return { passage: showP(P), question: n.q, answer: shown, accepts: alt, wrong: n.wrongs, instruction: label,
      hints: [...hints, `Jibu linaanza na herufi "${shown[0]}".`], steps: [n.because, `Jibu ni "${shown}".`], chk: (a) => [shown, ...alt].includes(String(a)) };
  };
  // order: four sentences of a short text, shown out of order (A to D); the child picks the order they belong in.
  const order = (texts, { code, question = 'Sentensi hizi nne zimechanganywa. Ni mpangilio upi sahihi?', hints, why }) => (cskill) => {
    const ev = pick(texts);
    let show; do { show = shuffle(ev.map((t, i) => i)); } while (show.every((v, i) => v === i));
    const letter = (idx) => 'ABCD'[show.indexOf(idx)];
    const seq = (arr) => arr.map(letter).join(', ');
    const base = [0, 1, 2, 3];
    const right = seq(base);
    const i = randInt(0, 2), sw = [...base]; [sw[i], sw[i + 1]] = [sw[i + 1], sw[i]];
    const f = why || feedbackOf(cskill, code);
    const options = mc(right, [[seq([...base].reverse()), f, code], [seq(sw), f, code], [seq([3, 0, 1, 2]), f, code]]);
    if (!options) return null;
    const list = show.map((idx, k) => `${'ABCD'[k]}. ${ev[idx]}`).join(' ');
    return { question: `${question} ${list}`, options, fixedOrder: false, instruction: 'Chagua jibu sahihi.', hints,
      steps: [`Mpangilio sahihi ni: ${ev.map((t, k) => `${k + 1}. ${t}`).join(' ')}`, `Kwa herufi ni ${right}.`], chk: () => true };
  };
  // The usual families of one passage: vocabulary (a), message (b), prediction (c), lesson (d), a fact typed from the text (b).
  // A sub-strand whose outcomes are lettered otherwise (Grade 1: prediction b, message c) says so in P.msgOc, P.guessOc, P.factOc.
  const reading = (key, cs, P, hintsFor = {}) => {
    const fams = [];
    const H2 = (k, a, b) => hintsFor[k] || [a, b];
    if (P.word) fams.push(kw({ id: `${key}.maana`, cs, oc: 'a', kind: 'read-word', form: 'word', rung: 1, gen: readChoose(P, 'word', { hints: H2('word', 'Tafuta neno hilo kwenye kifungu na usome sentensi yake yote.', 'Neno linalofanana kwa sura si lazima liwe na maana sawa.') }) }));
    if (P.msg) fams.push(kw({ id: `${key}.ujumbe`, cs, oc: P.msgOc || 'b', kind: 'read-main', form: 'word', rung: 2, gen: readChoose(P, 'msg', { hints: H2('msg', 'Ujumbe unatokana na kifungu kizima.', 'Jambo moja dogo la kifungu si ujumbe wake.') }) }));
    if (P.guess) fams.push(kw({ id: `${key}.tabiri`, cs, oc: P.guessOc || 'c', kind: 'read-guess', form: 'word', rung: 2, gen: readChoose(P, 'guess', { hints: H2('guess', 'Fikiria yaliyotokea kwenye kifungu.', 'Tumia dalili za kifungu, si jambo lolote.') }) }));
    if (P.lesson) fams.push(kw({ id: `${key}.funzo`, cs, oc: P.lessonOc || 'd', kind: 'read-lesson', form: 'word', rung: 3, gen: readChoose(P, 'lesson', { hints: H2('lesson', 'Funzo ni jambo jema tunalojifunza kwa maisha yetu.', 'Kusema tena tukio moja si funzo.') }) }));
    if (P.fact) fams.push(kw({ id: `${key}.jibu`, cs, oc: P.factOc || 'b', kind: 'read-type', form: 'word', rung: 2, gen: readType(P, 'fact', { hints: H2('fact', 'Jibu limeandikwa kwenye kifungu.', 'Andika jibu fupi tu.') }) }));
    if (P.factChoose) fams.push(kw({ id: `${key}.nini`, cs, oc: P.factOc || 'b', kind: 'read-fact', form: 'word', rung: 1, gen: readChoose(P, 'fact', { hints: H2('fact', 'Jibu limeandikwa kwenye kifungu.', 'Usijibu kwa mambo yako: tafuta kwenye kifungu.') }) }));
    return fams;
  };

  return { prefix, skillCode, outcomeLetters, feedbackOf, mc, kw, items, choose, gap, spot, trio, duo, one, order, reading, readChoose, readType, kindOf };
}
