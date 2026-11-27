// ============================================================================
// KISWAHILI GRADE 1, KUANDIKA (Themes 4 to 10): kuunganisha silabi, kikomo, imla, kuandika maneno, tahajia, and a short
// kifungu about a picture (told in words). DRAFT families, all off for children. Written offline by Claude (19 Nov 2026),
// no model call. For six-year-olds: a word to type is two or three syllables; a choice is a word or one short sentence.
// Sitting, holding the pencil and forming the letters (Themes 1 to 3) are the teacher's (see the non-question file).
// A native Kiswahili speaker must check every item: docs/qa/kiswahili-g1-review-2026-11-19.md.
// ============================================================================
import { H, kw, choose, gap, duo, one, order } from './kiswahili_g1_lib.js';

// ---------------------------------------------------------------- T4 kuunganisha silabi
const C_UNG = 'KUANDI.T4_HATI_NADHIFU.KUUNGANISHA_SILABI';
const UNG = [
  ['Unganisha silabi: ta + tu = ___', 'tatu', ['tuta', 'M1_UNG_ORDER_T4'], ['tt', 'M1_UNG_DROP_T4'], ['ta tu', 'M1_UNG_GAPS_T4'], 'Ta, kisha tu: tatu.'],
  ['Unganisha silabi: ka + ka = ___', 'kaka', ['kk', 'M1_UNG_DROP_T4'], ['k a k a', 'M1_UNG_GAPS_T4'], ['ka ka', 'M1_UNG_GAPS_T4'], 'Ka na ka: kaka.'],
  ['Unganisha silabi: ma + ma = ___', 'mama', ['mm', 'M1_UNG_DROP_T4'], ['m a m a', 'M1_UNG_GAPS_T4'], ['ma ma', 'M1_UNG_GAPS_T4'], 'Ma na ma: mama.'],
  ['Unganisha silabi: ba + ta = ___', 'bata', ['taba', 'M1_UNG_ORDER_T4'], ['bt', 'M1_UNG_DROP_T4'], ['ba ta', 'M1_UNG_GAPS_T4'], 'Ba, kisha ta: bata.'],
  ['Unganisha silabi: ki + ti = ___', 'kiti', ['tiki', 'M1_UNG_ORDER_T4'], ['kt', 'M1_UNG_DROP_T4'], ['ki ti', 'M1_UNG_GAPS_T4'], 'Ki, kisha ti: kiti.'],
  ['Unganisha silabi: ku + ku = ___', 'kuku', ['kk', 'M1_UNG_DROP_T4'], ['ku ku', 'M1_UNG_GAPS_T4'], ['k u k u', 'M1_UNG_GAPS_T4'], 'Ku na ku: kuku.'],
  ['Unganisha silabi: me + za = ___', 'meza', ['zame', 'M1_UNG_ORDER_T4'], ['mz', 'M1_UNG_DROP_T4'], ['me za', 'M1_UNG_GAPS_T4'], 'Me, kisha za: meza.'],
  ['Unganisha silabi: so + ma = ___', 'soma', ['maso', 'M1_UNG_ORDER_T4'], ['sm', 'M1_UNG_DROP_T4'], ['so ma', 'M1_UNG_GAPS_T4'], 'So, kisha ma: soma.'],
];
// The typed family asks the other half of the pool another way, so the tap and the typed questions never read alike.
const UNG_GAP = UNG.filter((_, i) => i % 2 === 1).map(([t, ...rest]) => [t.replace(/^Unganisha silabi: (\w+) \+ (\w+) = ___$/, 'Weka pamoja $1 na $2: ___'), ...rest]);
const UNG_W = [
  ['Neno "baba" liandikwe vipi?', 'baba, katika mstari mmoja', ['ba juu, ba chini', 'M1_UNG_LINES_T4'], ['b a b a', 'M1_UNG_GAPS_T4'], ['bb', 'M1_UNG_DROP_T4'], 'Silabi za neno moja hukaa pamoja kwenye mstari mmoja.'],
  ['Neno lipi limeandikwa vizuri: "dada"?', 'dada', ['d a d a', 'M1_UNG_GAPS_T4'], ['dd', 'M1_UNG_DROP_T4'], ['da da', 'M1_UNG_GAPS_T4'], 'Herufi za neno moja hukaa pamoja: dada.'],
  ['Silabi "pa" na "ka" zikiunganishwa kwa mpangilio huo zinafanya neno gani?', 'paka', ['kapa', 'M1_UNG_ORDER_T4'], ['pk', 'M1_UNG_DROP_T4'], ['pa ka', 'M1_UNG_GAPS_T4'], 'Pa, kisha ka: paka.'],
  ['Neno "nane" liandikwe vipi?', 'nane, katika mstari mmoja', ['na juu, ne chini', 'M1_UNG_LINES_T4'], ['n a n e', 'M1_UNG_GAPS_T4'], ['nn', 'M1_UNG_DROP_T4'], 'Silabi za neno moja hukaa pamoja kwenye mstari mmoja.'],
  ['Silabi "ji" na "ko" zikiunganishwa zinafanya neno gani?', 'jiko', ['koji', 'M1_UNG_ORDER_T4'], ['jk', 'M1_UNG_DROP_T4'], ['ji ko', 'M1_UNG_GAPS_T4'], 'Ji, kisha ko: jiko.'],
];

