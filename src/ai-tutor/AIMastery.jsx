// ============================================================================
// TUTAGORA AI MASTERY — Main Component
// Adaptive learning based on "The Math Academy Way" — supports multiple subjects
// ============================================================================

import { useHorebLook } from './horebLook.js';
import { AppShell, useShell } from '../shell/AppShell.jsx';
import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { SUBJECTS, SUBJECT_LIST, DEFAULT_SUBJECT, subjectsForGrade } from './subjects.js';
import { gradeNumber } from '../learner/subject.js';
import PassageCard from './PassageCard.jsx';
import { prereqsMet, getStatus, getRecommendedPath, recentMastery, findGaps, getReviews, getNextToLearn, getStats, getStrandStats, strandsInReach, weakestStrand, getGradeStats, getEstimatedGradeLevel, learnerGrade, getDiagnosticSkills as getAdaptiveDiagnosticSkills, getRemediationSkills, calculateXP, getLevel, selectReviewProblems } from './adaptiveEngine.js';
import { processReviewResult, applyImplicitCredits, calculateMemoryStrength, fluencyExpectedMs } from './spacedRepetition.js';
import { propagateCredit, withdrawMiss, getTimeWeight, processDiagnosticResults } from './diagnosticEngine.js';
import { selectQuestion, computePlacement, buildPlacementPool, nextAfterAnswer, explainPlacement, questionCap } from './placement.js';
import { HorebBot } from './HorebBot.jsx';
import { STRAND_BLOCK } from './strandBlocks.js';
import { AvatarArt, AvatarPicker, isAvatarId, avatarFor } from '../avatars/Avatars.jsx';
import { AreaModel, parseAreaProblem } from './AreaModel.jsx';
import { TeachingVisual } from './TeachingVisual.jsx';
import { questionHeadingClass } from './questionHeading.js';
import { QuestionMedia, ChoiceGrid } from './QuestionMedia.jsx';
import { computeSteps, diagnoseError, genericNudge, hintRungs } from './remediation.js';
import { shouldInterleave, pickInterleavedReview } from './interleave.js';
import { freshProblem } from './fresh.js';
import { dueRechecks, shouldServeRecheck, pickRecheck } from '../learner/recheck.js';
import { openForLearner } from './assignments.js';
import { SchoolHome } from '../school/SchoolHome.jsx';
import { defaultProgress, loadProgress, loadLocalProgress, saveProgress, forceSave, updateStreak } from './progressStore.js';
import { NATIVE, curriculaForSubject, gradeOf, strandOf, isEnrichment, bandLabel, getCurriculum } from './curricula.js';
import { gainXP, todaysXP, dailyGoalPercent, dailyGoalMet, DAILY_GOAL_XP, ACHIEVEMENTS, evaluateAchievements, getAchievement, encourage } from './gamification.js';
import { logResponse } from './telemetry.js';
import { SUPPORT, SUPPORT_LABEL, initialSupportLevel, nextSupportLevel, completionPlan, exampleSupport } from './fadedExamples.js';
import YoungLearnerLesson, { planYoungLesson } from './YoungLearnerLesson.jsx';
import BridgeLesson, { planBridgeLesson } from './BridgeLesson.jsx';
import { supabase } from '../supabase.js';
import { Icon } from './components/Icons.jsx';
import { Lottie, LOTTIE } from './components/Lottie.jsx';
import { InteractiveVisual, SKILL_VISUALS } from './InteractiveVisual.jsx';
import { checkVisualAnswer } from './content/visual.js';
import { checkAnswerMatch, normalizeMath } from './answerCheck.js';
import { readAs } from './algebraEquivalence.js';
import { maybeChoices, ownChoicesOnly, LETTERS } from './choices.js';
import { specialItemFor } from './specialItems.js';
import { BarModel } from './BarModel.jsx';
import { YoungPicture } from './YoungPicture.jsx';
import { StepsQuestion } from './StepsQuestion.jsx';
import { speak, canSpeak, stopSpeaking, questionScript } from './speech.js';
import { canPractice } from '../subscription.js';
import { canJoinClass } from './classRows.js';
import { rocketTeamsFor } from '../rocket/rocketData.js';

// How the child's typing was read ("x^9" shows as x⁹, "5*x" as 5x), so they can
// see the checker understood them before they press Check (feedback F3).
function ReadAs({ text, hidden }) {
  const shown = !hidden && readAs(text);
  if (!shown) return null;
  return <p className="mt-1.5 text-sm text-slate-500" aria-live="polite">Read as <span className="font-semibold text-slate-800">{shown}</span></p>;
}


// ==================== SMART ANSWER MATCHING ====================
// Tolerant answer grading lives in ./answerCheck.js (so it can be unit-tested).
// Normalizes math expressions so equivalent forms match:
//   "2(x) = 12"  ↔  "2x = 12"
//   "5x + 3"     ↔  "5x+3"
//   "x = -3"     ↔  "x=-3"
//   "3/4"        ↔  "3 / 4"
//   "(−2, 5)"    ↔  "(-2, 5)"  ↔  "(-2,5)"
// (Implementation in ./answerCheck.js — imported above.)

// ==================== CELEBRATIONS ====================

const CONFETTI_COLORS = ['#34d399', '#fbbf24', '#60a5fa', '#f472b6', '#a78bfa'];

// Lightweight CSS confetti (no dependencies) for celebratory moments.
const Confetti = () => (
  <div className="pointer-events-none fixed inset-0 overflow-hidden z-[60]" aria-hidden="true">
    {Array.from({ length: 28 }).map((_, i) => {
      const size = 6 + Math.random() * 6;
      return (
        <span key={i} style={{
          position: 'absolute', left: `${Math.random() * 100}%`, top: '-5%',
          width: size, height: size, borderRadius: 2,
          background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
          animation: `tg-confetti ${1.8 + Math.random() * 1.2}s linear ${Math.random() * 0.3}s forwards`,
        }} />
      );
    })}
    <style>{`@keyframes tg-confetti{to{transform:translateY(110vh) rotate(540deg);opacity:0}}`}</style>
  </div>
);

// Warm, full-screen celebration card. `item` = { type, icon, title, subtitle, xp }.
const CelebrationOverlay = ({ item, onDismiss }) => {
  if (!item) return null;
  return (
    <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-50 p-4" onClick={onDismiss}>
      <Confetti />
      <div className="bg-white border border-slate-200 shadow-xl rounded-3xl p-8 text-center max-w-sm w-full relative z-[61] text-slate-900" onClick={e => e.stopPropagation()}>
        <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center"><Icon name={item.icon} className="w-8 h-8" /></div>
        <h2 className="text-2xl font-extrabold tracking-tight mb-1">{item.title}</h2>
        {item.subtitle && <p className="text-slate-500 mb-2">{item.subtitle}</p>}
        {item.xp != null && <p className="text-emerald-600 font-bold text-lg mb-2">+{item.xp} XP</p>}
        <button onClick={onDismiss} className="mt-3 w-full bg-amber-400 hover:bg-amber-300 text-slate-900 rounded-xl px-8 py-3 font-bold transition-colors">Continue</button>
      </div>
    </div>
  );
};

// ==================== MAIN COMPONENT ====================

// guest: run without an account (the free check on the public site). Progress
// stays on this device. autoStartGrade skips the welcome screen and starts the
// check at that grade; onDiagnosed(progress) replaces the usual "home" view when
// the check finishes.
// The strand palette is shared with the teacher's board — see strandBlocks.js.

