// ============================================================================
// What a sign-out leaves on the device (3 Dec 2026, a read of what HOREB keeps on a phone).
//
// Every tg_/tutagora_/horeb- key goes, except:
//   * the privacy consent, the voice choice and the PIN try counter (so signing out cannot reset a PIN lock-out);
//   * tg_pending_pass_<uid>: only the payment reference of an M-Pesa pass still settling. verify-subscription needs
//     it to grant the pass once the payment lands; without it a family pays and gets nothing.
// leaveDevice() runs while the session is still there: queued answers are sent, the push subscription removed,
// then the keys go. Call it before supabase.auth.signOut() wherever a person really signs out.
// ============================================================================
import { clearPush } from './push.js';
import { flushAndForget } from './ai-tutor/telemetry.js';

const DEVICE_KEEP = new Set(['tutagora_privacy_accepted', 'horeb-tutor-voice', 'tg_pin_tries']);
const DEVICE_KEEP_PATTERN = /^tg_pending_pass_/;

export function clearDeviceData() {
  for (const store of [globalThis.localStorage, globalThis.sessionStorage]) {
    try {
      const keys = [];
      for (let i = 0; i < store.length; i++) keys.push(store.key(i));
      for (const k of keys) {
        if (k && /^(tg[_-]|tutagora[_-]|horeb-)/.test(k) && !DEVICE_KEEP.has(k) && !DEVICE_KEEP_PATTERN.test(k)) store.removeItem(k);
      }
    } catch { /* storage off */ }
  }
}

export async function leaveDevice(userId) {
  try { await flushAndForget(); } catch { /* offline */ }
  try { if (userId) await clearPush(userId); } catch { /* ignore */ }
  clearDeviceData();
}

// A child removed from the family: their saved progress on this device (every subject's
// tutagora_ai_v2_<parent>_c<child>... key), their chosen look, and student mode when this device was handed to them.
export function forgetChildOnDevice(parentId, childId) {
  if (!parentId || !childId) return;
  const prefix = `tutagora_ai_v2_${parentId}_c${childId}`;
  for (const store of [globalThis.localStorage, globalThis.sessionStorage]) {
    try {
      const keys = [];
      for (let i = 0; i < store.length; i++) keys.push(store.key(i));
      for (const k of keys) {
        if (!k) continue;
        if (k === prefix || k.startsWith(`${prefix}_`) || k === `tg_student_look_${childId}`) store.removeItem(k);
      }
      const mode = JSON.parse(store.getItem('tg_student_mode') || 'null');
      if (mode && mode.learnerId === childId) store.removeItem('tg_student_mode');
    } catch { /* storage off */ }
  }
}
