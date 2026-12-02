// verify-payment — server-side Paystack verification.
//
// The browser must NOT be trusted to say "payment succeeded". This function
// asks Paystack directly (with the secret key) whether the transaction really
// succeeded and for at least the lesson price, then — and only then — records
// the payment and confirms the booking using the service role.
//
// Deploy:  supabase functions deploy verify-payment
// Secret:  supabase secrets set PAYSTACK_SECRET_KEY=sk_live_xxx
// (SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are injected automatically.)

import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.0";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ verified: false, error: "POST only" }, 405);

  try {
    const { reference, booking_id, group_class_id } = await req.json();
    if (!reference) return json({ verified: false, error: "missing reference" }, 400);
    if (!booking_id && !group_class_id) {
      return json({ verified: false, error: "missing booking_id or group_class_id" }, 400);
    }

    const PAYSTACK_SECRET = Deno.env.get("PAYSTACK_SECRET_KEY");
    if (!PAYSTACK_SECRET) return json({ verified: false, error: "server not configured (PAYSTACK_SECRET_KEY)" }, 500);

    // Service-role client: bypasses RLS to read records and write results.
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    // The payer is whoever is signed in (2 Dec 2026). The body used to name the
    // booking and the student, and anyone with any successful reference could
    // confirm any booking or enrol any account. The token is passed to getUser()
    // explicitly: there is no stored session inside an edge function.
    const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "").trim();
    if (!token) return json({ verified: false, error: "signed out" }, 401);
    const { data: who } = await supabase.auth.getUser(token);
    const uid = who?.user?.id;
    if (!uid) return json({ verified: false, error: "signed out" }, 401);

    // 1) Ask Paystack whether this transaction really succeeded, in shillings.
    const psRes = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
      headers: { Authorization: `Bearer ${PAYSTACK_SECRET}` },
    });
    const ps = await psRes.json();
    const tx = ps?.data;
    if (!ps?.status || tx?.status !== "success") {
      return json({ verified: false, reason: tx?.gateway_response || "payment not successful" });
    }
    if (String(tx.currency || "").toUpperCase() !== "KES") {
      return json({ verified: false, reason: "payment was not in shillings" });
    }
    const meta = (tx?.metadata ?? {}) as Record<string, unknown>;

    // A reference pays for one thing: a lesson, a group class or a pass, once.
    const { data: asPass } = await supabase.from("subscription_payments").select("reference").eq("reference", reference).maybeSingle();
    if (asPass) return json({ verified: false, reason: "this payment was used for a practice pass" });

    // ---- Group-class enrolment branch ----
    if (group_class_id) {
      // The payment must have been started for this class (the page puts it in the metadata).
      if (String(meta.group_class_id ?? "") !== String(group_class_id)) {
        return json({ verified: false, reason: "payment is for a different class" });
      }
      const { data: gc, error: gErr } = await supabase
        .from("group_classes")
        .select("id, max_students, price_per_student, status")
        .eq("id", group_class_id).single();
      if (gErr || !gc) return json({ verified: false, error: "class not found" }, 404);
      if (gc.status !== "open") return json({ verified: false, reason: "class is not open" });

      // A free class is joined without paying (enroll_in_group_class); here a price is due.
      const expectedKobo = Math.round(Number(gc.price_per_student || 0) * 100);
      if (!(expectedKobo > 0)) return json({ verified: false, reason: "this class is free: join it without paying" });
      if (Number(tx.amount) < expectedKobo) {
        return json({ verified: false, reason: "amount paid is less than the class price" });
      }

      // Idempotent: if this account already has a place, we're done.
      const { data: already } = await supabase
        .from("group_class_enrollments").select("id, payment_reference")
        .eq("group_class_id", group_class_id).eq("student_id", uid).maybeSingle();
      if (already) return json({ verified: true });

      // The reference has not paid for a lesson or another place.
      const { data: usedG } = await supabase.from("group_class_enrollments").select("id").eq("payment_reference", reference).gt("amount_paid", 0).limit(1);
      const { data: usedP } = await supabase.from("payments").select("id").eq("mpesa_reference", reference).limit(1);
      if ((usedG?.length ?? 0) > 0 || (usedP?.length ?? 0) > 0) {
        return json({ verified: false, reason: "this payment has already been used" });
      }

      // Capacity check (service role sees every enrolment).
      const { count } = await supabase
        .from("group_class_enrollments")
        .select("id", { count: "exact", head: true })
        .eq("group_class_id", group_class_id);
      if ((count ?? 0) >= Number(gc.max_students || 0)) {
        return json({ verified: false, reason: "class is full" });
      }

      const { error: insErr } = await supabase.from("group_class_enrollments").insert({
        group_class_id,
        student_id: uid,
        amount_paid: Number(tx.amount) / 100,
        payment_reference: reference,
        status: "enrolled",
      });
      // Two calls at once: the unique index on the reference lets one through (20261203).
      if (insErr) return json({ verified: false, error: insErr.message }, 409);
      return json({ verified: true });
    }

    // ---- 1-on-1 booking branch ----
    const { data: booking, error: bErr } = await supabase
      .from("bookings").select("*").eq("id", booking_id).single();
    if (bErr || !booking) return json({ verified: false, error: "booking not found" }, 404);
    if (String(booking.student_id) !== String(uid)) {
      return json({ verified: false, reason: "this booking is not yours" }, 403);
    }

    // The payment must have been started for this booking (always in the metadata
    // from the booking page), so one payment cannot confirm a different lesson.
    if (String(meta.booking_id ?? "") !== String(booking_id)) {
      return json({ verified: false, reason: "payment is for a different booking" });
    }

    // 2) The amount paid covers the lesson price, worked out here from the tutor's rate.
    const { data: tutorRow } = await supabase
      .from("tutors").select("hourly_rate").eq("id", booking.tutor_id).maybeSingle();
    // Lessons are 30 minutes or an hour; the price scales with the hourly rate.
    const minutes = Number((booking as Record<string, unknown>).duration_minutes) || 60;
    const expectedKobo = Math.round(Number(tutorRow?.hourly_rate || 0) * minutes / 60 * 100);
    if (!(expectedKobo > 0)) return json({ verified: false, reason: "the tutor has no price set" });
    if (Number(tx.amount) < expectedKobo) {
      return json({ verified: false, reason: "amount paid is less than the lesson price" });
    }

    // 3) Record the payment once. A reference already recorded counts only for
    //    the same booking; for any other booking (or a group place) it is refused.
    const { data: existing } = await supabase
      .from("payments").select("id, booking_id").eq("mpesa_reference", reference).maybeSingle();
    if (existing && String(existing.booking_id) !== String(booking.id)) {
      return json({ verified: false, reason: "this payment has already been used" });
    }
    const { data: asGroup } = await supabase.from("group_class_enrollments").select("id").eq("payment_reference", reference).gt("amount_paid", 0).limit(1);
    if ((asGroup?.length ?? 0) > 0) return json({ verified: false, reason: "this payment has already been used" });
    if (!existing) {
      const { error: pErr } = await supabase.from("payments").insert({
        booking_id: booking.id,
        student_id: booking.student_id,
        tutor_id: booking.tutor_id,
        amount: Number(tx.amount) / 100,
        currency: "KES",
        method: "card",
        status: "completed",
        mpesa_reference: reference,
      });
      if (pErr) {
        // Lost a race to another call with the same reference: only fine if that one was this booking.
        const { data: again } = await supabase.from("payments").select("booking_id").eq("mpesa_reference", reference).maybeSingle();
        if (!again || String(again.booking_id) !== String(booking.id)) return json({ verified: false, error: "payment could not be recorded" }, 409);
      }
    }

    await supabase.from("bookings").update({ status: "confirmed" }).eq("id", booking.id);
    return json({ verified: true });
  } catch (e) {
    return json({ verified: false, error: String((e as Error)?.message || e) }, 500);
  }
});
