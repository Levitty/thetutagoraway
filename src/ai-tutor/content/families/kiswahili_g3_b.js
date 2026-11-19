// ============================================================================
// KISWAHILI GRADE 3, KUSOMA KWA UFAHAMU (Themes 1, 3, 5, 7, 9): five short passages, each with its vocabulary, message,
// prediction, lesson and a fact to type. DRAFT families, all off for children.
// Written offline by Claude (19 Nov 2026), no model call. Each passage is original and grows the map's own reveal text
// (curriculum/kiswahili/g3.json) by a few short sentences, so the library's lines fit it. Kenyan names, home, school, market.
// A passage rides on the problem as passage: { title, text }. Reading aloud is the teacher's (see the non-question file).
// A native Kiswahili speaker must check every passage and item: docs/qa/kiswahili-g3-review-2026-11-19.md.
// ============================================================================
import { reading } from './kiswahili_g3_lib.js';

// wrong answers that all carry one misconception and one line: ws(code, why)('a', 'b', 'c')
const ws = (code, why) => (...w) => w.map(x => [x, code, why]);
const NOT_TOLD = 'Hilo ni tukio moja tu la kifungu. Ujumbe ni jambo kuu la kifungu kizima.';
const NOT_LESSON = 'Hilo ni tukio la kifungu, si funzo. Funzo ni jambo jema tunalojifunza kwa maisha yetu.';
const NO_CLUE = 'Kifungu hakina dalili ya jambo hilo. Tabiri kwa kutumia yaliyosemwa kwenye kifungu.';

