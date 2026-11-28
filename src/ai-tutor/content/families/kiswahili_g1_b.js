// ============================================================================
// KISWAHILI GRADE 1, KUSOMA: usomaji mwafaka (where to start on a page, sitting and holding the book) and four very short
// passages (Themes 3, 5, 7, 9) with vocabulary, message, prediction, lesson and a fact to type. DRAFT families, all off.
// Written offline by Claude (19 Nov 2026), no model call. Each passage is original and grows the map's own reveal text
// (curriculum/kiswahili/g1.json) by a sentence or two. A picture the map's question mentions is told in words.
// Grade 1 letters its comprehension outcomes otherwise for Themes 7 and 9 (b: kutabiri, c: ujumbe), so those passages say so.
// A native Kiswahili speaker must check every passage and item: docs/qa/kiswahili-g1-review-2026-11-19.md.
// ============================================================================
import { H, one, reading } from './kiswahili_g1_lib.js';

const ws = (code, why) => (...w) => w.map(x => [x, code, why]);
const NOT_TOLD = 'Hilo ni jambo moja tu la kifungu. Ujumbe ni jambo kuu la kifungu kizima.';
const NOT_LESSON = 'Hilo ni jambo lililotokea, si funzo. Funzo ni jambo jema tunalojifunza.';
const NO_CLUE = 'Kifungu hakina dalili ya jambo hilo. Tabiri kwa kutumia yaliyosemwa kwenye kifungu.';

