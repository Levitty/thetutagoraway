// ============================================================================
// KISWAHILI GRADE 3, SARUFI (Themes 1 to 10): yeye na wao, umoja na wingi, yule na wale, -ake na -ao, -eupe -eusi -ekundu,
// ukanushaji wa nafsi ya tatu, hili na haya, juu ya ndani ya mbele ya, vinyume vya vitendo. DRAFT families, all off for children.
// Written offline by Claude (19 Nov 2026), no model call. Original short sentences for eight-year-olds, Kenyan names, home and
// school. Every wrong answer names the library misconception behind it (curriculum/kiswahili/g3.json, codes M3_...).
// A native Kiswahili speaker must check every item: docs/qa/kiswahili-g3-review-2026-11-19.md.
// ============================================================================
import { H, trio, duo, one } from './kiswahili_g3_lib.js';
import { closedPool } from './gap_cue.js';   // a frame with one right answer stays typed (blind review, 28 Nov 2026)

// ---------------------------------------------------------------- T1 yeye na wao
const C_NAF = 'SARUFI.T1_MATUMIZI_YA_YEYE_NA_.NAFSI';
const NAF = [
  ['Amina ni msichana. ___ anapika chakula.', 'Yeye', ['Wao', 'M3_SAR_GENDER_T1'], ['Wewe', 'M3_SAR_PERSON_T1'], ['Mimi', 'M3_SAR_PERSON_T1'], 'Amina ni mtu mmoja. Tunamtaja kwa "yeye", awe msichana au mvulana.'],
  ['Juma na Ali ni marafiki. ___ wanacheza mpira.', 'Wao', ['Yeye', 'M3_SAR_NUMBER_T1'], ['Sisi', 'M3_SAR_PERSON_T1'], ['Wewe', 'M3_SAR_PERSON_T1'], 'Juma na Ali ni watu wawili. Tunawataja kwa "wao".'],
  ['Babu yuko shambani. ___ analima mahindi.', 'Yeye', ['Wao', 'M3_SAR_NUMBER_T1'], ['Wewe', 'M3_SAR_PERSON_T1'], ['Sisi', 'M3_SAR_PERSON_T1'], 'Babu ni mtu mmoja, kwa hiyo tunasema "yeye".'],
  ['Wanafunzi wamefika shuleni. ___ wanaimba wimbo.', 'Wao', ['Yeye', 'M3_SAR_NUMBER_T1'], ['Mimi', 'M3_SAR_PERSON_T1'], ['Wewe', 'M3_SAR_PERSON_T1'], 'Wanafunzi ni wengi, kwa hiyo tunasema "wao".'],
  ['Wanjiru ni dada yangu. ___ anasoma kitabu.', 'Yeye', ['Wao', 'M3_SAR_GENDER_T1'], ['Sisi', 'M3_SAR_PERSON_T1'], ['Wewe', 'M3_SAR_PERSON_T1'], 'Wanjiru ni mtu mmoja. "Yeye" ni la msichana na la mvulana pia.'],
  ['Mama na baba wako sokoni. ___ wananunua nyanya.', 'Wao', ['Yeye', 'M3_SAR_NUMBER_T1'], ['Sisi', 'M3_SAR_PERSON_T1'], ['Mimi', 'M3_SAR_PERSON_T1'], 'Mama na baba ni watu wawili: "wao".'],
];
const NAF_VERB = [
  ['Wao ___ mpira uwanjani.', 'wanacheza', ['anacheza', 'M3_SAR_PREFIX_T1'], ['ninacheza', 'M3_SAR_PREFIX_T1'], ['unacheza', 'M3_SAR_PREFIX_T1'], 'Wao ni wengi, kwa hiyo kitenzi kinaanza na wa-: wanacheza.'],
  ['Yeye ___ maji kisimani.', 'anachota', ['wanachota', 'M3_SAR_PREFIX_T1'], ['tunachota', 'M3_SAR_PREFIX_T1'], ['ninachota', 'M3_SAR_PREFIX_T1'], 'Yeye ni mtu mmoja, kwa hiyo kitenzi kinaanza na a-: anachota.'],
  ['Wao ___ chakula mezani.', 'wanakula', ['anakula', 'M3_SAR_PREFIX_T1'], ['tunakula', 'M3_SAR_PREFIX_T1'], ['unakula', 'M3_SAR_PREFIX_T1'], 'Wao huenda na wa-: wanakula.'],
  ['Yeye ___ shuleni kila siku.', 'anaenda', ['wanaenda', 'M3_SAR_PREFIX_T1'], ['ninaenda', 'M3_SAR_PREFIX_T1'], ['mnaenda', 'M3_SAR_PREFIX_T1'], 'Yeye huenda na a-: anaenda.'],
  ['Wao ___ wimbo wa taifa.', 'wanaimba', ['anaimba', 'M3_SAR_PREFIX_T1'], ['ninaimba', 'M3_SAR_PREFIX_T1'], ['unaimba', 'M3_SAR_PREFIX_T1'], 'Wao huenda na wa-: wanaimba.'],
  ['Yeye ___ barua kwa bibi.', 'anaandika', ['wanaandika', 'M3_SAR_PREFIX_T1'], ['tunaandika', 'M3_SAR_PREFIX_T1'], ['ninaandika', 'M3_SAR_PREFIX_T1'], 'Yeye huenda na a-: anaandika.'],
  ['Yeye ___ ng\'ombe malishoni.', 'anachunga', ['wanachunga', 'M3_SAR_PREFIX_T1'], ['tunachunga', 'M3_SAR_PREFIX_T1'], ['unachunga', 'M3_SAR_PREFIX_T1'], 'Yeye huenda na a-: anachunga.'],
];

