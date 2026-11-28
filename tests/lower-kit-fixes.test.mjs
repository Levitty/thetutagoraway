// English and Kiswahili Grades 1-3: the systemic problems of the blind reviews of 28 Nov 2026
// (docs/qa/blind-review-{english,kiswahili}-g{1,2,3}-2026-11-28.md), each checked across every Grade 1-3 family.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fits, fitProblem, foreignWords } from '../src/ai-tutor/content/families/feedback_fit.js';

const load = async (subject) => {
  const out = [];
  for (const g of [1, 2, 3]) out.push(...(await import(`../src/ai-tutor/content/subjects/${subject}_g${g}.js`)).default.families);
  return out;
};
const ENGLISH = await load('english');
const EN_LINES = {};
for (const g of [1, 2, 3]) Object.assign(EN_LINES, (await import(`../src/ai-tutor/content/subjects/english_g${g}.js`)).default.map.misFeedback);
const KISWAHILI = await load('kiswahili');
const draws = (def, n = 120) => { const out = []; for (let i = 0; i < n; i++) { const m = def.draw(); if (m) out.push(m); } return out; };
// What fitProblem sees of a raw draw: the item's own words.
const contextOf = (m) => [m.question, ...(m.options || []).map(o => o.text), m.answer, ...(m.accepts || []), ...(m.steps || []),
  m.passage?.text, m.passage?.title, ...(m.working || []).map(w => w.text), ...(m.wrong || []).map(w => w[0])].filter(x => x != null);
// Every library line a child can read after a wrong answer: [code, line].
const libLines = (m) => [
  ...(m.options || []).filter(o => !o.right && o.why).map(o => [o.mis, o.why]),
  ...(m.wrong || []).map(w => [w[2], w[1]]),
  ...(m.working && m.mis ? m.mis.map(c => [c, EN_LINES[c] || '']) : []),   // a find-the-mistake fix: the library line in it
];

// ---- 1. Feedback lines carry no other item's example, quoted or not
test('fix 1: the fit check catches an unquoted example word from another item (English G1-3)', () => {
  const p = (question, choices, feedback, mis = 'M1_X') => ({ familyId: 'english1.x.gap', question, choices, answer: choices[0], solutionSteps: ['Shoes on my feet are near: these.'], misconceptions: [{ when: choices[1], feedback, mis }] });
  const cut = (q, c, f) => fitProblem(p(q, c, f)).misconceptions[0].feedback;
  assert.doesNotMatch(cut('___ are my shoes.', ['These', 'Them'], 'Those cows. Many shoes, near: these.'), /cows/);
  assert.doesNotMatch(cut('The person who leads our location is the ...', ['chief', 'macho'], 'In English: chief. Water comes from the tap.'), /tap/);
  assert.deepEqual(foreignWords('Say each sound as you write it: w-a-s.', ['I ___ a lion at the park.', 'saw', 'asw']), ['w-a-s']);
  assert.deepEqual(foreignWords('Rain: stay inside.', ['The sun is out and it is dry. Let us play ___.', 'outside', 'inside']), ['rain']);
  // a teaching line fits any item; a quoted gloss is still checked by the quoted-word rule
  assert.equal(fits('Point with this, that, these or those, not them.', ['___ are my shoes.', 'These', 'Them'], 'en', true), true);
  // Grades 4-9 and Kiswahili keep the quoted-word rule only
  assert.match(fitProblem({ ...p('___ are my shoes.', ['These', 'Them'], 'Those cows are far away.'), familyId: 'english5.x.gap' }).misconceptions[0].feedback, /cows/);
});

test('fix 1: every library line of every English G1-3 family fits every item it is shown on', () => {
  const bad = new Map();
  for (const def of ENGLISH) for (const m of draws(def)) {
    const ctx = contextOf(m);
    for (const [code, line] of libLines(m)) {
      const f = foreignWords(line, ctx);
      if (f.length || !fits(line, ctx, 'en')) bad.set(`${code}`, `${def.id}: ${f.join(', ')} | ${line}`);
    }
  }
  assert.deepEqual([...bad.values()].slice(0, 20), [], `${bad.size} library lines name words that are not in the item`);
});

