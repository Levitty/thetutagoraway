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
//   4. Kenyan phone numbers (07.., 010.., 011..). After a 0, 254 or +254 prefix the digits may be spread out
//      with spaces, dots, dashes (spaces around a dash too), underscores or slashes, and the first group may be in
//      brackets: 0712 345 678, 07 12 34 56 78, 0712 - 345 - 678, (0712) 345678, +254.712.345.678. Without a prefix
//      only nine digits written together count (712345678), so lists like "Rooms 101 102 103" stay. A number
//      touching another digit, a dot or a colon is not a phone (dates, times, decimals, prices); a 0 followed by a
//      dot is a decimal, not a prefix.
//   5. "call / text / WhatsApp / SMS / Telegram me (on)" followed by digits, as whole words.
// Non-breaking and other Unicode spaces (U+00A0, U+2000-U+200B, U+202F) become a normal space first, in both.
// Plain JavaScript, no imports.
// ============================================================================

export const CONTACT_REMOVED = '[Contact info removed — please use Tutagora to communicate]';

const APPS = 'wa\\.me|api\\.whatsapp\\.com|chat\\.whatsapp\\.com|whatsapp\\.com|t\\.me|telegram\\.me|telegram\\.org|instagram\\.com|instagr\\.am|facebook\\.com|fb\\.com|fb\\.me|m\\.me|tiktok\\.com|twitter\\.com|x\\.com|snapchat\\.com|linkedin\\.com';
const LINK = new RegExp(`(^|[^a-z0-9.@])(https?://)?(www\\.)?(${APPS})(/[^\\s]*)?`, 'gi');
const EMAIL = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi;
const HANDLE = /(^|[^a-z0-9._])@(?=[a-z0-9_.]*(?:[_\d]|\.[a-z0-9]))[a-z][a-z0-9_.]{2,29}/gi;
const PLATFORM_HANDLE = /(\b(?:insta(?:gram)?|ig|tiktok|snapchat|telegram|twitter|facebook)\b[^@\n]{0,20})@[a-z][a-z0-9_.]{2,29}/gi;
// SEP: one gap between digits. PREFIX: +254 / 254 (then a space, dot or dash) or 0 (then a space or dash).
const SEP = '(?:\\s?[.-]\\s?|[\\s_/])?';
const PREFIX = '(?:\\+?254[\\s.-]?|0[\\s-]?)';
const PHONE = new RegExp(
  `(?<![\\d.:])(?:${PREFIX}(?:7${SEP}\\d|1${SEP}[01])(?:${SEP}\\d){7}` +
  `|\\((?:\\+?254[\\s.-]?|0)(?:7\\d|1[01])\\d\\)${SEP}\\d(?:${SEP}\\d){5}` +
  `|(?:7\\d|1[01])\\d{7})(?![\\d:])`, 'g');
const SPACES = /[  -​ ]/g;
const CALL_ME = /\b(?:call|text|whatsapp|telegram|sms)\s+me\b\s*(?:on|at|@)?\s*[\d+(][\d\s()-]{6,}/gi;

export const filterContactInfo = (text) => String(text ?? '')
  .replace(SPACES, ' ')
  .replace(LINK, `$1${CONTACT_REMOVED}`)
  .replace(EMAIL, CONTACT_REMOVED)
  .replace(HANDLE, `$1${CONTACT_REMOVED}`)
  .replace(PLATFORM_HANDLE, `$1${CONTACT_REMOVED}`)
  .replace(PHONE, CONTACT_REMOVED)
  .replace(CALL_ME, CONTACT_REMOVED);