// ---------------------------------------------------------------- T1 Uzalendo
const P1 = {
  title: 'Jumatatu Shuleni',
  text: 'Kila Jumatatu, wanafunzi wa Shule ya Amani hukusanyika uwanjani. Wanaimba wimbo wa taifa huku bendera ikipandishwa. Wote husimama wima kwa heshima.\n\nBendera yetu ina rangi nne: nyeusi, nyekundu, kijani na nyeupe. Mwalimu Mkuu huwasalimu wanafunzi na kuwapa habari za wiki. Kengele inapolia, wanafunzi hupanga mistari.',
  word: [
    ['bendera', 'kitambaa chenye rangi kinachowakilisha nchi', ['mahali meli zinapotia nanga baharini', 'M3_UFM_WORD_T1'], ['wimbo wa nchi unaoimbwa na wanafunzi', 'M3_UFM_WORD_T1', 'Wimbo ni kitu kingine kwenye sentensi hiyo. Bendera ni kitambaa chenye rangi kinachowakilisha nchi.'], ['kengele inayolia kuwaita wanafunzi wote', 'M3_UFM_WORD_T1', 'Kengele imetajwa mwishoni. Bendera ni kitambaa chenye rangi kinachowakilisha nchi.'], 'Bendera hupandishwa na ina rangi nne. Ni kitambaa kinachowakilisha nchi.'],
    ['hukusanyika', 'hukutana pamoja', ...ws('M3_UFM_WORD_T1', 'Soma tena: wanafunzi hukusanyika uwanjani, yaani hukutana pamoja.')('hukusanya takataka', 'hukimbia nyumbani', 'hulala darasani'), 'Wanafunzi wote hukutana pamoja uwanjani.'],
    ['wima', 'kusimama sawasawa', ...ws('M3_UFM_WORD_T1', 'Soma tena: wote husimama wima, yaani wamesimama sawasawa.')('kukaa chini', 'kwa haraka sana', 'kwa kelele'), 'Kusimama wima ni kusimama sawasawa, bila kuinama.'],
    ['heshima', 'kuonyesha adabu', ...ws('M3_UFM_WORD_T1', 'Heshima ni kuonyesha adabu. Neno linalofanana nalo kwa sura halina maana sawa.')('hesabu ya namba', 'hasira kubwa', 'mchezo wa uwanjani'), 'Wanafunzi husimama kwa heshima: wanaonyesha adabu kwa wimbo wa taifa.'],
  ],
  msg: [
    ['', 'Tunaheshimu wimbo wa taifa na bendera ya nchi yetu.', ['Wanafunzi hukusanyika uwanjani kila siku ya Jumatatu.', 'M3_UFM_MSG_T1'], ...ws('M3_UFM_MSG_T1', NOT_TOLD)('Kengele hulia na wanafunzi hupanga mistari uwanjani.', 'Bendera yetu ina rangi nne: nyeusi, nyekundu, kijani na nyeupe.', 'Mwalimu Mkuu huwapa wanafunzi habari za wiki nzima.'), 'Kifungu kizima kinaonyesha jinsi wanafunzi wanavyoheshimu wimbo wa taifa na bendera.'],
  ],
  guess: [
    ['Wimbo wa taifa ukiisha na wanafunzi wakipanga mistari, watafanya nini?', 'Wataenda madarasani kuanza masomo.', ['Wataenda nyumbani kulala mchana.', 'M3_UFM_GUESS_T1'], ...ws('M3_UFM_GUESS_T1', NO_CLUE)('Watapanda juu ya mlingoti wa bendera.', 'Watakula chakula cha mchana uwanjani.'), 'Kengele ikilia na wanafunzi wakipanga mistari, ni wakati wa masomo.'],
    ['Jumatatu ijayo, wanafunzi wa Shule ya Amani watafanya nini uwanjani?', 'Wataimba wimbo wa taifa na kupandisha bendera.', ...ws('M3_UFM_GUESS_T1', 'Kifungu kinasema "Kila Jumatatu": wanafanya hivyo kila wiki.')('Watacheza mpira uwanjani siku nzima bila masomo.', 'Hawatakuja shuleni kwa sababu ni Jumatatu.', 'Watapanda miti mipya kuzunguka uwanja wote.'), 'Kifungu kinasema wanafanya hivyo kila Jumatatu.'],
  ],
  lesson: [
    ['', 'Tunapaswa kuipenda na kuiheshimu nchi yetu.', ['Wanafunzi waliimba na bendera ikapandishwa juu.', 'M3_UFM_LESSON_T1'], ...ws('M3_UFM_LESSON_T1', NOT_LESSON)('Kengele ya shule hulia kila siku asubuhi.', 'Bendera yetu ina rangi nne tofauti kabisa.'), 'Wanafunzi wanaonyesha upendo na heshima kwa nchi yao.'],
    ['', 'Tusimame wima kwa heshima wimbo wa taifa unapoimbwa.', ...ws('M3_UFM_LESSON_T1', NOT_LESSON)('Wanafunzi wa Shule ya Amani hukusanyika uwanjani.', 'Mwalimu Mkuu huwasalimu wanafunzi wote kila wiki.'), ['Tukae chini kwa utulivu wimbo wa taifa unapoimbwa.', 'M3_UFM_LESSON_T1', 'Kifungu kinasema wote husimama wima kwa heshima, si kukaa chini.'], 'Tunaiga wanafunzi wa Shule ya Amani: tunasimama wima kwa heshima.'],
  ],
  fact: [
    ['Wanafunzi hukusanyika uwanjani siku gani?', 'Jumatatu', ...ws('M3_UFM_OWN_T1', 'Jibu liko kwenye kifungu: Kila Jumatatu.')('Jumapili', 'Ijumaa', 'Jumamosi'), 'Kifungu kinaanza: "Kila Jumatatu".', { t: 1 }],
    ['Wanafunzi husimamaje wimbo wa taifa unapoimbwa?', 'wima|kwa heshima|wima kwa heshima', ['Mimi huimba nikiwa nimeketi nyumbani.', 'M3_UFM_OWN_T1'], ...ws('M3_UFM_OWN_T1', 'Jibu liko kwenye kifungu: Husimama wima kwa heshima.')('chini', 'kwa kuruka'), 'Kifungu kinasema wote husimama wima kwa heshima.', { t: 1 }],
    ['Shule ya wanafunzi hawa inaitwaje?', 'Shule ya Amani|Amani', ...ws('M3_UFM_OWN_T1', 'Jibu liko kwenye kifungu: wanafunzi wa Shule ya Amani.')('Shule ya Upendo', 'Shule yangu', 'Shule ya Mji'), 'Kifungu kinataja Shule ya Amani.', { t: 1 }],
    ['Bendera yetu ina rangi ngapi?', 'nne|rangi nne|4', ...ws('M3_UFM_OWN_T1', 'Jibu liko kwenye kifungu: Bendera yetu ina rangi nne.')('tatu', 'tano', 'mbili'), 'Kifungu kinasema bendera ina rangi nne.', { t: 1 }],
    ['Nani huwapa wanafunzi habari za wiki?', 'Mwalimu Mkuu|mwalimu', ...ws('M3_UFM_OWN_T1', 'Jibu liko kwenye kifungu: Mwalimu Mkuu huwasalimu wanafunzi na kuwapa habari.')('mzazi', 'mwanafunzi', 'mlinzi'), 'Mwalimu Mkuu ndiye huwapa habari za wiki.', { t: 1 }],
  ],
};

