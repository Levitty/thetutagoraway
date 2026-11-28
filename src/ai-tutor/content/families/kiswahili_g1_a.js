// ============================================================================
// KISWAHILI GRADE 1, SARUFI (Themes 1 to 10): mimi na sisi, umoja na wingi wa majina, huyu na hawa, -angu na -etu,
// -zuri na -baya, ukanushaji wa nafsi ya kwanza, hiki na hivi, maneno ya vitendo, vinyume vya vitendo.
// DRAFT families, all off for children. Written offline by Claude (19 Nov 2026), no model call. For six-year-olds: one short
// sentence, a word or two to choose, a parent or the voice tutor can read it aloud; the finding-the-mistake families show four
// very short sentences. Every wrong answer names its library misconception (curriculum/kiswahili/g1.json, codes M1_...).
// A native Kiswahili speaker must check every item: docs/qa/kiswahili-g1-review-2026-11-19.md.
// ============================================================================
import { H, trio, one } from './kiswahili_g1_lib.js';
import { closedPool } from './gap_cue.js';   // a frame with one right answer stays typed (blind review, 28 Nov 2026)

// ---------------------------------------------------------------- T1 mimi na sisi
const C_NAF = 'SARUFI.T1_MATUMIZI_YA_MIMI_NA_.NAFSI';
const NAF = [
  ['Mimi na Ali tunacheza. ___ tunacheza.', 'Sisi', ['Mimi', 'M1_SAR_NUMBER_T1'], ['Wewe', 'M1_SAR_PERSON_T1'], ['Yeye', 'M1_SAR_PERSON_T1'], 'Mimi na Ali ni watu wawili: "sisi".'],
  ['Ninaitwa Amina. ___ ninasoma.', 'Mimi', ['Sisi', 'M1_SAR_NUMBER_T1'], ['Wewe', 'M1_SAR_PERSON_T1'], ['Wao', 'M1_SAR_PERSON_T1'], 'Amina anajizungumzia peke yake: "mimi".'],
  ['Mimi na dada tunaimba. ___ tunaimba.', 'Sisi', ['Mimi', 'M1_SAR_NUMBER_T1'], ['Yeye', 'M1_SAR_PERSON_T1'], ['Wewe', 'M1_SAR_PERSON_T1'], 'Mimi na dada ni wawili: "sisi".'],
  ['Ninakula ugali. ___ ninakula.', 'Mimi', ['Sisi', 'M1_SAR_NUMBER_T1'], ['Wao', 'M1_SAR_PERSON_T1'], ['Yeye', 'M1_SAR_PERSON_T1'], 'Mtu mmoja anajizungumzia: "mimi".'],
  ['Mwalimu anakuuliza: "Unaitwa nani?" Unajibu: "___ ni Baraka."', 'Mimi', ['Wewe', 'M1_SAR_PERSON_T1', 'Ukiulizwa kwa "wewe", unajibu kwa "mimi".'], ['Sisi', 'M1_SAR_NUMBER_T1'], ['Yeye', 'M1_SAR_PERSON_T1', 'Ukiulizwa kwa "wewe", unajibu kwa "mimi".'], 'Ukiulizwa kwa "wewe", unajibu kwa "mimi".'],
  ['Sisi sote tuko darasani. ___ tunasoma.', 'Sisi', ['Mimi', 'M1_SAR_NUMBER_T1'], ['Wao', 'M1_SAR_PERSON_T1'], ['Wewe', 'M1_SAR_PERSON_T1'], 'Sisi sote ni wengi: "sisi".'],
];
const NAF_VERB = [
  ['Sisi ___ wimbo.', 'tunaimba', ['ninaimba', 'M1_SAR_PREFIX_T1'], ['anaimba', 'M1_SAR_PREFIX_T1'], ['wanaimba', 'M1_SAR_PREFIX_T1'], 'Sisi huenda na tu-: tunaimba.'],
  ['Mimi ___ maji.', 'ninakunywa', ['tunakunywa', 'M1_SAR_PREFIX_T1'], ['anakunywa', 'M1_SAR_PREFIX_T1'], ['unakunywa', 'M1_SAR_PREFIX_T1'], 'Mimi huenda na ni-: ninakunywa.'],
  ['Sisi ___ mpira.', 'tunacheza', ['ninacheza', 'M1_SAR_PREFIX_T1'], ['wanacheza', 'M1_SAR_PREFIX_T1'], ['anacheza', 'M1_SAR_PREFIX_T1'], 'Sisi huenda na tu-: tunacheza.'],
  ['Mimi ___ kitabu.', 'ninasoma', ['tunasoma', 'M1_SAR_PREFIX_T1'], ['wanasoma', 'M1_SAR_PREFIX_T1'], ['anasoma', 'M1_SAR_PREFIX_T1'], 'Mimi huenda na ni-: ninasoma.'],
  ['Sisi ___ shuleni.', 'tunaenda', ['ninaenda', 'M1_SAR_PREFIX_T1'], ['anaenda', 'M1_SAR_PREFIX_T1'], ['mnaenda', 'M1_SAR_PREFIX_T1'], 'Sisi huenda na tu-: tunaenda.'],
  ['Mimi ___ chai.', 'ninapika', ['tunapika', 'M1_SAR_PREFIX_T1'], ['anapika', 'M1_SAR_PREFIX_T1'], ['wanapika', 'M1_SAR_PREFIX_T1'], 'Mimi huenda na ni-: ninapika.'],
];

