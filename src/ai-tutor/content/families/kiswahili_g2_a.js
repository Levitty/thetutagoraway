// ============================================================================
// KISWAHILI GRADE 2, SARUFI (Themes 1 to 10): wewe na nyinyi, umoja na wingi wa vifungu, huyo na hao, -ako na -enu,
// -refu -kubwa -tamu, ukanusho wa nafsi ya pili, huu na hii, vizuri vibaya polepole haraka, vinyume vya vitendo.
// DRAFT families, all off for children. Written offline by Claude (19 Nov 2026), no model call. Very short sentences for
// seven-year-olds, Kenyan names, home and school. Every wrong answer names its library misconception (curriculum/kiswahili/g2.json).
// A native Kiswahili speaker must check every item: docs/qa/kiswahili-g2-review-2026-11-19.md.
// ============================================================================
import { H, trio, one } from './kiswahili_g2_lib.js';
import { closedPool } from './gap_cue.js';   // a frame with one right answer stays typed (blind review, 28 Nov 2026)

// ---------------------------------------------------------------- T1 wewe na nyinyi
const C_NAF = 'SARUFI.T1_MATUMIZI_YA_WEWE_NA_.NAFSI';
const NAF = [
  ['Mwalimu anamwambia Juma: "___ unasoma vizuri."', 'Wewe', ['Nyinyi', 'M2_SAR_NUMBER_T1'], ['Mimi', 'M2_SAR_PERSON_T1'], ['Yeye', 'M2_SAR_PERSON_T1'], 'Mwalimu anaongea na Juma peke yake: "wewe".'],
  ['Mwalimu anaongea na darasa zima: "___ mnafanya kazi nzuri."', 'Nyinyi', ['Wewe', 'M2_SAR_NUMBER_T1'], ['Sisi', 'M2_SAR_PERSON_T1'], ['Wao', 'M2_SAR_PERSON_T1'], 'Darasa zima ni watu wengi: "nyinyi".'],
  ['Mama anamwuliza Amina: "___ umekula?"', 'Wewe', ['Nyinyi', 'M2_SAR_NUMBER_T1'], ['Yeye', 'M2_SAR_PERSON_T1'], ['Mimi', 'M2_SAR_PERSON_T1'], 'Mama anaongea na Amina peke yake: "wewe".'],
  ['Baba anawaambia watoto wake: "___ mtaenda shuleni kesho."', 'Nyinyi', ['Wewe', 'M2_SAR_NUMBER_T1'], ['Wao', 'M2_SAR_PERSON_T1'], ['Sisi', 'M2_SAR_PERSON_T1'], 'Baba anaongea na watoto wengi: "nyinyi".'],
  ['Rafiki anakuuliza: "Wewe unaitwa nani?" Unajibu: "___ ninaitwa Baraka."', 'Mimi', ['Wewe', 'M2_SAR_PERSON_T1', 'Ukiulizwa kwa "wewe", unajibu kwa "mimi".'], ['Yeye', 'M2_SAR_PERSON_T1', 'Ukiulizwa kwa "wewe", unajibu kwa "mimi".'], ['Nyinyi', 'M2_SAR_NUMBER_T1'], 'Ukiulizwa kwa "wewe", unajibu kwa "mimi".'],
  ['Bibi anawaambia wajukuu: "___ ni watoto wazuri."', 'Nyinyi', ['Wewe', 'M2_SAR_NUMBER_T1'], ['Wao', 'M2_SAR_PERSON_T1'], ['Mimi', 'M2_SAR_PERSON_T1'], 'Wajukuu ni wengi: "nyinyi".'],
];
const NAF_VERB = [
  ['Nyinyi ___ vizuri.', 'mnasoma', ['unasoma', 'M2_SAR_PREFIX_T1'], ['anasoma', 'M2_SAR_PREFIX_T1'], ['wanasoma', 'M2_SAR_PREFIX_T1'], 'Nyinyi huenda na m-: mnasoma.'],
  ['Wewe ___ mpira.', 'unacheza', ['mnacheza', 'M2_SAR_PREFIX_T1'], ['anacheza', 'M2_SAR_PREFIX_T1'], ['ninacheza', 'M2_SAR_PREFIX_T1'], 'Wewe huenda na u-: unacheza.'],
  ['Nyinyi ___ chai.', 'mnakunywa', ['unakunywa', 'M2_SAR_PREFIX_T1'], ['wanakunywa', 'M2_SAR_PREFIX_T1'], ['anakunywa', 'M2_SAR_PREFIX_T1'], 'Nyinyi huenda na m-: mnakunywa.'],
  ['Wewe ___ shuleni.', 'unaenda', ['mnaenda', 'M2_SAR_PREFIX_T1'], ['anaenda', 'M2_SAR_PREFIX_T1'], ['ninaenda', 'M2_SAR_PREFIX_T1'], 'Wewe huenda na u-: unaenda.'],
  ['Nyinyi ___ wimbo mzuri.', 'mnaimba', ['unaimba', 'M2_SAR_PREFIX_T1'], ['anaimba', 'M2_SAR_PREFIX_T1'], ['tunaimba', 'M2_SAR_PREFIX_T1'], 'Nyinyi huenda na m-: mnaimba.'],
  ['Wewe ___ barua.', 'unaandika', ['mnaandika', 'M2_SAR_PREFIX_T1'], ['anaandika', 'M2_SAR_PREFIX_T1'], ['wanaandika', 'M2_SAR_PREFIX_T1'], 'Wewe huenda na u-: unaandika.'],
  ['Nyinyi ___ nyumbani.', 'mnarudi', ['unarudi', 'M2_SAR_PREFIX_T1'], ['anarudi', 'M2_SAR_PREFIX_T1'], ['wanarudi', 'M2_SAR_PREFIX_T1'], 'Nyinyi huenda na m-: mnarudi.'],
];

