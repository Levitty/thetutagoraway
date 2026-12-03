// ============================================================================
// WHAT A PAYSTACK PAYMENT BUYS, DECIDED IN ONE PLACE (3 Dec 2026)
//
// Three edge functions turn a successful Paystack charge into something: a
// practice pass (verify-subscription), a lesson or a group-class place
// (verify-payment), and Paystack's own webhook (paystack-webhook), which lands
// the payment when the browser that should have confirmed it was closed. They
// used to carry their own copies of these rules; two copies drift. This file is
// inlined into all three by scripts/build-paystack-fns.mjs, and tested in node
// by tests/paystack-grant.test.mjs with a pretend database.
//
// Rules every path keeps:
//   - Paystack is asked directly; the browser's word is never taken.
//   - A reference pays for one thing, once (unique indexes back this up when
//     two calls arrive together, so a replay is a no-op).
//   - What a payment is for comes from the metadata the checkout put on it, not
//     from the request body.
//   - Money that Paystack took but nothing here can apply (class full, class
//     closed, booking not the payer's, paid twice, paid less, no price) is
//     written to unapplied_payments for a person to refund or apply. It is never
//     silently dropped.
//
// Plain JavaScript with no imports, so the build can inline it. `db` is a
// supabase-js client made with the service role.
// ============================================================================

// Must match src/subscription.js (tests/subscription.test.mjs reads both).
// Priced in whole shillings; Paystack reports the minor unit (x100).
const PLANS = {
  week: { kes: 100, days: 7 },
  month: { kes: 350, days: 30 },
};

export const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const asUuid = (v) => (v != null && UUID_RE.test(String(v)) ? String(v) : null);

/** What the checkout put on the payment. Paystack sometimes returns it as a JSON string. */
export const readMeta = (tx) => {
  let m = tx?.metadata;
  if (typeof m === 'string') { try { m = JSON.parse(m); } catch { m = null; } }
  return m && typeof m === 'object' ? m : {};
};

const out = (status, body) => ({ status, body });
const granted = (body = {}) => out(200, { verified: true, ...body });
// `final` tells the browser to stop retrying this reference.
const refused = (status, error, extra = {}) => out(status, { verified: false, error, reason: error, final: true, ...extra });

/** Ask Paystack whether the charge really went through. */
export const fetchPaystackTx = async (reference, secret, fetchFn = fetch) => {
  const res = await fetchFn(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: `Bearer ${secret}` },
  });
  let ps = null;
  try { ps = await res.json(); } catch { ps = null; }
  const tx = ps?.data || null;
  // transient: Paystack could not be asked (network, 5xx, not JSON), so the webhook asks Paystack to send it again.
  return { ok: !!ps?.status && tx?.status === 'success', tx, said: tx?.gateway_response || 'payment not successful', transient: res.status >= 500 || res.status === 429 || ps == null };
};

/**
 * Paystack signs each webhook with HMAC-SHA512 of the raw body, keyed with the
 * secret key, in the x-paystack-signature header (hex). Compared in constant time.
 */
export const paystackSignatureOk = async (rawBody, header, secret) => {
  if (!header || !secret) return false;
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-512' }, false, ['sign']);
  const mac = new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(rawBody)));
  const want = Array.from(mac, b => b.toString(16).padStart(2, '0')).join('');
  const got = String(header).trim().toLowerCase();
  let diff = want.length ^ got.length;
  for (let i = 0; i < want.length; i++) diff |= want.charCodeAt(i) ^ (got.charCodeAt(i) || 0);
  return diff === 0;
};

/** The plan a pass payment bought: the metadata's plan, else worked out from the amount. */
export const planFor = (tx) => {
  const named = String(readMeta(tx).plan ?? '');
  if (Object.prototype.hasOwnProperty.call(PLANS, named)) return named;
  const minor = Number(tx?.amount) || 0;
  if (minor >= PLANS.month.kes * 100) return 'month';
  if (minor >= PLANS.week.kes * 100) return 'week';
  return null;
};

