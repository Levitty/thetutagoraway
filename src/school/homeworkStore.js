// The homework doors' storage: Supabase tables (migration 20261110_school_homework.sql), service role only,
// and the same shape in memory for the local test server and the tests. See homeworkDoor.js for the calls.
const SITTING_COLS = ['id', 'homework_id', 'learner_ref', 'code', 'seed', 'version', 'items', 'answers', 'status', 'started_at', 'finished_at',
  'locked_at', 'lock_reason', 'lock_question', 'reopen_count', 'pushed_at'];
const pickCols = (s) => Object.fromEntries(SITTING_COLS.filter(k => s[k] !== undefined).map(k => [k, s[k]]));

// PostgREST returns at most 1000 rows a request whatever .limit() asks (3 Dec 2026): a class's evidence read in one
// call was cut short and a learner's state judged on part of it. Every read that can pass 1000 pages through with
// .range() over a stable order. It stops only on an empty page (3 Dec 2026, second pass): a server whose max-rows is
// set lower than PAGE returns short pages that are not the end. A row seen twice (rows written between two pages
// shift the offsets) is kept once, by id.
export const PAGE = 1000;
export async function allPages(makeQuery, page = PAGE) {
  const out = [];
  const seen = new Set();
  for (let from = 0; ; ) {
    const { data, error } = await makeQuery().range(from, from + page - 1);
    if (error) throw new Error('Not read');
    if (!data || !data.length) return out;
    for (const r of data) {
      if (r && r.id != null) { if (seen.has(r.id)) continue; seen.add(r.id); }
      out.push(r);
    }
    from += data.length;
  }
}

// The columns a corrected exam mark may change (evidenceDoor.js): the same ones updateEvidence writes.
const CORRECTABLE = ['marks', 'max_marks', 'correct', 'outcome_code', 'substrand_code', 'skill_id', 'difficulty', 'client_ts'];
/** The patch a correction writes: the correctable columns it carries, never a null client_ts over a known one. */
export const correctionOf = (r) => Object.fromEntries(CORRECTABLE.filter(k => r[k] !== undefined && !(k === 'client_ts' && r[k] == null)).map(k => [k, r[k]]));
/** True when a stored row may take this correction: it has no time, the correction has none, or it is no newer. */
export const mayCorrect = (stored, incomingTs) => {
  if (!incomingTs || !stored?.client_ts) return true;
  return Date.parse(stored.client_ts) <= Date.parse(incomingTs);
};
// The same rule in the update itself, so a newer mark written between the read and the update is not overwritten.
const notNewer = (q, incomingTs) => (incomingTs ? q.or(`client_ts.is.null,client_ts.lte.${new Date(incomingTs).toISOString()}`) : q);