// ---------------------------------------------------------------- T2 umoja na wingi wa vifungu
const C_UW2 = 'SARUFI.T2_UMOJA_NA_WINGI_WA_VI.UMOJA_WINGI';
const UW2 = [
  ['Wingi wa "kitanda changu" ni upi?', 'vitanda vyetu', ['watanda wetu', 'M2_SAR_WRONGCLASS_T2'], ['vitanda changu', 'M2_SAR_NUMPOSS_T2'], ['kitanda vyetu', 'M2_SAR_NUMPOSS_T2'], 'Kitanda - vitanda, na changu - vyetu.'],
  ['Wingi wa "kiatu changu" ni upi?', 'viatu vyetu', ['viatu changu', 'M2_SAR_NUMPOSS_T2'], ['wiatu wetu', 'M2_SAR_WRONGCLASS_T2'], ['kiatu vyetu', 'M2_SAR_NUMPOSS_T2'], 'Kiatu - viatu, na changu - vyetu.'],
  ['Wingi wa "kikombe kimoja" ni upi?', 'vikombe viwili', ['kikombe viwili', 'M2_SAR_NUMWORD_T2'], ['kikombe mbili', 'M2_SAR_NUMWORD_T2'], ['wakombe wawili', 'M2_SAR_WRONGCLASS_T2'], 'Kikombe - vikombe: vikombe viwili.'],
  ['Wingi wa "kijiko kimoja" ni upi?', 'vijiko viwili', ['kijiko viwili', 'M2_SAR_NUMWORD_T2'], ['kijiko mbili', 'M2_SAR_NUMWORD_T2'], ['wajiko wawili', 'M2_SAR_WRONGCLASS_T2'], 'Kijiko - vijiko: vijiko viwili.'],
  ['Wingi wa "chakula changu" ni upi?', 'vyakula vyetu', ['vyakula changu', 'M2_SAR_NUMPOSS_T2'], ['chakula vyetu', 'M2_SAR_NUMPOSS_T2'], ['machakula yetu', 'M2_SAR_WRONGCLASS_T2'], 'Chakula - vyakula, na changu - vyetu.'],
  ['Wingi wa "kiti kimoja" ni upi?', 'viti viwili', ['kiti viwili', 'M2_SAR_NUMWORD_T2'], ['kiti mbili', 'M2_SAR_NUMWORD_T2'], ['witi wawili', 'M2_SAR_WRONGCLASS_T2'], 'Kiti - viti: viti viwili.'],
];
const UW2_ID = [
  ['Ni kifungu kipi kiko katika umoja?', 'chakula changu', ['vyakula vyetu', 'M2_SAR_REVERSE_T2'], ['vitabu vyetu', 'M2_SAR_REVERSE_T2'], ['viatu vyetu', 'M2_SAR_REVERSE_T2'], 'Chakula changu ni kimoja. Vyakula, vitabu na viatu ni vingi.'],
  ['Ni kifungu kipi kiko katika wingi?', 'vikombe vyetu', ['kikombe changu', 'M2_SAR_REVERSE_T2'], ['kiti changu', 'M2_SAR_REVERSE_T2'], ['kitabu changu', 'M2_SAR_REVERSE_T2'], 'Vikombe ni vingi. Kikombe, kiti na kitabu ni kimoja kimoja.'],
  ['Kifungu kipi kinataja kitu kimoja tu?', 'kitanda changu', ['vitanda vyetu', 'M2_SAR_REVERSE_T2'], ['vijiko viwili', 'M2_SAR_REVERSE_T2'], ['viti vyetu', 'M2_SAR_REVERSE_T2'], 'Kitanda ni kimoja.'],
  ['Kifungu kipi kinataja vitu vingi?', 'viatu viwili', ['kiatu changu', 'M2_SAR_REVERSE_T2'], ['kijiko kimoja', 'M2_SAR_REVERSE_T2'], ['kiti changu', 'M2_SAR_REVERSE_T2'], 'Viatu viwili ni vingi.'],
  ['Kifungu kipi ni cha umoja?', 'kijiko changu', ['vijiko vyetu', 'M2_SAR_REVERSE_T2'], ['vikombe viwili', 'M2_SAR_REVERSE_T2'], ['vyakula vyetu', 'M2_SAR_REVERSE_T2'], 'Kijiko ni kimoja.'],
];
const UW2_MIL = [
  ['Hiki ni chakula ___.', 'changu', ['yangu', 'M2_SAR_CONCPOSS_T2'], ['vyangu', 'M2_SAR_NUMPOSS_T2'], ['wangu', 'M2_SAR_CONCPOSS_T2'], 'Chakula ni cha ngeli ya KI-VI: chakula changu.'],
  ['Hivi ni viatu ___.', 'vyetu', ['chetu', 'M2_SAR_NUMPOSS_T2'], ['yetu', 'M2_SAR_CONCPOSS_T2'], ['wetu', 'M2_SAR_CONCPOSS_T2'], 'Viatu ni vingi: viatu vyetu.'],
  ['Hiki ni kitabu ___.', 'changu', ['yangu', 'M2_SAR_CONCPOSS_T2'], ['wangu', 'M2_SAR_CONCPOSS_T2'], ['vyangu', 'M2_SAR_NUMPOSS_T2'], 'Kitabu ni cha ngeli ya KI-VI: kitabu changu.'],
  ['Hivi ni vitanda ___.', 'vyetu', ['chetu', 'M2_SAR_NUMPOSS_T2'], ['yetu', 'M2_SAR_CONCPOSS_T2'], ['wetu', 'M2_SAR_CONCPOSS_T2'], 'Vitanda ni vingi: vitanda vyetu.'],
  ['Hiki ni kikombe ___.', 'changu', ['yangu', 'M2_SAR_CONCPOSS_T2'], ['wangu', 'M2_SAR_CONCPOSS_T2'], ['vyangu', 'M2_SAR_NUMPOSS_T2'], 'Kikombe ni cha ngeli ya KI-VI: kikombe changu.'],
  ['Hivi ni vijiko ___.', 'vyetu', ['chetu', 'M2_SAR_NUMPOSS_T2'], ['yetu', 'M2_SAR_CONCPOSS_T2'], ['wetu', 'M2_SAR_CONCPOSS_T2'], 'Vijiko ni vingi: vijiko vyetu.'],
];