/** Money Paystack took that nothing could be applied to. Once per reference. */
export const recordUnapplied = async (db, { reference, userId, tx, reason }) => {
  const { error } = await db.from('unapplied_payments').upsert({
    reference: String(reference),
    user_id: asUuid(userId),
    amount: (Number(tx?.amount) || 0) / 100,
    currency: String(tx?.currency || '').toUpperCase() || null,
    reason,
  }, { onConflict: 'reference', ignoreDuplicates: true });
  return !error;
};

// Refuse a verified payment and keep a record of the money for a person.
const unapplied = async (db, status, error, { reference, userId, tx }, extra = {}) => {
  const recorded = await recordUnapplied(db, { reference, userId, tx, reason: error });
  return refused(status, error, { recorded, ...extra });
};

/** Which other thing, if any, this reference already paid for. */
const usedFor = async (db, reference, except) => {
  if (except !== 'pass') {
    const { data } = await db.from('subscription_payments').select('reference').eq('reference', reference).maybeSingle();
    if (data) return 'pass';
  }
  if (except !== 'lesson') {
    const { data } = await db.from('payments').select('id').eq('mpesa_reference', reference).limit(1);
    if ((data?.length ?? 0) > 0) return 'lesson';
  }
  if (except !== 'class') {
    const { data } = await db.from('group_class_enrollments').select('id').eq('payment_reference', reference).gt('amount_paid', 0).limit(1);
    if ((data?.length ?? 0) > 0) return 'class';
  }
  return null;
};

const inShillings = (tx) => String(tx?.currency || '').toUpperCase() === 'KES';

// ---------------------------------------------------------------------------
// A PRACTICE PASS
// `userId` is the signed-in buyer (verify-subscription) or the account on the
// payment (the webhook). Either way it must be the account the checkout named.
// ---------------------------------------------------------------------------
export const grantPass = async (db, { reference, tx, userId }) => {
  const meta = readMeta(tx);
  const ctx = { reference, userId, tx };

  // Replay: subscription_payments has the reference as its primary key.
  const { data: already } = await db.from('subscription_payments').select('reference, user_id').eq('reference', reference).maybeSingle();
  if (already) {
    if (String(already.user_id) !== String(userId)) return refused(409, 'reference already used');
    const { data: sub } = await db.from('subscriptions').select('pro_until').eq('user_id', userId).maybeSingle();
    return granted({ pro_until: sub?.pro_until ?? null, replayed: true });
  }

  if (String(meta.type ?? '') !== 'subscription') return refused(409, 'this payment was not for a practice pass');
  if (String(meta.user_id ?? '') !== String(userId)) return refused(403, 'this payment was made from another account');
  if (await usedFor(db, reference, 'pass')) return refused(409, 'reference already used');
  if (!inShillings(tx)) return unapplied(db, 402, 'payment was not in shillings', ctx);

  const plan = planFor(tx);
  if (!plan || (Number(tx?.amount) || 0) < PLANS[plan].kes * 100) return unapplied(db, 402, 'amount too low', ctx);
  const p = PLANS[plan];

  // Claim the reference first: two calls at once (the browser and the webhook)
  // both pass the replay check, and the primary key lets only one through.
  const { error: claimErr } = await db.from('subscription_payments').insert({
    reference, user_id: userId, plan, amount_kes: Math.round((Number(tx.amount) || 0) / 100), days: p.days,
  });
  if (claimErr) {
    const { data: owner } = await db.from('subscription_payments').select('user_id').eq('reference', reference).maybeSingle();
    if (owner && String(owner.user_id) === String(userId)) {
      const { data: sub } = await db.from('subscriptions').select('pro_until').eq('user_id', userId).maybeSingle();
      return granted({ pro_until: sub?.pro_until ?? null, replayed: true });
    }
    return owner ? refused(409, 'reference already used') : out(500, { verified: false, error: claimErr.message });
  }

  // Extend in one statement on the server: pro_until = greatest(pro_until, now()) + days.
  // Read-then-write here let two payments at once each add to the same old date.
  const { data: until, error } = await db.rpc('extend_pass', { p_user: userId, p_days: p.days, p_plan: plan });
  if (error) {
    await db.from('subscription_payments').delete().eq('reference', reference).eq('user_id', userId);
    return out(500, { verified: false, error: error.message });
  }
  return granted({ pro_until: until ?? null, plan });
};

