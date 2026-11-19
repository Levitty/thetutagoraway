// ============================================================================
// KISWAHILI GRADE 3, KUANDIKA (Themes 4 to 10): pambizo na aya, alama ya kiulizi, imla, tahajia, and what a short story
// (kisa, insha ya masimulizi) and a short description (insha ya maelezo) need. DRAFT families, all off for children.
// Written offline by Claude (19 Nov 2026), no model call. A question can test what the child knows about writing; the writing
// itself (handwriting, the 60-word and 90-word pieces) is the teacher's, with the KICD rubric (see the non-question file).
// A native Kiswahili speaker must check every item: docs/qa/kiswahili-g3-review-2026-11-19.md.
// ============================================================================
import { H, kw, trio, duo, one, order } from './kiswahili_g3_lib.js';

// ---------------------------------------------------------------- T4 pambizo na aya
const C_PAM = 'KUANDI.T4_NAFASI_YA_PAMBIZO_KA.PAMBIZO_AYA';
const PAM = [
  ['Pambizo ni nini?', 'nafasi iliyoachwa ukingoni mwa ukurasa', ['sehemu ya kwanza ya kuandikia kila mstari', 'M3_NAF_MARGIN_T4'], ['mstari wa juu kabisa wa kila ukurasa', 'M3_NAF_MARGIN_T4'], ['nafasi kati ya neno moja na jingine', 'M3_NAF_MARGIN_T4'], 'Pambizo ni nafasi iliyoachwa ukingoni mwa ukurasa bila maandishi.'],
  ['Unaanza aya mpya lini?', 'ninapoanza wazo jipya', ['sianzi; ninaandika kila kitu pamoja', 'M3_NAF_NOAYA_T4'], ['kila ninapoandika sentensi mpya', 'M3_NAF_EVERYLINE_T4'], ['ninapofika katikati ya ukurasa', 'M3_NAF_NOAYA_T4'], 'Wazo jipya, aya mpya.'],
  ['Sentensi tatu zinahusu wazo moja. Utaziandika vipi?', 'katika aya moja', ['kila moja katika mstari wake mpya', 'M3_NAF_EVERYLINE_T4'], ['kila moja katika ukurasa wake', 'M3_NAF_EVERYLINE_T4'], ['ndani ya pambizo', 'M3_NAF_MARGIN_T4'], 'Sentensi za wazo moja hukaa pamoja katika aya moja.'],
  ['Neno "mkulima" halitoshi mwishoni mwa mstari. Ni mgawanyo upi sahihi?', 'mku-lima', ['mkul-ima', 'M3_NAF_SPLIT_T4'], ['mk-ulima', 'M3_NAF_SPLIT_T4'], ['mkulim-a', 'M3_NAF_SPLIT_T4'], 'Silabi ni m-ku-li-ma. Tunagawa kati ya silabi: mku-lima.'],
  ['Neno "kalamu" halitoshi mwishoni mwa mstari. Ni mgawanyo upi sahihi?', 'ka-lamu', ['kal-amu', 'M3_NAF_SPLIT_T4'], ['k-alamu', 'M3_NAF_SPLIT_T4'], ['kalam-u', 'M3_NAF_SPLIT_T4'], 'Silabi ni ka-la-mu. Tunagawa kati ya silabi: ka-lamu.'],
  ['Wazo jipya likianza katika kifungu, unafanya nini?', 'ninaanza aya mpya', ['ninaendelea katika aya ileile', 'M3_NAF_NOAYA_T4'], ['ninaandika ndani ya pambizo', 'M3_NAF_MARGIN_T4'], ['ninaanza kila sentensi mstari mpya', 'M3_NAF_EVERYLINE_T4'], 'Wazo jipya huanza aya mpya.'],
];
const PAM_S = [
  ['', 'Ninaacha pambizo upande wa kushoto wa ukurasa.', ['Ninaandika kuanzia ukingoni kabisa mwa ukurasa.', 'M3_NAF_MARGIN_T4'], ['Ninaandika ndani ya pambizo ili nipate nafasi.', 'M3_NAF_MARGIN_T4'], 'Pambizo huachwa bila maandishi.'],
  ['', 'Ninaanza aya mpya ninapoanza wazo jipya.', ['Ninaandika insha nzima katika aya moja ndefu.', 'M3_NAF_NOAYA_T4'], ['Ninaanza aya mpya kila baada ya sentensi moja.', 'M3_NAF_EVERYLINE_T4'], 'Wazo jipya, aya mpya.'],
  ['', 'Sentensi za wazo moja hukaa pamoja katika aya moja.', ['Kila sentensi huanza katika mstari wake mpya.', 'M3_NAF_EVERYLINE_T4'], ['Mawazo yote huandikwa pamoja bila aya.', 'M3_NAF_NOAYA_T4'], 'Aya moja hubeba wazo moja.'],
  ['', 'Ninagawa neno refu kati ya silabi: mku-lima.', ['Ninagawa neno refu popote pale: mkul-ima.', 'M3_NAF_SPLIT_T4'], ['Ninagawa neno refu katikati ya silabi: mk-ulima.', 'M3_NAF_SPLIT_T4'], 'Neno hugawanywa kati ya silabi.'],
  ['', 'Kila aya mpya huanza katika mstari mpya.', ['Aya mpya huanza katikati ya mstari uleule.', 'M3_NAF_NOAYA_T4'], ['Aya mpya huanza ndani ya pambizo.', 'M3_NAF_MARGIN_T4'], 'Aya mpya huanza mstari mpya, nje ya pambizo.'],
];

