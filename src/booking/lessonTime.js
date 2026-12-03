// ============================================================================
// LESSON TIMES ARE KENYA TIME (3 Dec 2026)
//
// Every lesson date and start time in the database is East Africa Time. A phone
// or laptop set to another zone (a parent abroad, a tester's laptop) must still
// see the same open times, the same "today" and the same "upcoming". One place
// for that, used by the website's booking page, the app's booking screen and
// the dashboards, and tested in node (tests/lesson-time.test.mjs).
//
// Plain JavaScript, no imports.
// ============================================================================

export const KENYA_TZ = 'Africa/Nairobi';
export const KENYA_LABEL = 'Kenya time (EAT)';

const pad = (n) => String(n).padStart(2, '0');

/** "09:30", "9:30:00" -> 570. Not a time -> NaN. */
export const toMinutes = (t) => {
  const m = /^(\d{1,2}):(\d{2})/.exec(String(t ?? ''));
  return m ? Number(m[1]) * 60 + Number(m[2]) : NaN;
};
export const fromMinutes = (n) => `${pad(Math.floor(n / 60))}:${pad(n % 60)}`;

/** 9:30 am, 2:00 pm. */
export const fmtTime = (hhmm) => {
  const n = toMinutes(hhmm);
  if (Number.isNaN(n)) return String(hhmm ?? '');
  const h = Math.floor(n / 60);
  return `${((h + 11) % 12) + 1}:${pad(n % 60)} ${h >= 12 ? 'pm' : 'am'}`;
};

/** A lesson's start as a moment in time (ms), read as Kenya time. NaN when it has no usable date or time. */
export const lessonStartMs = (b) => {
  const t = toMinutes(b?.start_time);
  if (!b?.lesson_date || Number.isNaN(t)) return NaN;
  return Date.parse(`${String(b.lesson_date).slice(0, 10)}T${fromMinutes(t)}:00+03:00`);
};
export const lessonMinutes = (b) => Number(b?.duration_minutes) || 60;
/** A lesson's end (ms). A lesson with no usable time never ends (stays listed rather than vanishing). */
export const lessonEndMs = (b) => {
  const s = lessonStartMs(b);
  return Number.isNaN(s) ? Infinity : s + lessonMinutes(b) * 60000;
};

/** Today's date (YYYY-MM-DD) and minutes past midnight in Kenya, wherever the device is. */
export const kenyaNow = (now = new Date()) => {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: KENYA_TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(now).map((p) => [p.type, p.value]));
  return { date: `${parts.year}-${parts.month}-${parts.day}`, minutes: (Number(parts.hour) % 24) * 60 + Number(parts.minute) };
};

/** A calendar day (a local Date at midnight) as YYYY-MM-DD, without passing through UTC. */
export const isoDay = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** The next `count` Kenyan calendar days, from today, as local midnight Dates (so getDay() is the Kenyan weekday). */
export const kenyaDays = (count, now = new Date()) => {
  const [y, m, d] = kenyaNow(now).date.split('-').map(Number);
  return Array.from({ length: count }, (_, i) => new Date(y, m - 1, d + i));
};

/** "Today", "Tomorrow" or "Mon 7 Dec" for a YYYY-MM-DD lesson date, counted in Kenya. */
export const dayWord = (iso, now = new Date()) => {
  if (!iso) return '';
  const [y, m, d] = String(iso).slice(0, 10).split('-').map(Number);
  const [ty, tm, td] = kenyaNow(now).date.split('-').map(Number);
  const diff = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(ty, tm - 1, td)) / 86400000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  if (diff === -1) return 'Yesterday';
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
};

/**
 * The start times a family can book on one day.
 *   availability  the tutor's weekly hours: [{ day_of_week, start_time, end_time }]
 *   day           a local midnight Date from kenyaDays()
 *   minutes       the lesson length (30 or 60)
 *   taken         lessons already holding the tutor: [{ lesson_date, start_time, duration_minutes }]
 * A start is offered when the whole lesson fits inside the hours, it has not
 * begun yet (Kenya time) and it overlaps no taken lesson. Starts follow the
 * hours as written: hours from 09:30 offer 09:30, 10:30, ..., never 09:00.
 */