// ---------------------------------------------------------------------------
// A GROUP-CLASS PLACE
// `userId` is the signed-in learner (verify-payment) or the account on the
// payment (the webhook).
// ---------------------------------------------------------------------------
export const grantGroupClass = async (db, { reference, tx, userId, groupClassId }) => {
  const meta = readMeta(tx);
  const ctx = { reference, userId, tx };
  if (String(meta.group_class_id ?? '') !== String(groupClassId)) return refused(409, 'payment is for a different class');
  if (meta.user_id != null && String(meta.user_id) !== String(userId)) return refused(403, 'this payment was made from another account');
  // Checkouts before 3 Dec carried no account on the payment, but their reference names the payer:
  // GRP-<class 8>-<account 6> (the live app until 3 Dec) or GRP-<class 8>-<account 6>-<time>. Without it the
  // money cannot be tied to this caller, so a person decides. The class part must be this class.
  if (meta.user_id == null) {
    const tag = String(userId ?? '').slice(0, 6).toLowerCase();
    const m = /^GRP-([0-9a-f]{8})-([0-9a-f]{6})(?:-|$)/i.exec(String(reference ?? ''));
    const ok = tag && m && m[2].toLowerCase() === tag && String(groupClassId).toLowerCase().startsWith(m[1].toLowerCase());
    if (!ok) {
      return unapplied(db, 403, 'a class payment with no account on it', { reference, userId: null, tx });
    }
  }

  const used = await usedFor(db, reference, 'class');
  if (used) return refused(409, 'this payment has already been used');

  // A reference pays for one place in a class, once. A row of this class already carrying it is a replay only when
  // it is this learner's live place; a cancelled (or refunded) place, or anyone else's, is a reference already spent.
  const { data: carrying } = await db.from('group_class_enrollments').select('id, student_id, status')
    .eq('group_class_id', groupClassId).eq('payment_reference', reference);
  if ((carrying?.length ?? 0) > 0) {
    const live = carrying.find((r) => String(r.student_id) === String(userId) && r.status !== 'cancelled');
    return live ? granted({ replayed: true }) : refused(409, 'this payment has already been used');
  }

  // Already has a place: a new reference is money paid twice. A cancelled place is not a place:
  // enrol_paid_group_class (20261203s, 20261203w) takes that row back for a new payment, never for its old one.
  const { data: mine } = await db.from('group_class_enrollments').select('id, payment_reference')
    .eq('group_class_id', groupClassId).eq('student_id', userId).neq('status', 'cancelled').maybeSingle();
  if (mine) {
    if (String(mine.payment_reference ?? '') === String(reference)) return granted({ replayed: true });
    const recorded = await recordUnapplied(db, { reference, userId, tx, reason: 'already enrolled in this class' });
    return granted({ unapplied: true, recorded, note: 'already enrolled; this payment is recorded for a refund' });
  }

  if (!inShillings(tx)) return unapplied(db, 402, 'payment was not in shillings', ctx);
  const { data: gc } = await db.from('group_classes').select('id, max_students, price_per_student, status').eq('id', groupClassId).maybeSingle();
  if (!gc) return unapplied(db, 404, 'class not found', ctx);
  if (gc.status !== 'open') return unapplied(db, 409, 'class is not open', ctx);
  const expected = Math.round(Number(gc.price_per_student || 0) * 100);
  if (!(expected > 0)) return unapplied(db, 409, 'this class is free: join it without paying', ctx);
  if ((Number(tx.amount) || 0) < expected) return unapplied(db, 402, 'amount paid is less than the class price', ctx);

  // The seat is taken on the server, under a lock on the class (enrol_paid_group_class, 20261203s): counting here and
  // inserting after let two payments at once both take the last seat.
  const { error: insErr } = await db.rpc('enrol_paid_group_class', {
    p_class: groupClassId, p_student: userId, p_amount: (Number(tx.amount) || 0) / 100, p_reference: reference,
  });
  if (insErr && /class_full/.test(insErr.message || '')) return unapplied(db, 409, 'class is full', ctx);
  if (insErr && /class_not_open/.test(insErr.message || '')) return unapplied(db, 409, 'class is not open', ctx);
  // A cancelled place that was refunded is not taken back by a payment (20261203w): a person looks at it.
  if (insErr && /already_used/.test(insErr.message || '')) return unapplied(db, 409, 'this place was cancelled and refunded', ctx);
  if (insErr) {
    // Lost a race: to this same reference (fine) or to another payment for the same place.
    const { data: again } = await db.from('group_class_enrollments').select('id, payment_reference')
      .eq('group_class_id', groupClassId).eq('student_id', userId).neq('status', 'cancelled').maybeSingle();
    if (again && String(again.payment_reference ?? '') === String(reference)) return granted({ replayed: true });
    if (again) {
      const recorded = await recordUnapplied(db, { reference, userId, tx, reason: 'already enrolled in this class' });
      return granted({ unapplied: true, recorded });
    }
    return out(409, { verified: false, error: insErr.message });
  }
  return granted();
};