// ---------------------------------------------------------------- T3 Siku ya kuzaliwa
const P3 = {
  title: 'Siku ya Kuzaliwa ya Baraka',
  text: 'Mwezi wa Desemba, Baraka alisherehekea siku yake ya kuzaliwa. Alitimiza miaka minane. Mama alimwokea keki yenye mishumaa minane.\n\nMarafiki zake walikuja nyumbani wakamwimbia wimbo wa furaha. Baraka aliwashukuru na akawagawia keki. Wote walicheza pamoja hadi jioni.',
  word: [
    ['kusherehekea', 'kufanya sherehe kwa furaha', ...ws('M3_UFM_WORD_T3', 'Katika kifungu, "kusherehekea" ni kufanya sherehe kwa furaha.')('kusahau jambo la zamani', 'kusafiri mbali na nyumbani', 'kulia kwa huzuni nyingi'), 'Baraka alifurahi pamoja na marafiki: alisherehekea.'],
    ['alitimiza', 'alifikisha', ...ws('M3_UFM_WORD_T3', 'Soma tena: alitimiza miaka minane, yaani alifikisha miaka minane.')('alipoteza', 'alitembea', 'aliuza'), 'Kutimiza miaka minane ni kufikisha miaka minane.'],
    ['akawagawia', 'akawapa kila mmoja sehemu', ...ws('M3_UFM_WORD_T3', 'Soma tena: akawagawia keki, yaani kila rafiki alipata kipande.')('akawaficha', 'akawauzia', 'akawanyang\'anya'), 'Kugawia ni kumpa kila mmoja sehemu ya kitu.'],
    ['mishumaa', 'vijiti vinavyowashwa juu ya keki', ...ws('M3_UFM_WORD_T3', 'Soma tena: keki yenye mishumaa minane. Mishumaa huwashwa juu ya keki.')('maua yanayopandwa bustanini', 'mipira midogo ya kuchezea nje', 'vikombe vya kunywea chai ya moto'), 'Mishumaa ni vijiti vinavyowashwa kutoa mwanga.'],
  ],
  msg: [
    ['', 'Siku ya kuzaliwa ni siku ya furaha.', ['Mama alioka keki yenye mishumaa minane.', 'M3_UFM_MSG_T3', NOT_TOLD], ...ws('M3_UFM_MSG_T3', NOT_TOLD)('Marafiki walicheza pamoja hadi jioni.', 'Baraka alizaliwa mwezi wa Desemba.'), 'Kifungu kizima kinahusu furaha ya siku ya kuzaliwa ya Baraka.'],
  ],
  guess: [
    ['Desemba ijayo Baraka atatimiza miaka mingapi?', 'miaka tisa', ['miaka minane tena', 'M3_UFM_GUESS_T3'], ...ws('M3_UFM_GUESS_T3', 'Mwaka huu ametimiza miaka minane. Mwaka ujao anaongeza mwaka mmoja.')('miaka saba', 'miaka kumi'), 'Minane na moja ni tisa.'],
    ['Marafiki wakiondoka jioni, Baraka atawaambia nini?', 'Asanteni kwa kuja.', ...ws('M3_UFM_GUESS_T3', 'Kifungu kinasema Baraka aliwashukuru marafiki zake. Atawaaga kwa shukrani.')('Msirudi tena.', 'Nirudishieni keki yangu.', 'Sikuwajua.'), 'Baraka ni mwenye shukrani: aliwashukuru marafiki.'],
  ],
  lesson: [
    ['', 'Tunapaswa kufurahi pamoja na marafiki zetu.', ['Marafiki walimwimbia Baraka wimbo wa furaha.', 'M3_UFM_LESSON_T3'], ...ws('M3_UFM_LESSON_T3', NOT_LESSON)('Keki ya Baraka ilikuwa na mishumaa minane.', 'Baraka alizaliwa mwezi wa Desemba mwaka huo.'), 'Baraka na marafiki zake walifurahi pamoja.'],
    ['', 'Tunapaswa kuwagawia wenzetu tulicho nacho.', ...ws('M3_UFM_LESSON_T3', NOT_LESSON)('Mama alioka keki tamu kwa ajili ya Baraka.', 'Wote walicheza pamoja nyumbani hadi jioni.'), ['Tusiwape wenzetu chakula chetu hata kidogo.', 'M3_UFM_LESSON_T3', 'Kifungu kinasema Baraka aliwagawia marafiki keki. Hilo ndilo jambo jema la kuiga.'], 'Baraka aliwagawia marafiki keki.'],
  ],
  fact: [
    ['Baraka alizaliwa mwezi gani?', 'Desemba', ['Machi', 'M3_UFM_OWN_T3'], ...ws('M3_UFM_OWN_T3', 'Jibu liko kwenye kifungu: Mwezi wa Desemba.')('Januari', 'Juni'), 'Kifungu kinaanza: "Mwezi wa Desemba".', { t: 1 }],
    ['Baraka alitimiza miaka mingapi?', 'minane|miaka minane|8', ...ws('M3_UFM_OWN_T3', 'Jibu liko kwenye kifungu: Alitimiza miaka minane.')('tisa', 'saba', 'kumi'), 'Kifungu kinasema alitimiza miaka minane.', { t: 1 }],
    ['Nani alimwokea Baraka keki?', 'Mama|mama yake', ...ws('M3_UFM_OWN_T3', 'Jibu liko kwenye kifungu: Mama alimwokea keki.')('Baba', 'Bibi', 'marafiki'), 'Kifungu kinasema mama ndiye aliyeoka keki.', { t: 1 }],
    ['Wote walicheza pamoja hadi lini?', 'jioni|hadi jioni', ...ws('M3_UFM_OWN_T3', 'Jibu liko kwenye kifungu: walicheza pamoja hadi jioni.')('usiku', 'asubuhi', 'mchana'), 'Sentensi ya mwisho inasema hadi jioni.', { t: 1 }],
  ],
};

