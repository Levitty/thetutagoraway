// ============================================================================
// WHAT A PAYSTACK PAYMENT BUYS (src/payments/paystackGrant.js)
//
// verify-payment, verify-subscription and paystack-webhook are all built from
// this one module, so these are the real rules, run against a pretend database
// that keeps the same unique indexes as the real one.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHmac } from 'node:crypto';
import {
  grantPass, grantBooking, grantGroupClass, grantCharge, planFor, paystackSignatureOk, readMeta,
} from '../src/payments/paystackGrant.js';
import { buildPaystackFn, PAYSTACK_FNS } from '../scripts/build-paystack-fns.mjs';

const U1 = '11111111-1111-4111-8111-111111111111';
const U2 = '22222222-2222-4222-8222-222222222222';
const B1 = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
const G1 = 'cccccccc-cccc-4ccc-8ccc-cccccccccccc';

// A tiny in-memory stand-in for supabase-js, with the unique keys that matter.
const fakeDb = (seed = {}) => {
  const t = { subscription_payments: [], subscriptions: [], payments: [], group_class_enrollments: [], group_classes: [], bookings: [], unapplied_payments: [], ...structuredClone(seed) };
  const unique = {
    subscription_payments: [r => r.reference],
    payments: [r => r.mpesa_reference, r => (r.status === 'completed' ? `b:${r.booking_id}` : null)],
    group_class_enrollments: [r => (Number(r.amount_paid) > 0 ? r.payment_reference : null), r => `${r.group_class_id}:${r.student_id}`],
    unapplied_payments: [r => r.reference],
  };
  const clash = (name, row) => (unique[name] || []).some(k => k(row) != null && t[name].some(o => k(o) === k(row)));
  const from = (name) => {
    const f = [];
    let op = 'select', patch = null, head = false;
    const rows = () => t[name].filter(r => f.every(fn => fn(r)));
    const q = {
      select: (_c, o = {}) => { head = !!o.head; return q; },
      eq: (c, v) => { f.push(r => String(r[c]) === String(v)); return q; },
      neq: (c, v) => { f.push(r => String(r[c]) !== String(v)); return q; },
      gt: (c, v) => { f.push(r => Number(r[c]) > v); return q; },
      in: (c, vs) => { f.push(r => vs.map(String).includes(String(r[c]))); return q; },
      limit: () => q,
      maybeSingle: async () => ({ data: rows()[0] ?? null, error: null }),
      single: async () => (rows()[0] ? { data: rows()[0], error: null } : { data: null, error: { message: 'none' } }),
      insert: async (row) => (clash(name, row) ? { error: { message: 'duplicate key' } } : (t[name].push({ ...row }), { error: null })),
      upsert: async (row) => { if (!clash(name, row)) t[name].push({ ...row }); return { error: null }; },
      update: (p) => { op = 'update'; patch = p; return q; },
      delete: () => { op = 'delete'; return q; },
      then: (res, rej) => {
        let out;
        if (op === 'update') {
          // The no-double-booking trigger (20261203r): a booking becomes confirmed only if no other paid lesson overlaps.
          const clashing = name === 'bookings' && patch.status === 'confirmed' && rows().some(r => t.bookings.some(o => o.id !== r.id
            && o.tutor_id === r.tutor_id && o.lesson_date === r.lesson_date && ['confirmed', 'completed'].includes(o.status)
            && overlaps(o, r)));
          if (clashing) out = { error: { message: 'slot_taken' } };
          else if (name === 'bookings' && db.failConfirm) out = { error: { message: db.failConfirm } };
          else { rows().forEach(r => Object.assign(r, patch)); out = { error: null }; }
        }
        else if (op === 'delete') { const keep = t[name].filter(r => !f.every(fn => fn(r))); t[name] = keep; out = { error: null }; }
        else out = head ? { count: rows().length, error: null } : { data: rows(), error: null };
        return Promise.resolve(out).then(res, rej);
      },
    };
    return q;
  };
  const rpc = async (fn, a) => {
    if (fn === 'enrol_paid_group_class') {
      // As the SQL function: the class row locked, seats counted (not cancelled), then the insert.
      const gc = t.group_classes.find(g => g.id === a.p_class);
      if (!gc || gc.status !== 'open') return { data: null, error: { message: 'class_not_open' } };
      const taken = t.group_class_enrollments.filter(e => e.group_class_id === a.p_class && e.status !== 'cancelled').length;
      if (taken >= Number(gc.max_students || 0)) return { data: null, error: { message: 'class_full' } };
      // A cancelled place for the same learner is taken back, not inserted again.
      const old = t.group_class_enrollments.find(e => e.group_class_id === a.p_class && e.student_id === a.p_student && e.status === 'cancelled');
      // Only by a new payment, and never a refunded place (20261203w).
      if (old && (old.payment_reference === a.p_reference || old.refunded_at)) return { data: null, error: { message: 'already_used' } };
      if (old) {
        Object.assign(old, { amount_paid: a.p_amount, payment_reference: a.p_reference, status: 'enrolled' });
        return { data: 'id', error: null };
      }
      const row = { group_class_id: a.p_class, student_id: a.p_student, amount_paid: a.p_amount, payment_reference: a.p_reference, status: 'enrolled' };
      if (clash('group_class_enrollments', row)) return { data: null, error: { message: 'duplicate key' } };
      t.group_class_enrollments.push(row);
      return { data: 'id', error: null };
    }
    assert.equal(fn, 'extend_pass');
    let s = t.subscriptions.find(r => r.user_id === a.p_user);
    if (!s) { s = { user_id: a.p_user, pro_until: null }; t.subscriptions.push(s); }
    const base = Math.max(Date.parse(s.pro_until || 0) || 0, Date.now());
    s.pro_until = new Date(base + a.p_days * 86400000).toISOString();
    s.plan = a.p_plan;
    return { data: s.pro_until, error: null };
  };
  const db = { t, from, rpc, failConfirm: null };
  return db;
};

