import React, { useMemo, useState } from 'react';
import { loadLocalProgress } from '../ai-tutor/progressStore.js';
import { findMissingStep, skillLabel } from './missingStep.js';
import { SiteIcon, Logo } from './ui.jsx';
import { CHILD_CONSENT_TEXT } from '../family/consent.js';

// The free check runs HOREB as a guest: progress lives on this device only,
// under the base local key, until the parent saves it to an account.
const CHECK_KEY = 'tg_check';           // { name, grade, startedAt, consent }
export const SAVE_FLAG = 'tg_check_save'; // set when the parent taps "Save the plan"
export const FOCUS_KEY = 'tg_focus';      // { skill, learner } carried into tutor search

const read = (k, store = localStorage) => { try { return JSON.parse(store.getItem(k) || 'null'); } catch { return null; } };
const write = (k, v, store = localStorage) => { try { store.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } };

export const getCheck = () => read(CHECK_KEY);
// The parent's consent tick from "Save the plan", kept with the guest check so it
// survives the sign-up round trip. Without it the check is saved as the
// parent's own progress, never as a new child (src/site/claim.js).
export const setCheckConsent = (consent) => { const c = read(CHECK_KEY); if (c) write(CHECK_KEY, { ...c, consent: !!consent }); };
export const getGuestProgress = () => loadLocalProgress(undefined);
export const clearGuestCheck = () => {
  try { localStorage.removeItem('tutagora_ai_v2'); localStorage.removeItem(CHECK_KEY); localStorage.removeItem(SAVE_FLAG); } catch { /* ignore */ }
};
export const getFocus = () => read(FOCUS_KEY, sessionStorage);
export const setFocus = (v) => { if (v) write(FOCUS_KEY, v, sessionStorage); else { try { sessionStorage.removeItem(FOCUS_KEY); } catch { /* ignore */ } } };

// The school's curriculum. The parent must choose; there is no default.
const CURRICULA = [
  { id: 'cbc', name: 'CBC / CBE', note: 'Most Kenyan public and private schools' },
  { id: 'cambridge', name: 'Cambridge', note: 'International schools' },
];

const FlowBar = ({ label, onLeave }) => (
  <div className="flowbar"><div className="in">
    <Logo onClick={onLeave} />
    <span className="step">{label}</span>
    <button type="button" className="x" onClick={onLeave}><SiteIcon name="x" />Leave</button>
  </div></div>
);