// ---------------------------------------------------------------- T5 kikomo
const C_KIK = 'KUANDI.T5_MATUMIZI_YA_KIKOMO.ALAMA';
const KIK = [
  ['Weka alama sahihi: "Mimi ni Amina"', 'Mimi ni Amina.', ['Mimi ni Amina', 'M1_ALA_NOSTOP_T5'], ['Mimi ni Amina?', 'M1_ALA_STOPQ_T5'], ['mimi ni Amina.', 'M1_ALA_CAP_T5'], 'Sentensi inayoeleza huishia kwa kikomo.'],
  ['Weka alama sahihi: "Juma anacheza mpira"', 'Juma anacheza mpira.', ['Juma anacheza mpira', 'M1_ALA_NOSTOP_T5'], ['Juma anacheza mpira?', 'M1_ALA_STOPQ_T5'], ['juma anacheza mpira.', 'M1_ALA_CAP_T5'], 'Sentensi hii inaeleza: kikomo mwishoni.'],
  ['Weka alama sahihi: "Unaenda wapi"', 'Unaenda wapi?', ['Unaenda wapi.', 'M1_ALA_STOPQ_T5'], ['Unaenda wapi', 'M1_ALA_NOSTOP_T5'], ['unaenda wapi?', 'M1_ALA_CAP_T5'], 'Hili ni swali: kiulizi mwishoni.'],
  ['Weka alama sahihi: "Mama anapika"', 'Mama anapika.', ['Mama anapika', 'M1_ALA_NOSTOP_T5'], ['Mama anapika?', 'M1_ALA_STOPQ_T5'], ['mama anapika.', 'M1_ALA_CAP_T5'], 'Sentensi hii inaeleza: kikomo mwishoni.'],
  ['Weka alama sahihi: "Baba analima shambani"', 'Baba analima shambani.', ['Baba analima shambani', 'M1_ALA_NOSTOP_T5'], ['Baba analima shambani?', 'M1_ALA_STOPQ_T5'], ['baba analima shambani.', 'M1_ALA_CAP_T5'], 'Sentensi hii inaeleza: kikomo mwishoni.'],
  ['Weka alama sahihi: "Unaitwa nani"', 'Unaitwa nani?', ['Unaitwa nani.', 'M1_ALA_STOPQ_T5'], ['Unaitwa nani', 'M1_ALA_NOSTOP_T5'], ['unaitwa nani?', 'M1_ALA_CAP_T5'], 'Hili ni swali: kiulizi mwishoni.'],
];
const KIK_USE = [
  ['Kikomo huwekwa wapi?', 'mwishoni mwa sentensi', ['mwishoni mwa kila mstari wa daftari', 'M1_ALA_LINE_T5'], ['mwanzoni mwa sentensi', 'M1_ALA_NOSTOP_T5'], ['katikati ya neno', 'M1_ALA_NOSTOP_T5'], 'Kikomo huwekwa sentensi inapoisha.'],
  ['Alama ipi ni kikomo?', '.', ['?', 'M1_ALA_STOPQ_T5'], [',', 'M1_ALA_NOSTOP_T5'], 'Kikomo ni nukta moja: .'],
  ['Baada ya kikomo, sentensi mpya huanza kwa herufi gani?', 'herufi kubwa', ['herufi ndogo', 'M1_ALA_CAP_T5'], ['kikomo kingine', 'M1_ALA_LINE_T5'], 'Baada ya kikomo, herufi kubwa.'],
  ['Sentensi "Mimi ni Amina" inahitaji alama gani mwishoni?', 'kikomo', ['kiulizi', 'M1_ALA_STOPQ_T5'], ['hakuna alama', 'M1_ALA_NOSTOP_T5'], 'Sentensi inayoeleza huishia kwa kikomo.'],
  ['Swali "Unaitwa nani" linahitaji alama gani mwishoni?', 'kiulizi', ['kikomo', 'M1_ALA_STOPQ_T5'], ['hakuna alama', 'M1_ALA_NOSTOP_T5'], 'Swali huishia kwa kiulizi.'],
];

