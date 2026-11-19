// ============================================================================
// KISWAHILI GRADE 2, KUANDIKA (Themes 4 to 10): nafasi kati ya maneno, kiulizi, imla, uhariri, tahajia, kifungu, maneno na
// sentensi. DRAFT families, all off for children. Written offline by Claude (19 Nov 2026), no model call.
// A question tests what the child knows about writing; handwriting and the child's own sentences are the teacher's, with the
// KICD rubric (see the non-question file). A native Kiswahili speaker must check every item:
// docs/qa/kiswahili-g2-review-2026-11-19.md.
// ============================================================================
import { H, kw, trio, duo, one, order } from './kiswahili_g2_lib.js';

// ---------------------------------------------------------------- T4 nafasi kati ya maneno
const C_NAF = 'KUANDI.T4_NAFASI_KATIKA_MAANDI.NAFASI_KATI_YA_MANENO';
const NAF_S = [
  ['', 'Basi limefika mapema.', ['Basilimefikamapema.', 'M2_NAF_NONE_T4'], ['Ba si limefika mapema.', 'M2_NAF_INSIDE_T4'], ['Basi li me fika mapema.', 'M2_NAF_SPLIT_T4'], 'Maneno matatu, nafasi moja kati ya kila neno.'],
  ['', 'Mimi ninakwenda sokoni.', ['Mimi ni na kwenda sokoni.', 'M2_NAF_SPLIT_T4'], ['Mimininakwendasokoni.', 'M2_NAF_NONE_T4'], ['Mi mi ninakwenda sokoni.', 'M2_NAF_INSIDE_T4'], '"Ninakwenda" ni neno moja.'],
  ['', 'Gari ni jekundu.', ['Ga ri ni jekundu.', 'M2_NAF_INSIDE_T4'], ['Garinijekundu.', 'M2_NAF_NONE_T4'], ['Gari ni je kundu.', 'M2_NAF_INSIDE_T4'], 'Silabi za neno moja hukaa pamoja: gari, jekundu.'],
  ['', 'Mama anapika chakula.', ['Mamaanapikachakula.', 'M2_NAF_NONE_T4'], ['Mama a na pika chakula.', 'M2_NAF_SPLIT_T4'], ['Ma ma anapika chakula.', 'M2_NAF_INSIDE_T4'], '"Anapika" ni neno moja.'],
  ['', 'Tulipanda basi jana.', ['Tu li panda basi jana.', 'M2_NAF_SPLIT_T4'], ['Tulipandabasijana.', 'M2_NAF_NONE_T4'], ['Tulipanda ba si jana.', 'M2_NAF_INSIDE_T4'], '"Tulipanda" ni neno moja.'],
  ['', 'Baba ameegesha gari.', ['Babaameegeshagari.', 'M2_NAF_NONE_T4'], ['Baba a me egesha gari.', 'M2_NAF_SPLIT_T4'], ['Ba ba ameegesha gari.', 'M2_NAF_INSIDE_T4'], '"Ameegesha" ni neno moja.'],
];
const NAF_HESABU = [
  ['Sentensi "Basi limefika mapema." ina maneno mangapi?', 'matatu', ['moja', 'M2_NAF_NONE_T4'], ['tisa', 'M2_NAF_INSIDE_T4'], ['matano', 'M2_NAF_SPLIT_T4'], 'Basi / limefika / mapema: maneno matatu.'],
  ['Sentensi "Gari ni jekundu." ina maneno mangapi?', 'matatu', ['moja', 'M2_NAF_NONE_T4'], ['sita', 'M2_NAF_INSIDE_T4'], ['mawili', 'M2_NAF_NONE_T4'], 'Gari / ni / jekundu: maneno matatu.'],
  ['Sentensi "Mama anapika chakula." ina maneno mangapi?', 'matatu', ['moja', 'M2_NAF_NONE_T4'], ['tisa', 'M2_NAF_INSIDE_T4'], ['matano', 'M2_NAF_SPLIT_T4'], 'Mama / anapika / chakula: maneno matatu.'],
  ['Sentensi "Basi la shule limefika." ina maneno mangapi?', 'manne', ['moja', 'M2_NAF_NONE_T4'], ['tisa', 'M2_NAF_INSIDE_T4'], ['sita', 'M2_NAF_SPLIT_T4'], 'Basi / la / shule / limefika: maneno manne.'],
  ['Nafasi kati ya neno na neno inafaa kuwa vipi?', 'sawa, kama kidole kimoja', ['yoyote, kubwa au ndogo', 'M2_NAF_UNEVEN_T4'], ['kubwa kama mkono mzima', 'M2_NAF_UNEVEN_T4'], ['hakuna nafasi kabisa', 'M2_NAF_NONE_T4'], 'Kila nafasi iwe sawa na kidole kimoja.'],
];