// ---------------------------------------------------------------------------
// A ONE-TO-ONE LESSON
// `userId` is the signed-in family (verify-payment), or null from the webhook,
// where the booking's own family is the payer.
// ---------------------------------------------------------------------------
export const grantBooking = async (db, { reference, tx, userId, bookingId }) => {
  const meta = readMeta(tx);
  if (String(meta.booking_id ?? '') !== String(bookingId)) return refused(409, 'payment is for a different booking');

  const { data: booking } = await db.from('bookings').select('id, student_id, tutor_id, status, price, lesson_date, start_time, duration_minutes').eq('id', bookingId).maybeSingle();
  const ctx = { reference, userId: userId || booking?.student_id || null, tx };
  if (!booking) return unapplied(db, 404, 'booking not found', ctx);
  // A signed-in caller with someone else's booking is refused and nothing is written: the money is the booking
  // family's, and their own confirmation or the webhook applies it (a stranger's call must not park it for refund).
  if (userId && String(booking.student_id) !== String(userId)) return refused(403, 'this booking is not yours');

  const used = await usedFor(db, reference, 'lesson');
  if (used) return refused(409, 'this payment has already been used');

  // This reference already recorded: for this booking it is a replay, for any other it is refused.
  const { data: existing } = await db.from('payments').select('id, booking_id').eq('mpesa_reference', reference).maybeSingle();
  if (existing) {
    if (String(existing.booking_id) !== String(booking.id)) return refused(409, 'this payment has already been used');
    return confirmLesson(db, booking, reference, ctx, { replayed: true });
  }

  if (!inShillings(tx)) return unapplied(db, 402, 'payment was not in shillings', ctx);
  if (booking.status === 'cancelled') return unapplied(db, 409, 'the booking was cancelled', ctx);
  // The price the lesson was booked at (set by the database when the booking was made), not the tutor's rate today.
  const expected = Math.round(Number(booking.price || 0) * 100);
  if (!(expected > 0)) return unapplied(db, 409, 'the lesson has no price', ctx);
  if ((Number(tx.amount) || 0) < expected) return unapplied(db, 402, 'amount paid is less than the lesson price', ctx);

  // One completed payment per booking: a second reference for a paid lesson is money paid twice.
  const { data: paid } = await db.from('payments').select('id, mpesa_reference').eq('booking_id', booking.id).eq('status', 'completed').limit(1);
  // The same reference recorded a moment ago by the other path (browser and webhook together): a replay, not a second payment.
  if (paid?.[0]?.mpesa_reference === reference) return confirmLesson(db, booking, reference, ctx, { replayed: true });
  if ((paid?.length ?? 0) > 0) {
    const recorded = await recordUnapplied(db, { ...ctx, reason: 'this lesson was already paid for' });
    return granted({ unapplied: true, recorded });
  }

  // Another family paid for an overlapping time with this tutor while this checkout was open (a pending booking holds
  // its time for 20 minutes only). The lesson cannot happen, so the money is kept for a person to refund.
  if (booking.status === 'pending' && await slotTaken(db, booking)) return unapplied(db, 409, 'slot was taken', ctx);

  const { error: pErr } = await db.from('payments').insert({
    booking_id: booking.id, student_id: booking.student_id, tutor_id: booking.tutor_id,
    amount: (Number(tx.amount) || 0) / 100, currency: 'KES', method: 'card', status: 'completed', mpesa_reference: reference,
  });
  if (pErr) {
    // Lost a race (both unique indexes): to this same reference for this booking, or to another payment for it.
    const { data: again } = await db.from('payments').select('booking_id').eq('mpesa_reference', reference).maybeSingle();
    if (!again) {
      const { data: other } = await db.from('payments').select('id').eq('booking_id', booking.id).eq('status', 'completed').limit(1);
      if ((other?.length ?? 0) > 0) {
        const recorded = await recordUnapplied(db, { ...ctx, reason: 'this lesson was already paid for' });
        return granted({ unapplied: true, recorded });
      }
      return out(409, { verified: false, error: 'payment could not be recorded' });
    }
    if (String(again.booking_id) !== String(booking.id)) return refused(409, 'this payment has already been used');
  }

  return confirmLesson(db, booking, reference, ctx);
};