// ---------------------------------------------------------------- T6 imla (mwili)
const C_IML = 'KUANDI.T6_TAHAJIA_IMLA.IMLA';
const IML = [
  ['Babu ana ___ ndefu kidevuni.', 'ndevu', ['devu', 'M1_TAH_NASAL_T6'], ['ndefu', 'M1_TAH_MT_T6'], ['ndevuu', 'M1_TAH_VOWEL_T6'], 'Ndevu huanza na sauti ya pua n, na ina v.'],
  ['Goti langu limetoa ___ kidogo.', 'damu', ['tamu', 'M1_TAH_MT_T6'], ['daamu', 'M1_TAH_VOWEL_T6'], ['dam', 'M1_TAH_VOWEL_T6'], 'Damu huanza na d: da-mu.'],
  ['Tafadhali ___ kitini.', 'kaa', ['ka', 'M1_TAH_VOWEL_T6'], ['gaa', 'M1_TAH_MT_T6'], ['kaaa', 'M1_TAH_VOWEL_T6'], 'Kaa ina irabu mbili: k-a-a.'],
  ['Mama ana ___ mmoja zizini.', 'ng\'ombe', ['ngombe', 'M1_TAH_NGAPOS_T6'], ['n\'gombe', 'M1_TAH_NGAPOS_T6'], ['gombe', 'M1_TAH_NASAL_T6'], 'Ng\'ombe huandikwa na kibainishi.'],
  ['Ninaandika kwa mkono wa ___.', 'kulia', ['kuria', 'M1_TAH_MT_T6'], ['kulya', 'M1_TAH_MT_T6'], ['kuliaa', 'M1_TAH_VOWEL_T6'], 'Kulia huandikwa kwa l: ku-li-a.'],
  ['Ninatembea kwa ___ yangu.', 'miguu', ['migu', 'M1_TAH_VOWEL_T6'], ['mikuu', 'M1_TAH_MT_T6'], ['iguu', 'M1_TAH_NASAL_T6'], 'Miguu ina irabu mbili mwishoni: mi-gu-u.'],
];
const IML_W = [
  ['Ni tahajia ipi sahihi ya maji mekundu ya mwilini?', 'damu', ['tamu', 'M1_TAH_MT_T6'], ['daamu', 'M1_TAH_VOWEL_T6'], ['dam', 'M1_TAH_VOWEL_T6'], 'Damu huanza na d.'],
  ['Ni tahajia ipi sahihi ya nywele za kidevuni?', 'ndevu', ['devu', 'M1_TAH_NASAL_T6'], ['ndefu', 'M1_TAH_MT_T6'], ['ndevuu', 'M1_TAH_VOWEL_T6'], 'Ndevu huanza na n.'],
  ['Ni tahajia ipi sahihi ya neno lenye maana ya "kuketi"?', 'kaa', ['ka', 'M1_TAH_VOWEL_T6'], ['gaa', 'M1_TAH_MT_T6'], ['kaaa', 'M1_TAH_VOWEL_T6'], 'Kaa ina irabu mbili.'],
  ['Ni tahajia ipi sahihi ya mnyama anayetupa maziwa?', 'ng\'ombe', ['ngombe', 'M1_TAH_NGAPOS_T6'], ['n\'gombe', 'M1_TAH_NGAPOS_T6'], ['gombe', 'M1_TAH_NASAL_T6'], 'Ng\'ombe ina kibainishi.'],
  ['Ni tahajia ipi sahihi ya sehemu ya mwili tunayotembelea?', 'mguu', ['mgu', 'M1_TAH_VOWEL_T6'], ['mkuu', 'M1_TAH_MT_T6'], ['guu', 'M1_TAH_NASAL_T6'], 'Mguu huanza na m na una irabu mbili mwishoni.'],
];