// ---------------------------------------------------------------- T5 kiulizi
const C_ALA = 'KUANDI.T5_UAKIFISHI.ALAMA';
const ALA = [
  ['Weka alama sahihi: "Sungura anakula nini"', 'Sungura anakula nini?', ['Sungura anakula nini.', 'M2_ALA_STOPQ_T5'], ['Sungura anakula nini???', 'M2_ALA_MANY_T5'], ['sungura anakula nini?', 'M2_ALA_CAP_T5'], 'Hili ni swali: kiulizi kimoja mwishoni.'],
  ['Weka alama sahihi: "Sungura anakula majani"', 'Sungura anakula majani.', ['Sungura anakula majani?', 'M2_ALA_QST_T5'], ['Sungura anakula majani??', 'M2_ALA_MANY_T5'], ['sungura anakula majani.', 'M2_ALA_CAP_T5'], 'Hii inaeleza jambo, si swali: kikomo mwishoni.'],
  ['Weka alama sahihi: "Je, paka yuko wapi"', 'Je, paka yuko wapi?', ['Je, paka yuko wapi.', 'M2_ALA_STOPQ_T5'], ['Je, paka yuko wapi???', 'M2_ALA_MANY_T5'], ['je, paka yuko wapi?', 'M2_ALA_CAP_T5'], 'Sentensi inayoanza na "Je" ni swali.'],
  ['Weka alama sahihi: "Ng\'ombe wanakunywa maji"', 'Ng\'ombe wanakunywa maji.', ['Ng\'ombe wanakunywa maji?', 'M2_ALA_QST_T5'], ['Ng\'ombe wanakunywa maji??', 'M2_ALA_MANY_T5'], ['ng\'ombe wanakunywa maji.', 'M2_ALA_CAP_T5'], 'Hii inaeleza jambo: kikomo mwishoni.'],
  ['Weka alama sahihi: "Mbuzi wako ni wangapi"', 'Mbuzi wako ni wangapi?', ['Mbuzi wako ni wangapi.', 'M2_ALA_STOPQ_T5'], ['Mbuzi wako ni wangapi???', 'M2_ALA_MANY_T5'], ['mbuzi wako ni wangapi?', 'M2_ALA_CAP_T5'], 'Hili ni swali: kiulizi kimoja mwishoni.'],
  ['Weka alama sahihi: "Baba aliuliza mbuzi wako wapi"', 'Baba aliuliza mbuzi wako wapi.', ['Baba aliuliza mbuzi wako wapi?', 'M2_ALA_REPORTED_T5'], ['Baba aliuliza mbuzi wako wapi???', 'M2_ALA_MANY_T5'], ['baba aliuliza mbuzi wako wapi.', 'M2_ALA_CAP_T5'], 'Sentensi hii inaeleza kwamba baba aliuliza: kikomo mwishoni.'],
  ['Weka alama sahihi: "Kuku ametaga mayai mangapi"', 'Kuku ametaga mayai mangapi?', ['Kuku ametaga mayai mangapi.', 'M2_ALA_STOPQ_T5'], ['Kuku ametaga mayai mangapi??', 'M2_ALA_MANY_T5'], ['kuku ametaga mayai mangapi?', 'M2_ALA_CAP_T5'], 'Hili ni swali: kiulizi kimoja mwishoni.'],
];
const ALA_UMBO = [
  ['Ni alama ipi ni kiulizi?', '?', ['.', 'M2_ALA_STOPQ_T5'], [',', 'M2_ALA_STOPQ_T5'], ['??', 'M2_ALA_MANY_T5'], 'Kiulizi kina umbo hili: ?'],
  ['Kiulizi huwekwa wapi katika swali?', 'mwishoni mwa swali', ['mwanzoni mwa swali', 'M2_ALA_STOPQ_T5'], ['katikati ya swali', 'M2_ALA_MANY_T5'], ['mwishoni mwa kila sentensi', 'M2_ALA_QST_T5'], 'Kiulizi huwekwa mwishoni mwa swali.'],
  ['Ni sentensi ipi ni swali?', 'Sungura yuko wapi?', ['Sungura yuko shambani.', 'M2_ALA_QST_T5'], ['Mama aliuliza sungura yuko wapi.', 'M2_ALA_REPORTED_T5'], ['Sungura ni mdogo.', 'M2_ALA_QST_T5'], 'Swali linauliza jambo moja kwa moja.'],
  ['Swali moja linahitaji viulizi vingapi?', 'kimoja', ['vitatu', 'M2_ALA_MANY_T5'], ['viwili', 'M2_ALA_MANY_T5'], ['hakuna', 'M2_ALA_STOPQ_T5'], 'Swali moja, kiulizi kimoja.'],
  ['Baada ya kiulizi, sentensi mpya huanza kwa herufi gani?', 'herufi kubwa', ['herufi ndogo', 'M2_ALA_CAP_T5'], ['nambari', 'M2_ALA_CAP_T5'], ['alama ya kiulizi', 'M2_ALA_MANY_T5'], 'Sentensi mpya huanza kwa herufi kubwa.'],
];

