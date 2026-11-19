// ============================================================================
// KISWAHILI QUESTION KIT, GRADES 4 TO 9 (19 Nov 2026, HOREB_QUESTIONS_PLAN.md): the families for the skills of the deeper
// map that had none (the kiswahili_g<n>_awaiting.js lists). Authored offline by Claude, no model call. Every family is a
// DRAFT (reviewed:false) until a native Kiswahili teacher signs it off.
//
// One pool of cases gives a skill two families of different structure:
//   choose  tap the right answer (form 'direct');
//   spot    a child answered three questions of the pool and one answer is wrong: find it (form 'spot').
// A case is [question, right, why, [wrong, KEY], [wrong, KEY], ...]. KEY is the short name of one of the skill's own
// misconceptions in the map (STORY for M5_INS_STORY_T1, SICK for M5_MAA_SICK), so a theme's code suffix is never typed by
// hand and a wrong answer can only name a misconception the skill really has. A question with ___ is a sentence with a gap.
// Grades 4 to 6 build with their kiswahili_g<n>_lib.js (kw: marker 'text'); Grades 7 to 9 with kiswahili_g<n>_lib.js (fam:
// the shared subject kit). The two builders below give both the same two families.
// ============================================================================

// 'STORY' -> 'M5_INS_STORY_T1' among a skill's misconception codes (a theme suffix _T<n>, or _T<n>M, is optional).
export const codeFor = (mis, key) => mis.filter(m => new RegExp(`^M\\d_[A-Z]+_${key}(_T\\d+M?)?$`).test(m));

const NAMES = ['Wanjiru', 'Otieno', 'Achieng', 'Kamau', 'Fatuma', 'Baraka', 'Nekesa', 'Kiprono', 'Amina', 'Mutua', 'Halima', 'Kibet', 'Zawadi', 'Juma', 'Atieno', 'Mwangi'];

// The cases of one skill with every KEY turned into its code. Fails loudly: an unknown key, a case with fewer than two
// wrong answers, fewer than five cases, or a misconception of the skill that no wrong answer reveals.
export function resolvePool(cskill, mis, cases) {
  const used = new Set();
  const pool = cases.map(([q, r, why, ...w]) => {
    if (!q || !r || !why || typeof why !== 'string') throw new Error(`${cskill}: a case needs a question, an answer and a reason: ${q}`);
    const wrongs = w.map(([t, key]) => {
      const c = codeFor(mis, key);
      if (c.length !== 1) throw new Error(`${cskill}: misconception key ${key} matches ${c.length} codes (${mis.join(', ')})`);
      used.add(c[0]);
      return [String(t), c[0]];
    });
    if (wrongs.length < 2) throw new Error(`${cskill}: "${q}" needs at least two wrong answers`);
    if (new Set([r, ...wrongs.map(x => x[0])]).size !== wrongs.length + 1) throw new Error(`${cskill}: "${q}" repeats an option`);
    return { q, r: String(r), why, w: wrongs };
  });
  if (pool.length < 5) throw new Error(`${cskill}: only ${pool.length} cases (a family needs five)`);
  const missing = mis.filter(m => !used.has(m));
  if (missing.length) throw new Error(`${cskill}: no wrong answer reveals ${missing.join(', ')}`);
  return pool;
}

const gapped = (q) => q.includes('___');
export const askOf = (q) => (gapped(q) ? `Chagua jibu linalojaza pengo: "${q}"` : q);
// How a child's answer reads in the spot working: the sentence filled in, or the question with the answer beside it.
export const sayOf = (q, a) => (gapped(q) ? q.replace('___', a) : `${q} Jibu: ${a}`);
const spotQ = (name, topic) => `${name} alijibu maswali matatu ${topic}. Jibu moja si sahihi. Ni hatua ipi yenye kosa?`;