// ---------------------------------------------------------------- T2 umoja na wingi wa sentensi
const C_UW2 = 'SARUFI.T2_UMOJA_NA_WINGI_WA_SE.UMOJA_WINGI';
const UW2 = [
  ['Wingi wa "Kiatu kimechafuka." ni upi?', 'Viatu vimechafuka.', ['Wiatu wamechafuka.', 'M3_SAR_WRONGCLASS_T2'], ['Viatu kimechafuka.', 'M3_SAR_AGREE_T2'], ['Viatu wamechafuka.', 'M3_SAR_WRONGCLASS_T2'], 'Kiatu - viatu, na kime- - vime-: Viatu vimechafuka.'],
  ['Wingi wa "Mti umeanguka." ni upi?', 'Miti imeanguka.', ['Miti umeanguka.', 'M3_SAR_AGREE_T2'], ['Mamiti yameanguka.', 'M3_SAR_WRONGCLASS_T2'], ['Viti vimeanguka.', 'M3_SAR_WRONGCLASS_T2'], 'Mti - miti, na ume- - ime-: Miti imeanguka.'],
  ['Wingi wa "Mtoto analala." ni upi?', 'Watoto wanalala.', ['Watoto analala.', 'M3_SAR_AGREE_T2'], ['Vitoto vinalala.', 'M3_SAR_WRONGCLASS_T2'], ['Mitoto inalala.', 'M3_SAR_WRONGCLASS_T2'], 'Mtoto - watoto, na a- - wa-: Watoto wanalala.'],
  ['Wingi wa "Ng\'ombe anakula nyasi." ni upi?', 'Ng\'ombe wanakula nyasi.', ['Mang\'ombe wanakula nyasi.', 'M3_SAR_NCLASS_T2'], ['Ving\'ombe vinakula nyasi.', 'M3_SAR_WRONGCLASS_T2'], ['Ng\'ombe anakula nyasi.', 'M3_SAR_AGREE_T2'], 'Neno ng\'ombe halibadiliki, lakini kitenzi kinabadilika: wanakula.'],
  ['Wingi wa "Jembe limevunjika." ni upi?', 'Majembe yamevunjika.', ['Majembe limevunjika.', 'M3_SAR_AGREE_T2'], ['Wajembe wamevunjika.', 'M3_SAR_WRONGCLASS_T2'], ['Vijembe vimevunjika.', 'M3_SAR_WRONGCLASS_T2'], 'Jembe - majembe, na lime- - yame-: Majembe yamevunjika.'],
  ['Wingi wa "Kikombe kimejaa maji." ni upi?', 'Vikombe vimejaa maji.', ['Vikombe kimejaa maji.', 'M3_SAR_AGREE_T2'], ['Wakombe wamejaa maji.', 'M3_SAR_WRONGCLASS_T2'], ['Makombe yamejaa maji.', 'M3_SAR_WRONGCLASS_T2'], 'Kikombe - vikombe, na kime- - vime-.'],
  ['Wingi wa "Nyumba imejengwa." ni upi?', 'Nyumba zimejengwa.', ['Manyumba yamejengwa.', 'M3_SAR_NCLASS_T2'], ['Nyumba imejengwa.', 'M3_SAR_AGREE_T2'], ['Vinyumba vimejengwa.', 'M3_SAR_WRONGCLASS_T2'], 'Neno nyumba halibadiliki; ime- inakuwa zime-: Nyumba zimejengwa.'],
  ['Wingi wa "kitabu kimoja" ni upi?', 'vitabu viwili', ['kitabu viwili', 'M3_SAR_NUMWORD_T2'], ['kitabu mbili', 'M3_SAR_NUMWORD_T2'], ['watabu wawili', 'M3_SAR_WRONGCLASS_T2'], 'Neno kitabu pia hubadilika: vitabu viwili.'],
];
const UW2_ID = [
  ['Ni sentensi ipi iko katika umoja?', 'Mti umeota.', ['Miti imeota.', 'M3_SAR_REVERSE_T2'], ['Vitabu vimeanguka.', 'M3_SAR_REVERSE_T2'], ['Watoto wanacheza.', 'M3_SAR_REVERSE_T2'], 'Mti ni mmoja. Miti, vitabu na watoto ni vingi.'],
  ['Ni sentensi ipi inataja vitu vingi?', 'Vitabu viko mezani.', ['Kitabu kiko mezani.', 'M3_SAR_REVERSE_T2'], ['Mtoto yuko darasani.', 'M3_SAR_REVERSE_T2'], ['Jembe liko shambani.', 'M3_SAR_REVERSE_T2'], 'Vitabu ni vingi. Kitabu, mtoto na jembe ni kimoja kimoja.'],
  ['Ni sentensi ipi inataja kitu kimoja tu?', 'Kiatu kimechafuka.', ['Viatu vimechafuka.', 'M3_SAR_REVERSE_T2'], ['Majembe yamevunjika.', 'M3_SAR_REVERSE_T2'], ['Walimu wanafundisha.', 'M3_SAR_REVERSE_T2'], 'Kiatu ni kimoja. Viatu, majembe na walimu ni wingi.'],
  ['Sentensi ipi iko katika wingi?', 'Miti imeanguka.', ['Mti umeanguka.', 'M3_SAR_REVERSE_T2'], ['Kikombe kimejaa.', 'M3_SAR_REVERSE_T2'], ['Yai limevunjika.', 'M3_SAR_REVERSE_T2'], 'Miti ni mingi. Mti, kikombe na yai ni kimoja kimoja.'],
  ['Sentensi ipi inamtaja mtu mmoja tu?', 'Mtoto analala.', ['Watoto wanalala.', 'M3_SAR_REVERSE_T2'], ['Miti imeota.', 'M3_SAR_REVERSE_T2'], ['Vikombe vimejaa.', 'M3_SAR_REVERSE_T2'], 'Mtoto ni mmoja. Watoto, miti na vikombe ni wingi.'],
];

// ---------------------------------------------------------------- T3 yule na wale (huyu, hawa, kile)
const C_ONY3 = 'SARUFI.T3_MATUMIZI_YA_MANENO_Y.VIONYESHI';
const ONY3 = [
  ['Mwalimu ___ aliye mbali anafundisha.', 'yule', ['hii', 'M3_SAR_HII_T3'], ['huyu', 'M3_SAR_DIST_T3'], ['wale', 'M3_SAR_NUMDEM_T3'], 'Mwalimu ni mmoja na yuko mbali: mwalimu yule.'],
  ['Watoto ___ walio mbali wanacheza.', 'wale', ['yule', 'M3_SAR_NUMDEM_T3'], ['hawa', 'M3_SAR_DIST_T3'], ['hii', 'M3_SAR_HII_T3'], 'Watoto ni wengi na wako mbali: watoto wale.'],
  ['Mtoto ___ aliye karibu nami ni rafiki yangu.', 'huyu', ['yule', 'M3_SAR_DIST_T3'], ['hawa', 'M3_SAR_NUMDEM_T3'], ['hii', 'M3_SAR_HII_T3'], 'Mtoto ni mmoja na yuko karibu: mtoto huyu.'],
  ['Kiti ___ kilicho mbali ni kizuri.', 'kile', ['yule', 'M3_SAR_CLASSDEM_T3'], ['hii', 'M3_SAR_HII_T3'], ['wale', 'M3_SAR_NUMDEM_T3'], 'Kiti ni kitu cha ngeli ya KI-VI, na kiko mbali: kiti kile.'],
  ['Wanafunzi ___ walio karibu nami ni wenzangu.', 'hawa', ['wale', 'M3_SAR_DIST_T3'], ['huyu', 'M3_SAR_NUMDEM_T3'], ['hii', 'M3_SAR_HII_T3'], 'Wanafunzi ni wengi na wako karibu: wanafunzi hawa.'],
  ['Mkulima ___ aliye mbali shambani ni babu yangu.', 'yule', ['huyu', 'M3_SAR_DIST_T3'], ['wale', 'M3_SAR_NUMDEM_T3'], ['hii', 'M3_SAR_HII_T3'], 'Mkulima ni mmoja na yuko mbali: mkulima yule.'],
  ['Wazee ___ walio mbali wanazungumza.', 'wale', ['yule', 'M3_SAR_NUMDEM_T3'], ['hawa', 'M3_SAR_DIST_T3'], ['hii', 'M3_SAR_HII_T3'], 'Wazee ni wengi na wako mbali: wazee wale.'],
];