// Step 1: who is taking it, and which grade. Then hand the phone over.
export function CheckStart({ initialGrade, onStart, onResume, onLeave, onSeeResult }) {
  const prev = getCheck();
  // A check left half-way (refresh, phone call, app switch) can carry on
  // from the same question instead of starting over.
  const guest = getGuestProgress();
  const answeredSoFar = guest?.diagInProgress?.answered?.length || 0;
  const canResume = !!prev && !guest?.diagnosed && answeredSoFar > 0;
  const hasResult = !!prev && !!guest?.diagnosed;
  const [name, setName] = useState(prev?.name || '');
  const [grade, setGrade] = useState(initialGrade || prev?.grade || null);
  const [curriculum, setCurriculum] = useState(prev?.curriculum || null);
  const who = name.trim() || 'your child';

  const start = () => {
    if (!name.trim() || !grade || !curriculum) return;
    // A new check always starts clean on this device.
    clearGuestCheck();
    write(CHECK_KEY, { name: name.trim(), grade, curriculum, startedAt: new Date().toISOString() });
    onStart(grade, curriculum);
  };

  return (
    <div className="tg flow">
      <FlowBar label="Free maths check" onLeave={onLeave} />
      <div className="stage">
        <div className="card">
          {(canResume || hasResult) && (
            <div className="resume">
              <div><b>{canResume ? `${prev.name || 'Your child'}'s check is half done` : `${prev.name ? `${prev.name}'s` : 'Your'} result is ready`}</b>
                <span>{canResume ? `${answeredSoFar} question${answeredSoFar === 1 ? '' : 's'} answered. Carry on from the same question.` : 'See the missing step and the plan.'}</span></div>
              <button type="button" className="btn" onClick={canResume ? onResume : onSeeResult}>{canResume ? 'Continue' : 'See result'} <SiteIcon name="arrow" /></button>
            </div>
          )}
          <div className="kicker">{canResume || hasResult ? 'Or start a new check' : 'Free · about 20 minutes · no account'}</div>
          <h1 className="display" style={{ marginTop: 10 }}>Let's find the step.</h1>
          <p className="lead">Questions start easy and adapt to each answer. There's no score and no pass or fail. We're only looking for where to start.</p>
          <label className="field"><span>Child's first name</span>
            <input className="inp" value={name} onChange={e => setName(e.target.value)} autoComplete="off" maxLength={40} placeholder="e.g. Amani" /></label>
          <div className="field"><span>Which grade are they in?</span>
            <div className="chips" role="group" aria-label="Grade">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(g => (
                <button key={g} type="button" className="chip" aria-pressed={grade === g} onClick={() => setGrade(g)}>Grade {g}</button>
              ))}
            </div>
          </div>
          <div className="field"><span>Which curriculum does their school follow?</span>
            <div className="curpick" role="group" aria-label="Curriculum">
              {CURRICULA.map(c => (
                <button key={c.id} type="button" aria-pressed={curriculum === c.id} onClick={() => setCurriculum(c.id)}><b>{c.name}</b><small>{c.note}</small></button>
              ))}
            </div>
            <p className="fine" style={{ margin: '8px 0 0' }}>Not sure? Check the school report, or ask the class teacher.</p>
          </div>
          <button type="button" className="btn full startbtn" onClick={start} disabled={!name.trim() || !grade || !curriculum}>
            {!name.trim() ? "Add your child's name first" : !grade ? 'Pick a grade first' : !curriculum ? 'Pick a curriculum first' : <>Start the check <SiteIcon name="arrow" /></>}
          </button>
          <div className="handnote"><SiteIcon name="phone" /><div>Now hand the phone to <b>{who}</b>. Let them try every question on their own. A wrong answer is fine and helps us. "I haven't learned this yet" is only for something truly new.</div></div>
        </div>
      </div>
    </div>
  );
}