// ---- Grades 4 to 6: L is the grade's lib module (kiswahili_g<n>_lib.js), SKILLS its curriculum map.
export const kwPair = (L, SKILLS, grade) => (key, cs, o, cases) => {
  const cskill = L.skillCode(cs);
  const pool = resolvePool(cskill, SKILLS[cskill].mis, cases);
  const [oc1, oc2] = o.oc ? [].concat(o.oc, o.oc).slice(0, 2) : L.outcomeLetters(cs, 2);
  const choose = () => {
    const c = L.pick(pool);
    const options = L.mc(c.r, L.shuffle(c.w).slice(0, 3).map(([t, code]) => [t, `${L.feedbackOf(cskill, code)} ${c.why}`, code]));
    if (!options) return null;
    return { question: askOf(c.q), options, instruction: 'Chagua jibu sahihi.', hints: o.h, steps: [c.why, `Jibu ni "${c.r}".`] };
  };
  const spot = () => {
    const three = L.shuffle(pool).slice(0, 3), bad = L.randInt(0, 2), [wt, code] = L.pick(three[bad].w);
    const working = three.map((c, i) => ({ text: sayOf(c.q, i === bad ? wt : c.r), ok: i !== bad }));
    return { question: spotQ(L.person().name, o.topic), working, mis: [code],
      fix: `Kosa liko katika hatua ya ${bad + 1}. ${L.feedbackOf(cskill, code)} ${three[bad].why}`,
      steps: [`Jibu sahihi ni: ${sayOf(three[bad].q, three[bad].r)}`], hints: o.h };
  };
  return [
    L.kw({ id: `kiswahili${grade}.${key}.choose`, cs, oc: oc1, form: 'direct', rung: o.rung || 2, kind: 'choose', gen: choose }),
    L.kw({ id: `kiswahili${grade}.${key}.spot`, cs, oc: oc2, form: 'spot', rung: 3, kind: 'spot', gen: spot }),
  ];
};

// ---- Grades 7 to 9: L is the grade's lib module (fam, choose, spot), SKILLS its curriculum map. The spot cases are built
// once from the pool: each wrong answer of each case, beside two other cases answered rightly, at a place that moves.
export const sfPair = (L, SKILLS, grade) => (key, cs, o, cases) => {
  const cskill = `KISW.G${grade}.${cs}`;
  if (!SKILLS[cskill]) throw new Error(`no Kiswahili Grade ${grade} skill ${cs}`);
  const pool = resolvePool(cskill, SKILLS[cskill].mis, cases);
  const n = pool.length;
  const chooseCases = pool.map(c => [askOf(c.q), c.r, c.w, c.why]);
  const spotCases = [];
  pool.forEach((c, i) => c.w.forEach(([t, code], j) => {
    const a = pool[(i + 1 + j) % n], b = pool[(i + 2 + j) % n], at = (i + j) % 3;
    const steps = [[sayOf(a.q, a.r), true], [sayOf(b.q, b.r), true]];
    steps.splice(at, 0, [sayOf(c.q, t), false]);
    spotCases.push([spotQ(NAMES[(i * 5 + j) % NAMES.length], o.topic), steps, `Kosa liko katika hatua ya ${at + 1}. ${c.why} Jibu sahihi ni: ${sayOf(c.q, c.r)}`, code]);
  }));
  const opt = { h: o.h, s1: 'Soma swali kwa makini na ufikirie linauliza nini.', instruction: 'Chagua jibu sahihi.' };
  const [oc1, oc2] = o.oc ? [].concat(o.oc, o.oc).slice(0, 2) : [undefined, undefined];
  return [
    L.fam(`${key}.choose`, cs, 'direct', o.rung || 2, L.choose(chooseCases, opt), oc1),
    L.fam(`${key}.spot`, cs, 'spot', 3, L.spot(spotCases, { ...opt, s1: 'Kagua kila jibu dhidi ya unachojua kuhusu stadi hii.' }), oc2),
  ];
};

// ---- small case builders shared by many themes (each returns one case)
// The three parts of an insha (PARAS).
export const partsCase = (title, key = 'PARAS') => [`Insha "${title}" inapaswa kuwa na sehemu zipi?`, 'utangulizi, kiini chenye aya kadhaa, na hitimisho',
  'Insha nzuri ina utangulizi unaotambulisha mada, kiini chenye aya kadhaa, na hitimisho linalofunga.',
  ['aya moja ndefu yenye mambo yote', key], ['kiini peke yake, bila utangulizi wala hitimisho', key], ['utangulizi na hitimisho tu, bila kiini', key]];