// ---------------------------------------------------------------- T4 umoja na wingi (kazi mbalimbali)
const C_UW4 = 'SARUFI.T4_UMOJA_NA_WINGI_WA_SE.UMOJA_WINGI';
const UW4 = [
  ['Walimu ___ wanafunzi darasani.', 'wanafundisha', ['anafundisha', 'M3_SAR_AGREE_T4'], ['inafundisha', 'M3_SAR_WRONGCLASS_T4'], ['yanafundisha', 'M3_SAR_WRONGCLASS_T4'], 'Walimu ni watu wengi: wanafundisha.'],
  ['Madaktari ___ wagonjwa hospitalini.', 'wanatibu', ['anatibu', 'M3_SAR_AGREE_T4'], ['yanatibu', 'M3_SAR_WRONGCLASS_T4'], ['vinatibu', 'M3_SAR_WRONGCLASS_T4'], 'Madaktari ni watu, kwa hiyo kitenzi ni wanatibu, si yanatibu.'],
  ['Wapishi ___ chakula jikoni.', 'wanapika', ['anapika', 'M3_SAR_AGREE_T4'], ['vinapika', 'M3_SAR_WRONGCLASS_T4'], ['inapika', 'M3_SAR_WRONGCLASS_T4'], 'Wapishi ni watu wengi: wanapika.'],
  ['Meno yangu ___ sana leo.', 'yanauma', ['linauma', 'M3_SAR_AGREE_T4'], ['wanauma', 'M3_SAR_WRONGCLASS_T4'], ['vinauma', 'M3_SAR_WRONGCLASS_T4'], 'Meno ni wingi wa jino: jino linauma, meno yanauma.'],
  ['Wakulima ___ mahindi shambani.', 'wanavuna', ['anavuna', 'M3_SAR_AGREE_T4'], ['yanavuna', 'M3_SAR_WRONGCLASS_T4'], ['inavuna', 'M3_SAR_WRONGCLASS_T4'], 'Wakulima ni watu wengi: wanavuna.'],
  ['Madereva ___ magari barabarani.', 'wanaendesha', ['anaendesha', 'M3_SAR_AGREE_T4'], ['yanaendesha', 'M3_SAR_WRONGCLASS_T4'], ['vinaendesha', 'M3_SAR_WRONGCLASS_T4'], 'Madereva ni watu: wanaendesha.'],
];
const UW4_BADILI = [
  ['Wingi wa "Mwalimu anafundisha." ni upi?', 'Walimu wanafundisha.', ['Mialimu inafundisha.', 'M3_SAR_WRONGCLASS_T4'], ['Walimu anafundisha.', 'M3_SAR_AGREE_T4'], ['Mwalimu wanafundisha.', 'M3_SAR_AGREE_T4'], 'Mwalimu - walimu, na a- - wa-: Walimu wanafundisha.'],
  ['Wingi wa "Jino linauma." ni upi?', 'Meno yanauma.', ['Majino yanauma.', 'M3_SAR_NCLASS_T4'], ['Meno linauma.', 'M3_SAR_AGREE_T4'], ['Majino linauma.', 'M3_SAR_NCLASS_T4'], 'Jino - meno ni neno lisilofuata kawaida: Meno yanauma.'],
  ['Wingi wa "mpishi mmoja" ni upi?', 'wapishi wawili', ['mpishi wawili', 'M3_SAR_NUMWORD_T4'], ['wapishi mmoja', 'M3_SAR_NUMWORD_T4'], ['mipishi miwili', 'M3_SAR_WRONGCLASS_T4'], 'Mpishi - wapishi: wapishi wawili.'],
  ['Wingi wa "Daktari anatibu mgonjwa." ni upi?', 'Madaktari wanatibu wagonjwa.', ['Madaktari anatibu wagonjwa.', 'M3_SAR_AGREE_T4'], ['Wadaktari wanatibu wagonjwa.', 'M3_SAR_WRONGCLASS_T4'], ['Daktari wanatibu wagonjwa.', 'M3_SAR_AGREE_T4'], 'Daktari - madaktari, mgonjwa - wagonjwa, a- - wa-.'],
  ['Umoja wa "Wakulima wanalima." ni upi?', 'Mkulima analima.', ['Mkulima wanalima.', 'M3_SAR_AGREE_T4'], ['Kikulima kinalima.', 'M3_SAR_WRONGCLASS_T4'], ['Wakulima analima.', 'M3_SAR_AGREE_T4'], 'Wakulima - mkulima, na wa- - a-: Mkulima analima.'],
  ['Wingi wa "Fundi anajenga nyumba." ni upi?', 'Mafundi wanajenga nyumba.', ['Mafundi anajenga nyumba.', 'M3_SAR_AGREE_T4'], ['Wafundi wanajenga nyumba.', 'M3_SAR_WRONGCLASS_T4'], ['Mafundi wanajenga manyumba.', 'M3_SAR_NCLASS_T4'], 'Fundi - mafundi; neno nyumba halibadiliki.'],
];