export function AIMastery({ onBack, userId, studentName, onFindTutor, profileAvatar = null, subscription = null, onPaywall, lockedLearner = null, guest = false, autoStartGrade = null, autoStartCurriculum = null, onDiagnosed = null, autoStartSkill = null, autoStartLearnerId = null, onRocket = null, section = null }) {
  useHorebLook();
  const shellCtx = useShell();
  const [subjectId, setSubjectId] = useState(DEFAULT_SUBJECT); // default subject; switch via header. null = picker
  const [progress, setProgress] = useState(defaultProgress);
  const [view, setView] = useState('loading');
  const [loading, setLoading] = useState(true);

  // Current subject data (derived)
  const sub = subjectId ? SUBJECTS[subjectId] : null;
  const SKILLS = sub?.skills || {};
  const SKILL_COUNT = sub?.skillCount || 0;
  const STRANDS = sub?.strands || [];
  const getPostRequisites = sub?.getPostReqs || (() => []);
  const generateProblem = sub?.generate || (() => null);
  const generateWorkedExample = sub?.generateExample || (() => null);
  const getKpCount = sub?.kpCount || (() => 1);

  // Active syllabus view (CBC/CBE, Cambridge, or native). Persisted per subject
  // inside progress so it survives reloads / other devices.
  const curriculum = progress.curriculum || NATIVE;
  const curriculaOptions = useMemo(() => curriculaForSubject(sub), [sub]);
  // The parent or learner must pick the school's curriculum; there is no
  // "Default" to fall back on. NATIVE stays in the registry only because older
  // saved progress may still hold it. Subjects with no curriculum views
  // (only native) skip the question.
  const choosableCurricula = curriculaOptions.filter(c => c.id !== NATIVE);
  const curriculumChosen = choosableCurricula.length === 0 || (curriculum !== NATIVE && choosableCurricula.some(c => c.id === curriculum));

  // Engine context — passed to adaptive/spaced/diagnostic engines.
  // We derive the full prerequisite/post-requisite CHAIN walkers from the
  // subject's own graph. Without these, the engines silently fell back to the
  // math chains, so credit propagation / implicit review / gap detection did
  // nothing for non-math subjects (Cambridge/SAT). Now every subject gets real graph
  // propagation against its OWN skill ids.
  const ctx = useMemo(() => {
    if (!sub) return null;
    const skills = sub.skills;
    const postReqs = sub.getPostReqs || (() => []);
    const getPreChain = (id, visited = new Set()) => {
      if (visited.has(id)) return [];
      visited.add(id);
      const s = skills[id];
      if (!s) return [];
      const chain = [...(s.prerequisites || [])];
      for (const p of (s.prerequisites || [])) chain.push(...getPreChain(p, visited));
      return [...new Set(chain)];
    };
    const getPostChain = (id, visited = new Set()) => {
      if (visited.has(id)) return [];
      visited.add(id);
      const posts = (postReqs(id) || []).map(p => (p && p.id) ? p.id : p);
      const chain = [...posts];
      for (const pid of posts) chain.push(...getPostChain(pid, visited));
      return [...new Set(chain)];
    };
    return { skills, getPostReqs: sub.getPostReqs, getPreChain, getPostChain, curriculum };
  }, [sub, curriculum]);

  // Per-child HOREB: a parent account can run the engine for each of their
  // children separately. activeLearner === null means the account holder
  // practises; a child means that child's own namespaced progress (its own
  // profile key + cloud row), still owned by the parent uid for RLS.
  // In student mode (a device handed to one child) the learner is fixed and the
  // switcher is hidden: a child can't practise as a sibling or the parent.
  const [learners, setLearners] = useState([]);
  const [activeLearner, setActiveLearner] = useState(lockedLearner);
  useEffect(() => {
    if (!userId) { setLearners([]); return; }
    supabase.from('children').select('id, name, grade, avatar').eq('parent_id', userId).order('created_at')
      .then(({ data }) => setLearners(data || []));
  }, [userId]);
  const learnerBase = activeLearner ? `${userId}_c${activeLearner.id}` : userId;
  // Rocket Challenge seats on this account (empty until the migration runs).
  const [rocketSeats, setRocketSeats] = useState([]);
  useEffect(() => { if (onRocket && userId) rocketTeamsFor(userId).then(setRocketSeats); }, [userId, !!onRocket]);
  const rocketSeat = rocketSeats.find(r => (activeLearner ? r.child_id === activeLearner.id : !r.child_id)) || (activeLearner ? null : rocketSeats[0]) || null;

  const learnerId = activeLearner?.id || null;

  // The figure a learner picked for themselves. Changeable from inside HOREB
  // because the only other place to set one is the sign-up sheet: an account
  // made before the picker existed had no figure and no way to get one, which
  // is why the avatars were nowhere to be seen on screen.
  const [ownAvatar, setOwnAvatar] = useState(profileAvatar);
  useEffect(() => { setOwnAvatar(profileAvatar); }, [profileAvatar]);
  const [pickingAvatar, setPickingAvatar] = useState(false);
  const saveAvatar = useCallback((id) => {
    if (!isAvatarId(id)) return;
    setPickingAvatar(false);
    // Local first, then the row: the figure changes under the child's finger
    // whether or not the write lands (a family tablet signs in as the device,
    // so the children row may not be writable from here).
    if (activeLearner) {
      setActiveLearner(l => (l ? { ...l, avatar: id } : l));
      setLearners(ls => ls.map(l => (l.id === activeLearner.id ? { ...l, avatar: id } : l)));
      if (userId) supabase.from('children').update({ avatar: id }).eq('id', activeLearner.id).eq('parent_id', userId).then(() => {}, () => {});
    } else {
      setOwnAvatar(id);
      if (userId) supabase.from('profiles').update({ avatar: id }).eq('id', userId).then(() => {}, () => {});
    }
  }, [activeLearner, userId]);
  const keyFor = useCallback(
    (subj) => (subj === 'math' ? learnerBase : `${learnerBase}_${subj}`),
    [learnerBase],
  );

  // Lesson / Practice state
  const [activeSkill, setActiveSkill] = useState(null);
  const [problem, setProblem] = useState(null);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [session, setSession] = useState({ correct: 0, total: 0, streak: 0, startTime: null });
  // Interleaved review interlude inside a lesson (Rohrer): { skillId, name } | null.
  const [interleave, setInterleave] = useState(null);
  const interleaveCountRef = useRef(0);
  // Scheduled re-checks of mastered skills (learner-model.md, Re-checks): the skills due now from this learner's
  // evidence log, and how many this lesson has served. Best effort: no rows, no re-checks, practice unchanged.
  const dueRecheckRef = useRef([]);
  const recheckServedRef = useRef([]);
  // The questions shown in this sitting (F14); a new lesson starts a new sitting.
  const sittingSeenRef = useRef(new Set());
  useEffect(() => {
    dueRecheckRef.current = [];
    if (!userId || guest || !subjectId) return undefined;
    let live = true;
    const since = new Date(Date.now() - 200 * 86400000).toISOString();
    let q = supabase.from('response_events')
      .select('skill_id, cskill, created_at, client_ts, correct, marks, max_marks, independent, hints_used, difficulty, item_ref, source')
      .eq('student_id', userId).eq('subject', subjectId).gte('created_at', since).order('created_at', { ascending: false }).limit(2000);
    q = learnerId ? q.eq('learner_id', learnerId) : q.is('learner_id', null);
    q.then(({ data, error }) => { if (live && !error && Array.isArray(data)) dueRecheckRef.current = dueRechecks(data); }, () => {});
    return () => { live = false; };
  }, [userId, learnerId, subjectId, guest]);
  const [kpIndex, setKpIndex] = useState(0);
  // Ref mirror so problem generation always reads the CURRENT knowledge-point,
  // even when nextProblem() runs synchronously right after finalizeResult().
  const kpIndexRef = useRef(0);
  const [showWorkedExample, setShowWorkedExample] = useState(true);
  const [lessonFailCount, setLessonFailCount] = useState(0);
  // CPA modality: 'abstract' (symbols) by default; escalates to 'concrete'
  // (manipulatives / pictures) when the student struggles with a skill.
  const [modalityLevel, setModalityLevel] = useState('abstract');
  const [visualAnswer, setVisualAnswer] = useState(null);

  // Diagnostic state (adaptive: running evidence + a moving focus grade, not a fixed list)
  // `record` is the settled verdict per skill: [{ id, grade, strand, correct,
  // skipped }]. Every placement decision derives from it, so a resumed check
  // needs nothing else. A confirmation question updates its skill's entry in
  // place rather than adding one — one skill, one verdict.
  const [diagState, setDiagState] = useState({ record: [], balances: {}, startTimes: {}, current: null, pending: null, asked: 0 });
  // Snapshots of each answered question so "Previous" can step back and rollback
  // the evidence (in-session only — not restored across a reload/resume).
  const [diagHistory, setDiagHistory] = useState([]);

  // Review state
  const [reviewProblems, setReviewProblems] = useState([]);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [reviewTimer, setReviewTimer] = useState(0);
  const [reviewTimerActive, setReviewTimerActive] = useState(false);

  // UI state
  const [expanded, setExpanded] = useState(null);
  const [activeTab, setActiveTab] = useState(section && ['overview', 'path', 'skills', 'stats', 'awards'].includes(section) ? section : 'overview');
  // The dashboard's "Find a skill" box. It filters the Skills tab rather than
  // decorating the header: a search field that does nothing is worse than no
  // search field, because it invites a child to type and then ignores them.
  const [skillQuery, setSkillQuery] = useState('');
  const [remediationSkills, setRemediationSkills] = useState(null);
  // Celebration queue: skill mastery, level-ups, achievements, daily goal.
  const [celebrations, setCelebrations] = useState([]);

  // Layered hints + tooltips state
  const [attemptCount, setAttemptCount] = useState(0);
  const [hintLevel, setHintLevel] = useState(0); // 0=none, 1=hint, 2=partial steps, 3=full reveal
  const [selfPick, setSelfPick] = useState(null); // the step the child named in "Teach it back"
  const [struckChoices, setStruckChoices] = useState([]); // four-choice options already tried and wrong
  const [wrongInfo, setWrongInfo] = useState(null); // { answer, diagnosis } | { needNumber:true } — feedback on the last wrong try
  // "GPS brain" (Skycak): reaching for help before trying means you never build
  // the internal map. The worked example is the map — shown first. During
  // practice, help is roadside assistance: it appears once the child has sat
  // with the problem (or after any attempt), never as a reflex tap.
  const HINT_UNLOCK_MS = 20000;
  const [hintUnlocked, setHintUnlocked] = useState(false);

  // Faded worked examples (Renkl completion problems). `scaffoldLevel` is the
  // live support level (0 guided … 3 solo); the ref mirrors it for the
  // synchronous finalize path. `answeredLevel` freezes the level the current
  // problem was ANSWERED at (for the post-answer self-explanation card), and
  // `scaffoldableRef` records whether this problem could be scaffolded at all
  // — the mastery guard only bites when support was actually on offer.
  const [scaffoldLevel, setScaffoldLevel] = useState(SUPPORT.SOLO);
  const scaffoldRef = useRef(SUPPORT.SOLO);
  const scaffoldableRef = useRef(false);
  const [answeredLevel, setAnsweredLevel] = useState(null);
  const [selfExplainOpen, setSelfExplainOpen] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState(null);
  const [expandedWhySteps, setExpandedWhySteps] = useState({});
  const [conceptsExpanded, setConceptsExpanded] = useState(true);

  // Python "brain" overlay — richer measurement when the engine is reachable.
  // Falls back silently to the JS engine when it isn't (e.g. in production).

  // Per-problem timer for telemetry (reset whenever the problem changes).
  const problemStartRef = useRef(Date.now());
  useEffect(() => { problemStartRef.current = Date.now(); }, [problem]);
  useEffect(() => {
    setHintUnlocked(false);
    if (!problem) return undefined;
    const t = setTimeout(() => setHintUnlocked(true), HINT_UNLOCK_MS);
    return () => clearTimeout(t);
  }, [problem]);

  // Join-a-class affordance (student enrolls with a teacher's code).
  const [showJoin, setShowJoin] = useState(false);
  const [joinCode, setJoinCode] = useState('');
  const [joinStatus, setJoinStatus] = useState(null); // null | 'joining' | 'ok' | error string
  const [schoolHomeTick, setSchoolHomeTick] = useState(0); // a new link: the school homework section asks again

  const joinAllowed = canJoinClass({ userId, guest, activeLearner });
  // A parent's child cannot join a class, but can be linked to their school with
  // the code on the slip the school sends home (school practice, 2 Nov 2026).
  const linkAllowed = !!(userId && !guest && activeLearner);
  const joinClass = async () => {
    const code = joinCode.trim();
    if (!code || !(joinAllowed || linkAllowed)) return;
    setJoinStatus('joining');
    if (linkAllowed) {
      const { data, error } = await supabase.rpc('link_school_learner', { p_child: activeLearner.id, p_code: code });
      if (error || !data?.success) { setJoinStatus(data?.error || 'Could not link. Check the code on the slip.'); return; }
      setJoinStatus('ok');
      setJoinCode('');
      loadAssignments();
      setSchoolHomeTick(t => t + 1);
      setTimeout(() => { setShowJoin(false); setJoinStatus(null); }, 1800);
      return;
    }
    const { data: joined, error } = await supabase.rpc('join_class', { p_code: code });
    if (error) {
      setJoinStatus(error.message || 'Could not join');
    } else if (!joined) {
      // A wrong code comes back empty (the server counts wrong codes: 10 an hour), not as an error.
      setJoinStatus('Invalid class code');
    } else {
      setJoinStatus('ok');
      setJoinCode('');
      loadAssignments();
      setTimeout(() => { setShowJoin(false); setJoinStatus(null); }, 1800);
    }
  };

  // Work a teacher has set. RLS returns only the assignments for classes this
  // learner is in, and since 28 Oct only those set for the whole class or
  // naming this learner. openForLearner applies the same rule again below, so
  // the screen is right even before that migration has been run.
  //
  // A child practising as themselves on their own account is the only one this
  // can apply to: a parent's roster child has no auth user of their own, so
  // they cannot be in a class. Skipping the query for them keeps a guaranteed
  // 404 off the dashboard's load path.
  const [assignments, setAssignments] = useState([]);
  const loadAssignments = useCallback(() => {
    // A parent's child: the practice their school set from its exam results,
    // once the parent has linked them with the school's code. Same shape as an
    // assignment (title, skill_ids, due_on), plus the school's name.
    if (userId && !guest && activeLearner) {
      supabase.rpc('my_school_practice', { p_child: activeLearner.id })
        .then(({ data, error }) => setAssignments(error ? [] : (data || [])))
        .then(undefined, () => setAssignments([]));
      return;
    }
    if (!userId || guest || activeLearner) { setAssignments([]); return; }
    const cols = 'id, class_id, title, skill_ids, due_on';
    // student_ids arrives with the 28 Oct migration; without it every
    // assignment is whole-class, so read what there is.
    supabase.from('assignments').select(`${cols}, student_ids`)
      .then(({ data, error }) => {
        if (!error) { setAssignments(data || []); return; }
        return supabase.from('assignments').select(cols)
          .then(({ data: d2, error: e2 }) => setAssignments(e2 ? [] : (d2 || [])));
      })
      .then(undefined, () => setAssignments([]));
  }, [userId, guest, activeLearner]);
  useEffect(() => { loadAssignments(); }, [loadAssignments]);

  // ==================== INLINE COMPONENTS ====================

  // TermTooltip: renders text with tappable variable definitions
  const TermTooltip = ({ text, definitions }) => {
    if (!definitions || Object.keys(definitions).length === 0) return <span>{text}</span>;
    // Build regex from definition keys, longest first to avoid partial matches
    const terms = Object.keys(definitions).sort((a, b) => b.length - a.length);
    const escaped = terms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
    const parts = text.split(regex);
    return (
      <span>
        {parts.map((part, i) => {
          const matchKey = terms.find(t => t.toLowerCase() === part.toLowerCase());
          if (matchKey) {
            const isActive = activeTooltip === `${matchKey}-${i}`;
            return (
              <span key={i} className="relative inline-block">
                <button
                  onClick={(e) => { e.stopPropagation(); setActiveTooltip(isActive ? null : `${matchKey}-${i}`); }}
                  className="border-b border-dotted border-emerald-400/60 text-emerald-300 hover:text-emerald-200 cursor-help transition-colors"
                >{part}</button>
                {isActive && (
                  <span className="absolute left-0 top-full mt-1 z-50 w-64 p-3 bg-slate-700 border border-emerald-500/30 rounded-lg shadow-xl text-sm text-slate-200 font-normal leading-relaxed" style={{ whiteSpace: 'normal' }}>
                    <span className="font-bold text-emerald-400">{matchKey}:</span> {definitions[matchKey]}
                    <span className="absolute -top-1 left-4 w-2 h-2 bg-slate-700 border-l border-t border-emerald-500/30 rotate-45" />
                  </span>
                )}
              </span>
            );
          }
          return <span key={i}>{part}</span>;
        })}
      </span>
    );
  };

  // ConceptIntro: shows expandable "What you need to know" block
  const ConceptIntro = ({ definitions }) => {
    if (!definitions || Object.keys(definitions).length === 0) return null;
    const entries = Object.entries(definitions);
    return (
      <div className="bg-slate-800/50 border border-slate-700 rounded-xl mb-4 overflow-hidden">
        <button onClick={() => setConceptsExpanded(!conceptsExpanded)} className="w-full px-5 py-3 flex items-center justify-between text-left">
          <span className="flex items-center gap-2 text-amber-400 text-sm font-semibold">
            <Icon name="book" className="w-4 h-4" />
            What you need to know
          </span>
          <span className="text-slate-500 text-xs">{conceptsExpanded ? 'Hide' : 'Show'}</span>
        </button>
        {conceptsExpanded && (
          <div className="px-5 pb-4 space-y-2">
            {entries.map(([term, def]) => (
              <div key={term} className="flex gap-2 text-sm">
                <span className="text-emerald-400 font-bold min-w-fit whitespace-nowrap">{term}:</span>
                <span className="text-slate-300">{def}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  // ==================== LOAD PROGRESS ====================

  // When subject changes, load that subject's progress
  useEffect(() => {
    if (!subjectId) { setLoading(false); setView('subject-picker'); return; }
    if (!userId && !guest) return; // transient auth gap — don't reload with no user / clobber state
    let cancelled = false;
    const storageKey = keyFor(subjectId);

    // Apply a loaded progress object: resume an in-progress diagnostic, or pick
    // the entry view. Shared by the instant local paint and the cloud path.
    const apply = (p) => {
      setProgress(p);

      // Resume an unfinished diagnostic exactly where the student left off — the
      // same current question, all evidence so far, and the focus grade. The
      // candidate pool is the full skill list, rebuilt fresh from the subject.
      const dip = p.diagInProgress;
      // v5 is the per-sub-strand sweep. An older cursor's records carry no
      // sub-strand, so it is dropped and the check simply starts again.
      if (!p.diagnosed && dip && dip.subjectId === subjectId && dip.currentId && dip.v === 5 && Array.isArray(dip.record)) {
        try {
          const found = buildPlacementPool(ctx?.skills || {}, p.curriculum || NATIVE).find(s => s.id === dip.currentId);
          if (!found) throw new Error('current skill not found');
          const cur = { ...found, ...(dip.currentProbeFor ? { probeFor: dip.currentProbeFor } : {}), ...(dip.currentHunt ? { hunt: true } : {}) };
          setDiagState({ record: dip.record, balances: dip.balances || {}, startTimes: { [cur.id]: Date.now() }, current: cur, pending: dip.pending || null, asked: dip.asked ?? dip.record.length });
          setDiagHistory([]); // snapshots aren't persisted; can't step back past a reload
          setProblem(dip.problem || ownChoicesOnly(generateProblem(cur.id)));
          setAnswer(''); setVisualAnswer(null); setFeedback(null);
          setView('diagnostic');
          setLoading(false);
          return;
        } catch { /* corrupt cursor — fall through to the normal entry view */ }
      }

      // Resume an in-progress LESSON at the same point. Leaving mid-skill — a web
      // refresh, or the native app being backgrounded/killed — used to drop the
      // learner back to the start (the "3/6, come back, start over" bug). The
      // diagnostic already saved a cursor; regular lessons never did. Restores
      // the mastery count, the knowledge-point position and the support level;
      // serves a fresh problem rather than reviving the exact one on screen.
      const lip = p.lessonInProgress;
      if (p.diagnosed && lip && lip.skillId && SKILLS[lip.skillId] && ctx?.skills?.[lip.skillId] && (lip.session?.total > 0)) {
        try {
          setActiveSkill(lip.skillId);
          setSession(lip.session);
          setKpIndex(lip.kpIndex || 0); kpIndexRef.current = lip.kpIndex || 0;
          setModalityLevel(lip.modalityLevel || 'abstract');
          if (lip.scaffoldLevel != null) { scaffoldRef.current = lip.scaffoldLevel; setScaffoldLevel(lip.scaffoldLevel); }
          setShowWorkedExample(false);
          setProblem(serveLessonProblem(lip.skillId, lip.modalityLevel || 'abstract'));
          setAnswer(''); setVisualAnswer(null); setFeedback(null); setAttemptCount(0); setHintLevel(0);
          setView(prev => (prev === 'diagnostic' || prev === 'review' || prev === 'review-complete') ? prev : 'lesson');
          setLoading(false);
          return;
        } catch { /* corrupt cursor — fall through to the normal entry view */ }
      }

      // Only (re)set the entry view on a genuine load. If this effect re-fires
      // while the student is mid-activity (e.g. an auth token refresh briefly
      // changes userId), NEVER yank them out of an in-progress diagnostic,
      // lesson, or review — that was sending them back to the welcome screen.
      setView(prev =>
        (prev === 'diagnostic' || prev === 'lesson' || prev === 'review' || prev === 'review-complete' || prev === 'welcome')
          ? prev
          : (p.diagnosed ? 'home' : 'welcome'));
      setLoading(false);
    };

    // Fast path: a returning learner already has a local copy. Paint it at once
    // so the screen never waits on the network, then reconcile the cloud copy in
    // the background and adopt it only if the learner is still on the landing
    // view (never yank them out of an activity they've since started).
    const local = loadLocalProgress(storageKey);
    if (local) {
      apply(local);
      loadProgress(storageKey, userId, learnerId).then(merged => {
        if (cancelled || !merged || merged === local) return;
        setProgress(merged);
        setView(prev => prev === 'welcome' && merged.diagnosed ? 'home'
                       : prev === 'home' && !merged.diagnosed ? 'welcome' : prev);
      }).catch(() => { /* offline — local stands */ });
      return () => { cancelled = true; };
    }

    // First run on this device: there is nothing to show but the loader.
    //
    // The catch is the whole point. There is no local copy to fall back on
    // here, so if the cloud read throws — a dead connection, a DNS failure, a
    // cert error on a school network — apply() is never reached, `loading`
    // stays true, and the learner sits on the HOREB splash for ever with no
    // way forward. The fast path above has always handled this; this one did
    // not, and it is the path a child takes on their FIRST run on a shared
    // tablet, which is precisely where the connection is least reliable.
    // Start them on an empty progress instead: the diagnostic can run offline,
    // and the cloud copy is adopted on the next load that reaches it.
    setLoading(true);
    (async () => {
      let p;
      try {
        p = await loadProgress(storageKey, userId, learnerId);
      } catch (e) {
        console.warn('Could not load progress; starting offline.', e);
        p = defaultProgress();
      }
      if (cancelled) return;
      apply(p || defaultProgress());
    })();
    return () => { cancelled = true; };
  }, [userId, subjectId, learnerBase, keyFor, learnerId]);

  // Auto-save on progress change
  useEffect(() => {
    if (!loading && subjectId) {
      saveProgress(keyFor(subjectId), progress, userId, learnerId);
    }
  }, [progress, userId, loading, subjectId, keyFor, learnerId]);

  // Save an in-progress lesson cursor as the learner advances, so leaving
  // mid-skill and returning resumes at the same point (see the resume branch
  // in the load effect). Only once they've actually answered something.
  useEffect(() => {
    if (loading || !subjectId) return;
    if (view === 'lesson' && activeSkill && session.total > 0) {
      setProgress(p => ({ ...p, lessonInProgress: { skillId: activeSkill, session, kpIndex, modalityLevel, scaffoldLevel } }));
    }
  }, [view, activeSkill, session, kpIndex, modalityLevel, scaffoldLevel, loading, subjectId]);

  // Keep a ref of the latest state so the unmount/back handlers flush the most
  // recent progress instead of a stale snapshot captured at first render.
  const latestRef = useRef({ progress, loading, subjectId, userId, learnerBase, learnerId });
  useEffect(() => {
    latestRef.current = { progress, loading, subjectId, userId, learnerBase, learnerId };
  });

  // Flush the latest progress to the cloud immediately (used on exit).
  const flushSave = useCallback(() => {
    const { progress, loading, subjectId, userId, learnerBase, learnerId } = latestRef.current;
    if (loading || !subjectId) return;
    const storageKey = subjectId === 'math' ? learnerBase : `${learnerBase}_${subjectId}`;
    forceSave(storageKey, progress, userId, learnerId);
  }, []);

  // Save on unmount (e.g. navigating away from the tutor)
  useEffect(() => {
    return () => { flushSave(); };
  }, [flushSave]);


  // Detect level-ups, newly-unlocked achievements and daily-goal hits, and queue
  // a warm celebration for each. The first run after load seeds the baseline
  // silently so we never replay past wins when a learner re-opens the tutor.
  const gamifyRef = useRef({ init: false, level: 0, dailyDoneDate: null });
  useEffect(() => {
    if (loading || !subjectId || !ctx) return;
    const lvl = getLevel(progress.totalXP || 0).level;
    const st = getStats(progress, ctx);
    const strandsComplete = getStrandStats(progress, ctx).filter(s => s.total > 0 && s.mastered === s.total).length;
    const snapshot = { progress, mastered: st.mastered, total: st.total, level: lvl, streak: progress.currentStreak || 0, strandsComplete };
    const unlocked = evaluateAchievements(snapshot);
    const stored = progress.achievements || [];
    const newly = unlocked.filter(id => !stored.includes(id));
    const goalMet = dailyGoalMet(progress);

    if (!gamifyRef.current.init) {
      gamifyRef.current = { init: true, level: lvl, dailyDoneDate: goalMet ? progress.dailyDate : null };
      if (newly.length) setProgress(p => ({ ...p, achievements: Array.from(new Set([...(p.achievements || []), ...unlocked])) }));
      return;
    }

    const queue = [];
    if (lvl > gamifyRef.current.level) {
      queue.push({ type: 'levelup', icon: 'trend', title: `Level ${lvl}!`, subtitle: encourage('levelup') });
    }
    for (const id of newly) {
      const a = getAchievement(id);
      if (a) queue.push({ type: 'achievement', icon: a.icon, title: a.name, subtitle: a.desc });
    }
    if (goalMet && gamifyRef.current.dailyDoneDate !== progress.dailyDate) {
      gamifyRef.current.dailyDoneDate = progress.dailyDate;
      queue.push({ type: 'dailygoal', icon: 'target', title: 'Daily goal reached!', subtitle: encourage('dailygoal') });
    }
    gamifyRef.current.level = lvl;
    if (newly.length) setProgress(p => ({ ...p, achievements: Array.from(new Set([...(p.achievements || []), ...newly])) }));
    if (queue.length) setCelebrations(q => [...q, ...queue]);
  }, [progress.totalXP, progress.skills, progress.dailyXP, loading, subjectId, ctx]);

  // Review timer
  useEffect(() => {
    let interval;
    if (reviewTimerActive) {
      interval = setInterval(() => setReviewTimer(t => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [reviewTimerActive]);

  // ==================== DIAGNOSTIC ====================

  // Adaptive, grade-anchored diagnostic. Instead of marching a fixed list, we
  // start the focus at the student's declared grade and move it — UP when they
  // clear a grade, DOWN when they fail one — until the frontier between what they
  // know and don't is bracketed. Credit propagation means each answer also tells
  // us about that skill's prerequisites/post-requisites, so we don't re-measure
  // what the graph already implies and spend questions where we're still unsure
  // (within a grade, we ask the least-certain skill first). The test ends as soon
  // as the level is pinned down — short for a clear-cut student, longer when the
  // picture is mixed — the "infer from structure, measure only the gaps" idea.
  // Simulated with virtual children (scripts/simulate-check.mjs): at 8 with no
  // confirmation, 14% of parents were told about a "missing step" the child
  // actually had, from one careless slip. Confirming each wrong answer with a
  // second question and asking at least 12 cut that to 1%.
  // The candidate pool. Which question comes next, when to stop and the final
  // grade all live in placement.js — see its header for why the declared grade
  // is a ceiling rather than a starting rung.
  // Read through the learner's OWN curriculum: a CBC child is swept against the
  // CBC design, one question per sub-strand of their grade, and never asked a
  // topic the design leaves out.
  const diagPool = () => buildPlacementPool(ctx?.skills || {}, curriculum);

  // Snapshot the live diagnostic so a browser close/reload resumes the exact
  // question — answers so far, running evidence, focus grade, and the current
  // problem. Stored in `progress` (localStorage instantly + cloud on save). The
  // candidate pool is the full skill list, rebuilt on resume rather than stored.
  const diagCursor = (record, balances, current, prob, extra = {}) =>
    ({ subjectId, v: 5, record, balances, currentId: current?.id, currentProbeFor: current?.probeFor || null, currentHunt: !!current?.hunt, problem: prob,
       pending: extra.pending || null, asked: extra.asked ?? record.length });

  const startDiagnostic = () => {
    const pool = diagPool();
    const declared = progress.declaredGrade; // required before starting
    const first = selectQuestion([], declared, pool) || pool[0];
    const firstProblem = ownChoicesOnly(generateProblem(first?.id));
    setDiagState({ record: [], balances: {}, startTimes: { [first?.id]: Date.now() }, current: first, pending: null, asked: 0 });
    setDiagHistory([]);
    setProblem(firstProblem);
    setProgress(p => ({ ...p, diagInProgress: diagCursor([], {}, first, firstProblem) }));
    setAnswer('');
    setVisualAnswer(null);
    setFeedback(null);
    setView('diagnostic');
  };

  // Step back to the previous diagnostic question, rolling the evidence back to
  // exactly what it was before that question was answered.
  // Questions the child went back to: answering one again is a second try that has seen its first marking (3 Dec 2026).
  const diagRedoRef = useRef(new WeakSet());
  const diagBack = () => {
    if (!diagHistory.length) return;
    const prev = diagHistory[diagHistory.length - 1];
    if (prev.problem && typeof prev.problem === 'object') diagRedoRef.current.add(prev.problem);
    setDiagHistory(diagHistory.slice(0, -1));
    setDiagState(prev.state);
    setProblem(prev.problem);
    setAnswer('');
    setVisualAnswer(null);
    setFeedback(null);
    const s = prev.state;
    setProgress(p => ({ ...p, diagInProgress: diagCursor(s.record, s.balances, s.current, prev.problem, { pending: s.pending, asked: s.asked }) }));
  };

  const handleDiagnosticAnswer = (opts = {}) => {
    // "I haven't learned this yet" — an honest signal, not a wrong answer. It
    // counts as not-known for placement (that's exactly what we need to learn)
    // without forcing the child to guess or type junk.
    const skip = opts.skip === true;
    // Allow either a typed answer or an interactive-visual answer (number line etc.)
    const hasVisualAnswer = problem?.visual && visualAnswer != null;
    if (!skip && !answer.trim() && !hasVisualAnswer) return;
    const { record, balances, startTimes, current, pending = null } = diagState;
    const asked = diagState.asked ?? record.length;
    const skill = current;
    if (!skill) return;
    // Remember this question so "Previous" can return to it and undo its evidence.
    setDiagHistory(h => [...h, { state: diagState, problem }]);
    const timeTaken = Date.now() - (startTimes[skill.id] || Date.now());
    const timeWeight = getTimeWeight(timeTaken);

    const correct = skip ? false : hasVisualAnswer
      ? checkVisualAnswer(visualAnswer, problem.visual)
      : checkAnswerMatch(answer, problem);

    // How sure the running evidence already was about this skill, BEFORE the
    // answer — the calibration signal to mine across learners later (idea #2).
    const priorConfidence = Math.abs(balances[skill.id] || 0);

    // A wrong answer is confirmed with one more question on the same skill
    // before it counts as a gap: right the second time means the first was a
    // slip, so the evidence is rebuilt from before it as a right answer.
    const isConfirm = !!pending && pending.id === skill.id;
    let newBalances, newRecord, newPending = null;
    if (isConfirm) {
      if (correct) {
        // The first answer was a slip. Rebuild the evidence from before it and
        // flip this skill's verdict to right — one skill still holds one verdict.
        newBalances = propagateCredit(pending.balances, skill.id, true, timeWeight, ctx);
        newRecord = pending.record.map(r => r.id === skill.id
          ? { ...r, correct: true, confirmed: true } : r);
        if (!newRecord.some(r => r.id === skill.id)) {
          newRecord = [...newRecord, { id: skill.id, grade: skill.grade, strand: skill.strand, unit: skill.unit, probeFor: skill.probeFor, ...(skill.hunt ? { hunt: true } : {}), correct: true, confirmed: true }];
        }
      } else {
        // Wrong twice: the gap is real. Leave the verdict standing.
        newBalances = balances;
        newRecord = record.map(r => r.id === skill.id ? { ...r, confirmed: true } : r);
      }
    } else if (record.some(r => r.id === skill.id)) {
      // A final ask on the missing step about to be named (placement.js,
      // nextToSettle). Right now: the miss was a slip twice over, and its
      // evidence is taken back. Wrong again: the gap stands, and is said.
      const prior = record.find(r => r.id === skill.id);
      if (correct) {
        newBalances = propagateCredit(withdrawMiss(balances, skill.id, prior.w ?? 1, ctx), skill.id, true, timeWeight, ctx);
        newRecord = record.map(r => r.id === skill.id ? { ...r, correct: true, settled: true } : r);
      } else {
        newBalances = balances;
        newRecord = record.map(r => r.id === skill.id ? { ...r, settled: true, ...(skip ? { skipped: true } : {}) } : r);
      }
    } else {
      newBalances = propagateCredit(balances, skill.id, correct, timeWeight, ctx);
      newRecord = [...record, { id: skill.id, grade: skill.grade, strand: skill.strand, unit: skill.unit, probeFor: skill.probeFor, ...(skill.hunt ? { hunt: true } : {}), correct, w: timeWeight, ...(skip ? { skipped: true } : {}) }];
      // "I haven't learned this yet" is already a clear signal: no re-ask.
      if (!correct && !skip) newPending = { id: skill.id, balances, record };
    }
    const newAsked = asked + 1;

    // Re-answered after "Previous": logged as a second try with help (attempt 2, one hint), never as a clean first answer.
    const redo = !!problem && typeof problem === 'object' && diagRedoRef.current.has(problem);
    logResponse({
      studentId: userId, learnerId, subject: subjectId, skillId: skill.id,
      correct, problemType: problem?.type, outcome: problem?.outcome, cskill: problem?.cskill, difficulty: problem?.difficulty, timeMs: timeTaken, isDiagnostic: true,
      ...(redo ? { attemptNo: 2, hintsUsed: 1 } : {}),
      confidence: priorConfidence, skipped: skip || undefined,
      submittedValue: skip ? null : (hasVisualAnswer ? JSON.stringify(visualAnswer) : answer),
      expectedValue: problem?.answer,
    });

    setFeedback(correct ? 'correct' : 'incorrect');

    // A wrong answer is re-asked first; otherwise placement.js decides what
    // comes next — sweep the declared grade, or the one below if its opening fails, then
    // step down a grade at a time until one clears.
    const pool = diagPool();
    const declared = progress.declaredGrade;
    // A wrong answer is confirmed only if that cannot push any of the declared
    // grade's sub-strands out of the test; and a new question is only started
    // while a slot is left to confirm it, so the last answer is never an
    // unconfirmed slip — the case that, in simulation, most often told a
    // parent about a step their child actually had.
    // Forty questions, or fifty for a child missing most of their grade.
    // The final ask (no confirm follows it) may use the slot held back for one.
    // One skill is asked at most three times (placement.js, nextAfterAnswer).
    const { next: nextSkill } = nextAfterAnswer({ skill, total: newAsked, record: newRecord, pending: newPending, declared, pool, balances: newBalances });
    const isLast = !nextSkill;

    // On the final question, compute and PERSIST the finished state immediately —
    // before the 800ms feedback pause — so navigating away can never lose it.
    let finishedProgress = null;
    if (isLast) {
      const skillUpdates = processDiagnosticResults(newBalances, ctx);
      const placementGrade = computePlacement(newRecord, declared, pool);
      const finished = {
        ...progress,
        skills: { ...progress.skills, ...skillUpdates },
        diagnosed: true,
        diagnosticBalances: newBalances,
        placementGrade,
        // How much of the check was actually answered, so a result built
        // mostly on "I haven't learned this yet" taps isn't shown as fact.
        diagStats: {
          answered: newRecord.length,
          skipped: newRecord.filter(r => r.skipped).length,
          correct: newRecord.filter(r => r.correct).length,
          // What the result page may truthfully say it covered. Counted from
          // the questions themselves: the skills flagged by the diagnostic are
          // no use for this, since credit propagation flags about five skills
          // for every one actually asked.
          questions: newAsked,
          ...(() => {
            const e = explainPlacement(newRecord, declared, pool);
            return { sweptGrade: e.sweptGrade, subStrandsSwept: e.subStrandsSwept, subStrandsInGrade: e.subStrandsInGrade };
          })(),
        },
        diagInProgress: null, // completed — clear the resume cursor
        focusSkillId: null,   // a new check brings a new plan: its missing step leads
      };
      setProgress(finished);
      forceSave(keyFor(subjectId), finished, userId, learnerId);
      finishedProgress = finished;
    }

    setTimeout(() => {
      if (!isLast) {
        const nextProblem = ownChoicesOnly(generateProblem(nextSkill.id));
        setDiagState({ record: newRecord, balances: newBalances, startTimes: { ...startTimes, [nextSkill.id]: Date.now() }, current: nextSkill, pending: newPending, asked: newAsked });
        setProblem(nextProblem);
        // Advance the resume cursor so a mid-test exit returns to THIS question.
        setProgress(p => ({ ...p, diagInProgress: diagCursor(newRecord, newBalances, nextSkill, nextProblem, { pending: newPending, asked: newAsked }) }));
        setAnswer('');
        setVisualAnswer(null);
        setFeedback(null);
      } else if (onDiagnosed && finishedProgress) {
        onDiagnosed(finishedProgress);
      } else {
        setView('home');
      }
    }, 800);
  };

  // Free check: set the grade the parent picked, then start straight away.
  const autoStarted = useRef(false);
  useEffect(() => {
    if (!autoStartGrade || autoStarted.current || loading || view !== 'welcome') return;
    const wantCurr = autoStartCurriculum && choosableCurricula.some(c => c.id === autoStartCurriculum) ? autoStartCurriculum : null;
    if (progress.declaredGrade !== autoStartGrade || (wantCurr && progress.curriculum !== wantCurr)) {
      setProgress(p => ({ ...p, declaredGrade: autoStartGrade, ...(wantCurr ? { curriculum: wantCurr } : {}) }));
      return;
    }
    if (!curriculumChosen) return; // wait for a choice on the welcome screen
    autoStarted.current = true;
    startDiagnostic();
  }, [autoStartGrade, autoStartCurriculum, loading, view, progress.declaredGrade, progress.curriculum, curriculumChosen]);

  // Rocket Challenge: "the maths behind it" opens HOREB on that skill, as the
  // child on the team. Only once, only from the home screen (a learner who has
  // not done the check yet does that first), and only a skill this subject has.
  useEffect(() => {
    if (!autoStartLearnerId || lockedLearner || activeLearner?.id === autoStartLearnerId) return;
    const c = learners.find(l => l.id === autoStartLearnerId);
    if (c) setActiveLearner(c);
  }, [autoStartLearnerId, learners]);
  const rocketStarted = useRef(false);
  useEffect(() => {
    if (!autoStartSkill || rocketStarted.current || loading || view !== 'home' || !SKILLS[autoStartSkill]) return;
    if (autoStartLearnerId && !lockedLearner && activeLearner?.id !== autoStartLearnerId) return;
    rocketStarted.current = true;
    startLesson(autoStartSkill);
  }, [autoStartSkill, autoStartLearnerId, loading, view, activeLearner?.id]);

  // ==================== LESSON (KP-BASED) ====================

  // Serve a lesson problem and note whether it can carry a completion scaffold
  // (grades 1–4 have their own scaffolding, so they are never "scaffoldable"
  // here and the mastery guard leaves them alone).
  const serveLessonProblem = (skillId, level) => {
    const young = (SKILLS[skillId]?.grade || 99) <= 4;
    // Four-choice (KPSEA style) on a minority of questions, never for the young
    // tap-to-answer flow, which has its own buttons.
    const lg = learnerGrade(progress, ctx) ?? 99;
    const youngUI = young && lg <= 3;
    // Now and then a special question: a Kenyan word problem with a bar model,
    // a step-marked question (Grades 7-9), or reasoning (spot the mistake,
    // always/sometimes/never) once the child has this skill right twice.
    // Never the same question twice in one sitting (F14): draw again if shown.
    const raw = freshProblem(() => (youngUI ? null : specialItemFor(skillId, { correctSoFar: progress.skills[skillId]?.correct || 0 }))
      || generateProblem(skillId, { level, kp: kpIndexRef.current, lesson: true, correctSoFar: progress.skills[skillId]?.correct || 0, young: youngUI }), sittingSeenRef.current);
    const p = youngUI ? raw : maybeChoices(raw);
    setStruckChoices([]);
    scaffoldableRef.current = !young && !!completionPlan(p, SUPPORT.FULL);
    return p;
  };

  const startLesson = (skillId) => {
    // Freemium gate (inert until the paywall is switched on): a free learner
    // who has used today's practice allowance is offered the pass instead of a
    // new lesson. The diagnostic is never gated. canPractice() returns true
    // while the paywall is off, so this changes nothing until launch.
    if (onPaywall && !canPractice(subscription, progress)) { onPaywall(); return; }
    setActiveSkill(skillId);
    sittingSeenRef.current = new Set();
    setSession({ correct: 0, total: 0, streak: 0, startTime: Date.now() });
    setInterleave(null);
    interleaveCountRef.current = 0;
    recheckServedRef.current = [];
    setKpIndex(0); kpIndexRef.current = 0;
    setLessonFailCount(0);
    setModalityLevel('abstract');
    // Faded worked examples: support starts where this learner's history says
    // it should (expertise reversal — a practised learner skips support).
    const startLevel = initialSupportLevel(progress.skills[skillId]);
    scaffoldRef.current = startLevel;
    setScaffoldLevel(startLevel);
    setAnsweredLevel(null);
    setSelfExplainOpen(false);
    setSelfPick(null);
    // Grades 1–4 never see the text worked example — the young flow teaches by
    // demonstration (count-together / column reveal) instead. Past ORIENT the
    // intro example is skipped too: a learner who no longer needs support goes
    // straight to solving.
    const young = (SKILLS[skillId]?.grade || 99) <= 4;
    const we = (young || startLevel >= SUPPORT.ORIENT) ? null : generateWorkedExample(skillId);
    setShowWorkedExample(!!we);
    setProblem(we ? null : serveLessonProblem(skillId, 'abstract'));
    setAnswer('');
    setFeedback(null);
    setShowHint(false);
    setRemediationSkills(null);
    setAttemptCount(0);
    setHintLevel(0);
    setExpandedWhySteps({});
    setConceptsExpanded(true);
    setActiveTooltip(null);
    setView('lesson');
  };

  const startPractice = () => {
    setShowWorkedExample(false);
    setProblem(serveLessonProblem(activeSkill, modalityLevel));
    setAnswer('');
    setFeedback(null);
    setAttemptCount(0);
    setHintLevel(0);
    setActiveTooltip(null);
    setVisualAnswer(null);
    setAnsweredLevel(null);
    setSelfExplainOpen(false);
    setSelfPick(null);
    setWrongInfo(null);
  };

  // An interleaved review is retrieval practice: ONE attempt, immediate
  // feedback, credit to the reviewed skill's spaced-repetition schedule.
  // The lesson skill's mastery count and session totals are untouched.
  const handleInterleaveAnswer = () => {
    const hasVisualAnswer = problem?.visual && visualAnswer != null;
    if ((!answer.trim() && !hasVisualAnswer) || feedback) return;
    const skillId = interleave.skillId;
    const correct = hasVisualAnswer
      ? checkVisualAnswer(visualAnswer, problem.visual)
      : checkAnswerMatch(answer, problem);
    const timeMs = Date.now() - problemStartRef.current;
    logResponse({
      studentId: userId, learnerId, subject: subjectId, skillId,
      correct, problemType: problem?.type, outcome: problem?.outcome, cskill: interleave.recheck ? interleave.cskill : problem?.cskill, difficulty: problem?.difficulty, timeMs, isReview: true,
      isRecheck: !!interleave.recheck,
      submittedValue: answer, expectedValue: problem?.answer,
    });
    if (!correct) {
      setWrongInfo({ answer: answer.trim(), diagnosis: diagnoseError(problem, answer) });
      setHintLevel(3); // full reveal — the teaching moment still happens
    }
    setFeedback(correct ? 'correct' : 'incorrect');
    const sp = progress.skills[skillId] || { attempts: 0, correct: 0, mastered: false, repNum: 0, learningSpeed: 1.0 };
    const updatedSp = processReviewResult(sp, correct, timeMs, fluencyExpectedMs(SKILLS[skillId]));
    updatedSp.attempts = sp.attempts + 1;
    updatedSp.correct = sp.correct + (correct ? 1 : 0);
    let updatedSkills = applyImplicitCredits(progress, skillId, correct, ctx);
    updatedSkills = { ...updatedSkills, [skillId]: updatedSp };
    // Small XP either way: showing up for a memory check pays (effort-aware).
    setProgress(p => updateStreak(gainXP({ ...p, skills: updatedSkills }, correct ? 3 : 1)));
  };

  const checkAnswer = () => {
    if (interleave) return handleInterleaveAnswer();
    // Visual problems are answered by interaction (or by typing the coordinate).
    const hasVisualAnswer = problem?.visual && visualAnswer != null;
    if ((!answer.trim() && !hasVisualAnswer) || feedback) return;
    // A numeric problem with a no-digit entry ("abc") isn't a wrong attempt —
    // it's "please type a number", so we don't burn one of their three tries.
    const expectsNumber = /^-?\d/.test(String(problem?.answer ?? ''));
    if (!hasVisualAnswer && expectsNumber && !/\d/.test(answer)) {
      setWrongInfo({ needNumber: true });
      return;
    }
    const correct = hasVisualAnswer
      ? checkVisualAnswer(visualAnswer, problem.visual)
      : checkAnswerMatch(answer, problem);
    const newAttemptCount = attemptCount + 1;
    setAttemptCount(newAttemptCount);

    // Feedback on THIS answer: name the likely slip (e.g. 42×4→160 = "you found
    // 40×4 but forgot the ones"), keeping their answer visible.
    if (!correct) setWrongInfo({ answer: answer.trim(), diagnosis: diagnoseError(problem, answer) });
    else setWrongInfo(null);

    // === LAYERED WRONG-ANSWER HANDLING ===
    // Attempt 1 wrong: "Not quite" + the diagnosis, let them retry
    // Attempt 2 wrong: also offer the first steps
    // Attempt 3 wrong: full answer + full working (for THIS problem), mark incorrect
    // A four-choice question gets two tries (a third would be a coin toss).
    if (!correct && problem?.mc) setStruckChoices(s => [...s, answer]);
    if (!correct && newAttemptCount < (problem?.mc ? 2 : 3)) {
      setHintLevel(newAttemptCount); // 1 = hint, 2 = partial steps
      setAnswer('');
      return; // Don't record in progress yet — only the final result counts
    }

    // === FINAL RESULT (correct at any attempt, or 3rd-attempt fail) ===
    setFeedback(correct ? 'correct' : 'incorrect');
    if (!correct) setHintLevel(3); // Full reveal
    // Freeze the support level this problem was answered at — the post-answer
    // self-explanation card and telemetry read it after finalize fades it.
    setAnsweredLevel(scaffoldRef.current);

    finalizeResult(correct, {
      attemptNo: newAttemptCount,
      hintsUsed: correct ? hintLevel : 3,
      timeMs: Date.now() - problemStartRef.current,
    });
  };

  // The shared post-answer pipeline: telemetry, session, mastery/FIRe credit,
  // CPA drop-down on struggle, XP. Used by the typed flow and the young flow.
  const finalizeResult = (correct, { attemptNo, hintsUsed, timeMs, taps = null }) => {
    // The support level this answer was produced under, before fading moves it.
    const answeredAt = scaffoldRef.current;
    // Climb the knowledge-point ladder one rung per correct answer (capped at the
    // top). A skill like G2 addition thus walks no-regroup → regroup → 2-digit →
    // 2-digit-regroup in order, instead of always sitting on step one. Wrong
    // answers keep the student on the current KP to re-practise it.
    let kpAdvanced = false;
    if (correct) {
      const top = getKpCount(activeSkill) - 1;
      if (kpIndexRef.current < top) {
        kpIndexRef.current += 1;
        setKpIndex(kpIndexRef.current);
        kpAdvanced = true;
      }
    }
    // Fade the worked-example support: one rung lighter per correct, one rung
    // heavier per wrong; entering a NEW knowledge point caps at ORIENT so a
    // fresh variant is never met fully solo.
    const faded = nextSupportLevel(answeredAt, correct, kpAdvanced);
    scaffoldRef.current = faded;
    setScaffoldLevel(faded);
    // Telemetry: capture the response for the HOREB learning loop.
    // A placeholder problem (no authored generator) is not evidence of anything: it is never logged (3 Dec 2026).
    if (!problem?.placeholder) logResponse({
      studentId: userId, learnerId, subject: subjectId, skillId: activeSkill,
      correct, problemType: problem?.type, outcome: problem?.outcome, cskill: problem?.cskill, difficulty: problem?.difficulty,
      timeMs,
      hintsUsed, attemptNo, taps,
      scaffold: scaffoldableRef.current ? answeredAt : null,
      submittedValue: answer, expectedValue: problem?.answer,
    });

    const newSession = {
      correct: session.correct + (correct ? 1 : 0),
      total: session.total + 1,
      streak: correct ? session.streak + 1 : 0,
      startTime: session.startTime,
    };
    setSession(newSession);

    // Update skill progress
    const skill = SKILLS[activeSkill];
    // A placeholder problem (no authored generator) must never grant mastery or
    // propagate credit — otherwise typing "1" would falsify the learning signal.
    const isPlaceholder = !!problem?.placeholder;
    const sp = progress.skills[activeSkill] || { attempts: 0, correct: 0, mastered: false, repNum: 0, learningSpeed: 1.0, consecutiveFailures: 0 };
    const newCorrect = sp.correct + (correct ? 1 : 0);
    const newAttempts = sp.attempts + 1;
    const accuracy = newCorrect / newAttempts;
    // Mastery needs enough practice, a high accuracy, AND this final answer to be
    // correct — so a skill can never tip into "mastered" on a wrong answer just
    // because cumulative accuracy is still above threshold. When completion
    // scaffolding was available, the mastering answer must also have been given
    // at light support (ORIENT or SOLO) — assisted answers are practice, not
    // proof (assistance dilution).
    const lightSupport = !scaffoldableRef.current || answeredAt >= SUPPORT.ORIENT;
    // Test-out: a skill 2+ grades below the learner's own grade masters on a single
    // clean first-attempt correct — a capable child proves a foundation once and
    // moves on, instead of grinding six trivial reps. A wrong first try drops them
    // straight back into normal practice (they clearly need it after all).
    const tgLearnerGrade = learnerGrade(progress, ctx) ?? 99;
    // "First attempt" means the first try on the first problem of this sitting.
    // It used to test newAttempts === 1 — the skill's lifetime count — which
    // (a) ignored attemptNo, so a hinted third try could test out, and (b) was
    // already >= 1 for any skill the check had touched, so a diagnosed skill
    // never could. Both the wrong way round.
    const testOutNow = Number.isFinite(skill?.grade) && (tgLearnerGrade - skill.grade) >= 2
      && session.total === 0 && attemptNo === 1;
    // Mastery is judged on RECENT answers: 7 of the last 8 right, including the
    // last 3, after at least minProblems. It used to be 85% of every attempt
    // ever made, so early mistakes while learning counted forever: simulated
    // slow learners needed ~40 questions and 29% were still stuck after 60.
    // The recent rule: ~14 questions, none stuck, no more lenient than before.
    // Only a first-try right answer with no hint is a "right" here (3 Dec 2026): a right answer on the third try,
    // after the steps were shown, was counted the same as an unaided one and could tip a skill into mastered.
    const recent = [...(sp.recent || []), !!correct && attemptNo === 1 && !hintsUsed].slice(-10);
    // Picking from four options is practice, not proof: a choice answer never
    // tips a skill into mastered (recognising is easier than producing).
    const shouldMaster = !isPlaceholder && correct && !(problem?.mc && !problem?.mcOwn)
      && (testOutNow || (lightSupport && recentMastery(recent, skill.minProblems)));

    // Apply implicit repetitions to prerequisites (skip for placeholder stand-ins)
    let updatedSkills = isPlaceholder ? { ...progress.skills } : applyImplicitCredits(progress, activeSkill, correct, ctx);

    const updatedSp = processReviewResult(sp, correct, timeMs, fluencyExpectedMs(SKILLS[activeSkill]));
    updatedSp.attempts = newAttempts;
    updatedSp.correct = newCorrect;
    updatedSp.recent = recent;
    if (shouldMaster && !sp.mastered) {
      updatedSp.mastered = true;
      // When it was mastered: the weekly parent report lists this week's.
      updatedSp.masteredAt = new Date().toISOString();
      // Keep the spaced-repetition schedule the FIRe model just computed; only
      // raise it to the mastery floor if it's lower. (Previously this overwrote
      // repNum with a fixed 2, throwing away the review interval at mastery.)
      updatedSp.repNum = Math.max(updatedSp.repNum || 0, 2);
    }

    updatedSkills = { ...updatedSkills, [activeSkill]: updatedSp };

    // Struggling (2 failed problems in a row): first try teaching the concept a
    // more CONCRETE way (manipulatives / pictures) before sending them back to
    // prerequisites. This is the CPA "drop down a level" move.
    if (!correct) {
      const newFailCount = lessonFailCount + 1;
      setLessonFailCount(newFailCount);
      if (newFailCount >= 2) {
        if (modalityLevel !== 'concrete') setModalityLevel('concrete');
        const remSkills = getRemediationSkills(activeSkill, kpIndex, progress, ctx);
        if (remSkills.length > 0) {
          setRemediationSkills(remSkills);
        }
      }
    } else {
      setLessonFailCount(0);
    }

    // XP calculation
    let xpEarned = 0;
    if (shouldMaster && !sp.mastered) {
      xpEarned = calculateXP(accuracy, skill.estimatedMinutes, accuracy >= 1.0);
    } else if (correct) {
      xpEarned = 2; // Small XP per correct answer
    } else if (!isPlaceholder) {
      // Effort-aware (Math Academy): a final miss still ends in reading the
      // full working — a completed teaching moment. Honest struggle never
      // pays zero, so a hard session still moves the daily goal.
      xpEarned = 1;
    }

    // Functional, not a snapshot: the achievements detector writes with a
    // functional update between renders, and a snapshot built from this
    // closure's `progress` would overwrite it — the badge would count as new
    // again and be celebrated twice. (The review path already does this.)
    setProgress(p => updateStreak(gainXP({ ...p, skills: updatedSkills }, xpEarned)));

    // Celebration on mastery (level-ups / badges are queued by the effect below)
    if (shouldMaster && !sp.mastered) {
      setTimeout(() => setCelebrations(q => [...q, {
        type: 'mastery', icon: 'trophy', title: 'Skill Mastered!',
        subtitle: `${skill.name} — ${encourage('mastery')}`, xp: xpEarned,
      }]), 500);
    }
  };

  // Young learners (G1–2): one final result per problem from the young UI,
  // then keep the flow moving — the child already had their celebration.
  const handleYoungResult = ({ correct, hintsUsed, timeMs, taps }) => {
    finalizeResult(correct, { attemptNo: hintsUsed + 1, hintsUsed, timeMs, taps });
    nextProblem();
  };

  // Step-marked question finished: marks were shown part by part; the result
  // counts as right only when every part was right first time.
  const handleStepsDone = ({ correct, marks, total }) => {
    setFeedback(correct ? 'correct' : 'incorrect');
    setAnsweredLevel(scaffoldRef.current);
    setAttemptCount(1);
    finalizeResult(correct, { attemptNo: 1, hintsUsed: total - marks, timeMs: Date.now() - problemStartRef.current });
  };

  const nextProblem = () => {
    stopSpeaking();
    const lg = learnerGrade(progress, ctx) ?? 99;
    // A won quick check is over. The learner proved the foundation once and
    // moves on — serving a second question here put a fresh problem under a
    // "1/1 quick check" header, which is the contradiction the header fix was
    // for, one screen later.
    const spNow = progress.skills[activeSkill];
    const gradeNow = SKILLS[activeSkill]?.grade;
    if (spNow?.mastered && Number.isFinite(gradeNow) && (lg - gradeNow) >= 2 && session.total === 1 && session.correct === 1) {
      goHome();
      return;
    }
    // Interleave a due review from ANOTHER skill after the 3rd and 7th answers
    // (mixed practice ≈ doubles delayed retention vs blocked — Rohrer). Standard
    // flow only: young learners keep their uninterrupted count-together rhythm.
    const due = (lg > 3 && shouldInterleave(session.total, interleaveCountRef.current))
      ? pickInterleavedReview(getReviews(progress, ctx), activeSkill) : null;
    // A due re-check takes a turn instead when the interlude is not already due: never more than 1 item in 5.
    const rc = (!due && lg > 3 && shouldServeRecheck({
      position: session.total + interleaveCountRef.current + recheckServedRef.current.length,
      served: recheckServedRef.current.length, anyDue: dueRecheckRef.current.length > 0 }))
      ? pickRecheck(dueRecheckRef.current, { served: recheckServedRef.current, exclude: [activeSkill],
          canServe: (d) => d.skillIds.some((id) => id !== activeSkill && SKILLS[id]) }) : null;
    if (rc) {
      const skillId = rc.skillIds.find((id) => id !== activeSkill && SKILLS[id]);
      recheckServedRef.current = [...recheckServedRef.current, rc.key];
      // Written under the skill being re-checked: the curriculum code when that is the key, else no code (the HOREB id is the key).
      setInterleave({ skillId, name: SKILLS[skillId]?.name || rc.label, recheck: true, cskill: rc.key === skillId ? undefined : rc.key });
      setProblem(ownChoicesOnly(freshProblem(() => generateProblem(skillId), sittingSeenRef.current)));
    } else if (due) {
      interleaveCountRef.current += 1;
      setInterleave({ skillId: due.id, name: due.name || SKILLS[due.id]?.name || 'earlier skill' });
      setProblem(ownChoicesOnly(freshProblem(() => generateProblem(due.id), sittingSeenRef.current)));
    } else {
      setInterleave(null);
      setProblem(serveLessonProblem(activeSkill, modalityLevel));
    }
    setAnswer('');
    setFeedback(null);
    setShowHint(false);
    setAttemptCount(0);
    setHintLevel(0);
    setActiveTooltip(null);
    setVisualAnswer(null);
    setAnsweredLevel(null);
    setSelfExplainOpen(false);
    setSelfPick(null);
    setWrongInfo(null);
  };

  // ==================== REVIEW (TIMED, INTERLEAVED) ====================

  const startReview = () => {
    const problems = selectReviewProblems(progress, 12, ctx);
    if (problems.length === 0) return;
    setReviewProblems(problems);
    setReviewIndex(0);
    sittingSeenRef.current = new Set();
    setProblem(ownChoicesOnly(freshProblem(() => generateProblem(problems[0]), sittingSeenRef.current)));
    setAnswer('');
    setFeedback(null);
    setSession({ correct: 0, total: 0, streak: 0, startTime: Date.now() });
    setReviewTimer(0);
    setReviewTimerActive(true);
    setVisualAnswer(null);
    setView('review');
  };

  const handleReviewAnswer = () => {
    // Visual problems are answered by interaction, same as in lessons.
    const hasVisualAnswer = problem?.visual && visualAnswer != null;
    if ((!answer.trim() && !hasVisualAnswer) || feedback) return;
    const skillId = reviewProblems[reviewIndex];
    const correct = hasVisualAnswer
      ? checkVisualAnswer(visualAnswer, problem.visual)
      : checkAnswerMatch(answer, problem);
    const timeMs = Date.now() - problemStartRef.current;

    logResponse({
      studentId: userId, learnerId, subject: subjectId, skillId,
      correct, problemType: problem?.type, outcome: problem?.outcome, cskill: problem?.cskill, difficulty: problem?.difficulty,
      timeMs, isReview: true,
      submittedValue: answer, expectedValue: problem?.answer,
    });

    setFeedback(correct ? 'correct' : 'incorrect');
    setSession(s => ({ ...s, correct: s.correct + (correct ? 1 : 0), total: s.total + 1, streak: correct ? s.streak + 1 : 0 }));

    // Update skill progress with spaced repetition
    const sp = progress.skills[skillId] || { attempts: 0, correct: 0, mastered: false, repNum: 0, learningSpeed: 1.0 };
    const updatedSp = processReviewResult(sp, correct, timeMs, fluencyExpectedMs(SKILLS[skillId]));
    updatedSp.attempts = sp.attempts + 1;
    updatedSp.correct = sp.correct + (correct ? 1 : 0);

    let updatedSkills = applyImplicitCredits(progress, skillId, correct, ctx);
    updatedSkills = { ...updatedSkills, [skillId]: updatedSp };

    setProgress(p => updateStreak(gainXP({
      ...p,
      skills: updatedSkills,
    }, correct ? 3 : 0)));

    setTimeout(() => {
      if (reviewIndex < reviewProblems.length - 1) {
        const next = reviewIndex + 1;
        setReviewIndex(next);
        setProblem(ownChoicesOnly(freshProblem(() => generateProblem(reviewProblems[next]), sittingSeenRef.current)));
        setAnswer('');
        setFeedback(null);
        setVisualAnswer(null);
      } else {
        // Review complete
        setReviewTimerActive(false);
        const accuracy = (session.correct + (correct ? 1 : 0)) / (session.total + 1);
        const xp = calculateXP(accuracy, 10, false);
        setProgress(p => updateStreak(gainXP({ ...p, sessionsCompleted: (p.sessionsCompleted || 0) + 1 }, xp)));
        setView('review-complete');
      }
    }, 800);
  };

  // ==================== NAVIGATION ====================

  const goHome = () => { setView('home'); setActiveSkill(null); setCelebrations(q => q.filter(c => c.type !== 'mastery')); setRemediationSkills(null); setProgress(p => p.lessonInProgress ? { ...p, lessonInProgress: null } : p); };

  // Dismiss one celebration; mastery returns the learner to the dashboard.
  const dismissItem = (item) => {
    if (!item) return;
    setCelebrations(q => q.filter(c => c !== item));
    if (item.type === 'mastery') goHome();
  };
  const dismissCelebration = () => dismissItem(celebrations[0]);
  // Inside a lesson only the mastery card may interrupt — it IS the lesson's
  // end. Level-ups, badges and the daily goal are queued the moment they're
  // earned, which was mid-question: "Know Your Start" popped over a child's
  // first problem. They now wait for the home screen.
  const lessonCelebration = celebrations.find(c => c.type === 'mastery') || null;
  const switchSubject = () => { setSubjectId(null); setView('subject-picker'); setActiveSkill(null); setProgress(defaultProgress); };
  const resetAll = () => { if (confirm('Reset ALL progress? This cannot be undone.')) { const fresh = defaultProgress(); setProgress(fresh); forceSave(keyFor(subjectId), fresh, userId, learnerId); setView('welcome'); } };

  // Grade/band label helper. Subjects with named levels (SAT bands) use them; otherwise the
  // active curriculum decides the wording ("Grade" vs Cambridge "Stage").
  const gradeLabel = (grade) => {
    if (sub?.gradeNames?.[grade]) return `${sub.gradeLabel} ${grade} — ${sub.gradeNames[grade]}`;
    return bandLabel(curriculum, grade);
  };

  if (loading) return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center gap-4">
      <HorebBot size={56} />
      <div className="h-1.5 w-32 bg-slate-200 rounded-full overflow-hidden">
        <div className="h-full w-1/3 bg-[#ff7aac] rounded-full animate-pulse" />
      </div>
    </div>
  );

  // ==================== RENDER: SUBJECT PICKER ====================

  if (view === 'subject-picker' || !subjectId) return (
    <div className="min-h-screen bg-slate-100 text-slate-900 app-shell">
      <div className="bg-white/85 backdrop-blur border-b border-slate-200/70 sticky top-0 z-40 shrink-0">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-2.5">
          {onBack && <button onClick={onBack} className="text-slate-400 hover:text-slate-700 mr-1"><Icon name="back" /></button>}
          <HorebBot size={28} />
          <h1 className="text-base font-extrabold tracking-tight">HOREB</h1>
        </div>
      </div>
      <div className="app-scroll">
        <div className="max-w-lg mx-auto px-4 pt-8 pb-16">
          <h2 className="text-[26px] font-extrabold tracking-tight text-center mb-1">What shall we work on?</h2>
          <p className="text-slate-500 text-center text-sm mb-6">Each subject adapts to you and brings skills back before you forget them.</p>
          <div className="space-y-3">
            {[...SUBJECT_LIST, ...subjectsForGrade(gradeNumber(activeLearner?.grade ?? learners.find(l => l.id === activeLearner?.id)?.grade))].map(s => (
              <button key={s.id} onClick={() => setSubjectId(s.id)} className="w-full bg-white border border-slate-200 shadow-sm hover:border-slate-300 rounded-2xl p-5 flex items-center gap-4 transition-colors text-left">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 text-violet-500 flex items-center justify-center shrink-0"><Icon name={s.icon} className="w-6 h-6" /></div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-[17px] text-slate-900">{s.name}</div>
                  <div className="text-slate-500 text-sm">{s.description}</div>
                  <div className="text-xs text-slate-400 mt-1">{s.skillCount} skills</div>
                </div>
                <Icon name="arrow" className="w-5 h-5 text-slate-300 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const level = getLevel(progress.totalXP || 0);

  // ==================== RENDER: WELCOME ====================

  if (view === 'welcome') {
    const welcomeFirst = ((activeLearner?.name || studentName) || '').trim().split(/\s+/)[0];
    return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="bg-white/85 backdrop-blur border-b border-slate-200/70 sticky top-0 z-40">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-2.5">
          {onBack && <button onClick={onBack} className="text-slate-400 hover:text-slate-600 mr-1"><Icon name="back" /></button>}
          <HorebBot size={28} />
          <h1 className="text-base font-extrabold tracking-tight">HOREB</h1>
        </div>
      </div>
      <div className="flex justify-center px-4 py-10">
        <div className="max-w-md w-full">
          <div className="flex justify-center mb-5"><HorebBot size={76} /></div>
          <h1 className="text-[27px] font-extrabold tracking-tight text-center leading-tight mb-2">
            {welcomeFirst ? `Hi ${welcomeFirst} — let’s` : 'Let’s'} find your starting point
          </h1>
          <p className="text-slate-500 text-center text-[15px] mb-6">
            This is <strong className="text-slate-700">not a test</strong> — no marks, nothing to revise.
            Just a few questions so I know exactly where to begin with you.
          </p>

          <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-4 mb-4 text-sm text-slate-600 space-y-2.5">
            <p>One quick question on each topic of your grade, then a few more wherever something needs a closer look. Usually 20–40 in all, up to 50 if most of it is new to you.</p>
            <p>Meet something you haven’t learned? Tap <strong className="text-slate-800">“I haven’t learned this yet”</strong> — that’s a helpful answer, not a wrong one.</p>
            <p>Whatever we find, it’s only a starting line. Everything after it is growth.</p>
          </div>

          {/* Onboarding — class + curriculum anchor the check to the student */}
          <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-4 mb-5">
            {/* The grade is already known when a parent set it; don't ask the child. */}
            {!(lockedLearner && autoStartGrade) && <>
            <p className="text-sm font-semibold text-slate-800 mb-2">What {(sub?.gradeLabel || 'grade').toLowerCase()} are you in?</p>
            <div className="flex flex-wrap gap-2">
              {(sub?.grades || []).map(g => (
                <button key={g} onClick={() => setProgress(p => ({ ...p, declaredGrade: g }))}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${progress.declaredGrade === g ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                  {sub?.gradeLabel || 'Grade'} {g}
                </button>
              ))}
            </div>
            </>}
            {curriculaOptions.length > 1 && (
              <>
                <p className={`text-sm font-semibold text-slate-800 ${lockedLearner && autoStartGrade ? '' : 'mt-4'} mb-2`}>Which curriculum does your school follow?</p>
                <div className="flex flex-wrap gap-2">
                  {choosableCurricula.map(co => (
                    <button key={co.id} onClick={() => setProgress(p => ({ ...p, curriculum: co.id }))}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${curriculum === co.id ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                      {co.shortName}
                    </button>
                  ))}
                </div>
                {!curriculumChosen && <p className="text-xs text-slate-500 mt-2">Not sure? Check the school report, or ask the class teacher.</p>}
              </>
            )}
            {progress.declaredGrade != null && (
              <p className="text-xs text-emerald-600 mt-3">I’ll focus on {sub?.gradeLabel || 'Grade'} {progress.declaredGrade} and the steps that lead up to it.</p>
            )}
          </div>

          <button onClick={startDiagnostic} disabled={progress.declaredGrade == null || !curriculumChosen} className="w-full bg-amber-400 hover:bg-amber-300 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-slate-900 rounded-2xl py-4 font-bold text-lg transition-colors">
            {progress.declaredGrade == null ? `Pick your ${(sub?.gradeLabel || 'class').toLowerCase()} first` : !curriculumChosen ? 'Pick your curriculum first' : "Let's start"}
          </button>
        </div>
      </div>
    </div>
    );
  }

  // ==================== RENDER: DIAGNOSTIC ====================

  if (view === 'diagnostic') {
    const { record, current } = diagState;
    const skill = current;
    if (!skill) return null;
    const asked = diagState.asked ?? record.length;
    const n = asked + 1;
    // Adaptive test: the length isn't fixed, so show progress toward the ceiling.
    const pct = Math.min(96, Math.round((asked / questionCap(record, progress.declaredGrade, diagPool())) * 100));
    // The guide keeps the mood light — this must never feel like an exam. No
    // grade labels on questions (an older child rebuilding foundations should
    // never see "Grade 1" stamped on their screen), no red X, no scores.
    const cheer = [
      'Take your time — there’s no clock.',
      'If it’s new to you, just say so. That helps me!',
      'You’re doing great.',
      'Remember: not a test. We’re just finding your start.',
    ][(n - 1) % 4];
    const cheerNow = diagState.pending && diagState.pending.id === skill.id ? 'One more like that one. Take your time.' : cheer;

    return (
      <div className="min-h-screen bg-slate-100 text-slate-900">
        <div className="bg-white/85 backdrop-blur border-b border-slate-200/70 sticky top-0 z-40 shrink-0">
          <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <HorebBot size={28} />
              <div>
                <div className="text-[17px] font-extrabold text-slate-900 leading-tight">Finding your start</div>
                <div className="text-xs font-semibold text-slate-500">Question {n} · no marks, just mapping</div>
              </div>
            </div>
            {guest && onBack && <button onClick={onBack} className="text-sm font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1"><Icon name="back" className="w-4 h-4" />Leave</button>}
          </div>
          <div className="h-1.5 bg-slate-100"><div className="h-full bg-[#ff7aac] transition-all duration-300 rounded-r-full" style={{ width: `${pct}%` }} /></div>
        </div>
        <div className="px-4 pt-6 pb-16">
          <div className="max-w-2xl mx-auto">
            {diagHistory.length > 0 && !feedback && (
              <button onClick={diagBack} className="text-xs text-slate-400 hover:text-slate-600 mb-3 flex items-center gap-1 transition-colors">← Previous question</button>
            )}
            <div className="flex items-start gap-3 mb-4">
              <HorebBot size={40} className="shrink-0" />
              <div className="bg-white rounded-2xl rounded-tl-md border border-slate-200 px-4 py-2.5 text-[15px] text-slate-700 shadow-sm">{cheerNow}</div>
            </div>
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 mb-4">
              <div className={`${questionHeadingClass(problem?.question)} text-slate-900 mb-6`}>{problem?.question}</div>
              {/* The picture the question is ABOUT ("what fraction of the sheet
                  of paper is coloured?"). Without it the question cannot be
                  answered at all — the placement would read as a gap in
                  fractions when the child simply had nothing to look at. */}
              <QuestionMedia problem={problem} />
              {/* Interactive visual (number line / grid / etc.) when the problem
                  needs one — otherwise it would be an unanswerable text box. */}
              {problem?.visual && (
                <InteractiveVisual
                  visualType={problem.visual.type}
                  visualData={problem.visual.data}
                  onAnswer={setVisualAnswer}
                  disabled={!!feedback}
                />
              )}
              {problem?.mc ? (
                <ChoiceGrid problem={problem} answer={answer} onPick={setAnswer} disabled={!!feedback} />
              ) : (
              <><input type="text" inputMode={/^-?\d+$/.test(String(problem?.answer ?? '')) ? 'numeric' : /^-?\d*\.\d+$/.test(String(problem?.answer ?? '')) ? 'decimal' : undefined} value={answer} onChange={e => setAnswer(e.target.value)} onKeyDown={e => e.key === 'Enter' && !feedback && handleDiagnosticAnswer()} disabled={!!feedback} enterKeyHint="go" autoCapitalize="off" autoCorrect="off" spellCheck={false} autoComplete="off" className="w-full bg-white border-2 border-slate-900 text-slate-900 rounded-lg px-4 py-3.5 text-lg focus:outline-none focus:ring-4 focus:ring-amber-300 disabled:opacity-60 placeholder:text-slate-400" autoFocus placeholder={problem?.visual ? 'Tap the picture, or type' : 'Type your answer…'} />
              <ReadAs text={answer} hidden={!!feedback} /></>
              )}
              {!feedback && (
                <button onClick={() => handleDiagnosticAnswer({ skip: true })} className="mt-3.5 text-[15px] font-bold text-slate-900 underline underline-offset-4 hover:text-[#c2255c] transition-colors">
                  I haven’t learned this yet
                </button>
              )}
            </div>
            {feedback && (
              feedback === 'correct'
                ? <div className="rounded-2xl p-4 mb-4 bg-emerald-100 border border-[#cfe0bd]"><span className="text-emerald-700 font-bold">Nice one!</span></div>
                : <div className="rounded-2xl p-4 mb-4 bg-[#f5f6fc] border border-[#d3daf0]"><span className="text-violet-600 font-semibold">Noted — that helps me find your start.</span></div>
            )}
            {!feedback && <button onClick={() => handleDiagnosticAnswer()} disabled={!answer.trim() && !(problem?.visual && visualAnswer != null)} className="w-full bg-amber-400 hover:bg-amber-300 disabled:bg-slate-200 disabled:text-slate-400 text-slate-900 rounded-2xl py-4 font-bold transition-colors">Check</button>}
          </div>
        </div>
      </div>
    );
  }

  // ==================== RENDER: LESSON ====================

  if (view === 'lesson' && activeSkill) {
    const skill = SKILLS[activeSkill];
    const sp = progress.skills[activeSkill] || { attempts: 0, correct: 0, mastered: false };
    const lessonGrade = learnerGrade(progress, ctx) ?? 99;
    // Test-out: a skill well below the learner's own grade only needs ONE clean
    // correct answer to master — a capable child shouldn't grind six trivial reps
    // just because the diagnostic never confirmed a foundation it couldn't reach.
    // The quick check is one clean first-attempt answer. Once an answer has
    // landed and the skill isn't mastered, the chance has passed and this is
    // normal practice — the header must say so, or it reads "1/1 quick check"
    // while serving a sixth question.
    const gapOk = Number.isFinite(skill?.grade) && (lessonGrade - skill.grade) >= 2;
    // Live while it can still be earned: first problem, first try, and not a
    // generated four-choice (recognising isn't producing — those never master).
    const quickCheckLive = gapOk && session.total === 0 && attemptCount === 0 && !(problem?.mc && !problem?.mcOwn);
    // Or just earned: mastered on that one answer, so the verdict screen reads 1/1.
    const quickCheckWon = gapOk && !!sp.mastered && session.total === 1 && session.correct === 1;
    const testOutSkill = quickCheckLive || quickCheckWon;
    const masterTarget = testOutSkill ? 1 : skill.minProblems;
    // Progress shown the way mastery is judged: recent right answers, and one
    // short of the end until the last three are right (never "6 of 6" and not done).
    const rec = sp.recent || [];
    const shownDone = testOutSkill ? Math.min(1, session.correct)
      : Math.min(masterTarget - (rec.length >= 3 && rec.slice(-3).every(Boolean) ? 0 : 1), rec.slice(-8).filter(Boolean).length);
    const pct = Math.min(100, (shownDone / masterTarget) * 100);

    // Faded worked examples: this problem's completion scaffold at the current
    // support level (structured content), or a parallel solved example (legacy
    // content) — and, after a correct answer, the partition the problem was
    // ANSWERED with, for the self-explanation card.
    // An interleaved review is bare retrieval — no completion scaffold, no
    // similar-example crutch. The point is recalling it from memory.
    // A four-choice question is its own support: no started solution on top.
    const plan = problem && !feedback && !interleave && !problem.mc && !problem.parts ? completionPlan(problem, scaffoldLevel) : null;
    const legacyExample = problem && !feedback && !interleave && !problem.mc && !problem.parts ? exampleSupport(problem, scaffoldLevel) : null;
    const supportChip = SUPPORT_LABEL[scaffoldLevel];
    const answeredPlan = (feedback === 'correct' && answeredLevel != null && answeredLevel <= SUPPORT.MOST)
      ? completionPlan(problem, answeredLevel) : null;

    // Grades 1–2 get the young-learner experience: read-aloud, tappable
    // counters, count-together scaffolding. Falls back to the standard UI for
    // problem shapes the young plan can't express.
    // Age-appropriate presentation is gated on WHO is sitting there (their declared
    // grade), not only the skill's grade. An older student rebuilding a Grade-1
    // foundation gets the normal UI — not a toddler duck; genuine lower-primary
    // learners (declared grade ≤ 3) keep the read-aloud / tap-to-answer experience.
    if ((skill.grade || 99) <= 4 && problem && lessonGrade <= 3) {
      const cbc = skill.curricula?.cbc;
      const shared = {
        problem,
        skillName: skill.name,
        cbcLabel: cbc ? `CBC · Grade ${cbc.grade} · ${cbc.strand} — ${cbc.substrand}` : `Grade ${skill.grade} · ${skill.strand}`,
        progressLabel: `${shownDone} of ${masterTarget}`,
        studentName: ((activeLearner?.name || studentName) || '').trim().split(/\s+/)[0],
        onResult: handleYoungResult,
        onExit: goHome,
      };
      if (skill.grade <= 2) {
        const plan = planYoungLesson(problem);
        if (plan) return <YoungLearnerLesson {...shared} plan={plan} />;
      } else {
        const plan = planBridgeLesson(problem);
        if (plan) return <BridgeLesson {...shared} plan={plan} />;
      }
    }

    const learnerFirst = ((activeLearner?.name || studentName) || '').trim().split(/\s+/)[0];
    return (
      <div className="min-h-screen bg-slate-100 text-slate-900 app-shell" onClick={() => activeTooltip && setActiveTooltip(null)}>
        {/* Header */}
        <div className="bg-white/85 backdrop-blur border-b border-slate-200/70 sticky top-0 z-40 shrink-0">
          {/* The board's header: a way back, how far through this is, and
              what today has earned. A one-pixel bar across the whole width
              said "loading" more than it said "three of eight"; segments
              count, so a child can see the end from here. */}
          <div className="max-w-2xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-3">
            <button onClick={goHome} aria-label="Exit this lesson" title="Exit"
              className="w-11 h-11 shrink-0 rounded-[14px] bg-white border border-slate-200 flex items-center justify-center text-slate-900 hover:bg-slate-50 transition-colors">
              <Icon name="back" className="w-5 h-5" />
            </button>
            <div className="flex-1 min-w-0">
              <div className="flex gap-1" role="progressbar" aria-valuenow={shownDone} aria-valuemin={0}
                aria-valuemax={masterTarget} aria-label={`Question ${Math.min(shownDone + 1, masterTarget)} of ${masterTarget}`}>
                {Array.from({ length: masterTarget }).map((_, i) => (
                  <span key={i} className={`flex-1 h-1.5 rounded-full ${i < shownDone ? 'bg-slate-900' : 'bg-slate-300'}`} />
                ))}
              </div>
              <div className="mt-1.5 text-[11px] font-semibold text-slate-500 truncate">
                {testOutSkill ? 'Quick check' : `Question ${Math.min(shownDone + 1, masterTarget)} of ${masterTarget}`} · {skill.name}
              </div>
            </div>
            <div className="w-11 h-11 shrink-0 rounded-[14px] bg-amber-400 flex flex-col items-center justify-center leading-none">
              <span className="text-[15px] font-extrabold text-slate-900 tabular-nums">{todaysXP(progress)}</span>
              <span className="text-[8px] font-bold tracking-[.06em] text-[#6B5309] mt-0.5">XP</span>
            </div>
          </div>
        </div>

        <div className="px-4 sm:px-6 pt-6 pb-20 app-scroll">
        <div className="max-w-2xl mx-auto">

          {session.streak >= 3 && <div className="mb-4 text-center text-amber-600 text-sm font-semibold">{session.streak} in a row — keep it going!</div>}

          {/* Worked Example — the tutor walks the child through the full working */}
          {showWorkedExample && (
            <div>
              <div className="flex items-start gap-3 mb-4">
                <HorebBot size={40} className="shrink-0" />
                <div className="bg-white rounded-2xl rounded-tl-md border border-slate-200 px-4 py-2.5 text-[15px] text-slate-700 shadow-sm">
                  Let's do one together first{learnerFirst ? `, ${learnerFirst}` : ''} — watch how it works.
                </div>
              </div>

              {(() => {
                const we = generateWorkedExample(activeSkill);
                if (!we) return null;
                return (
                  <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
                    <ConceptIntro definitions={we.definitions} />

                    <div className="text-[22px] font-bold text-slate-900 mb-5 leading-snug">
                      <TermTooltip text={we.problem} definitions={we.definitions} />
                    </div>
                    {we.model && <TeachingVisual model={we.model} className="mb-4" />}
                    {(() => { const am = parseAreaProblem(we.problem); return am ? <AreaModel a={am.a} b={am.b} /> : null; })()}
                    {!parseAreaProblem(we.problem) && <div className="space-y-3">
                      {we.steps.map((step, i) => (
                        <div key={i}>
                          <div className="flex gap-3 items-start">
                            <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-700 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">{i + 1}</span>
                            <span className="text-[15px] text-slate-700 flex-1 leading-relaxed">
                              <TermTooltip text={step} definitions={we.definitions} />
                            </span>
                            {we.whySteps && we.whySteps[i] && (
                              <button
                                onClick={() => setExpandedWhySteps(prev => ({ ...prev, [i]: !prev[i] }))}
                                className="text-xs text-amber-600 hover:text-amber-700 whitespace-nowrap font-medium"
                              >
                                {expandedWhySteps[i] ? 'Hide' : 'Why?'}
                              </button>
                            )}
                          </div>
                          {expandedWhySteps[i] && we.whySteps && we.whySteps[i] && (
                            <div className="ml-9 mt-1.5 p-2.5 bg-amber-50 border border-amber-200 rounded-xl text-[13px] text-amber-800 leading-relaxed">
                              {we.whySteps[i]}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>}
                    <div className="mt-5 flex items-center gap-2 bg-emerald-100 border border-[#cfe0bd] rounded-2xl px-4 py-3">
                      <span className="text-emerald-600 font-semibold text-sm">Answer</span>
                      <span className="font-bold text-slate-900 ml-auto text-lg">{we.solution}</span>
                    </div>
                  </div>
                );
              })()}
              <button onClick={startPractice} className="w-full mt-4 bg-amber-400 text-slate-900 hover:bg-amber-300 rounded-2xl py-3.5 font-bold transition-colors">I'm ready — let me try</button>
            </div>
          )}

          {/* Practice Problem */}
          {!showWorkedExample && problem && (
            <>
              <div className="flex items-start gap-3 mb-4">
                <HorebBot size={40} className="shrink-0" />
                <div className="bg-white rounded-2xl rounded-tl-md border border-slate-200 px-4 py-2.5 text-[15px] text-slate-700 shadow-sm">
                  {interleave ? 'Quick memory check — do you still remember this one?'
                    : problem.type === 'spot-mistake' ? 'Be the teacher: check this working carefully.'
                    : problem.type === 'always-sometimes-never' ? 'Think about it. Try a few numbers in your head.'
                    : problem.parts ? 'One part at a time. Each part earns a mark.'
                    : problem.story ? 'Read the story slowly. What does it ask?'
                    : modalityLevel === 'concrete' && (problem.visual || problem.diagram || SKILL_VISUALS[activeSkill]) ? "Let's see it a different way — use the picture to help."
                    : 'Now you try this one. Take your time.'}
                </div>
              </div>
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 mb-4">
                {/* Where this question sits. The header names the skill; these
                    say which part of the subject it belongs to, which is what
                    lets a child start building a map instead of meeting a
                    sequence of unrelated sums. */}
                {!interleave && (
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    <span className="bg-[#FFF0F5] text-[#C2255C] text-[10px] font-bold tracking-[.06em] uppercase px-2.5 py-1 rounded-full">
                      {strandOf(skill, curriculum)}
                    </span>
                    {skill.curricula?.[curriculum]?.substrand && (
                      <span className="bg-slate-100 text-slate-500 text-[10px] font-bold tracking-[.06em] uppercase px-2.5 py-1 rounded-full">
                        {skill.curricula[curriculum].substrand}
                      </span>
                    )}
                  </div>
                )}
                {interleave && (
                  <div className="inline-flex items-center gap-1.5 mb-3 text-xs font-bold text-violet-500 bg-[#f5f6fc] border border-[#e8e9f6] rounded-full px-3 py-1.5">
                    <Icon name="refresh" className="w-3.5 h-3.5" /> {interleave.recheck ? 'Re-check' : 'Quick review'} · {interleave.name}
                  </div>
                )}
                {canSpeak() && (
                  <button type="button" onClick={() => speak(questionScript(problem))} aria-label="Read the question to me"
                    className="float-right ml-3 mb-2 inline-flex items-center gap-1.5 rounded-full border-2 border-slate-900 bg-white px-3 py-1 text-sm font-semibold text-slate-900 hover:bg-slate-50">
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z" /><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M18.5 5.5a9 9 0 0 1 0 13" /></svg>
                    Read to me
                  </button>
                )}
                {problem.instruction && /^(spot|always|word|steps)/.test(problem.type || '') && <div className="text-sm font-semibold text-[#e8336d] mb-1.5">{problem.instruction}</div>}
                {problem.passage && <PassageCard passage={problem.passage} />}
                <div className="text-[22px] font-bold text-slate-900 mb-6 leading-snug">
                  <TermTooltip text={problem.question} definitions={problem.workedExample?.definitions || problem.definitions} />
                </div>
                {problem.picture && <YoungPicture picture={problem.picture} />}

                {/* Spot the mistake: the other child's working, numbered */}
                {problem.shownSteps && (
                  <ol className="mb-5 space-y-1.5">
                    {problem.shownSteps.map((st, i) => (
                      <li key={i} className="flex gap-3 items-start rounded-lg bg-slate-50 px-3 py-2 text-[15px] text-slate-800">
                        <span className="font-bold text-[#e8336d] min-w-[52px]">Step {i + 1}</span><span>{st}</span>
                      </li>
                    ))}
                  </ol>
                )}

                {/* The board picture (dual coding): the same idea in words and in
                    a drawing, side by side. It scaffolds the thinking without
                    giving the answer away — a fraction bar, a number line jump,
                    a column sum with its carries. An interactive visual answers
                    the question instead, so the two never appear together. */}
                {problem.model && !problem.visual && (
                  <TeachingVisual
                    model={problem.model}
                    className="mb-5"
                    interactive={modalityLevel === 'concrete' && !feedback && !interleave}
                    onEvent={(e) => { if (e === 'solved') setHintLevel(h => Math.max(h, 1)); }}
                  />
                )}

                {/* Bar model: hidden on the first look so the child reads and
                    thinks first; shown after a wrong try, a hint, or when the
                    lesson has dropped to the concrete level. */}
                {problem.diagram && (attemptCount > 0 || hintLevel >= 1 || modalityLevel === 'concrete' || feedback) && <BarModel diagram={problem.diagram} />}

                {/* Completion scaffold — this problem's own solution, started for
                    the learner and faded from the end (Renkl backward fading). */}
                {plan && (
                  <div className="mb-5 rounded-2xl border border-[#cfe0bd] bg-[#f2f6ec] p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-emerald-600 text-sm font-semibold">Solution started for you — finish the last step</span>
                      {supportChip && <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#e2edd3] text-emerald-600">{supportChip}</span>}
                    </div>
                    <div className="space-y-1.5">
                      {plan.shown.map((s, i) => (
                        <div key={i} className="flex gap-2 text-sm text-slate-700">
                          <span className="text-emerald-600 font-bold min-w-[20px] tabular-nums">{i + 1}.</span>
                          <span>{s}</span>
                        </div>
                      ))}
                      {Array.from({ length: plan.hiddenCount }).map((_, i) => (
                        <div key={`h${i}`} className="flex gap-2 text-sm items-center">
                          <span className="text-slate-400 font-bold min-w-[20px] tabular-nums">{plan.shown.length + i + 1}.</span>
                          <span className="flex-1 border-b border-dashed border-slate-300 text-slate-400 text-xs pb-0.5">
                            {i === 0 ? 'your turn — type the answer below' : '…'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {!plan && legacyExample && (
                  <details className="mb-5 rounded-2xl border border-slate-200 bg-slate-50 p-3 text-sm open:pb-4">
                    <summary className="cursor-pointer text-amber-700 font-semibold select-none">
                      See a similar solved example
                    </summary>
                    <div className="mt-3 text-slate-700 font-medium">{legacyExample.problem}</div>
                    <div className="mt-2 space-y-1">
                      {(legacyExample.steps || []).map((s, i) => (
                        <div key={i} className="flex gap-2 text-slate-700">
                          <span className="text-amber-600 font-bold min-w-[20px] tabular-nums">{i + 1}.</span>
                          <span>{s}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-2 text-emerald-600"><span className="font-semibold">Answer:</span> <span className="font-mono">{legacyExample.solution}</span></div>
                  </details>
                )}

                {problem.parts ? (
                  <StepsQuestion key={problem.question} problem={problem} onDone={handleStepsDone} />
                ) : problem.mc ? (
                  <div className={`grid gap-2.5 ${problem.mc.length === 4 && problem.mc.every(o => String(o).length <= 12) ? 'grid-cols-2' : 'grid-cols-1'}`} role="radiogroup" aria-label="Choose an answer">
                    {problem.mc.map((opt, i) => {
                      const struck = struckChoices.includes(opt);
                      const chosen = answer === opt;
                      const right = !!feedback && checkAnswerMatch(opt, problem);
                      return (
                        <button key={opt} type="button" role="radio" aria-checked={chosen}
                          disabled={!!feedback || struck}
                          onClick={() => setAnswer(opt)}
                          className={`text-left flex items-center gap-3 rounded-lg border-2 px-4 py-3 text-lg font-bold transition-colors ${
                            right ? 'bg-emerald-100 border-emerald-700 text-slate-900'
                            : struck ? 'bg-[#fdf2ef] border-[#f2cdc2] text-slate-400 line-through'
                            : chosen ? 'bg-amber-300 border-slate-900 text-slate-900 ring-4 ring-[#ff7aac]/40'
                            : 'bg-amber-400 border-slate-900 text-slate-900 hover:bg-amber-300'}`}>
                          {String(opt) !== LETTERS[i] && <span className="text-xs font-bold opacity-60 w-4">{LETTERS[i]}</span>}
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : <>
                {/* Visual ANSWER widget (the problem is answered by interaction) */}
                {problem.visual ? (
                  <InteractiveVisual visualType={problem.visual.type} visualData={problem.visual.data} onAnswer={setVisualAnswer} disabled={!!feedback} />
                ) : (
                  activeSkill && SKILL_VISUALS[activeSkill] && (
                    <InteractiveVisual visualType={SKILL_VISUALS[activeSkill].visualType} visualData={SKILL_VISUALS[activeSkill].visualData} onAnswer={setVisualAnswer} disabled={!!feedback} />
                  )
                )}
                <input type="text" inputMode={/^-?\d+$/.test(String(problem.answer ?? '')) ? 'numeric' : /^-?\d*\.\d+$/.test(String(problem.answer ?? '')) ? 'decimal' : undefined} value={answer} onChange={e => setAnswer(e.target.value)} onKeyDown={e => e.key === 'Enter' && !feedback && checkAnswer()} disabled={!!feedback} enterKeyHint="go" autoCapitalize="off" autoCorrect="off" spellCheck={false} autoComplete="off" className="w-full bg-white border-2 border-slate-900 text-slate-900 rounded-lg px-4 py-3.5 text-lg focus:outline-none focus:ring-4 focus:ring-amber-300 disabled:opacity-60 placeholder:text-slate-400" autoFocus placeholder={problem.visual ? 'Tap the picture, or type' : 'Type your answer…'} />
                <ReadAs text={answer} hidden={!!feedback} />
                </>}

                {/* Roadside assistance, not GPS: only offered once the child has
                    actually sat with the problem — never as a reflex tap. */}
                {!feedback && !problem.parts && hintLevel < 1 && attemptCount === 0 && hintUnlocked && (
                  <button onClick={() => setHintLevel(1)}
                    className="mt-3.5 w-full h-[52px] rounded-2xl border-2 border-dashed border-[#C9C9D2] text-[15px] font-bold text-slate-900 hover:border-[#FF4F91] hover:text-[#C2255C] transition-colors flex items-center justify-center gap-2">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M9 18h6M10 21h4M12 3a6 6 0 0 1 3.5 10.9V16h-7v-2.1A6 6 0 0 1 12 3Z" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Stuck? Show a hint
                  </button>
                )}

                {/* "type a number" nudge — doesn't cost an attempt */}
                {!feedback && wrongInfo?.needNumber && (
                  <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-2xl text-amber-800 text-sm">
                    Type your answer as a number.
                  </div>
                )}

                {/* Wrong try — name what happened, keep their answer, escalate */}
                {!feedback && attemptCount > 0 && wrongInfo && !wrongInfo.needNumber && (
                  <div className="mt-4 p-3 bg-[#fdf2ef] border border-[#f2cdc2] rounded-2xl text-sm">
                    <span className="text-amber-600 font-semibold">Not quite.</span>
                    {wrongInfo.answer && <span className="text-slate-500"> You {problem.mc ? 'chose' : 'wrote'} <span className={`${problem.mc ? 'font-semibold' : 'font-mono'} text-slate-700`}>{wrongInfo.answer}</span>.</span>}
                    <div className="mt-1 text-slate-700">{wrongInfo.diagnosis || (problem.hint || genericNudge(problem))}</div>
                    {hintLevel < 2 && !plan && !problem.explain && <button onClick={() => setHintLevel(2)} className="mt-1.5 text-violet-500 underline text-xs hover:text-violet-600">show me the first steps</button>}
                  </div>
                )}

                {/* ===== THE HINT LADDER =====
                    One panel that climbs, rather than two boxes in different
                    colours appearing underneath each other. Three rungs at
                    most: orient, then the method, then the work laid out to be
                    filled in. The rule the panel states out loud is the rule
                    tests/hints.test.mjs enforces on the content and
                    answerRule.js enforces on the model's replies — a hint
                    never names its answer, so the ladder shows the shape of
                    the work and leaves every value to the child. */}
                {hintLevel >= 1 && !feedback && (() => {
                  // A completion problem (plan) or an authored explanation has
                  // its own scaffold, so the ladder stays at its first rung
                  // rather than stepping through a solution twice.
                  const steps = (plan || problem.explain) ? []
                    : (problem.solutionSteps || computeSteps(problem) || generateWorkedExample(activeSkill)?.steps || []);
                  const ladder = hintRungs(problem, { steps });
                  const rungs = ladder.length;
                  // Rung 1 orients; each rung after it adds one step. The step
                  // count is capped at two upstream, so the ladder is never
                  // longer than the three rungs the board draws.
                  const shown = ladder.slice(1, Math.max(0, hintLevel - 1) + 1);
                  // The "Not quite" box above falls back to this same sentence
                  // when it has no specific diagnosis for the answer given, so
                  // printing it again here put the identical line on screen
                  // twice, one under the other. Repeat it only when that box
                  // said something else — or is not there at all.
                  const wrongBoxEchoesNudge = !feedback && attemptCount > 0
                    && wrongInfo && !wrongInfo.needNumber && !wrongInfo.diagnosis;
                  const showNudge = !wrongBoxEchoesNudge;
                  return (
                    <div className="mt-4 bg-[#FFF0F5] rounded-[20px] p-4">
                      {/* "NEVER THE ANSWER" used to sit on the right of this
                          row. It came off the design board, where it was
                          explaining the rule to whoever was reviewing the
                          board — and it was shipped onto a child's lesson
                          without asking who reads this screen. A ten-year-old
                          does not need telling that the help will not contain
                          the answer; it is a claim about how the product is
                          built, which belongs in a pitch or a parent's
                          explainer. tests/hint-ladder.test.mjs is where the
                          rule is actually kept, and a promise a test enforces
                          does not need printing beside a child's sums. */}
                      <div className="mb-2">
                        <span className="text-[10px] font-extrabold tracking-[.1em] text-[#C2255C]">
                          HINT {Math.min(hintLevel, rungs)} OF {rungs}
                        </span>
                      </div>
                      {showNudge && (
                        <p className="text-[15px] leading-[1.45] font-medium text-slate-900">{ladder[0].text}</p>
                      )}
                      {shown.length > 0 && (
                        <div className={`${showNudge ? 'mt-3.5' : ''} flex flex-col gap-[7px]`}>
                          {shown.map(({ label, slot }, i) => (
                            // One numbered list, whether a rung ends in a blank
                            // to fill or in an instruction to follow: the two
                            // shapes are steps of the same method.
                            <div key={i} className={`flex gap-2 text-[14px] text-slate-900 ${slot ? 'items-center' : 'leading-snug'}`}>
                              <span className="font-bold text-[#C2255C] tabular-nums shrink-0">{i + 1}.</span>
                              {slot ? <>
                                {/* The label takes what it needs and the blank
                                    is fixed: the other way round, a 1000px card
                                    gave the box the whole row and wrapped a
                                    six-word label into a 108px column. */}
                                <span className="flex-1 min-w-0 font-bold tabular-nums">
                                  {label}<span className="sr-only"> — work this out</span>
                                </span>
                                <span className="w-[40%] max-w-[180px] shrink-0 h-[38px] rounded-[11px] border-2 border-dashed border-[#F0A8C4] bg-white" aria-hidden="true" />
                              </> : <TermTooltip text={label} />}
                            </div>
                          ))}
                        </div>
                      )}
                      {hintLevel < rungs && (
                        <button onClick={() => setHintLevel(h => h + 1)}
                          className="mt-3.5 h-11 px-[18px] rounded-full border-2 border-slate-900 text-[14px] font-bold text-slate-900 hover:bg-slate-900 hover:text-white transition-colors">
                          Next hint
                        </button>
                      )}
                    </div>
                  );
                })()}
              </div>

              {/* Correct answer feedback */}
              {feedback === 'correct' && (
                <div className="rounded-2xl p-4 mb-4 bg-emerald-100 border border-[#cfe0bd]">
                  <span className="text-emerald-700 font-bold">Nice{learnerFirst ? `, ${learnerFirst}` : ''} — that's right!</span>
                  {attemptCount > 1 && <span className="text-slate-400 text-sm ml-2">(attempt {attemptCount})</span>}
                  {problem.explain && <p className="mt-1.5 text-sm text-slate-700">{problem.explain}</p>}
                </div>
              )}

              {/* Self-explanation prompt (Chi) — after finishing a completion
                  problem, the learner articulates WHY the steps they supplied
                  work, then checks their thinking against the actual steps. */}
              {answeredPlan && (
                <div className="rounded-2xl p-4 mb-4 bg-[#eef1f8] border border-[#d3daf0]">
                  <div className="text-violet-600 text-sm font-bold mb-1">Teach it back</div>
                  <p className="text-sm text-slate-600 mb-2">
                    You worked the last {answeredPlan.hiddenCount === 1 ? 'step' : `${answeredPlan.hiddenCount} steps`} yourself.
                    Say <em>why</em> {answeredPlan.hiddenCount === 1 ? 'it works' : 'they work'} — out loud or in your head — then check:
                  </p>
                  {(() => {
                    // Self-explanation as a choice (young and second-language
                    // learners explain better by picking than by writing):
                    // name the step you just did, from this solution's own steps.
                    const desc = (t) => String(t).split('→')[0].trim();
                    const opts = [...new Set([...answeredPlan.shown, ...answeredPlan.hidden].map(desc))].filter(Boolean).sort();
                    const right = desc(answeredPlan.hidden[0]);
                    if (opts.length < 3 || selfExplainOpen) return null;
                    return (
                      <div className="mb-2">
                        <div className="text-sm font-semibold text-slate-700 mb-1.5">Which of these did you just do?</div>
                        <div className="grid gap-1.5">
                          {opts.map(o => (
                            <button key={o} type="button" onClick={() => { setSelfPick({ pick: o, right: o === right }); setSelfExplainOpen(true); }}
                              className="text-left text-sm rounded-lg border-2 border-slate-900 bg-amber-400 hover:bg-amber-300 text-slate-900 font-semibold px-3 py-2">{o}</button>
                          ))}
                        </div>
                      </div>
                    );
                  })()}
                  {selfPick && <p className={`text-sm font-semibold mb-1.5 ${selfPick.right ? 'text-emerald-700' : 'text-amber-600'}`}>{selfPick.right ? 'Yes, that was your step.' : 'Not that one. Here is what you did:'}</p>}
                  {!selfExplainOpen ? ([...new Set([...answeredPlan.shown, ...answeredPlan.hidden].map(t => String(t).split('→')[0].trim()))].filter(Boolean).length >= 3 ? null :
                    <button onClick={() => setSelfExplainOpen(true)} className="text-sm text-violet-500 hover:text-violet-600 font-semibold transition-colors">
                      Show the thinking
                    </button>
                  ) : (
                    <div className="space-y-1">
                      {answeredPlan.hidden.map((s, i) => (
                        <div key={i} className="flex gap-2 text-sm text-slate-700">
                          <span className="text-violet-500 font-bold min-w-[20px] tabular-nums">{answeredPlan.shown.length + i + 1}.</span>
                          <span>{s}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Missed it — show the answer AND the full working, warmly */}
              {feedback === 'incorrect' && !problem.parts && (
                <div className="rounded-2xl p-4 mb-4 bg-[#fdf2ef] border border-[#f2cdc2]">
                  <span className="text-amber-600 font-bold">Not quite — the answer is <span className="font-mono text-slate-900">{problem.answer}</span></span>
                  {wrongInfo?.diagnosis && <p className="mt-1.5 text-sm text-slate-700">{wrongInfo.diagnosis}</p>}
                  {(() => {
                    // Working for the LEARNER'S problem (never a stand-in example),
                    // showing the parts — the moment the missed step becomes visible.
                    const steps = problem.solutionSteps || computeSteps(problem) || generateWorkedExample(activeSkill)?.steps;
                    if (!steps) return null;
                    return (
                      <div className="mt-3 pt-3 border-t border-[#f2cdc2]">
                        <span className="text-sm text-slate-500 mb-2 block">Here's the full working, step by step:</span>
                        {(() => {
                          // The picture from the LAST step that carries one: the
                          // finished column sum, the completed bar. Shown only for
                          // the learner's own problem, never a stand-in example.
                          const rich = problem.solution?.steps;
                          if (!Array.isArray(rich)) return null;
                          for (let i = rich.length - 1; i >= 0; i--) {
                            if (rich[i]?.model) return <TeachingVisual model={rich[i].model} className="mb-3" />;
                          }
                          return null;
                        })()}
                        <div className="space-y-1.5">
                          {steps.map((step, i) => (
                            <div key={i} className="flex gap-2 text-sm">
                              <span className="text-amber-600 font-bold tabular-nums">{i + 1}.</span>
                              <span className="text-slate-700">{step}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}

              {/* Remediation — a gentle nudge to shore up a foundation */}
              {remediationSkills && <div className="bg-[#f2f6ec] border border-[#cfe0bd] rounded-2xl p-4 mb-4">
                <div className="flex items-center gap-2 text-emerald-600 font-semibold mb-2"><Icon name="target" className="w-5 h-5" /> Let's shore up a foundation first</div>
                <p className="text-sm text-slate-600 mb-3">A quick warm-up on these will make this one click:</p>
                <div className="space-y-2">{remediationSkills.map(rs => (
                  <button key={rs.id} onClick={() => startLesson(rs.id)} className="w-full text-left p-3 bg-white border border-[#cfe0bd] rounded-xl hover:bg-emerald-100 transition-colors">
                    <div className="font-medium text-slate-900">{rs.name}</div>
                    <div className="text-xs text-slate-500">{rs.reason}</div>
                  </button>
                ))}</div>
              </div>}

              {/* After a wrong answer the field is cleared and the CTA sits greyed
                  as "Try Again" with nothing saying why. Say why. */}
              {!feedback && !problem.parts && attemptCount > 0 && !answer.trim() && !(problem.visual && visualAnswer != null) && (
                <p className="text-center text-sm text-slate-500 mb-2">{problem.mc ? 'Pick another answer, then tap Try Again.' : 'Type a new answer, then tap Try Again.'}</p>
              )}
              {!feedback && problem.parts ? null : !feedback ? <button onClick={checkAnswer} disabled={!answer.trim() && !(problem.visual && visualAnswer != null)} className="w-full bg-amber-400 text-slate-900 hover:bg-amber-300 disabled:bg-slate-200 disabled:text-slate-400 rounded-2xl py-4 font-bold transition-colors">{attemptCount > 0 ? 'Try Again' : 'Check Answer'}</button>
                : <button onClick={nextProblem} className="w-full bg-violet-500 hover:bg-violet-600 text-white rounded-2xl py-4 font-bold flex items-center justify-center gap-2 transition-colors">Next <Icon name="arrow" className="w-5 h-5" /></button>}
            </>
          )}
        </div>

        {/* In a lesson, only mastery; everything else waits for home. */}
        <CelebrationOverlay item={lessonCelebration} onDismiss={() => dismissItem(lessonCelebration)} />
        </div>
      </div>
    );
  }

  // ==================== RENDER: REVIEW (TIMED) ====================

  if (view === 'review' && reviewProblems.length > 0) {
    const skillId = reviewProblems[reviewIndex];
    const skill = SKILLS[skillId];
    const pct = Math.round(((reviewIndex + 1) / reviewProblems.length) * 100);
    const mins = Math.floor(reviewTimer / 60);
    const secs = reviewTimer % 60;

    return (
      <div className="min-h-screen bg-slate-100 text-slate-900">
        <div className="bg-white/85 backdrop-blur border-b border-slate-200/70 sticky top-0 z-40 shrink-0">
          <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
            <button onClick={() => { setReviewTimerActive(false); goHome(); }} className="text-slate-400 hover:text-slate-700 flex items-center gap-1 text-sm"><Icon name="back" className="w-4 h-4" /> Exit</button>
            <div className="flex items-center gap-2 text-slate-400">
              <Icon name="clock" className="w-4 h-4" />
              <span className="font-mono text-sm tabular-nums">{mins}:{secs.toString().padStart(2, '0')}</span>
            </div>
            <div className="text-slate-500 font-semibold text-sm tabular-nums">{reviewIndex + 1}/{reviewProblems.length}</div>
          </div>
          <div className="h-1.5 bg-slate-100"><div className="h-full bg-violet-500 transition-all rounded-r-full" style={{ width: `${pct}%` }} /></div>
        </div>
        <div className="px-4 pt-6 pb-16">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-start gap-3 mb-4">
              <HorebBot size={40} className="shrink-0" />
              <div className="bg-white rounded-2xl rounded-tl-md border border-slate-200 px-4 py-2.5 text-[15px] text-slate-700 shadow-sm">
                Memory check — {skill?.name}. Straight from memory, no notes.
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 mb-4">
              <div className={`${questionHeadingClass(problem?.question)} text-slate-900 mb-6`}>{problem?.question}</div>
              {/* A memory check still has to SHOW the thing it asks about. This
                  screen used to render only an interactive visual, so a picture
                  question arrived as a bare text box and the learner was marked
                  wrong on a question nobody could answer. */}
              <QuestionMedia problem={problem} />
              {problem?.visual && (
                <div className="mb-4">
                  <InteractiveVisual
                    visualType={problem.visual.type}
                    visualData={problem.visual.data}
                    onAnswer={setVisualAnswer}
                    disabled={!!feedback}
                  />
                </div>
              )}
              {problem?.mc ? (
                <ChoiceGrid problem={problem} answer={answer} onPick={setAnswer} disabled={!!feedback} showAnswer={!!feedback} />
              ) : (
              <><input type="text" inputMode={/^-?\d+$/.test(String(problem?.answer ?? '')) ? 'numeric' : undefined} value={answer} onChange={e => setAnswer(e.target.value)} onKeyDown={e => e.key === 'Enter' && !feedback && handleReviewAnswer()} disabled={!!feedback} enterKeyHint="go" autoCapitalize="off" autoCorrect="off" spellCheck={false} autoComplete="off" className="w-full bg-white border-2 border-slate-900 text-slate-900 rounded-lg px-4 py-3.5 text-lg focus:outline-none focus:ring-4 focus:ring-amber-300 disabled:opacity-60 placeholder:text-slate-400" autoFocus placeholder={problem?.visual ? 'Tap the picture, or type' : 'Type your answer…'} />
              <ReadAs text={answer} hidden={!!feedback} /></>
              )}
            </div>

            {feedback && (
              feedback === 'correct'
                ? <div className="rounded-2xl p-4 mb-4 bg-emerald-100 border border-[#cfe0bd]"><span className="text-emerald-700 font-bold">Still got it!</span></div>
                : (
                  <div className="rounded-2xl p-4 mb-4 bg-[#fdf2ef] border border-[#f2cdc2]">
                    <span className="text-amber-600 font-bold">Not this time — it&rsquo;s <span className="font-mono text-slate-900">{problem?.answer}</span></span>
                    {(() => { const d = diagnoseError(problem, answer); return d ? <p className="text-sm text-slate-700 mt-1.5">{d}</p> : null; })()}
                    <p className="text-sm text-slate-600 mt-1">That&rsquo;s exactly what a review is for — I&rsquo;ll bring this one back sooner.</p>
                  </div>
                )
            )}
            {!feedback && <button onClick={handleReviewAnswer} disabled={!answer.trim() && !(problem?.visual && visualAnswer != null)} className="w-full bg-amber-400 hover:bg-amber-300 disabled:bg-slate-200 disabled:text-slate-400 text-slate-900 rounded-2xl py-4 font-bold transition-colors">Check</button>}
          </div>
        </div>
      </div>
    );
  }

  // ==================== RENDER: REVIEW COMPLETE ====================

  if (view === 'review-complete') {
    const accuracy = session.total > 0 ? Math.round((session.correct / session.total) * 100) : 0;
    const mins = Math.floor(reviewTimer / 60);
    const secs = reviewTimer % 60;

    return (
      <div className="min-h-screen bg-slate-100 text-slate-900 flex items-center justify-center p-4">
        <CelebrationOverlay item={celebrations[0]} onDismiss={dismissCelebration} />
        <div className="max-w-md text-center">
          <Icon name="check" className="w-16 h-16 text-emerald-600 mx-auto mb-4" />
          <h2 className="text-2xl font-extrabold tracking-tight mb-2">Review complete</h2>
          <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-4 mb-6 space-y-3">
            <div className="flex justify-between"><span className="text-slate-500">Accuracy</span><span className={`font-bold ${accuracy >= 80 ? 'text-emerald-600' : accuracy >= 60 ? 'text-amber-600' : 'text-amber-600'}`}>{accuracy}%</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Questions</span><span className="font-bold text-slate-900">{session.correct}/{session.total}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Time</span><span className="font-bold text-slate-900">{mins}m {secs}s</span></div>
          </div>
          <button onClick={goHome} className="w-full bg-emerald-600 hover:bg-emerald-500 rounded-xl py-4 font-semibold transition-colors">Continue</button>
        </div>
      </div>
    );
  }

  // ==================== RENDER: HOME DASHBOARD ====================

  const path = getRecommendedPath(progress, ctx);
  const gaps = findGaps(progress, ctx);
  const reviews = getReviews(progress, ctx);
  // Where the learner is solid to. getEstimatedGradeLevel already takes the
  // diagnostic placement as its floor — so it never drops to the conservative
  // mastery-count estimate — and getEffectivePlacement walks that floor DOWN
  // after sustained struggle and UP once a grade is genuinely outgrown.
  const estimatedGrade = getEstimatedGradeLevel(progress, ctx);
  // The grade the learner is IN: the one number the card, the strand tiles,
  // the plan and the reviews all use (adaptiveEngine.js, learnerGrade).
  const homeGrade = learnerGrade(progress, ctx);

  // Progress-dashboard views are scoped to the active curriculum and exclude
  // out-of-scope "enrichment" skills, so a CBC/Cambridge learner's in-scope
  // mastery isn't diluted by topics their syllabus doesn't cover. (Native view
  // has no enrichment, so these match the unscoped numbers.)
  const scopedStats = getStats(progress, ctx, { excludeEnrichment: true });
  const scopedStrandStats = getStrandStats(progress, ctx, { excludeEnrichment: true });
  // The rail's profile card. A child's figure comes from their roster row; the
  // account holder's from their own profile. The parent's pick is deliberately
  // NOT a fallback for a child — a child seeing their parent's figure above
  // their own name is worse than seeing an initial.
  //
  // The roster lookup is a repair, not a nicety: student mode stored the
  // learner without an avatar until this was fixed, so a tablet already in a
  // child's hands carries a stale record. The roster row is the truth.
  // There is no "no figure" state. A learner who has not picked gets one
  // assigned from their own id — the same one every time — because the
  // alternative, an initial in a circle, is what kept the avatars off the
  // screen entirely: most accounts predate the picker, so most accounts had
  // nothing to draw and no reason to look for the picker.
  const pickedAvatar = (() => {
    if (activeLearner) {
      const fresh = learners.find(l => l.id === activeLearner.id)?.avatar;
      const id = isAvatarId(activeLearner.avatar) ? activeLearner.avatar : fresh;
      return isAvatarId(id) ? id : null;
    }
    return isAvatarId(ownAvatar) ? ownAvatar : null;
  })();
  const learnerAvatar = pickedAvatar
    || avatarFor(activeLearner ? (activeLearner.id || activeLearner.name) : (userId || studentName));
  const whoFirst = ((activeLearner?.name || studentName) || '').trim().split(/\s+/)[0];
  // The figure, wherever it appears, is also the way to change it. Nothing
  // else on either screen is a picture of the learner, so it reads as theirs
  // without a label; the label is there for anyone who can't see it.
  // The pencil is the whole point. Without it the figure is a picture of the
  // learner and nothing more, and the six they can choose between stay
  // invisible — which is exactly how an account that never picked one stayed
  // on its assigned figure forever without knowing there was a choice.
  const AvatarButton = ({ size }) => {
    const pip = Math.max(20, Math.round(size * 0.3));
    return (
      <button type="button" onClick={() => setPickingAvatar(v => !v)}
        title={pickedAvatar ? 'Change your avatar' : 'Pick your avatar'}
        aria-label={pickedAvatar ? 'Change your avatar' : 'Pick your avatar'}
        className="relative inline-block rounded-full leading-none shrink-0 hover:opacity-90 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-300"
        style={{ width: size, height: size, padding: 0, border: 0, background: 'none' }}>
        <span className="block rounded-full overflow-hidden" style={{ width: size, height: size }}>
          <AvatarArt id={learnerAvatar} size={size} title={whoFirst ? `${whoFirst}'s avatar` : 'Your avatar'} />
        </span>
        <span aria-hidden="true"
          className="absolute -bottom-0.5 -right-0.5 rounded-full bg-slate-900 border-2 border-white flex items-center justify-center"
          style={{ width: pip, height: pip }}>
          <svg viewBox="0 0 24 24" fill="none" style={{ width: pip * 0.52, height: pip * 0.52 }}>
            <path d="M4 20h4l10-10a2.8 2.8 0 0 0-4-4L4 16v4Z" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>
    );
  };
  const avatarSheet = pickingAvatar && (
    <div className="bg-white rounded-[24px] p-5 border-2 border-slate-900">
      <div className="flex items-baseline justify-between gap-3 mb-3">
        <span className="text-[15px] font-extrabold tracking-tight text-slate-900">
          {whoFirst ? `Who are you today, ${whoFirst}?` : 'Who are you today?'}
        </span>
        <button onClick={() => setPickingAvatar(false)} className="text-[13px] font-semibold text-slate-500 hover:text-slate-900">Close</button>
      </div>
      <AvatarPicker value={pickedAvatar || learnerAvatar} onChange={saveAvatar} min={64} />
    </div>
  );
  // "Grade 5 skills mastered, 24 of 35" — counted at the learner's own grade,
  // not across the whole graph, for the same reason the strand blocks are.
  const gradeMastered = (() => {
    const here = Object.values(sub.skills).filter(k => gradeOf(k, curriculum) === homeGrade);
    const done = here.filter(k => progress.skills[k.id]?.mastered).length;
    return { done, total: here.length, pct: here.length ? Math.round((done / here.length) * 100) : 0 };
  })();
  const scopedGradeStats = getGradeStats(progress, ctx, { excludeEnrichment: true });

  return (
    <AppShell warm active={activeTab} brand={<HorebBot size={34} className="shrink-0" />}
      onBack={shellCtx ? undefined : onBack}
      onItem={(it) => { if (it.practiceTab) { setActiveTab(it.id); return true; } return false; }}
      local={{
        label: shellCtx ? 'Practice' : undefined,
        // Handed-over device: the five tabs it has always had. On an account, one goes under More.
        bar: shellCtx ? ['overview', 'path', 'stats', 'awards'] : ['overview', 'path', 'skills', 'stats', 'awards'],
        items: [
          { id: 'overview', label: shellCtx?.person?.line === 'Learner' || !shellCtx ? 'Home' : 'Practice', short: 'Home', icon: 'home', practiceTab: true },
          { id: 'path', label: 'My path', short: 'Path', icon: 'target', practiceTab: true },
          { id: 'skills', label: 'Skills', icon: 'map', practiceTab: true },
          { id: 'stats', label: 'Progress', icon: 'bar', practiceTab: true },
          { id: 'awards', label: 'Awards', icon: 'trophy', practiceTab: true },
        ],
      }}
      tools={<>
        {(joinAllowed || linkAllowed) && (
          <button type="button" className="hb-tool" onClick={() => { setShowJoin(s => !s); setJoinStatus(null); }}>{linkAllowed ? 'Link to your school' : 'Join a class'}</button>
        )}
        <button type="button" className="hb-tool" onClick={switchSubject}>Switch subject</button>
        <button type="button" className="hb-tool" onClick={resetAll}>Reset progress</button>
        {curriculaOptions.length > 1 && (
          <select value={curriculum} onChange={(e) => setProgress(p => ({ ...p, curriculum: e.target.value }))}
            title="Curriculum view" aria-label="Curriculum view"
            className="mx-2.5 my-1 text-[13px] bg-slate-50 text-slate-500 rounded-lg py-1.5 px-2 border-0 focus:outline-none">
            {!curriculumChosen && <option value={NATIVE} disabled>Curriculum</option>}
            {choosableCurricula.map(c => <option key={c.id} value={c.id}>{c.shortName}</option>)}
          </select>
        )}
      </>}>
      <CelebrationOverlay item={celebrations[0]} onDismiss={dismissCelebration} />
        {progress.currentStreak > 0 && <span className="min-[900px]:hidden inline-flex items-center gap-1 bg-[#ffe3ee] text-slate-900 rounded px-2 py-0.5 text-sm font-bold mb-3"><Icon name="flame" className="w-4 h-4" />{progress.currentStreak} day{progress.currentStreak === 1 ? '' : 's'}</span>}

        <div className="max-w-[1224px] mx-auto">

        {/* ========== OVERVIEW (HOME) TAB ========== */}
        {activeTab === 'overview' && (() => {
          const firstName = ((activeLearner?.name || studentName) || '').trim().split(/\s+/)[0];
          const hour = new Date().getHours();
          const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
          const dueReviews = reviews.length;
          const nextItem = path[0];
          const recentBadges = (() => {
            const got = new Set(progress.achievements || []);
            return ACHIEVEMENTS.filter(a => got.has(a.id)).slice(-3).reverse();
          })();
          // The next step must not move under the child's feet: keep the skill
          // we last pointed at until it is mastered (or gone from the path).
          const pinnedId = progress.focusSkillId;
          const pinned = pinnedId && !progress.skills[pinnedId]?.mastered
            ? (path.find(p => p.id === pinnedId) || (SKILLS[pinnedId] ? { id: pinnedId, name: SKILLS[pinnedId].name } : null))
            : null;
          const nextPick = pinned || nextItem;
          if (nextPick && nextPick.id !== pinnedId) {
            // remember it for next time (write-behind; harmless if it repeats)
            setTimeout(() => setProgress(pr => pr.focusSkillId === nextPick.id ? pr : { ...pr, focusSkillId: nextPick.id }), 0);
          }
          const cta = dueReviews > 0
            ? { label: 'Start your review', sub: `${dueReviews} skill${dueReviews === 1 ? '' : 's'} due — keep them from fading`, icon: 'refresh', onClick: startReview }
            : nextPick
            ? { label: 'Continue learning', sub: nextPick.name, icon: 'play', onClick: () => startLesson(nextPick.id) }
            : { label: 'Take the diagnostic', sub: 'Find your level and get your plan', icon: 'target', onClick: startDiagnostic };

          // ---- WORK A TEACHER SET ----------------------------------------
          // Skills that are not in this subject's graph are dropped: a maths
          // assignment must not count a skill the learner cannot be served.
          const setWork = openForLearner(
            assignments.map(a => ({ ...a, skill_ids: (a.skill_ids || []).filter(id => SKILLS[id]) })),
            progress,
            undefined,
            userId,
          ).filter(a => a.status.total > 0);

          // ---- TODAY'S SESSION -------------------------------------------
          // A finite, ordered list with an end. "Continue learning" is an open
          // tap that never finishes; a learner opening the app needs to know
          // exactly what today is and when they're done.
          const todaySession = [
            ...reviews.slice(0, 3).map(r => ({ id: r.id, name: r.name, kind: 'review' })),
            ...(nextPick ? [{ id: nextPick.id, name: nextPick.name, kind: 'learn' }] : []),
          ];
          const sessionMins = todaySession.reduce((m, s) => m + (s.kind === 'review' ? 2 : 8), 0);
          const nReview = todaySession.filter(s => s.kind === 'review').length;
          const nLearn = todaySession.filter(s => s.kind === 'learn').length;
          const sessionSummary = [
            nReview ? `${nReview} review${nReview === 1 ? '' : 's'}` : null,
            nLearn ? `${nLearn} new skill${nLearn === 1 ? '' : 's'}` : null,
          ].filter(Boolean).join(' + ');
          const startSessionItem = (item) => item.kind === 'review' ? startReview() : startLesson(item.id);

          // ---- THE HERO --------------------------------------------------
          // The reference design opens with "choose a category". HOREB already
          // knows what comes next, so the top of the screen NAMES it and the
          // only large button is the one that starts it. The list below stays
          // as the finite plan; this is just its first item, said out loud.
          //
          // A skill name carries its own second line — "Multiplication
          // (4-digit × 2-digit)" is a subject and a qualifier — so split on the
          // bracket and set the qualifier in grey underneath, rather than
          // truncating a long name to one line.
          const heroItem = todaySession[0] || null;
          const heroParts = heroItem ? String(heroItem.name).match(/^(.*?)\s*\((.+)\)\s*$/) : null;
          const heroTitle = heroParts ? heroParts[1] : (heroItem?.name || '');
          const heroQualifier = heroParts ? heroParts[2] : '';
          // Truthful, or absent. `recent` is the last answers on this skill, so
          // "4 of 5" is a real count — if there is no history we say nothing
          // rather than invent encouragement.
          const heroRecent = heroItem ? (progress.skills[heroItem.id]?.recent || []).slice(-5) : [];

          // ---- PLACEMENT, EXPLAINED --------------------------------------
          // A Grade 9 learner placed at Grade 7 reads "Grade 7 · your level" as
          // a demotion. It isn't — it's the frontier. Say which grade they're
          // IN, where they're solid to, and exactly what closes the gap.
          const declaredG = progress.declaredGrade;
          const behindBy = (Number.isFinite(declaredG) && Number.isFinite(estimatedGrade))
            ? declaredG - estimatedGrade : 0;
          // Only what they can actually START today. Listing every unmastered
          // skill in the band produces "60 skills stand between you and Grade 9"
          // — the exact verdict this card exists to replace.
          const catchUpSkills = behindBy > 0
            ? Object.values(SKILLS)
                .filter(s => Number.isFinite(s.grade) && s.grade > estimatedGrade && s.grade <= declaredG
                             && !progress.skills[s.id]?.mastered && prereqsMet(s.id, progress, ctx))
                .sort((a, b) => a.grade - b.grade || (b.critical ? 1 : 0) - (a.critical ? 1 : 0))
            : [];
          // Daily-goal ring — rendered near the top on mobile and in the right rail on desktop
          const goalRing = (() => {
            const earned = todaysXP(progress);
            const pct = dailyGoalPercent(progress);
            const met = dailyGoalMet(progress);
            const R = 52, C = 2 * Math.PI * R;
            const off = C * (1 - Math.min(1, pct / 100));
            return (
              <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-5 text-center">
                <div className="text-slate-800 font-semibold text-[15px] mb-2">{met ? 'Goal reached!' : 'Today’s goal'}</div>
                <div className="relative w-[128px] h-[128px] mx-auto">
                  <svg width="128" height="128" viewBox="0 0 128 128">
                    <circle cx="64" cy="64" r={R} fill="none" stroke="#eef0f3" strokeWidth="11" />
                    <circle cx="64" cy="64" r={R} fill="none" stroke={met ? '#8ca86a' : '#ff7aac'} strokeWidth="11" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={off} transform="rotate(-90 64 64)" style={{ transition: 'stroke-dashoffset .6s ease' }} />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <b className="text-[26px] font-extrabold tabular-nums leading-none">{Math.min(earned, DAILY_GOAL_XP)}<span className="text-slate-400 text-[15px]">/{DAILY_GOAL_XP}</span></b>
                    <span className="text-[11px] text-slate-400 mt-0.5">XP today</span>
                  </div>
                </div>
                <p className="text-[12.5px] text-slate-500 mt-2.5 leading-snug">
                  {met
                    ? 'Wonderful — see you tomorrow to keep the streak alive.'
                    : progress.currentStreak > 0
                      ? `${Math.max(0, DAILY_GOAL_XP - earned)} XP to go · ${progress.currentStreak}-day streak`
                      : `${Math.max(0, DAILY_GOAL_XP - earned)} XP to go today.`}
                </p>
              </div>
            );
          })();
          return (
            <div className="space-y-4 xl:space-y-0 xl:grid xl:grid-cols-[minmax(0,1fr)_300px] xl:gap-5 xl:items-start">
              {/* Learner switcher — a parent runs HOREB per child. Each learner
                  has their own diagnostic, level, and progress. */}
              {learners.length > 0 && !lockedLearner && (
                <div className="flex items-center gap-2 flex-wrap xl:col-span-3">
                  <span className="text-xs text-slate-400 mr-1">Practising as</span>
                  <button onClick={() => setActiveLearner(null)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${!activeLearner ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
                    You
                  </button>
                  {learners.map(c => (
                    <button key={c.id} onClick={() => setActiveLearner(c)}
                      className={`flex items-center gap-2 pl-1 pr-3 py-1 rounded-full text-sm font-medium transition-colors ${activeLearner?.id === c.id ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
                      {/* Siblings tell each other apart by the figure faster
                          than by a first name, and this is the one place both
                          are on screen at once. */}
                      <span className="rounded-full overflow-hidden leading-none">
                        <AvatarArt id={isAvatarId(c.avatar) ? c.avatar : avatarFor(c.id || c.name)} size={24} />
                      </span>
                      {(c.name || '').trim().split(/\s+/)[0]}
                    </button>
                  ))}
                </div>
              )}

              {/* ===== LEFT COLUMN — the main flow: what to do, what to fix, progress ===== */}
              <div className="min-w-0 space-y-4">
              {/* ===== THE MAIN CARD =====
                  On a wide screen the greeting, the hero and the strands are
                  ONE surface, the way the design has them — separate cards
                  floating on grey turned the page into a list of boxes. On a
                  phone they stay separate cards, which is what the phone
                  board does too. */}
              <div className="contents xl:block xl:bg-white xl:rounded-[28px] xl:p-8">

              {/* The card's own top row on a wide screen: who this is, and a
                  way to reach any skill directly. The big greeting below is
                  the phone's, and showing both stacked two headings on top of
                  each other with the hero's eyebrow underneath. */}
              <div className="hidden xl:flex items-center gap-3.5 mb-7">
                <div className="flex-1 min-w-0 text-[11px] font-bold tracking-[.12em] uppercase text-slate-500">
                  Habari{firstName ? `, ${firstName}` : ''}
                </div>
                <form onSubmit={(e) => e.preventDefault()} role="search"
                  className="flex-none w-[280px] flex items-center gap-2.5 bg-slate-100 rounded-full h-[46px] px-4">
                  {/* Icons.jsx has no magnifier, and <Icon name="search"/>
                      renders nothing rather than failing, so this is inline. */}
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
                    <circle cx="11" cy="11" r="6.5" stroke="#5C5C66" strokeWidth="2.2" />
                    <path d="m16 16 4 4" stroke="#5C5C66" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                  <label htmlFor="find-skill" className="sr-only">Find a skill</label>
                  <input id="find-skill" type="search" value={skillQuery}
                    onChange={(e) => { setSkillQuery(e.target.value); if (e.target.value) setActiveTab('skills'); }}
                    placeholder="Find a skill"
                    className="flex-1 min-w-0 bg-transparent border-0 outline-none text-sm font-medium text-slate-900 placeholder:text-slate-400" />
                </form>
              </div>

              {/* Greeting — the guide + who/where. The figure sits at the end
                  of the row, which is the slot the phone board draws it in:
                  the only picture of the learner on the screen, and the way
                  to change it. */}
              <div className="xl:hidden space-y-3">
                <div className="flex items-center gap-3">
                  <HorebBot size={44} className="shrink-0" />
                  <div className="min-w-0 flex-1">
                    <h2 className="text-[22px] font-extrabold tracking-tight text-slate-900 leading-tight">{greeting}{firstName ? `, ${firstName}` : ''}</h2>
                    {/* Never show a bare lower grade to a learner who declared a
                        higher one — "Grade 7 · your level" to a Grade 9 reads as a
                        demotion. Name their grade first, then where they're solid. */}
                    <p className="text-sm text-slate-500">
                      {behindBy > 0
                        ? <>{gradeLabel(declaredG)} · solid to {gradeLabel(estimatedGrade)}</>
                        : <>{gradeLabel(estimatedGrade)} · your level</>}
                    </p>
                  </div>
                  <AvatarButton size={42} />
                </div>
                {avatarSheet}
              </div>

              {/* Daily-goal ring — mobile only, kept near the top so it's the first thing they see */}
              <div className="xl:hidden">{goalRing}</div>

              {/* Resume card — light, content-forward (fixes the 'AI' navy hero) */}
              {/* ===== THE HERO — the one thing to do now, named ===== */}
              {/* A grid, not flex-wrap: the shape is a fixed 200px column that
                  must sit BESIDE the words, and wrapping it underneath (which
                  flex-wrap did) reads as a stray graphic. */}
              {heroItem && (
                <div className="bg-white rounded-3xl px-5 py-5 xl:bg-transparent xl:rounded-none xl:p-0 xl:grid xl:grid-cols-[minmax(0,1fr)_200px] xl:items-end xl:gap-6">
                  <div className="min-w-0">
                    <div className="text-[10.5px] font-bold tracking-[.12em] uppercase text-slate-500">
                      {heroItem.kind === 'review' ? 'Keep it fresh' : 'Carry on where you stopped'}
                    </div>
                    <h1 className="mt-2.5 text-[31px] xl:text-[52px] leading-[1.03] xl:leading-[1.02] font-extrabold text-slate-900">
                      {heroTitle}
                      {heroQualifier && <><br /><span className="text-slate-400">{heroQualifier}</span></>}
                    </h1>
                    <div className="mt-3 text-[13px] xl:text-[14px] font-medium text-slate-500">
                      {sessionSummary} · about {sessionMins} min
                      {heroRecent.length > 0 && ` · last time you got ${heroRecent.filter(Boolean).length} of ${heroRecent.length}`}
                    </div>
                    <button onClick={() => startSessionItem(heroItem)}
                      className="mt-5 w-full xl:w-auto h-14 xl:px-8 bg-amber-400 text-slate-900 font-extrabold text-[17px] inline-flex items-center justify-center gap-2 rounded-full">
                      {heroItem.kind === 'review' ? 'Start your review' : 'Continue'}
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M5 12h13M12 5.5 18.5 12 12 18.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                  {/* Drawn, not downloaded. A stock illustration here would be the
                      biggest asset on the page, on connections where the whole
                      point of the bundle work was to send less. */}
                  <svg viewBox="0 0 230 180" aria-hidden="true" className="hidden xl:block w-full">
                    <circle cx="86" cy="74" r="56" fill="#6C4BF4" />
                    <path d="M86 18a56 56 0 0 1 0 112z" fill="#FFC93C" />
                    <rect x="120" y="96" width="78" height="30" rx="15" fill="#FF4F91" />
                    <rect x="140" y="136" width="56" height="30" rx="15" fill="#9BE3C4" />
                    <circle cx="188" cy="46" r="18" fill="#16161A" />
                    <path d="M44 150h150" stroke="#D3D3DA" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </div>
              )}


              {/* Strands — inside the main card on a wide screen. */}
              <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-5 xl:bg-transparent xl:border-0 xl:shadow-none xl:rounded-none xl:p-0 xl:mt-9">
                <div className="flex items-baseline justify-between mb-3 xl:mb-3.5">
                  <span className="text-slate-800 font-semibold xl:text-[19px] xl:font-extrabold xl:tracking-tight">Your strands</span>
                  <button onClick={() => setActiveTab('stats')} className="text-xs xl:text-[13px] xl:font-semibold text-amber-600 hover:text-amber-700">Details →</button>
                </div>
                {/* Five identical grey bars made the strands a table to be
                    read. As colour blocks they are a thing to be chosen from,
                    which is what they actually are — and the count says how
                    far along each one is without a percentage to decode. */}
                {(() => {
                // Both the in-reach count and the "needs work" rule live in
                // adaptiveEngine.js, so tests/strand-focus.test.mjs holds the
                // same implementation the dashboard draws.
                const blocks = strandsInReach(scopedStrandStats, progress, homeGrade, curriculum);
                const worst = weakestStrand(blocks);
                return (
                <div className="grid grid-cols-2 xl:grid-cols-3 gap-2.5 xl:gap-3.5">{blocks.map(({ s, done, total }, i) => {
                  const c = STRAND_BLOCK[s.name] || STRAND_BLOCK._;
                  const needsWork = s.name === worst;
                  // A mosaic rather than a uniform grid: the strand furthest
                  // along gets the tall block and the one needing work gets
                  // the wide one, so the shape of the page says something
                  // before any of it is read.
                  // Numbers tall on the left, the next one wide beside it, the
                  // rest single — and when the count leaves one block alone on
                  // the last row it takes the whole width rather than sitting
                  // in a corner with two empty cells beside it.
                  const nStrands = blocks.length;
                  const span = i === 0 ? 'xl:row-span-2 xl:min-h-[300px]'
                    : i === 1 ? 'xl:col-span-2'
                    : (i === nStrands - 1 && (nStrands - 2) % 2 === 1) ? 'xl:col-span-3 xl:min-h-0 xl:h-[116px]'
                    : '';
                  const count = s.assessed ? `${done} of ${total} skills` : 'Not checked yet';
                  return (
                    <button key={s.name} onClick={() => setActiveTab('skills')}
                      style={{ background: c.bg }}
                      className={`h-24 xl:h-auto xl:min-h-[142px] rounded-2xl xl:rounded-3xl p-3 xl:p-5 flex flex-col justify-between text-left ${span}`}>
                      {/* The badged block leads with the badge and moves its
                          count under the name, which is how the board draws
                          it — the one block that should not look like the
                          other four. */}
                      {needsWork
                        ? <span className="self-start bg-slate-900 text-white text-[9px] xl:text-[10px] font-bold tracking-[.06em] px-2 xl:px-2.5 py-1 rounded-full">NEEDS WORK</span>
                        : <span className="text-[11px] xl:text-[12px] font-bold tabular-nums" style={{ color: c.meta }}>{count}</span>}
                      <span className="flex items-end justify-between gap-1.5">
                        <span className="flex-1 min-w-0">
                          <span className="block text-[17px] xl:text-[19px] font-extrabold leading-tight" style={{ color: c.ink }}>{s.name}</span>
                          {needsWork && <span className="hidden xl:block mt-1 text-[12px] font-bold tabular-nums" style={{ color: c.meta }}>{count}</span>}
                        </span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0 mb-0.5 xl:w-[18px] xl:h-[18px]">
                          <path d="M9 5.5 15.5 12 9 18.5" stroke={c.ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </button>
                  );
                })}</div>
                );
                })()}
              </div>

              </div>{/* ===== end THE MAIN CARD ===== */}

              {/* ===== SCHOOL HOMEWORK (the learner home, 11 Nov 2026) =====
                  A child the parent linked to their school: all the homework the
                  school set, what they have got and what to practise next, the
                  same drawing as the page the school sends (/hw/?l=...). Nothing
                  shows for a child who is not linked. */}
              {linkAllowed && <SchoolHome childId={activeLearner.id} tick={schoolHomeTick} />}

              {/* ===== SET BY YOUR TEACHER =====
                  Above today's session, because work somebody is expecting
                  outranks the engine's own suggestion. Each row starts the
                  first skill on it the learner has not mastered, so "Start"
                  never reopens something they have already done.

                  Nothing is submitted and nothing is ticked off by hand: the
                  bar fills as they master the skill in ordinary practice,
                  which is also exactly what their teacher sees. */}
              {/* ===== ROCKET CHALLENGE =====
                  Only for a learner on a team. Project work somebody else is
                  waiting on, so it sits with "Set by your teacher". */}
              {rocketSeat && onRocket && (
                <button onClick={() => onRocket()} className="w-full text-left rounded-3xl p-5 bg-slate-900 text-white flex items-center gap-4">
                  <span className="flex-1 min-w-0">
                    <span className="block text-[11.5px] font-bold tracking-[.08em] uppercase text-[#FFC93C]">Rocket Challenge</span>
                    <span className="block text-[18px] font-extrabold leading-tight mt-1">Your team's next step is waiting</span>
                  </span>
                  <span className="shrink-0 h-11 px-5 rounded-full bg-amber-400 text-slate-900 font-extrabold text-[15px] inline-flex items-center">Open</span>
                </button>
              )}

              {setWork.length > 0 && (
                <div className="bg-white border border-slate-200 shadow-sm rounded-3xl overflow-hidden">
                  <div className="px-5 pt-4 pb-1 flex items-baseline justify-between gap-3">
                    <div className="text-[11.5px] font-bold tracking-[.08em] uppercase text-[#C2255C]">Set by your teacher</div>
                    <span className="text-[11px] text-slate-400">{setWork.length} {setWork.length === 1 ? 'thing' : 'things'}</span>
                  </div>
                  <div className="px-3 py-3 space-y-1.5">
                    {setWork.map(a => {
                      const label = SKILLS[a.status.nextId]?.name;
                      return (
                        <div key={a.id} className="rounded-2xl px-3 py-3 bg-[#FFF0F5]">
                          <div className="flex items-baseline justify-between gap-2.5">
                            <span className="text-[15px] font-extrabold text-slate-900 leading-tight">{a.title}{a.school && <span className="block text-[11px] font-semibold text-slate-500 mt-0.5">From {a.school}</span>}</span>
                            <span className={`text-[11px] font-bold shrink-0 ${a.due.overdue ? 'text-[#C2255C]' : a.due.tone === 'urgent' ? 'text-amber-700' : 'text-slate-500'}`}>
                              {a.due.text}
                            </span>
                          </div>
                          <div className="mt-2 flex items-center gap-2.5">
                            <div className="h-2 flex-1 rounded-full bg-white overflow-hidden">
                              <div className="h-2 rounded-full bg-[#FF4F91]" style={{ width: `${a.status.percent}%` }} />
                            </div>
                            <span className="text-[11px] font-bold text-slate-600 tabular-nums shrink-0">{a.status.done} of {a.status.total}</span>
                          </div>
                          {a.status.complete ? (
                            <p className="mt-2 text-[13px] font-bold text-[#2A6B52]">Done — nothing left on this one.</p>
                          ) : (
                            <button onClick={() => startLesson(a.status.nextId)}
                              className="mt-2.5 h-10 px-4 rounded-full bg-slate-900 text-white text-[13px] font-bold hover:bg-slate-800 transition-colors">
                              {label ? `Start: ${label}` : 'Start'}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ===== TODAY'S SESSION — finite, ordered, with an end =====
                  Only worth showing when there is more than one thing in it:
                  with a single item the hero above has already named it, and
                  the list underneath just says the same words again. */}
              {todaySession.length > 1 ? (
                <div className="bg-white border border-slate-200 shadow-sm rounded-3xl overflow-hidden">
                  <div className="px-5 pt-4 pb-3">
                    {/* The hero above already says what today is and how long
                        it takes, so this is just the list's label. */}
                    <div className="text-[11.5px] font-bold tracking-[.08em] uppercase text-amber-700">Today's session</div>
                  </div>
                  <div className="px-3 pb-3 space-y-1.5">
                    {todaySession.map((item, idx) => (
                      <button key={`${item.kind}-${item.id}`} onClick={() => startSessionItem(item)}
                        className={`w-full text-left rounded-2xl px-3 py-3 flex items-center gap-3 transition-colors ${
                          idx === 0 ? 'bg-[#f5f6fc] border border-violet-100 hover:bg-[#eef0fb]' : 'hover:bg-slate-50'}`}>
                        <span className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-[13px] font-extrabold ${
                          idx === 0 ? 'bg-amber-400 text-slate-900' : 'bg-slate-100 text-slate-400'}`}>{idx + 1}</span>
                        <span className="flex-1 min-w-0">
                          <span className={`block text-[10.5px] font-bold tracking-[.08em] uppercase ${
                            item.kind === 'review' ? 'text-violet-500' : 'text-amber-700'}`}>
                            {item.kind === 'review' ? 'Review' : 'New skill'}
                          </span>
                          <span className="block text-[15px] font-bold text-slate-900 truncate leading-tight">{item.name}</span>
                        </span>
                        {idx === 0 && (
                          <span className="shrink-0 inline-flex items-center gap-1.5 bg-amber-400 text-slate-900 font-bold rounded-xl px-3.5 py-2 text-[13.5px]">
                            <Icon name="play" className="w-3.5 h-3.5" /> Start
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                  <div className="px-5 py-2.5 border-t border-slate-100 text-[12.5px] text-slate-400">
                    Finish these and you're done for today.
                  </div>
                </div>
              ) : todaySession.length === 1 ? null : (
                /* Nothing planned at all — offer the one next step instead. */
                <button onClick={cta.onClick} className="w-full text-left bg-white border border-slate-200 shadow-sm rounded-3xl p-5 flex items-center gap-4 hover:border-slate-300 transition-colors">
                  <div className="w-[68px] h-[68px] rounded-2xl bg-[#f5f6fc] border border-[#e8e9f6] flex items-center justify-center shrink-0 text-violet-500">
                    <Icon name={cta.icon} className="w-7 h-7" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[11.5px] font-bold tracking-[.08em] uppercase text-amber-700">{cta.label}</div>
                    <div className="text-[18px] font-extrabold tracking-tight text-slate-900 mt-1 leading-tight">{cta.sub}</div>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-2 bg-amber-400 text-slate-900 font-bold rounded-2xl px-5 py-2.5">
                    <Icon name="play" className="w-4 h-4" /> Go
                  </span>
                </button>
              )}

              {/* ===== PLACEMENT, EXPLAINED — a plan, not a verdict ===== */}
              {behindBy > 0 && catchUpSkills.length > 0 && (
                <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-5">
                  <div className="text-[11.5px] font-bold tracking-[.08em] uppercase text-violet-500">Where you stand</div>
                  <p className="text-[16px] text-slate-800 mt-1.5 leading-snug">
                    You're in <b>{gradeLabel(declaredG)}</b>, and you're solid all the way to <b>{gradeLabel(estimatedGrade)}</b>.
                    {' '}Here's what to close next — start at the top.
                  </p>
                  <div className="mt-3 space-y-1">
                    {catchUpSkills.slice(0, 4).map(s => (
                      <button key={s.id} onClick={() => startLesson(s.id)}
                        className="w-full text-left flex items-center gap-2.5 py-1.5 px-2 -mx-2 rounded-lg hover:bg-slate-50 transition-colors">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#ff7aac] shrink-0" />
                        <span className="text-[14.5px] text-slate-700 truncate flex-1">{s.name}</span>
                        <span className="text-[12px] text-slate-400 shrink-0">{gradeLabel(s.grade)}</span>
                      </button>
                    ))}
                  </div>
                  {catchUpSkills.length > 4 && (
                    <div className="text-[13px] text-slate-400 mt-2">More open up as you go.</div>
                  )}
                  <p className="text-[13px] text-slate-500 mt-3 pt-3 border-t border-slate-100">
                    Nothing here is a step backwards — it's the shortest route forward.
                  </p>
                </div>
              )}

              {/* Your path — the next few skills as designed cards with status */}
              {path.length > 0 && (
                <div className="bg-white border border-slate-200 shadow-sm rounded-2xl">
                  <div className="flex items-center justify-between px-5 pt-4 pb-1">
                    <span className="text-slate-800 font-semibold text-[15px]">Your path</span>
                    <button onClick={() => setActiveTab('path')} className="text-xs text-amber-600 hover:text-amber-700">View all →</button>
                  </div>
                  <div className="px-2 pb-2">
                    {path.slice(0, 4).map((it) => {
                      const sp = progress.skills[it.id] || {};
                      const status = sp.mastered ? 'done' : (sp.attempts ? 'prog' : 'next');
                      const min = SKILLS[it.id]?.minProblems || 5;
                      const pct = status === 'done' ? 100 : (sp.attempts ? Math.min(100, Math.round((sp.correct || 0) / min * 100)) : 0);
                      const tint = status === 'done' ? 'bg-emerald-100 text-emerald-700' : status === 'prog' ? 'bg-[#fff4e2] text-[#a5670a]' : 'bg-slate-100 text-slate-400';
                      const chipTxt = status === 'done' ? 'Mastered' : status === 'prog' ? 'In progress' : 'Up next';
                      return (
                        <button key={it.id} onClick={() => startLesson(it.id)} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-50 transition-colors text-left">
                          <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${tint}`}>
                            <Icon name={status === 'done' ? 'check' : 'play'} className="w-4 h-4" />
                          </span>
                          <span className="flex-1 min-w-0">
                            <span className="block text-[14px] font-semibold text-slate-900 truncate">{it.name || SKILLS[it.id]?.name}</span>
                            <span className="block text-xs text-slate-400 truncate">{SKILLS[it.id]?.strand || ''}</span>
                          </span>
                          <span className="hidden sm:block w-20 h-1.5 rounded-full bg-slate-100 overflow-hidden shrink-0"><span className="block h-full rounded-full bg-emerald-400" style={{ width: `${pct}%` }} /></span>
                          <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0 ${status === 'next' ? 'bg-slate-100 text-slate-500' : tint}`}>{chipTxt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Gaps */}
              {gaps.length > 0 && (
                <button onClick={() => setActiveTab('path')} className="w-full bg-white border border-slate-200 shadow-sm rounded-2xl p-4 text-left hover:border-slate-300 transition-colors">
                  <div className="text-amber-600 font-semibold mb-1">Where we’ll start</div>
                  <p className="text-xs text-slate-500 mb-2.5">A few foundations to build first — HOREB takes them one step at a time, so nothing piles up.</p>
                  <div className="flex flex-wrap gap-2">{gaps.slice(0, 3).map(g => <span key={g.id} className="px-2.5 py-1 bg-slate-100 rounded-lg text-xs text-slate-700">{g.name}</span>)}</div>
                </button>
              )}

              </div>{/* ===== end LEFT COLUMN ===== */}

              {/* ===== RIGHT COLUMN — the glanceable sidebar ===== */}
              <div className="space-y-4">
              {/* Join a class — surfaced from the sidebar's "+ Join a class" */}
              {showJoin && (joinAllowed || linkAllowed) && (
                <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-4">
                  {joinStatus === 'ok' ? (
                    <p className="text-sm text-emerald-600 font-medium">{linkAllowed ? 'Linked. Practice the school sets shows here, and the school sees only whether each skill was mastered.' : 'Joined. Your teacher can now see your progress.'}</p>
                  ) : (
                    <>
                      <p className="text-sm font-semibold text-slate-800 mb-1">{linkAllowed ? 'Link to your school' : 'Join your class'}</p>
                      <p className="text-xs text-slate-500 mb-2.5">{linkAllowed ? 'Type the code on the slip from school, for example WSL-K7QM2XPA-H3RT:' : 'Enter the code from your teacher:'}</p>
                      <div className="flex gap-2">
                        <input
                          value={joinCode}
                          onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                          onKeyDown={(e) => e.key === 'Enter' && joinClass()}
                          placeholder="K7QM2XPA"
                          className="flex-1 min-w-0 bg-slate-50 border border-slate-200 text-slate-900 rounded-xl px-3 py-2 text-sm font-mono tracking-wider focus:outline-none focus:ring-2 focus:ring-amber-400"
                        />
                        <button onClick={joinClass} disabled={joinStatus === 'joining' || !joinCode.trim()} className="px-4 py-2 bg-amber-400 text-slate-900 hover:bg-amber-300 disabled:opacity-40 rounded-xl text-sm font-bold transition-colors">
                          {joinStatus === 'joining' ? '…' : 'Join'}
                        </button>
                      </div>
                      {joinStatus && joinStatus !== 'joining' && joinStatus !== 'ok' && (
                        <p className="text-xs text-red-400 mt-1.5">{joinStatus}</p>
                      )}
                    </>
                  )}
                </div>
              )}

              {/* ===== WHO THIS IS =====
                  The board opens the rail with the learner, not with a
                  statistic: face, name, grade, level, and how much of their
                  own grade they hold. Desktop only — the phone already leads
                  with the greeting and the goal ring. */}
              <div className="hidden xl:block bg-white rounded-[28px] px-6 py-7 text-center">
                <span className="inline-block align-middle"><AvatarButton size={86} /></span>
                <div className="mt-3.5 text-[19px] font-extrabold tracking-tight text-slate-900 truncate">
                  {(activeLearner?.name || studentName || 'You').trim()}
                </div>
                <div className="mt-0.5 text-[13px] font-medium text-slate-500">{gradeLabel(homeGrade)}</div>

                {/* Level, read at a glance. The bars are decoration and say so
                    to a screen reader; the number is the thing. */}
                <div className="mt-5 flex items-end justify-center gap-3">
                  <span className="flex items-end gap-1" aria-hidden="true">
                    <span className="w-[7px] h-4 rounded-[3px] bg-slate-200" />
                    <span className="w-[7px] h-[26px] rounded-[3px] bg-slate-300" />
                    <span className="w-[7px] h-9 rounded-[3px] bg-amber-400" />
                  </span>
                  <span className="text-[62px] font-extrabold tracking-tighter text-slate-900 leading-[0.86] tabular-nums">
                    {getLevel(progress.totalXP || 0).level}
                  </span>
                  <span className="flex items-end gap-1" aria-hidden="true">
                    <span className="w-[7px] h-9 rounded-[3px] bg-[#FF4F91]" />
                    <span className="w-[7px] h-[26px] rounded-[3px] bg-slate-300" />
                    <span className="w-[7px] h-4 rounded-[3px] bg-slate-200" />
                  </span>
                </div>
                <div className="mt-2.5 text-[13px] font-semibold text-slate-500">Level {getLevel(progress.totalXP || 0).level}</div>

                <div className="mt-5 text-left">
                  <div className="flex justify-between text-[12px] font-bold text-slate-500 mb-1.5">
                    <span>{gradeLabel(homeGrade)} skills mastered</span>
                    <span className="text-slate-900 tabular-nums">{gradeMastered.done} of {gradeMastered.total}</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-2 rounded-full bg-slate-900" style={{ width: `${gradeMastered.pct}%` }} />
                  </div>
                </div>
              </div>

              {/* The picker opens under the card it belongs to, on whichever
                  screen the figure was tapped. */}
              <div className="hidden xl:block">{avatarSheet}</div>

              {/* Quick stats. On a phone these sit under the real content and a
                  zero reads as failure, so only earned numbers show; the full
                  set stays in the desktop rail (and always in Progress). */}
              {(() => {
                const all = [
                  { icon: 'target', val: `${scopedStats.percent}%`, label: 'Mastery', color: 'text-emerald-600', earned: scopedStats.percent > 0 },
                  { icon: 'zap', val: progress.totalXP || 0, label: 'XP', color: 'text-amber-500', earned: (progress.totalXP || 0) > 0 },
                  { icon: 'flame', val: progress.currentStreak || 0, label: 'Streak', color: 'text-orange-500', earned: (progress.currentStreak || 0) > 0 },
                  { icon: 'check', val: `${scopedStats.accuracy}%`, label: 'Accuracy', color: 'text-violet-500', earned: scopedStats.accuracy > 0 },
                ];
                const Tile = ({ s }) => (
                  <div key={s.label} className="bg-white border border-slate-200 shadow-sm rounded-2xl p-4 text-center">
                    <Icon name={s.icon} className={`w-4 h-4 mx-auto mb-1.5 ${s.color}`} />
                    <div className="text-xl font-bold leading-none text-slate-900 tabular-nums">{s.val}</div>
                    <div className="text-[10px] text-slate-400 uppercase tracking-wide mt-1">{s.label}</div>
                  </div>
                );
                const earned = all.filter(s => s.earned);
                return (
                  <>
                    {/* The board's pair rather than four tiles: days in a row,
                        and today's XP against the goal. Mastery and accuracy
                        moved into the profile card above, where "how much of
                        my grade do I hold" already lives. */}
                    <div className="hidden xl:grid grid-cols-2 gap-3.5">
                      <div className="bg-white rounded-[22px] px-4.5 py-4">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-[30px] font-extrabold tracking-tight text-slate-900 tabular-nums leading-none">{progress.currentStreak || 0}</span>
                          <Icon name="flame" className="w-4 h-4 text-[#FF4F91]" />
                        </div>
                        <div className="text-[12px] font-semibold text-slate-500 mt-1">days in a row</div>
                      </div>
                      <div className="bg-white rounded-[22px] px-4.5 py-4">
                        <div className="text-[30px] font-extrabold tracking-tight text-slate-900 leading-none tabular-nums">
                          {Math.min(todaysXP(progress), DAILY_GOAL_XP)}<span className="text-[16px] text-slate-400">/{DAILY_GOAL_XP}</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-slate-100 mt-2 overflow-hidden">
                          <div className="h-1.5 rounded-full bg-[#FF4F91]" style={{ width: `${dailyGoalPercent(progress)}%` }} />
                        </div>
                        <div className="text-[12px] font-semibold text-slate-500 mt-1.5">XP today</div>
                      </div>
                    </div>

                    {/* The board's dark card. For a learner who has already
                        been placed this is the retake, which was a grey text
                        link at the very bottom of the rail where nobody would
                        find it. */}
                    <button onClick={() => setView('welcome')}
                      className="hidden xl:block w-full text-left bg-slate-900 rounded-[28px] px-6 py-7 relative overflow-hidden">
                      <svg width="150" height="150" viewBox="0 0 150 150" aria-hidden="true" className="absolute -right-10 -bottom-10 opacity-50">
                        <circle cx="75" cy="75" r="74" fill="none" stroke="#3A3A42" strokeWidth="2" />
                        <circle cx="75" cy="75" r="50" fill="none" stroke="#3A3A42" strokeWidth="2" />
                        <circle cx="75" cy="75" r="26" fill="none" stroke="#3A3A42" strokeWidth="2" />
                      </svg>
                      <span className="relative block text-[26px] font-extrabold leading-tight tracking-tight text-white">
                        {progress.diagnosed ? 'Moved on since the check?' : 'Not sure where to begin?'}
                      </span>
                      <span className="relative block text-[14px] leading-relaxed font-medium text-slate-400 mt-3">
                        {progress.diagnosed
                          ? 'Take it again and the plan starts from where you are now. No marks, no pass or fail.'
                          : 'The check asks about 20 questions and finds the right place to start. No marks, no pass or fail.'}
                      </span>
                      <span className="relative inline-flex items-center h-[50px] px-6 mt-5 rounded-full bg-white text-slate-900 font-bold text-[15px]">
                        {progress.diagnosed ? 'Retake the check' : 'Start the check'}
                      </span>
                    </button>
                    {earned.length > 0 && (
                      <div className={`xl:hidden grid gap-2.5 ${earned.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
                        {earned.map(s => <Tile key={s.label} s={s} />)}
                      </div>
                    )}
                  </>
                );
              })()}

              {/* Live tutoring — a first-class door, not a footnote. Practice
                  and a real tutor are the two halves of the same promise. */}
              {onFindTutor && (
                <div className="bg-slate-900 text-white rounded-lg p-5 -rotate-1">
                  <div className="text-[12px] font-extrabold tracking-[.1em] uppercase text-[#ff7aac]" style={{ fontFamily: 'inherit', letterSpacing: '.1em' }}>Live help</div>
                  <div className="text-[22px] font-extrabold leading-tight mt-1">A tutor for the stuck part</div>
                  <p className="text-[13.5px] text-[#c9c9d1] mt-1 mb-3.5">Stuck on something, or want a person to walk it through with you? A checked Kenyan tutor, live, one to one.</p>
                  <button onClick={onFindTutor} className="bg-white hover:bg-slate-100 text-slate-900 rounded-lg px-5 py-2.5 text-[15px] font-bold transition-colors">Find a live tutor</button>
                </div>
              )}

              {/* Recent badges */}
              <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-slate-800 font-semibold">Recent badges</span>
                  <button onClick={() => setActiveTab('awards')} className="text-xs text-amber-600 hover:text-amber-700">All →</button>
                </div>
                {recentBadges.length > 0 ? (
                  <div className="flex gap-3">{recentBadges.map(a => (
                    <div key={a.id} className="flex-1 bg-amber-50 border border-amber-200 rounded-xl p-3 text-center">
                      <Icon name={a.icon} className="w-6 h-6 mx-auto mb-1 text-amber-600" />
                      <div className="text-[11px] font-medium text-amber-800 leading-tight">{a.name}</div>
                    </div>
                  ))}</div>
                ) : (
                  <p className="text-xs text-slate-400">No badges yet — finish a lesson to earn your first one.</p>
                )}
              </div>

              {/* Retake — phone only; the desktop rail has the dark card. */}
              <button onClick={() => setView('welcome')} className="xl:hidden w-full text-center text-xs text-slate-400 hover:text-slate-700 py-2 transition-colors">Retake the check</button>
              </div>{/* ===== end RIGHT COLUMN ===== */}
            </div>
          );
        })()}

        {/* ========== PATH TAB ========== */}
        {activeTab === 'path' && (
          <div>
            {/* Review banner */}
            {reviews.length > 0 && (
              <button onClick={startReview} className="w-full bg-[#f5f6fc] border border-[#d3daf0] rounded-2xl p-4 mb-4 flex items-center justify-between hover:bg-[#eef0fb] transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-violet-500 text-white rounded-xl flex items-center justify-center"><Icon name="refresh" className="w-5 h-5" /></div>
                  <div className="text-left">
                    <div className="font-semibold text-slate-900">Review Session</div>
                    <div className="text-xs text-violet-500">{reviews.length} skills due — timed & interleaved</div>
                  </div>
                </div>
                <Icon name="arrow" className="w-5 h-5 text-violet-500" />
              </button>
            )}

            {/* Gaps alert */}
            {gaps.length > 0 && (
              <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-4 mb-4">
                <div className="flex items-center gap-2 text-amber-600 font-semibold mb-2"><Icon name="target" className="w-5 h-5" /> Foundations to build first</div>
                <p className="text-sm text-slate-500 mb-3">HOREB starts here and builds up from these, one step at a time:</p>
                <div className="flex flex-wrap gap-2">{gaps.slice(0, 3).map(g => <span key={g.id} className="px-2.5 py-1 bg-slate-100 rounded-lg text-sm text-slate-700">{g.name}</span>)}</div>
              </div>
            )}

            {/* Recommended path */}
            <h2 className="text-lg font-semibold mb-3 flex items-center gap-2 text-slate-900"><Icon name="target" className="w-5 h-5 text-emerald-400" /> Your Learning Path</h2>
            {path.length > 0 ? (
              <div className="space-y-2 mb-6">{path.map((s, i) => (
                <button key={s.id} onClick={() => startLesson(s.id)} className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-colors ${s.type === 'gap' ? 'bg-[#fdf2ef] border-[#f2cdc2] hover:bg-[#fbe9e3]' : s.type === 'review' ? 'bg-[#f5f6fc] border-[#d3daf0] hover:bg-[#eef0fb]' : s.type === 'remediation' ? 'bg-[#fff7ec] border-[#f6e2bd]' : 'bg-white border-slate-200 hover:border-slate-300'}`}>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold text-white shrink-0 ${s.type === 'gap' ? 'bg-amber-600' : s.type === 'review' ? 'bg-violet-500' : 'bg-emerald-400'}`}>{i + 1}</div>
                  <div className="flex-1 text-left">
                    <div className="font-medium text-slate-900 flex items-center gap-2">{s.name}{s.critical && <Icon name="zap" className="w-4 h-4 text-amber-500" />}</div>
                    <div className="text-xs text-slate-500">{s.type === 'gap' ? s.reason : s.type === 'review' ? `Review (${s.daysSince}d ago)` : `Grade ${s.grade} — ${s.strand}`}</div>
                  </div>
                  <Icon name="arrow" className="w-5 h-5 text-slate-300" />
                </button>
              ))}</div>
            ) : (
              <div className="text-center text-slate-500 py-8">
                <Icon name="trophy" className="w-12 h-12 text-amber-500 mx-auto mb-3" />
                <p className="font-semibold mb-1 text-slate-900">Amazing work!</p>
                <p className="text-sm">All available skills are mastered. Check back for reviews.</p>
              </div>
            )}

            {/* Overall progress — scoped to the active curriculum (enrichment excluded) */}
            <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-4 mb-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-slate-700">{curriculum === NATIVE ? 'Overall Mastery' : 'In-syllabus Mastery'}</span>
                <span className="text-emerald-600 font-bold">{scopedStats.percent}% ({scopedStats.mastered}/{scopedStats.total})</span>
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden mb-4"><div className="h-full bg-emerald-400 transition-all" style={{ width: `${scopedStats.percent}%` }} /></div>
              <div className="grid grid-cols-3 gap-2 text-center text-sm">{scopedStrandStats.map(s => (
                <div key={s.name} className="bg-slate-50 border border-slate-100 rounded-lg p-2">
                  <div className="text-slate-500 text-xs">{s.name}</div>
                  <div className="font-bold text-slate-900">{s.assessed ? `${s.percent}%` : '—'}</div>
                  {s.accuracy !== null && s.accuracy < 70 && <div className="text-xs text-amber-600">{s.accuracy}%</div>}
                </div>
              ))}</div>
            </div>
          </div>
        )}

        {/* ========== SKILLS TAB ========== */}
        {activeTab === 'skills' && (
          <div className="space-y-3">
            {(() => {
              // Group all skills by the active curriculum's band (grade/stage),
              // falling back to native grade for untagged skills so nothing is
              // hidden — out-of-scope skills are labelled "enrichment" instead.
              const byBand = {};
              Object.values(sub.skills).forEach(s => {
                const g = gradeOf(s, curriculum);
                (byBand[g] = byBand[g] || []).push(s);
              });
              return Object.keys(byBand).map(Number).sort((a, b) => a - b);
            })().map(grade => {
              const q = skillQuery.trim().toLowerCase();
              const gradeSkills = Object.values(sub.skills)
                .filter(s => gradeOf(s, curriculum) === grade)
                .filter(s => !q || s.name.toLowerCase().includes(q));
              // A search with its results collapsed behind a grade heading is
              // not a search, so every band holding a match opens itself.
              if (q && !gradeSkills.length) return null;
              const mastered = gradeSkills.filter(s => progress.skills[s.id]?.mastered).length;
              const isExp = q ? true : expanded === grade;

              // Group by the active curriculum's strand within the band
              const byStrand = {};
              gradeSkills.forEach(s => {
                const strand = strandOf(s, curriculum);
                if (!byStrand[strand]) byStrand[strand] = [];
                byStrand[strand].push(s);
              });

              return (
                <div key={grade}>
                  <button onClick={() => setExpanded(isExp ? null : grade)} className="w-full flex items-center justify-between bg-white border border-slate-200 shadow-sm rounded-2xl p-4 hover:border-slate-300 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg text-white ${grade <= 6 ? 'bg-emerald-400' : grade <= 8 ? 'bg-violet-500' : grade <= 10 ? 'bg-purple-500' : 'bg-rose-500'}`}>{grade}</div>
                      <div className="text-left">
                        <div className="font-semibold text-slate-900">{gradeLabel(grade)}</div>
                        <div className="text-sm text-slate-500">{mastered}/{gradeSkills.length} mastered</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-emerald-400" style={{ width: `${(mastered / gradeSkills.length) * 100}%` }} /></div>
                      <Icon name={isExp ? 'up' : 'down'} className="w-5 h-5 text-slate-400" />
                    </div>
                  </button>
                  {isExp && (
                    <div className="mt-2 space-y-3 pl-2">
                      {Object.entries(byStrand).map(([strand, skills]) => (
                        <div key={strand}>
                          <div className="text-xs text-slate-400 uppercase tracking-wider mb-1 px-2">{strand}</div>
                          <div className="space-y-1">{skills.map(skill => {
                            const status = getStatus(skill.id, progress, ctx);
                            const sp = progress.skills[skill.id];
                            return (
                              <button key={skill.id} onClick={() => status !== 'locked' && startLesson(skill.id)} disabled={status === 'locked'} className={`w-full flex items-center gap-3 p-3 rounded-xl transition-colors ${status === 'locked' ? 'bg-slate-50 border border-slate-100 opacity-70 cursor-not-allowed' : status === 'mastered' ? 'bg-emerald-100 border border-[#cfe0bd] hover:bg-[#e6efd9]' : status === 'in_progress' ? 'bg-[#f5f6fc] border border-[#e8e9f6] hover:bg-[#eef0fb]' : 'bg-white border border-slate-200 hover:border-slate-300'}`}>
                                <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-white shrink-0 ${status === 'locked' ? 'bg-slate-300' : status === 'mastered' ? 'bg-emerald-400' : status === 'in_progress' ? 'bg-violet-500' : 'bg-slate-300'}`}>
                                  {status === 'locked' ? <Icon name="lock" className="w-3.5 h-3.5" /> : status === 'mastered' ? <Icon name="check" className="w-3.5 h-3.5" /> : status === 'in_progress' ? <Icon name="trend" className="w-3.5 h-3.5" /> : <Icon name="play" className="w-3.5 h-3.5" />}
                                </div>
                                <div className="flex-1 text-left">
                                  <div className="text-sm font-medium text-slate-900 flex items-center gap-2">{skill.name}{skill.critical && <Icon name="zap" className="w-3.5 h-3.5 text-amber-500" />}{isEnrichment(skill, curriculum) && <span className="text-[10px] uppercase tracking-wide text-amber-700 bg-amber-100 rounded px-1.5 py-0.5">Enrichment</span>}</div>
                                  {sp?.attempts > 0 && <div className="text-xs text-slate-400">{sp.correct}/{sp.attempts} ({Math.round((sp.correct / sp.attempts) * 100)}%)</div>}
                                </div>
                              </button>
                            );
                          })}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ========== STATS TAB ========== */}
        {activeTab === 'stats' && (
          <div className="space-y-4">
            {/* Your Level — surfaces the engine's actual measurement (or a JS estimate) */}
            <div className="bg-gradient-to-br from-emerald-100 to-white border border-[#cfe0bd] rounded-2xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[11px] uppercase tracking-wide text-emerald-600 mb-1">Your current level</div>
                  <div className="text-2xl font-bold leading-tight text-slate-900">{gradeLabel(estimatedGrade)}</div>
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-2">Set by your check and updated as you practise — it moves down if a grade stops holding, and up once you've outgrown one.</p>
            </div>

            {/* Big numbers */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-4 text-center">
                <div className="text-3xl font-bold text-emerald-600">{scopedStats.mastered}</div>
                <div className="text-sm text-slate-500">Skills Mastered</div>
              </div>
              <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-4 text-center">
                <div className="text-3xl font-bold text-amber-500">{progress.totalXP || 0}</div>
                <div className="text-sm text-slate-500">Total XP</div>
              </div>
              <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-4 text-center">
                <div className="text-3xl font-bold text-violet-500">{scopedStats.accuracy}%</div>
                <div className="text-sm text-slate-500">Accuracy</div>
              </div>
              <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-4 text-center">
                <div className="text-3xl font-bold text-orange-500">{progress.currentStreak || 0}</div>
                <div className="text-sm text-slate-500">Day Streak</div>
              </div>
            </div>

            {/* In-scope mastery + enrichment note */}
            <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-slate-700">{curriculum === NATIVE ? 'Overall mastery' : 'In-syllabus mastery'}</span>
                <span className="text-emerald-600 font-bold">{scopedStats.percent}% ({scopedStats.mastered}/{scopedStats.total})</span>
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-emerald-400 transition-all" style={{ width: `${scopedStats.percent}%` }} /></div>
              {scopedStats.enrichment > 0 && (
                <p className="text-xs text-amber-700 mt-2">+ {scopedStats.enrichment} enrichment skill{scopedStats.enrichment === 1 ? '' : 's'} beyond the {curriculaOptions.find(c => c.id === curriculum)?.shortName || ''} syllabus — explore them anytime in All Skills.</p>
              )}
            </div>

            {/* Grade/Stage breakdown — curriculum-aware labels */}
            <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-4">
              <h3 className="font-semibold mb-3 text-slate-900">{getCurriculum(curriculum).bandLabel} Progress</h3>
              <div className="space-y-2">{scopedGradeStats.map(gs => (
                <div key={gs.grade} className="flex items-center gap-3">
                  <span className="text-sm text-slate-500 w-28 truncate" title={gradeLabel(gs.grade)}>{gradeLabel(gs.grade)}</span>
                  <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-emerald-400 transition-all" style={{ width: `${gs.percent}%` }} /></div>
                  <span className="text-sm font-medium w-12 text-right text-slate-700">{gs.percent}%</span>
                </div>
              ))}</div>
            </div>

            {/* Strand breakdown — with engine level + "not assessed" clarity */}
            <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-4">
              <h3 className="font-semibold mb-3 text-slate-900">Strand Mastery</h3>
              <div className="space-y-2">{scopedStrandStats.map(ss => {
                return (
                  <div key={ss.name} className="flex items-center gap-3">
                    <span className="text-sm text-slate-500 w-24 truncate" title={ss.name}>{ss.name}</span>
                    <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden"><div className={`h-full transition-all ${ss.assessed ? 'bg-emerald-400' : 'bg-slate-200'}`} style={{ width: `${ss.percent}%` }} /></div>
                    {ss.assessed
                      ? <span className="text-sm font-medium w-16 text-right text-slate-700">{`${ss.mastered}/${ss.total}`}</span>
                      : <span className="text-xs text-slate-400 w-16 text-right">not assessed</span>}
                  </div>
                );
              })}</div>
            </div>

            {/* Actions */}
            <div className="space-y-2">
              <button onClick={() => setView('welcome')} className="w-full p-3 bg-white border border-slate-200 rounded-2xl text-violet-500 hover:bg-slate-50 transition-colors text-sm font-medium">Retake Diagnostic Test</button>
            </div>
          </div>
        )}

        {/* ========== AWARDS TAB ========== */}
        {activeTab === 'awards' && (() => {
          const unlocked = new Set(progress.achievements || []);
          return (
            <div className="space-y-4">
              <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-4 text-center">
                <div className="text-2xl font-bold text-amber-500">{unlocked.size}<span className="text-slate-400 text-lg">/{ACHIEVEMENTS.length}</span></div>
                <div className="text-sm text-slate-500">Badges earned — keep going, every one is a win!</div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {ACHIEVEMENTS.map(a => {
                  const got = unlocked.has(a.id);
                  return (
                    <div key={a.id} className={`rounded-2xl p-4 text-center border shadow-sm transition-colors ${got ? 'bg-amber-50 border-amber-200' : 'bg-white border-slate-200'}`}>
                      <Icon name={a.icon} className={`w-7 h-7 mx-auto mb-1 ${got ? 'text-amber-600' : 'text-slate-300'}`} />
                      <div className={`text-sm font-semibold ${got ? 'text-slate-900' : 'text-slate-400'}`}>{a.name}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{a.desc}</div>
                      {got && <div className="text-[10px] uppercase tracking-wide text-amber-600 mt-1">Earned</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* Footer */}
        <div className="mt-8 text-center text-slate-600 text-xs space-y-1 pb-8">
          <p>Adaptive learning path · Spaced repetition · Knowledge graph</p>
        </div>
        </div>
</AppShell>
  );
}

export default AIMastery;