// Step 3: the result. One missing step, what it rests on, what rests on it.
// With `saved` ({ progress, name, grade }) it shows a child's saved plan from
// their account instead: it follows their practice, and its button starts
// practice instead of saving.
export function CheckResult({ onSave, onRetake, onFindTutor, onLeave, user, saved = null, onStart, priceLine = null, practisedDays = 0 }) {
  const check = saved ? { name: saved.name, grade: saved.grade } : getCheck();
  const progress = useMemo(() => (saved ? saved.progress : getGuestProgress()), [saved]);
  const r = useMemo(() => findMissingStep(progress), [progress]);
  const [showAnyway, setShowAnyway] = useState(false);
  const [consent, setConsent] = useState(!!check?.consent);

  if (!progress?.diagnosed || !r.missing) {
    return (
      <div className="tg flow">
        <FlowBar label="Free maths check" onLeave={onLeave} />
        <div className="stage"><div className="card">
          <h1 className="display">{saved ? `No check for ${check.name} yet.` : 'No check on this device yet.'}</h1>
          <p className="lead">{saved ? `It runs at the start of ${check.name}'s first practice and takes about twenty minutes. The plan appears here after it.` : "It takes about twenty minutes and it's free."}</p>
          <button type="button" className="btn" onClick={saved ? onStart : onRetake}>{saved ? `Start ${check.name}'s check` : 'Start the free check'} <SiteIcon name="arrow" /></button>
        </div></div>
      </div>
    );
  }

  // Mostly skipped: we don't know enough to place them, so say that rather
  // than show a Grade 1 result to the parent of a Grade 5 child.
  const st = progress.diagStats;
  if (st && st.answered >= 5 && st.skipped / st.answered >= 0.6 && !showAnyway) {
    const who = check?.name || 'Your child';
    return (
      <div className="tg flow">
        <FlowBar label="Free maths check" onLeave={onLeave} />
        <div className="stage"><div className="card">
          <div className="kicker">{check?.name ? `${check.name}'s check` : 'Your check'}</div>
          <h1 className="display" style={{ marginTop: 10 }}>{who} skipped most of the questions.</h1>
          <p className="lead">That's okay, and it happens a lot. It just means we can't tell yet where {check?.name || 'they'} should start. They tapped "I haven't learned this yet" on {st.skipped} of {st.answered} questions.</p>
          <ol className="tips">
            <li>Sit next to {check?.name || 'them'} while they do it.</li>
            <li>Let them try each question, even if they're unsure. A wrong answer helps us too.</li>
            <li>Only tap "I haven't learned this yet" when it's truly new.</li>
          </ol>
          <button type="button" className="btn full" onClick={onRetake}>Try again together <SiteIcon name="arrow" /></button>
          <p className="fine" style={{ marginTop: 14, textAlign: 'center' }}><button type="button" className="linkbtn" onClick={() => setShowAnyway(true)}>See the starting point anyway</button></p>
        </div></div>
      </div>
    );
  }

  const name = check?.name || 'Your child';
  const grade = progress.declaredGrade || check?.grade;
  const missing = skillLabel(r.missing);
  const solid = r.solid.map(id => skillLabel(id)).filter(Boolean);
  const next = r.next.map(id => skillLabel(id)).filter(Boolean);
  const others = r.otherGaps.map(id => skillLabel(id)).filter(Boolean);
  // What the check actually covered, from the counts the check itself saved.
  //
  // The check now asks one question on every topic (sub-strand) of the
  // learner's grade, then follows each miss down to where it holds. That is a
  // real sweep of the syllabus — and still one question per topic, so it finds
  // a starting point rather than certifying a year. The headline says what
  // happened; this line says how much was looked at.
  //
  // It must NOT be counted from the skills the diagnostic flagged: credit
  // propagation flags about five skills per question asked, and an earlier
  // version of this line counted those, overstating the questions fivefold.
  const ds = progress.diagStats || {};
  const headline = r.allClear
    ? `${name} answered everything we asked. Here's the next step.`
    : `Here's the first gap we found for ${name}.`;
  const coverage = ds.subStrandsInGrade && ds.sweptGrade
    ? `: ${ds.subStrandsSwept === ds.subStrandsInGrade ? 'one on each of the' : `one on ${ds.subStrandsSwept} of the`} ${ds.subStrandsInGrade} topics in the Grade ${ds.sweptGrade} syllabus, then follow-ups wherever something was missed`
    : '';
  const scopeLine = ds.questions
    ? `Based on ${ds.questions} question${ds.questions === 1 ? '' : 's'}${coverage}. That finds a starting point, not a full report — the daily practice keeps checking as ${name} goes.`
    : `This check finds a starting point, not a full report. The daily practice keeps checking as ${name} goes.`;

  return (
    <div className={`tg${framed ? ' inframe' : ''}`}>
      {!framed && <nav className="nav onbrand"><div className="in">
        {saved
          ? <button type="button" className="txt" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'none', border: 0, padding: 0, cursor: 'pointer', fontWeight: 700 }} onClick={onLeave}><SiteIcon name="back" style={{ width: 18, height: 18 }} />Dashboard</button>
          : <Logo onClick={onLeave} />}
        {!saved && <div className="right"><button type="button" className="txt" onClick={onRetake}>Retake</button></div>}
      </div></nav>}
      <section className="rhero"><div className="in">
        <div>
          <div className="kicker">{saved ? `${check.name}'s plan` : check?.name ? `${check.name}'s check` : 'Your check'}{grade ? ` · Grade ${grade}` : ''}</div>
          <h1 className="display" style={{ marginTop: 12 }}>{headline}</h1>
          <p>{r.allClear
            ? 'Nothing we asked about came back missing. The daily plan starts here and keeps building.'
            : `Of what we asked, this is the lowest step that broke. Fix it and the work built on it gets easier.`}</p>
          {scopeLine && <p className="fine" style={{ marginTop: 10, opacity: 0.85 }}>{scopeLine}</p>}
        </div>
        <div className="found">
          <div className="kicker">{saved ? 'Working on now' : r.allClear ? 'The next step' : 'The missing step'}</div>
          <b>{missing.name}</b>
          <span>{saved
            ? `A Grade ${missing.grade} skill · ${practisedDays > 0 ? `practised on ${practisedDays} day${practisedDays === 1 ? '' : 's'} so far` : 'starts with the first practice'}`
            : `A Grade ${missing.grade} skill. 15 minutes a day on a phone or tablet.`}</span>
        </div>
      </div></section>

      <section className="sec"><div className="in">
        <div className="kicker">Why this one</div>
        <h2 className="display" style={{ marginTop: 8 }}>Maths is a ladder. Here's the rung.</h2>
        <p className="sub">Each skill stands on the ones before it. Fix the lowest missing one first, and everything above it gets easier.</p>
        <div className="chain">
          {solid.map(s => <div key={s.id} className="link ok"><span className="stt"><SiteIcon name="check" style={{ width: 14, height: 14 }} />Solid</span><h3>{s.name}</h3><p>Grade {s.grade}</p></div>)}
          <div className="link gap"><span className="stt">{r.allClear ? 'Next step' : 'Missing step'}</span><h3>{missing.name}</h3><p>Grade {missing.grade}</p></div>
          {next.map((s, i) => <div key={s.id} className="link next"><span className="stt"><SiteIcon name="lock" style={{ width: 14, height: 14 }} />{i === 0 ? 'Next' : 'Then'}</span><h3>{s.name}</h3><p>Grade {s.grade} · stands on it</p></div>)}
        </div>
      </div></section>

      <section className="sec tight"><div className="in">
        <h2 className="display">The plan</h2>
        <p className="sub">15 minutes a day. Each day ends, so {check?.name || 'your child'} knows when they're done.</p>
        <div className="plan">
          <div className="pl">
            <div className="kicker muted">{saved ? 'Now' : 'Starting today'}</div>
            <h3>{missing.name}</h3>
            <ol><li>Short reviews of what's already solid, so every day starts with wins</li><li>One new idea at a time, with pictures first where it helps</li><li>A quick re-check once it sticks</li></ol>
          </div>
          <div className={`pl${saved ? '' : ' locked'}`}>
            <div className={saved ? '' : 'blur'} aria-hidden={saved ? undefined : 'true'}>
              <div className="kicker muted">After that</div>
              <h3>{others.length ? `${others.length} more gap${others.length === 1 ? '' : 's'} we found` : 'Your full plan'}</h3>
              <ul>{(others.length ? others : [{ id: 'a', name: 'The next skills in order' }, { id: 'b', name: 'Reviews to keep it solid' }]).slice(0, 4).map(o => <li key={o.id}>{o.name}</li>)}</ul>
            </div>
            {!saved && <div className="over"><div><SiteIcon name="lock" />Save the plan to see the full list</div></div>}
          </div>
        </div>
        <p className="fine" style={{ marginTop: 14 }}>Want help faster? A tutor can take this exact skill in a live lesson. <button type="button" className="linkbtn" onClick={() => onFindTutor(missing.name, check?.name)}>See tutors</button></p>
      </div></section>

      {saved ? (
        <div className="stickybar"><div className="in">
          <div><b>15 minutes today.</b> {priceLine && <span className="muted">{priceLine}</span>}</div>
          <button type="button" className="btn" onClick={onStart}>Start {check.name}'s practice <SiteIcon name="arrow" /></button>
        </div></div>
      ) : (
        <div className="stickybar"><div className="in">
          <div><b>{user ? `Save ${check?.name ? `${check.name}'s` : 'the'} plan to your account.` : `Save ${check?.name ? `${check.name}'s` : 'the'} plan.`}</b> <span className="muted">Free. Google or email.</span>
            {check?.name && (
              <label className="fine" style={{ display: 'flex', gap: 8, alignItems: 'flex-start', marginTop: 8 }}>
                <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} style={{ marginTop: 3 }} />
                <span>{CHILD_CONSENT_TEXT} Without this tick the plan is saved to your own account, not as {check.name}'s.</span>
              </label>
            )}
          </div>
          <button type="button" className="btn" onClick={() => onSave(!!check?.name && consent)}>Save the plan <SiteIcon name="arrow" /></button>
        </div></div>
      )}
    </div>
  );
}