// ---------------------------------------------------------------- T5 alama ya kiulizi
const C_ALA = 'KUANDI.T5_MATUMIZI_YA_KIULIZI.ALAMA';
const ALA = [
  ['Weka alama sahihi: "Unaenda wapi"', 'Unaenda wapi?', ['Unaenda wapi.', 'M3_ALA_STOPQ_T5'], ['Unaenda wapi???', 'M3_ALA_MANY_T5'], ['unaenda wapi?', 'M3_ALA_CAP_T5'], 'Hili ni swali, kwa hiyo linaishia kwa kiulizi kimoja (?).'],
  ['Weka alama sahihi: "Mimi ninaenda sokoni"', 'Mimi ninaenda sokoni.', ['Mimi ninaenda sokoni?', 'M3_ALA_QST_T5'], ['Mimi ninaenda sokoni??', 'M3_ALA_MANY_T5'], ['mimi ninaenda sokoni.', 'M3_ALA_CAP_T5'], 'Hii inaeleza jambo, si swali: inaishia kwa kikomo.'],
  ['Weka alama sahihi: "Mama aliniuliza ninaenda wapi"', 'Mama aliniuliza ninaenda wapi.', ['Mama aliniuliza ninaenda wapi?', 'M3_ALA_REPORTED_T5'], ['Mama aliniuliza ninaenda wapi???', 'M3_ALA_MANY_T5'], ['mama aliniuliza ninaenda wapi.', 'M3_ALA_CAP_T5'], 'Sentensi hii inaeleza kwamba swali liliulizwa, kwa hiyo inaishia kwa kikomo.'],
  ['Weka alama sahihi: "Jina lako ni nani"', 'Jina lako ni nani?', ['Jina lako ni nani.', 'M3_ALA_STOPQ_T5'], ['Jina lako ni nani??', 'M3_ALA_MANY_T5'], ['jina lako ni nani?', 'M3_ALA_CAP_T5'], 'Hili ni swali: kiulizi kimoja mwishoni.'],
  ['Weka alama sahihi: "Je, umekula chakula"', 'Je, umekula chakula?', ['Je, umekula chakula.', 'M3_ALA_STOPQ_T5'], ['Je, umekula chakula???', 'M3_ALA_MANY_T5'], ['je, umekula chakula?', 'M3_ALA_CAP_T5'], 'Sentensi inayoanza na "Je" ni swali: kiulizi mwishoni.'],
  ['Weka alama sahihi: "Tunavuka barabara kwenye kivuko"', 'Tunavuka barabara kwenye kivuko.', ['Tunavuka barabara kwenye kivuko?', 'M3_ALA_QST_T5'], ['Tunavuka barabara kwenye kivuko??', 'M3_ALA_MANY_T5'], ['tunavuka barabara kwenye kivuko.', 'M3_ALA_CAP_T5'], 'Hii inaeleza jambo: kikomo mwishoni.'],
  ['Weka alama sahihi: "Kitabu changu kiko wapi"', 'Kitabu changu kiko wapi?', ['Kitabu changu kiko wapi.', 'M3_ALA_STOPQ_T5'], ['Kitabu changu kiko wapi???', 'M3_ALA_MANY_T5'], ['kitabu changu kiko wapi?', 'M3_ALA_CAP_T5'], 'Hili ni swali: kiulizi kimoja mwishoni.'],
];
const ALA_USE = [
  ['Alama ya kiulizi (?) huwekwa wapi?', 'mwishoni mwa swali', ['mwishoni mwa kila sentensi', 'M3_ALA_QST_T5'], ['mwanzoni mwa swali', 'M3_ALA_STOPQ_T5'], ['katikati ya kila neno', 'M3_ALA_MANY_T5'], 'Kiulizi huwekwa mwishoni mwa swali.'],
  ['Ni sentensi ipi ni swali?', 'Unaishi wapi?', ['Ninaishi Kisumu.', 'M3_ALA_QST_T5'], ['Mama aliniuliza ninaishi wapi.', 'M3_ALA_REPORTED_T5'], ['Ninaishi karibu na shule.', 'M3_ALA_QST_T5'], 'Swali linauliza jambo moja kwa moja, na huishia kwa kiulizi.'],
  ['Ni sentensi ipi inahitaji kiulizi mwishoni?', 'Utakuja lini', ['Nitakuja kesho', 'M3_ALA_QST_T5'], ['Baba aliuliza nitakuja lini', 'M3_ALA_REPORTED_T5'], ['Ninapenda kusoma', 'M3_ALA_QST_T5'], '"Utakuja lini" ni swali, kwa hiyo linahitaji kiulizi.'],
  ['Swali moja linahitaji viulizi vingapi mwishoni?', 'kimoja', ['vitatu', 'M3_ALA_MANY_T5'], ['viwili', 'M3_ALA_MANY_T5'], ['hakuna', 'M3_ALA_STOPQ_T5'], 'Swali moja, kiulizi kimoja.'],
  ['Baada ya kiulizi, sentensi inayofuata huanza kwa herufi gani?', 'herufi kubwa', ['herufi ndogo', 'M3_ALA_CAP_T5'], ['alama ya kiulizi', 'M3_ALA_MANY_T5'], ['nambari', 'M3_ALA_CAP_T5'], 'Baada ya kiulizi au kikomo, sentensi mpya huanza kwa herufi kubwa.'],
];