// ---------------------------------------------------------------- T5 -ake na -ao
const C_MIL = 'SARUFI.T5_MATUMIZI_YA_AKE_NA_A.VIMILIKISHI';
const MIL = [
  ['Juma ana kiti. Kiti ___ kimevunjika.', 'chake', ['yake', 'M3_SAR_CONCPOSS_T5'], ['vyake', 'M3_SAR_NUMPOSS_T5'], ['chao', 'M3_SAR_OWNER_T5'], 'Kiti ni cha ngeli ya KI-VI na mwenyewe ni mmoja: kiti chake.'],
  ['Juma ana viatu vipya. Viatu ___ ni vyeusi.', 'vyake', ['chake', 'M3_SAR_NUMPOSS_T5'], ['yake', 'M3_SAR_CONCPOSS_T5'], ['vyao', 'M3_SAR_OWNER_T5'], 'Viatu ni vingi na mwenyewe ni mmoja: viatu vyake.'],
  ['Watoto wana mpira. Ni mpira ___.', 'wao', ['wake', 'M3_SAR_OWNER_T5'], ['yao', 'M3_SAR_CONCPOSS_T5'], ['chao', 'M3_SAR_CONCPOSS_T5'], 'Wenye mpira ni wengi: mpira wao.'],
  ['Amina ana kalamu. Kalamu ___ ni nyekundu.', 'yake', ['chake', 'M3_SAR_CONCPOSS_T5'], ['yao', 'M3_SAR_OWNER_T5'], ['vyake', 'M3_SAR_CONCPOSS_T5'], 'Kalamu moja ya Amina: kalamu yake.'],
  ['Wanafunzi wana vitabu. Vitabu ___ viko mezani.', 'vyao', ['vyake', 'M3_SAR_OWNER_T5'], ['chao', 'M3_SAR_NUMPOSS_T5'], ['yao', 'M3_SAR_CONCPOSS_T5'], 'Wenye vitabu ni wengi na vitabu ni vingi: vitabu vyao.'],
  ['Mama ana kikapu. Kikapu ___ kimejaa matunda.', 'chake', ['yake', 'M3_SAR_CONCPOSS_T5'], ['chao', 'M3_SAR_OWNER_T5'], ['vyake', 'M3_SAR_NUMPOSS_T5'], 'Kikapu ni kimoja cha mama: kikapu chake.'],
  ['Wazazi wangu wana nyumba. Nyumba ___ ni nzuri.', 'yao', ['yake', 'M3_SAR_OWNER_T5'], ['chao', 'M3_SAR_CONCPOSS_T5'], ['wao', 'M3_SAR_CONCPOSS_T5'], 'Wenye nyumba ni wawili: nyumba yao.'],
];
const MIL_S = [
  ['', 'Kofia yake ni nyeupe.', ['Yake kofia ni nyeupe.', 'M3_SAR_ORDERPOSS_T5'], ['Kofia chake ni nyeupe.', 'M3_SAR_CONCPOSS_T5'], ['Kofia vyake ni nyeupe.', 'M3_SAR_NUMPOSS_T5'], 'Nomino huja kwanza, kisha kimilikishi: kofia yake.'],
  ['', 'Vitabu vyao ni vipya.', ['Vyao vitabu ni vipya.', 'M3_SAR_ORDERPOSS_T5'], ['Vitabu chao ni vipya.', 'M3_SAR_NUMPOSS_T5'], ['Vitabu yao ni vipya.', 'M3_SAR_CONCPOSS_T5'], 'Vitabu kwanza, kisha vyao.'],
  ['', 'Kiti chake kimevunjika.', ['Chake kiti kimevunjika.', 'M3_SAR_ORDERPOSS_T5'], ['Kiti yake kimevunjika.', 'M3_SAR_CONCPOSS_T5'], ['Kiti vyake kimevunjika.', 'M3_SAR_NUMPOSS_T5'], 'Kiti kwanza, kisha chake.'],
  ['', 'Mpira wake umepotea.', ['Wake mpira umepotea.', 'M3_SAR_ORDERPOSS_T5'], ['Mpira chake umepotea.', 'M3_SAR_CONCPOSS_T5'], ['Mpira yake umepotea.', 'M3_SAR_CONCPOSS_T5'], 'Mpira kwanza, kisha wake.'],
  ['', 'Kalamu yake ni ndefu.', ['Yake kalamu ni ndefu.', 'M3_SAR_ORDERPOSS_T5'], ['Kalamu chake ni ndefu.', 'M3_SAR_CONCPOSS_T5'], ['Kalamu vyake ni ndefu.', 'M3_SAR_NUMPOSS_T5'], 'Kalamu kwanza, kisha yake.'],
  ['', 'Viatu vyao ni vyeusi.', ['Vyao viatu ni vyeusi.', 'M3_SAR_ORDERPOSS_T5'], ['Viatu chao ni vyeusi.', 'M3_SAR_NUMPOSS_T5'], ['Viatu wao ni vyeusi.', 'M3_SAR_CONCPOSS_T5'], 'Viatu kwanza, kisha vyao.'],
];

// ---------------------------------------------------------------- T6 -eupe, -eusi, -ekundu
const C_RAN = 'SARUFI.T6_MATUMIZI_YA_EUPE_EUS.VIVUMISHI';
const RAN = [
  ['Mama amenunua kiti ___ (-eupe).', 'cheupe', ['kieupe', 'M3_SAR_VOWELADJ_T6'], ['mweupe', 'M3_SAR_CONCADJ_T6'], ['nyeupe', 'M3_SAR_CONCADJ_T6'], 'Kiti ni cha ngeli ya KI-VI: ki- na -eupe hufanya cheupe.'],
  ['Dada amevaa nguo ___ (-eusi).', 'nyeusi', ['mweusi', 'M3_SAR_NADJ_T6'], ['eusi', 'M3_SAR_VOWELADJ_T6'], ['cheusi', 'M3_SAR_CONCADJ_T6'], 'Nguo ni ya ngeli ya N: nguo nyeusi.'],
  ['Juma ana kikombe ___ (-ekundu).', 'chekundu', ['mwekundu', 'M3_SAR_CONCADJ_T6'], ['kiekundu', 'M3_SAR_VOWELADJ_T6'], ['nyekundu', 'M3_SAR_CONCADJ_T6'], 'Kikombe ni cha ngeli ya KI-VI: kikombe chekundu.'],
  ['Mwalimu ana mifuko ___ (-eusi).', 'myeusi', ['mweusi', 'M3_SAR_PLADJ_T6'], ['mieusi', 'M3_SAR_VOWELADJ_T6'], ['nyeusi', 'M3_SAR_CONCADJ_T6'], 'Mifuko ni wingi wa mfuko: mifuko myeusi.'],
  ['Kuku ametaga mayai ___ (-eupe).', 'meupe', ['jeupe', 'M3_SAR_PLADJ_T6'], ['maeupe', 'M3_SAR_VOWELADJ_T6'], ['mweupe', 'M3_SAR_CONCADJ_T6'], 'Mayai ni wingi wa yai: yai jeupe, mayai meupe.'],
  ['Baba amenunua viatu ___ (-eusi).', 'vyeusi', ['cheusi', 'M3_SAR_PLADJ_T6'], ['vieusi', 'M3_SAR_VOWELADJ_T6'], ['mweusi', 'M3_SAR_CONCADJ_T6'], 'Viatu ni vingi: viatu vyeusi.'],
  ['Bendera yetu ina rangi ___ (-ekundu).', 'nyekundu', ['mwekundu', 'M3_SAR_NADJ_T6'], ['ekundu', 'M3_SAR_VOWELADJ_T6'], ['chekundu', 'M3_SAR_CONCADJ_T6'], 'Rangi ni ya ngeli ya N: rangi nyekundu.'],
];
const RAN_S = [
  ['', 'Nina karatasi nyeupe.', ['Nina nyeupe karatasi.', 'M3_SAR_ORDERADJ_T6'], ['Nina karatasi mweupe.', 'M3_SAR_NADJ_T6'], ['Nina karatasi eupe.', 'M3_SAR_VOWELADJ_T6'], 'Nomino kwanza, kisha rangi: karatasi nyeupe.'],
  ['', 'Kiti cheusi kiko darasani.', ['Cheusi kiti kiko darasani.', 'M3_SAR_ORDERADJ_T6'], ['Kiti kieusi kiko darasani.', 'M3_SAR_VOWELADJ_T6'], ['Kiti mweusi kiko darasani.', 'M3_SAR_CONCADJ_T6'], 'Kiti kwanza, kisha cheusi.'],
  ['', 'Viatu vyekundu ni vipya.', ['Vyekundu viatu ni vipya.', 'M3_SAR_ORDERADJ_T6'], ['Viatu chekundu ni vipya.', 'M3_SAR_PLADJ_T6'], ['Viatu viekundu ni vipya.', 'M3_SAR_VOWELADJ_T6'], 'Viatu ni vingi: viatu vyekundu.'],
  ['', 'Nguo nyeupe imekauka.', ['Nyeupe nguo imekauka.', 'M3_SAR_ORDERADJ_T6'], ['Nguo mweupe imekauka.', 'M3_SAR_NADJ_T6'], ['Nguo cheupe imekauka.', 'M3_SAR_CONCADJ_T6'], 'Nguo ni ya ngeli ya N: nguo nyeupe.'],
  ['', 'Mifuko myeusi imejaa.', ['Myeusi mifuko imejaa.', 'M3_SAR_ORDERADJ_T6'], ['Mifuko mweusi imejaa.', 'M3_SAR_PLADJ_T6'], ['Mifuko mieusi imejaa.', 'M3_SAR_VOWELADJ_T6'], 'Mifuko ni mingi: mifuko myeusi.'],
];