// ---------------------------------------------------------------- T5 Usalama
const P5 = {
  title: 'Waya wa Umeme',
  text: 'Hawa aliona waya wa umeme umeanguka karibu na njia. Alikumbuka maneno ya mwalimu: usiguse waya wa umeme. Hawa hakuugusa.\n\nAlimwita baba mara moja. Baba aliwaambia watoto wengine wasikaribie. Kisha akachukua simu yake.',
  word: [
    ['waya', 'uzi wa chuma unaopitisha umeme', ['vitu vinavyotagwa na kuku', 'M3_UFM_WORD_T5'], ...ws('M3_UFM_WORD_T5', 'Katika kifungu, "waya" ni uzi wa chuma unaopitisha umeme.')('njia ndogo ya kupita kwa miguu', 'mti mrefu ulio kando ya barabara'), 'Waya wa umeme ni uzi wa chuma unaopitisha umeme.'],
    ['alikumbuka', 'hakusahau', ...ws('M3_UFM_WORD_T5', 'Soma tena: alikumbuka maneno ya mwalimu, yaani hakuyasahau.')('alikimbia', 'alikula', 'alilia'), 'Kukumbuka ni kuleta akilini jambo ulilowahi kuambiwa.'],
    ['wasikaribie', 'wasisogee karibu', ...ws('M3_UFM_WORD_T5', 'Soma tena: baba hakutaka watoto wasogee karibu na waya.')('wakaribie haraka', 'waimbe wimbo', 'walale chini'), 'Baba aliwaambia watoto wakae mbali na waya.'],
    ['mara moja', 'bila kuchelewa', ...ws('M3_UFM_WORD_T5', 'Soma tena: alimwita baba mara moja, yaani bila kungoja.')('siku moja baadaye', 'mara mbili', 'polepole sana'), 'Hawa hakungoja: alimwita baba mara moja.'],
  ],
  msg: [
    ['', 'Tusiguse waya wa umeme; tuwaite watu wazima.', ['Hawa alikuwa akitembea njiani peke yake.', 'M3_UFM_MSG_T5'], ...ws('M3_UFM_MSG_T5', NOT_TOLD)('Baba alichukua simu yake baada ya kuja.', 'Waya wa umeme ulianguka karibu na njia.', 'Mwalimu alikuwa amewafundisha watoto shuleni.'), 'Kifungu kizima kinatufundisha kujikinga na waya wa umeme.'],
  ],
  guess: [
    ['Baba amechukua simu yake. Atafanya nini?', 'Atawapigia wataalamu wa umeme waje kuurekebisha.', ['Atashika waya kwa mkono na kuurudisha juu.', 'M3_UFM_GUESS_T5'], ...ws('M3_UFM_GUESS_T5', NO_CLUE)('Atawaita watoto wote waje kuucheza waya.', 'Atapiga muziki kwa sauti kubwa nyumbani.'), 'Baba anajua waya ni hatari; atawaita wanaojua kuurekebisha.'],
    ['Kesho Hawa akiona waya mwingine umeanguka, atafanya nini?', 'Hataugusa na atamwita mtu mzima.', ...ws('M3_UFM_GUESS_T5', 'Hawa anakumbuka maneno ya mwalimu. Atafanya kama alivyofanya leo.')('Atauokota na kuupeleka nyumbani.', 'Ataukanyaga ili aone kama ni hatari.', 'Atawaita wenzake waje kuucheza.'), 'Hawa alifanya vizuri leo, na atafanya hivyo tena.'],
  ],
  lesson: [
    ['', 'Tunapaswa kuepuka hatari na kuwaeleza watu wazima.', ['Hawa aliona waya wa umeme njiani asubuhi.', 'M3_UFM_LESSON_T5'], ...ws('M3_UFM_LESSON_T5', NOT_LESSON)('Baba alichukua simu yake na kusimama karibu.', 'Watoto wengine walikuwa karibu na njia hiyo.'), 'Hawa aliepuka hatari na akamweleza baba.'],
    ['', 'Tukumbuke na tufuate maneno mazuri ya walimu wetu.', ...ws('M3_UFM_LESSON_T5', NOT_LESSON)('Hawa alimwita baba yake mara moja bila kungoja.', 'Watoto wengine walikuwa wakicheza karibu na njia.'), ['Tusisikilize maneno ya walimu wala ya wazazi wetu.', 'M3_UFM_LESSON_T5', 'Hawa alikumbuka maneno ya mwalimu na yakamsaidia. Hilo ndilo la kuiga.'], 'Maneno ya mwalimu yalimkinga Hawa.'],
  ],
  fact: [
    ['Hawa alimwita nani?', 'baba', ['Mimi ningempigia mama simu.', 'M3_UFM_OWN_T5'], ...ws('M3_UFM_OWN_T5', 'Jibu liko kwenye kifungu: Alimwita baba mara moja.')('mama', 'mwalimu'), 'Kifungu kinasema alimwita baba.', { t: 1 }],
    ['Waya ulianguka wapi?', 'karibu na njia|njiani', ...ws('M3_UFM_OWN_T5', 'Jibu liko kwenye kifungu: waya umeanguka karibu na njia.')('shuleni', 'sokoni', 'mtoni'), 'Sentensi ya kwanza inasema karibu na njia.', { t: 1 }],
    ['Nani alimwambia Hawa asiguse waya wa umeme?', 'mwalimu', ...ws('M3_UFM_OWN_T5', 'Jibu liko kwenye kifungu: Alikumbuka maneno ya mwalimu.')('baba', 'mama', 'rafiki'), 'Hawa alikumbuka maneno ya mwalimu.', { t: 1 }],
    ['Baba alichukua nini?', 'simu|simu yake', ...ws('M3_UFM_OWN_T5', 'Jibu liko kwenye kifungu: Kisha akachukua simu yake.')('waya', 'fimbo', 'jembe'), 'Sentensi ya mwisho inasema baba alichukua simu yake.', { t: 1 }],
  ],
};