// ---------------------------------------------------------------- T6 imla
const C_IML = 'KUANDI.T6_IMLA.IMLA';
const IML = [
  ['Mama anachota maji kwa ___.', 'ndoo', ['doo', 'M3_TAH_NASAL_T6'], ['ndo', 'M3_TAH_VOWEL_T6'], ['ntoo', 'M3_TAH_MT_T6'], 'Ndoo ina sauti ya pua n mwanzoni na irabu mbili: ndoo.'],
  ['Tunaingia darasani ___ mbili asubuhi.', 'saa', ['sa', 'M3_TAH_VOWEL_T6'], ['saaa', 'M3_TAH_VOWEL_T6'], ['tsaa', 'M3_TAH_MT_T6'], 'Saa ina irabu mbili zinazofuatana: s-a-a.'],
  ['Babu ana ___ watatu shambani.', 'ng\'ombe', ['ngombe', 'M3_TAH_NGAPOS_T6'], ['n\'gombe', 'M3_TAH_NGAPOS_T6'], ['gombe', 'M3_TAH_NASAL_T6'], 'Ng\'ombe huandikwa na kibainishi baada ya ng: ng\'ombe.'],
  ['Darasa letu lina wanafunzi ___.', 'thelathini', ['selasini', 'M3_TAH_MT_T6'], ['thelasini', 'M3_TAH_MT_T6'], ['telatini', 'M3_TAH_MT_T6'], 'Thelathini huandikwa kwa th mara mbili: the-la-thi-ni.'],
  ['Tulicheza ___ wakati wa sherehe.', 'ngoma', ['ng\'oma', 'M3_TAH_NGAPOS_T6'], ['goma', 'M3_TAH_NASAL_T6'], ['ngooma', 'M3_TAH_VOWEL_T6'], 'Ngoma haina kibainishi: ngoma.'],
  ['Juma ni ___ wa darasa la tatu.', 'mwanafunzi', ['mwana funzi', 'M3_TAH_JOIN_T6'], ['mwanafuzi', 'M3_TAH_NASAL_T6'], ['mwanafunz', 'M3_TAH_VOWEL_T6'], 'Mwanafunzi ni neno moja lenye nz: mwanafunzi.'],
  ['Babu anachunga ___ wawili.', 'mbuzi', ['buzi', 'M3_TAH_NASAL_T6'], ['mbuuzi', 'M3_TAH_VOWEL_T6'], ['mpuzi', 'M3_TAH_MT_T6'], 'Mbuzi huanza na sauti ya pua m: mbuzi.'],
];
const TAH6 = [
  ['Ni tahajia ipi sahihi ya namba 30?', 'thelathini', ['selasini', 'M3_TAH_MT_T6'], ['thelasini', 'M3_TAH_MT_T6'], ['telatini', 'M3_TAH_MT_T6'], 'Tunaandika thelathini kwa th, kama tunavyotamka kwa Kiswahili sanifu.'],
  ['Ni tahajia ipi sahihi ya kifaa cha kuonyesha wakati?', 'saa', ['sa', 'M3_TAH_VOWEL_T6'], ['saaa', 'M3_TAH_VOWEL_T6'], ['tsaa', 'M3_TAH_MT_T6'], 'Saa ina irabu mbili: saa.'],
  ['Ni tahajia ipi sahihi ya mnyama anayetupa maziwa?', 'ng\'ombe', ['ngombe', 'M3_TAH_NGAPOS_T6'], ['n\'gombe', 'M3_TAH_NGAPOS_T6'], ['gombe', 'M3_TAH_NASAL_T6'], 'Ng\'ombe ina kibainishi: ng\'.'],
  ['Ni tahajia ipi sahihi ya chombo cha muziki kinachopigwa kwa mikono?', 'ngoma', ['ng\'oma', 'M3_TAH_NGAPOS_T6'], ['goma', 'M3_TAH_NASAL_T6'], ['ngooma', 'M3_TAH_VOWEL_T6'], 'Ngoma haina kibainishi.'],
  ['Ni sentensi ipi imeandikwa sahihi?', 'Nilichelewa kwa sababu ya mvua.', ['Nilichelewa kwasababu ya mvua.', 'M3_TAH_JOIN_T6'], ['Nili chelewa kwa sababu ya mvua.', 'M3_TAH_JOIN_T6'], ['Nilichelewa kwa sababuya mvua.', 'M3_TAH_JOIN_T6'], '"Kwa sababu" ni maneno mawili, na "nilichelewa" ni neno moja.'],
  ['Ni tahajia ipi sahihi ya mtoto anayesoma shuleni?', 'mwanafunzi', ['mwana funzi', 'M3_TAH_JOIN_T6'], ['mwanafuzi', 'M3_TAH_NASAL_T6'], ['mwanafunz', 'M3_TAH_VOWEL_T6'], 'Mwanafunzi ni neno moja.'],
];