// ---------------------------------------------------------------- T7 kuandika maneno (usafi)
const C_MAN = 'KUANDI.T7_KUANDIKA_MANENO_IPAS.TAHAJIA';
const MAN = [
  ['Baada ya kuoga, ninajipangusa kwa ___.', 'taulo', ['tauro', 'M1_TAH_MT_T7'], ['tawulo', 'M1_TAH_MT_T7'], ['tau lo', 'M1_TAH_JOIN_T7'], 'Taulo huandikwa kwa l: ta-u-lo.'],
  ['Tunachota maji kwa ___.', 'ndoo', ['doo', 'M1_TAH_NASAL_T7'], ['ndo', 'M1_TAH_VOWEL_T7'], ['ntoo', 'M1_TAH_MT_T7'], 'Ndoo huanza na n na ina irabu mbili.'],
  ['Tunanawa mikono baada ya kutoka ___.', 'chooni', ['choni', 'M1_TAH_VOWEL_T7'], ['jooni', 'M1_TAH_MT_T7'], ['cho oni', 'M1_TAH_JOIN_T7'], 'Choo - chooni: irabu mbili.'],
  ['Ninaosha mikono kwa maji na ___.', 'sabuni', ['sapuni', 'M1_TAH_MT_T7'], ['sabun', 'M1_TAH_VOWEL_T7'], ['sa buni', 'M1_TAH_JOIN_T7'], 'Sabuni huandikwa kwa b: sa-bu-ni.'],
  ['Ninasugua ___ yangu kwa mswaki.', 'meno', ['mino', 'M1_TAH_MT_T7'], ['meeno', 'M1_TAH_VOWEL_T7'], ['me no', 'M1_TAH_JOIN_T7'], 'Meno ni neno moja: me-no.'],
  ['Ninachana ___ zangu.', 'nywele', ['nywere', 'M1_TAH_MT_T7'], ['nyele', 'M1_TAH_VOWEL_T7'], ['ywele', 'M1_TAH_NASAL_T7'], 'Nywele huanza na ny na ina l.'],
];
const MAN_W = [
  ['Ni tahajia ipi sahihi ya kitambaa cha kujipangusa baada ya kuoga?', 'taulo', ['tauro', 'M1_TAH_MT_T7'], ['tawulo', 'M1_TAH_MT_T7'], ['tau lo', 'M1_TAH_JOIN_T7'], 'Taulo huandikwa kwa l.'],
  ['Ni tahajia ipi sahihi ya chombo cha kuchotea maji?', 'ndoo', ['doo', 'M1_TAH_NASAL_T7'], ['ndo', 'M1_TAH_VOWEL_T7'], ['ntoo', 'M1_TAH_MT_T7'], 'Ndoo huanza na n.'],
  ['Ni tahajia ipi sahihi ya chumba cha kujisaidia?', 'choo', ['cho', 'M1_TAH_VOWEL_T7'], ['joo', 'M1_TAH_MT_T7'], ['chooo', 'M1_TAH_VOWEL_T7'], 'Choo kina irabu mbili.'],
  ['Ni tahajia ipi sahihi ya kitu cha kuoshea mikono?', 'sabuni', ['sapuni', 'M1_TAH_MT_T7'], ['sabun', 'M1_TAH_VOWEL_T7'], ['sa buni', 'M1_TAH_JOIN_T7'], 'Sabuni huandikwa kwa b.'],
  ['Ni sentensi ipi imeandikwa sahihi?', 'Ninanawa mikono kwa sababu ni michafu.', ['Ninanawa mikono kwasababu ni michafu.', 'M1_TAH_JOIN_T7'], ['Nina nawa mikono kwa sababu ni michafu.', 'M1_TAH_JOIN_T7'], ['Ninanawa mikono kwa sababu ni mitchafu.', 'M1_TAH_MT_T7'], '"Kwa sababu" ni maneno mawili, "ninanawa" ni neno moja.'],
];