// ---------------------------------------------------------------- T2 umoja na wingi wa majina
const C_UW2 = 'SARUFI.T2_UMOJA_NA_WINGI_WA_MA.UMOJA_WINGI';
const UW2 = [
  ['Kiti kimoja, ___ viwili.', 'viti', ['witi', 'M1_SAR_WRONGCLASS_T2'], ['kiti', 'M1_SAR_NUMWORD_T2'], ['miti', 'M1_SAR_WRONGCLASS_T2'], 'Kiti - viti.'],
  ['Mtoto mmoja, ___ wawili.', 'watoto', ['mtoto', 'M1_SAR_NUMWORD_T2'], ['vitoto', 'M1_SAR_WRONGCLASS_T2'], ['mitoto', 'M1_SAR_WRONGCLASS_T2'], 'Mtoto - watoto.'],
  ['Kitabu kimoja, ___ viwili.', 'vitabu', ['kitabu', 'M1_SAR_NUMWORD_T2'], ['watabu', 'M1_SAR_WRONGCLASS_T2'], ['matabu', 'M1_SAR_WRONGCLASS_T2'], 'Kitabu - vitabu.'],
  ['Kalamu moja, ___ mbili.', 'kalamu', ['makalamu', 'M1_SAR_NCLASS_T2'], ['vikalamu', 'M1_SAR_NCLASS_T2'], ['wakalamu', 'M1_SAR_NCLASS_T2'], 'Kalamu haibadiliki: kalamu moja, kalamu mbili.'],
  ['Kikombe kimoja, ___ viwili.', 'vikombe', ['kikombe', 'M1_SAR_NUMWORD_T2'], ['wakombe', 'M1_SAR_WRONGCLASS_T2'], ['makombe', 'M1_SAR_WRONGCLASS_T2'], 'Kikombe - vikombe.'],
  ['Kiatu kimoja, ___ viwili.', 'viatu', ['kiatu', 'M1_SAR_NUMWORD_T2'], ['wiatu', 'M1_SAR_WRONGCLASS_T2'], ['maatu', 'M1_SAR_WRONGCLASS_T2'], 'Kiatu - viatu.'],
  ['Nyumba moja, ___ mbili.', 'nyumba', ['manyumba', 'M1_SAR_NCLASS_T2'], ['vinyumba', 'M1_SAR_NCLASS_T2'], ['minyumba', 'M1_SAR_NCLASS_T2'], 'Nyumba haibadiliki: nyumba moja, nyumba mbili.'],
];
const UW2_ID = [
  ['Ni neno lipi ni umoja?', 'kikombe', ['vikombe', 'M1_SAR_REVERSE_T2'], ['viti', 'M1_SAR_REVERSE_T2'], ['watoto', 'M1_SAR_REVERSE_T2'], 'Kikombe ni kimoja.'],
  ['Ni neno lipi ni wingi?', 'vitabu', ['kitabu', 'M1_SAR_REVERSE_T2'], ['kiti', 'M1_SAR_REVERSE_T2'], ['mtoto', 'M1_SAR_REVERSE_T2'], 'Vitabu ni vingi.'],
  ['Neno lipi linataja kitu kimoja tu?', 'kiti', ['viti', 'M1_SAR_REVERSE_T2'], ['vikombe', 'M1_SAR_REVERSE_T2'], ['vitabu', 'M1_SAR_REVERSE_T2'], 'Kiti ni kimoja.'],
  ['Neno lipi linataja watu wengi?', 'watoto', ['mtoto', 'M1_SAR_REVERSE_T2'], ['mwalimu', 'M1_SAR_REVERSE_T2'], ['mama', 'M1_SAR_REVERSE_T2'], 'Watoto ni wengi.'],
  ['Neno lipi linataja vitu vingi?', 'viatu', ['kiatu', 'M1_SAR_REVERSE_T2'], ['kikombe', 'M1_SAR_REVERSE_T2'], ['kitabu', 'M1_SAR_REVERSE_T2'], 'Viatu ni vingi.'],
];

// ---------------------------------------------------------------- T3 huyu na hawa
const C_ONY3 = 'SARUFI.T3_MATUMIZI_YA_HUYU_NA_.VIONYESHI';
const ONY3 = [
  ['Mtoto ___ ni dada yangu.', 'huyu', ['hii', 'M1_SAR_HII_T3'], ['hawa', 'M1_SAR_NUMDEM_T3'], ['hiki', 'M1_SAR_CLASSDEM_T3'], 'Mtoto ni mtu mmoja: mtoto huyu.'],
  ['Watoto ___ ni wanafunzi.', 'hawa', ['huyu', 'M1_SAR_NUMDEM_T3'], ['hii', 'M1_SAR_HII_T3'], ['hivi', 'M1_SAR_CLASSDEM_T3'], 'Watoto ni wengi: watoto hawa.'],
  ['Kiti ___ ni changu.', 'hiki', ['huyu', 'M1_SAR_CLASSDEM_T3'], ['hii', 'M1_SAR_HII_T3'], ['hawa', 'M1_SAR_CLASSDEM_T3'], 'Kiti ni kitu cha ngeli ya KI-VI: kiti hiki.'],
  ['Mwalimu ___ ni mzuri.', 'huyu', ['hii', 'M1_SAR_HII_T3'], ['hawa', 'M1_SAR_NUMDEM_T3'], ['hiki', 'M1_SAR_CLASSDEM_T3'], 'Mwalimu ni mtu mmoja: mwalimu huyu.'],
  ['Wazazi ___ wamefika.', 'hawa', ['huyu', 'M1_SAR_NUMDEM_T3'], ['hii', 'M1_SAR_HII_T3'], ['hiki', 'M1_SAR_CLASSDEM_T3'], 'Wazazi ni wengi: wazazi hawa.'],
  ['Rafiki ___ anaitwa Amani.', 'huyu', ['hawa', 'M1_SAR_NUMDEM_T3'], ['hii', 'M1_SAR_HII_T3'], ['hiki', 'M1_SAR_CLASSDEM_T3'], 'Rafiki ni mtu mmoja: rafiki huyu.'],
];
const ONY3_ID = [
  ['Ni kipi ni cha mtu mmoja?', 'mtoto huyu', ['watoto hawa', 'M1_SAR_REVERSE_T3'], ['walimu hawa', 'M1_SAR_REVERSE_T3'], ['wazazi hawa', 'M1_SAR_REVERSE_T3'], 'Mtoto huyu ni mtu mmoja.'],
  ['Ni kipi ni cha watu wengi?', 'watoto hawa', ['mtoto huyu', 'M1_SAR_REVERSE_T3'], ['mama huyu', 'M1_SAR_REVERSE_T3'], ['mwalimu huyu', 'M1_SAR_REVERSE_T3'], 'Watoto hawa ni wengi.'],
  ['Kipi kinamwonyesha mtu mmoja tu?', 'mwalimu huyu', ['walimu hawa', 'M1_SAR_REVERSE_T3'], ['watoto hawa', 'M1_SAR_REVERSE_T3'], ['wageni hawa', 'M1_SAR_REVERSE_T3'], 'Mwalimu huyu ni mtu mmoja.'],
  ['Kipi kinawaonyesha watu wengi?', 'wageni hawa', ['mgeni huyu', 'M1_SAR_REVERSE_T3'], ['dada huyu', 'M1_SAR_REVERSE_T3'], ['babu huyu', 'M1_SAR_REVERSE_T3'], 'Wageni hawa ni wengi.'],
  ['Kipi ni cha mtu mmoja?', 'rafiki huyu', ['marafiki hawa', 'M1_SAR_REVERSE_T3'], ['wanafunzi hawa', 'M1_SAR_REVERSE_T3'], ['watoto hawa', 'M1_SAR_REVERSE_T3'], 'Rafiki huyu ni mtu mmoja.'],
];