// ---------------------------------------------------------------- T6 imla (maneno ya silabi tatu)
const C_IML = 'KUANDI.T6_TAHAJIA_IMLA.IMLA';
const IML = [
  ['Dada wa baba yangu ni ___ yangu.', 'shangazi', ['sangazi', 'M2_TAH_MT_T6'], ['shangasi', 'M2_TAH_MT_T6'], ['shagazi', 'M2_TAH_NASAL_T6'], 'Shangazi: sh mwanzoni, na ng katikati.'],
  ['Juma ni ___ yangu; tulizaliwa na mama mmoja.', 'ndugu', ['dugu', 'M2_TAH_NASAL_T6'], ['nduku', 'M2_TAH_MT_T6'], ['nduguu', 'M2_TAH_VOWEL_T6'], 'Ndugu huanza na sauti ya pua n.'],
  ['Kaka wa mama yangu ni ___ wangu.', 'mjomba', ['jomba', 'M2_TAH_NASAL_T6'], ['mchomba', 'M2_TAH_MT_T6'], ['mjoomba', 'M2_TAH_VOWEL_T6'], 'Mjomba huanza na sauti ya pua m.'],
  ['Bibi anapenda ___ kwenye kiti chake.', 'kukaa', ['kuka', 'M2_TAH_VOWEL_T6'], ['kukaaa', 'M2_TAH_VOWEL_T6'], ['kugaa', 'M2_TAH_MT_T6'], 'Kukaa kina irabu mbili mwishoni: ku-ka-a.'],
  ['Babu ana ___ wengi shambani.', 'ng\'ombe', ['ngombe', 'M2_TAH_NGAPOS_T6'], ['n\'gombe', 'M2_TAH_NGAPOS_T6'], ['gombe', 'M2_TAH_NASAL_T6'], 'Ng\'ombe huandikwa na kibainishi: ng\'.'],
  ['Mama alipika ___ tamu.', 'ndizi', ['dizi', 'M2_TAH_NASAL_T6'], ['ndisi', 'M2_TAH_MT_T6'], ['ndizii', 'M2_TAH_VOWEL_T6'], 'Ndizi huanza na sauti ya pua n.'],
];
const IML_W = [
  ['Ni tahajia ipi sahihi ya kaka wa mama?', 'mjomba', ['jomba', 'M2_TAH_NASAL_T6'], ['mchomba', 'M2_TAH_MT_T6'], ['mjoomba', 'M2_TAH_VOWEL_T6'], 'Mjomba huanza na m.'],
  ['Ni tahajia ipi sahihi ya mnyama anayetupa maziwa?', 'ng\'ombe', ['ngombe', 'M2_TAH_NGAPOS_T6'], ['n\'gombe', 'M2_TAH_NGAPOS_T6'], ['gombe', 'M2_TAH_NASAL_T6'], 'Ng\'ombe ina kibainishi.'],
  ['Ni tahajia ipi sahihi ya neno lenye maana ya "kuketi"?', 'kaa', ['ka', 'M2_TAH_VOWEL_T6'], ['kaaa', 'M2_TAH_VOWEL_T6'], ['gaa', 'M2_TAH_MT_T6'], 'Kaa ina irabu mbili.'],
  ['Ni sentensi ipi imeandikwa sahihi?', 'Nilichelewa kwa sababu ya mvua.', ['Nilichelewa kwasababu ya mvua.', 'M2_TAH_JOIN_T6'], ['Nili chelewa kwa sababu ya mvua.', 'M2_TAH_JOIN_T6'], ['Nilichelewa kwa sababuya mvua.', 'M2_TAH_JOIN_T6'], '"Kwa sababu" ni maneno mawili.'],
  ['Ni tahajia ipi sahihi ya mtoto wa shangazi au wa mjomba?', 'binamu', ['pinamu', 'M2_TAH_MT_T6'], ['binam', 'M2_TAH_VOWEL_T6'], ['bi namu', 'M2_TAH_JOIN_T6'], 'Binamu ni neno moja: bi-na-mu.'],
  ['Ni tahajia ipi sahihi ya tunda refu la manjano?', 'ndizi', ['dizi', 'M2_TAH_NASAL_T6'], ['ndisi', 'M2_TAH_MT_T6'], ['ndizii', 'M2_TAH_VOWEL_T6'], 'Ndizi huanza na n.'],
];

