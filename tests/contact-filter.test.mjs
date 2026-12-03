// Contact details stay inside Tutagora (src/contactFilter.js; the database runs the same rules, 20261203v).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filterContactInfo, CONTACT_REMOVED as X } from '../src/contactFilter.js';

test('Kenyan and other phone numbers are masked, in every common form', () => {
  for (const n of ['0712345678', '0712 345 678', '0712-345-678', '+254712345678', '+254 712 345 678', '254712345678',
    '0112345678', '01 1234 5678', '712 345 678', '(0712) 345678', '0 7 1 2 3 4 5 6 7 8']) {
    assert.equal(filterContactInfo(`ring ${n} please`), `ring ${X} please`, n);
  }
});

test('emails, handles and chat links are masked', () => {
  assert.equal(filterContactInfo('mail jo.k@example.co.ke'), `mail ${X}`);
  assert.equal(filterContactInfo('find me @jo_teacher'), `find me ${X}`);
  assert.equal(filterContactInfo('https://wa.me/254700000000'), X);
  assert.equal(filterContactInfo('see instagram.com/jo.k now'), `see ${X} now`);
  assert.equal(filterContactInfo('t.me/jok'), X);
  assert.equal(filterContactInfo('www.facebook.com/jo'), X);
  assert.equal(filterContactInfo('call me on 765 4321'), X);
});

test('ordinary lesson talk is left alone', () => {
  for (const s of ['See you on 2026-12-03 at 10:00.', 'The answer is 1500 shillings.', 'Page 12, questions 3 to 9.',
    'Open box.com later', 'Fractions: 3/4 + 1/8', 'KSh 1,500 for the hour', 'Grade 5 maths at 4:30 pm']) {
    assert.equal(filterContactInfo(s), s, s);
  }
});
