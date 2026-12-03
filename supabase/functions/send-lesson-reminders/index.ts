// send-lesson-reminders — fires "your lesson is starting soon" to both the
// student and the tutor at the scheduled time. This is the piece that was
// missing: nobody was reminded when the booked time came.
//
// Run it on a schedule (every ~5 min) with Supabase's pg_cron:
//   select cron.schedule('lesson-reminders', '*/5 * * * *', $$
//     select net.http_post(
//       url    := 'https://<project>.functions.supabase.co/send-lesson-reminders',
//       headers:= jsonb_build_object('Authorization','Bearer <service-role-key>')
//     ) $$);
//
// Delivery goes through send-push, so reminders only actually reach a phone
// once APNs is configured (Apple Developer account). When every push for a
// booking fails, its claim is let go (reminded_at back to null) so the next run
// tries again while the lesson is still ahead.
//
// Deploy: supabase functions deploy send-lesson-reminders

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.0";

Deno.serve(async () => {
  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    const now = new Date();
    // Reminder window: lessons starting in the next 0–15 minutes.
    const soon = new Date(now.getTime() + 15 * 60000);
    // Only today's and tomorrow's lessons (Kenya dates) are read, not every confirmed lesson ever left unreminded.
    const kenyaDate = (d: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Nairobi", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
    const today = kenyaDate(now);
    const tomorrow = kenyaDate(new Date(now.getTime() + 86400000));

    const { data: bookings } = await supabase
      .from("bookings")
      .select("id, subject, lesson_date, start_time, student_id, tutor_id, reminded_at, status, tutors(user_id, profiles(full_name))")
      .eq("status", "confirmed")
      .is("reminded_at", null)
      .gte("lesson_date", today)
      .lte("lesson_date", tomorrow);

    let sent = 0;
    for (const b of bookings || []) {
      if (!b.lesson_date || !b.start_time) continue;
      // Lesson times are stored in Kenya time; the server runs in UTC.
      const start = new Date(`${b.lesson_date}T${String(b.start_time).slice(0, 8)}+03:00`);
      if (isNaN(start.getTime())) continue;
      // Only within the window (and not already long past).
      if (start < now || start > soon) continue;

      // Claim the booking before sending: two runs at once (a slow run overlapping the next) cannot both remind.
      const { data: claimed } = await supabase.from("bookings").update({ reminded_at: now.toISOString() })
        .eq("id", b.id).is("reminded_at", null).select("id");
      if (!claimed?.length) continue;

      const mins = Math.max(1, Math.round((start.getTime() - now.getTime()) / 60000));
      const subject = b.subject || "lesson";
      const tutorUserId = (b as any).tutors?.user_id;
      const tutorName = (b as any).tutors?.profiles?.full_name || "your tutor";

      // true when send-push took it. invoke() reports a failure in {error} rather than throwing.
      const push = (user_id: string, title: string, body: string): Promise<boolean> =>
        supabase.functions.invoke("send-push", { body: { user_id, title, body, route: "dashboard" } })
          .then(({ error }) => !error, () => false);

      const jobs: Promise<boolean>[] = [];
      if (b.student_id) jobs.push(push(b.student_id, `${subject} lesson in ${mins} min`, `Your lesson with ${tutorName} is about to start.`));
      if (tutorUserId) jobs.push(push(tutorUserId, `${subject} lesson in ${mins} min`, `Your student is waiting soon — get ready.`));
      const delivered = await Promise.all(jobs);
      if (delivered.length > 0 && !delivered.some(Boolean)) {
        // Nothing reached anyone: let go of the claim so a later run tries again.
        await supabase.from("bookings").update({ reminded_at: null }).eq("id", b.id);
        continue;
      }
      sent++;
    }

    return new Response(JSON.stringify({ reminded: sent }), {
      status: 200, headers: { "Content-Type": "application/json" },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 500 });
  }
});
