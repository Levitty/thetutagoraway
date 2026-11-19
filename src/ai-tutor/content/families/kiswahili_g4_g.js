// ============================================================================
// KISWAHILI GRADE 4, THE SKILLS OF THE DEEPER MAP THAT HAD NO FAMILY (19 Nov 2026, HOREB_QUESTIONS_PLAN.md): matamshi, masimulizi,
// kusoma kwa sauti, kusoma kidijitali, matini ya kuchagua, kazi ya tarakilishi, insha za wasifu, masimulizi na maelezo, barua ya
// kirafiki. Two families per skill from one pool (kiswahili_q_kit.js): choose and spot. DRAFT families, all off for children. Written
// offline by Claude, no model call. A question tests the recognition half of a writing, reading-aloud or speaking outcome
// (docs/qa/kiswahili-g4-non-question-outcomes-2026-11-19.md). A native Kiswahili teacher must check every item, first those in
// docs/qa/kiswahili-g4-native-check-2026-11-19.md.
// ============================================================================
import * as L from './kiswahili_g4_lib.js';
import { SKILLS } from '../curriculumMap.kiswahili.g4.js';
import { kwPair, wasifu, maelezo, masimulizi, sauti, kidijitali, matini, matamshi, baruaRafiki } from './kiswahili_q_kit.js';

const X = kwPair(L, SKILLS, 4);
const H = (a, b) => [a, b];
const HINT_WASIFU = H('Insha ya wasifu humweleza mtu, mahali au kitu jinsi kilivyo, kwa maelezo yanayojenga picha.', 'Kaa kwenye mada, epuka kusimulia matukio, na upatanishe kivumishi na nomino yake.');
const HINT_MAELEZO = H('Insha ya maelezo hueleza jambo au jinsi ya kulifanya, kwa mpangilio wa hatua.', 'Tumia maelezo kamili yanayojenga picha na ubaki kwenye mada.');
const HINT_MASIMULIZI = H('Insha ya masimulizi husimulia matukio yaliyotokea, kwa mpangilio na kwa wakati uliopita.', 'Ina mwanzo, kati na hitimisho lenye funzo.');
const HINT_SAUTI = H('Msomaji bora husoma kwa kasi ya kuzungumza na husimama kidogo kwenye koma na kikomo.', 'Sauti hupanda kwa swali, huonyesha hisia kwa alama ya hisi, na kila sauti hutamkwa wazi.');
const HINT_KID = H('Faili iko ndani ya folda: fungua folda kwanza.', 'Tumia maneno machache muhimu kutafuta, na usibonyeze matangazo wala kutoa maelezo yako binafsi.');
const HINT_MATINI = H('Chagua matini kwa anwani, maelezo ya nyuma na ukurasa wa kwanza, kwa kiwango chako.', 'Ujumbe ni funzo la matini nzima; maana ya neno jipya hutokana na sentensi yake.');
const HINT_BARUA = H('Barua ya kirafiki ina anwani moja na tarehe juu kulia, salamu ya kirafiki, maulizo ya hali, ujumbe na hitimisho la kirafiki.', 'Haitumii maneno ya kiofisi kama "Mheshimiwa" au "Wako mtiifu".');