// ---------------------------------------------------------------- T1 usomaji mwafaka
const C_USM = 'KUSOMA.T1_USOMAJI_MWAFAKA.USOMAJI_MWAFAKA';
const USM_MACHO = [
  ['Unaanza kusoma ukurasa kutoka wapi?', 'juu upande wa kushoto', ['chini upande wa kulia', 'M1_USM_RIGHT_T1'], ['juu upande wa kulia', 'M1_USM_RIGHT_T1'], ['katikati ya ukurasa', 'M1_USM_RIGHT_T1'], 'Tunaanza kusoma juu, upande wa kushoto.'],
  ['Unapomaliza mstari wa kwanza, unaenda wapi?', 'mwanzo wa mstari wa pili, upande wa kushoto', ['popote ninapoona neno ninalolijua', 'M1_USM_SKIPLINE_T1'], ['mwisho wa mstari wa pili, upande wa kulia', 'M1_USM_SKIPLINE_T1'], ['mwanzo wa ukurasa wote tena', 'M1_USM_SKIPLINE_T1'], 'Mwisho wa mstari, tunarudi kushoto kwenye mstari unaofuata.'],
  ['Macho yako yanasoma kutoka upande gani?', 'kutoka kushoto kwenda kulia', ['kutoka kulia kwenda kushoto', 'M1_USM_RIGHT_T1'], ['kutoka chini kwenda juu', 'M1_USM_RIGHT_T1'], ['popote bila mpangilio wowote', 'M1_USM_SKIPLINE_T1'], 'Tunasoma kutoka kushoto kwenda kulia.'],
  ['Mstari wa kwanza wa kusoma uko wapi?', 'juu kabisa ya ukurasa', ['chini kabisa ya ukurasa', 'M1_USM_RIGHT_T1'], ['katikati ya ukurasa', 'M1_USM_RIGHT_T1'], ['upande wa kulia wa picha', 'M1_USM_RIGHT_T1'], 'Mstari wa kwanza uko juu kabisa ya ukurasa.'],
];
const USM_MKAO = [
  ['Mkao upi ni bora unaposoma?', 'kuketi wima, kitabu mezani', ['kulala juu ya meza, uso karibu na kitabu', 'M1_USM_POSTURE_T1'], ['kuegemea nyuma mbali na kitabu', 'M1_USM_POSTURE_T1'], ['kuinama sana, kichwa juu ya kitabu', 'M1_USM_POSTURE_T1'], 'Keti wima na kitabu kiwe mezani.'],
  ['Kitabu kiwe umbali gani na macho yako?', 'umbali wa mkono', ['karibu sana, kikigusa pua', 'M1_USM_POSTURE_T1'], ['mbali sana, mwisho wa chumba', 'M1_USM_POSTURE_T1'], ['chini sakafuni', 'M1_USM_POSTURE_T1'], 'Kitabu kiwe umbali wa mkono.'],
  ['Mgongo wako uwe vipi unaposoma?', 'wima', ['umepinda sana', 'M1_USM_POSTURE_T1'], ['umelala mezani', 'M1_USM_POSTURE_T1'], ['umegeuka nyuma', 'M1_USM_POSTURE_T1'], 'Tunaketi na mgongo wima.'],
  ['Unaposoma darasani, miguu yako iwe wapi?', 'sakafuni', ['juu ya meza', 'M1_USM_POSTURE_T1'], ['juu ya kiti', 'M1_USM_POSTURE_T1'], ['juu ya dawati la mwenzako', 'M1_USM_POSTURE_T1'], 'Miguu hukaa sakafuni tunapoketi vizuri.'],
];
const USM_KITABU = [
  ['Kitabu kiko sawa lini?', 'picha zikiwa wima na jalada mbele', ['picha zikiwa juu chini', 'M1_USM_UPSIDE_T1'], ['jalada likiwa nyuma, picha juu chini', 'M1_USM_UPSIDE_T1'], ['kitabu kikiwa kimefungwa', 'M1_USM_UPSIDE_T1'], 'Kitabu kiko sawa jalada likiwa mbele na picha zimesimama.'],
  ['Unashika kitabu vipi unaposoma?', 'wima, kwa mikono yote miwili', ['juu chini, picha zimepinduka', 'M1_USM_UPSIDE_T1'], ['kwa kidole kimoja tu, kikining\'inia', 'M1_USM_UPSIDE_T1'], ['nyuma mbele, jalada likiwa nyuma', 'M1_USM_UPSIDE_T1'], 'Shika kitabu wima kwa mikono miwili.'],
  ['Jalada la kitabu liwe upande gani unapoanza kusoma?', 'mbele, likikutazama', ['nyuma', 'M1_USM_UPSIDE_T1'], ['juu chini', 'M1_USM_UPSIDE_T1'], ['ndani ya mfuko', 'M1_USM_UPSIDE_T1'], 'Jalada huwa mbele, likikutazama.'],
  ['Picha za kitabu zinaonekanaje kitabu kikiwa sawa?', 'zimesimama wima', ['zimepinduka juu chini', 'M1_USM_UPSIDE_T1'], ['zimelala upande', 'M1_USM_UPSIDE_T1'], ['hazionekani kabisa', 'M1_USM_UPSIDE_T1'], 'Kitabu kikiwa sawa, picha zimesimama wima.'],
];