// ---------------------------------------------------------------- T8 tahajia (chakula)
const C_TAH = 'KUANDI.T8_TAHAJIA.TAHAJIA';
const TAH = [
  ['Mama amenunua ___ dukani.', 'mchele', ['mchere', 'M1_TAH_MT_T8'], ['mcele', 'M1_TAH_MT_T8'], ['mchelee', 'M1_TAH_VOWEL_T8'], 'Mchele huandikwa kwa ch na l: mche-le.'],
  ['Tumbili anapenda ___.', 'ndizi', ['dizi', 'M1_TAH_NASAL_T8'], ['ndisi', 'M1_TAH_MT_T8'], ['ndizii', 'M1_TAH_VOWEL_T8'], 'Ndizi huanza na sauti ya pua n.'],
  ['Bibi anapika kwa ___ jikoni.', 'mkaa', ['mka', 'M1_TAH_VOWEL_T8'], ['mkaaa', 'M1_TAH_VOWEL_T8'], ['mgaa', 'M1_TAH_MT_T8'], 'Mkaa una irabu mbili mwishoni.'],
  ['Tunakunywa ___ ya ng\'ombe.', 'maziwa', ['masiwa', 'M1_TAH_MT_T8'], ['maziwaa', 'M1_TAH_VOWEL_T8'], ['ma ziwa', 'M1_TAH_JOIN_T8'], 'Maziwa ni neno moja lenye z.'],
  ['Mama anapika ___ kwa unga.', 'ugali', ['ugari', 'M1_TAH_MT_T8'], ['ugal', 'M1_TAH_VOWEL_T8'], ['u gali', 'M1_TAH_JOIN_T8'], 'Ugali huandikwa kwa l: u-ga-li.'],
];
const TAH_S = [
  ['', 'Mama amenunua mchele.', ['Mama amenunua mchere.', 'M1_TAH_MT_T8'], ['Mama amenunua mcele.', 'M1_TAH_MT_T8'], 'Mchele huandikwa kwa l.'],
  ['', 'Ninapenda ndizi.', ['Ninapenda dizi.', 'M1_TAH_NASAL_T8'], ['Ninapenda ndisi.', 'M1_TAH_MT_T8'], 'Ndizi huanza na n.'],
  ['', 'Tunapika kwa mkaa.', ['Tunapika kwa mka.', 'M1_TAH_VOWEL_T8'], ['Tunapika kwa mkaaa.', 'M1_TAH_VOWEL_T8'], 'Mkaa una irabu mbili.'],
  ['', 'Ng\'ombe anakula nyasi.', ['Ngombe anakula nyasi.', 'M1_TAH_NGAPOS_T8'], ['N\'gombe anakula nyasi.', 'M1_TAH_NGAPOS_T8'], 'Ng\'ombe ina kibainishi.'],
  ['', 'Tulikula kwa sababu tulikuwa na njaa.', ['Tulikula kwasababu tulikuwa na njaa.', 'M1_TAH_JOIN_T8'], ['Tuli kula kwa sababu tulikuwa na njaa.', 'M1_TAH_JOIN_T8'], '"Kwa sababu" ni maneno mawili.'],
  ['', 'Bibi amenunua maziwa.', ['Bibi amenunua masiwa.', 'M1_TAH_MT_T8'], ['Bibi amenunua maziwaa.', 'M1_TAH_VOWEL_T8'], 'Maziwa huandikwa kwa z.'],
];

