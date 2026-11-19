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
    // a key written '?KEY' is soft: a shared builder's wrong answer, dropped when the skill has no such misconception
    const wrongs = w.map(([t, key]) => {
      const soft = key.startsWith('?'), c = codeFor(mis, soft ? key.slice(1) : key);
      if (soft && !c.length) return null;
      if (c.length !== 1) throw new Error(`${cskill}: misconception key ${key} matches ${c.length} codes (${mis.join(', ')})`);
      return [String(t), c[0]];
    }).filter(Boolean);
    if (wrongs.length < 2 && w.some(([, key]) => key.startsWith('?'))) return null;
    for (const x of wrongs) used.add(x[1]);
    if (wrongs.length < 2) throw new Error(`${cskill}: "${q}" needs at least two wrong answers`);
    if (new Set([r, ...wrongs.map(x => x[0])]).size !== wrongs.length + 1) throw new Error(`${cskill}: "${q}" repeats an option`);
    return { q, r: String(r), why, w: wrongs };
  }).filter(Boolean);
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
export const partsCase = (title, key = '?PARAS') => [`Insha "${title}" inapaswa kuwa na sehemu zipi?`, 'utangulizi, kiini chenye aya kadhaa, na hitimisho',
  'Insha nzuri ina utangulizi unaotambulisha mada, kiini chenye aya kadhaa, na hitimisho linalofunga.',
  ['aya moja ndefu yenye mambo yote', key], ['kiini peke yake, bila utangulizi wala hitimisho', key], ['utangulizi na hitimisho tu, bila kiini', key]];