// ---------------------------------------------------------------- T3 Kuku wa Juma (outcomes a, b)
const P3 = {
  title: 'Kuku wa Juma',
  text: 'Juma ana kuku watano. Kuku wawili ni weupe. Kuku watatu ni weusi.\n\nJuma huwapa kuku wake mahindi. Juma anawapenda kuku wake.',
  word: [
    ['watano', 'idadi ya tano', ['watoto wadogo', 'M1_UFM_WORD_T3'], ...ws('M1_UFM_WORD_T3', 'Katika kifungu, "watano" ni idadi ya tano.')('rangi nyeupe', 'chakula cha kuku'), 'Kuku wawili na kuku watatu ni kuku watano.'],
    ['weupe', 'wenye rangi nyeupe', ...ws('M1_UFM_WORD_T3', 'Soma tena: kuku wawili ni weupe, yaani wana rangi nyeupe.')('wenye rangi nyeusi', 'wadogo sana', 'wengi sana'), 'Weupe ni wenye rangi nyeupe.'],
    ['huwapa', 'huwaletea kitu', ...ws('M1_UFM_WORD_T3', 'Soma tena: Juma huwapa kuku mahindi, yaani huwaletea mahindi.')('huwafukuza', 'huwauza', 'huwaficha'), 'Juma huwaletea kuku mahindi.'],
    ['anawapenda', 'anawajali sana', ...ws('M1_UFM_WORD_T3', 'Soma tena: Juma anawapenda kuku wake, kwa hiyo anawajali.')('anawachukia', 'anawaogopa', 'anawauza'), 'Juma anawajali kuku wake.'],
  ],
  msg: [
    ['', 'Juma ana kuku watano na anawapenda.', ['Kuku wawili wa Juma ni weupe sana.', 'M1_UFM_MSG_T3'], ...ws('M1_UFM_MSG_T3', NOT_TOLD)('Kuku watatu wa Juma ni weusi kabisa.', 'Juma huwapa kuku wake mahindi mengi.'), 'Kifungu kizima kinahusu kuku watano wa Juma.'],
    ['Umesoma kifungu. Kinahusu nini?', 'Kifungu kinahusu kuku wa Juma.', ['Sijui, nilikuwa nikisoma maneno tu.', 'M1_UFM_DECODE_T3', 'Soma tena polepole na ufikirie maana ya kila sentensi.'], ...ws('M1_UFM_DECODE_T3', 'Soma tena polepole: kila sentensi inawataja kuku wa Juma.')('Kifungu kinahusu mbuzi wa Juma.', 'Kifungu kinahusu shule ya Juma.'), 'Kila sentensi inawataja kuku wa Juma.'],
  ],
  fact: [
    ['Juma ana kuku wangapi?', 'watano|tano|5', ['Sisi tuna kuku kumi.', 'M1_UFM_OWN_T3'], ...ws('M1_UFM_OWN_T3', 'Jibu liko kwenye kifungu: Juma ana kuku watano.')('wawili', 'watatu'), 'Sentensi ya kwanza inasema kuku watano.', { t: 1 }],
    ['Kuku wangapi ni weupe?', 'wawili|2', ...ws('M1_UFM_OWN_T3', 'Jibu liko kwenye kifungu: Kuku wawili ni weupe.')('watano', 'watatu', 'wanne'), 'Kuku wawili ni weupe.', { t: 1 }],
    ['Kuku watatu wana rangi gani?', 'weusi|nyeusi', ...ws('M1_UFM_OWN_T3', 'Jibu liko kwenye kifungu: Kuku watatu ni weusi.')('weupe', 'wekundu', 'kijani'), 'Kuku watatu ni weusi.', { t: 1 }],
    ['Juma huwapa kuku wake nini?', 'mahindi', ...ws('M1_UFM_OWN_T3', 'Jibu liko kwenye kifungu: Juma huwapa kuku wake mahindi.')('maji', 'mkate', 'nyasi'), 'Juma huwapa mahindi.', { t: 1 }],
  ],
};