const mins = (x) => { const [h, m] = String(x).split(':').map(Number); return h * 60 + m; };
const overlaps = (a, b) => mins(a.start_time) < mins(b.start_time) + (Number(b.duration_minutes) || 60)
  && mins(b.start_time) < mins(a.start_time) + (Number(a.duration_minutes) || 60);

const tx = (o) => ({ status: 'success', currency: 'KES', reference: 'R1', ...o });

test('the plan comes from the payment, not the body: metadata first, then the amount', () => {
  assert.equal(planFor(tx({ amount: 35000, metadata: { plan: 'week' } })), 'week');
  assert.equal(planFor(tx({ amount: 35000, metadata: {} })), 'month');
  assert.equal(planFor(tx({ amount: 10000 })), 'week');
  assert.equal(planFor(tx({ amount: 5000 })), null);
  assert.deepEqual(readMeta({ metadata: '{"plan":"week"}' }), { plan: 'week' });
});

test('a pass needs a pass payment made by the signed-in account', async () => {
  const db = fakeDb();
  const lesson = await grantPass(db, { reference: 'R1', tx: tx({ amount: 35000, metadata: { booking_id: B1 } }), userId: U1 });
  assert.equal(lesson.body.verified, false);
  const other = await grantPass(db, { reference: 'R1', tx: tx({ amount: 35000, metadata: { type: 'subscription', plan: 'month', user_id: U2 } }), userId: U1 });
  assert.equal(other.status, 403);
  const ok = await grantPass(db, { reference: 'R1', tx: tx({ amount: 35000, metadata: { type: 'subscription', plan: 'month', user_id: U1 } }), userId: U1 });
  assert.equal(ok.body.verified, true);
  assert.equal(db.t.subscription_payments[0].plan, 'month');
  const again = await grantPass(db, { reference: 'R1', tx: tx({ amount: 35000, metadata: { type: 'subscription', plan: 'month', user_id: U1 } }), userId: U1 });
  assert.equal(again.body.replayed, true, 'a replay grants nothing more');
  assert.equal(db.t.subscription_payments.length, 1);
});