// ---------------------------------------------------------------- T4 umoja na wingi (mti, jicho, yai, jani)
const C_UW4 = 'SARUFI.T4_UMOJA_NA_WINGI_WA_MA.UMOJA_WINGI';
const UW4 = [
  ['Mti mmoja, ___ miwili.', 'miti', ['viti', 'M1_SAR_WRONGCLASS_T4'], ['mti', 'M1_SAR_NUMWORD_T4'], ['wati', 'M1_SAR_WRONGCLASS_T4'], 'Mti - miti.'],
  ['Jicho moja, ___ mawili.', 'macho', ['majicho', 'M1_SAR_NCLASS_T4'], ['jicho', 'M1_SAR_NUMWORD_T4'], ['vicho', 'M1_SAR_WRONGCLASS_T4'], 'Jicho - macho.'],
  ['Yai moja, ___ mawili.', 'mayai', ['yai', 'M1_SAR_NUMWORD_T4'], ['viyai', 'M1_SAR_WRONGCLASS_T4'], ['wayai', 'M1_SAR_WRONGCLASS_T4'], 'Yai - mayai.'],
  ['Jani moja, ___ mawili.', 'majani', ['jani', 'M1_SAR_NUMWORD_T4'], ['vijani', 'M1_SAR_WRONGCLASS_T4'], ['mijani', 'M1_SAR_WRONGCLASS_T4'], 'Jani - majani.'],
  ['Jino moja, ___ mawili.', 'meno', ['majino', 'M1_SAR_NCLASS_T4'], ['jino', 'M1_SAR_NUMWORD_T4'], ['vino', 'M1_SAR_WRONGCLASS_T4'], 'Jino - meno.'],
  ['Mkono mmoja, ___ miwili.', 'mikono', ['mkono', 'M1_SAR_NUMWORD_T4'], ['wakono', 'M1_SAR_WRONGCLASS_T4'], ['vikono', 'M1_SAR_WRONGCLASS_T4'], 'Mkono - mikono.'],
  ['Embe moja, ___ mawili.', 'maembe', ['embe', 'M1_SAR_NUMWORD_T4'], ['viembe', 'M1_SAR_WRONGCLASS_T4'], ['waembe', 'M1_SAR_WRONGCLASS_T4'], 'Embe - maembe.'],
];
const UW4_ID = [
  ['Ni neno lipi ni umoja?', 'jani', ['majani', 'M1_SAR_REVERSE_T4'], ['mayai', 'M1_SAR_REVERSE_T4'], ['miti', 'M1_SAR_REVERSE_T4'], 'Jani ni moja.'],
  ['Ni neno lipi ni wingi?', 'macho', ['jicho', 'M1_SAR_REVERSE_T4'], ['yai', 'M1_SAR_REVERSE_T4'], ['mti', 'M1_SAR_REVERSE_T4'], 'Macho ni mawili au zaidi.'],
  ['Neno lipi linataja kitu kimoja tu?', 'yai', ['mayai', 'M1_SAR_REVERSE_T4'], ['meno', 'M1_SAR_REVERSE_T4'], ['mikono', 'M1_SAR_REVERSE_T4'], 'Yai ni moja.'],
  ['Neno lipi linataja vitu vingi?', 'miti', ['mti', 'M1_SAR_REVERSE_T4'], ['jani', 'M1_SAR_REVERSE_T4'], ['jicho', 'M1_SAR_REVERSE_T4'], 'Miti ni mingi.'],
  ['Ni lipi ni umoja?', 'mkono', ['mikono', 'M1_SAR_REVERSE_T4'], ['macho', 'M1_SAR_REVERSE_T4'], ['maembe', 'M1_SAR_REVERSE_T4'], 'Mkono ni mmoja.'],
];

