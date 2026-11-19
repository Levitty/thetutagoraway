// ============================================================================
// KISWAHILI GRADE 2, KUSOMA KWA UFAHAMU (Themes 1, 3, 5, 7, 9): five short passages for seven-year-olds, each with its
// vocabulary, message, prediction, lesson and a fact to type. DRAFT families, all off for children.
// Written offline by Claude (19 Nov 2026), no model call. Each passage is original and grows the map's own reveal text
// (curriculum/kiswahili/g2.json) by a sentence or two, so the library's lines fit it. A picture the map's reveal question
// mentions is told in words. Reading aloud is the teacher's (see the non-question file).
// A native Kiswahili speaker must check every passage and item: docs/qa/kiswahili-g2-review-2026-11-19.md.
// ============================================================================
import { reading } from './kiswahili_g2_lib.js';

const ws = (code, why) => (...w) => w.map(x => [x, code, why]);
const NOT_TOLD = 'Hilo ni tukio moja tu la kifungu. Ujumbe ni jambo kuu la kifungu kizima.';
const NOT_LESSON = 'Hilo ni tukio la kifungu, si funzo. Funzo ni jambo jema tunalojifunza kwa maisha yetu.';
const NO_CLUE = 'Kifungu hakina dalili ya jambo hilo. Tabiri kwa kutumia yaliyosemwa kwenye kifungu.';