test('a week paid as a month is a week; an underpaid pass is kept for a person', async () => {
  const db = fakeDb();
  await grantPass(db, { reference: 'R2', tx: tx({ amount: 10000, metadata: { type: 'subscription', plan: 'week', user_id: U1 } }), userId: U1 });
  assert.equal(db.t.subscription_payments[0].days, 7);
  const low = await grantPass(db, { reference: 'R3', tx: tx({ amount: 10000, metadata: { type: 'subscription', plan: 'month', user_id: U1 } }), userId: U1 });
  assert.equal(low.body.verified, false);
  assert.equal(db.t.unapplied_payments[0].reference, 'R3');
});

const booking = { id: B1, student_id: U1, tutor_id: 'T1', status: 'pending', price: 1000 };

test('a lesson is checked against the price it was booked at, and confirmed once', async () => {
  const db = fakeDb({ bookings: [booking] });
  const low = await grantBooking(db, { reference: 'L0', tx: tx({ amount: 50000, metadata: { booking_id: B1 } }), userId: U1, bookingId: B1 });
  assert.equal(low.body.verified, false);
  assert.equal(db.t.unapplied_payments.length, 1);
  const ok = await grantBooking(db, { reference: 'L1', tx: tx({ amount: 100000, metadata: { booking_id: B1 } }), userId: U1, bookingId: B1 });
  assert.equal(ok.body.verified, true);
  assert.equal(db.t.bookings[0].status, 'confirmed');
  const twice = await grantBooking(db, { reference: 'L2', tx: tx({ amount: 100000, metadata: { booking_id: B1 } }), userId: U1, bookingId: B1 });
  assert.equal(twice.body.unapplied, true, 'a second payment for a paid lesson is recorded, not applied');
  assert.equal(db.t.payments.length, 1);
  assert.ok(db.t.unapplied_payments.some(u => u.reference === 'L2'));
});

test('a cancelled booking is never confirmed by a payment', async () => {
  const db = fakeDb({ bookings: [{ ...booking, status: 'cancelled' }] });
  const r = await grantBooking(db, { reference: 'L3', tx: tx({ amount: 100000, metadata: { booking_id: B1 } }), userId: U1, bookingId: B1 });
  assert.equal(r.body.verified, false);
  assert.equal(db.t.bookings[0].status, 'cancelled');
  assert.equal(db.t.unapplied_payments.length, 1);
});

test('somebody else\'s booking is refused from the browser and nothing is written', async () => {
  const db = fakeDb({ bookings: [booking] });
  const r = await grantBooking(db, { reference: 'L4', tx: tx({ amount: 100000, metadata: { booking_id: B1 } }), userId: U2, bookingId: B1 });
  assert.equal(r.status, 403);
  assert.equal(db.t.unapplied_payments.length, 0, 'a stranger cannot park the family\'s money for refund');
  assert.equal(db.t.bookings[0].status, 'pending');
});

test('a full class keeps the money on record; a second payment for a place too', async () => {
  const full = fakeDb({ group_classes: [{ id: G1, max_students: 0, price_per_student: 500, status: 'open' }] });
  const r = await grantGroupClass(full, { reference: 'G0', tx: tx({ amount: 50000, metadata: { group_class_id: G1, user_id: U1 } }), userId: U1, groupClassId: G1 });
  assert.equal(r.body.verified, false);
  assert.equal(full.t.unapplied_payments[0].reason, 'class is full');

  const db = fakeDb({ group_classes: [{ id: G1, max_students: 5, price_per_student: 500, status: 'open' }] });
  assert.equal((await grantGroupClass(db, { reference: 'G1', tx: tx({ amount: 50000, metadata: { group_class_id: G1, user_id: U1 } }), userId: U1, groupClassId: G1 })).body.verified, true);
  const again = await grantGroupClass(db, { reference: 'G2', tx: tx({ amount: 50000, metadata: { group_class_id: G1, user_id: U1 } }), userId: U1, groupClassId: G1 });
  assert.equal(again.body.unapplied, true);
  assert.equal(db.t.group_class_enrollments.length, 1);
});

