// ============================================================================
// Signing out clears the family's keys, but keeps a pass that is still settling (3 Dec 2026).
// tg_pending_pass_<uid> holds only the M-Pesa payment reference verify-subscription needs to grant the pass;
// clearing it on sign-out meant a family could pay and never get what they paid for.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';

const mkStore = () => {
  const m = new Map();
  return {
    m,
    get length() { return m.size; },
    key: (i) => [...m.keys()][i] ?? null,
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => m.set(k, String(v)),
    removeItem: (k) => m.delete(k),
  };
};
globalThis.localStorage = mkStore();
globalThis.sessionStorage = mkStore();

const { clearDeviceData } = await import('../src/deviceData.js');

test('sign-out keeps the pending pass, the consent, the voice and the PIN tries, and nothing else of ours', () => {
  const s = globalThis.localStorage;
  for (const k of ['tg_pending_pass_abc', 'tutagora_privacy_accepted', 'horeb-tutor-voice', 'tg_pin_tries',
    'tg_profile_abc', 'tutagora_pending_avatar', 'horeb-progress', 'sb-xyz-auth-token']) s.setItem(k, '1');
  clearDeviceData();
  assert.deepEqual([...s.m.keys()].sort(),
    ['horeb-tutor-voice', 'sb-xyz-auth-token', 'tg_pending_pass_abc', 'tg_pin_tries', 'tutagora_privacy_accepted']);
});