// ---------------------------------------------------------------- T8 tahajia katika insha
const C_TAH = 'KUANDI.T8_TAHAJIA.TAHAJIA';
const TAH8 = [
  ['Ndege huruka kwa ___ zake.', 'mbawa', ['bawa', 'M3_TAH_NASAL_T8'], ['mbaawa', 'M3_TAH_VOWEL_T8'], ['mpawa', 'M3_TAH_MT_T8'], 'Mbawa huanza na sauti ya pua m: mbawa.'],
  ['Mvua ikinyesha, maji hutiririka juu ya ___ la nyumba.', 'paa', ['pa', 'M3_TAH_VOWEL_T8'], ['paaa', 'M3_TAH_VOWEL_T8'], ['baa', 'M3_TAH_MT_T8'], 'Paa lina irabu mbili zinazofuatana: paa.'],
  ['Nguo yangu ina ___ nyeupe.', 'rangi', ['langi', 'M3_TAH_MT_T8'], ['ragi', 'M3_TAH_NASAL_T8'], ['rangii', 'M3_TAH_VOWEL_T8'], 'Rangi huandikwa kwa r: rangi.'],
  ['Tulikunywa maziwa ya ___ wa babu.', 'ng\'ombe', ['ngombe', 'M3_TAH_NGAPOS_T8'], ['n\'gombe', 'M3_TAH_NGAPOS_T8'], ['gombe', 'M3_TAH_NASAL_T8'], 'Ng\'ombe huandikwa na kibainishi: ng\'ombe.'],
  ['Mama alipika ___ na maharagwe.', 'wali', ['wari', 'M3_TAH_MT_T8'], ['wal', 'M3_TAH_VOWEL_T8'], ['waali', 'M3_TAH_VOWEL_T8'], 'Wali huandikwa kwa l: wali.'],
  ['Mama alinunua ___ sokoni.', 'mboga', ['boga', 'M3_TAH_NASAL_T8'], ['mpoga', 'M3_TAH_MT_T8'], ['mbooga', 'M3_TAH_VOWEL_T8'], 'Mboga huanza na sauti ya pua m. Boga ni kitu kingine.'],
  ['Kuku ametaga ___ matatu.', 'mayai', ['mayayi', 'M3_TAH_MT_T8'], ['maai', 'M3_TAH_VOWEL_T8'], ['ma yai', 'M3_TAH_JOIN_T8'], 'Mayai ni neno moja: ma-ya-i.'],
];
const TAH8_S = [
  ['', 'Ndege ana mbawa mbili.', ['Ndege ana bawa mbili.', 'M3_TAH_NASAL_T8'], ['Ndege ana mbaawa mbili.', 'M3_TAH_VOWEL_T8'], ['Ndege ana mbawa mbiri.', 'M3_TAH_MT_T8'], 'Mbawa huanza na sauti ya pua m, na mbili huandikwa kwa l.'],
  ['', 'Paa la nyumba yetu ni jekundu.', ['Pa la nyumba yetu ni jekundu.', 'M3_TAH_VOWEL_T8'], ['Paa la nyumba yetu ni jekuntu.', 'M3_TAH_MT_T8'], ['Paa la nyumba yetu ni jekunndu.', 'M3_TAH_NASAL_T8'], 'Paa lina irabu mbili, na jekundu lina nd.'],
  ['', 'Babu ana ng\'ombe watatu.', ['Babu ana ngombe watatu.', 'M3_TAH_NGAPOS_T8'], ['Babu ana n\'gombe watatu.', 'M3_TAH_NGAPOS_T8'], ['Babu ana gombe watatu.', 'M3_TAH_NASAL_T8'], 'Ng\'ombe huandikwa na kibainishi: ng\'.'],
  ['', 'Nilichelewa kwa sababu ya mvua.', ['Nilichelewa kwasababu ya mvua.', 'M3_TAH_JOIN_T8'], ['Nilichelewa kwa sababu ya mfua.', 'M3_TAH_MT_T8'], ['Nili chelewa kwa sababu ya mvua.', 'M3_TAH_JOIN_T8'], '"Kwa sababu" ni maneno mawili.'],
  ['', 'Dada amevaa nguo ya rangi nyekundu.', ['Dada amevaa nguo ya langi nyekundu.', 'M3_TAH_MT_T8'], ['Dada amevaa ngo ya rangi nyekundu.', 'M3_TAH_VOWEL_T8'], ['Dada amevaa nguo ya rangi nyekuntu.', 'M3_TAH_MT_T8'], 'Rangi huandikwa kwa r, na nguo ina irabu mbili mwishoni.'],
  ['', 'Tulikula wali na maharagwe.', ['Tulikula wari na maharagwe.', 'M3_TAH_MT_T8'], ['Tulikula wali na maharagwee.', 'M3_TAH_VOWEL_T8'], ['Tulikula wali na mahalagwe.', 'M3_TAH_MT_T8'], 'Wali huandikwa kwa l, na maharagwe kwa r.'],
];