// ---- THEME BUILDERS: the cases of a kind of skill that recurs over themes and grades; each theme gives its own sentences.
// Grade 5 first (19 Nov 2026); the other grades use the same kinds.
export const wasifu = (t) => [
  [`Ni sentensi ipi inafaa katika insha ya wasifu "${t.title}"?`, t.good[0], 'Insha ya wasifu humweleza mtu jinsi alivyo: sura yake, tabia yake na kazi yake.',
    ['Siku moja tulienda sokoni tukapotea njiani kabisa.', 'STORY'], ['Rafiki yangu ana baiskeli mpya ya rangi ya bluu.', 'OFFTOPIC'], [t.empty, 'DETAIL']],
  [t.pictureQ, t.good[1], 'Picha dhahiri hutokana na maelezo kamili: rangi, nguo, vitendo na vifaa.', [t.emptyShort, 'DETAIL'], [t.storyLine, 'STORY']],
  [`Ni sentensi ipi imeandikwa sahihi katika insha "${t.title}"?`, t.agree[0], t.agreeWhy, [t.agree[1], 'AGREE'], [t.agree[2], 'AGREE']],
  [t.agree2Q, t.agree2[0], t.agree2Why, [t.agree2[1], 'AGREE'], [t.agree2[2], 'AGREE']],
  [`Katika insha "${t.title}", ni sentensi ipi haifai?`, t.off, 'Sentensi isiyohusu mada ya insha huondolewa.', [t.on[0], 'OFFTOPIC'], [t.on[1], 'OFFTOPIC']],
  partsCase(t.title),
  ['Ni sentensi ipi ni ya insha ya wasifu, si ya masimulizi?', t.good[2], 'Wasifu humweleza mtu jinsi alivyo; masimulizi husimulia kilichotokea siku fulani.', [t.stories[0], 'STORY'], [t.stories[1], 'STORY']],
  ...(t.extra || []),
];
export const maelezo = (t) => [
  [`Ni sentensi ipi inafaa katika insha ya maelezo "${t.title}"?`, t.good[0], 'Insha ya maelezo hueleza jambo au jinsi ya kulifanya, hatua kwa hatua.',
    ['Siku moja tulienda sokoni tukapotea njiani kabisa.', 'STORY'], ['Rafiki yangu ana baiskeli mpya ya rangi ya bluu.', 'OFFTOPIC'], [t.empty, 'DETAIL']],
  [`Ni sentensi ipi inajenga picha dhahiri katika insha "${t.title}"?`, t.good[1], 'Maelezo kamili (nini, wapi, lini, vipi) hujenga picha akilini mwa msomaji.',
    ['Tunafanya mambo mazuri sana kila siku.', 'DETAIL'], [t.emptyShort, 'DETAIL'], [t.storyLine, 'STORY'], [t.empty, 'DETAIL']],
  [`Ni mpangilio upi wa hatua unafaa katika insha "${t.title}"?`, t.steps[0], 'Hatua hufuatana jinsi zinavyofanywa: ya kwanza kwanza, ya mwisho mwishoni.', [t.steps[1], 'STEPS'], [t.steps[2], 'STEPS']],
  [`Katika insha "${t.title}", ni sentensi ipi haifai?`, t.off, 'Sentensi isiyohusu mada ya insha huondolewa.', [t.on[0], 'OFFTOPIC'], [t.on[1], 'OFFTOPIC']],
  partsCase(t.title),
  ['Ni sentensi ipi ni ya insha ya maelezo, si ya masimulizi?', t.good[2], 'Maelezo hueleza jinsi jambo hufanywa; masimulizi husimulia kilichotokea siku fulani.', [t.stories[0], 'STORY'], [t.stories[1], 'STORY']],
  ...(t.extra || []),
];
export const masimulizi = (t) => [
  [`Ni sentensi ipi ni mwanzo mzuri wa insha ya masimulizi "${t.title}"?`, t.open, 'Masimulizi huanza kwa tukio lililotokea, si kwa maelezo ya jumla au ukweli wa kitabu.', [t.facts[0], 'FACTS'], [t.facts[1], 'FACTS']],
  ['Ni sentensi ipi inafaa katika masimulizi ya jambo lililotokea zamani?', t.past[0], 'Jambo lililokwisha kutokea husimuliwa kwa wakati uliopita (-li-).', [t.past[1], 'TENSE'], [t.past[2], 'TENSE']],
  [`Ni mpangilio upi wa matukio unafaa katika insha "${t.title}"?`, t.order[0], 'Matukio husimuliwa jinsi yalivyotokea: mwanzo, kati na mwisho.', [t.order[1], 'ORDER'], [t.order[2], 'ORDER']],
  [`Ni hitimisho lipi bora la insha "${t.title}"?`, t.end, 'Hitimisho hufunga insha kwa funzo au hisia, si kwa neno moja.', ['Mwisho.', 'END'], ...t.endWrongs],
  ['Ni sentensi ipi inaendeleza masimulizi haya vizuri?', t.next[0], 'Masimulizi husonga mbele kwa viunganishi kama "kisha", kwa wakati uliopita.', ...t.nextWrongs],
  ['Insha ya masimulizi inapaswa kuishaje?', 'kwa aya ya hitimisho yenye funzo au hisia', 'Hitimisho ni aya inayofunga insha, si neno moja.', ['kwa neno "Mwisho." peke yake', 'END'], ['ghafla, baada ya tukio la mwisho, bila aya ya kufunga', 'END']],
  ...(t.extra || []),
];
export const sauti = (t) => [
  [`Ni usomaji upi ni wa ufasaha: "${t.line}"?`, t.line, 'Usomaji wa ufasaha husoma maneno kwa pamoja, kwa kasi ya kuzungumza.', [t.byWord, 'WORDBYWORD'], [t.bySyll, 'WORDBYWORD']],
  ['Ni kasi ipi ifaayo ya kusoma kifungu darasani?', 'kasi ya kuzungumza, ili kila neno lisikike', 'Kasi ya kuzungumza humwezesha msikilizaji kusikia na kuelewa kila neno.', ['haraka iwezekanavyo, ili umalize kwanza', 'RACE'], ['polepole sana, neno moja baada ya jingine', 'WORDBYWORD']],
  [`Sentensi "${t.question}" inasomwa vipi?`, 'sauti hupanda mwishoni kwa sababu ni swali', 'Swali husomwa kwa sauti inayopanda mwishoni.', ['kwa sauti ileile ya sentensi ya kawaida', 'FLAT'], ['kwa haraka bila kusimama popote', 'RACE']],
  [`Unasoma: "${t.exclaim}" Unasimama kidogo wapi?`, `kwenye koma baada ya "${t.exclaimWord}" na kwenye alama ya hisi`, 'Msomaji husimama kidogo kwenye koma na kwenye kikomo au alama ya hisi.', ['hakuna mahali; unasoma sentensi yote moja kwa moja', 'NOPAUSE'], ['baada ya kila neno', 'WORDBYWORD']],
  [`Neno "${t.word}" linatamkwa vipi?`, t.say[0], 'Kila sauti hutamkwa wazi kama ilivyoandikwa.', [t.say[1], 'SOUND'], [t.say[2], 'SOUND']],
  [t.errQ, t.errA, 'Msomaji bora hutamka kila sauti wazi bila kubadilisha herufi.', ['anasoma kwa kasi mno kuliko kasi ya kuzungumza', 'RACE'], ['hasimami kwenye koma', 'NOPAUSE']],
  [`Sentensi "${t.joy}" inasomwa vipi?`, 'kwa sauti yenye furaha na mshangao', 'Alama ya hisi huonyesha hisia: msomaji huionyesha kwa sauti yake.', ['kwa sauti tulivu ya kawaida bila hisia', 'FLAT'], ['kwa haraka bila kusimama baada ya alama ya hisi', 'NOPAUSE']],
];
export const kidijitali = (t) => [
  [`Kifungu "${t.file}" kimehifadhiwa ndani ya folda "Kiswahili". Utakifunguaje?`, `fungua folda "Kiswahili", kisha bonyeza mara mbili faili "${t.file}"`, 'Faili iliyo ndani ya folda huonekana tu baada ya kufungua folda hiyo.',
    [`tafuta "${t.file}" kwenye skrini ya mwanzo bila kufungua folda`, 'FOLDER'], ['bonyeza folda "Kiswahili" mara moja tu kisha usubiri', 'FOLDER']],
  [`Unatafuta habari kuhusu ${t.about}. Utaandika nini kwenye kisanduku cha kutafutia?`, t.keys, 'Maneno machache muhimu, yaliyoandikwa sawa, huleta majibu bora.', [`naomba unipe habari zote kuhusu ${t.about} tafadhali`, 'SEARCH'], [t.badKeys, 'SEARCH']],
  [`Ukiwa unasoma, ujumbe unatokea: "${t.popup}" Ufanye nini?`, 'usibonyeze; funga ujumbe na umwambie mwalimu', 'Ujumbe wa zawadi na matangazo yanaweza kuwa hatari: usiyabonyeze.', ['bonyeza haraka ili upokee zawadi kabla haijaisha', 'POPUP'], ['bonyeza kisha uandike jina lako', 'POPUP']],
  ['Tovuti inauliza jina lako kamili, shule yako na nambari ya simu ya mzazi kabla ya kusoma. Ufanye nini?', 'usijaze; tumia tovuti salama aliyokupa mwalimu', 'Maelezo binafsi hayatolewi kwa tovuti usiyoijua.', ['jaza ili uweze kusoma kifungu', 'SITE'], ['jaza jina na shule tu, bila nambari ya simu', 'SITE']],
  ['Ni hatua ipi huja kwanza unapotafuta kifungu mtandaoni?', 'washa tarakilishi na ufungue kivinjari', 'Huwezi kutafuta wala kusoma kabla ya kuwasha tarakilishi na kufungua kivinjari.', ['andika maneno ya kutafutia kwenye kisanduku', 'ORDER'], ['soma kifungu ulichokipata', 'ORDER']],
  ['Ni mpangilio upi sahihi wa kufungua kifungu kilichohifadhiwa?', 'washa tarakilishi, fungua folda, bonyeza faili mara mbili, soma', 'Hatua hufuatana: washa, fungua folda, fungua faili, kisha soma.', ['soma, fungua folda, washa tarakilishi, bonyeza faili mara mbili', 'ORDER'], ['bonyeza faili mara mbili, washa tarakilishi, soma, fungua folda', 'ORDER']],
  [`Ni tovuti ipi salama ya kusoma kifungu kuhusu ${t.about}?`, 'tovuti ya maktaba aliyoipendekeza mwalimu', 'Tovuti salama ni zile alizopendekeza mwalimu au mzazi.', ['tovuti ya kwanza inayotokea, hata ikiwa na matangazo mengi', 'SITE'], ['tovuti inayotaka nambari ya simu kabla ya kusoma', 'SITE']],
];
export const matini = (t) => [
  [`Unataka kusoma kuhusu ${t.about}. Utachaguaje kitabu?`, 'kwa kusoma anwani, maelezo ya nyuma na ukurasa wa kwanza', 'Anwani, maelezo ya nyuma na ukurasa wa kwanza huonyesha kitabu kinahusu nini na kiwango chake.',
    ['kwa picha nzuri na rangi za kuvutia za jalada peke yake', 'COVER'], ['kwa kuchagua kitabu kinene kuliko vyote rafuni', 'COVER']],
  [`Ukisoma ukurasa wa kwanza wa "${t.title}" na hujui maneno mengi sana, ufanye nini?`, 'chagua matini nyingine iliyo ya kiwango chako', 'Matini ya kiwango chako hukuwezesha kuelewa na kufurahia kusoma.', ['endelea kusoma kitabu hicho hata kama huelewi chochote', 'LEVEL'], ['acha kusoma vitabu vyote kabisa', 'LEVEL']],
  [`Ujumbe wa matini "${t.title}" ni upi?`, t.msg, 'Ujumbe ni funzo la matini nzima kwa sentensi moja, si anwani wala jambo dogo.', [t.title, 'TITLEMSG'], [t.detail[0], 'DETAIL'], [t.detail[1], 'DETAIL']],
  [`Ni ipi ni ujumbe wa matini kuhusu ${t.about}?`, t.msg2, 'Ujumbe ni funzo la matini nzima, si jambo moja dogo lililotajwa.', [t.detail[1], 'DETAIL'], [t.detail[2], 'DETAIL']],
  ...t.kinds.map(([q, r, a, b]) => [q, r, 'Kila aina ya matini ina sifa zake: shairi lina beti, hadithi ina wahusika, gazeti lina habari za siku.', [a, 'KIND'], [b, 'KIND']]),
  ...t.words.map(([q, r, a, b]) => [q, r, 'Maana ya neno jipya hutokana na sentensi iliyomo, si jinsi neno linavyofanana na jingine.', [a, 'WORD'], [b, 'WORD']]),
];