// ---------------------------------------------------------------- T3 huyo na hao (huyu, hicho)
const C_ONY3 = 'SARUFI.T3_MATUMIZI_YA_HUYO_NA_.VIONYESHI';
const ONY3 = [
  ['Mama ___ aliye karibu nawe anauza matunda.', 'huyo', ['hii', 'M2_SAR_HII_T3'], ['hao', 'M2_SAR_NUMDEM_T3'], ['huyu', 'M2_SAR_DIST_T3'], 'Mama ni mmoja na yuko karibu nawe: mama huyo.'],
  ['Wapishi ___ walio karibu nawe ni hodari.', 'hao', ['huyo', 'M2_SAR_NUMDEM_T3'], ['hii', 'M2_SAR_HII_T3'], ['hawa', 'M2_SAR_DIST_T3'], 'Wapishi ni wengi na wako karibu nawe: wapishi hao.'],
  ['Kikombe ___ kilicho karibu nawe ni chako.', 'hicho', ['huyo', 'M2_SAR_CLASSDEM_T3'], ['hii', 'M2_SAR_HII_T3'], ['hao', 'M2_SAR_NUMDEM_T3'], 'Kikombe ni cha ngeli ya KI-VI: kikombe hicho.'],
  ['Mtoto ___ aliye karibu nami ni dada yangu.', 'huyu', ['huyo', 'M2_SAR_DIST_T3'], ['hao', 'M2_SAR_NUMDEM_T3'], ['hii', 'M2_SAR_HII_T3'], 'Mtoto yuko karibu nami: mtoto huyu.'],
  ['Wanafunzi ___ walio karibu nawe ni wa darasa la pili.', 'hao', ['huyo', 'M2_SAR_NUMDEM_T3'], ['hawa', 'M2_SAR_DIST_T3'], ['hii', 'M2_SAR_HII_T3'], 'Wanafunzi ni wengi na wako karibu nawe: wanafunzi hao.'],
  ['Daktari ___ aliye karibu nawe ni mjomba wangu.', 'huyo', ['hao', 'M2_SAR_NUMDEM_T3'], ['huyu', 'M2_SAR_DIST_T3'], ['hii', 'M2_SAR_HII_T3'], 'Daktari ni mmoja na yuko karibu nawe: daktari huyo.'],
  ['Kiti ___ kilicho karibu nawe ni kipya.', 'hicho', ['huyo', 'M2_SAR_CLASSDEM_T3'], ['hii', 'M2_SAR_HII_T3'], ['hao', 'M2_SAR_NUMDEM_T3'], 'Kiti ni cha ngeli ya KI-VI: kiti hicho.'],
];

// ---------------------------------------------------------------- T4 umoja na wingi (vyombo vya usafiri)
const C_UW4 = 'SARUFI.T4_UMOJA_NA_WINGI.UMOJA_WINGI';
const UW4 = [
  ['Wingi wa "gari moja" ni upi?', 'magari mawili', ['gari mbili', 'M2_SAR_NUMWORD_T4'], ['magari moja', 'M2_SAR_NUMWORD_T4'], ['vigari viwili', 'M2_SAR_WRONGCLASS_T4'], 'Gari - magari: magari mawili.'],
  ['Wingi wa "basi kubwa" ni upi?', 'mabasi makubwa', ['mabasi kubwa', 'M2_SAR_PLADJ_T4'], ['basi makubwa', 'M2_SAR_PLADJ_T4'], ['wabasi wakubwa', 'M2_SAR_WRONGCLASS_T4'], 'Basi - mabasi, na kubwa - makubwa.'],
  ['Wingi wa "ndege moja" ni upi?', 'ndege mbili', ['mandege mawili', 'M2_SAR_NCLASS_T4'], ['vindege viwili', 'M2_SAR_WRONGCLASS_T4'], ['mindege miwili', 'M2_SAR_WRONGCLASS_T4'], 'Ndege (chombo cha kusafiri angani) haibadiliki: ndege mbili.'],
  ['Wingi wa "mwendeshaji" ni upi?', 'waendeshaji', ['miendeshaji', 'M2_SAR_WRONGCLASS_T4'], ['viendeshaji', 'M2_SAR_WRONGCLASS_T4'], ['maendeshaji', 'M2_SAR_WRONGCLASS_T4'], 'Mwendeshaji ni mtu: mwendeshaji - waendeshaji.'],
  ['Wingi wa "gari jekundu" ni upi?', 'magari mekundu', ['magari jekundu', 'M2_SAR_PLADJ_T4'], ['gari mekundu', 'M2_SAR_PLADJ_T4'], ['vigari vyekundu', 'M2_SAR_WRONGCLASS_T4'], 'Gari - magari, na jekundu - mekundu.'],
  ['Wingi wa "dereva mmoja" ni upi?', 'madereva wawili', ['dereva wawili', 'M2_SAR_NUMWORD_T4'], ['madereva mmoja', 'M2_SAR_NUMWORD_T4'], ['wadereva wawili', 'M2_SAR_WRONGCLASS_T4'], 'Dereva - madereva: madereva wawili.'],
  ['Wingi wa "pikipiki moja" ni upi?', 'pikipiki mbili', ['mapikipiki mawili', 'M2_SAR_NCLASS_T4'], ['vipikipiki viwili', 'M2_SAR_WRONGCLASS_T4'], ['pikipiki moja', 'M2_SAR_NUMWORD_T4'], 'Pikipiki haibadiliki: pikipiki mbili.'],
];
const UW4_ID = [
  ['Ni neno lipi liko katika umoja?', 'gari', ['magari', 'M2_SAR_REVERSE_T4'], ['mabasi', 'M2_SAR_REVERSE_T4'], ['madereva', 'M2_SAR_REVERSE_T4'], 'Gari ni moja; magari ni mengi.'],
  ['Ni neno lipi liko katika wingi?', 'mabasi', ['basi', 'M2_SAR_REVERSE_T4'], ['gari', 'M2_SAR_REVERSE_T4'], ['dereva', 'M2_SAR_REVERSE_T4'], 'Mabasi ni mengi; basi ni moja.'],
  ['Kifungu kipi kinataja kitu kimoja tu?', 'basi kubwa', ['mabasi makubwa', 'M2_SAR_REVERSE_T4'], ['magari mawili', 'M2_SAR_REVERSE_T4'], ['madereva wawili', 'M2_SAR_REVERSE_T4'], 'Basi kubwa ni moja.'],
  ['Kifungu kipi kinataja vitu vingi?', 'magari mekundu', ['gari jekundu', 'M2_SAR_REVERSE_T4'], ['basi kubwa', 'M2_SAR_REVERSE_T4'], ['dereva mmoja', 'M2_SAR_REVERSE_T4'], 'Magari ni mengi.'],
  ['Kifungu kipi ni cha umoja?', 'dereva mmoja', ['madereva wawili', 'M2_SAR_REVERSE_T4'], ['magari mawili', 'M2_SAR_REVERSE_T4'], ['mabasi makubwa', 'M2_SAR_REVERSE_T4'], 'Dereva mmoja ni mtu mmoja.'],
];

