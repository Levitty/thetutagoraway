// verify-paystack: retired 2 Dec 2026.
//
// It looked up any Paystack reference for anyone, signed in or not, and
// returned the amount and the payer's email. Nothing in the app calls it:
// lessons and group classes use verify-payment, passes use verify-subscription,
// and both look the payment up themselves. Deploying this version closes it;
// `supabase functions delete verify-paystack` removes it altogether.
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

serve(() => new Response(JSON.stringify({ error: "gone" }), {
  status: 410, headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
}));