// ---- 2. A several-word typed answer is jumbled word by word, spaces kept
test('fix 2: a several-word typed answer shows each word jumbled on its own (English G1-3)', async () => {
  const { wordsCue } = await import('../src/ai-tutor/content/families/english_lower_kit.js');
  const c = wordsCue('a lot of').split(' / ');
  assert.equal(c.length, 3);
  assert.equal(c[0], 'a');
  assert.deepEqual(c[1].split(', ').sort(), ['l', 'o', 't']);
  let several = 0;
  for (const def of ENGLISH.filter(d => d.kind === 'type')) for (const m of draws(def, 60)) {
    const cue = (m.question.match(/___ \(([^()]*)\)/) || [])[1];
    assert.ok(!/,\s+,/.test(m.question), `${def.id}: a space jumbled among the letters: ${m.question}`);
    if (!/\s/.test(m.answer)) { assert.match(m.question, /the one missing word/, def.id); continue; }
    several++;
    assert.match(m.question, new RegExp(`the (two|three|four|five) missing words`), def.id);
    if (!cue) continue;   // the item has its own cue
    const words = cue.split(' / ').map(w => w.split(', ').sort().join(''));
    assert.deepEqual(words, m.answer.split(' ').map(w => [...w].sort().join('')), `${def.id}: ${m.question}`);
  }
  assert.ok(several > 0, 'no several-word typed answer drawn (english3.quantifiers.type has a lot of, a few)');
});

// ---- 3. Kiswahili one-answer sentence frames stay typed (closed), not tap questions
test('fix 3: the Kiswahili frames with one right answer are typed gaps, marked closed', () => {
  const CLOSED = ['kiswahili1.wingi.gap', 'kiswahili1.wingi2.gap', 'kiswahili1.angu.gap', 'kiswahili2.huyo.gap', 'kiswahili2.ako.gap', 'kiswahili3.yule.gap', 'kiswahili3.ake.gap'];
  for (const id of CLOSED) {
    const def = KISWAHILI.find(d => d.id === id);
    assert.ok(def, id);
    for (const m of draws(def, 40)) {
      assert.ok(m.answer && !m.options, `${id}: drawn as a tap question`);
      assert.equal(m.gapClosed, true, id);
      assert.ok(m.wrong.every(([w]) => w !== m.answer), id);
    }
  }
});

// ---- 4. The in-text lead says "find the answer in it" only when the answer is written there
test('fix 4: the English G1-3 reading lead fits the question (predictions, feelings, meanings are not in the sentence)', () => {
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let find = 0, plain = 0;
  for (const def of ENGLISH.filter(d => d.kind === 'in-text')) for (const m of draws(def, 60)) {
    const lead = m.question.match(/^Read (this sentence|these sentences)(, then find the answer in (it|them))?: "([^"]*)"/);
    if (!lead) continue;
    const right = m.options.find(o => o.right).text.replace(/[.!?]+$/, '');
    const inIt = new RegExp(`(^|[^A-Za-z'])${esc(right)}([^A-Za-z']|$)`, 'i').test(lead[4]);
    if (lead[2]) { find++; assert.ok(inIt, `${def.id}: says the answer is in the text, but "${right}" is not: ${m.question}`); }
    else { plain++; assert.ok(!inIt, `${def.id}: ${m.question}`); }
  }
  assert.ok(find > 100 && plain > 100, `${find} find, ${plain} plain`);
  // the review's cases
  const q = (id) => draws(ENGLISH.find(d => d.id === id), 40).map(m => m.question);
  for (const id of ['english1.predict.text', 'english1.word-context.text']) assert.ok(q(id).every(t => !/find the answer/.test(t)), id);
});

// ---- 5. Find-the-mistake in the lower kits: a child's sentences, not steps; no cue in them; a topic that fits
import { drawFamily } from '../src/ai-tutor/content/families/core.js';
test('fix 5: a G1-3 find-the-mistake shows a child\'s sentences: labelled sentences, no bracket cue, no pronoun in the stem', () => {
  let n = 0;
  for (const def of [...ENGLISH, ...KISWAHILI].filter(d => d.kind === 'spot' || d.form === 'spot')) for (let i = 0; i < 40; i++) {
    const { p } = drawFamily(def); if (!p.shownSteps) continue; n++;
    const sw = def.subject === 'kiswahili';
    assert.ok(p.mc.every(l => l.startsWith(sw ? 'Sentensi ' : 'Sentence ')), `${def.id}: ${p.mc}`);
    const said = [p.instruction, ...p.misconceptions.map(m => m.feedback)].join(' ');
    assert.doesNotMatch(said, sw ? /hatua|mapema zaidi/i : /\bsteps?\b|earlier/i, def.id);
    for (const s of p.shownSteps) assert.doesNotMatch(s, /\([^()]*\)/, `${def.id}: a cue inside a child's sentence: ${s}`);
    if (!sw) assert.doesNotMatch(p.question, /\b(her|his)\b/, `${def.id}: ${p.question}`);
  }
  assert.ok(n > 1000, `${n} draws`);
  // the review's mismatched topics are gone
  const topics = ENGLISH.filter(d => d.kind === 'spot').flatMap(d => draws(d, 30).map(m => `${d.id} ${m.question}`)).join('\n');
  for (const t of ['about a festival', 'about sports day', 'about safety', 'about animals.', 'about an accident']) assert.ok(!topics.includes(t), t);
});

