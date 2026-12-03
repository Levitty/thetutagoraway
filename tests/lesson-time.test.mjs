// Lesson times are Kenya time (src/booking/lessonTime.js).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  toMinutes, fmtTime, lessonStartMs, lessonEndMs, kenyaNow, kenyaDays, isoDay, bookableStarts,
  isUpcoming, isPastLesson, pendingIsFresh, lessonEarning, nextClassDate, dayWord,
} from '../src/booking/lessonTime.js';

// 3 Dec 2026 (a Thursday) 10:15 in Nairobi = 07:15 UTC.
const NOW = new Date('2026-12-03T07:15:00Z');

test('now and today are read in Nairobi, whatever the device zone', () => {
  assert.deepEqual(kenyaNow(NOW), { date: '2026-12-03', minutes: 615 });
  // 22:30 UTC on the 3rd is already the 4th in Kenya.
  assert.equal(kenyaNow(new Date('2026-12-03T22:30:00Z')).date, '2026-12-04');
  const days = kenyaDays(3, new Date('2026-12-03T22:30:00Z'));
  assert.deepEqual(days.map(isoDay), ['2026-12-04', '2026-12-05', '2026-12-06']);
  assert.equal(days[0].getDay(), 5, 'the 4th is a Friday');
  assert.equal(dayWord('2026-12-04', NOW), 'Tomorrow');
});

test('lesson start and end carry +03:00', () => {
  const b = { lesson_date: '2026-12-03', start_time: '14:00:00', duration_minutes: 30 };
  assert.equal(new Date(lessonStartMs(b)).toISOString(), '2026-12-03T11:00:00.000Z');
  assert.equal(new Date(lessonEndMs(b)).toISOString(), '2026-12-03T11:30:00.000Z');
  assert.equal(lessonEndMs({ lesson_date: null }), Infinity);
  assert.equal(toMinutes('9:30'), 570);
  assert.equal(fmtTime('09:30'), '9:30 am');
  assert.equal(fmtTime('14:00'), '2:00 pm');
});

const avail = [{ day_of_week: 4, start_time: '09:30', end_time: '13:30' }];
const thu = new Date(2026, 11, 3);

test('half-hour hours offer 09:30, never 09:00; started times are not offered', () => {
  const later = new Date('2026-12-03T05:00:00Z'); // 08:00 in Kenya
  assert.deepEqual(bookableStarts({ availability: avail, day: thu, now: later }), ['09:30', '10:30', '11:30', '12:30']);
  // 10:15 in Kenya: 09:30 has begun.
  assert.deepEqual(bookableStarts({ availability: avail, day: thu, now: NOW }), ['10:30', '11:30', '12:30']);
  assert.deepEqual(bookableStarts({ availability: avail, day: thu, minutes: 30, now: NOW }),
    ['10:30', '11:00', '11:30', '12:00', '12:30', '13:00']);
  assert.deepEqual(bookableStarts({ availability: avail, day: new Date(2026, 11, 2), now: NOW }), [], 'yesterday');
});

test('a taken lesson hides every start that would overlap it', () => {
  const taken = [{ lesson_date: '2026-12-03', start_time: '11:00:00', duration_minutes: 30 }];
  const early = new Date('2026-12-03T05:00:00Z');
  assert.deepEqual(bookableStarts({ availability: avail, day: thu, taken, now: early }), ['09:30', '11:30', '12:30']);
  assert.deepEqual(bookableStarts({ availability: avail, day: thu, minutes: 30, taken, now: early }),
    ['09:30', '10:00', '10:30', '11:30', '12:00', '12:30', '13:00']);
});

test('upcoming ends at the lesson end; a pending checkout is fresh for 20 minutes', () => {
  const b = { lesson_date: '2026-12-03', start_time: '09:30', duration_minutes: 60 };
  assert.equal(isUpcoming(b, NOW.getTime()), true, 'still running');
  assert.equal(isUpcoming({ ...b, start_time: '09:00' }, NOW.getTime()), false);
  assert.equal(pendingIsFresh({ created_at: '2026-12-03T07:00:00Z' }, NOW.getTime()), true);
  assert.equal(pendingIsFresh({ created_at: '2026-12-03T06:50:00Z' }, NOW.getTime()), false);
});

test('earnings use the price paid, not the rate today', () => {
  assert.equal(lessonEarning({ price: 750, payments: [{ amount: 800 }] }), 800);
  assert.equal(lessonEarning({ price: 750 }), 750);
  assert.equal(lessonEarning({}), 0);
});

test('a weekly club stays listed with its next meeting; a past one-off does not', () => {
  const club = { lesson_date: '2026-11-05', start_time: '16:00', duration_minutes: 60, recurring: true };
  assert.equal(nextClassDate(club, NOW), '2026-12-03', 'Thursdays, and today at 4pm is still ahead');
  assert.equal(nextClassDate(club, new Date('2026-12-03T14:00:00Z')), '2026-12-10', 'after today\'s meeting');
  assert.equal(nextClassDate({ ...club, recurring: false }, NOW), null);
  assert.equal(nextClassDate({ ...club, lesson_date: '2026-12-20', recurring: false }, NOW), '2026-12-20');
});

test('a past lesson is completed, or paid for and ended; unpaid and cancelled never count', () => {
  const at = (status, start_time) => ({ status, lesson_date: '2026-12-03', start_time, duration_minutes: 60 });
  assert.equal(isPastLesson(at('confirmed', '08:00'), NOW.getTime()), true, 'paid and ended at 09:00');
  assert.equal(isPastLesson(at('confirmed', '09:30'), NOW.getTime()), false, 'still running at 10:15');
  assert.equal(isPastLesson(at('completed', '11:00'), NOW.getTime()), true);
  assert.equal(isPastLesson(at('pending', '08:00'), NOW.getTime()), false);
  assert.equal(isPastLesson(at('cancelled', '08:00'), NOW.getTime()), false);
});
