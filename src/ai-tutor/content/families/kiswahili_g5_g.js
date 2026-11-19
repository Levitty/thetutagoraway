// ============================================================================
// KISWAHILI GRADE 5, THE SKILLS OF THE DEEPER MAP THAT HAD NO FAMILY (19 Nov 2026, HOREB_QUESTIONS_PLAN.md): matamshi, maamkuzi,
// lugha rasmi, masimulizi, ushairi, kusoma kwa sauti, kusoma kidijitali, makala, matini ya kuchagua, chapa ya tarakilishi, insha
// za wasifu, masimulizi na maelezo, baruapepe. Two families per skill from one pool (kiswahili_q_kit.js): choose and spot.
// DRAFT families, all off for children. Written offline by Claude, no model call. A question tests the recognition half of a
// writing, reading-aloud or speaking outcome; the writing, the reading and the speaking stay with the teacher
// (docs/qa/kiswahili-g5-non-question-outcomes-2026-11-19.md). A native Kiswahili teacher must check every item, first those in
// docs/qa/kiswahili-g5-native-check-2026-11-19.md.
// ============================================================================
import * as L from './kiswahili_g5_lib.js';
import { SKILLS } from '../curriculumMap.kiswahili.g5.js';
import { kwPair, partsCase } from './kiswahili_q_kit.js';

const X = kwPair(L, SKILLS, 5);
const H = (a, b) => [a, b];

// ---- insha cases shared by the three themes of each kind (each theme gives its own sentences)
const wasifu = (t) => [
  [`Ni sentensi ipi inafaa katika insha ya wasifu "${t.title}"?`, t.good[0], 'Insha ya wasifu humweleza mtu jinsi alivyo: sura yake, tabia yake na kazi yake.',
    ['Siku moja tulienda sokoni tukapotea njiani kabisa.', 'STORY'], ['Rafiki yangu ana baiskeli mpya ya rangi ya bluu.', 'OFFTOPIC'], [t.empty, 'DETAIL']],
  [t.pictureQ, t.good[1], 'Picha dhahiri hutokana na maelezo kamili: rangi, nguo, vitendo na vifaa.', [t.emptyShort, 'DETAIL'], [t.storyLine, 'STORY']],
  [`Ni sentensi ipi imeandikwa sahihi katika insha "${t.title}"?`, t.agree[0], t.agreeWhy, [t.agree[1], 'AGREE'], [t.agree[2], 'AGREE']],
  [t.agree2Q, t.agree2[0], t.agree2Why, [t.agree2[1], 'AGREE'], [t.agree2[2], 'AGREE']],
  [`Katika insha "${t.title}", ni sentensi ipi haifai?`, t.off, 'Sentensi isiyohusu mada ya insha huondolewa.', [t.on[0], 'OFFTOPIC'], [t.on[1], 'OFFTOPIC']],
  partsCase(t.title),
  ['Ni sentensi ipi ni ya insha ya wasifu, si ya masimulizi?', t.good[2], 'Wasifu humweleza mtu jinsi alivyo; masimulizi husimulia kilichotokea siku fulani.', [t.stories[0], 'STORY'], [t.stories[1], 'STORY']],
];
const maelezo = (t) => [
  [`Ni sentensi ipi inafaa katika insha ya maelezo "${t.title}"?`, t.good[0], 'Insha ya maelezo hueleza jambo au jinsi ya kulifanya, hatua kwa hatua.',
    ['Siku moja tulienda sokoni tukapotea njiani kabisa.', 'STORY'], ['Rafiki yangu ana baiskeli mpya ya rangi ya bluu.', 'OFFTOPIC'], [t.empty, 'DETAIL']],
  [`Ni sentensi ipi inajenga picha dhahiri katika insha "${t.title}"?`, t.good[1], 'Maelezo kamili (nini, wapi, lini, vipi) hujenga picha akilini mwa msomaji.',
    ['Tunafanya mambo mazuri sana kila siku.', 'DETAIL'], [t.emptyShort, 'DETAIL'], [t.storyLine, 'STORY'], [t.empty, 'DETAIL']],
  [`Ni mpangilio upi wa hatua unafaa katika insha "${t.title}"?`, t.steps[0], 'Hatua hufuatana jinsi zinavyofanywa: ya kwanza kwanza, ya mwisho mwishoni.', [t.steps[1], 'STEPS'], [t.steps[2], 'STEPS']],
  [`Katika insha "${t.title}", ni sentensi ipi haifai?`, t.off, 'Sentensi isiyohusu mada ya insha huondolewa.', [t.on[0], 'OFFTOPIC'], [t.on[1], 'OFFTOPIC']],
  partsCase(t.title),
  ['Ni sentensi ipi ni ya insha ya maelezo, si ya masimulizi?', t.good[2], 'Maelezo hueleza jinsi jambo hufanywa; masimulizi husimulia kilichotokea siku fulani.', [t.stories[0], 'STORY'], [t.stories[1], 'STORY']],
];
const masimulizi = (t) => [
  [`Ni sentensi ipi ni mwanzo mzuri wa insha ya masimulizi "${t.title}"?`, t.open, 'Masimulizi huanza kwa tukio lililotokea, si kwa maelezo ya jumla au ukweli wa kitabu.', [t.facts[0], 'FACTS'], [t.facts[1], 'FACTS']],
  ['Ni sentensi ipi inafaa katika masimulizi ya jambo lililotokea zamani?', t.past[0], 'Jambo lililokwisha kutokea husimuliwa kwa wakati uliopita (-li-).', [t.past[1], 'TENSE'], [t.past[2], 'TENSE']],
  [`Ni mpangilio upi wa matukio unafaa katika insha "${t.title}"?`, t.order[0], 'Matukio husimuliwa jinsi yalivyotokea: mwanzo, kati na mwisho.', [t.order[1], 'ORDER'], [t.order[2], 'ORDER']],
  [`Ni hitimisho lipi bora la insha "${t.title}"?`, t.end, 'Hitimisho hufunga insha kwa funzo au hisia, si kwa neno moja.', ['Mwisho.', 'END'], ...t.endWrongs],
  ['Ni sentensi ipi inaendeleza masimulizi haya vizuri?', t.next[0], 'Masimulizi husonga mbele kwa viunganishi kama "kisha", kwa wakati uliopita.', ...t.nextWrongs],
  ['Insha ya masimulizi inapaswa kuishaje?', 'kwa aya ya hitimisho yenye funzo au hisia', 'Hitimisho ni aya inayofunga insha, si neno moja.', ['kwa neno "Mwisho." peke yake', 'END'], ['ghafla, baada ya tukio la mwisho', 'END']],
  ...t.extra,
];
const sauti = (t) => [
  [`Ni usomaji upi ni wa ufasaha: "${t.line}"?`, t.line, 'Usomaji wa ufasaha husoma maneno kwa pamoja, kwa kasi ya kuzungumza.', [t.byWord, 'WORDBYWORD'], [t.bySyll, 'WORDBYWORD']],
  ['Ni kasi ipi ifaayo ya kusoma kifungu darasani?', 'kasi ya kuzungumza, ili kila neno lisikike', 'Kasi ya kuzungumza humwezesha msikilizaji kusikia na kuelewa kila neno.', ['haraka iwezekanavyo, ili umalize kwanza', 'RACE'], ['polepole sana, neno moja baada ya jingine', 'WORDBYWORD']],
  [`Sentensi "${t.question}" inasomwa vipi?`, 'sauti hupanda mwishoni kwa sababu ni swali', 'Swali husomwa kwa sauti inayopanda mwishoni.', ['kwa sauti ileile ya sentensi ya kawaida', 'FLAT'], ['kwa haraka bila kusimama popote', 'RACE']],
  [`Unasoma: "${t.exclaim}" Unasimama kidogo wapi?`, `kwenye koma baada ya "${t.exclaimWord}" na kwenye alama ya hisi`, 'Msomaji husimama kidogo kwenye koma na kwenye kikomo au alama ya hisi.', ['hakuna mahali; unasoma sentensi yote moja kwa moja', 'NOPAUSE'], ['baada ya kila neno', 'WORDBYWORD']],
  [`Neno "${t.word}" linatamkwa vipi?`, t.say[0], 'Kila sauti hutamkwa wazi kama ilivyoandikwa.', [t.say[1], 'SOUND'], [t.say[2], 'SOUND']],
  [t.errQ, t.errA, 'Msomaji bora hutamka kila sauti wazi bila kubadilisha herufi.', ['anasoma kwa kasi mno kuliko kasi ya kuzungumza', 'RACE'], ['hasimami kwenye koma', 'NOPAUSE']],
  [`Sentensi "${t.joy}" inasomwa vipi?`, 'kwa sauti yenye furaha na mshangao', 'Alama ya hisi huonyesha hisia: msomaji huionyesha kwa sauti yake.', ['kwa sauti tulivu ya kawaida bila hisia', 'FLAT'], ['kwa haraka bila kusimama baada ya alama ya hisi', 'NOPAUSE']],
];
const kidijitali = (t) => [
  [`Kifungu "${t.file}" kimehifadhiwa ndani ya folda "Kiswahili". Utakifunguaje?`, `fungua folda "Kiswahili", kisha bonyeza mara mbili faili "${t.file}"`, 'Faili iliyo ndani ya folda huonekana tu baada ya kufungua folda hiyo.',
    [`tafuta "${t.file}" kwenye skrini ya mwanzo bila kufungua folda`, 'FOLDER'], ['bonyeza folda "Kiswahili" mara moja tu kisha usubiri', 'FOLDER']],
  [`Unatafuta habari kuhusu ${t.about}. Utaandika nini kwenye kisanduku cha kutafutia?`, t.keys, 'Maneno machache muhimu, yaliyoandikwa sawa, huleta majibu bora.', [`naomba unipe habari zote kuhusu ${t.about} tafadhali`, 'SEARCH'], [t.badKeys, 'SEARCH']],
  [`Ukiwa unasoma, ujumbe unatokea: "${t.popup}" Ufanye nini?`, 'usibonyeze; funga ujumbe na umwambie mwalimu', 'Ujumbe wa zawadi na matangazo yanaweza kuwa hatari: usiyabonyeze.', ['bonyeza haraka ili upokee zawadi kabla haijaisha', 'POPUP'], ['bonyeza kisha uandike jina lako', 'POPUP']],
  ['Tovuti inauliza jina lako kamili, shule yako na nambari ya simu ya mzazi kabla ya kusoma. Ufanye nini?', 'usijaze; tumia tovuti salama aliyokupa mwalimu', 'Maelezo binafsi hayatolewi kwa tovuti usiyoijua.', ['jaza ili uweze kusoma kifungu', 'SITE'], ['jaza jina na shule tu, bila nambari ya simu', 'SITE']],
  ['Ni hatua ipi huja kwanza unapotafuta kifungu mtandaoni?', 'washa tarakilishi na ufungue kivinjari', 'Huwezi kutafuta wala kusoma kabla ya kuwasha tarakilishi na kufungua kivinjari.', ['andika maneno ya kutafutia kwenye kisanduku', 'ORDER'], ['soma kifungu ulichokipata', 'ORDER']],
  ['Ni mpangilio upi sahihi wa kufungua kifungu kilichohifadhiwa?', 'washa tarakilishi, fungua folda, bonyeza faili mara mbili, soma', 'Hatua hufuatana: washa, fungua folda, fungua faili, kisha soma.', ['soma, fungua folda, washa tarakilishi, bonyeza faili mara mbili', 'ORDER'], ['bonyeza faili mara mbili, washa tarakilishi, soma, fungua folda', 'ORDER']],
  [`Ni tovuti ipi salama ya kusoma kifungu kuhusu ${t.about}?`, 'tovuti ya maktaba aliyoipendekeza mwalimu', 'Tovuti salama ni zile alizopendekeza mwalimu au mzazi.', ['tovuti ya kwanza inayotokea, hata ikiwa na matangazo mengi', 'SITE'], ['tovuti inayotaka nambari ya simu kabla ya kusoma', 'SITE']],
];
const matini = (t) => [
  [`Unataka kusoma kuhusu ${t.about}. Utachaguaje kitabu?`, 'kwa kusoma anwani, maelezo ya nyuma na ukurasa wa kwanza', 'Anwani, maelezo ya nyuma na ukurasa wa kwanza huonyesha kitabu kinahusu nini na kiwango chake.',
    ['kwa picha nzuri na rangi za kuvutia za jalada peke yake', 'COVER'], ['kwa kuchagua kitabu kinene kuliko vyote rafuni', 'COVER']],
  [`Ukisoma ukurasa wa kwanza wa "${t.title}" na hujui maneno mengi sana, ufanye nini?`, 'chagua matini nyingine iliyo ya kiwango chako', 'Matini ya kiwango chako hukuwezesha kuelewa na kufurahia kusoma.', ['endelea kusoma kitabu hicho hata kama huelewi chochote', 'LEVEL'], ['acha kusoma vitabu vyote kabisa', 'LEVEL']],
  [`Ujumbe wa matini "${t.title}" ni upi?`, t.msg, 'Ujumbe ni funzo la matini nzima kwa sentensi moja, si anwani wala jambo dogo.', [t.title, 'TITLEMSG'], [t.detail[0], 'DETAIL'], [t.detail[1], 'DETAIL']],
  [`Ni ipi ni ujumbe wa matini kuhusu ${t.about}?`, t.msg2, 'Ujumbe ni funzo la matini nzima, si jambo moja dogo lililotajwa.', [t.detail[1], 'DETAIL'], [t.detail[2], 'DETAIL']],
  ...t.kinds.map(([q, r, a, b]) => [q, r, 'Kila aina ya matini ina sifa zake: shairi lina beti, hadithi ina wahusika, gazeti lina habari za siku.', [a, 'KIND'], [b, 'KIND']]),
  ...t.words.map(([q, r, a, b]) => [q, r, 'Maana ya neno jipya hutokana na sentensi iliyomo, si jinsi neno linavyofanana na jingine.', [a, 'WORD'], [b, 'WORD']]),
];