export function supabaseStore(admin) {
  return {
    async getHomework(doorId, ref) {
      const { data } = await admin.from('school_homework').select('*').eq('door_id', doorId).eq('homework_ref', ref).maybeSingle();
      return data || null;
    },
    async saveHomework(row) {
      const { data, error } = await admin.from('school_homework').insert(row).select('*').single();
      if (error) throw new Error('Not saved');
      return data;
    },
    async sittingsOf(homeworkId) {
      const { data } = await admin.from('school_homework_sittings').select('*').eq('homework_id', homeworkId).order('learner_ref').limit(2000);
      return data || [];
    },
    async saveSittings(rows) {
      for (let i = 0; i < rows.length; i += 100) {
        const { error } = await admin.from('school_homework_sittings').insert(rows.slice(i, i + 100).map(pickCols));
        if (error) throw new Error('Not saved');
      }
    },
    async sittingByCode(code) {
      const { data } = await admin.from('school_homework_sittings').select('*, school_homework(*, school_doors(id, code, name, secret, active, results_url))').eq('code', code).maybeSingle();
      if (!data || !data.school_homework?.school_doors?.active) return null;
      const { school_homework: hw, ...sitting } = data;
      const { school_doors: door, ...homework } = hw;
      return { sitting, homework, door };
    },
    // Saved only over the state it was read in (3 Dec 2026): an answer and a leave arriving together let the answer's
    // save write 'started' over a fresh 'locked'. Returns false when the sitting changed meanwhile.
    async saveSitting(s, prev) {
      const { id, ...rest } = pickCols(s);
      let q = admin.from('school_homework_sittings').update({ ...rest, updated_at: new Date().toISOString() }).eq('id', id);
      if (prev && prev.updated_at) q = q.eq('updated_at', prev.updated_at);
      else if (prev && prev.status) q = q.eq('status', prev.status);
      const { data, error } = await q.select('id');
      if (error) throw new Error('Not saved');
      return (data || []).length > 0;
    },
    // One evidence row for the learner's log (response_events, migration 20261111_learner_evidence.sql). A duplicate
    // (the unique index on source, item_ref and learner) is the row already being there, which is what the log wants.
    async saveEvidence(row) {
      const { error } = await admin.from('response_events').insert(row);
      if (error && error.code !== '23505') throw new Error('Not saved');
    },
    // School exam evidence (evidenceDoor.js): what is already in the log for these items, new rows in batches, a corrected mark in place.
    async examEvidence(doorId, itemRefs) {
      const out = [];
      for (let i = 0; i < itemRefs.length; i += 100) {
        const part = itemRefs.slice(i, i + 100);
        out.push(...await allPages(() => admin.from('response_events').select('id, item_ref, learner_ref, marks, max_marks, outcome_code, substrand_code, client_ts')
          .eq('source', 'school_exam').eq('door_id', doorId).in('item_ref', part).order('id')));
      }
      return out;
    },
    // Everything the log holds for these school learners, by reference (class_rechecks, recheckDoor.js): school rows by
    // door and reference, practice rows where the learner is linked to a HOREB child. Evidence columns only.
    async learnerEvidence(doorId, refs) {
      const COLS = 'source, skill_id, cskill, outcome_code, substrand_code, correct, marks, max_marks, independent, hints_used, difficulty, item_ref, client_ts, created_at';
      const out = {};
      for (let i = 0; i < refs.length; i += 50) {
        const part = refs.slice(i, i + 50);
        const data = await allPages(() => admin.from('response_events').select(`id, learner_ref, ${COLS}`).eq('door_id', doorId).in('learner_ref', part).order('id'));
        for (const r of data) { const { learner_ref, ...row } = r; (out[learner_ref] ||= []).push(row); }
        let { data: links, error: le } = await admin.from('school_learner_links').select('learner_ref, parent_id, child_id').eq('door_id', doorId).in('learner_ref', part);
        if (le) throw new Error('Not read');
        // A learner who has left: their practice at home is no longer the old school's to read (3 Dec 2026).
        const { data: gone, error: ge } = await admin.from('school_learner_exits').select('learner_ref').eq('door_id', doorId).in('learner_ref', part);
        if (ge) throw new Error('Not read');
        const goneSet = new Set((gone || []).map(g => g.learner_ref));
        links = (links || []).filter(l => !goneSet.has(l.learner_ref));
        // A reference linked to two different children: whose practice it is cannot be known, so neither is read (3 Dec 2026).
        const pairsOf = new Map();
        for (const l of links) (pairsOf.get(l.learner_ref) || pairsOf.set(l.learner_ref, new Set()).get(l.learner_ref)).add(`${l.parent_id}|${l.child_id}`);
        links = links.filter(l => pairsOf.get(l.learner_ref).size === 1);
        const byPair = new Map((links || []).map(l => [`${l.parent_id}|${l.child_id}`, l.learner_ref]));
        const parents = [...new Set((links || []).map(l => l.parent_id))], kids = [...new Set((links || []).map(l => l.child_id))];
        if (parents.length) {
          const rows = await allPages(() => admin.from('response_events').select(`id, student_id, learner_id, ${COLS}`)
            .in('student_id', parents).in('learner_id', kids).eq('source', 'practice').order('id'));
          for (const r of rows) {
            const ref = byPair.get(`${r.student_id}|${r.learner_id}`); if (!ref) continue;
            const { student_id, learner_id, ...row } = r; (out[ref] ||= []).push(row);
          }
        }
      }
      return out;
    },
    // New exam rows. A parallel call may have written one of them first (the unique index on source, item_ref and
    // learner): the batch is then written row by row, and a row already there is CORRECTED to this mark, never
    // dropped while being counted as saved (3 Dec 2026). A row marked later than this one is left alone and counted
    // as the same (3 Dec 2026, second pass): an older mark arriving late must not overwrite a newer one.
    // Returns { inserted, updated, same }.
    async insertEvidence(rows) {
      let inserted = 0, updated = 0, same = 0;
      for (let i = 0; i < rows.length; i += 200) {
        const batch = rows.slice(i, i + 200);
        const { error } = await admin.from('response_events').insert(batch);
        if (!error) { inserted += batch.length; continue; }
        if (error.code !== '23505') throw new Error('Not saved');
        for (const r of batch) {
          const e = (await admin.from('response_events').insert(r)).error;
          if (!e) { inserted++; continue; }
          if (e.code !== '23505') throw new Error('Not saved');
          const { data, error: ue } = await notNewer(admin.from('response_events').update(correctionOf(r))
            .eq('source', r.source).eq('item_ref', r.item_ref).eq('door_id', r.door_id).eq('learner_ref', r.learner_ref).is('student_id', null), r.client_ts).select('id');
          if (ue) throw new Error('Not saved');
          if ((data || []).length) updated++; else same++;
        }
      }
      return { inserted, updated, same };
    },
    // A corrected mark in place, only over a row marked no later than it. Returns false when the row is newer.
    async updateEvidence(id, patch) {
      const { data, error } = await notNewer(admin.from('response_events').update(correctionOf(patch)).eq('id', id).eq('source', 'school_exam'), patch.client_ts).select('id');
      if (error) throw new Error('Not saved');
      return (data || []).length > 0;
    },
    // The learner home (learnerHome.js, migration 20261111_learner_home.sql).
    async homeDoor(code) {
      const { data } = await admin.from('school_doors').select('id, code, name, secret, active').eq('code', code).maybeSingle();
      return data && data.active ? data : null;
    },
    async homeSittings(doorId, ref) {
      const { data } = await admin.from('school_homework_sittings')
        .select('code, status, items, answers, started_at, finished_at, locked_at, lock_question, school_homework!inner(door_id, title, mode, due_on, created_at)')
        .eq('learner_ref', ref).eq('school_homework.door_id', doorId).order('updated_at', { ascending: false }).limit(60);
      return (data || []).map(({ school_homework: homework, ...sitting }) => ({ sitting, homework }));
    },
    async homeTries(key, sinceIso) {
      const { count } = await admin.from('school_home_attempts').select('id', { count: 'exact', head: true }).eq('try_key', key).eq('ok', false).gte('at', sinceIso);
      return count || 0;
    },
    async homeTry(key, ok) {
      await admin.from('school_home_attempts').insert({ try_key: key, ok });
      await admin.from('school_home_attempts').delete().eq('try_key', key).lt('at', new Date(Date.now() - 86400000).toISOString());
    },
    async childLink(userId, childId) {
      const { data } = await admin.from('school_learner_links').select('learner_ref, linked_at, school_doors(id, code, name, active)')
        .eq('parent_id', userId).eq('child_id', childId).order('linked_at', { ascending: false }).limit(5);
      const l = (data || []).find(x => x.school_doors?.active);
      return l ? { door: { id: l.school_doors.id, code: l.school_doors.code, name: l.school_doors.name }, learner_ref: l.learner_ref } : null;
    },
    // Learners Tuta says have left (exitDoor.js, migration 20261127_school_learner_exits.sql).
    async saveExits(doorId, rows) {
      const at = new Date().toISOString();
      for (let i = 0; i < rows.length; i += 200) {
        const { error } = await admin.from('school_learner_exits').upsert(rows.slice(i, i + 200).map(r => ({ door_id: doorId, ...r, recorded_at: at })), { onConflict: 'door_id,learner_ref' });
        if (error) throw new Error('Not saved');
      }
    },
    async clearExits(doorId, refs) {
      for (let i = 0; i < refs.length; i += 200) {
        const { error } = await admin.from('school_learner_exits').delete().eq('door_id', doorId).in('learner_ref', refs.slice(i, i + 200));
        if (error) throw new Error('Not saved');
      }
    },
    async learnerExit(doorId, ref) {
      const { data, error } = await admin.from('school_learner_exits').select('reason, left_on').eq('door_id', doorId).eq('learner_ref', ref).maybeSingle();
      if (error) throw new Error('Not read');
      return data || null;
    },
  };
}