// ---------------------------------------------------------------- T1 Shuleni
const P1 = {
  title: 'Siku ya Kwanza Shuleni',
  text: 'Leo ni siku ya kwanza ya Neema shuleni. Mwalimu alimkaribisha darasani kwa tabasamu. Neema alipata rafiki mpya anayeitwa Amani.\n\nWalikaa pamoja na kusoma kitabu cha hadithi. Kengele ilipolia, watoto wote walitoka nje.',
  word: [
    ['alimkaribisha', 'alimpokea kwa furaha', ['alimkasirisha', 'M2_UFM_WORD_T1'], ...ws('M2_UFM_WORD_T1', 'Soma tena: mwalimu alimkaribisha kwa tabasamu, yaani alimpokea kwa furaha.')('alimfukuza', 'alimficha'), 'Mwalimu alitabasamu: alimpokea Neema kwa furaha.'],
    ['tabasamu', 'uso wa furaha', ...ws('M2_UFM_WORD_T1', 'Soma tena: mwalimu alimkaribisha kwa tabasamu, yaani kwa uso wa furaha.')('machozi mengi', 'hasira kali', 'kelele kubwa'), 'Tabasamu ni uso wa furaha.'],
    ['mpya', 'aliyempata leo', ...ws('M2_UFM_WORD_T1', 'Soma tena: Neema alipata rafiki mpya siku yake ya kwanza.')('wa zamani sana', 'mzee sana', 'mgonjwa'), 'Rafiki mpya ni rafiki aliyempata leo.'],
    ['kengele', 'kitu kinacholia kuonyesha wakati', ...ws('M2_UFM_WORD_T1', 'Soma tena: kengele ilipolia, watoto walitoka nje.')('kitabu cha hadithi tamu', 'mlango mkubwa wa darasa', 'kiti cha mwalimu darasani'), 'Kengele hulia kuonyesha wakati wa kutoka.'],
  ],
  msg: [
    ['', 'Shule ni mahali pazuri pa kupata marafiki na kujifunza.', ['Neema alipata rafiki mpya anayeitwa Amani shuleni.', 'M2_UFM_MSG_T1'], ...ws('M2_UFM_MSG_T1', NOT_TOLD)('Kengele ilipolia, watoto wote walitoka nje ya darasa.', 'Mwalimu alimkaribisha Neema darasani kwa tabasamu.'), 'Kifungu kizima kinaonyesha Neema akipata rafiki na kusoma shuleni.'],
  ],
  guess: [
    ['Kengele imelia na watoto wametoka nje. Watafanya nini?', 'Watacheza wakati wa mapumziko.', ['Watalala darasani hadi jioni.', 'M2_UFM_GUESS_T1'], ...ws('M2_UFM_GUESS_T1', NO_CLUE)('Watarudi nyumbani kulala.', 'Watapika chakula uwanjani.'), 'Kengele ikilia na watoto wakitoka nje, ni wakati wa mapumziko.'],
    ['Kesho asubuhi, Neema atafanya nini akimwona Amani?', 'Atamsalimu rafiki yake kwa furaha.', ...ws('M2_UFM_GUESS_T1', 'Neema na Amani ni marafiki wapya. Rafiki humsalimu rafiki.')('Atakimbia na kujificha nyuma ya mti.', 'Atamwambia kwamba hamjui hata kidogo.', 'Atalala darasani bila kusema neno.'), 'Neema na Amani ni marafiki.'],
  ],
  lesson: [
    ['', 'Tunapaswa kuwakaribisha wanafunzi wapya kwa upendo.', ['Mwalimu alitabasamu alipomwona Neema darasani.', 'M2_UFM_LESSON_T1'], ...ws('M2_UFM_LESSON_T1', NOT_LESSON)('Watoto walitoka nje kengele ilipolia shuleni.', 'Neema na Amani walisoma kitabu cha hadithi.'), 'Mwalimu na Amani walimpokea Neema vizuri.'],
    ['', 'Tuwe marafiki wema kwa wenzetu shuleni.', ...ws('M2_UFM_LESSON_T1', NOT_LESSON)('Leo ni siku ya kwanza ya Neema shuleni.', 'Kengele ya shule ililia kwa sauti kubwa.'), ['Tusiongee na wanafunzi wapya darasani.', 'M2_UFM_LESSON_T1', 'Amani alikaa na Neema na kusoma naye. Hilo ndilo jambo jema la kuiga.'], 'Amani alikuwa rafiki mwema kwa Neema.'],
  ],
  fact: [
    ['Rafiki mpya wa Neema anaitwa nani?', 'Amani', ['Juma', 'M2_UFM_OWN_T1'], ...ws('M2_UFM_OWN_T1', 'Jibu liko kwenye kifungu: rafiki mpya anayeitwa Amani.')('Baraka', 'Wanjiru'), 'Kifungu kinasema rafiki mpya anaitwa Amani.', { t: 1 }],
    ['Nani alimkaribisha Neema darasani?', 'mwalimu', ...ws('M2_UFM_OWN_T1', 'Jibu liko kwenye kifungu: Mwalimu alimkaribisha darasani.')('mama', 'Amani', 'baba'), 'Mwalimu ndiye aliyemkaribisha Neema.', { t: 1 }],
    ['Neema na Amani walisoma nini?', 'kitabu cha hadithi|kitabu|hadithi', ...ws('M2_UFM_OWN_T1', 'Jibu liko kwenye kifungu: walisoma kitabu cha hadithi.')('gazeti', 'barua', 'ubao'), 'Walisoma kitabu cha hadithi.', { t: 1 }],
    ['Watoto walifanya nini kengele ilipolia?', 'walitoka nje|walitoka', ...ws('M2_UFM_OWN_T1', 'Jibu liko kwenye kifungu: watoto wote walitoka nje.')('walilala', 'walikula', 'waliimba'), 'Kengele ilipolia, watoto walitoka nje.', { t: 1 }],
  ],
};