// ---------------------------------------------------------------- T5 -ako na -enu
const C_MIL = 'SARUFI.T5_MATUMIZI_YA_AKO_NA_E.VIMILIKISHI';
const MIL = [
  ['Juma, mbwa ___ ni mkubwa.', 'wako', ['yako', 'M2_SAR_CONCPOSS_T5'], ['wenu', 'M2_SAR_OWNER_T5'], ['chako', 'M2_SAR_CONCPOSS_T5'], 'Unaongea na Juma peke yake, na mbwa ni mnyama: mbwa wako.'],
  ['Amina, vikombe ___ ni safi.', 'vyako', ['chako', 'M2_SAR_NUMPOSS_T5'], ['vyenu', 'M2_SAR_OWNER_T5'], ['yako', 'M2_SAR_CONCPOSS_T5'], 'Vikombe ni vingi, na mwenyewe ni Amina peke yake: vikombe vyako.'],
  ['Mwalimu anawaambia wanafunzi wote: "Leteni madaftari ___."', 'yenu', ['yako', 'M2_SAR_OWNER_T5'], ['wenu', 'M2_SAR_CONCPOSS_T5'], ['vyenu', 'M2_SAR_CONCPOSS_T5'], 'Wenye madaftari ni wengi: madaftari yenu.'],
  ['Baraka, kitabu ___ kiko mezani.', 'chako', ['yako', 'M2_SAR_CONCPOSS_T5'], ['vyako', 'M2_SAR_NUMPOSS_T5'], ['chenu', 'M2_SAR_OWNER_T5'], 'Kitabu ni kimoja cha Baraka: kitabu chako.'],
  ['Watoto, nyumba ___ ni nzuri.', 'yenu', ['yako', 'M2_SAR_OWNER_T5'], ['wenu', 'M2_SAR_CONCPOSS_T5'], ['chenu', 'M2_SAR_CONCPOSS_T5'], 'Unaongea na watoto wengi: nyumba yenu.'],
  ['Wanjiru, kalamu ___ ni nyekundu.', 'yako', ['chako', 'M2_SAR_CONCPOSS_T5'], ['yenu', 'M2_SAR_OWNER_T5'], ['wako', 'M2_SAR_CONCPOSS_T5'], 'Kalamu moja ya Wanjiru: kalamu yako.'],
  ['Wanafunzi, viti ___ ni vipya.', 'vyenu', ['vyako', 'M2_SAR_OWNER_T5'], ['chenu', 'M2_SAR_NUMPOSS_T5'], ['yenu', 'M2_SAR_CONCPOSS_T5'], 'Viti ni vingi na wenyewe ni wengi: viti vyenu.'],
];
const MIL_S = [
  ['', 'Paka wako ni mweupe.', ['Wako paka ni mweupe.', 'M2_SAR_ORDERPOSS_T5'], ['Paka chako ni mweupe.', 'M2_SAR_CONCPOSS_T5'], 'Nomino kwanza, kisha kimilikishi: paka wako.'],
  ['', 'Kitabu chako ni kipya.', ['Chako kitabu ni kipya.', 'M2_SAR_ORDERPOSS_T5'], ['Kitabu yako ni kipya.', 'M2_SAR_CONCPOSS_T5'], ['Kitabu vyako ni kipya.', 'M2_SAR_NUMPOSS_T5'], 'Kitabu kwanza, kisha chako.'],
  ['', 'Vitabu vyenu viko mezani.', ['Vyenu vitabu viko mezani.', 'M2_SAR_ORDERPOSS_T5'], ['Vitabu chenu viko mezani.', 'M2_SAR_NUMPOSS_T5'], ['Vitabu yenu viko mezani.', 'M2_SAR_CONCPOSS_T5'], 'Vitabu kwanza, kisha vyenu.'],
  ['', 'Shule yenu ni safi.', ['Yenu shule ni safi.', 'M2_SAR_ORDERPOSS_T5'], ['Shule chenu ni safi.', 'M2_SAR_CONCPOSS_T5'], ['Shule wenu ni safi.', 'M2_SAR_CONCPOSS_T5'], 'Shule kwanza, kisha yenu.'],
  ['', 'Kalamu yako imepotea.', ['Yako kalamu imepotea.', 'M2_SAR_ORDERPOSS_T5'], ['Kalamu chako imepotea.', 'M2_SAR_CONCPOSS_T5'], ['Kalamu vyako imepotea.', 'M2_SAR_NUMPOSS_T5'], 'Kalamu kwanza, kisha yako.'],
];