// Matamshi of two sounds that are close (FORMS: spelling in a sentence, meaning of a word, one word or two, tongue twister, syllables).
// t: { spell: [[sentence with ___, word, wrong spelling, wrong spelling]], meaning: [[question, meaning, the other word's meaning, the other word]],
//      same: [question, ...], twister: [[sounds, twister, plain, plain]], syll: [[word, 'kwanza', syllable, the whole split, wrong syllable, wrong syllable]] }
export const matamshi = (t) => [
  ...t.spell.map(([q, r, ...w]) => [q, r, `Neno ni "${r}": kila sauti huandikwa kwa herufi yake.`, ...w.map(x => [x, 'SPELL'])]),
  ...t.meaning.map(([q, r, other, word]) => [q, r, `"${word}" ni neno jingine lenye maana yake: sauti moja hubadilisha maana.`, [other, 'SWAP'], [`ni sawa na "${word}"; ni neno moja`, 'SAME']]),
  ...t.same.map(([a, b]) => [`Maneno "${a}" na "${b}" yana maana moja?`, 'Hapana, ni maneno mawili yenye maana tofauti', `"${a}" na "${b}" hutofautiana kwa sauti moja, na maana zao ni tofauti.`, ['Ndiyo, ni neno moja linalotamkwa kwa njia mbili', 'SAME'], ['Ndiyo, tofauti ni ya herufi tu, si ya maana', 'SAME']]),
  ...t.twister.map(([snd, r, a, b]) => [`Ni kipi ni kitanzandimi cha sauti ${snd}?`, r, `Kitanzandimi hurudiarudia sauti ${snd} katika maneno yanayofuatana ili kuzoeza ulimi.`, [a, 'TWISTER'], [b, 'TWISTER']]),
  // syllables are asked one at a time (the word marker of Grades 7 to 9 reads ki-do-nda and kid-on-da as one answer)
  ...t.syll.map(([word, nth, r, split, ...w]) => [`Neno "${word}" limegawanywa kwa silabi. Silabi ya ${nth} ni ipi?`, r, `Silabi za "${word}" ni ${split}: sauti ya pamoja hukaa katika silabi moja.`, ...w.map(x => [x, 'SYLL'])]),
];