// ---------------------------------------------------------------- T5 -angu na -etu
const C_MIL = 'SARUFI.T5_MATUMIZI_YA_ANGU_NA_.VIMILIKISHI';
const MIL = [
  ['Mimi nina kitabu. Kitabu ___ ni kipya.', 'changu', ['yangu', 'M1_SAR_CONCPOSS_T5'], ['vyangu', 'M1_SAR_NUMPOSS_T5'], ['chetu', 'M1_SAR_OWNER_T5'], 'Kitabu ni changu peke yangu: kitabu changu.'],
  ['Mimi nina vitabu. Vitabu ___ ni vipya.', 'vyangu', ['changu', 'M1_SAR_NUMPOSS_T5'], ['yangu', 'M1_SAR_CONCPOSS_T5'], ['vyetu', 'M1_SAR_OWNER_T5'], 'Vitabu ni vingi: vitabu vyangu.'],
  ['Mimi na wenzangu tuna darasa. Ni darasa ___.', 'letu', ['langu', 'M1_SAR_OWNER_T5'], ['yetu', 'M1_SAR_CONCPOSS_T5'], ['chetu', 'M1_SAR_CONCPOSS_T5'], 'Wenye darasa ni wengi: darasa letu.'],
  ['Mimi nina kalamu. Kalamu ___ ni nyekundu.', 'yangu', ['changu', 'M1_SAR_CONCPOSS_T5'], ['yetu', 'M1_SAR_OWNER_T5'], ['wangu', 'M1_SAR_CONCPOSS_T5'], 'Kalamu ni yangu: kalamu yangu.'],
  ['Sisi tuna mbuzi. Mbuzi ___ ni mweupe.', 'wetu', ['yetu', 'M1_SAR_CONCPOSS_T5'], ['wangu', 'M1_SAR_OWNER_T5'], ['chetu', 'M1_SAR_CONCPOSS_T5'], 'Mbuzi ni mnyama wa familia nzima: mbuzi wetu.'],
  ['Sisi tuna shule. Shule ___ ni nzuri.', 'yetu', ['yangu', 'M1_SAR_OWNER_T5'], ['chetu', 'M1_SAR_CONCPOSS_T5'], ['wetu', 'M1_SAR_CONCPOSS_T5'], 'Shule ni yetu sote: shule yetu.'],
];
const MIL_S = [
  ['', 'Kalamu yangu ni ndefu.', ['Yangu kalamu ni ndefu.', 'M1_SAR_ORDERPOSS_T5'], ['Kalamu changu ni ndefu.', 'M1_SAR_CONCPOSS_T5'], 'Kalamu kwanza, kisha yangu.'],
  ['', 'Kitabu changu ni kipya.', ['Changu kitabu ni kipya.', 'M1_SAR_ORDERPOSS_T5'], ['Kitabu yangu ni kipya.', 'M1_SAR_CONCPOSS_T5'], 'Kitabu kwanza, kisha changu.'],
  ['', 'Darasa letu ni safi.', ['Letu darasa ni safi.', 'M1_SAR_ORDERPOSS_T5'], ['Darasa yetu ni safi.', 'M1_SAR_CONCPOSS_T5'], 'Darasa kwanza, kisha letu.'],
  ['', 'Viatu vyangu ni vyeusi.', ['Vyangu viatu ni vyeusi.', 'M1_SAR_ORDERPOSS_T5'], ['Viatu changu ni vyeusi.', 'M1_SAR_NUMPOSS_T5'], 'Viatu kwanza, kisha vyangu.'],
  ['', 'Shule yetu ni kubwa.', ['Yetu shule ni kubwa.', 'M1_SAR_ORDERPOSS_T5'], ['Shule chetu ni kubwa.', 'M1_SAR_CONCPOSS_T5'], 'Shule kwanza, kisha yetu.'],
];

// ---------------------------------------------------------------- T6 -zuri na -baya
const C_ZUR = 'SARUFI.T6_MATUMIZI_YA_ZURI_NA_.VIVUMISHI';
const ZUR = [
  ['Nina kitabu ___ (-zuri).', 'kizuri', ['mzuri', 'M1_SAR_CONCADJ_T6'], ['nzuri', 'M1_SAR_CONCADJ_T6'], ['wazuri', 'M1_SAR_CONCADJ_T6'], 'Kitabu ni cha ngeli ya KI-VI: kitabu kizuri.'],
  ['Dada ana nguo ___ (-zuri).', 'nzuri', ['mzuri', 'M1_SAR_NADJ_T6'], ['kizuri', 'M1_SAR_CONCADJ_T6'], ['zuri', 'M1_SAR_NADJ_T6'], 'Nguo ni ya ngeli ya N: nguo nzuri.'],
  ['Watoto ___ (-zuri) wanacheza.', 'wazuri', ['mzuri', 'M1_SAR_PLADJ_T6'], ['kizuri', 'M1_SAR_CONCADJ_T6'], ['nzuri', 'M1_SAR_CONCADJ_T6'], 'Watoto ni wengi: watoto wazuri.'],
  ['Mtoto ___ (-zuri) anasoma.', 'mzuri', ['kizuri', 'M1_SAR_CONCADJ_T6'], ['wazuri', 'M1_SAR_PLADJ_T6'], ['nzuri', 'M1_SAR_CONCADJ_T6'], 'Mtoto ni mmoja: mtoto mzuri.'],
  ['Tunda hili ni ___ (-baya).', 'baya', ['mbaya', 'M1_SAR_CONCADJ_T6'], ['kibaya', 'M1_SAR_CONCADJ_T6'], ['mabaya', 'M1_SAR_PLADJ_T6'], 'Tunda ni la ngeli ya LI-YA: tunda baya.'],
  ['Meno machafu ni ___ (-baya).', 'mabaya', ['mbaya', 'M1_SAR_PLADJ_T6'], ['baya', 'M1_SAR_PLADJ_T6'], ['kibaya', 'M1_SAR_CONCADJ_T6'], 'Meno ni mengi: meno mabaya.'],
  ['Nyumba ___ (-zuri) iko kijijini.', 'nzuri', ['mzuri', 'M1_SAR_NADJ_T6'], ['kizuri', 'M1_SAR_CONCADJ_T6'], ['wazuri', 'M1_SAR_CONCADJ_T6'], 'Nyumba ni ya ngeli ya N: nyumba nzuri.'],
];
const ZUR_JOZI = [
  ['Meno machafu yenye mashimo ni ya namna gani?', 'mabaya', ['mazuri', 'M1_SAR_OPPADJ_T6'], ['safi', 'M1_SAR_OPPADJ_T6'], 'Meno machafu yenye mashimo ni mabaya.'],
  ['Chakula kitamu na safi ni cha namna gani?', 'kizuri', ['kibaya', 'M1_SAR_OPPADJ_T6'], ['kichafu', 'M1_SAR_OPPADJ_T6'], 'Chakula kitamu na safi ni kizuri.'],
  ['Mtoto anayewasaidia wenzake ni wa namna gani?', 'mzuri', ['mbaya', 'M1_SAR_OPPADJ_T6'], ['mchafu', 'M1_SAR_OPPADJ_T6'], 'Anayewasaidia wenzake ni mtoto mzuri.'],
  ['Maji machafu ya kunywa ni ya namna gani?', 'mabaya', ['mazuri', 'M1_SAR_OPPADJ_T6'], ['safi', 'M1_SAR_OPPADJ_T6'], 'Maji machafu ni mabaya kwa afya.'],
  ['Nguo safi na mpya ni ya namna gani?', 'nzuri', ['mbaya', 'M1_SAR_OPPADJ_T6'], ['chafu', 'M1_SAR_OPPADJ_T6'], 'Nguo safi na mpya ni nzuri.'],
];
const ZUR_S = [
  ['', 'Mtoto mzuri anasoma.', ['Mzuri mtoto anasoma.', 'M1_SAR_ORDERADJ_T6'], ['Mtoto kizuri anasoma.', 'M1_SAR_CONCADJ_T6'], 'Nomino kwanza, kisha sifa: mtoto mzuri.'],
  ['', 'Nina nguo nzuri.', ['Nina nzuri nguo.', 'M1_SAR_ORDERADJ_T6'], ['Nina nguo mzuri.', 'M1_SAR_NADJ_T6'], 'Nguo kwanza, kisha nzuri.'],
  ['', 'Kiti kizuri kiko hapa.', ['Kizuri kiti kiko hapa.', 'M1_SAR_ORDERADJ_T6'], ['Kiti mzuri kiko hapa.', 'M1_SAR_CONCADJ_T6'], 'Kiti kwanza, kisha kizuri.'],
  ['', 'Watoto wazuri wanacheza.', ['Wazuri watoto wanacheza.', 'M1_SAR_ORDERADJ_T6'], ['Watoto mzuri wanacheza.', 'M1_SAR_PLADJ_T6'], 'Watoto kwanza, kisha wazuri.'],
  ['', 'Tunda baya limeoza.', ['Baya tunda limeoza.', 'M1_SAR_ORDERADJ_T6'], ['Tunda mbaya limeoza.', 'M1_SAR_CONCADJ_T6'], 'Tunda kwanza, kisha baya.'],
];