const WASIFU_T1 = { title: 'Mpishi Hodari wa Kijiji Chetu',
  good: ['Mama Neema ni mfupi, mnene kiasi, na ana tabasamu pana.', 'Huvaa aproni nyeupe na kukoroga mchuzi kwa mwiko mrefu.', 'Mama Neema ni mpole na huwasaidia watoto wa jirani.'],
  empty: 'Mama Neema ni mzuri sana na ni mpishi mzuri.', emptyShort: 'Mama Neema hupika vizuri sana kila siku.', storyLine: 'Jana Mama Neema alipika, kisha akaenda kulala.',
  pictureQ: 'Ni sentensi ipi inajenga picha dhahiri ya Mama Neema akipika?',
  agree: ['Mama Neema hupika vyakula vitamu.', 'Mama Neema hupika vyakula mitamu.', 'Mama Neema hupika vyakula matamu.'], agreeWhy: 'Kivumishi hufuata ngeli ya nomino: vyakula (KI-VI) vitamu.',
  agree2Q: 'Ni sentensi ipi imeandikwa sahihi kuhusu jiko la Mama Neema?', agree2: ['Ana sufuria kubwa na vijiko virefu.', 'Ana sufuria mkubwa na vijiko mirefu.', 'Ana sufuria kubwa na vijiko marefu.'], agree2Why: 'Sufuria (N) ni kubwa; vijiko (KI-VI) ni virefu.',
  off: 'Timu yetu ya mpira ilishinda mechi jana.', on: ['Wageni hufurahia chapati zake laini na tamu.', 'Mama Neema huamka alfajiri kuwasha moto jikoni.'],
  stories: ['Jana tulimtembelea Mama Neema tukala chakula.', 'Asubuhi moja Mama Neema alichoma chapati zote.'] };
const WASIFU_T6 = { title: 'Mwalimu Wangu Mwadilifu',
  good: ['Mwalimu Achieng ni mrefu, mpole na husikiliza kila mwanafunzi.', 'Huwapa wanafunzi wote alama walizopata, bila upendeleo.', 'Mwalimu Achieng hupenda kuvaa kitenge cha rangi ya kijani.'],
  empty: 'Mwalimu wetu ni mzuri sana kwa kila mtu.', emptyShort: 'Mwalimu Achieng ni mwalimu mzuri.', storyLine: 'Jana Mwalimu Achieng alichelewa kufika shuleni.',
  pictureQ: 'Ni sentensi ipi inaonyesha uadilifu wa Mwalimu Achieng kwa picha dhahiri?',
  agree: ['Ana macho makubwa ya upole.', 'Ana macho mikubwa ya upole.', 'Ana macho vikubwa ya upole.'], agreeWhy: 'Macho ni ya ngeli ya LI-YA (jicho, macho): macho makubwa.',
  agree2Q: 'Ni sentensi ipi imeandikwa sahihi kuhusu darasa lake?', agree2: ['Darasa lake lina madawati safi na vitabu vipya.', 'Darasa lake lina madawati safi na vitabu mipya.', 'Darasa lake lina madawati safi na vitabu mapya.'], agree2Why: 'Vitabu (KI-VI) ni vipya.',
  off: 'Simba ni mnyama mkali anayeishi mbugani.', on: ['Mwalimu Achieng husema ukweli hata ukiwa mgumu.', 'Huwahi kufika darasani kabla ya kengele kulia.'],
  stories: ['Asubuhi moja Mwalimu Achieng alituletea zawadi.', 'Jana tulimtembelea Mwalimu Achieng nyumbani kwake.'] };

