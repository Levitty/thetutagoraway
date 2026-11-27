// Every family of every subject (the Maths bank and the subject registry), drawn a few times each, for the checks in
// tests/builder-invariants.test.mjs that must hold across ALL families, not one grade's.
import { FAMILIES } from '../../src/ai-tutor/content/families/index.js';
import { allFamilies } from '../../src/ai-tutor/content/subjects/registry.js';
import { drawFamily } from '../../src/ai-tutor/content/families/core.js';

export const ALL_FAMILIES = [...new Map([...FAMILIES, ...allFamilies()].map(f => [f.id, f])).values()];

let cache = null;
/** [{ f, d, p }] for every family, `n` draws each. A family that cannot draw is skipped here (its own tests catch it). */
export function allDraws(n = 12) {
  if (cache && cache.n >= n) return cache.rows;
  const rows = [];
  for (const f of ALL_FAMILIES) for (let i = 0; i < n; i++) {
    let r; try { r = drawFamily(f, 200); } catch { break; }
    rows.push({ f, d: r.d, p: r.p });
  }
  cache = { n, rows };
  return rows;
}
const isTap = (p) => !!(p.choices || p.mc || p.parts || p.shownSteps);
export const isTyped = (p) => !isTap(p);
/** Every string a child reads in one problem. */
export const childText = (p) => [p.question, p.instruction, ...(p.hints || []), ...(p.solutionSteps || []), p.explain, ...(p.choices || []), ...(p.shownSteps || []),
  ...(p.misconceptions || []).map(m => m.feedback), p.passage?.text, ...(p.parts || []).flatMap(q => [q.question, q.hint, ...(q.choices || [])])].filter(x => typeof x === 'string');