// ---------------------------------------------------------------- T6 -refu, -kubwa, -tamu
const C_SIF = 'SARUFI.T6_MATUMIZI_YA_REFU_KUB.VIVUMISHI';
const SIF = [
  ['Kiti ___ (-kubwa) kiko darasani.', 'kikubwa', ['mkubwa', 'M2_SAR_CONCADJ_T6'], ['kubwa', 'M2_SAR_CONCADJ_T6'], ['vikubwa', 'M2_SAR_PLADJ_T6'], 'Kiti ni cha ngeli ya KI-VI: kiti kikubwa.'],
  ['Nyumba ___ (-refu) iko mjini.', 'ndefu', ['mrefu', 'M2_SAR_NADJ_T6'], ['nrefu', 'M2_SAR_NADJ_T6'], ['kirefu', 'M2_SAR_CONCADJ_T6'], 'Nyumba ni ya ngeli ya N: nyumba ndefu.'],
  ['Wajomba ___ (-refu) wamefika.', 'warefu', ['mrefu', 'M2_SAR_PLADJ_T6'], ['virefu', 'M2_SAR_CONCADJ_T6'], ['marefu', 'M2_SAR_CONCADJ_T6'], 'Wajomba ni wengi: wajomba warefu.'],
  ['Mama amepika chakula ___ (-tamu).', 'kitamu', ['mtamu', 'M2_SAR_CONCADJ_T6'], ['vitamu', 'M2_SAR_PLADJ_T6'], ['matamu', 'M2_SAR_CONCADJ_T6'], 'Chakula ni cha ngeli ya KI-VI: chakula kitamu.'],
  ['Tulikula maembe ___ (-tamu).', 'matamu', ['tamu', 'M2_SAR_PLADJ_T6'], ['mtamu', 'M2_SAR_CONCADJ_T6'], ['kitamu', 'M2_SAR_CONCADJ_T6'], 'Maembe ni mengi: maembe matamu.'],
  ['Shambani kuna miti ___ (-refu).', 'mirefu', ['mrefu', 'M2_SAR_PLADJ_T6'], ['warefu', 'M2_SAR_CONCADJ_T6'], ['ndefu', 'M2_SAR_CONCADJ_T6'], 'Miti ni mingi: miti mirefu.'],
  ['Babu ana shamba ___ (-kubwa).', 'kubwa', ['mkubwa', 'M2_SAR_CONCADJ_T6'], ['kikubwa', 'M2_SAR_CONCADJ_T6'], ['makubwa', 'M2_SAR_PLADJ_T6'], 'Shamba ni la ngeli ya LI-YA: shamba kubwa.'],
];
const SIF_JOZI = [
  ['Mti umefika juu sana. Neno lipi linaueleza mti huo?', 'mrefu', ['mfupi', 'M2_SAR_OPPADJ_T6'], ['mdogo', 'M2_SAR_OPPADJ_T6'], 'Mti uliofika juu sana ni mrefu.'],
  ['Tembo na panya: tembo ni mnyama wa namna gani?', 'mkubwa', ['mdogo', 'M2_SAR_OPPADJ_T6'], ['mfupi', 'M2_SAR_OPPADJ_T6'], 'Tembo ni mkubwa; panya ni mdogo.'],
  ['Sukari ina ladha gani?', 'tamu', ['chungu', 'M2_SAR_OPPADJ_T6'], ['chachu', 'M2_SAR_OPPADJ_T6'], 'Sukari ni tamu.'],
  ['Babu anagusa juu ya mlango kwa kichwa. Babu ni wa namna gani?', 'mrefu', ['mfupi', 'M2_SAR_OPPADJ_T6'], ['mdogo', 'M2_SAR_OPPADJ_T6'], 'Anayefika juu ya mlango ni mrefu.'],
  ['Nyumba ya ghorofa kumi ni ya namna gani?', 'ndefu', ['fupi', 'M2_SAR_OPPADJ_T6'], ['ndogo', 'M2_SAR_OPPADJ_T6'], 'Ghorofa kumi ni juu sana: nyumba ndefu.'],
];
const SIF_S = [
  ['', 'Babu mrefu amefika.', ['Mrefu babu amefika.', 'M2_SAR_ORDERADJ_T6'], ['Babu kirefu amefika.', 'M2_SAR_CONCADJ_T6'], 'Nomino kwanza, kisha sifa: babu mrefu.'],
  ['', 'Ninapenda chai tamu.', ['Ninapenda tamu chai.', 'M2_SAR_ORDERADJ_T6'], ['Ninapenda chai mtamu.', 'M2_SAR_NADJ_T6'], 'Chai kwanza, kisha tamu.'],
  ['', 'Tuna kiti kikubwa.', ['Tuna kikubwa kiti.', 'M2_SAR_ORDERADJ_T6'], ['Tuna kiti mkubwa.', 'M2_SAR_CONCADJ_T6'], 'Kiti kwanza, kisha kikubwa.'],
  ['', 'Miti mirefu imeota.', ['Mirefu miti imeota.', 'M2_SAR_ORDERADJ_T6'], ['Miti mrefu imeota.', 'M2_SAR_PLADJ_T6'], 'Miti kwanza, kisha mirefu.'],
  ['', 'Nyumba ndefu iko mjini.', ['Ndefu nyumba iko mjini.', 'M2_SAR_ORDERADJ_T6'], ['Nyumba mrefu iko mjini.', 'M2_SAR_NADJ_T6'], 'Nyumba kwanza, kisha ndefu.'],
];

// ---------------------------------------------------------------- T7 ukanusho wa nafsi ya pili
const C_KAN = 'SARUFI.T7_UKANUSHO_WA_NAFSI_YA.UKANUSHAJI';
const KAN = [
  ['Wewe ni mgonjwa, kwa hiyo ___ shuleni leo.', 'huendi', ['huenda', 'M2_SAR_FINALA_T7'], ['hunaendi', 'M2_SAR_KEEPNA_T7'], ['hamwendi', 'M2_SAR_PERSNEG_T7'], 'Unaenda - huendi: hu- mwanzoni, -i mwishoni.'],
  ['Wewe umeshiba, kwa hiyo ___ tena.', 'huli', ['hula', 'M2_SAR_FINALA_T7'], ['hunali', 'M2_SAR_KEEPNA_T7'], ['hamli', 'M2_SAR_PERSNEG_T7'], 'Unakula - huli.'],
  ['Nyinyi mmechoka, kwa hiyo ___ leo.', 'hamchezi', ['hamcheza', 'M2_SAR_FINALA_T7'], ['hamnachezi', 'M2_SAR_KEEPNA_T7'], ['huchezi', 'M2_SAR_PERSNEG_T7'], 'Mnacheza - hamchezi: nyinyi huanza na ham-.'],
  ['Nyinyi mko likizoni, kwa hiyo ___ shuleni.', 'hamwendi', ['hamwenda', 'M2_SAR_FINALA_T7'], ['hamnaendi', 'M2_SAR_KEEPNA_T7'], ['huendi', 'M2_SAR_PERSNEG_T7'], 'Mnaenda - hamwendi.'],
  ['Chai ni moto sana, kwa hiyo wewe ___ sasa.', 'hunywi', ['hunywa', 'M2_SAR_FINALA_T7'], ['hunanywi', 'M2_SAR_KEEPNA_T7'], ['hamnywi', 'M2_SAR_PERSNEG_T7'], 'Unakunywa - hunywi.'],
  ['Nyinyi ni wanafunzi wema; ___ kelele darasani.', 'hampigi', ['hampiga', 'M2_SAR_FINALA_T7'], ['hamnapigi', 'M2_SAR_KEEPNA_T7'], ['hupigi', 'M2_SAR_PERSNEG_T7'], 'Mnapiga - hampigi.'],
];
const KAN_S = [
  ['Kanusha: "Wewe unasoma."', 'Wewe husomi.', ['Wewe husoma.', 'M2_SAR_FINALA_T7'], ['Wewe hunasomi.', 'M2_SAR_KEEPNA_T7'], ['Wewe si unasoma.', 'M2_SAR_SIPLUS_T7'], 'Unasoma - husomi.'],
  ['Kanusha: "Wewe unapika."', 'Wewe hupiki.', ['Wewe hupika.', 'M2_SAR_FINALA_T7'], ['Wewe hunapiki.', 'M2_SAR_KEEPNA_T7'], ['Wewe si unapika.', 'M2_SAR_SIPLUS_T7'], 'Unapika - hupiki.'],
  ['Kanusha: "Nyinyi mnasoma."', 'Nyinyi hamsomi.', ['Nyinyi si mnasoma.', 'M2_SAR_SIPLUS_T7'], ['Nyinyi hamsoma.', 'M2_SAR_FINALA_T7'], ['Nyinyi hawasomi.', 'M2_SAR_PERSNEG_T7'], 'Mnasoma - hamsomi.'],
  ['Kanusha: "Nyinyi mnacheza."', 'Nyinyi hamchezi.', ['Nyinyi hawachezi.', 'M2_SAR_PERSNEG_T7'], ['Nyinyi hamcheza.', 'M2_SAR_FINALA_T7'], ['Nyinyi hamnachezi.', 'M2_SAR_KEEPNA_T7'], 'Mnacheza - hamchezi.'],
  ['Kanusha: "Wewe unaimba."', 'Wewe huimbi.', ['Wewe huimba.', 'M2_SAR_FINALA_T7'], ['Wewe hunaimbi.', 'M2_SAR_KEEPNA_T7'], ['Wewe haimbi.', 'M2_SAR_PERSNEG_T7'], 'Unaimba - huimbi.'],
  ['Kanusha: "Nyinyi mnaandika."', 'Nyinyi hamwandiki.', ['Nyinyi hamwandika.', 'M2_SAR_FINALA_T7'], ['Nyinyi si mnaandika.', 'M2_SAR_SIPLUS_T7'], ['Nyinyi hawaandiki.', 'M2_SAR_PERSNEG_T7'], 'Mnaandika - hamwandiki.'],
];