// ---------------------------------------------------------------- T7 uhariri
const C_HAR = 'KUANDI.T7_UHARIRI.UHARIRI';
const HAR_Q = [
  ['Kuhariri ni nini?', 'kusoma maandishi na kusahihisha makosa', ['kuandika upya kwa mwandiko mzuri tu', 'M2_HAR_NEAT_T7'], ['kunakili maandishi yale yale bila kubadilisha', 'M2_HAR_NEAT_T7'], ['kufuta ukurasa wote na kuutupa', 'M2_HAR_HOLE_T7'], 'Kuhariri ni kutafuta na kusahihisha makosa.'],
  ['Ukipata kosa katika maandishi yako, unafanya nini?', 'ninapiga mstari mmoja juu yake na kuandika sahihi', ['ninalifuta kwa nguvu hadi karatasi ikatoke', 'M2_HAR_HOLE_T7'], ['ninalichora juu hadi lisisomeke kabisa', 'M2_HAR_HOLE_T7'], ['ninaliacha kama lilivyo bila kubadilisha', 'M2_HAR_NOREAD_T7'], 'Piga mstari mmoja juu ya kosa, andika sahihi.'],
  ['Unapomaliza kuandika, unafanya nini kwanza?', 'ninasoma maandishi yangu neno kwa neno', ['ninampa mwalimu bila kusoma tena', 'M2_HAR_NOREAD_T7'], ['ninaandika upya kwa mwandiko mzuri tu', 'M2_HAR_NEAT_T7'], ['ninafuta kila kitu kwa nguvu', 'M2_HAR_HOLE_T7'], 'Soma maandishi yako neno kwa neno ili upate makosa.'],
  ['Kwa nini tunasoma maandishi yetu tena?', 'ili tupate na kusahihisha makosa', ['ili tuyaandike upya kwa mwandiko mzuri tu', 'M2_HAR_NEAT_T7'], ['ili tuyafute yote kwa nguvu', 'M2_HAR_HOLE_T7'], ['ili tumalize haraka bila kusoma', 'M2_HAR_NOREAD_T7'], 'Tunasoma tena ili tupate makosa na kuyasahihisha.'],
];
const HAR_E = [
  ['Hariri sentensi hii: "tuliketi sebuleni"', 'Tuliketi sebuleni.', ['tuliketi sebuleni', 'M2_HAR_CAPSTOP_T7'], ['Tuliketi sebuleni', 'M2_HAR_CAPSTOP_T7'], ['tuliketi sebuleni.', 'M2_HAR_CAPSTOP_T7'], 'Herufi kubwa mwanzoni na kikomo mwishoni.'],
  ['Hariri sentensi hii: "Mama alipika chakula kitamu sana sana."', 'Mama alipika chakula kitamu sana.', ['Mama alipika chakula kitamu sana sana.', 'M2_HAR_NOREAD_T7'], ['mama alipika chakula kitamu sana.', 'M2_HAR_CAPSTOP_T7'], ['Mama alipika chakula kitamu sana sana', 'M2_HAR_NOREAD_T7'], 'Soma kwa sauti: neno "sana" limerudiwa.'],
  ['Hariri sentensi hii: "Juma alienda shule jana."', 'Juma alienda shuleni jana.', ['Juma alienda shule jana.', 'M2_HAR_NOREAD_T7'], ['juma alienda shuleni jana.', 'M2_HAR_CAPSTOP_T7'], ['Juma alienda shuleni jana', 'M2_HAR_CAPSTOP_T7'], 'Tunasema "alienda shuleni".'],
  ['Hariri sentensi hii: "Baba amenunua gari jipya"', 'Baba amenunua gari jipya.', ['Baba amenunua gari jipya', 'M2_HAR_CAPSTOP_T7'], ['baba amenunua gari jipya.', 'M2_HAR_CAPSTOP_T7'], ['Baba amenunua amenunua gari jipya.', 'M2_HAR_NOREAD_T7'], 'Sentensi huishia kwa kikomo.'],
  ['Hariri sentensi hii: "Sisi tunaenda sokoni jumapili."', 'Sisi tunaenda sokoni Jumapili.', ['Sisi tunaenda sokoni jumapili.', 'M2_HAR_CAPSTOP_T7'], ['sisi tunaenda sokoni Jumapili.', 'M2_HAR_CAPSTOP_T7'], ['Sisi tunaenda tunaenda sokoni Jumapili.', 'M2_HAR_NOREAD_T7'], 'Jina la siku huanza kwa herufi kubwa: Jumapili.'],
];
const HAR_S = [
  ['', 'Ninasoma maandishi yangu baada ya kuandika.', ['Sisomi maandishi yangu baada ya kuandika.', 'M2_HAR_NOREAD_T7'], ['Ninampa mwalimu maandishi bila kuyasoma.', 'M2_HAR_NOREAD_T7'], 'Kuhariri huanza kwa kusoma maandishi yako.'],
  ['', 'Ninaanza sentensi kwa herufi kubwa.', ['Ninaanza sentensi kwa herufi ndogo.', 'M2_HAR_CAPSTOP_T7'], ['Sijali herufi ya kwanza ya sentensi.', 'M2_HAR_CAPSTOP_T7'], 'Sentensi huanza kwa herufi kubwa.'],
  ['', 'Ninaweka kikomo mwishoni mwa sentensi.', ['Siweki kikomo mwishoni mwa sentensi.', 'M2_HAR_CAPSTOP_T7'], ['Ninaweka kikomo mwanzoni mwa sentensi.', 'M2_HAR_CAPSTOP_T7'], 'Sentensi huishia kwa kikomo.'],
  ['', 'Ninapiga mstari mmoja juu ya kosa.', ['Ninafuta kosa kwa nguvu hadi karatasi ikatoke.', 'M2_HAR_HOLE_T7'], ['Ninachora juu ya kosa hadi lisisomeke.', 'M2_HAR_HOLE_T7'], 'Mstari mmoja juu ya kosa unaacha ukurasa safi.'],
  ['', 'Kuhariri ni kutafuta na kusahihisha makosa.', ['Kuhariri ni kunakili maandishi bila kusahihisha.', 'M2_HAR_NEAT_T7'], ['Kuhariri ni kuandika upya kwa mwandiko mzuri tu.', 'M2_HAR_NEAT_T7'], 'Kuhariri ni kusahihisha makosa.'],
];