// ---------------------------------------------------------------- T7 ukanushaji wa nafsi ya kwanza
const C_KAN = 'SARUFI.T7_UKANUSHAJI.UKANUSHAJI';
const KAN = [
  ['Mimi nimeshiba, kwa hiyo ___ tena.', 'sili', ['sila', 'M1_SAR_FINALA_T7'], ['sinali', 'M1_SAR_KEEPNA_T7'], ['hatuli', 'M1_SAR_PERSNEG_T7'], 'Ninakula - sili: si- mwanzoni, -i mwishoni.'],
  ['Mimi ni mgonjwa, kwa hiyo ___ shuleni leo.', 'siendi', ['sienda', 'M1_SAR_FINALA_T7'], ['sinaendi', 'M1_SAR_KEEPNA_T7'], ['haendi', 'M1_SAR_PERSNEG_T7'], 'Ninaenda - siendi.'],
  ['Sisi tumechoka, kwa hiyo ___ leo.', 'hatuchezi', ['hatucheza', 'M1_SAR_FINALA_T7'], ['hatunachezi', 'M1_SAR_KEEPNA_T7'], ['sichezi', 'M1_SAR_PERSNEG_T7'], 'Tunacheza - hatuchezi: sisi huanza na hatu-.'],
  ['Sisi tuko likizoni, kwa hiyo ___ shuleni.', 'hatuendi', ['hatuenda', 'M1_SAR_FINALA_T7'], ['hatunaendi', 'M1_SAR_KEEPNA_T7'], ['siendi', 'M1_SAR_PERSNEG_T7'], 'Tunaenda - hatuendi.'],
  ['Mimi sina sabuni, kwa hiyo ___ sasa.', 'siogi', ['sioga', 'M1_SAR_FINALA_T7'], ['sinaogi', 'M1_SAR_KEEPNA_T7'], ['haogi', 'M1_SAR_PERSNEG_T7'], 'Ninaoga - siogi.'],
  ['Chai ni moto sana, kwa hiyo sisi ___ sasa.', 'hatunywi', ['hatunywa', 'M1_SAR_FINALA_T7'], ['hatunanywi', 'M1_SAR_KEEPNA_T7'], ['sinywi', 'M1_SAR_PERSNEG_T7'], 'Tunakunywa - hatunywi.'],
];
const KAN_S = [
  ['Kanusha: "Mimi ninaoga."', 'Mimi siogi.', ['Mimi sioga.', 'M1_SAR_FINALA_T7'], ['Mimi sinaogi.', 'M1_SAR_KEEPNA_T7'], ['Mimi si ninaoga.', 'M1_SAR_SIPLUS_T7'], 'Ninaoga - siogi.'],
  ['Kanusha: "Mimi ninaosha mikono."', 'Mimi sioshi mikono.', ['Mimi sinaoshi mikono.', 'M1_SAR_KEEPNA_T7'], ['Mimi siosha mikono.', 'M1_SAR_FINALA_T7'], ['Mimi haoshi mikono.', 'M1_SAR_PERSNEG_T7'], 'Ninaosha - sioshi.'],
  ['Kanusha: "Sisi tunachana nywele."', 'Sisi hatuchani nywele.', ['Sisi si tunachana nywele.', 'M1_SAR_SIPLUS_T7'], ['Sisi hatuchana nywele.', 'M1_SAR_FINALA_T7'], ['Sisi sichani nywele.', 'M1_SAR_PERSNEG_T7'], 'Tunachana - hatuchani.'],
  ['Kanusha: "Sisi tunasugua meno."', 'Sisi hatusugui meno.', ['Sisi hasugui meno.', 'M1_SAR_PERSNEG_T7'], ['Sisi hatusugua meno.', 'M1_SAR_FINALA_T7'], ['Sisi hatunasugui meno.', 'M1_SAR_KEEPNA_T7'], 'Tunasugua - hatusugui.'],
  ['Kanusha: "Mimi ninasoma."', 'Mimi sisomi.', ['Mimi sisoma.', 'M1_SAR_FINALA_T7'], ['Mimi sinasomi.', 'M1_SAR_KEEPNA_T7'], ['Mimi si ninasoma.', 'M1_SAR_SIPLUS_T7'], 'Ninasoma - sisomi.'],
  ['Kanusha: "Sisi tunaimba."', 'Sisi hatuimbi.', ['Sisi hatuimba.', 'M1_SAR_FINALA_T7'], ['Sisi si tunaimba.', 'M1_SAR_SIPLUS_T7'], ['Sisi siimbi.', 'M1_SAR_PERSNEG_T7'], 'Tunaimba - hatuimbi.'],
];