test('the webhook routes by metadata and a replay of the browser\'s own confirmation is a no-op', async () => {
  const db = fakeDb({ bookings: [booking] });
  const t1 = tx({ reference: 'W1', amount: 100000, metadata: { booking_id: B1 } });
  assert.equal((await grantBooking(db, { reference: 'W1', tx: t1, userId: U1, bookingId: B1 })).body.verified, true);
  const hook = await grantCharge(db, t1);
  assert.equal(hook.body.verified, true);
  assert.equal(db.t.payments.length, 1);
  assert.equal(db.t.unapplied_payments.length, 0);

  const pass = await grantCharge(db, tx({ reference: 'W2', amount: 10000, metadata: { type: 'subscription', plan: 'week', user_id: U2 } }));
  assert.equal(pass.body.verified, true);
  assert.equal(db.t.subscriptions[0].user_id, U2);
});

test('the webhook signature is HMAC-SHA512 of the raw body', async () => {
  const body = '{"event":"charge.success","data":{"reference":"X"}}';
  const sig = createHmac('sha512', 'sk_test_x').update(body).digest('hex');
  assert.equal(await paystackSignatureOk(body, sig, 'sk_test_x'), true);
  assert.equal(await paystackSignatureOk(body + ' ', sig, 'sk_test_x'), false);
  assert.equal(await paystackSignatureOk(body, sig, 'sk_test_y'), false);
  assert.equal(await paystackSignatureOk(body, null, 'sk_test_x'), false);
});

test('the three Paystack functions on disk are what the build produces', () => {
  for (const name of PAYSTACK_FNS) {
    const onDisk = readFileSync(new URL(`../supabase/functions/${name}/index.ts`, import.meta.url), 'utf8');
    assert.equal(onDisk, buildPaystackFn(name), `supabase/functions/${name}/index.ts is stale: npm run build:paystack-fns`);
  }
});

test('a lesson whose time another family has paid for is not confirmed; the money is kept for a refund', async () => {
  const mine = { ...booking, lesson_date: '2026-12-10', start_time: '10:30:00', duration_minutes: 60 };
  const theirs = { id: 'other', student_id: U2, tutor_id: 'T1', status: 'confirmed', price: 500, lesson_date: '2026-12-10', start_time: '11:00:00', duration_minutes: 30 };
  const db = fakeDb({ bookings: [mine, theirs] });
  const r = await grantBooking(db, { reference: 'S1', tx: tx({ amount: 100000, metadata: { booking_id: B1 } }), userId: U1, bookingId: B1 });
  assert.equal(r.body.verified, false);
  assert.equal(r.body.error, 'slot was taken');
  assert.equal(db.t.bookings[0].status, 'pending');
  assert.equal(db.t.payments.length, 0);
  assert.equal(db.t.unapplied_payments[0].reason, 'slot was taken');

  // A different tutor, or a lesson that ends as this one starts, is no clash.
  const ok = fakeDb({ bookings: [mine, { ...theirs, start_time: '09:30:00', duration_minutes: 60 }] });
  assert.equal((await grantBooking(ok, { reference: 'S2', tx: tx({ amount: 100000, metadata: { booking_id: B1 } }), userId: U1, bookingId: B1 })).body.verified, true);
});