// ---------------------------------------------------------------- T7 Dukani
const P7 = {
  title: 'Otieno Dukani',
  text: 'Mama alimpa Otieno shilingi mia moja. Alimtuma dukani anunue mkate na maziwa. Otieno alinunua mkate wa shilingi sitini na maziwa ya shilingi thelathini.\n\nMuuzaji alimrudishia chenji. Otieno aliihesabu chenji kabla ya kuondoka. Kisha akarudi nyumbani haraka.',
  word: [
    ['chenji', 'pesa zinazorudishwa baada ya kulipa zaidi', ['chupa kubwa ya plastiki ya kuwekea maziwa', 'M3_UFM_WORD_T7'], ...ws('M3_UFM_WORD_T7', 'Katika kifungu, "chenji" ni pesa zinazorudishwa baada ya kulipa zaidi.')('mkate mdogo unaouzwa dukani asubuhi', 'mfuko mkubwa wa karatasi wa kubebea bidhaa'), 'Otieno alilipa shilingi mia moja kwa bidhaa za shilingi tisini, akarudishiwa chenji.'],
    ['alimtuma', 'alimwagiza aende', ...ws('M3_UFM_WORD_T7', 'Soma tena: alimtuma dukani, yaani alimwagiza aende dukani.')('alimpiga', 'alimpa zawadi', 'alimlaza'), 'Mama alimwagiza Otieno aende dukani.'],
    ['muuzaji', 'mtu anayeuza bidhaa dukani', ...ws('M3_UFM_WORD_T7', 'Muuzaji ni anayeuza. Anayenunua ni mnunuzi, kama Otieno.')('mtu anayenunua bidhaa', 'mtoto wa mama', 'mpishi wa mkate'), 'Muuzaji ndiye aliyemrudishia Otieno chenji.'],
    ['aliihesabu', 'aliangalia ni pesa ngapi', ...ws('M3_UFM_WORD_T7', 'Soma tena: aliihesabu chenji kabla ya kuondoka, yaani aliangalia ni ngapi.')('aliitupa', 'aliificha', 'aliisahau'), 'Kuhesabu ni kuangalia ni ngapi.'],
  ],
  msg: [
    ['', 'Tunapaswa kuhesabu pesa vizuri tunaponunua bidhaa.', ['Otieno alinunua mkate wa shilingi sitini dukani.', 'M3_UFM_MSG_T7'], ...ws('M3_UFM_MSG_T7', NOT_TOLD)('Maziwa yalikuwa ya shilingi thelathini tu.', 'Otieno alirudi nyumbani haraka baada ya kununua.'), 'Kifungu kizima kinaonyesha Otieno akinunua na kuhesabu pesa vizuri.'],
  ],
  guess: [
    ['Otieno atampa mama nini akirudi nyumbani?', 'mkate, maziwa na chenji ya shilingi kumi', ['pipi alizonunua kwa pesa zote za mama', 'M3_UFM_GUESS_T7'], ...ws('M3_UFM_GUESS_T7', 'Otieno alinunua mkate na maziwa, akarudishiwa chenji. Mia moja kutoa tisini ni kumi.')('mkate peke yake bila maziwa wala chenji', 'mkate, maziwa na chenji ya shilingi hamsini'), 'Shilingi sitini na thelathini ni tisini. Mia moja kutoa tisini ni kumi.'],
    ['Mama akipewa bidhaa na chenji yote, atamwambia Otieno nini?', 'Asante, mwanangu.', ...ws('M3_UFM_GUESS_T7', 'Otieno alifanya kazi vizuri na akarudi haraka. Mama atafurahi.')('Umepoteza pesa zangu.', 'Sitaki maziwa haya.', 'Nenda ukalale nje.'), 'Otieno alileta kila kitu na chenji: mama atafurahi.'],
  ],
  lesson: [
    ['', 'Tuwe waaminifu na tumrudishie mzazi chenji.', ['Otieno alienda dukani kununua mkate na maziwa.', 'M3_UFM_LESSON_T7'], ...ws('M3_UFM_LESSON_T7', NOT_LESSON)('Mkate wa dukani ulikuwa shilingi sitini.', 'Muuzaji alimrudishia Otieno chenji yake yote.'), 'Otieno ni mwaminifu: anarudi na chenji yote.'],
    ['', 'Tuhesabu chenji kabla ya kuondoka dukani.', ...ws('M3_UFM_LESSON_T7', NOT_LESSON)('Mama alimpa Otieno shilingi mia moja.', 'Otieno alirudi nyumbani kwa haraka sana.'), ['Tusihesabu pesa tunazopewa na wauzaji.', 'M3_UFM_LESSON_T7', 'Otieno aliihesabu chenji kabla ya kuondoka. Hilo ndilo jambo la kuiga.'], 'Otieno aliihesabu chenji kabla ya kuondoka.'],
  ],
  fact: [
    ['Otieno alipewa shilingi ngapi?', 'mia moja|shilingi mia moja|100', ['Mimi hupewa shilingi hamsini.', 'M3_UFM_OWN_T7'], ...ws('M3_UFM_OWN_T7', 'Jibu liko kwenye kifungu: Mama alimpa shilingi mia moja.')('sitini', 'tisini'), 'Sentensi ya kwanza inasema shilingi mia moja.', { t: 1 }],
    ['Mkate ulikuwa shilingi ngapi?', 'sitini|shilingi sitini|60', ...ws('M3_UFM_OWN_T7', 'Jibu liko kwenye kifungu: mkate wa shilingi sitini.')('thelathini', 'mia moja', 'kumi'), 'Kifungu kinasema mkate wa shilingi sitini.', { t: 1 }],
    ['Otieno alinunua nini pamoja na mkate?', 'maziwa', ...ws('M3_UFM_OWN_T7', 'Jibu liko kwenye kifungu: anunue mkate na maziwa.')('sukari', 'chai', 'mayai'), 'Otieno alinunua mkate na maziwa.', { t: 1 }],
    ['Nani alimrudishia Otieno chenji?', 'muuzaji|mwenye duka', ...ws('M3_UFM_OWN_T7', 'Jibu liko kwenye kifungu: Muuzaji alimrudishia chenji.')('mama', 'baba', 'rafiki'), 'Kifungu kinasema muuzaji ndiye aliyemrudishia chenji.', { t: 1 }],
  ],
};