// ---------------------------------------------------------------- T5 Rafiki yangu (outcomes a, b)
const P5 = {
  title: 'Rafiki Yangu',
  text: 'Mimi ni Akinyi. Nina rafiki anayeitwa Wanjiku. Tunacheza pamoja shuleni.\n\nTunasaidiana kila siku. Wanjiku akianguka, mimi ninamwinua.',
  word: [
    ['tunasaidiana', 'kila mmoja anamsaidia mwenzake', ['tunasalimiana kila asubuhi', 'M1_UFM_WORD_T5'], ...ws('M1_UFM_WORD_T5', 'Katika kifungu, "tunasaidiana" ni kila mmoja anamsaidia mwenzake.')('tunagombana kila wakati', 'tunalala darasani pamoja'), 'Akinyi na Wanjiku husaidiana: kila mmoja humsaidia mwenzake.'],
    ['rafiki', 'mtu mnayependana na kucheza pamoja', ...ws('M1_UFM_WORD_T5', 'Soma tena: Akinyi na Wanjiku hucheza pamoja; ni marafiki.')('mtu asiyejulikana kabisa njiani', 'mwalimu mkuu wa shule yetu', 'mnyama wa kufugwa nyumbani'), 'Rafiki ni mtu mnayependana naye.'],
    ['ninamwinua', 'ninamsaidia kusimama', ...ws('M1_UFM_WORD_T5', 'Soma tena: Wanjiku akianguka, Akinyi humsaidia kusimama.')('ninamcheka', 'ninamwacha chini', 'ninamsukuma'), 'Kumwinua aliyeanguka ni kumsaidia kusimama.'],
    ['pamoja', 'wote kwa wakati mmoja', ...ws('M1_UFM_WORD_T5', 'Soma tena: tunacheza pamoja, yaani sote wawili.')('peke yangu', 'mbali mbali', 'kesho tu'), 'Pamoja ni wote kwa wakati mmoja.'],
  ],
  msg: [
    ['', 'Marafiki hucheza pamoja na kusaidiana.', ['Akinyi yuko shuleni na wanafunzi wengine.', 'M1_UFM_MSG_T5'], ...ws('M1_UFM_MSG_T5', NOT_TOLD)('Rafiki wa Akinyi anaitwa Wanjiku.', 'Wanjiku huanguka akicheza shuleni.'), 'Kifungu kizima kinahusu urafiki wa Akinyi na Wanjiku.'],
    ['Umesoma kifungu. Kinahusu nini?', 'Kifungu kinahusu Akinyi na rafiki yake Wanjiku.', ['Sijui, nilikuwa nikisoma maneno tu.', 'M1_UFM_DECODE_T5', 'Soma tena polepole na ufikirie maana ya kila sentensi.'], ...ws('M1_UFM_DECODE_T5', 'Soma tena polepole: kifungu kinawataja Akinyi na Wanjiku.')('Kifungu kinahusu mbwa wa Akinyi na paka.', 'Kifungu kinahusu chakula cha shuleni leo.'), 'Kifungu kinahusu Akinyi na rafiki yake.'],
  ],
  fact: [
    ['Rafiki wa Akinyi anaitwa nani?', 'Wanjiku', ['Otieno', 'M1_UFM_OWN_T5'], ...ws('M1_UFM_OWN_T5', 'Jibu liko kwenye kifungu: rafiki anayeitwa Wanjiku.')('Amina', 'Juma'), 'Kifungu kinasema rafiki anaitwa Wanjiku.', { t: 1 }],
    ['Akinyi na Wanjiku hucheza wapi?', 'shuleni', ...ws('M1_UFM_OWN_T5', 'Jibu liko kwenye kifungu: Tunacheza pamoja shuleni.')('nyumbani', 'sokoni', 'shambani'), 'Hucheza shuleni.', { t: 1 }],
    ['Wanjiku akianguka, Akinyi hufanya nini?', 'anamwinua|humwinua|ninamwinua|anamsaidia kusimama|humsaidia kusimama|ninamsaidia kusimama', ...ws('M1_UFM_OWN_T5', 'Jibu liko kwenye kifungu: Wanjiku akianguka, mimi ninamwinua.')('anamcheka', 'anakimbia', 'analia'), 'Akinyi humwinua.', { t: 1 }],
    ['Nani anasimulia kifungu hiki?', 'Akinyi', ...ws('M1_UFM_OWN_T5', 'Jibu liko kwenye kifungu: Mimi ni Akinyi.')('Wanjiku', 'mwalimu', 'mama'), 'Kifungu kinaanza: "Mimi ni Akinyi".', { t: 1 }],
  ],
};