test('when the database refuses the confirmation (a payment a moment earlier), the payment comes off the lesson', async () => {
  const mine = { ...booking, lesson_date: '2026-12-10', start_time: '10:00:00', duration_minutes: 60 };
  const db = fakeDb({ bookings: [mine] });
  // The other lesson is confirmed between this payment's check and its confirmation.
  const realFrom = db.from;
  let armed = true;
  db.from = (name) => {
    const q = realFrom(name);
    if (name !== 'payments') return q;
    const insert = q.insert;
    q.insert = async (row) => {
      if (armed) {
        armed = false;
        db.t.bookings.push({ id: 'race', student_id: U2, tutor_id: 'T1', status: 'confirmed', lesson_date: '2026-12-10', start_time: '10:30:00', duration_minutes: 30 });
      }
      return insert(row);
    };
    return q;
  };
  const r = await grantBooking(db, { reference: 'S3', tx: tx({ amount: 100000, metadata: { booking_id: B1 } }), userId: U1, bookingId: B1 });
  assert.equal(r.body.error, 'slot was taken');
  assert.equal(db.t.payments.length, 0, 'the payment row is removed');
  assert.equal(db.t.unapplied_payments[0].reference, 'S3');
});

test('a paid class place is taken by the locked server function; a cancelled place frees a seat', async () => {
  const db = fakeDb({
    group_classes: [{ id: G1, max_students: 1, price_per_student: 500, status: 'open' }],
    group_class_enrollments: [{ group_class_id: G1, student_id: U2, status: 'cancelled', amount_paid: 0 }],
  });
  const r = await grantGroupClass(db, { reference: 'GC1', tx: tx({ amount: 50000, metadata: { group_class_id: G1, user_id: U1 } }), userId: U1, groupClassId: G1 });
  assert.equal(r.body.verified, true);
  const U3 = '33333333-3333-4333-8333-333333333333';
  const full = await grantGroupClass(db, { reference: 'GC2', tx: tx({ amount: 50000, metadata: { group_class_id: G1, user_id: U3 } }), userId: U3, groupClassId: G1 });
  assert.equal(full.body.error, 'class is full');
  assert.ok(db.t.unapplied_payments.some(u => u.reference === 'GC2'));
});

test('any other error confirming a lesson takes the payment off it; it is never granted', async () => {
  const db = fakeDb({ bookings: [booking] });
  db.failConfirm = 'permission denied';
  const r = await grantBooking(db, { reference: 'F1', tx: tx({ amount: 100000, metadata: { booking_id: B1 } }), userId: U1, bookingId: B1 });
  assert.equal(r.body.verified, false);
  assert.equal(r.body.error, 'could not confirm the lesson');
  assert.equal(db.t.payments.length, 0, 'the payment row is removed');
  assert.equal(db.t.bookings[0].status, 'pending');
  assert.equal(db.t.unapplied_payments[0].reason, 'could not confirm the lesson');
});

test('a replay whose confirmation fails is not granted either', async () => {
  const db = fakeDb({ bookings: [booking], payments: [{ booking_id: B1, mpesa_reference: 'F2', status: 'completed', amount: 1000 }] });
  db.failConfirm = 'statement timeout';
  const r = await grantBooking(db, { reference: 'F2', tx: tx({ amount: 100000, metadata: { booking_id: B1 } }), userId: U1, bookingId: B1 });
  assert.equal(r.body.verified, false);
  assert.equal(db.t.payments.length, 0);
  assert.equal(db.t.unapplied_payments[0].reference, 'F2');
});

test('a learner who cancelled a class place can pay for it again; the old row is taken back', async () => {
  const db = fakeDb({
    group_classes: [{ id: G1, max_students: 2, price_per_student: 500, status: 'open' }],
    group_class_enrollments: [{ group_class_id: G1, student_id: U1, status: 'cancelled', amount_paid: 500, payment_reference: 'OLD' }],
  });
  const r = await grantGroupClass(db, { reference: 'GC9', tx: tx({ amount: 50000, metadata: { group_class_id: G1, user_id: U1 } }), userId: U1, groupClassId: G1 });
  assert.equal(r.body.verified, true);
  assert.equal(r.body.unapplied, undefined, 'a cancelled place is not "already enrolled"');
  assert.equal(db.t.group_class_enrollments.length, 1);
  assert.equal(db.t.group_class_enrollments[0].status, 'enrolled');
  assert.equal(db.t.group_class_enrollments[0].payment_reference, 'GC9');
  assert.equal(db.t.unapplied_payments.length, 0);
});

