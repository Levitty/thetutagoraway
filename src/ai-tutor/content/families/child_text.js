// ============================================================================
// NUMBERS AND UNITS AS A CHILD READS THEM (27 Nov 2026). Run on every string of every problem (core.js toProblem).
// The blind review found builders printing a computed number as JavaScript writes it ("16 ÷ 3 = 5.333333333333333",
// "x ≤ 14.333333333333334", "2 min 9.333333333333334 s") and unit symbols used as words ("a quarter of a l",
// "How many m is that?"). Fixing each builder would leave the next one to make the same slip, so the text is tidied here.
//   kidNumbers  a computer float (see below) is written as the short decimal it is (0.30000000000000004 is 0.3), else as the
//               fraction it is (5 1/3) when its denominator is 12 or less, which is exact, else rounded to 2 decimal places.
//               A small or recurring number the builder meant (0.0000047, 0.59595959...) is left alone.
//   unitWords   Maths only: a symbol after "a", "an", "one", "each" or "how many" is written as the word ("a litre",
//               "how many metres"). After a number the symbol stays (3 km 26 m).
// tests/builder-invariants.test.mjs checks every family for both.
// ============================================================================

const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const asFraction = (v) => {
  for (let d = 2; d <= 12; d++) {
    const n = Math.round(v * d);
    if (Math.abs(n / d - v) < 1e-9) {
      const sign = n < 0 ? '-' : '', a = Math.abs(n), w = Math.floor(a / d), r = a % d, g = gcd(r, d);
      if (!r) return `${sign}${w}`;
      return `${sign}${w ? `${w} ` : ''}${r / g}/${d / g}`;
    }
  }
  return null;
};
export const FLOAT = /-?\d+\.\d{7,}(?!\d*(?:\.\.\.|…))/g;
// Only a floating-point artefact is rewritten, never a value the builder meant (28 Nov 2026: 0.0000047 m in standard form
// became "0 m", and 0.59595959... became "0.59..."). An artefact is a number within 1e-12 (relative: a few units in the last place, not a digit a builder wrote) of a decimal of 6 places or fewer
// that it is not (0.30000000000000004 is 0.3), or a full-length float (15 or more significant digits, as JavaScript prints
// 16 / 3 or 500 / 9: counting decimals alone missed "55.55555555555556 ml" in g5c.capc.mlscale.step)
// that is a fraction with a denominator of 12 or less (5 1/3), else rounded to 2 places. Anything else is left as written.
export const kidNumbers = (t) => t.replace(FLOAT, (s) => {
  const v = Number(s);
  if (!Number.isFinite(v)) return s;
  for (let k = 0; k <= 6; k++) {
    const r = Math.round(v * 10 ** k) / 10 ** k;
    if (Math.abs(r - v) < 1e-12 * Math.max(1, Math.abs(v)) && Math.abs(r - v) > 0) return String(r);
  }
  if (s.replace(/^-?[0.]*/, '').replace('.', '').length < 15) return s;
  return asFraction(v) ?? String(Math.round(v * 100) / 100);
});

const UNIT = { km: 'kilometre', m: 'metre', cm: 'centimetre', mm: 'millimetre', kg: 'kilogram', g: 'gram', l: 'litre', ml: 'millilitre', s: 'second', min: 'minute', h: 'hour', t: 'tonne' };
const ONE = /\b(an?|one|each|An?|One|Each)\s+(km|cm|mm|kg|ml|min|m|g|l|s|h|t)\b(?![-'’²³\d/])/g;
const MANY = /\b([Hh]ow many)\s+(km|cm|mm|kg|ml|min|m|g|l|s|h|t)\b(?![-'’²³\d/])/g;
export const unitWords = (t) => t
  .replace(ONE, (_, w, u) => {
    const word = UNIT[u];
    const art = /^an?$/i.test(w) ? (u === 'h' ? (w[0] === 'A' ? 'An' : 'an') : (w[0] === 'A' ? 'A' : 'a')) : w;
    return `${art} ${word}`;
  })
  .replace(MANY, (_, w, u) => `${w} ${UNIT[u]}s`);