// ---------------------------------------------------------------- T8 tahajia
const C_TAH = 'KUANDI.T8_TAHAJIA.TAHAJIA';
const TAH8 = [
  ['Tunavuka ___ kwenye kivuko.', 'barabara', ['balabala', 'M2_TAH_MT_T8'], ['barbara', 'M2_TAH_VOWEL_T8'], ['bara bara', 'M2_TAH_JOIN_T8'], 'Barabara ni neno moja lenye r: ba-ra-ba-ra.'],
  ['Angalia ___ na nyuma kabla ya kuvuka.', 'mbele', ['bele', 'M2_TAH_NASAL_T8'], ['mpele', 'M2_TAH_MT_T8'], ['mbelee', 'M2_TAH_VOWEL_T8'], 'Mbele huanza na sauti ya pua m.'],
  ['Usiku, gari huwasha ___ zake.', 'taa', ['ta', 'M2_TAH_VOWEL_T8'], ['taaa', 'M2_TAH_VOWEL_T8'], ['daa', 'M2_TAH_MT_T8'], 'Taa ina irabu mbili: t-a-a.'],
  ['Tulisubiri basi ___ ya barabara.', 'kando', ['kado', 'M2_TAH_NASAL_T8'], ['kanto', 'M2_TAH_MT_T8'], ['kandoo', 'M2_TAH_VOWEL_T8'], 'Kando ina nd katikati: ka-ndo.'],
  ['Nilichelewa ___ ya mvua.', 'kwa sababu', ['kwasababu', 'M2_TAH_JOIN_T8'], ['kwa saba bu', 'M2_TAH_JOIN_T8'], ['kwa sabbu', 'M2_TAH_VOWEL_T8'], '"Kwa sababu" ni maneno mawili.'],
  ['Mbuzi na ___ walivuka barabara.', 'ng\'ombe', ['ngombe', 'M2_TAH_NGAPOS_T8'], ['n\'gombe', 'M2_TAH_NGAPOS_T8'], ['gombe', 'M2_TAH_NASAL_T8'], 'Ng\'ombe huandikwa na kibainishi.'],
  ['Dereva alisimamisha ___ kwenye kivuko.', 'gari', ['kari', 'M2_TAH_MT_T8'], ['garii', 'M2_TAH_VOWEL_T8'], ['ga ri', 'M2_TAH_JOIN_T8'], 'Gari ni neno moja: ga-ri.'],
];
const TAH8_S = [
  ['', 'Tunavuka barabara kwenye kivuko.', ['Tunavuka balabala kwenye kivuko.', 'M2_TAH_MT_T8'], ['Tunavuka barabara kwenye kifuko.', 'M2_TAH_MT_T8'], ['Tunavuka bara bara kwenye kivuko.', 'M2_TAH_JOIN_T8'], 'Barabara kwa r, kivuko kwa v.'],
  ['', 'Angalia mbele kabla ya kuvuka.', ['Angalia bele kabla ya kuvuka.', 'M2_TAH_NASAL_T8'], ['Angalia mbele kabla ya kufuka.', 'M2_TAH_MT_T8'], ['Angalia mbele kablaya kuvuka.', 'M2_TAH_JOIN_T8'], 'Mbele ina m mwanzoni; "kabla ya" ni maneno mawili.'],
  ['', 'Gari lina taa mbili mbele.', ['Gari lina ta mbili mbele.', 'M2_TAH_VOWEL_T8'], ['Gari lina taa mbiri mbele.', 'M2_TAH_MT_T8'], ['Gari lina taa mbili bele.', 'M2_TAH_NASAL_T8'], 'Taa ina irabu mbili; mbili kwa l.'],
  ['', 'Ng\'ombe wamevuka barabara.', ['Ngombe wamevuka barabara.', 'M2_TAH_NGAPOS_T8'], ['N\'gombe wamevuka barabara.', 'M2_TAH_NGAPOS_T8'], ['Ng\'ombe wamevuka balabala.', 'M2_TAH_MT_T8'], 'Ng\'ombe ina kibainishi; barabara kwa r.'],
  ['', 'Tulisimama kwa sababu taa ilikuwa nyekundu.', ['Tulisimama kwasababu taa ilikuwa nyekundu.', 'M2_TAH_JOIN_T8'], ['Tulisimama kwa sababu ta ilikuwa nyekundu.', 'M2_TAH_VOWEL_T8'], ['Tulisimama kwa sababu taa ilikuwa nyekuntu.', 'M2_TAH_MT_T8'], '"Kwa sababu" ni maneno mawili; taa ina irabu mbili.'],
];