// Barua ya kirafiki (FORMAL, NOASK, DATE, SIGN). t: { to, from, full, about, news, body: [question, right, formal wrong, other wrong, its key] }
export const baruaRafiki = (t) => [
  [`Ni salamu ipi inafaa katika barua ya kirafiki kwa ${t.to}?`, `Mpendwa rafiki yangu ${t.to},`, 'Barua ya kirafiki huanza kwa salamu ya kirafiki, si ya kiofisi.', ['Mheshimiwa Bwana/Bibi,', 'FORMAL'], [`Kwa ${t.to}, KUH: ${t.about.toUpperCase()}`, 'FORMAL']],
  ['Baada ya salamu, ni sentensi ipi inafuata katika barua ya kirafiki?', 'Hujambo? Natumai u buheri wa afya.', 'Kabla ya kueleza ujumbe, mwandishi humjulia hali rafiki yake.', [t.news, 'NOASK'], ['Ninaandika kukujulisha rasmi kuhusu jambo hili.', 'FORMAL']],
  ['Tarehe huandikwa wapi katika barua ya kirafiki?', 'chini ya anwani ya mwandishi, upande wa kulia juu', 'Anwani ya mwandishi na tarehe chini yake hukaa juu upande wa kulia.', ['mwishoni, baada ya jina la mwandishi', 'DATE'], ['katikati ya barua, ndani ya ujumbe wenyewe', 'DATE']],
  ['Ni hitimisho lipi linafaa katika barua kwa rafiki yako?', `Ni mimi rafiki yako, ${t.from}`, 'Barua ya kirafiki hufungwa kwa maneno ya kirafiki na jina la kwanza.', [`Wako mtiifu, Bw. ${t.full}`, 'SIGN'], [`Wako mwaminifu, ${t.full} (Katibu)`, 'SIGN']],
  ['Barua ya kirafiki ina anwani ngapi?', 'moja: ya mwandishi, juu kulia', 'Barua ya kirafiki ina anwani ya mwandishi tu; anwani mbili ni za barua rasmi.', ['mbili: ya mwandishi na ya mpokeaji', 'FORMAL'], ['haina anwani wala tarehe yoyote', 'DATE']],
  [t.body[0], t.body[1], 'Barua kwa rafiki huandikwa kwa lugha ya kirafiki lakini sanifu.', [t.body[2], 'FORMAL'], [t.body[3], t.body[4]]],
  ['Ni mpangilio upi sahihi wa barua ya kirafiki?', 'anwani na tarehe, salamu, maulizo ya hali, ujumbe, hitimisho', 'Barua ya kirafiki hufuata mpangilio huu, maulizo ya hali yakija kabla ya ujumbe.', ['salamu, ujumbe, anwani na tarehe, hitimisho', 'DATE'], ['anwani na tarehe, salamu, ujumbe, maulizo ya hali, hitimisho', 'NOASK']],
];