// ---------------------------------------------------------------- T7 ukanushaji wa nafsi ya tatu
const C_KAN = 'SARUFI.T7_UKANUSHAJI_WA_NAFSI_.UKANUSHAJI';
const KAN_GAP = [
  ['Juma ni mgonjwa, kwa hiyo ___ shuleni leo.', 'haendi', ['haenda', 'M3_SAR_FINALA_T7'], ['hanaendi', 'M3_SAR_KEEPNA_T7'], ['hawaendi', 'M3_SAR_PERSNEG_T7'], 'Anaenda - haendi: ha- mwanzoni, -i mwishoni, bila -na-.'],
  ['Duka limefungwa. Muuzaji ___ sukari leo.', 'hauzi', ['hauza', 'M3_SAR_FINALA_T7'], ['hanauzi', 'M3_SAR_KEEPNA_T7'], ['hawauzi', 'M3_SAR_PERSNEG_T7'], 'Anauza - hauzi.'],
  ['Mama yuko safarini, kwa hiyo ___ chakula leo.', 'hapiki', ['hapika', 'M3_SAR_FINALA_T7'], ['hanapiki', 'M3_SAR_KEEPNA_T7'], ['hawapiki', 'M3_SAR_PERSNEG_T7'], 'Anapika - hapiki.'],
  ['Wakulima wamechoka, kwa hiyo ___ leo.', 'hawalimi', ['hawalima', 'M3_SAR_FINALA_T7'], ['hawanalimi', 'M3_SAR_KEEPNA_T7'], ['halimi', 'M3_SAR_PERSNEG_T7'], 'Wanalima - hawalimi: wao huanza na hawa-.'],
  ['Mtoto amelala, kwa hiyo ___ sasa.', 'hachezi', ['hacheza', 'M3_SAR_FINALA_T7'], ['hanachezi', 'M3_SAR_KEEPNA_T7'], ['hawachezi', 'M3_SAR_PERSNEG_T7'], 'Anacheza - hachezi.'],
  ['Wageni wameshiba, kwa hiyo ___ wali tena.', 'hawali', ['hawala', 'M3_SAR_FINALA_T7'], ['hawanali', 'M3_SAR_KEEPNA_T7'], ['hali', 'M3_SAR_PERSNEG_T7'], 'Wanakula - hawali.'],
];
const KAN_S = [
  ['Kanusha: "Yeye anauza sukari."', 'Yeye hauzi sukari.', ['Yeye hauza sukari.', 'M3_SAR_FINALA_T7'], ['Yeye hanauzi sukari.', 'M3_SAR_KEEPNA_T7'], ['Yeye si anauza sukari.', 'M3_SAR_SIPLUS_T7'], 'Anauza - hauzi: ha- mwanzoni na -i mwishoni.'],
  ['Kanusha: "Yeye ananunua mkate."', 'Yeye hanunui mkate.', ['Yeye hanunua mkate.', 'M3_SAR_FINALA_T7'], ['Yeye hananunui mkate.', 'M3_SAR_KEEPNA_T7'], ['Yeye si ananunua mkate.', 'M3_SAR_SIPLUS_T7'], 'Ananunua - hanunui.'],
  ['Kanusha: "Wao wanauza maziwa."', 'Wao hawauzi maziwa.', ['Wao hauzi maziwa.', 'M3_SAR_PERSNEG_T7'], ['Wao hawauza maziwa.', 'M3_SAR_FINALA_T7'], ['Wao hawanauzi maziwa.', 'M3_SAR_KEEPNA_T7'], 'Wanauza - hawauzi.'],
  ['Kanusha: "Muuzaji anafungua duka."', 'Muuzaji hafungui duka.', ['Muuzaji si anafungua duka.', 'M3_SAR_SIPLUS_T7'], ['Muuzaji hafungua duka.', 'M3_SAR_FINALA_T7'], ['Muuzaji hanafungui duka.', 'M3_SAR_KEEPNA_T7'], 'Anafungua - hafungui.'],
  ['Kanusha: "Wateja wanapanga foleni."', 'Wateja hawapangi foleni.', ['Wateja hapangi foleni.', 'M3_SAR_PERSNEG_T7'], ['Wateja hawapanga foleni.', 'M3_SAR_FINALA_T7'], ['Wateja si wanapanga foleni.', 'M3_SAR_SIPLUS_T7'], 'Wanapanga - hawapangi.'],
  ['Kanusha: "Watoto wanacheza nje."', 'Watoto hawachezi nje.', ['Watoto hachezi nje.', 'M3_SAR_PERSNEG_T7'], ['Watoto hawacheza nje.', 'M3_SAR_FINALA_T7'], ['Watoto hawanachezi nje.', 'M3_SAR_KEEPNA_T7'], 'Wanacheza - hawachezi.'],
];