// ---------------------------------------------------------------- T8 huu na hii (ngeli ya M-MI)
const C_ONY8 = 'SARUFI.T8_MATUMIZI_YA_HUU_NA_H.VIONYESHI';
const ONY8 = [
  ['Mlango ___ ni mpana.', 'huu', ['huyu', 'M2_SAR_CLASSDEM_T8'], ['hii', 'M2_SAR_HII_T8'], ['hawa', 'M2_SAR_CLASSDEM_T8'], 'Mlango ni wa ngeli ya M-MI: mlango huu.'],
  ['Milango ___ imefungwa.', 'hii', ['huu', 'M2_SAR_NUMDEM_T8'], ['hawa', 'M2_SAR_CLASSDEM_T8'], ['huyu', 'M2_SAR_CLASSDEM_T8'], 'Milango ni mingi: milango hii.'],
  ['Mkono ___ umeumia.', 'huu', ['hii', 'M2_SAR_HII_T8'], ['huyu', 'M2_SAR_CLASSDEM_T8'], ['hawa', 'M2_SAR_CLASSDEM_T8'], 'Mkono ni mmoja: mkono huu.'],
  ['Mti ___ ulio mbali kule ni mrefu.', 'ule', ['huu', 'M2_SAR_DIST_T8'], ['hii', 'M2_SAR_HII_T8'], ['yule', 'M2_SAR_CLASSDEM_T8'], 'Mti uko mbali: mti ule.'],
  ['Miti ___ iliyo karibu nami ina maembe.', 'hii', ['huu', 'M2_SAR_NUMDEM_T8'], ['ile', 'M2_SAR_DIST_T8'], ['hawa', 'M2_SAR_CLASSDEM_T8'], 'Miti ni mingi na iko karibu: miti hii.'],
  ['Mkate ___ ni mtamu.', 'huu', ['hii', 'M2_SAR_HII_T8'], ['huyu', 'M2_SAR_CLASSDEM_T8'], ['hawa', 'M2_SAR_CLASSDEM_T8'], 'Mkate ni wa ngeli ya M-MI: mkate huu.'],
  ['Mfuko ___ umejaa mahindi.', 'huu', ['hii', 'M2_SAR_HII_T8'], ['huyu', 'M2_SAR_CLASSDEM_T8'], ['hawa', 'M2_SAR_CLASSDEM_T8'], 'Mfuko ni mmoja: mfuko huu.'],
];