// ---------------------------------------------------------------- T9 kifungu kuhusu picha (jikoni)
const C_KF9 = 'KUANDI.T9_KIFUNGU_KUTOKANA_NA_.KIFUNGU';
const KF9 = [
  ['Picha inaonyesha mama akipika jikoni. Ni kipi ni kifungu kuhusu picha hiyo?', 'Mama anapika ugali jikoni.', ['Mama. Jiko. Sufuria. Ugali. Moto.', 'M1_INS_NAME_T9'], ['mama jiko sufuria ugali moto maji', 'M1_INS_NAME_T9'], ['Jiko. Mama. Moto. Kikombe. Sahani.', 'M1_INS_NAME_T9'], 'Kifungu kina sentensi inayoeleza kinachotokea.'],
  ['Kichwa kipi kinafaa kifungu kuhusu jikoni?', 'Jikoni Kwetu', ['Insha', 'M1_INS_TITLE_T9'], ['Michezo Shuleni', 'M1_INS_TITLE_T9'], ['Kifungu', 'M1_INS_TITLE_T9'], 'Kichwa kinasema kifungu kinahusu nini.'],
  ['Ni kipi kimeandikwa vizuri?', 'Mama alipika ugali. Kisha tulikula pamoja.', ['Mama alipika ugali na halafu na halafu tukala pamoja.', 'M1_INS_HALAFU_T9'], ['Mama alipika ugali na halafu tukala na halafu tukalala.', 'M1_INS_HALAFU_T9'], 'Sentensi fupi zenye kikomo, na "kisha", zinasomeka vizuri.'],
  ['Ni kipi kimeandikwa sahihi?', 'Mama alipika ugali. Dada aliosha vyombo.', ['Mama alipika ugali. Dada anaosha vyombo.', 'M1_INS_TENSE_T9'], ['Mama anapika ugali. Dada aliosha vyombo.', 'M1_INS_TENSE_T9'], ['Mama alipika ugali. Dada ataosha vyombo.', 'M1_INS_TENSE_T9'], 'Tumia wakati mmoja: alipika, aliosha.'],
  ['Sahihisha: "Mama anapika rice."', 'Mama anapika wali.', ['Mama anapika rice.', 'M1_INS_MIX_T9'], ['Mummy anapika wali.', 'M1_INS_MIX_T9'], ['Mama anacook wali.', 'M1_INS_MIX_T9'], 'Kwa Kiswahili: Mama anapika wali.'],
  ['Picha inaonyesha dada akiosha vyombo. Ni sentensi ipi inaieleza?', 'Dada anaosha vyombo.', ['Dada. Vyombo. Maji.', 'M1_INS_NAME_T9'], ['dada vyombo maji sabuni', 'M1_INS_NAME_T9'], ['Vyombo. Sabuni. Dada.', 'M1_INS_NAME_T9'], 'Sentensi inaeleza kinachotokea: dada anaosha vyombo.'],
];
const KF9_ORD = [
  ['Mama aliwasha moto.', 'Aliweka sufuria jikoni.', 'Alipika ugali.', 'Kisha tukala pamoja.'],
  ['Dada alichota maji.', 'Aliweka sabuni kwenye maji.', 'Aliosha vyombo.', 'Kisha akavipanga.'],
  ['Baba alinunua sukumawiki.', 'Mama aliikata.', 'Aliipika na nyanya.', 'Tulikula na ugali.'],
  ['Niliamka asubuhi.', 'Nilinawa uso.', 'Nilikunywa chai.', 'Kisha nikaenda shuleni.'],
];