// ---- 6. Kiswahili: no picture and no ball that the item does not have
test('fix 6: Kiswahili G1-3 feedback speaks of the text and the item\'s own thing, not a picture or a ball', () => {
  let guess = 0;
  for (const def of KISWAHILI) for (const m of draws(def, 60)) {
    const item = [m.question, m.passage?.text, m.passage?.title, ...(m.options || []).map(o => o.text), ...(m.working || []).map(w => w.text)].join(' ').toLowerCase();
    const said = [...(m.options || []).map(o => o.why || ''), ...(m.wrong || []).map(w => w[1]), m.fix || ''].join(' ');
    if (!item.includes('picha')) assert.doesNotMatch(said, /dalili za picha|picha tena|Angalia picha/i, `${def.id}: ${said.slice(0, 120)}`);
    if (!item.includes('mpira')) assert.doesNotMatch(said, /mpira/, `${def.id}: ${said.slice(0, 120)}`);
    assert.doesNotMatch(said, /Safari Yangu ya Sokoni/.test(item) ? /^$/ : /Safari Yangu ya Sokoni/, def.id);
    if (def.id.endsWith('.tabiri') && /dalili za kifungu/.test(said)) guess++;
  }
  assert.ok(guess > 0);
  const mahali = KISWAHILI.find(d => d.id === 'kiswahili3.mahali.choose');
  for (const m of draws(mahali, 30)) for (const o of m.options.filter(o => !o.right)) {
    const thing = o.why.match(/^Angalia tena (\w+) \w+lipo\.$/);
    assert.ok(thing && m.question.toLowerCase().includes(thing[1].toLowerCase()), `${m.question} -> ${o.why}`);
  }
});

// ---- 7. The wrong keys the reviews found: exactly one option is right, or every right answer is accepted
test('fix 7: the items with a second right answer are reworded so one answer is right (English G1-3, Kiswahili G1)', () => {
  const seen = (pattern) => [...ENGLISH, ...KISWAHILI].flatMap(d => draws(d, 25).map(m => ({ id: d.id, m }))).filter(({ m }) => pattern.test(m.question));
  const all = [...ENGLISH, ...KISWAHILI].flatMap(d => draws(d, 25).map(m => `${m.question} ${(m.working || []).map(w => w.text).join(' ')}`)).join('\n');
  for (const old of ['my food with my sister."', 'my food with my sister. (', 'The ___ sells sugar and salt', 'sat next to the ___.', 'Is your bag red ___ blue?"', 'a mango ___ a banana?"',
    'Stand ___ the line', 'climbed ___ the tree', 'Lee met Neema', 'in the forest." Which word has the or sound', 'like forest?', 'written right in a sentence?', 'The sky is blue and dry'])
    assert.ok(!all.includes(old), old);
  for (const { id, m } of seen(/He ___ come tomorrow|they ___ watch the new TV/)) if (m.options) assert.ok(!m.options.some(o => o.text === 'shall'), id);
  for (const { id, m } of seen(/Which way is "bed" written right/)) assert.match(m.question, /middle of a sentence/, id);
  const jibu = KISWAHILI.find(d => d.id === 'kiswahili1.rafiki.jibu');
  for (const m of draws(jibu, 60).filter(m => /Akinyi hufanya nini/.test(m.question))) {
    for (const a of ['anamwinua', 'humwinua', 'ninamwinua', 'anamsaidia kusimama']) assert.ok(m.chk(a), a);
  }
});

// ---- 8. Whitestar audience rule: no child's home without soap, no tap that is usually dry
test('fix 8: the two items that broke the audience rule use the review\'s rewrites', () => {
  const all = [...ENGLISH, ...KISWAHILI].flatMap(d => draws(d, 40).map(m => `${m.question} ${(m.working || []).map(w => w.text).join(' ')}`)).join('\n');
  assert.doesNotMatch(all, /sina sabuni|tap has water/i);
  assert.match(all, /Mimi nimeshaoga, kwa hiyo/);
  assert.match(all, /The new swing is ready!/);
});
