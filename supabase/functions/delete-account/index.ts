// delete-account — a family (or any account) deletes itself (3 Dec 2026, a read of HOREB's family side).
//
// The app used to "delete" an account from the browser: it removed a few rows, renamed the profile "Deleted User"
// and signed out. The sign-in, the children, their answers, progress, compositions, reports and the weekly-report
// phone number all stayed. Now the browser calls this function, which runs with the service role:
//
//   1. The caller is taken from their own token (passed explicitly: an edge function has no stored session).
//   2. Their files go from Storage: avatars/<uid>/, tutor-documents/<uid>/ and the whiteboard notes of their
//      lessons (lesson-notes/<booking id>/). SQL cannot delete Storage files, so this is the only place it happens.
//   3. Payments survive (money records are kept, as the privacy policy says) but lose their link to the person:
//      payments.student_id is set to null. 20261203t makes every payments foreign key ON DELETE SET NULL, so the
//      delete below can never take a payment with it. If the null cannot be written (20261203t not run), nothing
//      is deleted and the caller is told.
//   4. auth.admin.deleteUser(uid). Every family table references auth.users ON DELETE CASCADE (children, then
//      everything keyed to a child), so the family goes with the sign-in. A foreign key without a cascade refuses
//      the delete: the function then answers 409 and logs the constraint, and the account stays whole apart from
//      the files and the payment link already removed.
//
// Deploy:  supabase functions deploy delete-account
// Secrets: SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (present in every project)

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.0";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });
const env = (k: string) => {
  const v = Deno.env.get(k);
  if (!v) throw new Error(`missing ${k}`);
  return v;
};

// Every file under prefix/ in a bucket, a page at a time. Returns how many could not be removed.
// deno-lint-ignore no-explicit-any
async function removeFolder(admin: any, bucket: string, prefix: string): Promise<number> {
  let left = 0;
  for (let round = 0; round < 50; round++) {
    const { data, error } = await admin.storage.from(bucket).list(prefix, { limit: 1000 });
    if (error) return left + 1;
    const files = (data || []).filter((f: { id?: string | null }) => f.id);   // folders have no id
    if (!files.length) return left;
    const { error: rmErr } = await admin.storage.from(bucket).remove(files.map((f: { name: string }) => `${prefix}/${f.name}`));
    if (rmErr) return left + files.length;
    if (files.length < 1000) return left;
  }
  return left;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  try {
    const body = await req.json().catch(() => ({}));
    if (body?.confirm !== "DELETE") return json({ error: "confirm with DELETE" }, 400);

    const admin = createClient(env("SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), { auth: { persistSession: false } });
    const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "").trim();
    if (!token) return json({ error: "sign in first" }, 401);
    const { data: { user }, error: userErr } = await admin.auth.getUser(token);
    if (userErr || !user) return json({ error: "sign in first" }, 401);
    const uid = user.id;

    // 3 first: if the payment link cannot be cut, stop before anything is removed.
    const { error: payErr } = await admin.from("payments").update({ student_id: null }).eq("student_id", uid);
    if (payErr && payErr.code !== "42P01") {   // 42P01: no payments table in this project
      console.error("delete-account: payments link", payErr.code, payErr.message);
      return json({ error: "Your account could not be deleted yet. Please email hello@tutagora.com and we will do it for you." }, 409);
    }

    // 2. Files. The lessons are read before the delete, which may take the bookings with it.
    let filesLeft = 0;
    const { data: lessons } = await admin.from("bookings").select("id").eq("student_id", uid);
    for (const { id } of lessons || []) filesLeft += await removeFolder(admin, "lesson-notes", id);
    filesLeft += await removeFolder(admin, "avatars", uid);
    filesLeft += await removeFolder(admin, "tutor-documents", uid);
    if (filesLeft) console.error("delete-account: files left in storage", filesLeft, "for", uid);

    // 4. The sign-in, and with it every row that cascades from it.
    const { error: delErr } = await admin.auth.admin.deleteUser(uid);
    if (delErr) {
      console.error("delete-account: deleteUser refused", uid, delErr.message);
      return json({ error: "Your account could not be deleted yet. Please email hello@tutagora.com and we will do it for you." }, 409);
    }
    return json({ deleted: true, files_left: filesLeft });
  } catch (e) {
    console.error("delete-account", e);
    return json({ error: "Something went wrong. Please try again or email hello@tutagora.com." }, 500);
  }
});
