// ============================================================================
// Contact details stay inside Tutagora (3 Dec 2026, a read of the tutor side).
//
// The same rules run in the database on every message and lesson chat line (mask_contact_info() in
// supabase/migrations/20261203v_tutor_trust.sql), so a message sent past the app is masked too. Keep the two in
// step: change a pattern here, change it there.
//   1. links to chat and social apps (wa.me, WhatsApp, Telegram, Instagram, Facebook, TikTok, X, Snapchat, LinkedIn)
//   2. email addresses
//   3. @handles
//   4. phone numbers: nine or more digits, with or without spaces, dots, dashes or brackets between them
//      (0712 345 678, 01..., +254 7..., 2547..., 712-345-678)
//   5. "call / text / WhatsApp me on" followed by digits
// Plain JavaScript, no imports.
// ============================================================================

export const CONTACT_REMOVED = '[Contact info removed — please use Tutagora to communicate]';

const APPS = 'wa\\.me|api\\.whatsapp\\.com|chat\\.whatsapp\\.com|whatsapp\\.com|t\\.me|telegram\\.me|telegram\\.org|instagram\\.com|instagr\\.am|facebook\\.com|fb\\.com|fb\\.me|m\\.me|tiktok\\.com|twitter\\.com|x\\.com|snapchat\\.com|linkedin\\.com';
const LINK = new RegExp(`(^|[^a-z0-9.@])(https?://)?(www\\.)?(${APPS})(/[^\\s]*)?`, 'gi');
const EMAIL = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi;
const HANDLE = /(^|[^a-z0-9._])@[a-z0-9_][a-z0-9_.]{2,29}/gi;
const PHONE = /[+(]{0,2}\d(?:[\s.()-]{0,2}\d){8,}/g;
const CALL_ME = /(?:call|text|whatsapp|telegram|sms)\s*(?:me\s*)?(?:on|at|@)?\s*[\d+(][\d\s()-]{6,}/gi;

export const filterContactInfo = (text) => String(text ?? '')
  .replace(LINK, `$1${CONTACT_REMOVED}`)
  .replace(EMAIL, CONTACT_REMOVED)
  .replace(HANDLE, `$1${CONTACT_REMOVED}`)
  .replace(PHONE, CONTACT_REMOVED)
  .replace(CALL_ME, CONTACT_REMOVED);