// ---------------------------------------------------------------- T9 vizuri, vibaya, polepole, haraka
const C_VIE = 'SARUFI.T9_MATUMIZI_YA_VIZURI_N.VIELEZI';
const VIE = [
  ['Muuguzi anaimba ___, na watu wote wanafurahi.', 'vizuri', ['mzuri', 'M2_SAR_ADVADJ_T9'], ['kizuri', 'M2_SAR_ADVKI_T9'], ['vibaya', 'M2_SAR_ADVOPP_T9'], 'Kitendo kilifanywa kwa njia nzuri: anaimba vizuri.'],
  ['Mgonjwa ana maumivu, kwa hiyo anatembea ___.', 'polepole', ['haraka', 'M2_SAR_ADVOPP_T9'], ['mpole', 'M2_SAR_ADVADJ_T9'], ['kipole', 'M2_SAR_ADVKI_T9'], 'Mwenye maumivu hutembea polepole.'],
  ['Daktari alimtibu mtoto ___, akapona.', 'vizuri', ['kizuri', 'M2_SAR_ADVKI_T9'], ['mzuri', 'M2_SAR_ADVADJ_T9'], ['vibaya', 'M2_SAR_ADVOPP_T9'], 'Mtoto alipona: alitibiwa vizuri.'],
  ['Juma aliandika ___, kwa hiyo mwalimu hakuweza kusoma.', 'vibaya', ['vizuri', 'M2_SAR_ADVOPP_T9'], ['mbaya', 'M2_SAR_ADVADJ_T9'], ['kibaya', 'M2_SAR_ADVKI_T9'], 'Mwalimu hakuweza kusoma: Juma aliandika vibaya.'],
  ['Kobe hutembea ___.', 'polepole', ['haraka', 'M2_SAR_ADVOPP_T9'], ['mpole', 'M2_SAR_ADVADJ_T9'], ['kipole', 'M2_SAR_ADVKI_T9'], 'Kobe hutembea polepole.'],
  ['Mama alipika ___, chakula kikawa kitamu.', 'vizuri', ['kizuri', 'M2_SAR_ADVKI_T9'], ['mzuri', 'M2_SAR_ADVADJ_T9'], ['vibaya', 'M2_SAR_ADVOPP_T9'], 'Chakula kitamu: mama alipika vizuri.'],
  ['Mvua ilianza, watoto wakakimbia nyumbani ___.', 'haraka', ['polepole', 'M2_SAR_ADVOPP_T9'], ['taratibu', 'M2_SAR_ADVOPP_T9'], ['mharaka', 'M2_SAR_ADVADJ_T9'], 'Mvua ikianza tunakimbia haraka.'],
];
const VIE_S = [
  ['', 'Dawa hii ni nzuri.', ['Dawa hii ni vizuri.', 'M2_SAR_ADVTHING_T9'], ['Dawa hii ni kizuri.', 'M2_SAR_ADVKI_T9'], 'Dawa ni kitu: dawa nzuri.'],
  ['', 'Chakula hiki ni kizuri.', ['Chakula hiki ni vizuri.', 'M2_SAR_ADVTHING_T9'], ['Chakula hiki ni mzuri.', 'M2_SAR_ADVADJ_T9'], 'Chakula ni kitu: chakula kizuri.'],
  ['', 'Mama anapika vizuri.', ['Mama anapika mzuri.', 'M2_SAR_ADVADJ_T9'], ['Mama anapika kizuri.', 'M2_SAR_ADVKI_T9'], 'Kupika ni kitendo: anapika vizuri.'],
  ['', 'Hospitali hii ni safi na nzuri.', ['Hospitali hii ni safi na vizuri.', 'M2_SAR_ADVTHING_T9'], ['Hospitali hii ni safi na mzuri.', 'M2_SAR_ADVADJ_T9'], 'Hospitali ni mahali: hospitali nzuri.'],
  ['', 'Muuguzi anafanya kazi vizuri.', ['Muuguzi anafanya kazi mzuri.', 'M2_SAR_ADVADJ_T9'], ['Muuguzi anafanya kazi kizuri.', 'M2_SAR_ADVKI_T9'], 'Kufanya kazi ni kitendo: anafanya vizuri.'],
];

// ---------------------------------------------------------------- T10 vinyume vya vitendo
const C_VIN = 'SARUFI.T10_VINYUME_VYA_VITENDO.VINYUME';
const VIN = [
  ['Kinyume cha "fungua" dirisha ni nini?', 'funga', ['usifungue', 'M2_SAR_NEGATE_T10'], ['dirisha', 'M2_SAR_NOUNOPP_T10'], ['fumbua', 'M2_SAR_SAME_T10'], 'Tunafungua dirisha asubuhi na kulifunga jioni.'],
  ['Kinyume cha "anza" ni nini?', 'maliza', ['zindua', 'M2_SAR_SAME_T10'], ['usianze', 'M2_SAR_NEGATE_T10'], ['anzua', 'M2_SAR_ADDUA_T10'], 'Tunaanza kazi, kisha tunaimaliza.'],
  ['Kinyume cha "simama" ni nini?', 'keti|kaa', ['simamua', 'M2_SAR_ADDUA_T10'], ['inuka', 'M2_SAR_SAME_T10'], ['usisimame', 'M2_SAR_NEGATE_T10'], 'Tukisimama tunainuka; kinyume chake ni keti.'],
  ['Kinyume cha "panda" mlima ni nini?', 'shuka', ['chini', 'M2_SAR_NOUNOPP_T10'], ['usipande', 'M2_SAR_NEGATE_T10'], ['kwea', 'M2_SAR_SAME_T10'], 'Tunapanda mlima, kisha tunashuka.'],
  ['Kinyume cha "kumbuka" ni nini?', 'sahau', ['usikumbuke', 'M2_SAR_NEGATE_T10'], ['kumbukua', 'M2_SAR_ADDUA_T10'], ['akili', 'M2_SAR_NOUNOPP_T10'], 'Tukisahau jambo, hatulikumbuki.'],
  ['Kinyume cha "fika" ni nini?', 'ondoka', ['usifike', 'M2_SAR_NEGATE_T10'], ['fikua', 'M2_SAR_ADDUA_T10'], ['nyumbani', 'M2_SAR_NOUNOPP_T10'], 'Mgeni hufika, kisha huondoka.'],
  ['Kinyume cha "ingia" ni nini?', 'toka', ['nje', 'M2_SAR_NOUNOPP_T10'], ['usiingie', 'M2_SAR_NEGATE_T10'], ['ingiua', 'M2_SAR_ADDUA_T10'], 'Tunaingia darasani, kisha tunatoka.'],
];
const VIN_GAP = [
  ['Wanafunzi huanza masomo asubuhi na ___ jioni.', 'humaliza', ['hawaanzi', 'M2_SAR_NEGATE_T10'], ['huanza', 'M2_SAR_SAME_T10'], ['darasani', 'M2_SAR_NOUNOPP_T10'], 'Kinyume cha anza ni maliza.'],
  ['Tunapanda basi tukienda shuleni, na ___ tukifika.', 'tunashuka', ['hatupandi', 'M2_SAR_NEGATE_T10'], ['tunapanda', 'M2_SAR_SAME_T10'], ['basi', 'M2_SAR_NOUNOPP_T10'], 'Kinyume cha panda ni shuka.'],
  ['Mgeni alifika asubuhi na ___ jioni.', 'aliondoka', ['hakufika', 'M2_SAR_NEGATE_T10'], ['alifika', 'M2_SAR_SAME_T10'], ['nyumbani', 'M2_SAR_NOUNOPP_T10'], 'Kinyume cha fika ni ondoka.'],
  ['Jana nilisahau kalamu, lakini leo ___.', 'nimekumbuka', ['sijasahau', 'M2_SAR_NEGATE_T10'], ['nimesahau', 'M2_SAR_SAME_T10'], ['kalamu', 'M2_SAR_NOUNOPP_T10'], 'Kinyume cha sahau ni kumbuka.'],
  ['Tunaingia darasani asubuhi na ___ wakati wa mapumziko.', 'tunatoka', ['hatuingii', 'M2_SAR_NEGATE_T10'], ['tunaingia', 'M2_SAR_SAME_T10'], ['nje', 'M2_SAR_NOUNOPP_T10'], 'Kinyume cha ingia ni toka.'],
];