// ---------------------------------------------------------------- T7 kisa (insha)
const C_IN7 = 'KUANDI.T7_UANDISHI_WA_INSHA.INSHA';
const IN7 = [
  ['Kisa kizuri kina sehemu gani?', 'mwanzo, kati na mwisho', ['sentensi nyingi tu', 'M3_INS_LIST_T7'], ['kichwa peke yake', 'M3_INS_TITLE_T7'], ['majina ya watu tu', 'M3_INS_LIST_T7'], 'Kisa kina mwanzo, kati na mwisho.'],
  ['Kichwa kipi kinafaa kisa kuhusu safari ya dukani?', 'Siku Nilipoenda Dukani', ['Insha', 'M3_INS_TITLE_T7'], ['Mpira Wetu Shuleni', 'M3_INS_TITLE_T7'], ['Kisa Changu', 'M3_INS_TITLE_T7'], 'Kichwa kinasema kisa kinahusu nini: safari ya dukani.'],
  ['Ni kipi kimeandikwa vizuri?', 'Tuliamka asubuhi. Tulioga, kisha tukaenda dukani.', ['Tuliamka na halafu tukaoga na halafu tukaenda dukani.', 'M3_INS_HALAFU_T7'], ['Tuliamka asubuhi na halafu na halafu tukaenda dukani.', 'M3_INS_HALAFU_T7'], 'Sentensi fupi zenye kikomo, na neno "kisha", zinasomeka vizuri.'],
  ['Ni kipi kimeandikwa sahihi?', 'Jana nilienda dukani. Nilinunua sukari.', ['Jana nilienda dukani. Ninanunua sukari.', 'M3_INS_TENSE_T7'], ['Jana ninaenda dukani. Nilinunua sukari.', 'M3_INS_TENSE_T7'], ['Jana nilienda dukani. Nitanunua sukari.', 'M3_INS_TENSE_T7'], 'Jana ni wakati uliopita: nilienda, nilinunua.'],
  ['Sahihisha: "Nilinunua sugar na bread."', 'Nilinunua sukari na mkate.', ['Nilinunua sugar na mkate.', 'M3_INS_MIX_T7'], ['Nilinunua sukari na bread.', 'M3_INS_MIX_T7'], ['Nilinunua shuga na bredi.', 'M3_INS_MIX_T7'], 'Kwa Kiswahili: sukari na mkate.'],
  ['Kisa kinaanza vipi vizuri?', 'Jumamosi asubuhi, mama alinituma dukani.', ['Na halafu nikarudi nyumbani nikiwa nimechoka.', 'M3_INS_LIST_T7'], ['Mwisho wa siku hiyo nililala mapema sana.', 'M3_INS_LIST_T7'], ['Sukari, mkate, chai, maziwa na mayai.', 'M3_INS_LIST_T7'], 'Mwanzo wa kisa unatuambia lini, nani na nini kilianza.'],
];
const ORD7 = [
  ['Jumamosi asubuhi, mama alinituma dukani.', 'Nilichukua pesa na kikapu.', 'Dukani nilinunua sukari na mkate.', 'Kisha nilirudi nyumbani na chenji.'],
  ['Juma aliamka mapema.', 'Alioga na kuvaa sare ya shule.', 'Alikula kiamsha kinywa.', 'Kisha akaenda shuleni.'],
  ['Bibi alikuja kututembelea.', 'Tulimkaribisha ndani.', 'Mama alimpikia chai.', 'Jioni, bibi alituaga akarudi kwake.'],
  ['Wanjiru alipanda mbegu shambani.', 'Alizimwagilia maji kila siku.', 'Baada ya wiki mbili, mimea ilichipuka.', 'Mwishowe, alivuna sukumawiki.'],
  ['Tuliona mawingu meusi angani.', 'Mvua kubwa ilianza kunyesha.', 'Tulikimbia ndani ya nyumba.', 'Mvua ilipokoma, tulitoka kucheza.'],
];

