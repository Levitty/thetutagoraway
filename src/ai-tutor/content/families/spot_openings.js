// ============================================================================
// THE FALSE STEP MOVES IN MATHS FIND-THE-MISTAKE WORKINGS TOO (28 Nov 2026).
// The Maths Grade 7-9 blind review found 23 families whose false step sat in the same place in 40 of 40 draws
// (g8.fact.hcf-spot always Step 1, g8.eq.substitute-spot always Step 4), so a child could answer by position. A Maths
// working cannot be reordered like a list of reasons (subject_kit.js arrange()): each line follows from the one before.
// Instead half the draws open with one true line that sets out what is given, so the false step moves down one place.
// The line never hints at the mistake. core.js adds it; tests/builder-invariants.test.mjs holds every grade to it.
// ============================================================================
const commas = (n) => Number(n).toLocaleString('en-US');
const signed = (c) => (c < 0 ? `− ${-c}` : `+ ${c}`);
export const OPENINGS = {
  'g9.mat.spot-compat': () => 'Write down the order of each matrix.',
  'g8.int.distance-spot': ({ a, b }) => `Start at −${a} °C and count up to ${b} °C.`,
  'g8.frac.divide-first-spot': ({ a, b, c, d, e, f }) => `The calculation is ${a}/${b} − ${c}/${d} ÷ ${e}/${f}.`,
  'g8.dec.point-spot': ({ a, B, C }) => `The calculation is ${a} + ${B / 10} × ${C / 10}.`,
  'g8.dec.sf-spot': ({ sig, k }) => `The amount is sh ${commas(Math.round(sig * 10) * 10 ** (k - 1))}.`,
  'g8.fact.hcf-spot': ({ g, p, q }) => `The expression is ${g * p}x + ${g * q}.`,
  'g8.algfrac.divide-top-spot': ({ c, al, be }) => `The fraction is (${c * al}x + ${c * be})/${c}.`,
  'g8.eq.form-sign-spot': ({ S, d }) => `The bags weigh ${S} kg together, and the big bag is ${d} kg heavier.`,
  'g8.eq.substitute-spot': ({ m, c, pp, t }) => `The equations are y = ${m}x ${signed(c)} and ${pp}x + y = ${t}.`,
  'g7.factors.eleven-spot': ({ N }) => `The number is ${commas(N)}.`,
  'g7.factors.prime-factor-spot': ({ r }) => `The number is ${36 * r}.`,
  'g7.sq.decimal-spot': () => 'The square of a number is the number times itself.',
  'g7.length.spot-hm-cm': () => 'Change hectometres to metres, then metres to centimetres.',
  'g7.area.spot-m2-cm2': ({ n }) => `The area is ${n} m².`,
  'g7.area.spot-trapezium': ({ a, b, h }) => `The parallel sides are ${a} cm and ${b} cm, and the height is ${h} cm.`,
  'g7.vol.spot-m3-cm3': ({ n }) => `The volume is ${n} m³.`,
  'g7.speed.spot-minutes-hours': ({ v, m }) => `The distance is ${(v * m) / 60} km and the time is ${m} minutes.`,
  'g7.temp.spot-kelvin-minus': ({ c }) => `The temperature is ${c} °C.`,
  'g7.money.spot-percent-profit': ({ c, pr }) => `The buying price is sh ${commas(c)} and the selling price is sh ${commas(c + pr)}.`,
  'g7.money.spot-commission-decimal': ({ r, S }) => `The rate is ${r}% and the sales are sh ${commas(S)}.`,
  'g7.angles.polygon-spot': () => 'A regular polygon has equal sides and equal angles.',
  'g7.construct.spot-plan': ({ total }) => `The angle to construct is ${total}°.`,
  'g7.dec.point-spot': ({ a, b }) => `The calculation is ${a / 10} × ${b}.`,
  'g6.whole.round-spot': ({ N }) => `The number is ${commas(N)}.`,
  'g6.fsub.spot': ({ n1, d1, n2, d2 }) => `The calculation is ${n1}/${d1} − ${n2}/${d2}.`,
  'g6.mixed.convert-spot': ({ w, n, d }) => `The mixed number is ${w} ${n}/${d}.`,
  'g6.dec.round-carry': ({ a, b, c, d }) => `The number is ${a}.${b}${c}9${d}.`,
  'g6.ineq.spot-solve': ({ m, c, rhs }) => `The inequality is ${m}x + ${c} ≤ ${rhs}.`,
};
/** The working, with the family's true opening line in front of it in about half the draws. */
// A family whose gen() builds its own numbers (the Grade 5 and 6 kits, g5c.* and g6d.*) gives the line itself as
// `opening` in what gen() returns. Lines written "Step 1: ..." are renumbered when the opening goes in front.
const STEP = /^Step \d+:\s*/;
export const withOpening = (id, d, working, own) => {
  const f = OPENINGS[id];
  const line = own || (f && f(d || {}));
  if (!line || Math.random() >= 0.5) return working;
  const all = [{ text: line, ok: true }, ...working];
  return working.some(s => STEP.test(s.text)) ? all.map((s, i) => ({ ...s, text: `Step ${i + 1}: ${s.text.replace(STEP, '')}` })) : all;
};