// Barua rasmi (ONEADDR, NOREF, CASUAL, SIGNOFF). t: { to, purpose, ref, lines: [right formal, casual, casual], q }
export const baruaRasmi = (t) => [
  ['Barua rasmi ina anwani ngapi?', 'mbili: ya mwandishi (kulia juu) na ya mpokeaji (kushoto)', 'Barua rasmi ina anwani ya mwandishi juu kulia na ya mpokeaji upande wa kushoto.', ['moja tu: ya mwandishi, juu upande wa kulia wa ukurasa', 'ONEADDR'], ['moja tu: ya mpokeaji, upande wa kushoto wa ukurasa', 'ONEADDR']],
  [`Katika barua rasmi ${t.purpose}, ni kumbukumbu (KUH:) ipi inafaa?`, `KUH: ${t.ref}`, 'Kumbukumbu ni maneno machache kwa herufi kubwa yanayotaja barua inahusu nini.', ['Hakuna; ujumbe huanza mara moja baada ya salamu', 'NOREF'], [`KUH: ${t.refLong}`, 'NOREF']],
  [t.q, t.lines[0], 'Barua rasmi huandikwa kwa lugha ya heshima na sanifu, bila mzaha wala Sheng.', [t.lines[1], 'CASUAL'], [t.lines[2], 'CASUAL']],
  ['Barua rasmi hufungwaje?', 'Wako mtiifu, sahihi, kisha jina kamili', 'Barua rasmi hufungwa kwa "Wako mtiifu", sahihi na jina kamili la mwandishi.', ['Ni mimi rafiki yako akupendaye, Juma', 'SIGNOFF'], ['Bye, tutaonana hivi karibuni', 'SIGNOFF']],
  ['Anwani ya mpokeaji huandikwa wapi katika barua rasmi?', 'upande wa kushoto, chini ya anwani ya mwandishi', 'Anwani ya mpokeaji hukaa kushoto, chini kidogo ya anwani ya mwandishi.', ['haiandikwi; anwani ya mwandishi inatosha', 'ONEADDR'], ['mwishoni kabisa, baada ya sahihi ya mwandishi', 'ONEADDR']],
  ['Kumbukumbu (KUH:) ya barua rasmi huandikwaje?', 'kwa herufi kubwa, kwa maneno machache, kabla ya ujumbe', 'Kumbukumbu hutaja kiini cha barua kwa ufupi, kabla ya ujumbe.', ['kwa sentensi ndefu inayoeleza kila kitu kwa kina', 'NOREF'], ['haiandikwi kamwe katika barua rasmi', 'NOREF']],
  [`Ni salamu ipi ya mwanzo inafaa katika barua rasmi kwa ${t.to}?`, `Kwa ${t.to},`, 'Barua rasmi huanza kwa salamu fupi ya heshima, bila maneno ya kirafiki.', [`Mambo ${t.to}! Hujambo sana?`, 'CASUAL'], [`Mpendwa rafiki yangu ${t.to},`, 'CASUAL']],
];