// ---------------------------------------------------------------- T9 Sokoni
const P9 = {
  title: 'Matunda ya Bi. Neema',
  text: 'Bi. Neema huuza matunda sokoni. Ana maembe, machungwa na mananasi. Kila asubuhi huosha matunda yake na kuyapanga vizuri.\n\nWateja wengi hununua matunda yake kwa sababu ni safi na matamu. Bi. Neema huwapa wateja chenji sahihi. Leo mawingu meusi yametanda juu ya soko.',
  word: [
    ['wateja', 'watu wanaonunua bidhaa', ['watoto wadogo', 'M3_UFM_WORD_T9'], ...ws('M3_UFM_WORD_T9', 'Katika kifungu, "wateja" ni watu wanaonunua bidhaa.')('watu wanaouza bidhaa', 'matunda matamu'), 'Wateja ndio hununua matunda ya Bi. Neema.'],
    ['huosha', 'husafisha kwa maji', ...ws('M3_UFM_WORD_T9', 'Soma tena: huosha matunda yake, yaani huyasafisha kwa maji.')('hupika', 'huuza', 'hula'), 'Kuosha ni kusafisha kwa maji.'],
    ['kuyapanga', 'kuyaweka kwa mpangilio', ...ws('M3_UFM_WORD_T9', 'Soma tena: kuyapanga vizuri, yaani kuyaweka kwa mpangilio.')('kuyatupa', 'kuyapika', 'kuyaficha'), 'Kupanga ni kuweka vitu kwa mpangilio.'],
    ['yametanda', 'yameenea angani', ...ws('M3_UFM_WORD_T9', 'Soma tena: mawingu yametanda juu ya soko, yaani yameenea angani.')('yametoweka', 'yameanguka chini', 'yameuzwa'), 'Mawingu yametanda: yameenea juu ya soko.'],
  ],
  msg: [
    ['', 'Tukiuza bidhaa safi tunapata wateja wengi.', ['Bi. Neema ana maembe, machungwa na mananasi.', 'M3_UFM_MSG_T9'], ...ws('M3_UFM_MSG_T9', NOT_TOLD)('Mawingu meusi yametanda juu ya soko leo.', 'Bi. Neema huosha matunda kila asubuhi.'), 'Kifungu kizima kinaonyesha kwa nini Bi. Neema ana wateja wengi.'],
  ],
  guess: [
    ['Mawingu meusi yametanda juu ya soko. Nini kitatokea?', 'Mvua itanyesha na wauzaji watafunika bidhaa zao.', ['Jua kali litawaka na kukausha matunda yote.', 'M3_UFM_GUESS_T9'], ...ws('M3_UFM_GUESS_T9', 'Mawingu meusi ni dalili ya mvua.')('Bi. Neema atatupa matunda yake yote mtoni.', 'Soko litafungwa kwa mwaka mzima bila sababu.'), 'Mawingu meusi ni dalili ya mvua.'],
    ['Kesho asubuhi Bi. Neema atafanya nini kabla ya kuuza?', 'Ataosha matunda na kuyapanga vizuri.', ...ws('M3_UFM_GUESS_T9', 'Kifungu kinasema anafanya hivyo kila asubuhi.')('Atalala nyumbani hadi saa sita mchana.', 'Atauza matunda machafu bila kuyaosha.', 'Ataenda kuogelea baharini na wateja.'), 'Kila asubuhi huosha matunda na kuyapanga.'],
  ],
  lesson: [
    ['', 'Tunapaswa kuwa safi na waaminifu katika kazi zetu.', ['Bi. Neema huuza matunda yake sokoni kila siku.', 'M3_UFM_LESSON_T9'], ...ws('M3_UFM_LESSON_T9', NOT_LESSON)('Bi. Neema ana maembe, machungwa na mananasi mengi.', 'Mawingu meusi yametanda juu ya soko lote leo.'), 'Bi. Neema ni safi na mwaminifu, na anapata wateja wengi.'],
    ['', 'Tuwape wateja chenji sahihi.', ...ws('M3_UFM_LESSON_T9', NOT_LESSON)('Matunda ya Bi. Neema ni matamu.', 'Soko lina wateja wengi asubuhi.'), ['Tuwape wateja chenji kidogo.', 'M3_UFM_LESSON_T9', 'Bi. Neema huwapa wateja chenji sahihi. Hilo ndilo jambo la kuiga.'], 'Bi. Neema huwapa wateja chenji sahihi.'],
  ],
  fact: [
    ['Bi. Neema huuza nini?', 'matunda', ['Mama yangu huuza sukumawiki.', 'M3_UFM_OWN_T9'], ...ws('M3_UFM_OWN_T9', 'Jibu liko kwenye kifungu: Bi. Neema huuza matunda.')('nguo', 'samaki'), 'Sentensi ya kwanza inasema huuza matunda.', { t: 1 }],
    ['Bi. Neema huosha matunda yake lini?', 'asubuhi|kila asubuhi', ...ws('M3_UFM_OWN_T9', 'Jibu liko kwenye kifungu: Kila asubuhi huosha matunda yake.')('jioni', 'usiku', 'mchana'), 'Kifungu kinasema kila asubuhi.', { t: 1 }],
    ['Mawingu meusi yametanda wapi?', 'juu ya soko|sokoni', ...ws('M3_UFM_OWN_T9', 'Jibu liko kwenye kifungu: yametanda juu ya soko.')('juu ya shule', 'nyumbani', 'mtoni'), 'Sentensi ya mwisho inasema juu ya soko.', { t: 1 }],
    ['Bi. Neema huwapa wateja chenji ya namna gani?', 'sahihi|chenji sahihi', ...ws('M3_UFM_OWN_T9', 'Jibu liko kwenye kifungu: huwapa wateja chenji sahihi.')('kidogo', 'nyingi', 'chafu'), 'Kifungu kinasema chenji sahihi.', { t: 1 }],
  ],
};

export const FAMILIES = [
  ...reading('uzalendo', 'KUSOMA.T1_KUSOMA_KWA_UFAHAMU.UFAHAMU', P1),
  ...reading('kuzaliwa', 'KUSOMA.T3_KUSOMA_KWA_UFAHAMU.UFAHAMU', P3),
  ...reading('usalama', 'KUSOMA.T5_KUSOMA_KWA_UFAHAMU.UFAHAMU', P5),
  ...reading('dukani', 'KUSOMA.T7_KUSOMA_KWA_UFAHAMU.UFAHAMU', P7),
  ...reading('sokoni', 'KUSOMA.T9_KUSOMA_KWA_UFAHAMU.UFAHAMU', P9),
];
