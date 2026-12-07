// ============================================================================
// PRICES A CHILD WOULD BELIEVE (feedback F24)
//
// "A trader buys a mango for 522 shillings": the authored money builders drew
// a number and pasted a fixed thing round it. Every story that names a thing
// from the shared price table (content/prices.js) and what one costs must give
// a price that fits it. Selling prices, discounts and profits may stray a
// little, so the check allows half the lowest price up to one and a half times
// the highest. Draws every skill in the graph and every question family.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SKILLS } from '../src/ai-tutor/knowledgeGraph.js';
import { generateProblem } from '../src/ai-tutor/problemGenerators.js';
import { FAMILIES } from '../engine/scripts/family_checks.mjs';
import { setFamilyMode, drawFamily } from '../src/ai-tutor/content/families/core.js';
import { PRICES, plural, itemsAt, fitsPrice } from '../src/ai-tutor/content/prices.js';

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const ITEMS = Object.keys(PRICES).sort((a, b) => b.length - a.length);
const MONEY = String.raw`(?:(?:KSh|Ksh|Sh|sh)\.?\s?([\d,]+)|([\d,]+)\s?(?:shillings|\/-))`;
const ONE = new RegExp(String.raw`\b(?:a|an|one|each|One|A|An)\s+(${ITEMS.map(esc).join('|')})\s+(?:costs?|for|at|costing|is sold for|priced at)\s+${MONEY}`, 'g');
const MANY = new RegExp(String.raw`\b(\d+)\s+(${ITEMS.map(i => esc(plural(i))).join('|')})\s+(?:cost|costing)\s+${MONEY}(\s+each)?`, 'g');
const SINGULAR = Object.fromEntries(ITEMS.map(i => [plural(i), i]));
const num = (m) => +(m || '').replace(/,/g, '');
const believable = (item, n) => n >= PRICES[item][0] * 0.5 && n <= PRICES[item][1] * 1.5;

export function priceFaults(text) {
  const out = [];
  for (const m of String(text).matchAll(ONE)) { const n = num(m[2] || m[3]); if (!believable(m[1], n)) out.push(`${m[1]} at ${n}`); }
  for (const m of String(text).matchAll(MANY)) {
    const item = SINGULAR[m[2]], total = num(m[3] || m[4]), n = m[5] ? total : total / +m[1];
    if (!believable(item, n)) out.push(`${item} at ${n} each`);
  }
  return out;
}

const texts = (p) => [p?.question, p?.prompt, p?.workedExample?.problem].filter(Boolean);

test('the check itself catches the faults it was written for', () => {
  assert.deepEqual(priceFaults('A trader buys a mango for 522 shillings and sells it for 549 shillings.'), ['mango at 522']);
  assert.deepEqual(priceFaults('A school buys 19 desks costing Ksh 131 each.'), ['desk at 131 each']);
  assert.deepEqual(priceFaults('5 mandazi cost 250 shillings.'), ['mandazi at 50 each']);
  assert.deepEqual(priceFaults('A trader buys a mango for 40 shillings.'), []);
  assert.deepEqual(priceFaults('Halima buys a school bag for sh 2,100.'), []);
});

test('no skill names a thing at a price nobody would believe', () => {
  const found = new Set();
  for (const id of Object.keys(SKILLS)) {
    for (let i = 0; i < 40; i++) {
      let p; try { p = generateProblem(id); } catch { continue; }
      for (const t of texts(p)) for (const f of priceFaults(t)) found.add(`${id}: ${f}`);
    }
  }
  assert.deepEqual([...found], []);
});

test('no question family names a thing at a price nobody would believe', () => {
  setFamilyMode('all');
  const found = new Set();
  try {
    for (const f of FAMILIES) {
      for (let i = 0; i < 30; i++) {
        let r; try { r = drawFamily(f); } catch { continue; }
        for (const t of texts(r?.p)) for (const x of priceFaults(t)) found.add(`${f.id}: ${x}`);
      }
    }
  } finally { setFamilyMode('reviewed'); }
  assert.deepEqual([...found], []);
});

test('every table price picks at least one thing in the money builders\' ranges', () => {
  for (let n = 10; n <= 90; n++) assert.ok(itemsAt(n, ['pencil', 'rubber', 'pen', 'ruler', 'exercise book', 'mandazi', 'chapati', 'mango', 'loaf of bread', 'bottle of soda']).length, `nothing costs ${n}`);
  for (const cp of [200, 400, 500, 800, 1000, 1200, 2000]) assert.ok(itemsAt(cp, ['radio', 'school bag', 'T-shirt', 'pair of sandals', 'pair of shoes', 'hen', 'geometry set', 'story book']).length, `nothing costs ${cp}`);
  for (const u of [15, 20, 25, 30, 40, 50]) assert.ok(itemsAt(u, ['exercise book', 'pen', 'mandazi', 'orange', 'chapati', 'mango', 'egg', 'banana', 'pencil', 'ruler']).length, `nothing costs ${u}`);
  assert.ok(fitsPrice('mango', 40) && !fitsPrice('mango', 522));
});
