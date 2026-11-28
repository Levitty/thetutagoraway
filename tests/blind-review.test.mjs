// ============================================================================
// THE BLIND REVIEW VERDICTS (docs/qa/blind-review/*.json, scripts/build-blind-review.mjs) stay honest: every id is a real
// family of that subject-grade, every verdict is keep, fix or drop, every fix and drop says why, every fix gives the
// corrected text, and no family is listed twice. A blind verdict never signs anything off, so nothing here reads `reviewed`.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { FAMILIES } from '../src/ai-tutor/content/families/index.js';
import { entryFor } from '../src/ai-tutor/content/subjects/registry.js';

const DIR = new URL('../docs/qa/blind-review/', import.meta.url);
const files = readdirSync(DIR).filter(f => f.endsWith('.json'));
const MATHS = new Set(FAMILIES.filter(f => !f.subject || f.subject === 'math').map(f => f.id));

test('every blind verdict names a real family, once, with a reason and a fix where needed', () => {
  const bad = [];
  for (const file of files) {
    const d = JSON.parse(readFileSync(new URL(file, DIR), 'utf8'));
    const ids = d.subject === 'maths' ? MATHS : new Set((entryFor(d.subject, d.grade)?.families || []).map(f => f.id));
    if (!ids.size) bad.push(`${file}: no families for ${d.subject} ${d.grade}`);
    const seen = new Set();
    for (const v of d.families) {
      if (!ids.has(v.id)) bad.push(`${file}: ${v.id} is not a family of ${d.subject} ${d.grade}`);
      if (seen.has(v.id)) bad.push(`${file}: ${v.id} listed twice`);
      seen.add(v.id);
      if (!['keep', 'fix', 'drop'].includes(v.verdict)) bad.push(`${file}: ${v.id} verdict ${v.verdict}`);
      if (v.verdict !== 'keep' && !String(v.reason || '').trim()) bad.push(`${file}: ${v.id} ${v.verdict} without a reason`);
      if (v.verdict === 'fix' && !String(v.fix || '').trim()) bad.push(`${file}: ${v.id} fix without the corrected text`);
      if (v.key === 'wrong' && v.verdict === 'keep') bad.push(`${file}: ${v.id} has a wrong key but is kept`);
    }
  }
  assert.deepEqual(bad, [], `\n${bad.slice(0, 40).join('\n')}\n`);
});