export const FAMILIES = [
  ...X('matamshi.pbtdkgchj', 'KUSIKI.T1_MATAMSHI_BORA.MATAMSHI', { oc: 'a', topic: 'kuhusu sauti /p/ na /b/, /t/ na /d/, /k/ na /g/, /ch/ na /j/', h: H('Sikiliza au soma kila sauti: /p/ au /b/, /t/ au /d/, /k/ au /g/, /ch/ au /j/.', 'Sauti moja ikibadilika, maana ya neno hubadilika au neno halipo kabisa.') }, matamshi({
    spell: [['Tulikula ___ na chai asubuhi.', 'chapati', 'japati', 'chabati', 'chapadi'], ['Baba ana ___ la kulimia shambani.', 'jembe', 'jempe', 'chempe'],
      ['Tuliona ___ mkubwa mbugani.', 'tembo', 'dembo', 'tempo'], ['Ninasoma ___ cha hadithi.', 'kitabu', 'gitabu', 'kidabu', 'kitapu']],
    meaning: [['Katika sentensi "Chai hii ni tamu sana", neno "tamu" lina maana gani?', 'yenye ladha ya sukari', 'maji mekundu ya mwilini', 'damu'],
      ['Katika sentensi "Aliumia goti alipoanguka", neno "goti" lina maana gani?', 'kiungo cha mguu kinachokunjika', 'nguo nzito ya kuvaa juu', 'koti']],
    same: [['bata', 'pata']],
    twister: [['/p/ na /b/', 'Baba na bibi wanapika pilau bila pilipili.', 'Mama amerudi nyumbani jioni leo.', 'Watoto wanacheza mpira uwanjani.'], ['/ch/ na /j/', 'Juma alichota maji chemchemini kwa jagi jipya.', 'Tulikula wali na maharagwe jana.', 'Mwalimu wetu ni mpole sana.']],
    syll: [['tamu', 'kwanza', 'ta', 'ta-mu', 't', 'tam'], ['kitabu', 'tatu', 'bu', 'ki-ta-bu', 'abu', 'b']] })),
  ...X('masimulizi.sikiliza', 'KUSIKI.T11_MASIMULIZI.MASIMULIZI', { oc: ['a', 'c'], topic: 'kuhusu kusikiliza na kusimulia masimulizi', h: H('Ujumbe ni funzo la masimulizi yote, si jambo moja dogo.', 'Simulia kwa mpangilio, kwa Kiswahili sanifu, kwa ishara zinazolingana na maneno.') }, [
    ['Ulisikiliza masimulizi kuhusu mama aliyeuza mboga sokoni na kuweka akiba. Ujumbe wake ni upi?', 'Tukiweka akiba kidogo kidogo, tunaweza kutimiza mahitaji yetu.', 'Ujumbe ni funzo la masimulizi yote.', ['Mama aliuza sukuma wiki sokoni.', 'DETAIL'], ['Mama aliuza sukuma wiki na nyanya sokoni kila Jumamosi.', 'DETAIL']],
    ['Unaposimulia, unaanza na nini?', 'mwanzo: nani, wapi na lini', 'Masimulizi huanza kwa kutambulisha wahusika, mahali na wakati.', ['sehemu ya kusisimua zaidi', 'ORDER'], ['mwisho wa hadithi', 'ORDER']],
    ['Unasimulia: "Tulifurahi sana tulipopata faida!" Ishara ipi inafaa?', 'kutabasamu na kuinua mikono', 'Ishara hulingana na maneno: furaha huonyeshwa kwa tabasamu.', ['kukunja uso na kuinamisha kichwa', 'GESTURE'], ['kusimama tuli bila kusonga', 'GESTURE']],
    ['Ni sentensi ipi inafaa unaposimulia darasani?', 'Kisha tukaenda nyumbani; ilikuwa siku nzuri sana.', 'Darasani tunasimulia kwa Kiswahili sanifu.', ['Then tukaenda home, ilikuwa poa sana.', 'MIX'], ['Kisha tukaenda nyumbani; ilikuwa fiti sana.', 'MIX']],
    ['Mada ni mapato. Ni masimulizi yapi yanafaa?', 'Siku mama alipouza mboga sokoni na kuweka akiba', 'Masimulizi lazima yahusu mada uliyopewa.', ['Siku nilipotazama mechi ya mpira', 'OFFTOPIC'], ['Safari yetu ya kwenda ziwani', 'OFFTOPIC']],
    ['Unasimulia: "Mvua ilinyesha, na mboga zote zikaharibika." Uso wako uonyeshe nini?', 'huzuni', 'Uso huonyesha hisia ya maneno.', ['tabasamu kubwa', 'GESTURE'], ['kicheko', 'GESTURE']],
    ['Ni mpangilio upi unafaa kusimulia masimulizi uliyosikia?', 'mama alipanda mboga, aliuza sokoni, aliweka akiba, alinunua mbuzi', 'Matukio husimuliwa jinsi yalivyotokea.', ['alinunua mbuzi, aliweka akiba, aliuza sokoni, mama alipanda mboga', 'ORDER'], ['aliuza sokoni, alinunua mbuzi, mama alipanda mboga, aliweka akiba', 'ORDER']],
  ]),
  ...X('sauti.sare', 'KUSOMA.T3_KUSOMA_KWA_UFASAHA.KUSOMA_KWA_SAUTI', { oc: ['d', 'b'], topic: 'kuhusu kusoma kwa sauti', h: HINT_SAUTI }, sauti({
    line: 'Mama alinunua sare mpya ya shule sokoni.', byWord: 'Mama ... alinunua ... sare ... mpya ... ya ... shule ... sokoni.', bySyll: 'Ma-ma a-li-nu-nu-a sa-re mpya ya shu-le so-ko-ni.',
    question: 'Je, sare yako mpya ni ya rangi gani?', exclaim: 'Lo, viatu vyako vinang\'aa sana!', exclaimWord: 'Lo',
    word: 'sweta', say: ['swe-ta, kwa sauti /t/', 'swe-da, kwa sauti /d/', 'swe-tha, kwa sauti /th/'],
    errQ: 'Mwanafunzi anasoma "baba" kama "papa" na "duka" kama "tuka". Kosa lake ni lipi?', errA: 'anabadilisha sauti /b/ na /d/ kuwa /p/ na /t/',
    joy: 'Hongera! Umepata sare mpya nzuri!' })),
  ...X('sauti.mahindi', 'KUSOMA.T11_KUSOMA_KWA_UFASAHA.KUSOMA_KWA_SAUTI', { oc: ['c', 'b'], topic: 'kuhusu kusoma kwa sauti', h: HINT_SAUTI }, sauti({
    line: 'Baba aliuza mahindi na kuweka pesa benki.', byWord: 'Baba ... aliuza ... mahindi ... na ... kuweka ... pesa ... benki.', bySyll: 'Ba-ba a-li-u-za ma-hi-ndi na ku-we-ka pe-sa be-nki.',
    question: 'Je, umeweka akiba yako kwenye kibubu?', exclaim: 'Ajabu, mavuno ya mwaka huu ni mengi!', exclaimWord: 'Ajabu',
    word: 'benki', say: ['be-nki, kwa sauti /b/', 'pe-nki, kwa sauti /p/', 'be-ngi, kwa sauti /g/'],
    errQ: 'Mwanafunzi anasoma "gunia" kama "kunia" na "pesa" kama "besa". Kosa lake ni lipi?', errA: 'anabadilisha sauti za herufi anaposoma',
    joy: 'Hongera! Umeweka akiba ya shilingi mia moja!' })),
  ...X('kidijitali.dira', 'KUSOMA.T4_KUSOMA_KWA_MAPANA.KUSOMA_KIDIJITALI', { oc: ['c', 'a'], topic: 'kuhusu kusoma matini ya kidijitali', h: HINT_KID }, kidijitali({
    file: 'Dira na Mwelekeo', about: 'dira na mwelekeo', keys: 'dira mwelekeo pande nne', badKeys: 'dila na mwerekeo', popup: 'Umeshinda baiskeli! Bonyeza hapa.' })),
  ...X('kidijitali.usalama', 'KUSOMA.T10_KUSOMA_KIDIJITALI.KUSOMA_KIDIJITALI', { oc: ['c', 'b'], topic: 'kuhusu kusoma matini ya kidijitali', h: HINT_KID }, kidijitali({
    file: 'Usalama Wetu', about: 'usalama barabarani', keys: 'usalama barabara watoto', badKeys: 'usarama wa barabala', popup: 'Pakua mchezo bure sasa! Bonyeza hapa.' })),
  ...X('matini.mimea', 'KUSOMA.T7_KUSOMA_KWA_MAPANA.MATINI_YA_KUCHAGUA', { oc: ['a', 'b'], topic: 'kuhusu kuchagua na kusoma matini', h: HINT_MATINI }, matini({
    about: 'matunda na mimea', title: 'Mti wa Mwembe wa Bibi', msg: 'Tukitunza miti, inatupa matunda na kivuli.', msg2: 'Mimea ni muhimu kwa chakula na hewa safi.',
    detail: ['Bibi alichuma maembe kumi asubuhi.', 'Mwembe wa bibi una matawi marefu na majani mengi.', 'Juma alipanda mti wa mpapai.'],
    kinds: [['Matini yenye beti na mishororo ni ya aina gani?', 'shairi', 'hadithi', 'gazeti'], ['Matini inayoanza "Hapo zamani za kale, palikuwa na mti mkubwa..." ni ya aina gani?', 'hadithi', 'shairi', 'habari ya gazeti']],
    words: [['Katika matini: "Mwembe ulichanua maua mengi." Neno "ulichanua" lina maana gani?', 'ulitoa maua', 'ulikatwa kwa shoka', 'ulichana nywele'], ['Katika matini: "Tunda hili ni bivu; liko tayari kuliwa." Neno "bivu" lina maana gani?', 'lililoiva vizuri', 'bichi lisiloiva', 'lenye rangi ya bluu']] })),
  ...X('matini.afya', 'KUSOMA.T9_KUSOMA_KWA_MAPANA.MATINI_YA_KUCHAGUA', { oc: ['a', 'b'], topic: 'kuhusu kuchagua na kusoma matini', h: HINT_MATINI }, matini({
    about: 'afya bora', title: 'Meno Safi, Tabasamu Zuri', msg: 'Tukipiga mswaki kila siku, meno yetu hubaki na afya.', msg2: 'Usafi wa mwili hutukinga na magonjwa.',
    detail: ['Wanjiru alinunua mswaki mpya wa rangi ya waridi.', 'Daktari wa meno alikuja shuleni Jumatatu asubuhi.', 'Juma ana meno meupe.'],
    kinds: [['Matini yenye kichwa "Wanafunzi Wapimwa Meno Shuleni" na habari za siku hiyo ni ya aina gani?', 'habari ya gazeti', 'shairi', 'hadithi'], ['Matini yenye beti na mishororo kuhusu usafi ni ya aina gani?', 'shairi', 'hadithi', 'gazeti']],
    words: [['Katika matini: "Piga mswaki ili meno yasioze." Neno "yasioze" lina maana gani?', 'yasiharibike', 'yasiuzwe sokoni', 'yasioshwe kamwe'], ['Katika matini: "Kula matunda kwa afya bora." Neno "afya" lina maana gani?', 'hali ya mwili kuwa mzima', 'aina ya tunda', 'jina la daktari']] })),
  ...X('tarakilishi.hifadhi', 'KUANDI.T3_KUANDIKA_KWA_TARAKIL.KAZI_TARAKILISHI', { oc: ['b', 'c'], topic: 'kuhusu kufanya kazi kwa tarakilishi', h: H('Hifadhi kazi kwa jina wazi kabla ya kufunga, na zima tarakilishi kupitia menyu.', 'Enter huanzisha mstari mpya; Shift hutoa herufi kubwa moja; nafasi moja hukaa kati ya maneno.') }, [
    ['Umemaliza kazi. Unazimaje tarakilishi?', 'hifadhi kazi, funga programu, kisha zima kupitia menyu', 'Kuzima kwa menyu baada ya kuhifadhi hulinda kazi yako.', ['chomoa waya wa umeme mara moja', 'OFF_PLUG'], ['bonyeza kitufe cha kuwasha na kuzima mara moja kabla ya kuhifadhi', 'OFF_PLUG']],
    ['Ni jina lipi bora la faili ya insha yako ya mavazi?', 'Insha ya Mavazi - Wanjiru', 'Jina wazi linaonyesha kazi ni nini na ni ya nani.', ['Document1', 'NO_SAVE'], ['faili', 'NO_SAVE']],
    ['Ni kitufe kipi huanzisha mstari mpya?', 'kitufe cha Enter', 'Enter huanzisha mstari mpya.', ['kitufe cha nafasi mara nyingi', 'SPACE'], ['kitufe cha Backspace', 'SPACE']],
    ['Unataka herufi kubwa moja tu mwanzoni mwa sentensi. Unafanya nini?', 'shikilia Shift na ubonyeze herufi', 'Shift hutoa herufi kubwa moja; Caps Lock hufanya zote kuwa kubwa.', ['washa Caps Lock na uandike sentensi yote', 'CAPS'], ['andika herufi ndogo; haijalishi', 'CAPS']],
    ['Ni ipi imechapwa sawa?', 'Mama alinunua sweta mpya.', 'Nafasi moja hukaa kati ya maneno, na sentensi huanza kwa herufi kubwa.', ['Mamaalinunuasweta mpya.', 'SPACE'], ['MAMA ALINUNUA SWETA MPYA.', 'CAPS'], ['mama alinunua sweta mpya.', 'CAPS']],
    ['Umeandika insha. Ufanye nini kabla ya kufunga programu?', 'ihifadhi kwa jina lake katika folda yako', 'Kazi isiyohifadhiwa hupotea programu ikifungwa.', ['funga tu; tarakilishi itaikumbuka', 'NO_SAVE'], ['chomoa waya wa umeme moja kwa moja', 'OFF_PLUG']],
    ['Unataka kuandika anwani ya insha kwenye mstari wake na insha ianze mstari unaofuata. Ufanye nini?', 'bonyeza Enter baada ya anwani', 'Enter humaliza mstari na kuanzisha mpya.', ['bonyeza nafasi mara nyingi hadi ufike mstari wa pili', 'SPACE'], ['andika anwani na insha bila kuacha mstari', 'SPACE']],
  ]),
  ...X('wasifu.nyumbani', 'KUANDI.T1_INSHA_YA_WASIFU.INSHA_WASIFU', { topic: 'kuhusu insha ya wasifu "Nyumbani Kwetu"', h: HINT_WASIFU }, wasifu({
    title: 'Nyumbani Kwetu',
    good: ['Nyumba yetu ina paa jekundu na madirisha manne makubwa.', 'Mbele ya nyumba kuna bustani ya maua ya manjano na mti wa mwembe.', 'Nyumba yetu iko karibu na shule, kando ya barabara ya changarawe.'],
    empty: 'Nyumba yetu ni nzuri sana na ni nyumba nzuri.', emptyShort: 'Nyumbani kwetu ni pazuri sana kila siku.', storyLine: 'Jana tulirudi nyumbani tukachelewa kula chakula.',
    pictureQ: 'Ni sentensi ipi inajenga picha dhahiri ya nyumbani kwenu?',
    agree: ['Nyumba yetu ina madirisha makubwa.', 'Nyumba yetu ina madirisha mikubwa.', 'Nyumba yetu ina madirisha vikubwa.'], agreeWhy: 'Madirisha (LI-YA) ni makubwa.',
    agree2Q: 'Ni sentensi ipi imeandikwa sahihi kuhusu bustani yenu?', agree2: ['Bustani yetu ina miti mirefu na maua mazuri.', 'Bustani yetu ina miti mrefu na maua mazuri.', 'Bustani yetu ina miti mirefu na maua vizuri.'], agree2Why: 'Miti (M-MI) ni mirefu; maua (LI-YA) ni mazuri.',
    off: 'Timu yetu ya mpira ilishinda mechi jana.', on: ['Jikoni kwetu kuna meko ya mawe matatu.', 'Sebule yetu ina viti vinne vya mbao.'],
    stories: ['Jana tulimtembelea shangazi tukala chakula.', 'Siku moja mvua ilinyesha tukakaa ndani.'],
    extra: [['Ni sentensi ipi inaeleza nyumbani kwenu kwa maelezo kamili?', 'Ukuta wa nyumba yetu umepakwa rangi ya samawati.', 'Maelezo ya rangi na vitu hujenga picha.', ['Nyumba yetu ni nzuri.', 'DETAIL'], ['Jana mama alipaka ukuta rangi kisha akapumzika.', 'STORY']]] })),
  ...X('wasifu.bendera', 'KUANDI.T6_INSHA_YA_WASIFU.INSHA_WASIFU', { topic: 'kuhusu insha ya wasifu "Bendera ya Taifa Letu"', h: HINT_WASIFU }, wasifu({
    title: 'Bendera ya Taifa Letu',
    good: ['Bendera yetu ina rangi nne: nyeusi, nyekundu, kijani na nyeupe.', 'Katikati ya bendera kuna ngao na mikuki miwili iliyopishana.', 'Rangi nyeusi huwakilisha watu wa Kenya.'],
    empty: 'Bendera yetu ni nzuri sana na ni bendera nzuri.', emptyShort: 'Bendera yetu ni nzuri sana kila siku.', storyLine: 'Jana tulipandisha bendera kisha tukaimba wimbo.',
    pictureQ: 'Ni sentensi ipi inajenga picha dhahiri ya bendera ya taifa?',
    agree: ['Bendera yetu ni nzuri.', 'Bendera yetu ni mzuri.', 'Bendera yetu ni kizuri.'], agreeWhy: 'Bendera (N) ni nzuri.',
    agree2Q: 'Ni sentensi ipi imeandikwa sahihi kuhusu bendera?', agree2: ['Bendera ina mistari myeupe miwili.', 'Bendera ina mistari meupe miwili.', 'Bendera ina mistari myeupe mawili.'], agree2Why: 'Mistari (M-MI) ni myeupe na miwili.',
    off: 'Mjomba wangu ana duka kubwa mjini.', on: ['Rangi nyekundu huwakilisha damu iliyomwagika wakati wa kupigania uhuru.', 'Rangi ya kijani huwakilisha ardhi yetu yenye rutuba.'],
    stories: ['Siku moja upepo mkali ulipeperusha bendera yetu.', 'Jana tulikwenda uwanjani kuitazama bendera.'],
    extra: [['Ni sentensi ipi inaeleza ngao ya bendera kwa maelezo kamili?', 'Ngao ina rangi nyeusi, nyekundu na nyeupe, na mikuki miwili nyuma yake.', 'Maelezo ya rangi na vitu hujenga picha.', ['Ngao ya bendera ni nzuri sana.', 'DETAIL'], ['Jana tuliona ngao kubwa uwanjani wakati wa sherehe ya taifa.', 'STORY']]] })),
  ...X('maelezo.huzuni', 'KUANDI.T5_INSHA_YA_MAELEZO.INSHA_MAELEZO', { topic: 'kuhusu insha ya maelezo "Jinsi ya Kumsaidia Rafiki Mwenye Huzuni"', h: HINT_MAELEZO }, maelezo({
    title: 'Jinsi ya Kumsaidia Rafiki Mwenye Huzuni',
    good: ['Kwanza, msikilize kwa makini bila kumcheka.', 'Keti karibu naye na umwambie kwa upole kuwa uko pamoja naye.', 'Kisha, mfariji kwa maneno mazuri ya kumtia moyo.'],
    empty: 'Huzuni ni mbaya sana kwa kila mtu.', emptyShort: 'Huzuni ni mbaya.', storyLine: 'Jana Juma alilia darasani tukamwacha peke yake.',
    steps: ['msikilize, mfariji, mpe ushauri, mwambie mtu mzima', 'mwambie mtu mzima, mpe ushauri, mfariji, msikilize', 'mpe ushauri, msikilize, mwambie mtu mzima, mfariji'],
    off: 'Timu yetu ya shule ilishinda mechi jana.', on: ['Mwambie mwalimu ikiwa huzuni yake haiishi.', 'Mwalike kucheza nawe wakati wa mapumziko.'],
    stories: ['Siku moja rafiki yangu alipoteza kalamu akalia.', 'Jana Achieng alikosa chakula cha mchana.'],
    extra: [['Ni sentensi ipi ni hatua ya kwanza katika insha hii?', 'Kwanza, msikilize rafiki yako kwa makini.', 'Hatua ya kwanza ni kumsikiliza, kisha kumfariji.', ['Mwisho, mwambie mtu mzima kuhusu huzuni yake.', 'STEPS'], ['Jana rafiki yangu alilia sana darasani.', 'STORY']]] })),
  ...X('maelezo.mti', 'KUANDI.T7_INSHA_YA_MAELEZO.INSHA_MAELEZO', { topic: 'kuhusu insha ya maelezo "Jinsi ya Kupanda Mti"', h: HINT_MAELEZO }, maelezo({
    title: 'Jinsi ya Kupanda Mti',
    good: ['Kwanza, chimba shimo lenye kina cha futi mbili.', 'Weka mche katikati ya shimo na ufunike mizizi kwa udongo laini.', 'Mwisho, mwagilia mche maji kila jioni.'],
    empty: 'Kupanda mti ni kuzuri sana kwa kila mtu.', emptyShort: 'Miti ni mizuri.', storyLine: 'Jana tulipanda mti kisha tukaenda kucheza mpira.',
    steps: ['chimba shimo, weka mche, funika kwa udongo, mwagilia maji', 'mwagilia maji, funika kwa udongo, weka mche, chimba shimo', 'weka mche, mwagilia maji, chimba shimo, funika kwa udongo'],
    off: "Mjomba wangu anafuga ng'ombe wengi kijijini.", on: ['Chagua mche wenye majani ya kijani yasiyonyauka.', 'Weka uzio mdogo kuzunguka mche ili mbuzi wasiule.'],
    stories: ['Mwaka jana tulipanda miti kumi shuleni.', 'Siku moja mbuzi alikula mche wetu.'],
    extra: [['Ni hatua ipi huja baada ya kuchimba shimo?', 'kuweka mche ndani ya shimo', 'Hatua hufuatana: chimba, weka mche, funika, mwagilia.', ['kumwagilia mche maji', 'STEPS'], ['kufunika shimo tupu kwa udongo', 'STEPS']]] })),
  ...X('maelezo.mikono', 'KUANDI.T9_INSHA_YA_MAELEZO.INSHA_MAELEZO', { topic: 'kuhusu insha ya maelezo "Jinsi ya Kunawa Mikono"', h: HINT_MAELEZO }, maelezo({
    title: 'Jinsi ya Kunawa Mikono',
    good: ['Kwanza, lowesha mikono kwa maji safi yanayotiririka.', 'Sugua viganja, vidole na kucha kwa sabuni kwa sekunde ishirini.', 'Mwisho, kausha mikono kwa kitambaa safi.'],
    empty: 'Kunawa mikono ni kuzuri sana kwa kila mtu.', emptyShort: 'Usafi ni mzuri.', storyLine: 'Jana nilinawa mikono kisha nikala chakula cha mchana.',
    steps: ['lowesha mikono, paka sabuni, sugua kwa sekunde ishirini, suuza na kukausha', 'suuza na kukausha, sugua kwa sekunde ishirini, paka sabuni, lowesha mikono', 'paka sabuni, suuza na kukausha, lowesha mikono, sugua kwa sekunde ishirini'],
    off: 'Tulinunua sare mpya ya shule mwezi uliopita.', on: ['Nawa mikono kabla ya kula chakula.', 'Nawa mikono baada ya kutoka chooni.'],
    stories: ['Siku moja nilisahau kunawa mikono nikaumwa tumbo.', 'Jana mwalimu alitukagua mikono darasani.'],
    extra: [['Ni hatua ipi huja kwanza unaponawa mikono?', 'kulowesha mikono kwa maji safi', 'Kwanza lowesha mikono, kisha paka sabuni.', ['kukausha mikono kwa kitambaa', 'STEPS'], ['kusuuza sabuni kwa maji', 'STEPS']]] })),
  ...X('masimulizi.wageni', 'KUANDI.T2_INSHA_YA_MASIMULIZI.INSHA_MASIMULIZI', { topic: 'kuhusu insha ya masimulizi "Siku Nilipokula na Wageni"', h: HINT_MASIMULIZI }, masimulizi({
    title: 'Siku Nilipokula na Wageni', open: 'Jana jioni tulikula chakula pamoja na wageni wetu.', facts: ['Wageni ni watu wanaotutembelea nyumbani.', 'Chakula bora kina makundi matatu ya vyakula.'],
    past: ['Tulinawa mikono kabla ya kuketi mezani.', 'Tunanawa mikono kabla ya kuketi mezani.', 'Tutanawa mikono kabla ya kuketi mezani.'],
    order: ['tulinawa mikono, tuliketi mezani, tulikula, tulishukuru', 'tulishukuru, tulikula, tuliketi mezani, tulinawa mikono', 'tulikula, tulinawa mikono, tulishukuru, tuliketi mezani'],
    end: 'Wageni waliondoka wakitabasamu, nami nilijifunza kuwakaribisha watu.', endWrongs: [['Kisha wageni wakaondoka. Mwisho wa hadithi yangu.', 'END'], ['Wageni ni watu muhimu katika kila familia nchini.', 'FACTS']],
    next: ['Kisha mama aliwapa wageni chai na maandazi.'], nextWrongs: [['Kisha mama anawapa wageni chai na maandazi.', 'TENSE'], ['Maandazi hupikwa kwa unga, sukari na mafuta.', 'FACTS']],
    extra: [] })),
  ...X('masimulizi.mbuga', 'KUANDI.T8_INSHA_YA_MASIMULIZI.INSHA_MASIMULIZI', { topic: 'kuhusu insha ya masimulizi "Safari ya Mbuga ya Wanyama"', h: HINT_MASIMULIZI }, masimulizi({
    title: 'Safari ya Mbuga ya Wanyama', open: 'Tuliondoka shuleni kwa basi alfajiri kwenda mbugani.', facts: ['Mbuga ya wanyama ni mahali wanyama wa porini hulindwa.', 'Twiga ni mnyama mrefu kuliko wote duniani.'],
    past: ['Tuliona twiga wakila majani ya mti mrefu.', 'Tunaona twiga wakila majani ya mti mrefu.', 'Tutaona twiga wakila majani ya mti mrefu.'],
    order: ['tuliondoka shuleni, tulifika mbugani, tuliona wanyama, tulirudi jioni', 'tulirudi jioni, tuliona wanyama, tulifika mbugani, tuliondoka shuleni', 'tuliona wanyama, tuliondoka shuleni, tulirudi jioni, tulifika mbugani'],
    end: 'Tulirudi tukiwa tumechoka lakini tumejifunza mengi kuhusu wanyama.', endWrongs: [['Kisha tukarudi shuleni. Mwisho wa hadithi yangu.', 'END'], ['Simba ni mnyama hatari anayeishi katika mbuga nyingi.', 'FACTS']],
    next: ['Kisha mwongozaji alituonyesha kundi la ndovu.'], nextWrongs: [['Kisha mwongozaji anatuonyesha kundi la ndovu.', 'TENSE'], ['Ndovu ni mnyama mkubwa kuliko wote wa nchi kavu.', 'FACTS']],
    extra: [] })),
  ...X('masimulizi.mwizi', 'KUANDI.T10_INSHA_YA_MASIMULIZI.INSHA_MASIMULIZI', { topic: 'kuhusu insha ya masimulizi "Mwizi Aliyekamatwa Sokoni"', h: HINT_MASIMULIZI }, masimulizi({
    title: 'Mwizi Aliyekamatwa Sokoni', open: 'Mwizi alinyakua mkoba wa mama mmoja akakimbia.', facts: ['Wizi ni kosa linaloadhibiwa na sheria.', 'Masoko mengi huwa na watu wengi siku ya Jumamosi.'],
    past: ['Watu walipiga kelele wakamfuata mwizi.', 'Watu wanapiga kelele wakimfuata mwizi.', 'Watu watapiga kelele wakimfuata mwizi.'],
    order: ['mwizi alinyakua mkoba, watu walipiga kelele, polisi walimkamata, mama alirudishiwa mkoba', 'mama alirudishiwa mkoba, polisi walimkamata, watu walipiga kelele, mwizi alinyakua mkoba', 'polisi walimkamata, mwizi alinyakua mkoba, mama alirudishiwa mkoba, watu walipiga kelele'],
    end: 'Mama alipata mkoba wake, nami nilijifunza kuwa mwizi hukamatwa.', endWrongs: [['Kisha tukaenda nyumbani. Mwisho wa hadithi yangu.', 'END'], ['Polisi ni watu wanaolinda usalama wa wananchi wote.', 'FACTS']],
    next: ['Kisha polisi walimfunga mwizi pingu.'], nextWrongs: [['Kisha polisi wanamfunga mwizi pingu.', 'TENSE'], ['Pingu ni vyuma vinavyotumiwa na polisi.', 'FACTS']],
    extra: [] })),
  ...X('barua.safari', 'KUANDI.T4_BARUA_YA_KIRAFIKI.KUANDIKA_BARUA', { oc: ['b', 'c'], topic: 'kuhusu barua ya kirafiki', h: HINT_BARUA }, baruaRafiki({
    to: 'Amina', from: 'Juma', full: 'Juma Hamisi', about: 'safari yetu', news: 'Nataka kukueleza kuhusu safari yetu ya Mombasa.',
    body: ['Ni sentensi ipi inafaa katika ujumbe wa barua kwa rafiki yako?', 'Wiki iliyopita tulitembelea Mombasa tukaogelea baharini.', 'Ninakujulisha rasmi kuwa safari ilifanyika kama ilivyopangwa.', 'Kwa hivyo, naomba uthibitishe kupokea barua hii kwa maandishi.', 'FORMAL'] })),
  ...X('barua.akiba', 'KUANDI.T11_BARUA_YA_KIRAFIKI.KUANDIKA_BARUA', { oc: 'b', topic: 'kuhusu barua ya kirafiki', h: HINT_BARUA }, baruaRafiki({
    to: 'Wanjiru', from: 'Otieno', full: 'Otieno Ouma', about: 'kibubu changu', news: 'Nataka kukueleza kuhusu kibubu changu kipya.',
    body: ['Ni sentensi ipi inafaa katika ujumbe wa barua kwa rafiki yako?', 'Nimeanza kuweka akiba kidogo kila wiki katika kibubu changu.', 'Ninakujulisha rasmi kuhusu mpango wangu wa kuweka akiba.', 'Naomba uthibitishe kupokea barua hii kwa maandishi rasmi.', 'FORMAL'] })),
];