// ---------------------------------------------------------------- T9 kifungu
const C_KIF = 'KUANDI.T9_KUANDIKA_KIFUNGU.KIFUNGU';
const KIF = [
  ['Ni kipi ni kifungu kuhusu picha ya mtoto na mbwa chini ya mti?', 'Mtoto anacheza na mbwa chini ya mti.', ['Mti. Mtoto. Mbwa. Jua. Nyasi. Ndege.', 'M2_INS_NAME_T9'], ['mti mtoto mbwa jua nyasi ndege nyumba', 'M2_INS_NAME_T9'], ['Mtoto. Mbwa. Mti. Mpira. Maua. Jiwe.', 'M2_INS_NAME_T9'], 'Kifungu kina sentensi inayoeleza kinachotokea.'],
  ['Kichwa kipi kinafaa kifungu kuhusu hospitali?', 'Hospitali Yetu', ['Insha', 'M2_INS_TITLE_T9'], ['Siku ya Sokoni', 'M2_INS_TITLE_T9'], ['Kifungu', 'M2_INS_TITLE_T9'], 'Kichwa kinasema kifungu kinahusu nini.'],
  ['Ni kipi kimeandikwa vizuri?', 'Tulifika hospitalini. Daktari alinipima, kisha akanipa dawa.', ['Tulifika hospitalini na halafu daktari akanipima na halafu akanipa dawa.', 'M2_INS_HALAFU_T9'], ['Tulifika hospitalini na halafu na halafu daktari akanipa dawa.', 'M2_INS_HALAFU_T9'], 'Sentensi fupi zenye kikomo, na "kisha", zinasomeka vizuri.'],
  ['Ni kipi kimeandikwa sahihi?', 'Jana nilienda hospitalini. Daktari alinipima.', ['Jana nilienda hospitalini. Daktari ananipima.', 'M2_INS_TENSE_T9'], ['Jana ninaenda hospitalini. Daktari alinipima.', 'M2_INS_TENSE_T9'], ['Jana nilienda hospitalini. Daktari atanipima.', 'M2_INS_TENSE_T9'], 'Jana ni wakati uliopita: nilienda, alinipima.'],
  ['Sahihisha: "Daktari alinipa tablets."', 'Daktari alinipa vidonge.', ['Daktari alinipa tablets.', 'M2_INS_MIX_T9'], ['Daktari alinipa tabuleti.', 'M2_INS_MIX_T9'], ['Doctor alinipa vidonge.', 'M2_INS_MIX_T9'], 'Kwa Kiswahili: daktari, vidonge.'],
  ['Sahihisha: "Nurse alinipa maji."', 'Muuguzi alinipa maji.', ['Nurse alinipa maji.', 'M2_INS_MIX_T9'], ['Muuguzi alinipa water.', 'M2_INS_MIX_T9'], ['Nurse alinipa water.', 'M2_INS_MIX_T9'], 'Kwa Kiswahili: muuguzi, maji.'],
];
const KIF_ORD = [
  ['Juma aliumia mguu uwanjani.', 'Mwalimu alimpeleka kwa muuguzi.', 'Muuguzi aliosha jeraha na kulifunga.', 'Kisha Juma akarudi darasani.'],
  ['Mama alipika chai.', 'Aliimimina kikombeni.', 'Aliongeza sukari kidogo.', 'Kisha akampa baba.'],
  ['Tuliamka asubuhi.', 'Tulioga na kuvaa nguo safi.', 'Tulikula kiamsha kinywa.', 'Kisha tukaenda shuleni.'],
  ['Wanafunzi waliingia darasani.', 'Mwalimu aliwasalimu.', 'Walisoma kitabu pamoja.', 'Kengele ilipolia, walitoka nje.'],
];

