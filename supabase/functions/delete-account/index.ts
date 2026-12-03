// delete-account — a family (or any account) deletes itself (3 Dec 2026, a read of HOREB's family side).
//
// The app used to "delete" an account from the browser: it removed a few rows, renamed the profile "Deleted User"
// and signed out. The sign-in, the children, their answers, progress, compositions, reports and the weekly-report
// phone number all stayed. Now the browser calls this function, which runs with the service role:
//
//   1. The caller is taken from their own token (passed explicitly: an edge function has no stored session).
//   2. Before anything is touched: a tutor whose group classes still hold paid places that are not cancelled is
//      answered 409 "Cancel and refund your paid classes first" (20261203s refuses to delete such a class, so the
//      delete below would fail half way otherwise). Likewise anyone who is the learner or the tutor on a confirmed
//      one-to-one lesson still ahead (Kenya time) with a completed, unrefunded payment: 409 "Cancel and refund your
//      paid lessons first".
//   3. The lessons are read (as the learner and as the tutor), since the delete may take the bookings with it.
//   4. auth.admin.deleteUser(uid). Every family table references auth.users ON DELETE CASCADE (children, then
//      everything keyed to a child), so the family goes with the sign-in; 20261203t makes every payments foreign
//      key ON DELETE SET NULL, so a payment never goes with it or stops it. A foreign key without a cascade refuses
//      the delete: the function then answers 409 and logs it, and nothing has been removed.
//   5. Afterwards: payments.student_id is set to null where no foreign key did it (money records are kept, as the
//      privacy policy says, without the person), and the files go from Storage: avatars/<uid>/,
//      tutor-documents/<uid>/ (subfolders included) and the whiteboard notes of their lessons
//      (lesson-notes/<booking id>/). SQL cannot delete Storage files, so this is the only place it happens. Anything
//      left behind is logged with the uid for a hand clean-up; the account is deleted either way.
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

// A missing table (42P01 from Postgres, PGRST205 from PostgREST's schema cache) means the project has no such
// feature: nothing to check or clean.
const noTable = (e: { code?: string } | null) => !!e && (e.code === "42P01" || e.code === "PGRST205");

// Every file under prefix/ in a bucket, subfolders included, a page at a time. Returns how many could not be
// removed (a listing that fails counts as one).
// deno-lint-ignore no-explicit-any
async function removeFolder(admin: any, bucket: string, prefix: string, depth = 0): Promise<number> {
  if (depth > 8) return 1;
  const files: string[] = [];
  const folders: string[] = [];
  for (let offset = 0; offset < 50000; offset += 1000) {
    const { data, error } = await admin.storage.from(bucket).list(prefix, { limit: 1000, offset });
    if (error) return 1;
    for (const f of (data || []) as { id?: string | null; name: string }[]) {
      // A listed name that could climb out of this folder (".", "..", a slash, a backslash) is never followed.
      if (!f.name || f.name === "." || f.name === ".." || /[\/\\]/.test(f.name)) continue;
      (f.id ? files : folders).push(`${prefix}/${f.name}`);   // folders have no id
    }
    if ((data || []).length < 1000) break;
  }
  let left = 0;
  for (let i = 0; i < files.length; i += 1000) {
    const chunk = files.slice(i, i + 1000);
    const { error } = await admin.storage.from(bucket).remove(chunk);
    if (error) left += chunk.length;
  }
  for (const folder of folders) left += await removeFolder(admin, bucket, folder, depth + 1);
  return left;
}