// Baruapepe (NOSUBJ, ADDR, TOFIELD, TEXTSPEAK). t: { to, email, subject, longSubject, line: [right, textspeak, textspeak], closing, who }
export const baruapepe = (t) => [
  ['Katika baruapepe, kisanduku cha "Kichwa" kinaandikwa nini?', `maneno machache: "${t.subject}"`, 'Kichwa ni maneno machache yanayotaja ujumbe.', ['ujumbe wote wa baruapepe, kuanzia salamu hadi mwisho', 'NOSUBJ'], ['hakiandikwi kitu; kinaachwa wazi', 'NOSUBJ']],
  [`Baruapepe kwa ${t.who} huanza vipi?`, `kwa salamu, kama "${t.greet}"`, 'Baruapepe huanza kwa salamu; haina anwani ya posta wala tarehe juu.', ['kwa S.L.P. 120, Nakuru, na tarehe juu kulia', 'ADDR'], ['kwa anwani ya posta ya mpokeaji upande wa kushoto', 'ADDR']],
  [`Kisanduku cha "Kwa" kinaandikwa nini unapomwandikia ${t.to}?`, t.email, 'Katika "Kwa" huandikwa anwani ya baruapepe ya mpokeaji, si jina lake.', [t.to, 'TOFIELD'], [`Mpendwa ${t.to}, rafiki yangu`, 'TOFIELD']],
  [`Ni sentensi ipi inafaa katika baruapepe kwa ${t.who}?`, t.line[0], 'Baruapepe huandikwa kwa Kiswahili sanifu, si kwa lugha ya ujumbe mfupi.', [t.line[1], 'TEXTSPEAK'], [t.line[2], 'TEXTSPEAK']],
  [`Ni kichwa kipi kinafaa kwa baruapepe kuhusu ${t.about}?`, t.subject, 'Kichwa ni kifupi; maelezo yote huandikwa katika ujumbe.', [t.longSubject, 'NOSUBJ'], ['(kisanduku kimeachwa wazi)', 'NOSUBJ']],
  [`Ni hitimisho lipi linafaa katika baruapepe kwa ${t.who}?`, t.closing, 'Baruapepe hufungwa kwa shukrani au maneno ya heshima na jina la mwandishi.', ['Bye! Tutaonana.', 'TEXTSPEAK'], ['Tc, nkt.', 'TEXTSPEAK']],
  ['Ni sehemu ipi ya baruapepe huja kwanza juu?', 'kisanduku cha "Kwa" chenye anwani ya mpokeaji', 'Juu kabisa ni "Kwa", kisha "Kichwa"; hakuna S.L.P. wala tarehe ya kuandika.', ['S.L.P. na tarehe juu upande wa kulia', 'ADDR'], ['jina la mpokeaji bila anwani ya baruapepe', 'TOFIELD']],
];