test('a cancelled class place is never taken back by its own old reference', async () => {
  const db = fakeDb({
    group_classes: [{ id: G1, max_students: 2, price_per_student: 500, status: 'open' }],
    group_class_enrollments: [{ group_class_id: G1, student_id: U1, status: 'cancelled', amount_paid: 500, payment_reference: 'OLD', refunded_at: '2026-12-01' }],
  });
  const r = await grantGroupClass(db, { reference: 'OLD', tx: tx({ amount: 50000, metadata: { group_class_id: G1, user_id: U1 } }), userId: U1, groupClassId: G1 });
  assert.equal(r.status, 409);
  assert.equal(db.t.group_class_enrollments[0].status, 'cancelled');
});

test('a class payment with no account on it is granted only to the account its reference names', async () => {
  const gc = { id: G1, max_students: 5, price_per_student: 500, status: 'open' };
  const ref = `GRP-${G1.slice(0, 8)}-${U1.slice(0, 6)}-abc`;
  const other = fakeDb({ group_classes: [gc] });
  const r = await grantGroupClass(other, { reference: ref, tx: tx({ amount: 50000, metadata: { group_class_id: G1 } }), userId: U2, groupClassId: G1 });
  assert.equal(r.body.verified, false);
  assert.equal(other.t.group_class_enrollments.length, 0);
  assert.equal(other.t.unapplied_payments[0].reason, 'a class payment with no account on it');
  assert.equal(other.t.unapplied_payments[0].user_id, null);
  const own = fakeDb({ group_classes: [gc] });
  const ok = await grantGroupClass(own, { reference: ref, tx: tx({ amount: 50000, metadata: { group_class_id: G1 } }), userId: U1, groupClassId: G1 });
  assert.equal(ok.body.verified, true);
  assert.equal(own.t.group_class_enrollments[0].student_id, U1);
});

test('the live app before 3 Dec (GRP-<class 8>-<account 6>, nothing after) is granted to its own account only', async () => {
  const gc = { id: G1, max_students: 5, price_per_student: 500, status: 'open' };
  const ref = `GRP-${G1.slice(0, 8)}-${U1.slice(0, 6)}`;
  const own = fakeDb({ group_classes: [gc] });
  const ok = await grantGroupClass(own, { reference: ref, tx: tx({ amount: 50000, metadata: { group_class_id: G1 } }), userId: U1, groupClassId: G1 });
  assert.equal(ok.body.verified, true);
  const other = fakeDb({ group_classes: [gc] });
  const no = await grantGroupClass(other, { reference: ref, tx: tx({ amount: 50000, metadata: { group_class_id: G1 } }), userId: U2, groupClassId: G1 });
  assert.equal(no.body.verified, false);
  const wrongClass = fakeDb({ group_classes: [gc] });
  const no2 = await grantGroupClass(wrongClass, { reference: `GRP-dddddddd-${U1.slice(0, 6)}`, tx: tx({ amount: 50000, metadata: { group_class_id: G1 } }), userId: U1, groupClassId: G1 });
  assert.equal(no2.body.verified, false);
});

test('a cancelled place that was refunded is not re-opened by a new payment; the money is kept for a person', async () => {
  const db = fakeDb({
    group_classes: [{ id: G1, max_students: 2, price_per_student: 500, status: 'open' }],
    group_class_enrollments: [{ group_class_id: G1, student_id: U1, status: 'cancelled', amount_paid: 500, payment_reference: 'OLD', refunded_at: '2026-12-01' }],
  });
  const r = await grantGroupClass(db, { reference: 'NEW', tx: tx({ amount: 50000, metadata: { group_class_id: G1, user_id: U1 } }), userId: U1, groupClassId: G1 });
  assert.equal(r.body.verified, false);
  assert.equal(db.t.group_class_enrollments[0].status, 'cancelled');
  assert.equal(db.t.unapplied_payments[0].reference, 'NEW');
});