// ---------------------------------------------------------------- T8 hili na haya
const C_ONY8 = 'SARUFI.T8_MATUMIZI_YA_MANENO_H.VIONYESHI';
const ONY8 = [
  ['Yai ___ ni bovu.', 'hili', ['huyu', 'M3_SAR_CLASSDEM_T8'], ['hii', 'M3_SAR_HII_T8'], ['haya', 'M3_SAR_NUMDEM_T8'], 'Yai ni la ngeli ya LI-YA: yai hili.'],
  ['Mayai ___ ni mabovu.', 'haya', ['hili', 'M3_SAR_NUMDEM_T8'], ['hii', 'M3_SAR_HII_T8'], ['hawa', 'M3_SAR_CLASSDEM_T8'], 'Mayai ni mengi: mayai haya.'],
  ['Jani ___ ni la kijani.', 'hili', ['hii', 'M3_SAR_HII_T8'], ['huyu', 'M3_SAR_CLASSDEM_T8'], ['haya', 'M3_SAR_NUMDEM_T8'], 'Jani ni moja: jani hili.'],
  ['Macho ___ yanaona vizuri.', 'haya', ['hili', 'M3_SAR_NUMDEM_T8'], ['hii', 'M3_SAR_HII_T8'], ['hawa', 'M3_SAR_CLASSDEM_T8'], 'Macho ni wingi wa jicho: macho haya.'],
  ['Embe ___ limeiva.', 'hili', ['hii', 'M3_SAR_HII_T8'], ['huyu', 'M3_SAR_CLASSDEM_T8'], ['haya', 'M3_SAR_NUMDEM_T8'], 'Embe ni la ngeli ya LI-YA: embe hili.'],
  ['Jembe ___ ni la babu.', 'hili', ['hii', 'M3_SAR_HII_T8'], ['huyu', 'M3_SAR_CLASSDEM_T8'], ['haya', 'M3_SAR_NUMDEM_T8'], 'Jembe ni moja: jembe hili.'],
  ['Majani ___ yamekauka.', 'haya', ['hili', 'M3_SAR_NUMDEM_T8'], ['hii', 'M3_SAR_HII_T8'], ['hawa', 'M3_SAR_CLASSDEM_T8'], 'Majani ni mengi: majani haya.'],
];
const ONY8_W = [
  ['Wingi wa "jicho hili" ni upi?', 'macho haya', ['majicho haya', 'M3_SAR_NCLASS_T8'], ['macho hili', 'M3_SAR_NUMDEM_T8'], ['majicho hili', 'M3_SAR_NCLASS_T8'], 'Jicho - macho, na hili - haya: macho haya.'],
  ['Wingi wa "yai hili" ni upi?', 'mayai haya', ['mayai hili', 'M3_SAR_NUMDEM_T8'], ['mayai hii', 'M3_SAR_HII_T8'], ['mayai hawa', 'M3_SAR_CLASSDEM_T8'], 'Yai - mayai, na hili - haya.'],
  ['Wingi wa "jino hili" ni upi?', 'meno haya', ['majino haya', 'M3_SAR_NCLASS_T8'], ['meno hili', 'M3_SAR_NUMDEM_T8'], ['majino hili', 'M3_SAR_NCLASS_T8'], 'Jino - meno, na hili - haya.'],
  ['Wingi wa "jiwe hili" ni upi?', 'mawe haya', ['majiwe haya', 'M3_SAR_NCLASS_T8'], ['mawe hili', 'M3_SAR_NUMDEM_T8'], ['mawe hii', 'M3_SAR_HII_T8'], 'Jiwe - mawe, na hili - haya.'],
  ['Umoja wa "matunda haya" ni upi?', 'tunda hili', ['tunda haya', 'M3_SAR_NUMDEM_T8'], ['tunda hii', 'M3_SAR_HII_T8'], ['matunda hili', 'M3_SAR_NUMDEM_T8'], 'Matunda - tunda, na haya - hili.'],
];