// ---------------------------------------------------------------- T9 insha ya masimulizi
const C_IN9 = 'KUANDI.T9_INSHA_YA_MASIMULIZI.INSHA';
const IN9 = [
  ['Insha ya masimulizi inasimulia nini?', 'matukio yaliyotokea kwa mpangilio', ['orodha ya bidhaa zinazouzwa sokoni', 'M3_INS_LIST_T9'], ['maana za maneno magumu ya kamusi', 'M3_INS_LIST_T9'], ['kichwa kirefu bila maelezo yoyote', 'M3_INS_TITLE_T9'], 'Masimulizi husimulia matukio kwa mpangilio, mwanzo hadi mwisho.'],
  ['Kichwa kipi kinafaa insha kuhusu sokoni?', 'Safari Yangu ya Sokoni', ['Insha', 'M3_INS_TITLE_T9'], ['Siku ya Kuzaliwa Kwangu', 'M3_INS_TITLE_T9'], ['Masimulizi', 'M3_INS_TITLE_T9'], 'Kichwa kinasema insha inahusu nini: safari ya sokoni.'],
  ['Ni kipi kimeandikwa vizuri?', 'Tulifika sokoni mapema. Mama alinunua ndizi, kisha tukarudi.', ['Tulifika sokoni na halafu mama akanunua ndizi na halafu tukarudi.', 'M3_INS_HALAFU_T9'], ['Tulifika sokoni mapema na halafu na halafu tukarudi nyumbani.', 'M3_INS_HALAFU_T9'], 'Sentensi fupi zenye kikomo, na neno "kisha", zinasomeka vizuri.'],
  ['Ni kipi kimeandikwa sahihi?', 'Tulifika sokoni mapema. Mama alinunua ndizi.', ['Tulifika sokoni mapema. Mama ananunua ndizi.', 'M3_INS_TENSE_T9'], ['Tunafika sokoni mapema. Mama alinunua ndizi.', 'M3_INS_TENSE_T9'], ['Tulifika sokoni mapema. Mama atanunua ndizi.', 'M3_INS_TENSE_T9'], 'Masimulizi ya jana hutumia wakati uliopita: tulifika, alinunua.'],
  ['Sahihisha: "Tulinunua sukuma na onions."', 'Tulinunua sukumawiki na vitunguu.', ['Tulinunua sukuma na vitunguu.', 'M3_INS_MIX_T9'], ['Tulinunua sukumawiki na onions.', 'M3_INS_MIX_T9'], ['Tulinunua sukuma na anyanisi.', 'M3_INS_MIX_T9'], 'Kwa Kiswahili sanifu: sukumawiki na vitunguu.'],
  ['Mwisho wa insha ya masimulizi unaeleza nini?', 'jinsi mambo yalivyoishia', ['kichwa cha insha nzima', 'M3_INS_TITLE_T9'], ['jambo la kwanza lililotokea', 'M3_INS_LIST_T9'], ['orodha ya vitu vilivyonunuliwa', 'M3_INS_LIST_T9'], 'Mwisho husema jinsi mambo yalivyoishia.'],
];
const ORD9 = [
  ['Jumamosi, mama alinipeleka sokoni.', 'Tulinunua nyanya na vitunguu.', 'Kisha tulinunua samaki wawili.', 'Tulirudi nyumbani kabla ya mchana.'],
  ['Baba alipakia mahindi kwenye gari.', 'Tulisafiri hadi sokoni.', 'Wateja wengi walinunua mahindi yetu.', 'Jioni tulirudi nyumbani tukiwa na furaha.'],
  ['Asubuhi nilimsaidia bibi kubeba kikapu.', 'Tulitembea hadi sokoni.', 'Bibi aliuza mayai yake yote.', 'Kisha alininunulia chungwa kama zawadi.'],
  ['Mvua ilinyesha usiku kucha.', 'Asubuhi soko lilikuwa na matope.', 'Wauzaji walitandika magunia chini.', 'Kisha wakaanza kupanga bidhaa zao.'],
];