export const bookableStarts = ({ availability, day, minutes = 60, taken = [], now = new Date() }) => {
  if (!day || !Array.isArray(availability)) return [];
  const iso = isoDay(day);
  const k = kenyaNow(now);
  if (iso < k.date) return [];
  const len = Number(minutes) === 30 ? 30 : 60;
  const step = len;
  const busy = taken
    .filter((r) => String(r.lesson_date).slice(0, 10) === iso)
    .map((r) => { const s = toMinutes(r.start_time); return [s, s + (Number(r.duration_minutes) || 60)]; })
    .filter(([s]) => !Number.isNaN(s));
  const out = new Set();
  for (const a of availability) {
    if (Number(a.day_of_week) !== day.getDay()) continue;
    const from = toMinutes(a.start_time);
    const to = toMinutes(a.end_time);
    if (Number.isNaN(from) || Number.isNaN(to)) continue;
    for (let t = from; t + len <= to; t += step) {
      if (iso === k.date && t <= k.minutes) continue;
      if (busy.some(([s, e]) => t < e && s < t + len)) continue;
      out.add(fromMinutes(t));
    }
  }
  return [...out].sort();
};

/** Upcoming means it has not ended yet. */
export const isUpcoming = (b, nowMs = Date.now()) => lessonEndMs(b) > nowMs;

/**
 * Past means taught: marked completed, or paid for and ended. A lesson is often never marked completed (nobody pressed
 * the button in the room), so a confirmed lesson that has ended counts too. Unpaid and cancelled ones never do.
 */
export const isPastLesson = (b, nowMs = Date.now()) =>
  b?.status === 'completed' || (b?.status === 'confirmed' && !isUpcoming(b, nowMs));

// A pending booking is a checkout in progress. After this long it is an abandoned one: it no longer holds the time
// (the database rule uses the same 20 minutes) and a tutor is not shown it.
export const PENDING_HOLD_MIN = 20;
export const pendingIsFresh = (b, nowMs = Date.now()) => {
  const made = Date.parse(b?.created_at || '');
  return Number.isNaN(made) ? false : nowMs - made < PENDING_HOLD_MIN * 60000;
};

/** What a tutor earned for a lesson: the price paid, else the price it was booked at, never today's rate. */
export const lessonEarning = (b) => {
  const paid = Number(b?.payments?.[0]?.amount ?? b?.paid_amount);
  if (paid > 0) return paid;
  return Number(b?.price) || 0;
};

/**
 * The next date a group class meets. A weekly club meets on the first date's weekday, every week from that date;
 * a one-off class only on its date. Returns YYYY-MM-DD, or null when a one-off class has passed.
 */
export const nextClassDate = (gc, now = new Date()) => {
  const first = String(gc?.lesson_date || '').slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(first)) return null;
  const k = kenyaNow(now);
  const started = (iso) => {
    if (iso > k.date) return false;
    if (iso < k.date) return true;
    const s = toMinutes(gc.start_time);
    return !Number.isNaN(s) && s + (Number(gc.duration_minutes) || 60) <= k.minutes;
  };
  if (!gc.recurring) return started(first) ? null : first;
  if (!started(first)) return first;
  const [y, m, d] = first.split('-').map(Number);
  const [ty, tm, td] = k.date.split('-').map(Number);
  const firstUtc = Date.UTC(y, m - 1, d);
  const todayUtc = Date.UTC(ty, tm - 1, td);
  const weeks = Math.ceil((todayUtc - firstUtc) / (7 * 86400000));
  let next = new Date(firstUtc + weeks * 7 * 86400000).toISOString().slice(0, 10);
  if (started(next)) next = new Date(firstUtc + (weeks + 1) * 7 * 86400000).toISOString().slice(0, 10);
  return next;
};