// ---------------------------------------------------------------- T9 juu ya, ndani ya, mbele ya
const C_HUS = 'SARUFI.T9_YA_JUU_YA.VIHUSISHI';
// A wrong place word: look again where this item's own thing is (the map's line spoke of a ball no item has; blind review).
const HUS = [
  ['Maziwa yamo ___ ya chupa.', 'ndani', ['juu', 'M3_SAR_SWAPPOS_T9', 'Angalia tena maziwa yalipo.'], ['mbele', 'M3_SAR_SWAPPOS_T9', 'Angalia tena maziwa yalipo.'], ['nje', 'M3_SAR_SWAPPOS_T9', 'Angalia tena maziwa yalipo.'], 'Maziwa yamejazwa katika chupa: yamo ndani ya chupa.'],
  ['Ndege ameketi ___ ya paa la nyumba.', 'juu', ['ndani', 'M3_SAR_SWAPPOS_T9', 'Angalia tena ndege alipo.'], ['chini', 'M3_SAR_SWAPPOS_T9', 'Angalia tena ndege alipo.'], ['mbele', 'M3_SAR_SWAPPOS_T9', 'Angalia tena ndege alipo.'], 'Paa ni sehemu ya juu ya nyumba. Ndege ameketi juu yake.'],
  ['Kofia iko ___ ya kichwa cha babu.', 'juu', ['ndani', 'M3_SAR_SWAPPOS_T9', 'Angalia tena kofia ilipo.'], ['chini', 'M3_SAR_SWAPPOS_T9', 'Angalia tena kofia ilipo.'], ['nyuma', 'M3_SAR_SWAPPOS_T9', 'Angalia tena kofia ilipo.'], 'Kofia huvaliwa juu ya kichwa.'],
  ['Mwalimu anasimama ___ ya darasa ili wanafunzi wote wamwone.', 'mbele', ['nyuma', 'M3_SAR_SWAPPOS_T9', 'Angalia tena mwalimu alipo.'], ['chini', 'M3_SAR_SWAPPOS_T9', 'Angalia tena mwalimu alipo.'], ['juu', 'M3_SAR_SWAPPOS_T9', 'Angalia tena mwalimu alipo.'], 'Wanafunzi humwona mwalimu akiwa mbele ya darasa.'],
  ['Nguo zimo ___ ya sanduku lililofungwa.', 'ndani', ['juu', 'M3_SAR_SWAPPOS_T9', 'Angalia tena nguo zilipo.'], ['mbele', 'M3_SAR_SWAPPOS_T9', 'Angalia tena nguo zilipo.'], ['nyuma', 'M3_SAR_SWAPPOS_T9', 'Angalia tena nguo zilipo.'], 'Sanduku limefungwa na nguo zimo ndani yake.'],
  ['Sahani ziko ___ ya meza tayari kwa chakula.', 'juu', ['ndani', 'M3_SAR_SWAPPOS_T9', 'Angalia tena sahani zilipo.'], ['chini', 'M3_SAR_SWAPPOS_T9', 'Angalia tena sahani zilipo.'], ['nyuma', 'M3_SAR_SWAPPOS_T9', 'Angalia tena sahani zilipo.'], 'Tunaweka sahani juu ya meza tunapokula.'],
];
const HUS_S = [
  ['', 'Ndizi ziko juu ya meza.', ['Ndizi ziko juu meza.', 'M3_SAR_DROPYA_T9'], ['Ndizi ziko juu kwa meza.', 'M3_SAR_KWA_T9'], ['Ndizi ziko juu ya mezani.', 'M3_SAR_DOUBLENI_T9'], 'Tunasema "juu ya meza".'],
  ['', 'Machungwa yako ndani ya kikapu.', ['Machungwa yako ndani kikapu.', 'M3_SAR_DROPYA_T9'], ['Machungwa yako ndani kwa kikapu.', 'M3_SAR_KWA_T9'], ['Machungwa yako ndani ya kikapuni.', 'M3_SAR_DOUBLENI_T9'], 'Tunasema "ndani ya kikapu".'],
  ['', 'Pesa ziko ndani ya mfuko.', ['Pesa ziko ndani ya mfukoni.', 'M3_SAR_DOUBLENI_T9'], ['Pesa ziko ndani mfuko.', 'M3_SAR_DROPYA_T9'], ['Pesa ziko ndani kwa mfuko.', 'M3_SAR_KWA_T9'], 'Tunasema "ndani ya mfuko" au "mfukoni", si vyote viwili.'],
  ['', 'Gari limesimama mbele ya duka.', ['Gari limesimama mbele duka.', 'M3_SAR_DROPYA_T9'], ['Gari limesimama mbele kwa duka.', 'M3_SAR_KWA_T9'], ['Gari limesimama mbele ya dukani.', 'M3_SAR_DOUBLENI_T9'], 'Tunasema "mbele ya duka".'],
  ['', 'Paka amelala juu ya kiti.', ['Paka amelala juu kiti.', 'M3_SAR_DROPYA_T9'], ['Paka amelala juu kwa kiti.', 'M3_SAR_KWA_T9'], ['Paka amelala juu ya kitini.', 'M3_SAR_DOUBLENI_T9'], 'Tunasema "juu ya kiti".'],
  ['', 'Mwalimu amesimama mbele ya darasa.', ['Mwalimu amesimama mbele darasa.', 'M3_SAR_DROPYA_T9'], ['Mwalimu amesimama mbele kwa darasa.', 'M3_SAR_KWA_T9'], ['Mwalimu amesimama mbele ya darasani.', 'M3_SAR_DOUBLENI_T9'], 'Tunasema "mbele ya darasa".'],
];

// ---------------------------------------------------------------- T10 vinyume vya vitendo
const C_VIN = 'SARUFI.T10_VINYUME_VYA_VITENDO.VINYUME';
const VIN = [
  ['Kinyume cha "washa" ni nini?', 'zima', ['usiwashe', 'M3_SAR_NEGATE_T10'], ['taa', 'M3_SAR_NOUNOPP_T10'], ['moto', 'M3_SAR_NOUNOPP_T10'], 'Tunawasha redio, kisha tunaizima.'],
  ['Kinyume cha "keti" ni nini?', 'simama', ['ketua', 'M3_SAR_ADDUA_T10'], ['kaa', 'M3_SAR_SAME_T10'], ['usiketi', 'M3_SAR_NEGATE_T10'], 'Tukiketi tunakaa; tukisimama tunainuka. Kinyume cha keti ni simama.'],
  ['Kinyume cha "ingia" ni nini?', 'toka', ['nje', 'M3_SAR_NOUNOPP_T10'], ['usiingie', 'M3_SAR_NEGATE_T10'], ['mlango', 'M3_SAR_NOUNOPP_T10'], 'Tunaingia darasani, kisha tunatoka.'],
  ['Kinyume cha "lala" ni nini?', 'amka', ['usilale', 'M3_SAR_NEGATE_T10'], ['lalua', 'M3_SAR_ADDUA_T10'], ['kitanda', 'M3_SAR_NOUNOPP_T10'], 'Usiku tunalala, asubuhi tunaamka.'],
  ['Kinyume cha "cheka" ni nini?', 'lia', ['usicheke', 'M3_SAR_NEGATE_T10'], ['chekua', 'M3_SAR_ADDUA_T10'], ['tabasamu', 'M3_SAR_SAME_T10'], 'Tunacheka tukifurahi na tunalia tukihuzunika.'],
  ['Kinyume cha "panda" mlima ni nini?', 'shuka', ['usipande', 'M3_SAR_NEGATE_T10'], ['kwea', 'M3_SAR_SAME_T10'], ['mlima', 'M3_SAR_NOUNOPP_T10'], 'Tunapanda mlima, kisha tunashuka.'],
  ['Kinyume cha "simama" ni nini?', 'keti|kaa', ['inuka', 'M3_SAR_SAME_T10'], ['usisimame', 'M3_SAR_NEGATE_T10'], ['simamua', 'M3_SAR_ADDUA_T10'], 'Tukisimama tunainuka; kinyume chake ni keti.'],
];
const VIN_GAP = [
  ['Wanafunzi huingia darasani asubuhi na ___ jioni.', 'hutoka', ['hawaingii', 'M3_SAR_NEGATE_T10'], ['huingia', 'M3_SAR_SAME_T10'], ['nje', 'M3_SAR_NOUNOPP_T10'], 'Kinyume cha ingia ni toka: huingia asubuhi, hutoka jioni.'],
  ['Mtoto analala usiku na ___ asubuhi.', 'anaamka', ['halali', 'M3_SAR_NEGATE_T10'], ['analala', 'M3_SAR_SAME_T10'], ['kitandani', 'M3_SAR_NOUNOPP_T10'], 'Kinyume cha lala ni amka.'],
  ['Mama ananunua mboga na mkulima ___ mboga.', 'anauza', ['hanunui', 'M3_SAR_NEGATE_T10'], ['ananunua', 'M3_SAR_SAME_T10'], ['sokoni', 'M3_SAR_NOUNOPP_T10'], 'Kinyume cha nunua ni uza.'],
  ['Tunapanda mlima, kisha ___ chini.', 'tunashuka', ['hatupandi', 'M3_SAR_NEGATE_T10'], ['tunapanda', 'M3_SAR_SAME_T10'], ['mlima', 'M3_SAR_NOUNOPP_T10'], 'Kinyume cha panda ni shuka.'],
  ['Mtoto analia akiumia na ___ akifurahi.', 'anacheka', ['halii', 'M3_SAR_NEGATE_T10'], ['analia', 'M3_SAR_SAME_T10'], ['furaha', 'M3_SAR_NOUNOPP_T10'], 'Kinyume cha lia ni cheka.'],
];