// ---------------------------------------------------------------- T10 insha ya maelezo
const C_IN10 = 'KUANDI.T10_INSHA_YA_MAELEZO.INSHA';
const IN10 = [
  ['Insha ya maelezo kuhusu "Simu" inaanza vipi?', 'Simu ni kifaa tunachotumia kuwasiliana.', ['Siku moja nilienda mjini pamoja na baba.', 'M3_INS_STORY_T10'], ['Simu ililia na halafu na halafu nikaijibu.', 'M3_INS_HALAFU_T10'], ['Phone ni kifaa tunachotumia kuongea.', 'M3_INS_MIX_T10'], 'Insha ya maelezo inaanza kwa kusema kitu ni nini.'],
  ['Kichwa kipi kinafaa insha ya maelezo kuhusu teknolojia?', 'Simu', ['Insha', 'M3_INS_TITLE_T10'], ['Siku Nilipoenda Sokoni', 'M3_INS_TITLE_T10'], ['Maelezo', 'M3_INS_TITLE_T10'], 'Kichwa kinataja kitu kinachoelezwa: Simu.'],
  ['Insha ya maelezo inaeleza nini?', 'kitu kilivyo na kazi yake', ['matukio ya safari moja', 'M3_INS_STORY_T10'], ['majina ya marafiki zetu', 'M3_INS_STORY_T10'], ['kisa cha siku moja', 'M3_INS_STORY_T10'], 'Insha ya maelezo inaeleza kitu kilivyo na kazi yake.'],
  ['Ni kipi kimeandikwa sahihi?', 'Simu hutumika kuwasiliana. Huwasaidia watu kuzungumza.', ['Simu hutumika kuwasiliana. Iliwasaidia watu kuzungumza.', 'M3_INS_TENSE_T10'], ['Simu ilitumika kuwasiliana. Huwasaidia watu kuzungumza.', 'M3_INS_TENSE_T10'], ['Simu hutumika kuwasiliana na halafu na halafu watu huzungumza.', 'M3_INS_HALAFU_T10'], 'Insha ya maelezo hutumia wakati mmoja: hutumika, huwasaidia.'],
  ['Sahihisha: "Simu ina screen na battery."', 'Simu ina skrini na betri.', ['Simu ina screen na betri.', 'M3_INS_MIX_T10'], ['Simu ina skrini na battery.', 'M3_INS_MIX_T10'], ['Simu ina screen na battery nzuri.', 'M3_INS_MIX_T10'], 'Kwa Kiswahili: skrini na betri.'],
  ['Ni sentensi ipi inafaa insha ya maelezo kuhusu redio?', 'Redio hutupa habari na muziki.', ['Jana tulisikiliza redio mpaka usiku.', 'M3_INS_STORY_T10'], ['Siku moja redio yetu ilianguka chini.', 'M3_INS_STORY_T10'], ['Radio hutupa news na music.', 'M3_INS_MIX_T10'], 'Maelezo yanasema redio ni nini na kazi yake.'],
];
const IN10_S = [
  ['', 'Simu ina skrini na vitufe.', ['Simu ina screen na buttons.', 'M3_INS_MIX_T10'], ['Siku moja simu ilikuwa na skrini.', 'M3_INS_STORY_T10'], 'Kwa Kiswahili: skrini na vitufe. Insha ya maelezo inaeleza kitu kilivyo.'],
  ['', 'Simu hutumika kupiga na kupokea simu.', ['Simu ilitumika kupiga na kupokea simu.', 'M3_INS_TENSE_T10'], ['Jana nilipiga simu kwa bibi.', 'M3_INS_STORY_T10'], 'Insha ya maelezo hutumia wakati mmoja: hutumika.'],
  ['', 'Simu hutumia betri inayochajiwa.', ['Simu hutumia battery inayochajiwa.', 'M3_INS_MIX_T10'], ['Simu ilitumia betri inayochajiwa.', 'M3_INS_TENSE_T10'], 'Kwa Kiswahili: betri. Wakati mmoja: hutumia.'],
  ['', 'Tunatunza simu ili isianguke na kuvunjika.', ['Tunatunza simu na halafu na halafu haivunjiki.', 'M3_INS_HALAFU_T10'], ['Siku moja simu yetu ilianguka na kuvunjika.', 'M3_INS_STORY_T10'], 'Maelezo yanasema jinsi ya kutunza simu, kwa sentensi fupi.'],
  ['', 'Simu hutusaidia kutuma ujumbe kwa marafiki.', ['Simu hutusaidia kutuma message kwa marafiki.', 'M3_INS_MIX_T10'], ['Simu ilitusaidia kutuma ujumbe kwa marafiki.', 'M3_INS_TENSE_T10'], 'Kwa Kiswahili: ujumbe. Wakati mmoja: hutusaidia.'],
];

