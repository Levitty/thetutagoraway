// verify-subscription — server-side Paystack verification for a practice pass.
//
// The client charges through Paystack, then calls this with the reference. We
// confirm the charge directly with Paystack (never trust the client) and grant
// the pass the payment bought. Writing with the service role is the ONLY way a
// pass is granted — the table has no user-write policy.
//
// The plan comes from the payment itself (3 Dec 2026): the metadata the
// checkout put on it, or the amount when that is missing. The body's plan is
// ignored, and the payment must have been started as a pass by the account
// that is signed in. Paystack's webhook (paystack-webhook) lands the same
// payment by the same rules if the browser never comes back; whichever arrives
// second is a no-op.
//
// History: it once required a user_id the client never sent, and hardcoded
// KES 200 / 30 days from before the week and month plans, so paying families
// were refused (22 Oct 2026). The buyer is taken from the caller's token.
//
// Deploy:  supabase functions deploy verify-subscription
// Secret:  PAYSTACK_SECRET_KEY (already set for verify-payment)

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.0";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

/*__PAYSTACK_GRANT_LIB__*/

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const { reference } = await req.json();
    if (!reference) return json({ verified: false, error: "missing reference" }, 400);

    const PAYSTACK_SECRET = Deno.env.get("PAYSTACK_SECRET_KEY");
    if (!PAYSTACK_SECRET) return json({ verified: false, error: "server not configured" }, 500);

    // The buyer is whoever is signed in, not whoever the body claims. The token
    // is passed to getUser() EXPLICITLY: there is no stored session inside an
    // edge function, and getUser() with no argument returned null for everyone.
    const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "").trim();
    if (!token) return json({ verified: false, error: "signed out" }, 401);

    const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data: who, error: whoErr } = await supabase.auth.getUser(token);
    const user_id = who?.user?.id;
    if (!user_id) return json({ verified: false, error: "signed out", detail: whoErr?.message ?? null }, 401);

    const ps = await fetchPaystackTx(String(reference), PAYSTACK_SECRET);
    if (!ps.ok) return json({ verified: false, error: "payment not successful" }, 402);

    const r = await grantPass(supabase, { reference: String(reference), tx: ps.tx, userId: user_id });
    return json(r.body, r.status);
  } catch (e) {
    return json({ verified: false, error: String(e) }, 500);
  }
});