// ---------------------------------------------------------------- T3 Chakula
const P3 = {
  title: 'Chakula cha Baraka',
  text: 'Kila asubuhi, Baraka hula uji na ndizi. Mchana hula wali, maharagwe na mboga. Jioni hunywa maziwa.\n\nMama husema chakula bora hutupa nguvu na afya. Baraka ni mzima na mwenye nguvu.',
  word: [
    ['afya', 'hali ya mwili kuwa mzima bila ugonjwa', ['nyanya nyekundu za kupikia mboga', 'M2_UFM_WORD_T3'], ...ws('M2_UFM_WORD_T3', 'Katika kifungu, "afya" ni hali ya mwili kuwa mzima bila ugonjwa.')('nguvu nyingi za kubeba mizigo mizito', 'chakula cha mchana cha wali na maharagwe'), 'Mtu mwenye afya ni mzima, hana ugonjwa.'],
    ['bora', 'kizuri sana', ...ws('M2_UFM_WORD_T3', 'Soma tena: chakula bora hutupa nguvu na afya, kwa hiyo ni kizuri sana.')('kibaya', 'kidogo sana', 'kichafu'), 'Chakula bora ni chakula kizuri sana kwa mwili.'],
    ['nguvu', 'uwezo wa kufanya kazi', ...ws('M2_UFM_WORD_T3', 'Soma tena: chakula bora hutupa nguvu, yaani uwezo wa kufanya kazi.')('usingizi', 'njaa kali', 'ugonjwa'), 'Nguvu ni uwezo wa kufanya kazi na kucheza.'],
    ['mzima', 'hana ugonjwa', ...ws('M2_UFM_WORD_T3', 'Soma tena: Baraka ni mzima na mwenye nguvu, yaani hana ugonjwa.')('ana njaa', 'amelala', 'ni mdogo'), 'Mtoto mzima hana ugonjwa.'],
  ],
  msg: [
    ['', 'Tule chakula bora ili tuwe na nguvu na afya.', ['Baraka hula uji na ndizi kila asubuhi.', 'M2_UFM_MSG_T3'], ...ws('M2_UFM_MSG_T3', NOT_TOLD)('Mchana Baraka hula wali, maharagwe na mboga.', 'Jioni Baraka hunywa kikombe cha maziwa.'), 'Kifungu kizima kinaonyesha faida ya chakula bora.'],
  ],
  guess: [
    ['Siku moja Baraka anakataa kula mboga. Mama atafanya nini?', 'Atamweleza umuhimu wa kula mboga.', ['Atampa pipi badala ya mboga.', 'M2_UFM_GUESS_T3'], ...ws('M2_UFM_GUESS_T3', 'Mama anajua chakula bora hutupa nguvu na afya. Atamweleza Baraka.')('Atazitupa mboga zote nje ya nyumba.', 'Atamwambia asile chakula tena.'), 'Mama husema chakula bora hutupa nguvu na afya.'],
    ['Kesho asubuhi Baraka atakula nini?', 'uji na ndizi', ...ws('M2_UFM_GUESS_T3', 'Kifungu kinasema "Kila asubuhi, Baraka hula uji na ndizi".')('wali na maharagwe', 'pipi na soda', 'maziwa ya jioni'), 'Kila asubuhi hula uji na ndizi.'],
  ],
  lesson: [
    ['', 'Tunapaswa kula vyakula vya aina mbalimbali.', ['Baraka hula wali na maharagwe mchana.', 'M2_UFM_LESSON_T3'], ...ws('M2_UFM_LESSON_T3', NOT_LESSON)('Mama husema maneno mengi kuhusu chakula.'), ['Tunapaswa kula pipi na soda kila siku.', 'M2_UFM_LESSON_T3', 'Baraka hula uji, wali, maharagwe, mboga na maziwa. Hilo ndilo jambo la kuiga.'], 'Baraka hula vyakula vingi tofauti.'],
    ['', 'Tuwasikilize wazazi wanapotushauri kuhusu chakula.', ...ws('M2_UFM_LESSON_T3', NOT_LESSON)('Baraka hunywa maziwa jioni kabla ya kulala.', 'Mama hupika uji na ndizi kila asubuhi mapema.'), ['Tusile mboga hata kama mama anatushauri sana.', 'M2_UFM_LESSON_T3', 'Mama humshauri Baraka vizuri. Tunafaa kuwasikiliza wazazi.'], 'Mama humshauri Baraka kuhusu chakula bora.'],
  ],
  fact: [
    ['Baraka hula nini asubuhi?', 'uji na ndizi|uji|ndizi', ['chai', 'M2_UFM_OWN_T3'], ...ws('M2_UFM_OWN_T3', 'Jibu liko kwenye kifungu: Kila asubuhi, Baraka hula uji na ndizi.')('wali', 'mkate'), 'Kila asubuhi hula uji na ndizi.', { t: 1 }],
    ['Baraka hunywa nini jioni?', 'maziwa', ...ws('M2_UFM_OWN_T3', 'Jibu liko kwenye kifungu: Jioni hunywa maziwa.')('chai', 'soda', 'maji'), 'Jioni hunywa maziwa.', { t: 1 }],
    ['Mchana Baraka hula wali na nini?', 'maharagwe na mboga|maharagwe|mboga', ...ws('M2_UFM_OWN_T3', 'Jibu liko kwenye kifungu: Mchana hula wali, maharagwe na mboga.')('nyama', 'samaki', 'ugali'), 'Mchana hula wali, maharagwe na mboga.', { t: 1 }],
    ['Nani husema chakula bora hutupa nguvu?', 'mama', ...ws('M2_UFM_OWN_T3', 'Jibu liko kwenye kifungu: Mama husema chakula bora hutupa nguvu.')('baba', 'mwalimu', 'Baraka'), 'Mama ndiye husema hivyo.', { t: 1 }],
  ],
};