export function memoryStore(doors = [], links = []) {
  const homework = []; const sittings = []; const tries = []; const evidence = []; const practice = []; const exits = [];
  let n = 0;
  const id = () => `00000000-0000-4000-8000-${String(++n).padStart(12, '0')}`;
  return {
    homework, sittings, tries, links, practice, exits,
    async getHomework(doorId, ref) { return homework.find(h => h.door_id === doorId && h.homework_ref === ref) || null; },
    async saveHomework(row) { const h = { id: id(), ...row }; homework.push(h); return h; },
    async sittingsOf(homeworkId) { return sittings.filter(s => s.homework_id === homeworkId).map(s => ({ ...s })).sort((a, b) => a.learner_ref.localeCompare(b.learner_ref)); },
    async saveSittings(rows) { for (const r of rows) sittings.push({ id: id(), reopen_count: 0, ...pickCols(r) }); },
    async sittingByCode(code) {
      const s = sittings.find(x => x.code === code); if (!s) return null;
      const h = homework.find(x => x.id === s.homework_id); const d = doors.find(x => x.id === h.door_id);
      return d?.active === false ? null : { sitting: { ...s }, homework: h, door: d };
    },
    async saveSitting(s) { const i = sittings.findIndex(x => x.id === s.id); if (i >= 0) sittings[i] = { ...sittings[i], ...pickCols(s) }; },
    // The evidence log in memory: the same once-only rule as the unique index.
    evidence,
    async saveEvidence(row) {
      if (evidence.some(e => e.source === row.source && e.item_ref === row.item_ref && (e.student_id || `${e.door_id}:${e.learner_ref}`) === (row.student_id || `${row.door_id}:${row.learner_ref}`))) return;
      evidence.push(row);
    },
    async examEvidence(doorId, itemRefs) { return evidence.filter(e => e.source === 'school_exam' && e.door_id === doorId && itemRefs.includes(e.item_ref)); },
    async insertEvidence(rows) {
      let inserted = 0, updated = 0, same = 0;
      for (const r of rows) {
        const e = evidence.find(x => x.source === r.source && x.item_ref === r.item_ref && !x.student_id && x.door_id === r.door_id && x.learner_ref === r.learner_ref);
        if (e) { if (mayCorrect(e, r.client_ts)) { Object.assign(e, correctionOf(r)); updated++; } else same++; continue; }
        evidence.push({ id: `ev-${evidence.length + 1}`, ...r }); inserted++;
      }
      return { inserted, updated, same };
    },
    async updateEvidence(evId, patch) {
      const e = evidence.find(x => x.id === evId);
      if (!e || !mayCorrect(e, patch.client_ts)) return false;
      Object.assign(e, correctionOf(patch)); return true;
    },
    async learnerEvidence(doorId, refs) {
      const out = {};
      for (const e of evidence) if (e.door_id === doorId && refs.includes(e.learner_ref)) (out[e.learner_ref] ||= []).push({ ...e });
      for (const l of links) if (l.door_id === doorId && refs.includes(l.learner_ref)) for (const e of practice) if (e.student_id === l.parent_id && e.learner_id === l.child_id) (out[l.learner_ref] ||= []).push({ ...e });
      return out;
    },
    async homeDoor(code) { const d = doors.find(x => x.code === code); return d && d.active !== false ? d : null; },
    async homeSittings(doorId, ref) {
      return sittings.filter(s => s.learner_ref === ref).map(s => ({ sitting: { ...s }, homework: homework.find(h => h.id === s.homework_id) }))
        .filter(x => x.homework && x.homework.door_id === doorId);
    },
    async homeTries(key, sinceIso) { return tries.filter(t => t.try_key === key && !t.ok && t.at >= sinceIso).length; },
    async homeTry(key, ok, atIso) { tries.push({ try_key: key, ok, at: atIso || new Date().toISOString() }); },
    async childLink(userId, childId) {
      const l = links.find(x => x.parent_id === userId && x.child_id === childId); const d = l && doors.find(x => x.id === l.door_id && x.active !== false);
      return d ? { door: { id: d.id, code: d.code, name: d.name }, learner_ref: l.learner_ref } : null;
    },
    async saveExits(doorId, rows) {
      for (const r of rows) { const i = exits.findIndex(x => x.door_id === doorId && x.learner_ref === r.learner_ref); const row = { door_id: doorId, ...r }; if (i >= 0) exits[i] = row; else exits.push(row); }
    },
    async clearExits(doorId, refs) { for (let i = exits.length - 1; i >= 0; i--) if (exits[i].door_id === doorId && refs.includes(exits[i].learner_ref)) exits.splice(i, 1); },
    async learnerExit(doorId, ref) { const e = exits.find(x => x.door_id === doorId && x.learner_ref === ref); return e ? { reason: e.reason, left_on: e.left_on } : null; },
  };
}