export const FAMILIES = [
  ...one('nafsi.neno', C_NAF, NAF, { stem: 'Chagua neno linalofaa:', oc: 'a', tag: 'nafsi', hints: H('Hesabu watu: ni mmoja au ni wengi?', 'Mtu mmoja ni yeye; watu wengi ni wao.') }),
  ...trio('nafsi.kitenzi', C_NAF, NAF_VERB, { stem: 'Chagua kitenzi kinachofaa:', gapStem: 'Andika kitenzi kinachokosekana:', oc: ['b', 'b', 'b'], topic: 'za yeye na wao', hints: H('Angalia neno la kwanza: yeye au wao?', 'Yeye huenda na a-; wao huenda na wa-.') }),

  ...duo('wingi2.badili', C_UW2, UW2, { stem: 'Chagua jibu sahihi.', oc: ['b', 'b'], tag: 'badili', rung: 2, topic: 'za wingi', hints: H('Badilisha nomino, kisha badilisha na kitenzi.', 'Kila ngeli ina wingi wake: kiatu - viatu, mti - miti.') }),
  ...one('wingi2.tambua', C_UW2, UW2_ID, { oc: 'a', tag: 'tambua', hints: H('Umoja ni kitu kimoja; wingi ni vitu vingi.', 'Angalia mwanzo wa nomino: ki- au vi-? m- au mi-?') }),

  ...trio('yule', C_ONY3, closedPool(ONY3), { stem: 'Chagua neno linalofaa:', gapStem: 'Andika neno linalokosekana:', oc: ['a', 'b', 'b'], topic: 'za huyu, yule na wale', hints: H('Ni mmoja au ni wengi?', 'Yuko karibu nawe au yuko mbali?') }),

  ...trio('wingi4.kitenzi', C_UW4, UW4, { stem: 'Chagua kitenzi kinachofaa:', gapStem: 'Andika kitenzi kinachokosekana:', oc: ['a', 'b', 'b'], topic: 'kuhusu kazi za watu', hints: H('Nomino ni ya umoja au ya wingi?', 'Watu wengi huenda na wa- mwanzoni mwa kitenzi.') }),
  ...one('wingi4.badili', C_UW4, UW4_BADILI, { oc: 'b', tag: 'badili', rung: 2, hints: H('Badilisha kila neno linalohusika, si nomino peke yake.', 'Maneno kama jino - meno hayafuati kawaida.') }),

  ...trio('ake', C_MIL, closedPool(MIL), { stem: 'Chagua neno linalofaa:', gapStem: 'Andika neno linalokosekana:', oc: ['a', 'b', 'b'], topic: 'za -ake na -ao', hints: H('Mwenye kitu ni mmoja au ni wengi?', 'Kimilikishi hufuata ngeli ya kitu chenyewe.') }),
  ...one('ake.sentensi', C_MIL, MIL_S, { stem: 'Chagua sentensi sahihi.', oc: 'b', tag: 'sentensi', hints: H('Nomino huja kwanza.', 'Kimilikishi hufuata ngeli ya nomino.') }),

  ...trio('rangi', C_RAN, RAN, { stem: 'Chagua neno linalofaa:', gapStem: 'Andika neno linalokosekana:', oc: ['b', 'b', 'b'], topic: 'za rangi', hints: H('Nomino ni ya ngeli gani?', 'Mwanzo wa rangi hufuata mwanzo wa nomino.') }),
  ...one('rangi.sentensi', C_RAN, RAN_S, { stem: 'Chagua sentensi sahihi.', oc: 'a', tag: 'sentensi', hints: H('Nomino huja kwanza, kisha rangi.', 'Rangi hufuata ngeli ya nomino.') }),

  ...trio('kanusha', C_KAN, KAN_GAP, { stem: 'Chagua neno linalofaa:', gapStem: 'Andika neno linalokosekana:', oc: ['b', 'b', 'b'], topic: 'za ukanushaji', hints: H('Ukanushaji wa yeye huanza na ha-; wa wao huanza na hawa-.', 'Katika ukanushaji huu hakuna -na-, na mwisho ni -i.') }),
  ...one('kanusha.sentensi', C_KAN, KAN_S, { oc: 'a', tag: 'sentensi', rung: 2, hints: H('Ukanushaji wa yeye huanza na ha-; wa wao huanza na hawa-.', 'Usiweke "si" mbele ya kitenzi.') }),

  ...trio('hili', C_ONY8, ONY8, { stem: 'Chagua neno linalofaa:', gapStem: 'Andika neno linalokosekana:', oc: ['a', 'b', 'b'], topic: 'za hili na haya', hints: H('Ni kimoja au ni vingi?', 'Neno la kuonyesha hufuata ngeli ya nomino.') }),
  ...one('hili.wingi', C_ONY8, ONY8_W, { oc: 'b', tag: 'wingi', rung: 2, hints: H('Badilisha nomino na neno la kuonyesha pia.', 'Baadhi ya nomino hubadilika kwa njia yake: jicho - macho.') }),

  ...trio('mahali', C_HUS, HUS, { stem: 'Chagua neno linalofaa:', gapStem: 'Andika neno linalokosekana:', oc: ['b', 'b', 'b'], topic: 'za mahali', hints: H('Fikiria kitu kilipo hasa.', 'Soma sentensi nzima tena ukiweka kila neno pengoni.') }),
  ...one('mahali.sentensi', C_HUS, HUS_S, { stem: 'Chagua sentensi sahihi.', oc: 'a', tag: 'sentensi', hints: H('Baada ya juu, ndani na mbele huja "ya".', 'Ukisema "ndani ya", usiongeze -ni kwenye nomino.') }),

  ...one('kinyume.neno', C_VIN, VIN, { oc: 'a', tag: 'neno', hints: H('Kinyume ni kitendo kinachopingana nacho.', 'Kukataa kitendo si kinyume chake.') }),
  ...trio('kinyume', C_VIN, VIN_GAP, { stem: 'Chagua neno linalofaa:', gapStem: 'Andika neno linalokosekana:', oc: ['b', 'b', 'b'], topic: 'za vinyume', hints: H('Tafuta kitendo kinachopingana na cha kwanza.', 'Usirudie kitendo kile kile.') }),
];
