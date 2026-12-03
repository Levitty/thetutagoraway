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