// ---------------------------------------------------------------- T8 hiki na hivi
const C_ONY8 = 'SARUFI.T8_MATUMIZI_YA_HIKI_NA_.VIONYESHI';
const ONY8 = [
  ['Chakula ___ ni kitamu.', 'hiki', ['huyu', 'M1_SAR_CLASSDEM_T8'], ['hii', 'M1_SAR_HII_T8'], ['hivi', 'M1_SAR_NUMDEM_T8'], 'Chakula ni cha ngeli ya KI-VI: chakula hiki.'],
  ['Vyakula ___ ni vitamu.', 'hivi', ['hiki', 'M1_SAR_NUMDEM_T8'], ['hii', 'M1_SAR_HII_T8'], ['hawa', 'M1_SAR_CLASSDEM_T8'], 'Vyakula ni vingi: vyakula hivi.'],
  ['Kikombe ___ ni changu.', 'hiki', ['hii', 'M1_SAR_HII_T8'], ['huyu', 'M1_SAR_CLASSDEM_T8'], ['hivi', 'M1_SAR_NUMDEM_T8'], 'Kikombe ni kimoja: kikombe hiki.'],
  ['Viazi ___ vimeiva.', 'hivi', ['hiki', 'M1_SAR_NUMDEM_T8'], ['hii', 'M1_SAR_HII_T8'], ['hawa', 'M1_SAR_CLASSDEM_T8'], 'Viazi ni vingi: viazi hivi.'],
  ['Kijiko ___ ni safi.', 'hiki', ['hii', 'M1_SAR_HII_T8'], ['huyu', 'M1_SAR_CLASSDEM_T8'], ['hivi', 'M1_SAR_NUMDEM_T8'], 'Kijiko ni kimoja: kijiko hiki.'],
  ['Viti ___ ni vipya.', 'hivi', ['hiki', 'M1_SAR_NUMDEM_T8'], ['hii', 'M1_SAR_HII_T8'], ['hawa', 'M1_SAR_CLASSDEM_T8'], 'Viti ni vingi: viti hivi.'],
];
const ONY8_ID = [
  ['Ni kipi ni umoja?', 'kiazi hiki', ['viazi hivi', 'M1_SAR_REVERSE_T8'], ['vikombe hivi', 'M1_SAR_REVERSE_T8'], ['viti hivi', 'M1_SAR_REVERSE_T8'], 'Kiazi hiki ni kimoja.'],
  ['Ni kipi ni wingi?', 'vijiko hivi', ['kijiko hiki', 'M1_SAR_REVERSE_T8'], ['kiti hiki', 'M1_SAR_REVERSE_T8'], ['chakula hiki', 'M1_SAR_REVERSE_T8'], 'Vijiko hivi ni vingi.'],
  ['Kipi kinaonyesha kitu kimoja tu?', 'kikombe hiki', ['vikombe hivi', 'M1_SAR_REVERSE_T8'], ['viatu hivi', 'M1_SAR_REVERSE_T8'], ['vitabu hivi', 'M1_SAR_REVERSE_T8'], 'Kikombe hiki ni kimoja.'],
  ['Kipi kinaonyesha vitu vingi?', 'viatu hivi', ['kiatu hiki', 'M1_SAR_REVERSE_T8'], ['kitabu hiki', 'M1_SAR_REVERSE_T8'], ['kiti hiki', 'M1_SAR_REVERSE_T8'], 'Viatu hivi ni vingi.'],
  ['Kipi ni cha kitu kimoja?', 'kitabu hiki', ['vitabu hivi', 'M1_SAR_REVERSE_T8'], ['vyakula hivi', 'M1_SAR_REVERSE_T8'], ['viazi hivi', 'M1_SAR_REVERSE_T8'], 'Kitabu hiki ni kimoja.'],
];