// ---------------------------------------------------------------- T7 Baraka ni safi (a msamiati, b kutabiri, c ujumbe, d mafunzo)
const P7 = {
  title: 'Baraka ni Safi',
  msgOc: 'c', guessOc: 'b', factOc: 'c',
  text: 'Kila asubuhi Baraka huoga kwa maji na sabuni. Yeye husugua meno na kuchana nywele. Baraka huwa safi.\n\nKabla ya kula, yeye huosha mikono.',
  word: [
    ['husugua', 'husafisha kwa kusugua', ['husahau', 'M1_UFM_WORD_T7'], ...ws('M1_UFM_WORD_T7', 'Katika kifungu, "husugua" ni husafisha kwa kusugua.')('huvunja', 'hula'), 'Baraka husafisha meno kwa kuyasugua.'],
    ['huoga', 'husafisha mwili kwa maji', ...ws('M1_UFM_WORD_T7', 'Soma tena: huoga kwa maji na sabuni, yaani husafisha mwili.')('hulala', 'hukimbia', 'hupika'), 'Kuoga ni kusafisha mwili kwa maji.'],
    ['kuchana', 'kupanga nywele kwa kitana', ...ws('M1_UFM_WORD_T7', 'Soma tena: kuchana nywele, yaani kuzipanga kwa kitana.')('kukata nywele zote', 'kuosha vyombo', 'kuandika barua'), 'Kuchana ni kupanga nywele kwa kitana.'],
    ['safi', 'bila uchafu', ...ws('M1_UFM_WORD_T7', 'Soma tena: Baraka huoga kila siku, kwa hiyo yuko safi.')('mchafu sana', 'mgonjwa', 'mdogo'), 'Safi ni bila uchafu.'],
  ],
  msg: [
    ['', 'Tuoge na kusafisha mwili kila siku.', ['Baraka huchana nywele zake asubuhi.', 'M1_UFM_MSG_T7'], ...ws('M1_UFM_MSG_T7', NOT_TOLD)('Baraka huosha mikono kabla ya kula.', 'Baraka hutumia maji na sabuni.'), 'Kifungu kizima kinahusu usafi wa mwili.'],
  ],
  guess: [
    ['Mikono ya Baraka ni michafu, na chakula kiko tayari. Atafanya nini?', 'Ataosha mikono kwa sabuni.', ['Atakula moja kwa moja.', 'M1_UFM_GUESS_T7'], ...ws('M1_UFM_GUESS_T7', 'Kifungu kinasema Baraka huosha mikono kabla ya kula.')('Ataenda kulala bila kula.', 'Atafuta mikono kwa nguo zake.'), 'Baraka huosha mikono kabla ya kula.'],
    ['Kesho asubuhi Baraka atafanya nini?', 'Ataoga kwa maji na sabuni.', ...ws('M1_UFM_GUESS_T7', 'Kifungu kinasema "Kila asubuhi Baraka huoga".')('Atalala hadi mchana bila kuoga.', 'Atavaa nguo chafu za jana.', 'Ataenda shuleni bila kuoga.'), 'Kila asubuhi Baraka huoga.'],
  ],
  lesson: [
    ['', 'Tunapaswa kuweka miili yetu safi.', ['Baraka huoga kila asubuhi mapema.', 'M1_UFM_LESSON_T7'], ...ws('M1_UFM_LESSON_T7', NOT_LESSON)('Baraka husugua meno yake asubuhi.'), ['Tunapaswa kukaa wachafu kila siku.', 'M1_UFM_LESSON_T7', 'Baraka huwa safi. Hilo ndilo jambo la kuiga.'], 'Baraka hujiweka safi.'],
    ['', 'Tunawe mikono kabla ya kula.', ...ws('M1_UFM_LESSON_T7', NOT_LESSON)('Baraka ana sabuni na maji.', 'Baraka huchana nywele zake.'), ['Tule bila kunawa mikono yetu.', 'M1_UFM_LESSON_T7', 'Baraka huosha mikono kabla ya kula. Hilo ndilo la kuiga.'], 'Baraka huosha mikono kabla ya kula.'],
  ],
  fact: [
    ['Baraka huoga kwa nini?', 'maji na sabuni|maji|sabuni', ['Mimi huoga kwa maji moto.', 'M1_UFM_OWN_T7'], ...ws('M1_UFM_OWN_T7', 'Jibu liko kwenye kifungu: huoga kwa maji na sabuni.')('mafuta', 'mchanga'), 'Huoga kwa maji na sabuni.', { t: 1 }],
    ['Baraka huoga lini?', 'asubuhi|kila asubuhi', ...ws('M1_UFM_OWN_T7', 'Jibu liko kwenye kifungu: Kila asubuhi Baraka huoga.')('jioni', 'usiku', 'mchana'), 'Kila asubuhi.', { t: 1 }],
    ['Baraka huosha nini kabla ya kula?', 'mikono', ...ws('M1_UFM_OWN_T7', 'Jibu liko kwenye kifungu: Kabla ya kula, yeye huosha mikono.')('miguu', 'nguo', 'vyombo'), 'Huosha mikono.', { t: 1 }],
    ['Baraka husugua nini?', 'meno', ...ws('M1_UFM_OWN_T7', 'Jibu liko kwenye kifungu: Yeye husugua meno.')('viatu', 'sakafu', 'nywele'), 'Husugua meno.', { t: 1 }],
  ],
};