const MAELEZO_T5 = { title: 'Jinsi ya Kupambana na Umaskini Nyumbani',
  good: ['Kwanza, tunapanda mboga kwenye kitalu nyuma ya nyumba.', 'Tunauza sukuma wiki ya ziada sokoni kila Jumamosi.', 'Pili, tunanunua tu vitu tunavyohitaji kweli.'],
  empty: 'Umaskini ni mbaya sana kwa kila mtu.', emptyShort: 'Umaskini ni mbaya.', storyLine: 'Jumamosi iliyopita tuliuza mboga tukapata pesa nyingi.',
  steps: ['panga bajeti, panda mboga, uza ziada, weka akiba', 'weka akiba, uza ziada, panda mboga, panga bajeti', 'uza ziada, panga bajeti, weka akiba, panda mboga'],
  off: 'Timu yetu ya shule ilishinda mechi jana.', on: ['Tunaweka akiba kidogo kila wiki katika kibubu.', 'Tunazima taa tusizotumia ili tupunguze gharama.'],
  stories: ['Jana baba alinunua redio mpya mjini.', 'Siku moja tulikosa chakula tukalala njaa.'] };
const MAELEZO_T7 = { title: 'Jinsi ya Kutunza Mazingira ya Shule',
  good: ['Kila Ijumaa, tunaokota taka na kuzitupa kwenye pipa.', 'Tunapanda maua ya waridi kando ya njia ya darasa.', 'Kisha, tunatenganisha taka za plastiki na za karatasi.'],
  empty: 'Mazingira ni muhimu sana kwetu sote.', emptyShort: 'Mazingira ni muhimu.', storyLine: 'Jana tulipanda maua kisha tukaenda nyumbani.',
  steps: ['okota taka, tenganisha taka, tupa kwenye pipa, panda maua', 'panda maua, tupa kwenye pipa, tenganisha taka, okota taka', 'tupa kwenye pipa, okota taka, panda maua, tenganisha taka'],
  off: "Mjomba wangu anafuga ng'ombe wengi kijijini.", on: ['Tunamwagilia maua yaliyo kando ya madarasa kila jioni.', 'Tunafagia madarasa na korido kila asubuhi.'],
  stories: ['Jana tulipata zawadi ya shule safi zaidi kaunti nzima.', 'Siku moja mvua ilinyesha tukakosa kufagia madarasa.'] };
const MAELEZO_T9 = { title: 'Jinsi ya Kujikinga na Malaria',
  good: ['Kwanza, lala ndani ya chandarua kilichotiwa dawa kila usiku.', 'Fyeka nyasi ndefu zinazozunguka nyumba ili mbu wakose maficho.', 'Mwisho, nenda kliniki mara moja ukipata homa.'],
  empty: 'Malaria ni ugonjwa mbaya sana kwa watu.', emptyShort: 'Malaria ni mbaya.', storyLine: 'Jana baba alifyeka nyasi kisha akapumzika kivulini.',
  steps: ['fyeka nyasi, fukia madimbwi, lala ndani ya chandarua, nenda kliniki ukiugua', 'nenda kliniki ukiugua, lala ndani ya chandarua, fukia madimbwi, fyeka nyasi', 'lala ndani ya chandarua, nenda kliniki ukiugua, fyeka nyasi, fukia madimbwi'],
  off: 'Tulinunua sare mpya ya shule mwezi uliopita.', on: ['Funga madirisha na milango mapema kila jioni.', 'Nenda kliniki mara unapopata homa au kutetemeka.'],
  stories: ['Mwaka jana dada yangu aliugua malaria.', 'Usiku mmoja mbu walituuma sote.'] };

const HINT_WASIFU = H('Insha ya wasifu humweleza mtu, mahali au kitu jinsi kilivyo, kwa maelezo yanayojenga picha.', 'Kaa kwenye mada, epuka kusimulia matukio, na upatanishe kivumishi na nomino yake.');
const HINT_MAELEZO = H('Insha ya maelezo hueleza jambo au jinsi ya kulifanya, kwa mpangilio wa hatua.', 'Tumia maelezo kamili yanayojenga picha na ubaki kwenye mada.');
const HINT_MASIMULIZI = H('Insha ya masimulizi husimulia matukio yaliyotokea, kwa mpangilio na kwa wakati uliopita.', 'Ina anwani, mwanzo, kati na hitimisho lenye funzo, kwa Kiswahili sanifu.');
const HINT_SAUTI = H('Msomaji bora husoma kwa kasi ya kuzungumza na husimama kidogo kwenye koma na kikomo.', 'Sauti hupanda kwa swali, huonyesha hisia kwa alama ya hisi, na kila sauti hutamkwa wazi.');
const HINT_KID = H('Faili iko ndani ya folda: fungua folda kwanza.', 'Tumia maneno machache muhimu kutafuta, na usibonyeze matangazo wala kutoa maelezo yako binafsi.');
const HINT_MATINI = H('Chagua matini kwa anwani, maelezo ya nyuma na ukurasa wa kwanza, kwa kiwango chako.', 'Ujumbe ni funzo la matini nzima; maana ya neno jipya hutokana na sentensi yake.');
const HINT_BARUAPEPE = H('Baruapepe ina sehemu: Kwa (anwani ya baruapepe), Kichwa, salamu, ujumbe na hitimisho.', 'Haina anwani ya posta wala tarehe juu kama barua ya karatasi, na huandikwa kwa Kiswahili sanifu.');