// ---------------------------------------------------------------- T9 maneno ya vitendo
const C_VIT = 'SARUFI.T9_MATUMIZI_YA_MANENO_Y.VITENDO';
const VIT_ID = [
  ['Neno la kitendo katika "Mama anapika ugali" ni lipi?', 'anapika', ['ugali', 'M1_SAR_VNOUN_T9'], ['Mama', 'M1_SAR_VNOUN_T9'], 'Kupika ni kitendo: anapika.'],
  ['Neno la kitendo katika "Dada anaosha sahani safi" ni lipi?', 'anaosha', ['safi', 'M1_SAR_VADJ_T9'], ['sahani', 'M1_SAR_VNOUN_T9'], ['Dada', 'M1_SAR_VNOUN_T9'], 'Kuosha ni kitendo: anaosha.'],
  ['Neno la kitendo katika "Juma anacheza mpira mkubwa" ni lipi?', 'anacheza', ['mkubwa', 'M1_SAR_VADJ_T9'], ['mpira', 'M1_SAR_VNOUN_T9'], ['Juma', 'M1_SAR_VNOUN_T9'], 'Kucheza ni kitendo: anacheza.'],
  ['Neno la kitendo katika "Mtoto mdogo analala" ni lipi?', 'analala', ['mdogo', 'M1_SAR_VADJ_T9'], ['Mtoto', 'M1_SAR_VNOUN_T9'], 'Kulala ni kitendo: analala.'],
  ['Neno la kitendo katika "Baba analima shamba" ni lipi?', 'analima', ['shamba', 'M1_SAR_VNOUN_T9'], ['Baba', 'M1_SAR_VNOUN_T9'], 'Kulima ni kitendo: analima.'],
  ['Neno la kitendo katika "Paka mweupe anakunywa maziwa" ni lipi?', 'anakunywa', ['mweupe', 'M1_SAR_VADJ_T9'], ['maziwa', 'M1_SAR_VNOUN_T9'], ['Paka', 'M1_SAR_VNOUN_T9'], 'Kunywa ni kitendo: anakunywa.'],
];
const VIT = [
  ['Watoto ___ chakula.', 'wanakula', ['anakula', 'M1_SAR_VAGREE_T9'], ['kula', 'M1_SAR_VBARE_T9'], ['tunakula', 'M1_SAR_VAGREE_T9'], 'Watoto ni wengi: wanakula.'],
  ['Mama ___ ugali.', 'anapika', ['wanapika', 'M1_SAR_VAGREE_T9'], ['pika', 'M1_SAR_VBARE_T9'], ['ninapika', 'M1_SAR_VAGREE_T9'], 'Mama ni mmoja: anapika.'],
  ['Dada ___ vyombo.', 'anaosha', ['wanaosha', 'M1_SAR_VAGREE_T9'], ['osha', 'M1_SAR_VBARE_T9'], ['tunaosha', 'M1_SAR_VAGREE_T9'], 'Dada ni mmoja: anaosha.'],
  ['Wanafunzi ___ kitabu.', 'wanasoma', ['anasoma', 'M1_SAR_VAGREE_T9'], ['soma', 'M1_SAR_VBARE_T9'], ['ninasoma', 'M1_SAR_VAGREE_T9'], 'Wanafunzi ni wengi: wanasoma.'],
  ['Baba ___ shambani.', 'analima', ['wanalima', 'M1_SAR_VAGREE_T9'], ['lima', 'M1_SAR_VBARE_T9'], ['tunalima', 'M1_SAR_VAGREE_T9'], 'Baba ni mmoja: analima.'],
  ['Mtoto ___ maziwa.', 'anakunywa', ['wanakunywa', 'M1_SAR_VAGREE_T9'], ['kunywa', 'M1_SAR_VBARE_T9'], ['ninakunywa', 'M1_SAR_VAGREE_T9'], 'Mtoto ni mmoja: anakunywa.'],
];

// ---------------------------------------------------------------- T10 vinyume vya vitendo
const C_VIN = 'SARUFI.T10_VINYUME_VYA_VITENDO.VINYUME';
const VIN = [
  ['Kinyume cha "anza" mchezo ni nini?', 'maliza', ['usianze', 'M1_SAR_NEGATE_T10'], ['anzua', 'M1_SAR_ADDUA_T10'], ['mpira', 'M1_SAR_NOUNOPP_T10'], 'Tunaanza mchezo, kisha tunaumaliza.'],
  ['Kinyume cha "keti" ni nini?', 'simama', ['ketua', 'M1_SAR_ADDUA_T10'], ['kaa', 'M1_SAR_SAME_T10'], ['usiketi', 'M1_SAR_NEGATE_T10'], 'Tukiketi tunakaa; kinyume chake ni simama.'],
  ['Kinyume cha "ingia" ni nini?', 'toka', ['jiunga', 'M1_SAR_SAME_T10'], ['nje', 'M1_SAR_NOUNOPP_T10'], ['usiingie', 'M1_SAR_NEGATE_T10'], 'Tunaingia darasani, kisha tunatoka.'],
  ['Kinyume cha "panda" mti ni nini?', 'shuka', ['chini', 'M1_SAR_NOUNOPP_T10'], ['usipande', 'M1_SAR_NEGATE_T10'], ['kwea', 'M1_SAR_SAME_T10'], 'Tunapanda mti, kisha tunashuka.'],
  ['Kinyume cha "lala" ni nini?', 'amka', ['usilale', 'M1_SAR_NEGATE_T10'], ['lalua', 'M1_SAR_ADDUA_T10'], ['kitanda', 'M1_SAR_NOUNOPP_T10'], 'Usiku tunalala, asubuhi tunaamka.'],
  ['Kinyume cha "cheka" ni nini?', 'lia', ['usicheke', 'M1_SAR_NEGATE_T10'], ['chekua', 'M1_SAR_ADDUA_T10'], ['furaha', 'M1_SAR_NOUNOPP_T10'], 'Tunacheka tukifurahi na tunalia tukihuzunika.'],
];
const VIN_GAP = [
  ['Asubuhi tunaamka; usiku ___.', 'tunalala', ['hatuamki', 'M1_SAR_NEGATE_T10'], ['tunaamka', 'M1_SAR_SAME_T10'], ['kitandani', 'M1_SAR_NOUNOPP_T10'], 'Kinyume cha amka ni lala.'],
  ['Tunaingia darasani, kisha ___ nje.', 'tunatoka', ['hatuingii', 'M1_SAR_NEGATE_T10'], ['tunaingia', 'M1_SAR_SAME_T10'], ['mlango', 'M1_SAR_NOUNOPP_T10'], 'Kinyume cha ingia ni toka.'],
  ['Tunapanda mti, kisha ___.', 'tunashuka', ['hatupandi', 'M1_SAR_NEGATE_T10'], ['tunapanda', 'M1_SAR_SAME_T10'], ['chini', 'M1_SAR_NOUNOPP_T10'], 'Kinyume cha panda ni shuka.'],
  ['Mchezo unaanza saa nne na ___ saa tano.', 'unaisha|unamalizika', ['hauanzi', 'M1_SAR_NEGATE_T10'], ['unaanza', 'M1_SAR_SAME_T10'], ['mpira', 'M1_SAR_NOUNOPP_T10'], 'Kinyume cha anza ni isha au maliza.'],
  ['Mwalimu akisema "simameni", tunasimama; akisema "keti", ___.', 'tunaketi|tunakaa', ['hatusimami', 'M1_SAR_NEGATE_T10'], ['tunasimama', 'M1_SAR_SAME_T10'], ['kiti', 'M1_SAR_NOUNOPP_T10'], 'Kinyume cha simama ni keti.'],
];