// Insha ya maelekezo (NOVIFAA, STORYFORM, ORDER_M, NOWARN). t: { title, vifaa: [right, wrong], cmd: [right, past, past], order: [right, wrong, wrong], warn: [right, wrong, wrong] }
export const maelekezo = (t) => [
  [`Maelekezo ya "${t.title}" huanza na nini?`, 'lengo la maelekezo na vifaa vinavyohitajika', 'Maelekezo huanza kwa kueleza lengo na vifaa, kisha hatua.', ['hatua ya kwanza moja kwa moja, bila vifaa', 'NOVIFAA'], ['kisa cha siku uliyofanya kazi hiyo', 'STORYFORM']],
  [`Ni sentensi ipi inafaa katika maelekezo ya "${t.title}"?`, t.cmd[0], 'Maelekezo hutumia kauli ya amri (chukua, weka, nenda), si masimulizi ya ulichofanya.', [t.cmd[1], 'STORYFORM'], [t.cmd[2], 'STORYFORM']],
  [`Ni mpangilio upi unafaa katika "${t.title}"?`, t.order[0], 'Hatua hufuatana jinsi kazi inavyowezekana kufanywa.', [t.order[1], 'ORDER_M'], [t.order[2], 'ORDER_M']],
  [`Ni tahadhari ipi inafaa katika maelekezo ya "${t.title}"?`, t.warn[0], 'Tahadhari humlinda anayefuata maelekezo.', [t.warn[1], 'NOWARN'], [t.warn[2], 'NOWARN']],
  [`Ni vifaa au mahitaji yapi yanatajwa mwanzoni mwa "${t.title}"?`, t.vifaa[0], 'Mahitaji hutajwa kabla ya hatua ili msomaji ajiandae.', ['hakuna; msomaji ataanza tu', 'NOVIFAA'], [t.vifaa[1], 'NOVIFAA']],
  ['Ni maneno yapi huonyesha mpangilio wa hatua katika maelekezo?', 'kwanza, kisha, baadaye, mwisho', 'Viunganishi vya mpangilio humwongoza msomaji hatua kwa hatua.', ['jana, juzi, siku moja, zamani', 'STORYFORM'], ['lakini, ingawa, hata hivyo', 'ORDER_M']],
  [`Maelekezo ya "${t.title}" yana lengo, mahitaji na hatua kwa mpangilio. Ni nini kinakosekana?`, 'tahadhari ya usalama', 'Kazi yenye hatari huhitaji tahadhari.', ['anwani ya mwandishi', 'NOWARN'], ['kisa cha kusisimua', 'STORYFORM']],
];

