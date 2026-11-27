// ============================================================================
// NO WRONG OPTION MAY BE A TRUE EQUATION FOR THE STORY (27 Nov 2026).
// The blind review found equation families where a "wrong" option was the same equation rearranged or solved
// ("x = 40 ÷ 5" beside the key "5x = 40", "m = 150" beside "m − 50 = 100"), so two options were right in every draw.
// An option is an equation here when it is "<side> = <side>" in numbers, + − × ÷ * / ( ) and ONE letter (5x is 5 × x).
// The key is solved for its letter (one-step and linear equations: the value that makes both sides equal), then every
// wrong option is evaluated at that value. A wrong option that is true there is equivalent to the key, and the draw is
// refused (core.js drawFamily draws again; a family that can only make such draws fails loudly).
// ============================================================================

const OPS = /^[0-9a-z+\-*/().\s]+$/;

/** "5x − 3 = 12" -> { letter: 'x', left, right } with sides as JS expressions, or null when it is not a one-letter equation. */
export const parseEquation = (text) => {
  const t = String(text).replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/,(?=\d{3})/g, '').trim();
  const parts = t.split('=');
  if (parts.length !== 2 || !parts[0].trim() || !parts[1].trim()) return null;
  const letters = [...new Set(t.match(/[a-z]+/gi) || [])];
  if (letters.length !== 1 || letters[0].length !== 1) return null;
  const letter = letters[0];
  if (!OPS.test(t.replace(new RegExp(letter, 'g'), 'v').toLowerCase().replace(/=/g, ''))) return null;
  const side = (s) => s.trim()
    .replace(new RegExp(`(\\d|\\))\\s*${letter}`, 'g'), '$1*v')        // 5x, (2)x -> 5*v
    .replace(new RegExp(`${letter}\\s*(\\d|\\()`, 'g'), 'v*$1')         // x2 (rare)
    .replace(new RegExp(letter, 'g'), 'v');
  return { letter, left: side(parts[0]), right: side(parts[1]) };
};

const value = (expr, v) => {
  try { const r = Function('v', `"use strict"; return (${expr});`)(v); return Number.isFinite(r) ? r : NaN; } catch { return NaN; }
};
const close = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));

/** True when the equation holds at v. */
export const holdsAt = (eq, v) => { const a = value(eq.left, v), b = value(eq.right, v); return Number.isFinite(a) && Number.isFinite(b) && close(a, b); };

/** The value of the letter that makes a linear equation true, or null. */
export const solve = (eq) => {
  const f = (v) => value(eq.left, v) - value(eq.right, v);
  const f0 = f(0), f1 = f(1);
  if (Number.isFinite(f0) && Number.isFinite(f1) && f1 !== f0) {
    const raw = -f0 / (f1 - f0), v = close(raw, Math.round(raw)) || Math.abs(raw - Math.round(raw)) < 1e-9 ? Math.round(raw) : raw;
    if (holdsAt(eq, v)) return v;
  }
  // x ÷ ... and k ÷ x are not linear in x at 0: try the whole numbers a Grade 4-9 story uses.
  for (let v = 1; v <= 10000; v++) if (holdsAt(eq, v)) return v;
  return null;
};

/** The wrong options (texts) that are true equations wherever the key is: empty when the options are fair. */
export const equivalentWrongs = (options) => {
  const right = options.find(o => o.right);
  const key = right && parseEquation(right.text);
  if (!key) return [];
  const v = solve(key);
  if (v == null) return [];
  return options.filter(o => !o.right).filter(o => { const e = parseEquation(o.text); return e && e.letter === key.letter && holdsAt(e, v); }).map(o => String(o.text));
};