// ---------------------------------------------------------------- T10 kifungu kuhusu picha (michezo)
const C_KF10 = 'KUANDI.T10_KIFUNGU_KUTOKANA_NA_.KIFUNGU';
const KF10 = [
  ['Picha inaonyesha watoto wakicheza mpira. Ni kipi ni kifungu kuhusu picha hiyo?', 'Watoto wanacheza mpira uwanjani.', ['Watoto. Mpira. Uwanja. Jua. Miti.', 'M1_INS_NAME_T10'], ['watoto mpira uwanja jua miti nyasi', 'M1_INS_NAME_T10'], ['Mpira. Watoto. Uwanja. Ndege. Jua.', 'M1_INS_NAME_T10'], 'Kifungu kina sentensi inayoeleza kinachotokea.'],
  ['Kichwa kipi kinafaa kifungu kuhusu michezo?', 'Michezo Shuleni', ['Insha', 'M1_INS_TITLE_T10'], ['Jikoni Kwetu', 'M1_INS_TITLE_T10'], ['Kifungu', 'M1_INS_TITLE_T10'], 'Kichwa kinasema kifungu kinahusu nini.'],
  ['Ni kipi kimeandikwa vizuri?', 'Tulicheza mpira. Kisha tulikunywa maji.', ['Tulicheza mpira na halafu na halafu tukanywa maji.', 'M1_INS_HALAFU_T10'], ['Tulicheza na halafu tukakimbia na halafu tukanywa maji.', 'M1_INS_HALAFU_T10'], 'Sentensi fupi zenye kikomo, na "kisha", zinasomeka vizuri.'],
  ['Ni kipi kimeandikwa sahihi?', 'Jana tulicheza mpira. Juma alifunga bao.', ['Jana tulicheza mpira. Juma anafunga bao.', 'M1_INS_TENSE_T10'], ['Jana tunacheza mpira. Juma alifunga bao.', 'M1_INS_TENSE_T10'], ['Jana tulicheza mpira. Juma atafunga bao.', 'M1_INS_TENSE_T10'], 'Jana ni wakati uliopita: tulicheza, alifunga.'],
  ['Sahihisha: "Tulicheza football."', 'Tulicheza mpira wa miguu.', ['Tulicheza football.', 'M1_INS_MIX_T10'], ['Tulicheza futboli.', 'M1_INS_MIX_T10'], ['Tuliplay mpira wa miguu.', 'M1_INS_MIX_T10'], 'Kwa Kiswahili: mpira wa miguu.'],
  ['Picha inaonyesha msichana akiruka kamba. Ni sentensi ipi inaieleza?', 'Msichana anaruka kamba.', ['Msichana. Kamba. Uwanja.', 'M1_INS_NAME_T10'], ['msichana kamba uwanja jua', 'M1_INS_NAME_T10'], ['Kamba. Msichana. Miti.', 'M1_INS_NAME_T10'], 'Sentensi inaeleza kinachotokea: msichana anaruka kamba.'],
];
const KF10_ORD = [
  ['Tulifika uwanjani.', 'Mwalimu alitupa mpira.', 'Tulicheza kwa furaha.', 'Kisha tulirudi darasani.'],
  ['Amina alichukua kamba.', 'Aliishika kwa mikono miwili.', 'Aliruka mara kumi.', 'Kisha akapumzika.'],
  ['Kengele ililia.', 'Tulitoka darasani.', 'Tulikimbia uwanjani.', 'Tulicheza hadi kengele ikalia tena.'],
  ['Juma alipiga mpira.', 'Mpira ulienda mbali.', 'Kipa aliruka.', 'Mpira uliingia golini.'],
];
const ORDER_WHY = 'Matukio ya kifungu hufuatana kwa mpangilio: la kwanza, kisha linalofuata.';
const ORDER_HINTS = H('Tafuta sentensi ya kwanza: inasema kilichotokea kwanza.', 'Neno "kisha" huja baadaye.');

