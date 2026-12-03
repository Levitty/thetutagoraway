// ============================================================================
// Contact details stay inside Tutagora (3 Dec 2026, a read of the tutor side).
//
// The same rules run in the database on every message and lesson chat line (mask_contact_info() in
// supabase/migrations/20261203v_tutor_trust.sql), so a message sent past the app is masked too. Keep the two in
// step: change a pattern here, change it there.
//   1. links to chat and social apps (wa.me, WhatsApp, Telegram, Instagram, Facebook, TikTok, X, Snapchat, LinkedIn)
//   2. email addresses
//   3. @handles that look like handles: a letter first, then a digit, an underscore or a dot inside (@jo_teacher,
//      @mwalimu254), or any @name a few words after a platform word ("my insta is @jok"). Plain words (@home, @4pm)
//      are left alone.
//   4. Kenyan phone numbers: 07.. / 01.. with ten digits, or the same with +254 / 254 or without the 0, with or
//      without spaces, dots or dashes between digits (0712 345 678, +254 712 345 678, 712345678). A number touching
//      another digit, a dot or a colon is not a phone (dates, times, decimals, prices).
//   5. "call / text / WhatsApp / SMS / Telegram me (on)" followed by digits, as whole words.
// Plain JavaScript, no imports.
// ============================================================================

export const CONTACT_REMOVED = '[Contact info removed — please use Tutagora to communicate]';

const APPS = 'wa\\.me|api\\.whatsapp\\.com|chat\\.whatsapp\\.com|whatsapp\\.com|t\\.me|telegram\\.me|telegram\\.org|instagram\\.com|instagr\\.am|facebook\\.com|fb\\.com|fb\\.me|m\\.me|tiktok\\.com|twitter\\.com|x\\.com|snapchat\\.com|linkedin\\.com';
const LINK = new RegExp(`(^|[^a-z0-9.@])(https?://)?(www\\.)?(${APPS})(/[^\\s]*)?`, 'gi');
const EMAIL = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi;
const HANDLE = /(^|[^a-z0-9._])@(?=[a-z0-9_.]*(?:[_\d]|\.[a-z0-9]))[a-z][a-z0-9_.]{2,29}/gi;
const PLATFORM_HANDLE = /(\b(?:insta(?:gram)?|ig|tiktok|snap(?:chat)?|telegram|twitter|facebook|fb)\b[^@\n]{0,20})@[a-z][a-z0-9_.]{2,29}/gi;
const PHONE = /(?<![\d.:])(?:(?:\+?254|0)[\s-]?)?(?:7\d|1[01])\d(?:[\s.-]?\d){6}(?![\d:])/g;
const CALL_ME = /\b(?:call|text|whatsapp|telegram|sms)\s+me\b\s*(?:on|at|@)?\s*[\d+(][\d\s()-]{6,}/gi;

export const filterContactInfo = (text) => String(text ?? '')
  .replace(LINK, `$1${CONTACT_REMOVED}`)
  .replace(EMAIL, CONTACT_REMOVED)
  .replace(HANDLE, `$1${CONTACT_REMOVED}`)
  .replace(PLATFORM_HANDLE, `$1${CONTACT_REMOVED}`)
  .replace(PHONE, CONTACT_REMOVED)
  .replace(CALL_ME, CONTACT_REMOVED);