// ---------------------------------------------------------------- T5 Wanyama
const P5 = {
  title: 'Mbwa wa Kiprono',
  text: 'Kiprono ana mbwa anayeitwa Simba. Kila siku humpa chakula na maji. Simba hupenda kucheza na Kiprono uwanjani.\n\nUsiku, Simba hulinda nyumba dhidi ya wezi. Akisikia sauti ngeni, hubweka kwa nguvu.',
  word: [
    ['hulinda', 'huangalia ili pasiwe na hatari', ['hulima shamba kwa jembe kubwa', 'M2_UFM_WORD_T5'], ...ws('M2_UFM_WORD_T5', 'Katika kifungu, "hulinda" ni huangalia ili pasiwe na hatari.')('hulala usiku kucha bila kuamka', 'hula chakula kingi kila siku'), 'Simba huangalia nyumba usiku ili wezi wasiingie.'],
    ['wezi', 'watu wanaoiba', ...ws('M2_UFM_WORD_T5', 'Soma tena: Simba hulinda nyumba dhidi ya wezi, yaani watu wanaoiba.')('wageni wema', 'watoto wadogo', 'walimu'), 'Wezi ni watu wanaoiba.'],
    ['hubweka', 'hutoa sauti ya mbwa', ...ws('M2_UFM_WORD_T5', 'Soma tena: Simba hubweka kwa nguvu, yaani hutoa sauti ya mbwa.')('hulia kama paka', 'hunyamaza', 'hulala'), 'Mbwa hubweka: hutoa sauti yake kubwa.'],
    ['sauti ngeni', 'sauti isiyojulikana', ...ws('M2_UFM_WORD_T5', 'Soma tena: sauti ngeni ni sauti ambayo Simba haijui.')('sauti ya mama', 'sauti tamu ya wimbo', 'kimya kabisa'), 'Kitu kigeni ni kitu kisichojulikana.'],
  ],
  msg: [
    ['', 'Tukiwatunza wanyama wetu, nao hutusaidia.', ['Simba hupenda kucheza na Kiprono uwanjani.', 'M2_UFM_MSG_T5'], ...ws('M2_UFM_MSG_T5', NOT_TOLD)('Kiprono humpa Simba chakula na maji kila siku.', 'Simba hubweka kwa nguvu akisikia sauti.'), 'Kiprono humtunza Simba, na Simba hulinda nyumba.'],
  ],
  guess: [
    ['Usiku, mtu asiyejulikana amefika langoni. Simba atafanya nini?', 'Atabweka ili kuwaamsha watu.', ['Atalala bila kusikia chochote.', 'M2_UFM_GUESS_T5'], ...ws('M2_UFM_GUESS_T5', 'Kifungu kinasema Simba hubweka akisikia sauti ngeni.')('Atamkaribisha mgeni kwa furaha.', 'Atakula chakula chote cha Kiprono.'), 'Simba hubweka akisikia sauti ngeni.'],
    ['Kiprono akisahau kumpa Simba maji siku moja, Simba atasikiaje?', 'Atasikia kiu.', ...ws('M2_UFM_GUESS_T5', 'Simba hupewa maji kila siku. Bila maji atasikia kiu.')('Atafurahi sana.', 'Atapata nguvu zaidi.', 'Atakua haraka.'), 'Mnyama asiyepewa maji husikia kiu.'],
  ],
  lesson: [
    ['', 'Tunapaswa kuwatunza wanyama wetu.', ['Kiprono humpa mbwa maji kila siku.', 'M2_UFM_LESSON_T5'], ...ws('M2_UFM_LESSON_T5', NOT_LESSON)('Simba hupenda kucheza uwanjani.'), ['Tusiwape wanyama wetu chakula.', 'M2_UFM_LESSON_T5', 'Kiprono humpa Simba chakula na maji. Hilo ndilo jambo la kuiga.'], 'Kiprono humtunza Simba vizuri.'],
    ['', 'Tuwe na huruma kwa wanyama.', ...ws('M2_UFM_LESSON_T5', NOT_LESSON)('Simba hulinda nyumba usiku.', 'Mbwa hubweka kwa nguvu.'), ['Tuwaache wanyama bila maji.', 'M2_UFM_LESSON_T5', 'Kiprono humpa Simba maji kila siku. Hiyo ni huruma.'], 'Kiprono anamjali Simba.'],
  ],
  fact: [
    ['Mbwa wa Kiprono anaitwa nani?', 'Simba', ['Bobi', 'M2_UFM_OWN_T5'], ...ws('M2_UFM_OWN_T5', 'Jibu liko kwenye kifungu: mbwa anayeitwa Simba.')('Juma', 'Chui'), 'Kifungu kinasema mbwa anaitwa Simba.', { t: 1 }],
    ['Kiprono humpa Simba nini kila siku?', 'chakula na maji|chakula|maji', ...ws('M2_UFM_OWN_T5', 'Jibu liko kwenye kifungu: Kila siku humpa chakula na maji.')('mpira', 'nguo', 'kitanda'), 'Humpa chakula na maji.', { t: 1 }],
    ['Simba hulinda nyumba lini?', 'usiku', ...ws('M2_UFM_OWN_T5', 'Jibu liko kwenye kifungu: Usiku, Simba hulinda nyumba.')('mchana', 'asubuhi', 'jioni'), 'Simba hulinda nyumba usiku.', { t: 1 }],
    ['Simba hucheza na Kiprono wapi?', 'uwanjani', ...ws('M2_UFM_OWN_T5', 'Jibu liko kwenye kifungu: hucheza na Kiprono uwanjani.')('shuleni', 'jikoni', 'sokoni'), 'Hucheza uwanjani.', { t: 1 }],
  ],
};