// Hotuba (ITIFAKI, ESSAY, NOTHANKS, FACTLESS). t: { topic, speak: [right, third person, third person], fact: [right, vague, vague], speak2: [...] }
export const hotuba = (t) => [
  ['Hotuba huanza vipi?', 'kwa itifaki: Mheshimiwa mgeni rasmi, walimu, wazazi...', 'Hotuba huanza kwa kuwatambua wageni kwa mpangilio wa vyeo (itifaki).', ['moja kwa moja na hoja ya kwanza ya hotuba', 'ITIFAKI'], ['kwa anwani ya mwandishi na tarehe ya leo juu', 'ITIFAKI']],
  [`Ni sentensi ipi inafaa katika hotuba kuhusu ${t.topic}?`, t.speak[0], 'Mhutubu huzungumza na wasikilizaji moja kwa moja.', [t.speak[1], 'ESSAY'], [t.speak[2], 'ESSAY']],
  ['Hotuba humalizika vipi?', 'kwa muhtasari na "Asanteni kwa kunisikiliza"', 'Hotuba hufungwa kwa muhtasari na shukrani kwa wasikilizaji.', ['kwa hoja ya mwisho tu, bila kufunga', 'NOTHANKS'], ['kwa "Mwisho." bila kuwashukuru wasikilizaji', 'NOTHANKS']],
  [`Ni sentensi ipi inawapa wasikilizaji habari wanayoweza kuitumia kuhusu ${t.topic}?`, t.fact[0], 'Hotuba ya kupasha habari hutoa ukweli: lini, wapi, nini, vipi.', [t.fact[1], 'FACTLESS'], [t.fact[2], 'FACTLESS']],
  ['Ni itifaki ipi imepangwa vizuri?', 'Mheshimiwa mgeni rasmi, Mwalimu Mkuu, walimu, wazazi na wanafunzi wenzangu', 'Itifaki huanza na mwenye cheo cha juu zaidi.', ['Wanafunzi wenzangu, wazazi, walimu, Mwalimu Mkuu na mgeni rasmi', 'ITIFAKI'], ['Habari zenu nyote, tuanze bila kupoteza wakati', 'ITIFAKI']],
  [`Ni sentensi ipi inazungumza na wasikilizaji moja kwa moja kuhusu ${t.topic}?`, t.speak2[0], 'Hotuba hutumia "sisi", "ninyi" na "wenzangu" kuzungumza na hadhira.', [t.speak2[1], 'ESSAY'], [t.speak2[2], 'FACTLESS']],
  ['Ni kipi kinatofautisha hotuba na insha ya kawaida?', 'hotuba huwasalimu na kuwashukuru wasikilizaji walio mbele yako', 'Hotuba husomwa kwa hadhira: huanza kwa itifaki na huisha kwa shukrani.', ['hotuba huandikwa kwa nafsi ya tatu kama insha yoyote', 'ESSAY'], ['hotuba haina mwanzo wala mwisho maalum', 'NOTHANKS']],
];
