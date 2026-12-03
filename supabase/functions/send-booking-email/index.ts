// send-booking-email: retired 3 Dec 2026.
//
// It took the tutor's and student's addresses and names from the request, with no sign-in, and sent HTML from
// notifications@tutagora.com: anyone with the public key could send mail as Tutagora. Nothing in the app calls it
// (booking confirmations go through send-email). Deploying this version closes it;
// `supabase functions delete send-booking-email` removes it altogether.
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

serve(() => new Response(JSON.stringify({ error: "gone" }), {
  status: 410, headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
}));