/**
 * Only a pending booking is confirmed: a cancelled or completed one keeps its status. When the database refuses the
 * confirmation (slot_taken: another payment confirmed an overlapping lesson a moment ago; or any other error), the
 * payment is taken off the lesson and kept for a person to refund. A lesson that could not be confirmed is never
 * reported as granted.
 */
const confirmLesson = async (db, booking, reference, ctx, body = {}) => {
  const { error: cErr } = await db.from('bookings').update({ status: 'confirmed' }).eq('id', booking.id).eq('status', 'pending');
  if (!cErr) return granted(body);
  await db.from('payments').delete().eq('mpesa_reference', reference).eq('booking_id', booking.id);
  const taken = /slot_taken/.test(`${cErr.message || ''} ${cErr.hint || ''}`);
  return unapplied(db, 409, taken ? 'slot was taken' : 'could not confirm the lesson', ctx);
};

const minutesOf = (t) => {
  const m = /^(\d{1,2}):(\d{2})/.exec(String(t ?? ''));
  return m ? Number(m[1]) * 60 + Number(m[2]) : NaN;
};

/** Is another paid lesson with the same tutor on the same day at an overlapping time? */
const slotTaken = async (db, booking) => {
  const start = minutesOf(booking.start_time);
  if (!booking.lesson_date || Number.isNaN(start)) return false;
  const end = start + (Number(booking.duration_minutes) || 60);
  const { data } = await db.from('bookings').select('id, start_time, duration_minutes')
    .eq('tutor_id', booking.tutor_id).eq('lesson_date', booking.lesson_date).in('status', ['confirmed', 'completed']);
  return (data || []).some((o) => {
    if (String(o.id) === String(booking.id)) return false;
    const s = minutesOf(o.start_time);
    return !Number.isNaN(s) && s < end && start < s + (Number(o.duration_minutes) || 60);
  });
};

// ---------------------------------------------------------------------------
// THE WEBHOOK: a successful charge, routed by what its metadata says it is for.
// ---------------------------------------------------------------------------
export const grantCharge = async (db, tx) => {
  const reference = String(tx?.reference || '');
  if (!reference) return out(400, { verified: false, error: 'missing reference' });
  const meta = readMeta(tx);
  const owner = asUuid(meta.user_id);
  if (String(meta.type ?? '') === 'subscription') {
    if (!owner) return unapplied(db, 200, 'a pass payment with no account on it', { reference, userId: null, tx });
    return grantPass(db, { reference, tx, userId: owner });
  }
  if (meta.booking_id) return grantBooking(db, { reference, tx, userId: null, bookingId: String(meta.booking_id) });
  if (meta.group_class_id) {
    if (!owner) {
      // Checkouts before 3 Dec carried no account; the browser's own confirmation handles those.
      if (await usedFor(db, reference, null)) return granted({ replayed: true });
      return unapplied(db, 200, 'a class payment with no account on it', { reference, userId: null, tx });
    }
    return grantGroupClass(db, { reference, tx, userId: owner, groupClassId: String(meta.group_class_id) });
  }
  if (await usedFor(db, reference, null)) return granted({ replayed: true });
  return unapplied(db, 200, 'a payment for nothing this app sells', { reference, userId: owner, tx });
};