const ORDER_HINTS = H('Tafuta sentensi inayoanza kisa: inasema lini au nani.', 'Maneno kama "kisha", "baadaye" na "mwishowe" huja baadaye.');

export const FAMILIES = [
  ...one('pambizo.swali', C_PAM, PAM, { oc: 'a', tag: 'swali', hints: H('Pambizo ni nafasi ukingoni mwa ukurasa.', 'Aya moja hubeba wazo moja.') }),
  ...duo('pambizo.kauli', C_PAM, PAM_S, { oc: ['a', 'b'], tag: 'kauli', topic: 'kuhusu pambizo na aya', hints: H('Pambizo huachwa bila maandishi.', 'Wazo jipya huanza aya mpya.') }),

  ...duo('kiulizi', C_ALA, ALA, { oc: ['c', 'a'], topic: 'zenye alama', hints: H('Je, sentensi inauliza jambo au inaeleza jambo?', 'Swali moja, kiulizi kimoja; sentensi huanza kwa herufi kubwa.') }),
  ...one('kiulizi.matumizi', C_ALA, ALA_USE, { oc: 'b', tag: 'matumizi', hints: H('Kiulizi huwekwa mwishoni mwa swali.', 'Sentensi inayoeleza kwamba mtu aliuliza si swali.') }),

  ...trio('imla', C_IML, IML, { stem: 'Chagua neno lililoandikwa sahihi:', gapStem: 'Andika neno linalokosekana kwa tahajia sahihi:', oc: ['a', 'a', 'b'], thinOk: true, topic: 'za imla', hints: H('Tamka neno polepole, silabi moja moja.', 'Sikiliza sauti ya pua mwanzoni, na irabu zinazofuatana.') }),
  ...one('imla.tahajia', C_IML, TAH6, { oc: 'a', tag: 'tahajia', hints: H('Tamka neno polepole, silabi moja moja.', 'Kumbuka kibainishi cha ng\' na maneno yanayoandikwa pamoja.') }),

  ...trio('tahajia', C_TAH, TAH8, { stem: 'Chagua neno lililoandikwa sahihi:', gapStem: 'Andika neno linalokosekana kwa tahajia sahihi:', oc: ['a', 'a', 'b'], topic: 'katika insha yake', hints: H('Tamka neno polepole kwa Kiswahili sanifu.', 'Angalia r na l, sauti ya pua, na irabu mbili.') }),
  ...one('tahajia.sentensi', C_TAH, TAH8_S, { stem: 'Chagua sentensi sahihi.', oc: 'a', tag: 'sentensi', hints: H('Soma kila neno polepole.', 'Angalia r na l, sauti ya pua, na irabu mbili.') }),

  ...one('kisa.mambo', C_IN7, IN7, { oc: 'a', tag: 'mambo', hints: H('Kisa kina mwanzo, kati na mwisho.', 'Tumia wakati mmoja na maneno ya Kiswahili tu.') }),
  kw({ id: 'kisa.panga', cs: C_IN7, oc: 'a', kind: 'order', form: 'steps', rung: 2, gen: order(ORD7, { code: 'M3_INS_LIST_T7', hints: ORDER_HINTS }) }),

  ...one('masimulizi.mambo', C_IN9, IN9, { oc: 'a', tag: 'mambo', hints: H('Masimulizi husimulia matukio kwa mpangilio.', 'Tumia wakati uliopita na maneno ya Kiswahili tu.') }),
  kw({ id: 'masimulizi.panga', cs: C_IN9, oc: 'a', kind: 'order', form: 'steps', rung: 2, gen: order(ORD9, { code: 'M3_INS_LIST_T9', hints: ORDER_HINTS }) }),

  ...one('maelezo.mambo', C_IN10, IN10, { oc: 'a', tag: 'mambo', hints: H('Insha ya maelezo inaeleza kitu kilivyo na kazi yake.', 'Haisimulii kisa cha siku moja.') }),
  ...duo('maelezo.sentensi', C_IN10, IN10_S, { oc: ['a', 'b'], tag: 'sentensi', topic: 'za insha ya maelezo kuhusu simu', hints: H('Insha ya maelezo inaeleza kitu kilivyo.', 'Tumia wakati mmoja na maneno ya Kiswahili tu.') }),
];