export const FAMILIES = [
  kw({ id: 'silabi.choose', cs: C_UNG, oc: 'a', kind: 'choose', form: 'direct', rung: 1, gen: choose(UNG.filter((_, i) => i % 2 === 0), { stem: 'Chagua neno sahihi:', hints: H('Tamka silabi ya kwanza, kisha ya pili.', 'Herufi za neno moja hukaa pamoja.') }) }),
  kw({ id: 'silabi.gap', cs: C_UNG, oc: 'b', kind: 'type', form: 'direct', rung: 2, gen: gap(UNG_GAP, { closed: true, stem: 'Andika neno moja:', hints: H('Tamka silabi ya kwanza, kisha ya pili.', 'Andika herufi zote pamoja, bila nafasi.') }) }),
  ...one('silabi.mstari', C_UNG, UNG_W, { oc: 'b', tag: 'mstari', hints: H('Silabi za neno moja hukaa pamoja.', 'Neno moja huandikwa kwenye mstari mmoja.') }),

  ...duo('kikomo', C_KIK, KIK, { oc: ['c', 'a'], topic: 'zenye alama', hints: H('Je, sentensi inaeleza jambo au inauliza?', 'Sentensi huanza kwa herufi kubwa.') }),
  ...one('kikomo.matumizi', C_KIK, KIK_USE, { oc: 'a', tag: 'matumizi', hints: H('Kikomo huwekwa sentensi inapoisha.', 'Swali huishia kwa kiulizi.') }),

  ...one('imla.tahajia', C_IML, IML_W, { oc: 'a', tag: 'tahajia', hints: H('Tamka neno polepole, silabi moja moja.', 'Sikiliza sauti ya pua mwanzoni, na irabu mbili.') }),
  kw({ id: 'imla.gap', cs: C_IML, oc: 'b', kind: 'type', form: 'direct', rung: 2, gen: gap(IML, { letters: true, stem: 'Andika neno linalokosekana kwa tahajia sahihi:', hints: H('Tamka neno polepole, silabi moja moja.', 'Sikiliza sauti ya pua mwanzoni, na irabu mbili.') }) }),

  ...one('maneno.tahajia', C_MAN, MAN_W, { oc: 'a', tag: 'tahajia', hints: H('Tamka neno polepole, silabi moja moja.', 'Angalia r na l, sauti ya pua, na irabu mbili.') }),
  kw({ id: 'maneno.gap', cs: C_MAN, oc: 'b', kind: 'type', form: 'direct', rung: 2, gen: gap(MAN, { letters: true, stem: 'Andika neno linalokosekana kwa tahajia sahihi:', hints: H('Tamka neno polepole, silabi moja moja.', 'Angalia r na l, sauti ya pua, na irabu mbili.') }) }),

  ...one('tahajia.sentensi', C_TAH, TAH_S, { stem: 'Chagua sentensi sahihi.', oc: 'a', tag: 'sentensi', hints: H('Soma kila neno polepole.', 'Angalia r na l, sauti ya pua, na irabu mbili.') }),
  kw({ id: 'tahajia.gap', cs: C_TAH, oc: 'b', kind: 'type', form: 'direct', rung: 2, gen: gap(TAH, { letters: true, stem: 'Andika neno linalokosekana kwa tahajia sahihi:', hints: H('Tamka neno polepole kwa Kiswahili sanifu.', 'Angalia r na l, sauti ya pua, na irabu mbili.') }) }),

  ...one('jikoni.mambo', C_KF9, KF9, { oc: 'a', tag: 'mambo', hints: H('Kifungu kina sentensi zinazoeleza kinachotokea.', 'Tumia wakati mmoja na maneno ya Kiswahili tu.') }),
  kw({ id: 'jikoni.panga', cs: C_KF9, oc: 'a', kind: 'order', form: 'steps', rung: 2, gen: order(KF9_ORD, { code: 'M1_INS_HALAFU_T9', why: ORDER_WHY, hints: ORDER_HINTS }) }),

  ...one('michezo.mambo', C_KF10, KF10, { oc: 'a', tag: 'mambo', hints: H('Kifungu kina sentensi zinazoeleza kinachotokea.', 'Tumia wakati mmoja na maneno ya Kiswahili tu.') }),
  kw({ id: 'michezo.panga', cs: C_KF10, oc: 'a', kind: 'order', form: 'steps', rung: 2, gen: order(KF10_ORD, { code: 'M1_INS_HALAFU_T10', why: ORDER_WHY, hints: ORDER_HINTS }) }),
];
