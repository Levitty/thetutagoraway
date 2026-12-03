// ============================================================================
// Other people's names and photos, never their profile rows (20261203l).
//
// The profiles table gives a signed-in user their own row, the admin every row, and the two sides of a booking
// each other's row. Everyone else is read as a card: id, name and photo, through two server functions that
// decide whose card the caller may see (an approved tutor, a reviewer, someone you have a lesson, a message or a
// class with). Each list below gets a `profiles` key of the same shape the old embedded read gave.
// ============================================================================
import { supabase } from './supabase.js';

const card = (c) => (c ? { full_name: c.full_name, avatar_url: c.avatar_url, avatar: c.avatar } : null);

/** Approved tutors' cards, keyed by tutor id and by user id. Works signed out (the tutor directory). */
export async function tutorCards() {
  const { data, error } = await supabase.rpc('tutor_cards');
  if (error) { console.error('Error fetching tutor names:', error); return { byTutor: {}, byUser: {} }; }
  const byTutor = {}; const byUser = {};
  for (const c of data || []) { byTutor[c.tutor_id] = card(c); byUser[c.user_id] = card(c); }
  return { byTutor, byUser };
}

/** Cards for these people (the server leaves out anyone the caller has no reason to see), keyed by id. */
export async function profileCards(ids) {
  const want = [...new Set((ids || []).filter(Boolean))];
  if (!want.length) return {};
  const { data, error } = await supabase.rpc('profile_cards', { p_ids: want });
  if (error) { console.error('Error fetching names:', error); return {}; }
  const out = {};
  for (const c of data || []) out[c.id] = { id: c.id, ...card(c) };
  return out;
}

// ============================================================================
// Other tutors' rows (20261203m). The tutors table gives a tutor their own row and the admin every row; everyone
// else reads tutor_directory(): named safe columns (subjects, bio, rate, rating and the like, never phone,
// documents or verification notes) of approved tutors, and of the tutors the caller has a booking with.
// ============================================================================

/** Public tutor rows. With no ids, every approved tutor (signed in or out); with ids, those the caller may see. */
export async function tutorDirectory(ids = null) {
  const args = ids ? { p_ids: [...new Set(ids.filter(Boolean))] } : {};
  if (ids && !args.p_ids.length) return [];
  const { data, error } = await supabase.rpc('tutor_directory', args);
  if (error) { console.error('Error fetching tutors:', error); return []; }
  return data || [];
}

/**
 * Give each booking a `tutors` key of the shape the old embedded read gave: the tutor's public row, with
 * `profiles` holding name, photo and (for the two sides of a booking, which profiles allows) email.
 */
export async function attachTutors(bookings) {
  const list = bookings || [];
  const rows = await tutorDirectory(list.map(b => b.tutor_id));
  const byId = Object.fromEntries(rows.map(t => [t.id, t]));
  const userIds = [...new Set(rows.map(t => t.user_id).filter(Boolean))];
  const [cards, { data: full }] = await Promise.all([
    profileCards(userIds),
    userIds.length
      ? supabase.from('profiles').select('id, full_name, avatar_url, email').in('id', userIds)
      : Promise.resolve({ data: [] }),
  ]);
  const people = { ...cards };
  for (const p of full || []) people[p.id] = { ...(people[p.id] || {}), ...p };
  return list.map(b => {
    const t = byId[b.tutor_id];
    return { ...b, tutors: t ? { ...t, profiles: people[t.user_id] || null } : null };
  });
}