// ---------------------------------------------------------------- T10 maneno na sentensi (hali ya anga)
const C_MAN = 'KUANDI.T10_MANENO_NA_SENTENSI.TAHAJIA';
const MAN = [
  ['Wakati wa ___ tunavaa koti.', 'mvua', ['vua', 'M2_TAH_NASAL_T10'], ['mfua', 'M2_TAH_MT_T10'], ['mvuaa', 'M2_TAH_VOWEL_T10'], 'Mvua huanza na sauti ya pua m.'],
  ['Tulisikia ___ ikinguruma angani.', 'radi', ['ladi', 'M2_TAH_MT_T10'], ['raadi', 'M2_TAH_VOWEL_T10'], ['rati', 'M2_TAH_MT_T10'], 'Radi huandikwa kwa r na d: ra-di.'],
  ['Mawingu meusi yamefunika ___.', 'jua', ['chua', 'M2_TAH_MT_T10'], ['juaa', 'M2_TAH_VOWEL_T10'], ['ju a', 'M2_TAH_JOIN_T10'], 'Jua ni neno moja: ju-a.'],
  ['Mvua ilinyesha kwa ___ nne.', 'saa', ['sa', 'M2_TAH_VOWEL_T10'], ['saaa', 'M2_TAH_VOWEL_T10'], ['tsaa', 'M2_TAH_MT_T10'], 'Saa ina irabu mbili.'],
  ['Tulikaa ndani ___ ya mvua kubwa.', 'kwa sababu', ['kwasababu', 'M2_TAH_JOIN_T10'], ['kwa saba bu', 'M2_TAH_JOIN_T10'], ['kwa sabbu', 'M2_TAH_VOWEL_T10'], '"Kwa sababu" ni maneno mawili.'],
  ['Upepo mkali uliangusha ___ shambani.', 'mti', ['ti', 'M2_TAH_NASAL_T10'], ['mtii', 'M2_TAH_VOWEL_T10'], ['mdi', 'M2_TAH_MT_T10'], 'Mti huanza na sauti ya pua m.'],
];
const MAN_W = [
  ['Ni tahajia ipi sahihi ya maji yanayoanguka kutoka mawinguni?', 'mvua', ['vua', 'M2_TAH_NASAL_T10'], ['mfua', 'M2_TAH_MT_T10'], ['mvuaa', 'M2_TAH_VOWEL_T10'], 'Mvua huanza na m.'],
  ['Ni tahajia ipi sahihi ya sauti kubwa angani wakati wa mvua?', 'radi', ['ladi', 'M2_TAH_MT_T10'], ['raadi', 'M2_TAH_VOWEL_T10'], ['rati', 'M2_TAH_MT_T10'], 'Radi kwa r.'],
  ['Ni tahajia ipi sahihi ya kifaa cha kuonyesha wakati?', 'saa', ['sa', 'M2_TAH_VOWEL_T10'], ['saaa', 'M2_TAH_VOWEL_T10'], ['tsaa', 'M2_TAH_MT_T10'], 'Saa ina irabu mbili.'],
  ['Ni tahajia ipi sahihi ya mnyama anayetupa maziwa?', 'ng\'ombe', ['ngombe', 'M2_TAH_NGAPOS_T10'], ['n\'gombe', 'M2_TAH_NGAPOS_T10'], ['gombe', 'M2_TAH_NASAL_T10'], 'Ng\'ombe ina kibainishi.'],
  ['Ni sentensi ipi imeandikwa sahihi?', 'Tulikaa ndani kwa sababu ya mvua.', ['Tulikaa ndani kwasababu ya mvua.', 'M2_TAH_JOIN_T10'], ['Tuli kaa ndani kwa sababu ya mvua.', 'M2_TAH_JOIN_T10'], ['Tulikaa ndani kwa sababu ya vua.', 'M2_TAH_NASAL_T10'], '"Kwa sababu" ni maneno mawili; mvua ina m.'],
];