export const FAMILIES = [
  // ---- KUSIKILIZA NA KUZUNGUMZA
  ...X('matamshi.fvszlr', 'KUSIKI.T1_MATAMSHI_BORA_SAUTI_.MATAMSHI', { oc: 'a', topic: 'kuhusu sauti /f/ na /v/, /s/ na /z/, /l/ na /r/, /th/ na /dh/', h: H('Sikiliza au soma kila sauti: /f/ au /v/, /s/ au /z/, /l/ au /r/, /th/ au /dh/.', 'Sauti moja ikibadilika, maana ya neno hubadilika au neno halipo kabisa.') }, [
    ['Mama alinunua ___ sokoni kwa ajili ya chakula cha jioni.', 'viazi', 'Neno ni "viazi": lina /v/ mwanzoni na /z/ katikati.', ['fiazi', 'SPELL'], ['viasi', 'SPELL']],
    ['Juma alimwandikia ___ yake barua ndefu.', 'rafiki', '"Rafiki" huandikwa kwa /r/ mwanzoni na /f/ katikati.', ['lafiki', 'SPELL'], ['raviki', 'SPELL']],
    ['Bibi ana pete ya ___ aliyopewa na babu.', 'dhahabu', '"Dhahabu" huanza kwa sauti /dh/.', ['thahabu', 'SPELL'], ['zahabu', 'SPELL']],
    ['Tulifanya ___ ndefu kwenda Mombasa kwa basi.', 'safari', '"Safari" ina /s/, /f/ na /r/: sa-fa-ri.', ['zafari', 'SPELL'], ['savari', 'SPELL'], ['safali', 'SPELL']],
    ['Katika sentensi "Mama anafua nguo kwa sabuni", neno "fua" lina maana gani?', 'kuosha nguo kwa maji na sabuni', 'Kufua ni kuosha nguo. Kuvua ni kutoa nguo mwilini au kukamata samaki: ni neno jingine.', ['kutoa nguo mwilini', 'SWAP'], ['ni sawa na "vua"; ni neno moja', 'SAME']],
    ['Katika sentensi "Tutapiga kura kumchagua kiranja", neno "kura" lina maana gani?', 'chaguo la mtu katika uchaguzi', '"Kura" ni chaguo katika uchaguzi; "kula" ni kutia chakula mdomoni.', ['kutia chakula mdomoni', 'SWAP'], ['ni sawa na "kula"; ni neno moja', 'SAME']],
    ['Maneno "saa" na "zaa" yana maana moja?', 'Hapana, ni maneno mawili yenye maana tofauti', 'Saa ni kipimo cha wakati; kuzaa ni kupata mtoto au matunda.', ['Ndiyo, ni neno moja linalotamkwa kwa njia mbili', 'SAME'], ['Ndiyo, yote mawili yanamaanisha wakati', 'SAME']],
    ['Ni kipi ni kitanzandimi cha sauti /f/ na /v/?', 'Fundi Fumo alifuma vifuko vitatu vya Vivian.', 'Kitanzandimi hurudiarudia sauti zinazokaribiana, hapa /f/ na /v/, ili kuzoeza ulimi.', ['Mama alipika wali na maharagwe jana jioni.', 'TWISTER'], ['Wanafunzi walicheza mpira uwanjani kwa furaha.', 'TWISTER']],
    ['Ni kipi ni kitanzandimi cha sauti /l/ na /r/?', 'Lori la Rehema lilirudi likiwa limelowa.', 'Kitanzandimi hiki kinarudiarudia /l/ na /r/ katika maneno yanayofuatana.', ['Baba yetu ni mkulima hodari sana kijijini.', 'TWISTER'], ['Tulienda shuleni mapema leo asubuhi.', 'TWISTER']],
    ['Neno "safari" lina silabi zipi?', 'sa-fa-ri', 'Silabi za Kiswahili kwa kawaida huishia kwa irabu: sa-fa-ri.', ['saf-a-ri', 'SYLL'], ['s-afa-ri', 'SYLL'], ['sa-far-i', 'SYLL']],
    ['Neno "zawadi" lina silabi zipi?', 'za-wa-di', 'Kila silabi hapa ni konsonanti na irabu: za-wa-di.', ['zaw-a-di', 'SYLL'], ['z-awa-di', 'SYLL'], ['za-wad-i', 'SYLL']],
  ]),
  ...X('maamkuzi.miktadha', 'KUSIKI.T2_MAAMKUZI_NA_MAAGANO.MAAMKUZI_MIKTADHA', { oc: ['b', 'a'], topic: 'kuhusu maamkuzi na maagano', h: H('Fikiria ni nani unayemsalimu, ni saa ngapi, na yuko katika hali gani.', 'Mkubwa huamkiwa kwa "Shikamoo" naye hujibu "Marahaba"; mgonjwa hupewa pole kwanza.') }, [
    ['Unamtembelea rafiki aliyelazwa hospitalini. Unasema nini kwanza?', 'Pole sana rafiki yangu. Unaendeleaje?', 'Mgonjwa hupewa pole kwanza, kisha unauliza hali yake.', ['Habari yako rafiki? Mimi ni mzima sana!', 'SICK'], ['Niaje msee? Uko poa?', 'ENGLISH'], ['Usiku mwema rafiki yangu.', 'TIME']],
    ['Mtoto anamwamkia mzee. Mtoto anasema nini?', 'Shikamoo', 'Mdogo humwamkia mkubwa kwa "Shikamoo", naye mkubwa hujibu "Marahaba".', ['Marahaba', 'REPLY_MARAHABA'], ['Sasa mzee', 'ENGLISH']],
    ['Umemwamkia bibi "Shikamoo". Bibi atajibu nini?', 'Marahaba', 'Jibu la "Shikamoo" ni "Marahaba".', ['Shikamoo', 'REPLY_MARAHABA'], ['Hi mjukuu', 'ENGLISH']],
    ['Unaondoka kwa jirani saa tatu asubuhi. Unaagaje?', 'Kwaheri, uwe na siku njema!', 'Asubuhi tunaagana kwa kutakiana siku njema; "usiku mwema" ni wa usiku.', ['Usiku mwema, lala salama!', 'TIME'], ['Bye, tutaonana!', 'ENGLISH']],
    ['Unakutana na mwalimu jioni karibu na duka. Unamsalimu vipi?', 'Shikamoo mwalimu. Habari za jioni?', 'Jioni tunauliza "habari za jioni", na mwalimu ni mkubwa: shikamoo.', ['Shikamoo mwalimu. Habari za asubuhi?', 'TIME'], ['Niaje mwalimu?', 'ENGLISH']],
    ['Mwenzako ameanguka na kuumia goti uwanjani. Unamwambia nini?', 'Pole sana! Umeumia sana?', 'Aliyeumia hupewa pole kwanza.', ['Hongera sana!', 'SICK'], ['Sorry sana, msee.', 'ENGLISH']],
    ['Ni salamu ipi ya Kiswahili sanifu ya kumwamkia mzee?', 'Shikamoo mzee.', '"Shikamoo" ni salamu ya heshima kwa mkubwa.', ['Niaje mzee?', 'ENGLISH'], ['Marahaba mzee.', 'REPLY_MARAHABA']],
  ]),
  ...X('lugha.rasmi', 'KUSIKI.T9_MAZUNGUMZO_YA_KIMUKT.LUGHA_RASMI', { oc: ['a', 'b'], topic: 'kuhusu lugha katika miktadha rasmi', h: H('Muktadha rasmi ni kama kliniki, ofisi ya shule, ofisi ya Chifu na gwaride.', 'Huko tunatumia Kiswahili sanifu, cheo cha mtu, na tunasubiri zamu yetu kuzungumza.') }, [
    ['Ni muktadha upi ni rasmi?', 'kumweleza daktari dalili za ugonjwa kliniki', 'Kliniki ni mahali rasmi; tunazungumza kwa heshima na lugha sanifu.', ['kupiga soga na binamu yako sebuleni nyumbani', 'SETTING'], ['kucheza na marafiki uwanjani', 'SETTING']],
    ['Daktari anakuuliza unajisikiaje. Unajibu vipi?', 'Ninaumwa na kichwa na nina homa tangu jana, daktari.', 'Kwa daktari tunaeleza dalili wazi kwa Kiswahili sanifu.', ['Niko poa tu daktari, ni ka-homa.', 'SHENG'], ['Kichwa inaniuma mbaya sana, na homa iko tangu jana msee.', 'SHENG']],
    ['Unaingia ofisini kwa Mwalimu Mkuu. Unasema nini?', 'Shikamoo Mwalimu Mkuu. Naomba kuingia.', 'Mkuu wa shule huitwa kwa cheo chake, kwa heshima.', ['Habari Wanjiku! Nimekuja kukuona, niingie?', 'TITLE'], ['Hi madam, niko hapa.', 'SHENG']],
    ['Katika mkutano wa shule, unataka kuuliza swali. Ufanye nini?', 'inua mkono na usubiri kupewa nafasi', 'Katika mkutano rasmi, kila mtu husubiri zamu yake.', ['uliza mara moja hata mwenzako akiwa anazungumza', 'INTERRUPT'], ['piga kelele ili usikike', 'INTERRUPT']],
    ['Ni muktadha upi si rasmi?', 'kusimulia hadithi kwa ndugu zako jioni nyumbani', 'Nyumbani na ndugu ni muktadha usio rasmi.', ['kumweleza Chifu tatizo la maji ofisini kwake', 'SETTING'], ['kuhutubia gwaride la shule asubuhi', 'SETTING']],
    ['Unamwamkia Chifu ofisini kwake. Ni salamu ipi inafaa?', 'Shikamoo Mheshimiwa Chifu. Habari za asubuhi?', 'Kiongozi huitwa kwa cheo chake: Mheshimiwa Chifu.', ['Mambo Chifu! Niaje?', 'SHENG'], ['Habari Kamau! Habari za asubuhi rafiki yangu?', 'TITLE']],
    ['Daktari bado anakueleza jinsi ya kutumia dawa. Ufanye nini?', 'msikilize hadi amalize, kisha uulize swali lako', 'Tunamsikiliza mzungumzaji hadi amalize kabla ya kuzungumza.', ['mkatize ili umweleze jambo lako kwanza kabisa', 'INTERRUPT'], ['ondoka kabla hajamaliza kueleza', 'INTERRUPT']],
  ]),
  ...X('ushairi.maadili', 'KUSIKI.T6_USHAIRI.USHAIRI_MAADILI', { oc: ['b', 'd'], topic: 'kuhusu shairi la maadili', h: H('Ujumbe ni funzo la shairi zima kwa maneno yako, si mstari mmoja.', 'Maana ya neno katika shairi hutokana na mstari wake, na jibu hutokana na shairi lenyewe.') }, [
    ['Shairi linasema: "Heshima ni kitu bora, tumheshimu kila mtu." Ujumbe wa shairi ni upi?', 'tuwaheshimu watu wote ili tuishi vizuri', 'Ujumbe ni funzo la shairi kwa maneno yako mwenyewe.', ['Heshima ni kitu bora', 'LINE_MESSAGE'], ['tuwaheshimu matajiri na viongozi peke yao', 'OUTSIDE']],
    ['"Adabu ni taji la mtoto." Neno "taji" lina maana gani hapa?', 'heshima au fahari ya mtoto', 'Katika mstari huu, taji ni kitu kinachompa mtoto heshima, si kofia ya mfalme.', ['kofia ya mfalme ya dhahabu', 'WORD_OUTSIDE'], ['nywele ndefu za mtoto', 'WORD_OUTSIDE']],
    ['Unakariri shairi darasani. Ni lipi ni bora?', 'kufuata mahadhi na kusimama kidogo baada ya kila ubeti', 'Ukariri bora hufuata mdundo wa shairi na husimama kati ya beti.', ['kusoma maneno yote kwa kasi moja bila kusimama', 'RECITE_FLAT'], ['kusoma kwa sauti ya chini bila mdundo wowote', 'RECITE_FLAT']],
    ['Shairi linasema: "Wazee wana hekima, walitulea kwa upendo, tuwaheshimu daima." Kwa mujibu wa shairi, kwa nini tuwaheshimu wazee?', 'kwa sababu wana hekima na walitulea', 'Jibu hutoka katika shairi: wazee wana hekima na walitulea.', ['kwa sababu wana mali na mashamba mengi', 'OUTSIDE'], ['kwa sababu wana nguvu nyingi', 'OUTSIDE']],
    ['"Njia ya mwongo ni fupi, ukweli hudumu milele." Neno "fupi" lina maana gani hapa?', 'uongo haudumu; hugunduliwa haraka', 'Katika mstari huu, njia fupi ni uongo usiofika mbali kabla ya kugunduliwa.', ['njia isiyo ndefu kwa urefu wa kilomita', 'WORD_OUTSIDE'], ['mtu mwongo ni mfupi wa kimo', 'WORD_OUTSIDE']],
    ['Shairi lina mstari: "Tusiibe mali ya wengine, tuishi kwa uaminifu." Ujumbe wa shairi ni upi?', 'tuwe waaminifu na tusichukue vitu visivyo vyetu', 'Ujumbe ni funzo kwa maneno yako, si kurudia mstari.', ['Tusiibe mali ya wengine', 'LINE_MESSAGE'], ['tuishi kwa uaminifu, tusiibe mali ya wengine', 'LINE_MESSAGE'], ['tuweke mali yetu chini ya kitanda', 'OUTSIDE']],
    ['Ukikariri mstari wenye swali, sauti yako iwe vipi mwishoni mwa mstari huo?', 'ipande kuonyesha swali', 'Swali katika shairi hukaririwa kwa sauti inayopanda.', ['ibaki sawa na mistari mingine yote', 'RECITE_FLAT'], ['ishuke na kunyamaza ghafla', 'RECITE_FLAT']],
  ]),
  ...X('masimulizi.sikiliza', 'KUSIKI.T11_MASIMULIZI.MASIMULIZI', { oc: ['a', 'c'], topic: 'kuhusu kusikiliza na kusimulia masimulizi', h: H('Ujumbe ni funzo la masimulizi yote, si jambo moja dogo.', 'Simulia kwa mpangilio, kwa Kiswahili sanifu, kwa ishara zinazolingana na maneno.') }, [
    ['Ulisikiliza masimulizi kuhusu kijana aliyeweka akiba kununua mbuzi. Ujumbe wake ni upi?', 'Tukiweka akiba na kuwekeza kwa busara, tunajenga maisha bora.', 'Ujumbe ni funzo la masimulizi yote.', ['Kijana alinunua mbuzi wawili sokoni.', 'DETAIL'], ['Kijana alienda sokoni Jumamosi akanunua mbuzi wawili weupe.', 'DETAIL']],
    ['Unaposimulia, unaanza na nini?', 'mwanzo: nani, wapi na lini', 'Masimulizi huanza kwa kutambulisha wahusika, mahali na wakati.', ['sehemu ya kusisimua zaidi', 'ORDER'], ['mwisho wa hadithi', 'ORDER']],
    ['Unasimulia: "Mbuzi wake walizaana wakawa wengi sana!" Ishara ipi inafaa?', 'kufungua mikono kuonyesha wingi', 'Ishara hulingana na maneno: wingi huonyeshwa kwa mikono iliyofunguka.', ['kushika kichwa kwa huzuni', 'GESTURE'], ['kusimama tuli bila kusonga', 'GESTURE']],
    ['Ni sentensi ipi inafaa unaposimulia darasani?', 'Kisha tukaenda nyumbani; ilikuwa siku nzuri sana.', 'Darasani tunasimulia kwa Kiswahili sanifu.', ['Then tukaenda home, ilikuwa poa sana.', 'MIX'], ['Kisha tukaenda nyumbani; ilikuwa fiti sana.', 'MIX']],
    ['Mada ni uwekezaji. Ni masimulizi yapi yanafaa?', 'Siku kijana alipoweka akiba kununua mbuzi', 'Masimulizi lazima yahusu mada uliyopewa.', ['Siku nilipotazama mechi ya mpira', 'OFFTOPIC'], ['Safari yetu ya kwenda ziwani', 'OFFTOPIC']],
    ['Unasimulia: "Mama alilia alipopoteza pesa zake zote." Uso wako uonyeshe nini?', 'huzuni', 'Uso huonyesha hisia ya maneno: huzuni kwa jambo la kusikitisha.', ['tabasamu kubwa', 'GESTURE'], ['kicheko', 'GESTURE']],
    ['Ni mpangilio upi unafaa kusimulia masimulizi uliyosikia?', 'aliweka akiba, alinunua mbuzi, mbuzi walizaana, aliuza na kujenga nyumba', 'Matukio husimuliwa jinsi yalivyotokea.', ['aliuza na kujenga nyumba, mbuzi walizaana, aliweka akiba, alinunua mbuzi', 'ORDER'], ['mbuzi walizaana, aliweka akiba, aliuza na kujenga nyumba, alinunua mbuzi', 'ORDER']],
    ['Masimulizi kuhusu mama aliyeanzisha biashara ndogo ya mandazi yana ujumbe upi?', 'Biashara ndogo ikiendeshwa kwa bidii hukua.', 'Ujumbe ni funzo la masimulizi yote.', ['Mama alipika mandazi hamsini kila asubuhi.', 'DETAIL'], ['Mandazi yaliuzwa shilingi kumi kila moja.', 'DETAIL']],
  ]),
  // ---- KUSOMA
  ...X('sauti.mapambo', 'KUSOMA.T3_KUSOMA_KWA_UFASAHA.KUSOMA_KWA_SAUTI', { oc: ['d', 'b'], topic: 'kuhusu kusoma kwa sauti', h: HINT_SAUTI }, sauti({
    line: 'Bibi alivaa shanga nyekundu na bangili za fedha.', byWord: 'Bibi ... alivaa ... shanga ... nyekundu ... na ... bangili ... za ... fedha.', bySyll: 'Bi-bi a-li-va-a sha-nga nye-ku-ndu na ba-ngi-li za fe-dha.',
    question: 'Je, umewahi kuvaa hereni za dhahabu?', exclaim: 'Lo, kanga yako inapendeza mno!', exclaimWord: 'Lo',
    word: 'hereni', say: ['he-re-ni, kwa sauti /r/', 'he-le-ni, kwa sauti /l/', 'he-de-ni, kwa sauti /d/'],
    errQ: 'Mwanafunzi anasoma "bangili" kama "bangiri" na "fedha" kama "feza". Kosa lake ni lipi?', errA: 'anabadilisha sauti za herufi anaposoma',
    joy: 'Ajabu! Mkufu wake una shanga za rangi saba!' })),
  ...X('sauti.akiba', 'KUSOMA.T11_KUSOMA_KWA_UFASAHA.KUSOMA_KWA_SAUTI', { oc: ['c', 'b'], topic: 'kuhusu kusoma kwa sauti', h: HINT_SAUTI }, sauti({
    line: 'Wanakijiji walianzisha chama cha kuweka akiba na kukopa.', byWord: 'Wanakijiji ... walianzisha ... chama ... cha ... kuweka ... akiba ... na ... kukopa.', bySyll: 'Wa-na-ki-ji-ji wa-li-a-nzi-sha cha-ma cha ku-we-ka a-ki-ba.',
    question: 'Je, unajua faida ya kuweka akiba?', exclaim: 'Ajabu, biashara yake imestawi sana!', exclaimWord: 'Ajabu',
    word: 'faida', say: ['fa-i-da, kwa sauti /d/', 'fa-i-ta, kwa sauti /t/', 'va-i-da, kwa sauti /v/'],
    errQ: 'Mwanafunzi anasoma "akiba" kama "akipa" na "benki" kama "penki". Kosa lake ni lipi?', errA: 'anabadilisha sauti /b/ kuwa /p/',
    joy: 'Hongera! Umeweka akiba ya shilingi elfu moja!' })),
  ...X('kidijitali.majira', 'KUSOMA.T4_KUSOMA_KWA_MAPANA.KUSOMA_KIDIJITALI', { oc: ['c', 'b'], topic: 'kuhusu kusoma matini ya kidijitali', h: HINT_KID }, kidijitali({
    file: 'Majira ya Mwaka', about: 'majira ya mvua na kiangazi', keys: 'majira mvua kiangazi Kenya', badKeys: 'majra ya mfua na kiangazi', popup: 'Umeshinda simu! Bonyeza hapa.' })),
  ...X('kidijitali.itikadi', 'KUSOMA.T10_MATINI_YA_KIDIJITALI.KUSOMA_KIDIJITALI', { oc: ['c', 'b'], topic: 'kuhusu kusoma matini ya kidijitali', h: HINT_KID }, kidijitali({
    file: 'Itikadi Potovu', about: 'itikadi potovu katika jamii', keys: 'itikadi potovu jamii Kenya', badKeys: 'itikadi potofu za kijami', popup: 'Pakua mchezo bure sasa hivi! Bonyeza hapa.' })),
  ...X('makala.maktaba', 'KUSOMA.T6_KUSOMA_KWA_KINA.MAKALA_MAKTABA', { oc: ['a', 'b'], topic: 'kuhusu kuchagua na kusoma makala', h: H('Makala hueleza jambo kwa hoja na ukweli; hadithi ina wahusika na matukio.', 'Wazo kuu ni jambo kubwa la makala yote, si mfano mmoja ndani yake.') }, [
    ['Ni ipi ni makala?', '"Faida za Kuwa Mwaminifu Shuleni"', 'Makala hueleza jambo kwa hoja; hadithi husimulia wahusika na matukio.', ['"Hadithi ya Sungura na Fisi"', 'STORY'], ['"Kisa cha Simba na Panya"', 'STORY']],
    ['Unatafuta makala kuhusu maadili maktabani. Utaanzia wapi?', 'kwenye rafu ya magazeti, majarida na vitabu vya maarifa', 'Makala hupatikana katika magazeti, majarida na vitabu vya maarifa.', ['kwenye rafu ya hadithi za watoto na vitabu vya picha', 'SHELF'], ['kwenye rafu ya kwanza unayoiona mlangoni', 'SHELF']],
    ['Wazo kuu la makala "Faida za Uaminifu" ni lipi?', 'Uaminifu huleta heshima na imani kati ya watu.', 'Wazo kuu ni jambo kubwa la makala yote; kisa cha kijana ni mfano tu.', ['Kijana mmoja alirudisha pochi iliyopotea.', 'MAINPOINT'], ['Mwanafunzi mmoja alipewa zawadi na mwalimu.', 'MAINPOINT']],
    ['Makala yana aya nne. Jibu la swali la tatu liko katika aya ya tatu. Ufanye nini?', 'soma aya zote, hasa ya tatu, kabla ya kujibu', 'Jibu hupatikana kwa kusoma makala, si anwani peke yake.', ['jibu kutoka kwa anwani peke yake', 'SKIM'], ['soma anwani na mstari wa kwanza tu kisha ujibu', 'SKIM']],
    ['Ni kipi kinaonyesha kuwa matini ni makala, si hadithi?', 'inaeleza jambo kwa hoja na ukweli', 'Makala huwa na hoja na ukweli; hadithi huwa na wahusika na matukio ya kubuni.', ['ina wahusika kama Sungura na Fisi', 'STORY'], ['inaanza kwa "Hapo zamani za kale"', 'STORY']],
    ['Makala "Usafi wa Mazingira Shuleni" yanasema: "Shule safi huzuia magonjwa. Kwa mfano, darasa la nne hufagia kila asubuhi." Wazo kuu ni lipi?', 'Usafi wa shule huzuia magonjwa.', 'Wazo kuu ni hoja kubwa; darasa la nne ni mfano tu.', ['Darasa la nne hufagia kila asubuhi.', 'MAINPOINT'], ['Usafi wa Mazingira Shuleni', 'SKIM']],
    ['Unataka makala kuhusu afya maktabani. Utayachaguaje?', 'kwa kusoma anwani na aya ya kwanza ya makala', 'Anwani na aya ya kwanza huonyesha makala yanahusu nini.', ['kwa picha nzuri ya jalada tu', 'SHELF'], ['kwa kuchukua kitabu cha kwanza rafuni', 'SHELF']],
  ]),
  ...X('matini.mazingira', 'KUSOMA.T7_KUSOMA_KWA_MAPANA.MATINI_YA_KUCHAGUA', { oc: ['a', 'b'], topic: 'kuhusu kuchagua na kusoma matini', h: HINT_MATINI }, matini({
    about: 'elimu ya mazingira', title: 'Mto Wetu Unalia', msg: 'Tukitunza mazingira, mazingira yatatutunza.', msg2: 'Tukitunza mazingira, maisha yetu huwa bora.',
    detail: ['Watoto waliokota chupa kando ya mto.', 'Watoto waliokota chupa za plastiki kando ya mto.', 'Mto ulikuwa na samaki wengi zamani.'],
    kinds: [['Matini yenye beti na mishororo ni ya aina gani?', 'shairi', 'hadithi', 'gazeti'], ['Matini yenye kichwa "Wakazi Wapanda Miti 500 Kisumu" na habari za siku hiyo ni ya aina gani?', 'habari ya gazeti', 'hadithi', 'shairi']],
    words: [['Katika matini: "Watu walitupa taka mtoni na maji yakachafuka." Neno "taka" lina maana gani?', 'vitu visivyotakiwa vinavyotupwa', 'kutaka au kupenda kupata kitu', 'maji safi ya mto'], ['Katika matini: "Miti ilikatwa ovyo, ardhi ikawa kame." Neno "kame" lina maana gani?', 'kavu, isiyo na maji wala mimea', 'sawa na kitu kingine ("kama")', 'yenye miti mingi']] })),
  ...X('matini.magonjwa', 'KUSOMA.T9_KUSOMA_KWA_MAPANA.MATINI_YA_KUCHAGUA', { oc: ['a', 'b'], topic: 'kuhusu kuchagua na kusoma matini', h: HINT_MATINI }, matini({
    about: 'magonjwa', title: 'Malaria Haina Nafasi Kwetu', msg: 'Tukilala ndani ya chandarua, tunajikinga na malaria.', msg2: 'Usafi na kinga hutuepusha na magonjwa mengi.',
    detail: ['Mama alinunua chandarua kipya sokoni jana.', 'Juma alipelekwa kliniki Jumanne asubuhi.', 'Kliniki iko karibu na soko la mji.'],
    kinds: [['Matini inayoanza "Hapo zamani za kale, palikuwa na mbu mdogo..." ni ya aina gani?', 'hadithi', 'makala', 'shairi'], ['Matini yenye beti nne, kila ubeti mishororo minne, kuhusu usafi ni ya aina gani?', 'shairi', 'hadithi', 'habari ya gazeti']],
    words: [['Katika matini: "Homa na kutetemeka ni dalili za malaria." Neno "dalili" lina maana gani?', 'ishara zinazoonyesha ugonjwa', 'dawa inayotibu ugonjwa huo', 'daktari wa ugonjwa'], ['Katika matini: "Fukia madimbwi ili mbu wasizaliane." Neno "madimbwi" lina maana gani?', 'mashimo madogo yenye maji yaliyotuama', 'majumba madogo yaliyojengwa kwa udongo', 'madirisha ya nyumba']] })),
  // ---- KUANDIKA
  ...X('wasifu.mpishi', 'KUANDI.T1_INSHA_YA_WASIFU.INSHA_WASIFU', { topic: 'kuhusu insha ya wasifu "Mpishi Hodari wa Kijiji Chetu"', h: HINT_WASIFU }, wasifu(WASIFU_T1)),
  ...X('wasifu.mwalimu', 'KUANDI.T6_INSHA_YA_WASIFU.INSHA_WASIFU', { topic: 'kuhusu insha ya wasifu "Mwalimu Wangu Mwadilifu"', h: HINT_WASIFU }, wasifu(WASIFU_T6)),
  ...X('maelezo.umaskini', 'KUANDI.T5_INSHA_YA_MAELEZO.INSHA_MAELEZO', { topic: 'kuhusu insha ya maelezo "Jinsi ya Kupambana na Umaskini Nyumbani"', h: HINT_MAELEZO }, maelezo(MAELEZO_T5)),
  ...X('maelezo.mazingira', 'KUANDI.T7_INSHA_YA_MAELEZO.INSHA_MAELEZO', { topic: 'kuhusu insha ya maelezo "Jinsi ya Kutunza Mazingira ya Shule"', h: HINT_MAELEZO }, maelezo(MAELEZO_T7)),
  ...X('maelezo.malaria', 'KUANDI.T9_INSHA_YA_MAELEZO.INSHA_MAELEZO', { topic: 'kuhusu insha ya maelezo "Jinsi ya Kujikinga na Malaria"', h: HINT_MAELEZO }, maelezo(MAELEZO_T9)),
  ...X('masimulizi.majeruhi', 'KUANDI.T2_INSHA_YA_MASIMULIZI.INSHA_MASIMULIZI', { topic: 'kuhusu insha ya masimulizi "Siku Nilipomsaidia Majeruhi"', h: HINT_MASIMULIZI }, masimulizi({
    title: 'Siku Nilipomsaidia Majeruhi', open: 'Nilimwona mvulana ameanguka kutoka kwenye baiskeli.', facts: ['Huduma ya kwanza ni msaada unaotolewa mapema.', 'Majeraha ya baiskeli huwapata watoto wengi.'],
    past: ['Nilimsaidia kuketi chini ya mti na kumpa maji.', 'Ninamsaidia kuketi chini ya mti na kumpa maji.', 'Nitamsaidia kuketi chini ya mti na kumpa maji.'],
    order: ['niliona ajali, nilimsaidia kuketi, nilisafisha jeraha, nilimwita mwalimu', 'nilimwita mwalimu, nilisafisha jeraha, nilimsaidia kuketi, niliona ajali', 'nilisafisha jeraha, niliona ajali, nilimwita mwalimu, nilimsaidia kuketi'],
    end: 'Tangu siku hiyo, ninapenda kuwasaidia wanaoumia.', endWrongs: [['Kisha nikaenda nyumbani. Mwisho wa hadithi.', 'END'], ['The end. Asanteni.', 'MIX']],
    next: ['Kisha nilikimbia kumwita mwalimu wa zamu.'], nextWrongs: [['Kisha ninakimbia kumwita mwalimu wa zamu.', 'TENSE'], ['Mwalimu wa zamu ni mtu anayelinda usalama.', 'FACTS'], ['Then nilikimbia kumwita teacher wa zamu.', 'MIX']],
    extra: [['Ni sentensi ipi imeandikwa kwa Kiswahili sanifu?', 'Mama alinipa fomu ya kujaza hospitalini.', 'Insha huandikwa kwa Kiswahili sanifu, bila maneno ya Kiingereza wala Sheng.', ['Mathe alinipea form ya kujaza hospitalini.', 'MIX'], ['Mama alinipa form ya kujaza kwa hospital.', 'MIX']]] })),
  ...X('masimulizi.ndege', 'KUANDI.T8_INSHA_ZA_MASIMULIZI.INSHA_MASIMULIZI', { topic: 'kuhusu insha ya masimulizi "Ndege Aliyenaswa"', h: HINT_MASIMULIZI }, masimulizi({
    title: 'Ndege Aliyenaswa', open: 'Tulimwona tai amenaswa kwenye wavu wa mkulima.', facts: ['Tai ni ndege mkubwa anayekula wanyama wadogo.', 'Ndege wengi huishi mitini na hutaga mayai.'],
    past: ['Tulimwita mlinzi wa shamba atusaidie.', 'Tunamwita mlinzi wa shamba atusaidie.', 'Tutamwita mlinzi wa shamba atusaidie.'],
    order: ['tulimwona tai, tulimwita mlinzi, tulikata wavu, tai aliruka', 'tai aliruka, tulikata wavu, tulimwita mlinzi, tulimwona tai', 'tulikata wavu, tai aliruka, tulimwona tai, tulimwita mlinzi'],
    end: 'Tai alipaa angani, nasi tukafurahi kuokoa maisha yake.', endWrongs: [['Tai ni ndege anayeishi kwa miaka mingi msituni na milimani.', 'FACTS']],
    next: ['Kisha mlinzi alikata wavu kwa kisu kidogo.'], nextWrongs: [['Kisha mlinzi anakata wavu kwa kisu kidogo.', 'TENSE'], ['Wavu ni kitu kinachotumiwa kunasa samaki.', 'FACTS']],
    extra: [['Ni anwani ipi imeandikwa ipasavyo?', 'NDEGE ALIYENASWA', 'Anwani ni fupi, kwa herufi kubwa, bila kikomo.', ['ndege aliyenaswa.', 'TITLE'], ['Siku moja tuliona ndege aliyenaswa kwenye wavu.', 'TITLE']],
      ['Anwani ya insha huandikwa vipi?', 'kwa herufi kubwa, juu katikati, bila kikomo', 'Anwani ni kichwa kifupi cha insha, si sentensi.', ['kama sentensi ndefu yenye kikomo mwishoni', 'TITLE'], ['haiandikwi; insha huanza moja kwa moja', 'TITLE']]] })),
  ...X('masimulizi.bibi', 'KUANDI.T10_INSHA_YA_MASIMULIZI.INSHA_MASIMULIZI', { topic: 'kuhusu insha ya masimulizi "Siku Bibi Alipoacha Imani Potovu"', h: HINT_MASIMULIZI }, masimulizi({
    title: 'Siku Bibi Alipoacha Imani Potovu', open: 'Bibi aliamini kuwa paka mweusi huleta mkosi.', facts: ['Imani potovu ni mawazo yasiyo ya kweli kuhusu mambo.', 'Paka ni wanyama wanaofugwa majumbani.'],
    past: ['Bibi aliogopa paka mweusi aliyeingia jikoni.', 'Bibi anaogopa paka mweusi anayeingia jikoni.', 'Bibi ataogopa paka mweusi atakayeingia jikoni.'],
    order: ['bibi aliogopa paka, mwalimu alieleza ukweli, bibi alielewa, bibi alimfuga paka', 'bibi alimfuga paka, bibi alielewa, mwalimu alieleza ukweli, bibi aliogopa paka', 'mwalimu alieleza ukweli, bibi alimfuga paka, bibi aliogopa paka, bibi alielewa'],
    end: 'Tangu siku hiyo, bibi humpenda paka wake mweusi, Tunu.', endWrongs: [['Hiyo ndiyo story yote, the end.', 'MIX'], ['Paka mweusi ni paka kama paka wengine wote duniani.', 'FACTS']],
    next: ['Kisha mwalimu alimweleza bibi ukweli kuhusu paka.'], nextWrongs: [['Kisha mwalimu anamweleza bibi ukweli kuhusu paka.', 'TENSE'], ['Then mwalimu alimweleza bibi ukweli kuhusu paka.', 'MIX']],
    extra: [['Ni sentensi ipi imeandikwa kwa Kiswahili sanifu?', 'Bibi alituita sebuleni akatueleza kilichotokea.', 'Insha huandikwa kwa Kiswahili sanifu, bila maneno ya Kiingereza wala Sheng.', ['Bibi alituita kwa sitting room akatuambia story.', 'MIX'], ['Shosh alituita sebuleni akatueleza kila kitu.', 'MIX']]] })),
  ...X('chapa.tarakilishi', 'KUANDI.T3_KUANDIKA_KWA_TARAKIL.CHAPA_TARAKILISHI', { topic: 'kuhusu kuchapa, kuhariri na kuhifadhi kazi kwa tarakilishi', h: H('Sahihisha kosa dogo tu; usifute kazi yote.', 'Herufi nzito: chagua maneno, kisha bonyeza B. Hifadhi kazi katika folda yako kwa jina wazi.') }, [
    ['Umeandika "mapambo" kama "mapanbo". Utasahihisha vipi?', 'futa "n" kwa Backspace na uandike "m"', 'Kosa la herufi moja husahihishwa kwa kufuta herufi hiyo tu.', ['futa sentensi yote na uanze upya', 'DELETE_ALL'], ['zima tarakilishi na uanze kazi upya', 'DELETE_ALL']],
    ['Unahifadhi insha yako. Ni wapi pafaa?', 'katika folda yako, kwa jina kama "Mapambo - Wanjiku"', 'Kazi huhifadhiwa katika folda yako, kwa jina linalokuwezesha kuipata.', ['popote, kwa jina "insha"', 'SAVE_AS'], ['juu ya faili ya mwenzako yenye jina hilohilo', 'SAVE_AS']],
    ['Unataka anwani "MAPAMBO" iwe na herufi nzito. Ufanye nini?', 'chagua anwani, kisha bonyeza kitufe cha B', 'Herufi nzito hupatikana kwa kuchagua maneno kisha kubonyeza B.', ['iandike anwani mara mbili', 'BOLD'], ['weka nyota pande zote: *MAPAMBO*', 'BOLD']],
    ['Ni ipi imechapwa sawa?', 'Shanga, bangili na hereni.', 'Koma na kikomo hukaa mara baada ya neno, kisha nafasi.', ['Shanga ,bangili na hereni .', 'SPACE_PUNCT'], ['Shanga,bangili na hereni.', 'SPACE_PUNCT']],
    ['Neno moja katika sentensi ndefu lina herufi isiyo sahihi. Ni hatua ipi bora?', 'sahihisha herufi hiyo moja tu', 'Usifute kazi nzima kwa sababu ya kosa dogo.', ['futa aya nzima na uandike upya', 'DELETE_ALL'], ['futa faili na uanze upya', 'DELETE_ALL']],
    ['Ni jina lipi bora la kuhifadhi kazi yako katika folda yako?', 'Insha ya Mapambo - Otieno', 'Jina wazi linaonyesha kazi ni nini na ni ya nani.', ['kazi', 'SAVE_AS'], ['Faili Jipya 1', 'SAVE_AS']],
    ['Ni sentensi ipi imechapwa kwa nafasi sahihi baada ya alama?', 'Tulinunua kanga, vitenge na vikoi.', 'Hakuna nafasi kabla ya koma au kikomo; nafasi huja baada ya koma.', ['Tulinunua kanga ,vitenge na vikoi .', 'SPACE_PUNCT'], ['Tulinunua kanga,vitenge na vikoi.', 'SPACE_PUNCT']],
    ['Unataka neno "Mapambo" katika kichwa liwe na herufi nzito. Hatua ya kwanza ni ipi?', 'kulichagua neno hilo kwa kipanya', 'Kwanza chagua neno, kisha bonyeza B.', ['kuliandika kwa herufi kubwa zote', 'BOLD'], ['kulifuta na kuliandika upya', 'DELETE_ALL']],
  ]),
  ...X('baruapepe.klabu', 'KUANDI.T4_BARUAPEPE.KUANDIKA_BARUAPEPE', { topic: 'kuhusu baruapepe kwa mlezi wa klabu', h: HINT_BARUAPEPE }, [
    ['Katika baruapepe, kisanduku cha "Kichwa" kinaandikwa nini?', 'maneno machache: "Mkutano wa Klabu Ijumaa"', 'Kichwa ni maneno machache yanayotaja ujumbe.', ['ujumbe wote wa baruapepe, kuanzia salamu', 'NOSUBJ'], ['hakiandikwi kitu; kinaachwa wazi', 'NOSUBJ']],
    ['Baruapepe kwa rafiki yako huanza vipi?', 'kwa salamu, kama "Habari Amina,"', 'Baruapepe huanza kwa salamu; haina anwani ya posta wala tarehe juu.', ['kwa S.L.P. 120, Nakuru, na tarehe juu kulia', 'ADDR'], ['kwa anwani ya shule upande wa kushoto', 'ADDR']],
    ['Kisanduku cha "Kwa" kinaandikwa nini unapomwandikia Amina Otieno?', 'amina.otieno@mfano.co.ke', 'Katika "Kwa" huandikwa anwani ya baruapepe ya mpokeaji, si jina lake.', ['Amina Otieno', 'TOFIELD'], ['Mpendwa Amina', 'TOFIELD']],
    ['Ni sentensi ipi inafaa katika baruapepe kwa mlezi wa klabu?', 'Asante. Tutaonana kesho saa nane.', 'Baruapepe huandikwa kwa Kiswahili sanifu, si kwa lugha ya ujumbe mfupi.', ['Poa, tutaonana 2moro saa nane.', 'TEXTSPEAK'], ['Sawa sawa, nkt, bye.', 'TEXTSPEAK']],
    ['Ni kichwa kipi kinafaa kwa baruapepe inayowaalika wanachama kwenye mkutano wa klabu ya mazingira?', 'Mkutano wa Klabu ya Mazingira', 'Kichwa ni kifupi; ujumbe kamili huandikwa katika mwili wa baruapepe.', ['Habari wanachama wote, tutakutana Ijumaa saa nane darasani kujadili upandaji wa miti', 'NOSUBJ'], ['(kisanduku kimeachwa wazi)', 'NOSUBJ']],
    ['Ni hitimisho lipi linafaa katika baruapepe kwa mwalimu?', 'Asante sana. Wako, Baraka.', 'Baruapepe hufungwa kwa shukrani na jina la mwandishi.', ['Bye! Tutaonana, B.', 'TEXTSPEAK'], ['Tc, B.', 'TEXTSPEAK']],
    ['Unamtumia mwenzako baruapepe. Ni nini huandikwa kwenye kisanduku cha "Kwa"?', 'anwani ya baruapepe ya mpokeaji', '"Kwa" hubeba anwani ya baruapepe, kama jina@mfano.co.ke.', ['jina la mpokeaji na shule yake', 'TOFIELD'], ['anwani ya posta ya mpokeaji, kama S.L.P. 45', 'ADDR']],
  ]),
  ...X('baruapepe.akiba', 'KUANDI.T11_BARUAPEPE.KUANDIKA_BARUAPEPE', { topic: 'kuhusu baruapepe kuhusu kuweka akiba', h: HINT_BARUAPEPE }, [
    ['Katika baruapepe, kisanduku cha "Kichwa" kinaandikwa nini?', 'maneno machache: "Mpango wa Kuweka Akiba"', 'Kichwa ni maneno machache yanayotaja ujumbe.', ['ujumbe wote wa baruapepe, kuanzia salamu', 'NOSUBJ'], ['hakiandikwi kitu; kinaachwa wazi', 'NOSUBJ']],
    ['Baruapepe kwa shangazi yako huanza vipi?', 'kwa salamu, kama "Shikamoo shangazi,"', 'Baruapepe huanza kwa salamu; haina anwani ya posta wala tarehe juu.', ['kwa S.L.P. 120, Nakuru, na tarehe juu kulia', 'ADDR'], ['kwa anwani ya posta ya shangazi upande wa kushoto', 'ADDR']],
    ['Kisanduku cha "Kwa" kinaandikwa nini unapomwandikia Juma Kamau?', 'juma.kamau@mfano.co.ke', 'Katika "Kwa" huandikwa anwani ya baruapepe ya mpokeaji.', ['Juma Kamau', 'TOFIELD'], ['Mpendwa Juma', 'TOFIELD']],
    ['Ni sentensi ipi inafaa katika baruapepe kwa mweka hazina wa klabu ya akiba?', 'Naomba unieleze jinsi ya kujiunga na klabu.', 'Baruapepe huandikwa kwa Kiswahili sanifu, kwa heshima.', ['Niaje, nieleze vipi kujoin klabu.', 'TEXTSPEAK'], ['Poa, nitumie info 2moro.', 'TEXTSPEAK']],
    ['Ni hitimisho lipi linafaa katika baruapepe kwa mwalimu wa klabu ya akiba?', 'Asante sana. Wako, Amina.', 'Baruapepe hufungwa kwa shukrani na jina la mwandishi.', ['Bye!', 'TEXTSPEAK'], ['Tc, A.', 'TEXTSPEAK']],
    ['Ni kichwa kipi kinafaa kwa baruapepe kuhusu kufungua kibubu cha darasa?', 'Kufungua Kibubu cha Darasa', 'Kichwa ni kifupi; maelezo yote huandikwa katika ujumbe.', ['Habari zenu wote, kesho tutafungua kibubu cha darasa saa nne na kuhesabu pesa pamoja', 'NOSUBJ'], ['(kisanduku kimeachwa wazi)', 'NOSUBJ']],
    ['Ni sehemu ipi ya baruapepe huja kwanza juu?', 'kisanduku cha "Kwa" chenye anwani ya mpokeaji', 'Juu kabisa ni "Kwa", kisha "Kichwa"; hakuna S.L.P. wala tarehe ya kuandika.', ['S.L.P. na tarehe juu kulia', 'ADDR'], ['jina la mpokeaji bila anwani ya baruapepe', 'TOFIELD']],
  ]),
];
