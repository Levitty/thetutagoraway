// ============================================================================
// PROGRESS STORE — Supabase cloud storage with localStorage fallback
// ============================================================================

import { supabase } from '../supabase.js';
import { nairobiDay } from './gamification.js';

const LOCAL_KEY_BASE = 'tutagora_ai_v2';
const DEBOUNCE_MS = 5000;

let saveTimeout = null;

// localStorage is namespaced per user+subject so that different subjects or
// different users on the same browser don't overwrite each other's cached
// progress (which previously all shared a single global key).
const localKey = (key) => (key ? `${LOCAL_KEY_BASE}_${key}` : LOCAL_KEY_BASE);

// Default progress state
export const defaultProgress = () => ({
  skills: {},
  diagnosed: false,
  totalXP: 0,
  currentStreak: 0,
  longestStreak: 0,
  lastPracticeDate: null,
  sessionsCompleted: 0,
  diagnosticBalances: null,
  // Active syllabus view (curricula.js): 'native' | 'cbc' | 'cambridge'.
  curriculum: 'native',
  // Student-declared class/grade (set at onboarding) — anchors the diagnostic.
  declaredGrade: null,
  // Grade the diagnostic placed the student at — a STABLE level anchor so the
  // displayed level doesn't drop to the mastery-count estimate when the ability
  // engine is briefly unreachable.
  placementGrade: null,
  // Gamification (gamification.js): daily goal tracking + unlocked badges.
  dailyXP: 0,
  dailyDate: null,
  // 'YYYY-MM-DD' for each day with any practice (last 60). Weekly goals count these.
  practiceDays: [],
  achievements: [],
  // Resume cursor for an unfinished diagnostic: the exact (shuffled) skill list,
  // the current question index, answers so far, and the current problem object —
  // enough to drop the student back on the same question after they leave.
  // null once the diagnostic is completed. See AIMastery diagnostic flow.
  diagInProgress: null,
});

// ==================== LOCAL STORAGE (FALLBACK) ====================

const saveLocal = (key, progress) => {
  try {
    localStorage.setItem(localKey(key), JSON.stringify(progress));
  } catch (e) {
    console.warn('Failed to save to localStorage:', e);
  }
};

const loadLocal = (key) => {
  try {
    const data = localStorage.getItem(localKey(key));
    // No fallback to the old single global key: that key now holds the free
    // check taken without an account, and falling back to it made every new
    // learner (a child just added, a sibling, the parent) look like they had
    // already done that check, so saving it to the account was skipped and
    // siblings could inherit each other's result. Signed-in learners' progress
    // comes from the cloud copy.
    return data ? JSON.parse(data) : null;
  } catch (e) {
    return null;
  }
};

// ==================== SUPABASE STORAGE ====================

// Reconcile cloud vs local copies so progress is never lost and, critically, a
// completed diagnostic is never downgraded to "not diagnosed". We score each
// copy (diagnosed dominates, then skills, then XP) and keep the richer one.
// The `diagInProgress.index` term breaks the mid-diagnostic tie (no skills/XP
// yet) toward whichever copy is further into the test — so a same-device reopen
// resumes at the latest question localStorage saw, not a debounced-behind cloud
// row. Its max (~40) stays far below the skills/diagnosed weights, so a finished
// diagnostic still always wins.
// `record` is the current cursor's account of the check; `answered` was its
// name before the Oct 2026 placement rewrite. A learner mid-check when that
// shipped must not have their answers scored as zero and discarded.
const diagProgressLen = (p) =>
  (p?.diagInProgress?.record?.length ?? p?.diagInProgress?.answered?.length ?? 0);

const progressScore = (p) =>
  p ? (p.diagnosed ? 1e9 : 0) + Object.keys(p.skills || {}).length * 1000 + (p.totalXP || 0) + diagProgressLen(p) : -1;

const reconcileProgress = (a, b) => {
  if (!a) return b || null;
  if (!b) return a;
  return progressScore(a) >= progressScore(b) ? a : b;
};

// `key` is the profile key (namespaces localStorage + the cloud row per learner
// and subject). `owner` is the real auth uid that OWNS the row (for the FK + RLS);
// it defaults to `key` for the account-holder case where the two are identical.
// Synchronous local read — lets the UI paint the cached copy instantly while
// the cloud copy reconciles in the background (see AIMastery load effect).
export const loadLocalProgress = (key) => loadLocal(key);