// ---------------------------------------------------------------- T7 Nyumbani
const P7 = {
  title: 'Sebule Yetu',
  text: 'Sebuleni kwetu kuna viti vinne, meza na runinga. Kila Jumamosi, mimi na dada yangu hupangusa vumbi na kufagia sakafu.\n\nMama hupanga maua mezani. Sebule huwa safi na nadhifu.',
  word: [
    ['sakafu', 'sehemu ya chini ya chumba tunayoikanyaga', ['safari ndefu ya kwenda mjini kwa basi', 'M2_UFM_WORD_T7'], ...ws('M2_UFM_WORD_T7', 'Katika kifungu, "sakafu" ni sehemu ya chini ya chumba tunayoikanyaga.')('ukuta mrefu ulio pembeni mwa chumba', 'paa la nyumba linalotukinga na mvua'), 'Tunafagia sakafu: sehemu ya chini tunayoikanyaga.'],
    ['hupangusa', 'husafisha kwa kitambaa', ...ws('M2_UFM_WORD_T7', 'Soma tena: hupangusa vumbi, yaani huliondoa kwa kitambaa.')('hupanga', 'hupika', 'huvunja'), 'Kupangusa ni kusafisha kwa kitambaa.'],
    ['nadhifu', 'safi na yenye mpangilio', ...ws('M2_UFM_WORD_T7', 'Soma tena: sebule huwa safi na nadhifu baada ya kusafishwa.')('chafu sana', 'yenye kelele', 'ndogo mno'), 'Kitu nadhifu ni safi na kimepangwa vizuri.'],
    ['runinga', 'televisheni', ...ws('M2_UFM_WORD_T7', 'Runinga ni kifaa cha kutazama picha na habari: televisheni.')('redio', 'simu', 'saa'), 'Runinga ni televisheni.'],
  ],
  msg: [
    ['', 'Tushirikiane kuweka nyumba yetu safi.', ['Sebuleni kwetu kuna viti vinne.', 'M2_UFM_MSG_T7'], ...ws('M2_UFM_MSG_T7', NOT_TOLD)('Mama hupanga maua mazuri mezani.', 'Sebule yetu ina meza na runinga.'), 'Kifungu kizima kinaonyesha familia ikisafisha pamoja.'],
  ],
  guess: [
    ['Wageni wanabisha mlango wa sebule. Watoto watafanya nini?', 'Watawakaribisha wageni sebuleni.', ['Watajificha chini ya meza kubwa.', 'M2_UFM_GUESS_T7'], ...ws('M2_UFM_GUESS_T7', 'Sebule ni safi na nadhifu, tayari kwa wageni.')('Watafunga mlango na kuondoka.', 'Watazima runinga na kulala.'), 'Sebule ni safi: watoto watawakaribisha wageni.'],
    ['Jumamosi ijayo, watoto watafanya nini sebuleni?', 'Watapangusa vumbi na kufagia sakafu.', ...ws('M2_UFM_GUESS_T7', 'Kifungu kinasema "Kila Jumamosi".')('Watachafua sebule kwa matope mengi.', 'Watatazama runinga siku nzima.', 'Watapeleka viti vyote vinne nje.'), 'Kila Jumamosi husafisha sebule.'],
  ],
  lesson: [
    ['', 'Tunapaswa kusaidia kazi za nyumbani.', ['Kuna runinga kubwa sebuleni kwetu.', 'M2_UFM_LESSON_T7'], ...ws('M2_UFM_LESSON_T7', NOT_LESSON)('Mama hupanga maua mezani kila wiki.'), ['Tuwaachie wazazi kazi zote za nyumbani.', 'M2_UFM_LESSON_T7', 'Watoto husaidia kusafisha sebule. Hilo ndilo jambo la kuiga.'], 'Watoto husaidia kazi za nyumbani.'],
    ['', 'Tufanye kazi pamoja na ndugu zetu.', ...ws('M2_UFM_LESSON_T7', NOT_LESSON)('Sebule yetu huwa safi na nadhifu.', 'Dada yangu hufagia sakafu ya sebule.'), ['Kila mtu afanye kazi yake peke yake.', 'M2_UFM_LESSON_T7', 'Mimi na dada yangu tunafanya kazi pamoja. Hilo ndilo jambo la kuiga.'], 'Mimi na dada yangu husafisha pamoja.'],
  ],
  fact: [
    ['Watoto husafisha sebule siku gani?', 'Jumamosi', ['Jumapili', 'M2_UFM_OWN_T7'], ...ws('M2_UFM_OWN_T7', 'Jibu liko kwenye kifungu: Kila Jumamosi.')('Ijumaa', 'Jumatatu'), 'Kifungu kinasema kila Jumamosi.', { t: 1 }],
    ['Kuna viti vingapi sebuleni?', 'vinne|viti vinne|4', ...ws('M2_UFM_OWN_T7', 'Jibu liko kwenye kifungu: kuna viti vinne.')('vitatu', 'vitano', 'viwili'), 'Sebuleni kuna viti vinne.', { t: 1 }],
    ['Mama hupanga nini mezani?', 'maua', ...ws('M2_UFM_OWN_T7', 'Jibu liko kwenye kifungu: Mama hupanga maua mezani.')('vikombe', 'vitabu', 'sahani'), 'Mama hupanga maua.', { t: 1 }],
    ['Nani husafisha sebule pamoja nami?', 'dada yangu|dada', ...ws('M2_UFM_OWN_T7', 'Jibu liko kwenye kifungu: mimi na dada yangu.')('kaka yangu', 'baba', 'bibi'), 'Mimi na dada yangu husafisha.', { t: 1 }],
  ],
};