export const FAMILIES = [
  ...one('nafsi.neno', C_NAF, NAF, { stem: 'Chagua neno linalofaa:', oc: 'a', tag: 'nafsi', hints: H('Mtu anaongea na mtu mmoja au na watu wengi?', 'Mmoja ni wewe; wengi ni nyinyi.') }),
  ...trio('nafsi.kitenzi', C_NAF, NAF_VERB, { stem: 'Chagua kitenzi kinachofaa:', gapStem: 'Andika kitenzi kinachokosekana:', oc: ['b', 'b', 'b'], topic: 'za wewe na nyinyi', hints: H('Angalia neno la kwanza: wewe au nyinyi?', 'Wewe huenda na u-; nyinyi huenda na m-.') }),

  ...one('vifungu.badili', C_UW2, UW2, { oc: 'b', tag: 'badili', rung: 2, hints: H('Badilisha nomino na neno linaloifuata.', 'Kila ngeli ina wingi wake.') }),
  ...one('vifungu.tambua', C_UW2, UW2_ID, { oc: 'a', tag: 'tambua', hints: H('Umoja ni kitu kimoja; wingi ni vitu vingi.', 'Angalia mwanzo wa nomino: ki- au vi-?') }),
  ...trio('vifungu.milki', C_UW2, UW2_MIL, { stem: 'Chagua neno linalofaa:', gapStem: 'Andika neno linalokosekana:', oc: ['a', 'b', 'b'], topic: 'za vitu vyetu', hints: H('Ni kimoja au ni vingi?', 'Neno la mwenyewe hufuata ngeli ya kitu.') }),

  ...trio('huyo', C_ONY3, closedPool(ONY3), { stem: 'Chagua neno linalofaa:', gapStem: 'Andika neno linalokosekana:', oc: ['a', 'b', 'b'], topic: 'za huyo na hao', hints: H('Ni mmoja au ni wengi?', 'Yuko karibu nami au karibu nawe?') }),

  ...one('usafiri.badili', C_UW4, UW4, { oc: 'c', tag: 'badili', rung: 2, hints: H('Badilisha nomino na neno linaloifuata.', 'Baadhi ya nomino hazibadiliki katika wingi.') }),
  ...one('usafiri.tambua', C_UW4, UW4_ID, { oc: 'a', tag: 'tambua', hints: H('Umoja ni kitu kimoja; wingi ni vitu vingi.', 'Ma- mwanzoni mara nyingi huonyesha wingi.') }),

  ...trio('ako', C_MIL, closedPool(MIL), { stem: 'Chagua neno linalofaa:', gapStem: 'Andika neno linalokosekana:', oc: ['a', 'b', 'b'], topic: 'za -ako na -enu', hints: H('Unaongea na mtu mmoja au na watu wengi?', 'Neno la mwenyewe hufuata ngeli ya kitu.') }),
  ...one('ako.sentensi', C_MIL, MIL_S, { stem: 'Chagua sentensi sahihi.', oc: 'b', tag: 'sentensi', hints: H('Nomino huja kwanza.', 'Neno la mwenyewe hufuata ngeli ya kitu.') }),

  ...trio('sifa', C_SIF, SIF, { stem: 'Chagua neno linalofaa:', gapStem: 'Andika neno linalokosekana:', oc: ['b', 'b', 'b'], topic: 'za sifa', hints: H('Nomino ni ya ngeli gani?', 'Mwanzo wa sifa hufuata mwanzo wa nomino.') }),
  ...one('sifa.jozi', C_SIF, SIF_JOZI, { oc: 'a', tag: 'jozi', hints: H('Soma sentensi nzima kwanza.', 'Fikiria ukubwa, urefu au ladha ya kitu.') }),
  ...one('sifa.sentensi', C_SIF, SIF_S, { stem: 'Chagua sentensi sahihi.', oc: 'a', tag: 'sentensi', hints: H('Nomino huja kwanza, kisha sifa.', 'Sifa hufuata ngeli ya nomino.') }),

  ...trio('kanusha', C_KAN, KAN, { stem: 'Chagua neno linalofaa:', gapStem: 'Andika neno linalokosekana:', oc: ['b', 'b', 'b'], topic: 'za ukanusho', hints: H('Ukanusho wa wewe huanza na hu-; wa nyinyi huanza na ham-.', 'Hakuna -na-, na mwisho ni -i.') }),
  ...one('kanusha.sentensi', C_KAN, KAN_S, { oc: 'a', tag: 'sentensi', rung: 2, hints: H('Ukanusho wa wewe huanza na hu-; wa nyinyi huanza na ham-.', 'Usiweke "si" mbele ya kitenzi.') }),

  ...trio('huu', C_ONY8, ONY8, { stem: 'Chagua neno linalofaa:', gapStem: 'Andika neno linalokosekana:', oc: ['a', 'a_2', 'a_2'], topic: 'za huu na hii', hints: H('Ni kimoja au ni vingi?', 'Kiko karibu au mbali?') }),

  ...trio('vielezi', C_VIE, VIE, { stem: 'Chagua neno linalofaa:', gapStem: 'Andika neno linalokosekana:', oc: ['a', 'b', 'b'], thinOk: true, topic: 'za vitendo', hints: H('Neno hili linaeleza jinsi kitendo kinavyofanyika.', 'Soma sentensi nzima: kitendo kilifanywaje?') }),
  ...one('vielezi.sentensi', C_VIE, VIE_S, { stem: 'Chagua sentensi sahihi.', oc: 'b', tag: 'sentensi', hints: H('Kitu kizuri: chakula kizuri. Kitendo kizuri: anapika vizuri.', 'Angalia kama neno linaeleza kitu au kitendo.') }),

  ...one('kinyume.neno', C_VIN, VIN, { oc: 'a', tag: 'neno', hints: H('Kinyume ni kitendo kinachopingana nacho.', 'Kukataa kitendo si kinyume chake.') }),
  ...trio('kinyume', C_VIN, VIN_GAP, { stem: 'Chagua neno linalofaa:', gapStem: 'Andika neno linalokosekana:', oc: ['b', 'b', 'b'], topic: 'za vinyume', hints: H('Tafuta kitendo kinachopingana na cha kwanza.', 'Usirudie kitendo kile kile.') }),
];
