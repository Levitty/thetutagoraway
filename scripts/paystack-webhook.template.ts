// paystack-webhook — Paystack tells us a charge succeeded (3 Dec 2026).
//
// Until now a payment was applied only when the browser that took it came back
// and called verify-payment or verify-subscription. M-Pesa is finished on the
// phone, so that browser is often closed: the money was taken and nothing was
// granted until somebody noticed. Paystack now calls this for every successful
// charge, and it applies the payment by the SAME rules (src/payments/paystackGrant.js,
// inlined here by scripts/build-paystack-fns.mjs), keyed by the reference and
// what the checkout put in the metadata: a lesson, a group-class place or a pass.
// A reference already applied is a no-op, so Paystack's retries and the
// browser's own confirmation can both arrive safely.
//
// Trust: no Supabase login (Paystack has none). The x-paystack-signature header
// must be the HMAC-SHA512 of the raw body keyed with PAYSTACK_SECRET_KEY, and
// the charge is then looked up with Paystack again before anything is granted.
//
// Deploy:  supabase functions deploy paystack-webhook --no-verify-jwt
// Then:    Paystack dashboard -> Settings -> API Keys & Webhooks -> Webhook URL:
//          https://<project-ref>.supabase.co/functions/v1/paystack-webhook

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.0";

const reply = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

/*__PAYSTACK_GRANT_LIB__*/

Deno.serve(async (req) => {
  if (req.method !== "POST") return reply({ error: "POST only" }, 405);
  const PAYSTACK_SECRET = Deno.env.get("PAYSTACK_SECRET_KEY");
  if (!PAYSTACK_SECRET) return reply({ error: "server not configured" }, 500);

  const raw = await req.text();
  if (!(await paystackSignatureOk(raw, req.headers.get("x-paystack-signature"), PAYSTACK_SECRET))) {
    return reply({ error: "bad signature" }, 401);
  }

  let event: { event?: string; data?: { reference?: string } } | null = null;
  try { event = JSON.parse(raw); } catch { return reply({ error: "not json" }, 400); }
  // Only a successful charge is acted on; every other event is acknowledged so Paystack stops sending it.
  if (event?.event !== "charge.success") return reply({ ignored: event?.event ?? null });
  const reference = String(event?.data?.reference || "");
  if (!reference) return reply({ ignored: "no reference" });

  try {
    // Ask Paystack again rather than trusting the event body: the same lookup the browser's path uses.
    const ps = await fetchPaystackTx(reference, PAYSTACK_SECRET);
    if (!ps.ok) return ps.transient ? reply({ retry: "Paystack lookup failed" }, 500) : reply({ ignored: "not successful on lookup" });
    const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const r = await grantCharge(supabase, ps.tx);
    // A refusal is an answer, not a failure: 200 so Paystack does not retry it. Only a server error asks for a retry.
    return reply({ reference, ...(r.body as Record<string, unknown>) }, r.status >= 500 ? 500 : 200);
  } catch (e) {
    return reply({ error: String((e as Error)?.message || e) }, 500);
  }
});