export const FAMILIES = [
  ...one('nafsi.neno', C_NAF, NAF, { stem: 'Chagua neno linalofaa:', oc: 'a', tag: 'nafsi', hints: H('Ni mtu mmoja au ni watu wengi?', 'Mimi ni mmoja; sisi ni wengi.') }),
  ...one('nafsi.kitenzi', C_NAF, NAF_VERB, { stem: 'Chagua kitenzi kinachofaa:', oc: 'b', tag: 'kitenzi', hints: H('Angalia neno la kwanza: mimi au sisi?', 'Mimi huenda na ni-; sisi huenda na tu-.') }),

  ...one('wingi.tambua', C_UW2, UW2_ID, { oc: 'a', tag: 'tambua', hints: H('Umoja ni kitu kimoja; wingi ni vitu vingi.', 'Angalia mwanzo wa neno.') }),
  ...trio('wingi', C_UW2, closedPool(UW2), { stem: 'Chagua neno linalofaa:', gapStem: 'Andika neno linalokosekana:', oc: ['a', 'b', 'b'], topic: 'za umoja na wingi', hints: H('Moja ni umoja; mbili ni wingi.', 'Kila ngeli ina wingi wake.') }),

  ...trio('huyu', C_ONY3, ONY3, { stem: 'Chagua neno linalofaa:', gapStem: 'Andika neno linalokosekana:', oc: ['a', 'b', 'b'], topic: 'za huyu na hawa', hints: H('Ni mtu mmoja, watu wengi, au kitu?', 'Neno la kuonyesha hufuata nomino.') }),
  ...one('huyu.tambua', C_ONY3, ONY3_ID, { oc: 'a', tag: 'tambua', hints: H('Mtu mmoja au watu wengi?', 'Angalia nomino kwanza.') }),

  ...trio('wingi2', C_UW4, closedPool(UW4), { stem: 'Chagua neno linalofaa:', gapStem: 'Andika neno linalokosekana:', oc: ['a', 'b', 'b'], topic: 'za umoja na wingi', hints: H('Moja ni umoja; mbili ni wingi.', 'Maneno mengine hubadilika kwa njia yake.') }),
  ...one('wingi2.tambua', C_UW4, UW4_ID, { oc: 'a', tag: 'tambua', hints: H('Umoja ni kitu kimoja; wingi ni vitu vingi.', 'Ma- au mi- mwanzoni mara nyingi huonyesha wingi.') }),

  ...trio('angu', C_MIL, closedPool(MIL), { stem: 'Chagua neno linalofaa:', gapStem: 'Andika neno linalokosekana:', oc: ['a', 'b', 'b'], topic: 'za -angu na -etu', hints: H('Mwenye kitu ni mtu mmoja, au ni watu wengi?', 'Neno la mwenyewe hufuata ngeli ya kitu.') }),
  ...one('angu.sentensi', C_MIL, MIL_S, { stem: 'Chagua sentensi sahihi.', oc: 'b', tag: 'sentensi', hints: H('Nomino huja kwanza.', 'Neno la mwenyewe hufuata ngeli ya kitu.') }),

  ...trio('zuri', C_ZUR, ZUR, { stem: 'Chagua neno linalofaa:', gapStem: 'Andika neno linalokosekana:', oc: ['b', 'b', 'b'], topic: 'za sifa', hints: H('Nomino ni ya ngeli gani?', 'Mwanzo wa sifa hufuata mwanzo wa nomino.') }),
  ...one('zuri.jozi', C_ZUR, ZUR_JOZI, { oc: 'a', tag: 'jozi', hints: H('Fikiria kitu hicho ni kizuri au kibaya.', 'Kitu safi na chenye afya ni kizuri.') }),
  ...one('zuri.sentensi', C_ZUR, ZUR_S, { stem: 'Chagua sentensi sahihi.', oc: 'a', tag: 'sentensi', hints: H('Nomino huja kwanza, kisha sifa.', 'Sifa hufuata ngeli ya nomino.') }),

  ...trio('kanusha', C_KAN, KAN, { stem: 'Chagua neno linalofaa:', gapStem: 'Andika neno linalokosekana:', oc: ['b', 'b', 'b'], topic: 'za ukanushaji', hints: H('Ukanushaji wa mimi huanza na si-; wa sisi huanza na hatu-.', 'Hakuna -na-, na mwisho ni -i.') }),
  ...one('kanusha.sentensi', C_KAN, KAN_S, { oc: 'a', tag: 'sentensi', rung: 2, hints: H('Ukanushaji wa mimi huanza na si-; wa sisi huanza na hatu-.', 'Usiweke "si" mbele ya kitenzi chote.') }),

  ...trio('hiki', C_ONY8, ONY8, { stem: 'Chagua neno linalofaa:', gapStem: 'Andika neno linalokosekana:', oc: ['a', 'c', 'c'], topic: 'za hiki na hivi', hints: H('Ni kitu kimoja au vitu vingi?', 'Neno la kuonyesha hufuata ngeli ya nomino.') }),
  ...one('hiki.tambua', C_ONY8, ONY8_ID, { oc: 'a', tag: 'tambua', hints: H('Kimoja au vingi?', 'Angalia mwanzo wa nomino: ki- au vi-?') }),

  ...one('vitendo.tambua', C_VIT, VIT_ID, { oc: 'a', tag: 'tambua', hints: H('Neno la kitendo linaonyesha kinachofanywa.', 'Jina la mtu au kitu si kitendo.') }),
  ...trio('vitendo', C_VIT, VIT, { stem: 'Chagua kitenzi kinachofaa:', gapStem: 'Andika kitenzi kinachokosekana:', oc: ['c', 'c', 'c'], topic: 'za vitendo', hints: H('Mtenda ni mmoja au ni wengi?', 'Mmoja huenda na a-; wengi huenda na wa-.') }),

  ...one('kinyume.neno', C_VIN, VIN, { oc: 'a', tag: 'neno', hints: H('Kinyume ni kitendo kinachopingana nacho.', 'Kukataa kitendo si kinyume chake.') }),
  ...trio('kinyume', C_VIN, VIN_GAP, { stem: 'Chagua neno linalofaa:', gapStem: 'Andika neno linalokosekana:', oc: ['b', 'b', 'b'], topic: 'za vinyume', hints: H('Tafuta kitendo kinachopingana na cha kwanza.', 'Usirudie kitendo kile kile.') }),
];
