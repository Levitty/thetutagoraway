// verify-payment — server-side Paystack verification for a lesson or a group-class place.
//
// The browser must NOT be trusted to say "payment succeeded". This asks
// Paystack directly (with the secret key) whether the transaction really
// succeeded, then applies it by the shared rules (src/payments/paystackGrant.js):
// the booking's own price, one completed payment per booking, a reference used
// once, and money that cannot be applied written to unapplied_payments.
// Paystack's webhook (paystack-webhook) applies the same payment by the same
// rules if the browser never comes back; whichever arrives second is a no-op.
//
// Deploy:  supabase functions deploy verify-payment
// Secret:  supabase secrets set PAYSTACK_SECRET_KEY=sk_live_xxx
// (SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are injected automatically.)

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.0";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

/*__PAYSTACK_GRANT_LIB__*/

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ verified: false, error: "POST only" }, 405);

  try {
    const { reference, booking_id, group_class_id } = await req.json();
    if (!reference) return json({ verified: false, error: "missing reference" }, 400);
    if (!booking_id && !group_class_id) return json({ verified: false, error: "missing booking_id or group_class_id" }, 400);

    const PAYSTACK_SECRET = Deno.env.get("PAYSTACK_SECRET_KEY");
    if (!PAYSTACK_SECRET) return json({ verified: false, error: "server not configured (PAYSTACK_SECRET_KEY)" }, 500);

    const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

    // The payer is whoever is signed in. The token is passed to getUser()
    // explicitly: there is no stored session inside an edge function.
    const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "").trim();
    if (!token) return json({ verified: false, error: "signed out" }, 401);
    const { data: who } = await supabase.auth.getUser(token);
    const uid = who?.user?.id;
    if (!uid) return json({ verified: false, error: "signed out" }, 401);

    const ps = await fetchPaystackTx(String(reference), PAYSTACK_SECRET);
    if (!ps.ok) return json({ verified: false, reason: ps.said });

    const r = group_class_id
      ? await grantGroupClass(supabase, { reference: String(reference), tx: ps.tx, userId: uid, groupClassId: String(group_class_id) })
      : await grantBooking(supabase, { reference: String(reference), tx: ps.tx, userId: uid, bookingId: String(booking_id) });
    return json(r.body, r.status);
  } catch (e) {
    return json({ verified: false, error: String((e as Error)?.message || e) }, 500);
  }
});