// ---------------------------------------------------------------- T9 Jikoni (a msamiati, b kutabiri, c ujumbe, d mafunzo)
const P9 = {
  title: 'Jikoni',
  msgOc: 'c', guessOc: 'b', factOc: 'c',
  text: 'Mama yuko jikoni. Anapika ugali na sukumawiki. Dada anaosha sufuria.\n\nMimi ninaweka sahani mezani. Chakula kiko tayari.',
  word: [
    ['sufuria', 'chombo cha kupikia', ['nywele za kondoo', 'M1_UFM_WORD_T9'], ...ws('M1_UFM_WORD_T9', 'Katika kifungu, "sufuria" ni chombo cha kupikia.')('sahani ya kulia', 'kiti cha jikoni'), 'Sufuria ni chombo cha kupikia.'],
    ['jikoni', 'mahali pa kupikia', ...ws('M1_UFM_WORD_T9', 'Soma tena: Mama yuko jikoni, anapika.')('mahali pa kulala', 'darasani', 'sokoni'), 'Jikoni ni mahali pa kupikia.'],
    ['tayari', 'kimeiva, tunaweza kula', ...ws('M1_UFM_WORD_T9', 'Soma tena: chakula kiko tayari, yaani kimeiva.')('bado kibichi', 'kimeungua', 'kimepotea'), 'Chakula kiko tayari: kimeiva.'],
    ['sukumawiki', 'mboga za majani', ...ws('M1_UFM_WORD_T9', 'Sukumawiki ni mboga za majani zinazopikwa na ugali.')('aina ya chai', 'tunda tamu', 'nyama ya kuku'), 'Sukumawiki ni mboga za majani.'],
  ],
  msg: [
    ['', 'Familia hushirikiana kupika chakula.', ['Dada anaosha sufuria kubwa jikoni.', 'M1_UFM_MSG_T9'], ...ws('M1_UFM_MSG_T9', NOT_TOLD)('Mama anapika ugali na sukumawiki.', 'Mimi ninaweka sahani juu ya meza.'), 'Kila mtu ana kazi: wote hushirikiana.'],
  ],
  guess: [
    ['Sahani ziko mezani na chakula kiko tayari. Familia itafanya nini?', 'Itakula chakula pamoja.', ['Italala.', 'M1_UFM_GUESS_T9'], ...ws('M1_UFM_GUESS_T9', NO_CLUE)('Itaenda sokoni kununua.', 'Itaosha nguo.'), 'Sahani na chakula viko tayari: ni wakati wa kula.'],
    ['Baada ya kula, sahani zitakuwa chafu. Dada atafanya nini?', 'Ataziosha sahani.', ...ws('M1_UFM_GUESS_T9', 'Dada huosha vyombo jikoni. Atafanya hivyo tena.')('Atazitupa nje.', 'Atalala juu yake.', 'Atazificha kabatini.'), 'Dada huosha vyombo.'],
  ],
  lesson: [
    ['', 'Tunapaswa kuwasaidia wazazi kazi za jikoni.', ['Mama anapika ugali na sukumawiki jikoni.', 'M1_UFM_LESSON_T9'], ...ws('M1_UFM_LESSON_T9', NOT_LESSON)('Dada anaosha sufuria kubwa ya ugali.'), ['Tuwaachie wazazi kazi zote za jikoni.', 'M1_UFM_LESSON_T9', 'Dada na mimi tunamsaidia mama. Hilo ndilo jambo la kuiga.'], 'Watoto humsaidia mama jikoni.'],
    ['', 'Kila mtu katika familia afanye sehemu yake.', ...ws('M1_UFM_LESSON_T9', NOT_LESSON)('Chakula kiko tayari mezani sasa hivi.', 'Mimi ninaweka sahani juu ya meza.'), ['Mtu mmoja tu afanye kazi zote za nyumbani.', 'M1_UFM_LESSON_T9', 'Kila mtu katika kifungu ana kazi yake. Hilo ndilo la kuiga.'], 'Kila mtu ana kazi yake.'],
  ],
  fact: [
    ['Mama anapika nini?', 'ugali na sukumawiki|ugali|sukumawiki', ['Mama yangu anapika wali.', 'M1_UFM_OWN_T9'], ...ws('M1_UFM_OWN_T9', 'Jibu liko kwenye kifungu: Anapika ugali na sukumawiki.')('chapati', 'samaki'), 'Mama anapika ugali na sukumawiki.', { t: 1 }],
    ['Mama yuko wapi?', 'jikoni', ...ws('M1_UFM_OWN_T9', 'Jibu liko kwenye kifungu: Mama yuko jikoni.')('sokoni', 'shambani', 'shuleni'), 'Mama yuko jikoni.', { t: 1 }],
    ['Dada anaosha nini?', 'sufuria', ...ws('M1_UFM_OWN_T9', 'Jibu liko kwenye kifungu: Dada anaosha sufuria.')('sahani', 'nguo', 'viatu'), 'Dada anaosha sufuria.', { t: 1 }],
    ['Mimi ninaweka nini mezani?', 'sahani', ...ws('M1_UFM_OWN_T9', 'Jibu liko kwenye kifungu: Mimi ninaweka sahani mezani.')('sufuria', 'vitabu', 'maua'), 'Ninaweka sahani mezani.', { t: 1 }],
  ],
};

export const FAMILIES = [
  ...one('usomaji.macho', C_USM, USM_MACHO, { oc: 'c', tag: 'macho', hints: H('Tunasoma kama tunavyoandika: kushoto kwenda kulia.', 'Ukurasa huanza juu.') }),
  ...one('usomaji.mkao', C_USM, USM_MKAO, { oc: 'a', tag: 'mkao', hints: H('Keti wima unaposoma.', 'Kitabu kiwe mezani, mbali kidogo na macho.') }),
  ...one('usomaji.kitabu', C_USM, USM_KITABU, { oc: 'b', tag: 'kitabu', hints: H('Kitabu kiwe wima, jalada mbele.', 'Picha zisimame, zisipinduke.') }),
  ...reading('kuku', 'KUSOMA.T3_KUSOMA_KWA_UFAHAMU.UFAHAMU', P3),
  ...reading('rafiki', 'KUSOMA.T5_KUSOMA_KWA_UFAHAMU_K.UFAHAMU', P5),
  ...reading('usafi', 'KUSOMA.T7_KUSOMA_KWA_UFAHAMU.UFAHAMU', P7),
  ...reading('jikoni', 'KUSOMA.T9_KUSOMA_KWA_UFAHAMU.UFAHAMU', P9),
];