// `learnerId` (the child's id, or null for the account holder) goes with the push-back below, so a row first
// written from this path still names its child (20261203u also fills it from the profile key).
export const loadProgress = async (key, owner = key, learnerId = null) => {
  const userId = key;
  const local = loadLocal(userId);
  if (!userId) return local || defaultProgress();

  let cloud = null;
  try {
    const { data, error } = await supabase
      .from('ai_tutor_progress')
      .select('*')
      .eq('profile_key', key)
      .single();

    if (error && error.code !== 'PGRST116') {
      console.warn('Supabase load error:', error);
    }

    if (data) {
      cloud = {
        ...defaultProgress(),
        ...data.progress,
        totalXP: data.total_xp || 0,
        currentStreak: data.current_streak || 0,
        longestStreak: data.longest_streak || 0,
        lastPracticeDate: data.last_practice_date,
        diagnosed: data.diagnosed || false,
      };
    }
  } catch (e) {
    console.warn('Failed to load from Supabase:', e);
  }

  // Pick the more-complete copy; never lose a finished diagnostic to a stale
  // cloud row (the cause of the "redo the test" bug).
  const chosen = reconcileProgress(cloud, local);
  if (!chosen) return defaultProgress();

  saveLocal(userId, chosen);
  // If we trusted local over cloud (cloud missing or behind), push it back up
  // so the next device sees the finished state too.
  if (chosen !== cloud) saveProgress(key, chosen, owner, learnerId);
  return chosen;
};

export const saveProgress = async (key, progress, owner = key, learnerId = null) => {
  const userId = key;
  // Always save locally first (instant)
  saveLocal(userId, progress);

  if (!userId) return;

  // Debounce cloud saves
  if (saveTimeout) clearTimeout(saveTimeout);
  saveTimeout = setTimeout(async () => {
    try {
      const { error } = await supabase
        .from('ai_tutor_progress')
        .upsert({
          user_id: owner,
          profile_key: key,
          learner_id: learnerId,
          progress: {
            skills: progress.skills,
            diagnosticBalances: progress.diagnosticBalances,
            curriculum: progress.curriculum,
            declaredGrade: progress.declaredGrade,
            placementGrade: progress.placementGrade,
            dailyXP: progress.dailyXP,
            dailyDate: progress.dailyDate,
            practiceDays: progress.practiceDays || [],
            achievements: progress.achievements,
          },
          diagnosed: progress.diagnosed,
          total_xp: progress.totalXP || 0,
          current_streak: progress.currentStreak || 0,
          longest_streak: progress.longestStreak || 0,
          last_practice_date: progress.lastPracticeDate,
          updated_at: new Date().toISOString(),
        }, { onConflict: 'profile_key' });

      if (error) {
        console.warn('Supabase save error:', error);
      }
    } catch (e) {
      console.warn('Failed to save to Supabase:', e);
    }
  }, DEBOUNCE_MS);
};

// Force immediate save (on unmount, lesson complete, etc.)
// Returns null when the cloud copy was saved, or the error (callers that care, such as
// the guest-check claim, show it; the others carry on with the local copy).
export const forceSave = async (key, progress, owner = key, learnerId = null) => {
  const userId = key;
  saveLocal(userId, progress);
  if (!userId) return;

  if (saveTimeout) clearTimeout(saveTimeout);

  try {
    const { error } = await supabase
      .from('ai_tutor_progress')
      .upsert({
        user_id: owner,
        profile_key: key,
        learner_id: learnerId,
        progress: {
          skills: progress.skills,
          diagnosticBalances: progress.diagnosticBalances,
          curriculum: progress.curriculum,
          declaredGrade: progress.declaredGrade,
          placementGrade: progress.placementGrade,
          dailyXP: progress.dailyXP,
          dailyDate: progress.dailyDate,
          practiceDays: progress.practiceDays || [],
          achievements: progress.achievements,
          diagInProgress: progress.diagInProgress ?? null,
          lessonInProgress: progress.lessonInProgress ?? null,
        },
        diagnosed: progress.diagnosed,
        total_xp: progress.totalXP || 0,
        current_streak: progress.currentStreak || 0,
        longest_streak: progress.longestStreak || 0,
        last_practice_date: progress.lastPracticeDate,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'profile_key' });
    if (error) { console.warn('Force save failed:', error); return error; }
    return null;
  } catch (e) {
    console.warn('Force save failed:', e);
    return e;
  }
};

// ==================== STREAK TRACKING ====================

export const updateStreak = (progress) => {
  const today = nairobiDay();   // Nairobi days, as the practice log counts them (gamification.js)
  const lastDate = progress.lastPracticeDate;

  if (lastDate === today) {
    // Already practiced today, no change
    return progress;
  }

  const yesterday = nairobiDay(Date.now() - 86400000);

  let newStreak = progress.currentStreak || 0;
  if (lastDate === yesterday) {
    newStreak++; // Consecutive day
  } else if (lastDate !== today) {
    newStreak = 1; // Streak broken, restart
  }

  return {
    ...progress,
    currentStreak: newStreak,
    longestStreak: Math.max(progress.longestStreak || 0, newStreak),
    lastPracticeDate: today,
  };
};

export default {
  defaultProgress,
  loadProgress,
  saveProgress,
  forceSave,
  updateStreak,
};