const NOT_YET = "Your account could not be deleted yet. Please email hello@tutagora.com and we will do it for you.";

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

    // 2. A tutor's paid group-class places, checked before anything is touched.
    const { data: tutorRows, error: tutErr } = await admin.from("tutors").select("id").or(`id.eq.${uid},user_id.eq.${uid}`);
    if (tutErr && !noTable(tutErr)) {
      console.error("delete-account: tutors read", uid, tutErr.code, tutErr.message);
      return json({ error: NOT_YET }, 409);
    }
    const tutorIds = (tutorRows || []).map((t: { id: string }) => t.id);
    if (tutorIds.length) {
      const { data: classes, error: gcErr } = await admin.from("group_classes").select("id").in("tutor_id", tutorIds);
      if (gcErr && !noTable(gcErr)) {
        console.error("delete-account: group classes read", uid, gcErr.code, gcErr.message);
        return json({ error: NOT_YET }, 409);
      }
      const classIds = (classes || []).map((c: { id: string }) => c.id);
      if (classIds.length) {
        const { count, error: enErr } = await admin.from("group_class_enrollments")
          .select("id", { count: "exact", head: true })
          .in("group_class_id", classIds).gt("amount_paid", 0)
          .or("status.is.null,status.neq.cancelled");
        if (enErr && !noTable(enErr)) {
          console.error("delete-account: enrolments read", uid, enErr.code, enErr.message);
          return json({ error: NOT_YET }, 409);
        }
        if ((count || 0) > 0) return json({ error: "Cancel and refund your paid classes: WhatsApp us on 0759 240 692 or email hello@tutagora.com and we will cancel and refund them, then delete your account", paid_places: count }, 409);
      }
    }

    // 2b. A paid one-to-one lesson still ahead, as the learner or as the tutor: deleting would take the booking (and
    //     the tutor's side of it) away while the family's money sits on it. Kenya time decides what "ahead" means.
    const kenyaNow = new Date(Date.now() + 3 * 3600 * 1000);             // East Africa Time, UTC+3, no daylight saving
    const today = kenyaNow.toISOString().slice(0, 10);
    const nowMinutes = kenyaNow.getUTCHours() * 60 + kenyaNow.getUTCMinutes();
    const ahead: string[] = [];
    const lessonSides: [string, string[]][] = [["student_id", [uid]]];
    if (tutorIds.length) lessonSides.push(["tutor_id", tutorIds]);
    for (const [col, ids] of lessonSides) {
      const { data: rows, error: upErr } = await admin.from("bookings").select("id, lesson_date, start_time")
        .in(col, ids).eq("status", "confirmed").gte("lesson_date", today);
      if (upErr && !noTable(upErr)) {
        console.error("delete-account: lessons ahead read", uid, upErr.code, upErr.message);
        return json({ error: NOT_YET }, 409);
      }
      for (const b of (rows || []) as { id: string; lesson_date: string; start_time: string | null }[]) {
        if (String(b.lesson_date) > today) { ahead.push(b.id); continue; }
        const m = /^(\d{1,2}):(\d{2})/.exec(String(b.start_time ?? ""));
        if (!m || Number(m[1]) * 60 + Number(m[2]) > nowMinutes) ahead.push(b.id);   // no time given: treated as ahead
      }
    }
    if (ahead.length) {
      const { data: paid, error: ppErr } = await admin.from("payments").select("booking_id")
        .in("booking_id", ahead).eq("status", "completed").is("refunded_at", null);
      if (ppErr && !noTable(ppErr)) {
        console.error("delete-account: lesson payments read", uid, ppErr.code, ppErr.message);
        return json({ error: NOT_YET }, 409);
      }
      const paidLessons = new Set((paid || []).map((p: { booking_id: string }) => p.booking_id)).size;
      if (paidLessons > 0) return json({ error: "Cancel and refund your paid lessons: WhatsApp us on 0759 240 692 or email hello@tutagora.com and we will cancel and refund them, then delete your account", paid_lessons: paidLessons }, 409);
    }

    // 3. The lessons, read before the delete may take the bookings with it: the caller's own as a learner and,
    //    for a tutor, the lessons they taught.
    const lessonIds = new Set<string>();
    const { data: asLearner, error: blErr } = await admin.from("bookings").select("id").eq("student_id", uid);
    if (blErr && !noTable(blErr)) console.error("delete-account: bookings read", uid, blErr.code, blErr.message);
    for (const { id } of asLearner || []) lessonIds.add(id);
    if (tutorIds.length) {
      const { data: asTutor, error: btErr } = await admin.from("bookings").select("id").in("tutor_id", tutorIds);
      if (btErr && !noTable(btErr)) console.error("delete-account: tutor bookings read", uid, btErr.code, btErr.message);
      for (const { id } of asTutor || []) lessonIds.add(id);
    }

    // 4. The sign-in, and with it every row that cascades from it.
    const { error: delErr } = await admin.auth.admin.deleteUser(uid);
    if (delErr) {
      console.error("delete-account: deleteUser refused", uid, delErr.message);
      return json({ error: NOT_YET }, 409);
    }

    // 5. After the delete: the payment link where no foreign key cut it, then the files. Leftovers are logged.
    const { error: payErr } = await admin.from("payments").update({ student_id: null }).eq("student_id", uid);
    if (payErr && !noTable(payErr)) console.error("delete-account: payments link left", uid, payErr.code, payErr.message);

    let filesLeft = 0;
    for (const id of lessonIds) filesLeft += await removeFolder(admin, "lesson-notes", id);
    filesLeft += await removeFolder(admin, "avatars", uid);
    filesLeft += await removeFolder(admin, "tutor-documents", uid);
    if (filesLeft) console.error("delete-account: files left in storage", filesLeft, "for", uid);

    return json({ deleted: true, files_left: filesLeft });
  } catch (e) {
    console.error("delete-account", e);
    return json({ error: "Something went wrong. Please try again or email hello@tutagora.com." }, 500);
  }
});
