// Contact details stay inside Tutagora (src/contactFilter.js). The database's mask_contact_info() (20261203v) is
// checked on the same list, tests/contact-filter-cases.json.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { filterContactInfo, CONTACT_REMOVED as X } from '../src/contactFilter.js';

const cases = JSON.parse(readFileSync(new URL('./contact-filter-cases.json', import.meta.url), 'utf8'));

test('Kenyan phone numbers are masked, in every common form', () => {
  for (const n of cases.phones) assert.equal(filterContactInfo(`ring ${n} please`), `ring ${X} please`, n);
});

test('emails, handle-shaped @names, chat links and "call me on" are masked', () => {
  for (const [s, want] of cases.masked) assert.equal(filterContactInfo(s), want.replace('X', X), s);
});

test('ordinary lesson talk is left alone: dates, times, sums, decimals, prices, plain @words', () => {
  for (const s of cases.left_alone) assert.equal(filterContactInfo(s), s, s);
});