export const FAMILIES = [
  ...duo('nafasi', C_NAF, NAF_S, { oc: ['a', 'b'], topic: 'zenye nafasi kati ya maneno', hints: H('Kila neno limesimama peke yake.', 'Silabi za neno moja hukaa pamoja.') }),
  ...one('nafasi.hesabu', C_NAF, NAF_HESABU, { oc: 'a', tag: 'hesabu', hints: H('Nafasi hutenganisha neno moja na jingine.', 'Usihesabu silabi; hesabu maneno.') }),

  ...duo('kiulizi', C_ALA, ALA, { oc: ['c', 'a'], topic: 'zenye alama', hints: H('Je, sentensi inauliza jambo au inaeleza jambo?', 'Swali moja, kiulizi kimoja; sentensi huanza kwa herufi kubwa.') }),
  ...one('kiulizi.umbo', C_ALA, ALA_UMBO, { oc: 'b', tag: 'umbo', hints: H('Kiulizi huwekwa mwishoni mwa swali.', 'Sentensi inayoeleza kwamba mtu aliuliza si swali.') }),

  ...trio('imla', C_IML, IML, { stem: 'Chagua neno lililoandikwa sahihi:', gapStem: 'Andika neno linalokosekana kwa tahajia sahihi:', oc: ['a', 'b', 'c'], thinOk: true, topic: 'za imla', hints: H('Tamka neno polepole, silabi moja moja.', 'Sikiliza sauti ya pua mwanzoni, na irabu zinazofuatana.') }),
  ...one('imla.tahajia', C_IML, IML_W, { oc: 'a', tag: 'tahajia', hints: H('Tamka neno polepole, silabi moja moja.', 'Kumbuka kibainishi cha ng\' na maneno yanayoandikwa pamoja.') }),

  ...one('uhariri.swali', C_HAR, HAR_Q, { oc: 'a', tag: 'swali', hints: H('Kuhariri ni kutafuta makosa na kuyasahihisha.', 'Kosa hupigwa mstari mmoja, si kufutwa kwa nguvu.') }),
  ...one('uhariri.hariri', C_HAR, HAR_E, { oc: 'b', tag: 'hariri', rung: 2, hints: H('Soma sentensi kwa sauti, neno kwa neno.', 'Angalia herufi kubwa mwanzoni na kikomo mwishoni.') }),
  ...duo('uhariri.kauli', C_HAR, HAR_S, { oc: ['a', 'b'], tag: 'kauli', topic: 'kuhusu kuhariri', hints: H('Mwandishi mzuri husoma maandishi yake tena.', 'Herufi kubwa mwanzoni, kikomo mwishoni.') }),

  ...trio('tahajia', C_TAH, TAH8, { stem: 'Chagua neno lililoandikwa sahihi:', gapStem: 'Andika neno linalokosekana kwa tahajia sahihi:', oc: ['a', 'b', 'b'], topic: 'kuhusu usalama barabarani', hints: H('Tamka neno polepole kwa Kiswahili sanifu.', 'Angalia r na l, sauti ya pua, na irabu mbili.') }),
  ...one('tahajia.sentensi', C_TAH, TAH8_S, { stem: 'Chagua sentensi sahihi.', oc: 'a', tag: 'sentensi', hints: H('Soma kila neno polepole.', 'Angalia r na l, sauti ya pua, na irabu mbili.') }),

  ...one('kifungu.mambo', C_KIF, KIF, { oc: 'a', tag: 'mambo', hints: H('Kifungu kina sentensi zinazoeleza kinachotokea.', 'Tumia wakati mmoja na maneno ya Kiswahili tu.') }),
  kw({ id: 'kifungu.panga', cs: C_KIF, oc: 'a', kind: 'order', form: 'steps', rung: 2, gen: order(KIF_ORD, { code: 'M2_INS_HALAFU_T9', why: 'Matukio ya kifungu hufuatana kwa mpangilio: la kwanza, kisha linalofuata.', hints: H('Tafuta sentensi inayoanza: inasema kilichotokea kwanza.', 'Neno "kisha" huja baadaye.') }) }),

  ...trio('maneno', C_MAN, MAN, { stem: 'Chagua neno lililoandikwa sahihi:', gapStem: 'Andika neno linalokosekana kwa tahajia sahihi:', oc: ['a', 'b', 'c'], topic: 'kuhusu hali ya anga', hints: H('Tamka neno polepole, silabi moja moja.', 'Sikiliza sauti ya pua mwanzoni, na irabu zinazofuatana.') }),
  ...one('maneno.tahajia', C_MAN, MAN_W, { oc: 'a', tag: 'tahajia', hints: H('Tamka neno polepole kwa Kiswahili sanifu.', 'Angalia r na l, sauti ya pua, na irabu mbili.') }),
];