// ---------------------------------------------------------------- T9 Afya
const P9 = {
  title: 'Amina Hospitalini',
  text: 'Amina alikuwa na homa. Mama alimpeleka hospitalini. Daktari alimpima na kumpa dawa.\n\nAmina alimeza dawa kama daktari alivyosema. Baada ya siku tatu, Amina alipona.',
  word: [
    ['homa', 'ugonjwa wa mwili kuwa na joto jingi', ['hema la kulala ndani yake porini', 'M2_UFM_WORD_T9'], ...ws('M2_UFM_WORD_T9', 'Katika kifungu, "homa" ni ugonjwa wa mwili kuwa na joto jingi.')('chakula kitamu cha mchana cha mtoto', 'safari ndefu ya kwenda hospitalini'), 'Amina alikuwa mgonjwa: alikuwa na homa.'],
    ['alimpima', 'alimchunguza kujua ugonjwa', ...ws('M2_UFM_WORD_T9', 'Soma tena: daktari alimpima, yaani alimchunguza ili ajue ugonjwa.')('alimpikia chakula kitamu', 'alimpeleka nyumbani kwao', 'alimwimbia wimbo mzuri'), 'Daktari humchunguza mgonjwa ili ajue ugonjwa wake.'],
    ['alipona', 'alikuwa mzima tena', ...ws('M2_UFM_WORD_T9', 'Soma tena: baada ya siku tatu alipona, yaani akawa mzima tena.')('aliugua zaidi', 'alilala', 'alichoka sana'), 'Kupona ni kuwa mzima tena.'],
    ['alimeza', 'alipitisha kooni hadi tumboni', ...ws('M2_UFM_WORD_T9', 'Soma tena: alimeza dawa, yaani aliipitisha kooni hadi tumboni.')('aliitupa nje ya dirisha', 'aliificha chini ya kitanda', 'aliiuza kwa rafiki yake'), 'Kumeza ni kupitisha kitu kooni hadi tumboni.'],
  ],
  msg: [
    ['', 'Tukiugua twende hospitalini mapema tupate matibabu.', ['Amina alienda hospitalini pamoja na mama yake.', 'M2_UFM_MSG_T9'], ...ws('M2_UFM_MSG_T9', NOT_TOLD)('Daktari alimpima Amina na kumpa dawa nzuri.', 'Amina alipona baada ya siku tatu nyumbani.'), 'Kifungu kizima kinaonyesha faida ya kwenda hospitalini mapema.'],
  ],
  guess: [
    ['Amina amepona. Asubuhi anabeba begi lake la shule. Atafanya nini?', 'Atarudi shuleni.', ['Atarudi hospitalini.', 'M2_UFM_GUESS_T9'], ...ws('M2_UFM_GUESS_T9', 'Begi la shule ni dalili ya kwenda shuleni.')('Atalala kitandani.', 'Ataenda sokoni kuuza.'), 'Amina amepona na amebeba begi la shule.'],
    ['Siku nyingine Amina akiugua tena, mama atafanya nini?', 'Atampeleka hospitalini mapema.', ...ws('M2_UFM_GUESS_T9', 'Kifungu kinaonyesha mama akimpeleka Amina hospitalini alipougua.')('Atamwacha nyumbani bila dawa.', 'Atampa pipi badala ya dawa.', 'Atampeleka sokoni kununua nguo.'), 'Mama alimpeleka hospitalini alipougua.'],
  ],
  lesson: [
    ['', 'Tunapaswa kumeza dawa kama daktari anavyoagiza.', ['Daktari alimpima Amina kwa makini sana.', 'M2_UFM_LESSON_T9'], ...ws('M2_UFM_LESSON_T9', NOT_LESSON)('Mama alimpeleka Amina hospitalini mapema.'), ['Tunapaswa kutupa dawa tunazopewa na daktari.', 'M2_UFM_LESSON_T9', 'Amina alimeza dawa kama daktari alivyosema, akapona. Hilo ndilo la kuiga.'], 'Amina alimeza dawa vizuri akapona.'],
    ['', 'Tuwaeleze wazazi tunapojisikia wagonjwa.', ...ws('M2_UFM_LESSON_T9', NOT_LESSON)('Amina alikuwa na homa kali siku hiyo.', 'Daktari alimpa Amina dawa ya homa.'), ['Tuufiche ugonjwa wetu kwa wazazi wetu.', 'M2_UFM_LESSON_T9', 'Mama alijua Amina ni mgonjwa, akampeleka hospitalini. Tuwaeleze wazazi.'], 'Mama alimsaidia Amina alipokuwa mgonjwa.'],
  ],
  fact: [
    ['Amina alipona baada ya siku ngapi?', 'tatu|siku tatu|3', ['wiki moja', 'M2_UFM_OWN_T9'], ...ws('M2_UFM_OWN_T9', 'Jibu liko kwenye kifungu: Baada ya siku tatu.')('mbili', 'tano'), 'Kifungu kinasema baada ya siku tatu.', { t: 1 }],
    ['Nani alimpeleka Amina hospitalini?', 'mama', ...ws('M2_UFM_OWN_T9', 'Jibu liko kwenye kifungu: Mama alimpeleka hospitalini.')('baba', 'daktari', 'mwalimu'), 'Mama ndiye aliyempeleka.', { t: 1 }],
    ['Amina alikuwa na ugonjwa gani?', 'homa', ...ws('M2_UFM_OWN_T9', 'Jibu liko kwenye kifungu: Amina alikuwa na homa.')('kikohozi', 'jeraha', 'tumbo'), 'Sentensi ya kwanza inasema homa.', { t: 1 }],
    ['Daktari alimpa Amina nini?', 'dawa', ...ws('M2_UFM_OWN_T9', 'Jibu liko kwenye kifungu: Daktari alimpima na kumpa dawa.')('pipi', 'chakula', 'maji'), 'Daktari alimpa dawa.', { t: 1 }],
  ],
};

export const FAMILIES = [
  ...reading('shuleni', 'KUSOMA.T1_KUSOMA_UFAHAMU_KUSOM.UFAHAMU', P1),
  ...reading('chakula', 'KUSOMA.T3_KUSOMA_KWA_UFAHAMU_K.UFAHAMU', P3),
  ...reading('wanyama', 'KUSOMA.T5_KUSOMA_KWA_UFAHAMU.UFAHAMU', P5),
  ...reading('nyumbani', 'KUSOMA.T7_KUSOMA_KWA_UFAHAMU_K.UFAHAMU', P7),
  ...reading('afya', 'KUSOMA.T9_KUSOMA_KWA_UFAHAMU.UFAHAMU', P9),
];
