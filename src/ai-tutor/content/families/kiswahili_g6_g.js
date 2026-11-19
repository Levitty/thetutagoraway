// ============================================================================
// KISWAHILI GRADE 6, THE SKILLS OF THE DEEPER MAP THAT HAD NO FAMILY (19 Nov 2026, HOREB_QUESTIONS_PLAN.md): matamshi, shairi la usawa,
// kujieleza, kusoma kwa sauti, kusoma kidijitali, makala, matini ya kuchagua, mitindo ya maandishi kwa tarakilishi, insha za wasifu,
// masimulizi na maelezo, barua rasmi, ukubwa na udogo wa nomino za ji-. Two families per skill from one pool (kiswahili_q_kit.js): choose
// and spot. DRAFT families, all off for children. Written offline by Claude, no model call. A question tests the recognition half of a
// writing, reading-aloud or speaking outcome (docs/qa/kiswahili-g6-non-question-outcomes-2026-11-19.md). A native Kiswahili teacher must
// check every item, first those in docs/qa/kiswahili-g6-native-check-2026-11-19.md.
// ============================================================================
import * as L from './kiswahili_g6_lib.js';
import { SKILLS } from '../curriculumMap.kiswahili.g6.js';
import { kwPair, wasifu, maelezo, masimulizi, sauti, kidijitali, matini, matamshi, baruaRasmi } from './kiswahili_q_kit.js';

const X = kwPair(L, SKILLS, 6);
const H = (a, b) => [a, b];
const HINT_WASIFU = H('Insha ya wasifu humweleza mtu, mahali au kitu jinsi kilivyo, kwa maelezo yanayojenga picha.', 'Kaa kwenye mada, epuka kusimulia matukio, na upatanishe kivumishi na nomino yake.');
const HINT_MAELEZO = H('Insha ya maelezo hueleza jambo au jinsi ya kulifanya, kwa mpangilio wa hatua.', 'Tumia maelezo kamili yanayojenga picha na ubaki kwenye mada.');
const HINT_MASIMULIZI = H('Insha ya masimulizi husimulia matukio yaliyotokea, kwa mpangilio na kwa wakati uliopita.', 'Ina mwanzo, kati na hitimisho lenye funzo, na hubaki kwenye kisa.');
const HINT_SAUTI = H('Msomaji bora husoma kwa kasi ya kuzungumza na husimama kidogo kwenye koma na kikomo.', 'Sauti hupanda kwa swali, huonyesha hisia kwa alama ya hisi, na kila sauti hutamkwa wazi.');
const HINT_KID = H('Faili iko ndani ya folda: fungua folda kwanza.', 'Tumia maneno machache muhimu kutafuta, na usibonyeze matangazo wala kutoa maelezo yako binafsi.');
const HINT_MATINI = H('Chagua matini kwa anwani, maelezo ya nyuma na ukurasa wa kwanza, kwa kiwango chako.', 'Ujumbe ni funzo la matini nzima; maana ya neno jipya hutokana na sentensi yake.');
const HINT_RASMI = H('Barua rasmi ina anwani mbili, salamu fupi ya heshima, kumbukumbu (KUH:), ujumbe na "Wako mtiifu".', 'Huandikwa kwa lugha ya heshima, bila maneno ya kirafiki wala Sheng.');

export const FAMILIES = [
  // ---- KUSIKILIZA NA KUZUNGUMZA
  ...X('matamshi.ndchsh', 'KUSIKI.T1_MATAMSHI_BORA.MATAMSHI', { oc: 'a', topic: 'kuhusu sauti /d/ na /nd/, /ch/ na /sh/, /j/ na /nj/, /g/ na /ng/', h: H('Sikiliza au soma kila sauti: /d/ au /nd/, /ch/ au /sh/, /j/ au /nj/, /g/ au /ng/.', 'Sauti moja ikibadilika, maana ya neno hubadilika au neno halipo kabisa.') }, matamshi({
    spell: [['___ yangu anaishi Mombasa.', 'Shangazi', 'Changazi', 'Shagazi'], ['Bibi alichoma ___ za kula jioni.', 'njugu', 'jugu', 'njungu'],
      ['Nilikula ___ tamu baada ya chakula.', 'chungwa', 'shungwa', 'chugwa'], ['Twiga ana ___ ndefu kuliko wanyama wote.', 'shingo', 'chingo', 'shigo']],
    meaning: [['Katika sentensi "Mtoto analia kwa sababu ya njaa", neno "njaa" lina maana gani?', 'hamu kubwa ya kula chakula', 'kuwa na kitu ndani hadi pasibaki nafasi', 'jaa'],
      ['Katika sentensi "Mwalimu alibandika chati ukutani", neno "chati" lina maana gani?', 'karatasi kubwa ya kufundishia', 'nguo ya kuvaa juu ya mwili', 'shati']],
    same: [['gome', 'ngome']],
    twister: [['/j/ na /nj/', 'Njeri na Juma walikula njugu njiani jioni.', 'Moyo husukuma damu mwilini kila wakati.', 'Tulisoma kitabu kipya darasani leo.'], ['/ch/ na /sh/', 'Shangazi alichukua shati chafu akalichovya majini.', 'Mama alipika wali na maharagwe jana.', 'Wanafunzi walicheza uwanjani kwa furaha.']],
    syll: [['njaa', 'kwanza', 'nja', 'nja-a', 'n', 'nj'], ['shangazi', 'pili', 'nga', 'sha-nga-zi', 'ng', 'gaz']] })),
  ...X('shairi.usawa', 'KUSIKI.T6_MATAMSHI_BORA.SHAIRI_USAWA', { oc: ['b', 'd'], topic: 'kuhusu shairi la usawa wa kijinsia', h: H('Maana ya neno katika shairi hutokana na mstari wake, si maana yake ya kila siku peke yake.', 'Jibu swali kutoka katika shairi lenyewe, si kutoka kwa maoni yako.') }, [
    ['Neno "njia" katika shairi linatamkwa vipi?', 'nji-a, kwa sauti /nj/', 'Sauti /nj/ hutamkwa kamili, bila kuacha /n/.', ['ji-a, bila sauti ya /n/', 'SOUND'], ['ni-a, bila sauti ya /j/', 'SOUND']],
    ['Shairi linasema: "Kazi ya nyumba si ya mama peke yake." Maana yake ni nini?', 'wote nyumbani, wake kwa waume, washiriki kazi', 'Mstari unahimiza kushirikiana, si kumwondolea mama kazi yote.', ['mama asifanye kazi ya nyumba kamwe', 'GENDER_LITERAL'], ['baba afanye kazi zote za nyumba kila siku', 'GENDER_LITERAL']],
    ['"Tushikane bega kwa bega." Maana ya "bega kwa bega" ni nini?', 'kushirikiana kwa usawa', 'Katika shairi, bega kwa bega ni kushirikiana, si kugusana mabega.', ['kugusana mabega tukitembea', 'WORD'], ['kubeba mizigo mabegani', 'WORD']],
    ['Shairi linasema: "Elimu ni haki ya kila mtoto, msichana na mvulana." Kwa mujibu wa shairi, kwa nini wasichana na wavulana wasome wote?', 'kwa sababu elimu ni haki ya kila mtoto', 'Jibu hutoka katika shairi lenyewe.', ['kwa sababu wazazi wanataka hivyo', 'OUTSIDE'], ['kwa sababu shule ina madawati mengi', 'OUTSIDE']],
    ["Neno \"ng'ombe\" katika shairi linatamkwa vipi?", "ng'o-mbe, kwa sauti /ng'/", "Sauti /ng'/ hutamkwa kamili.", ['go-mbe, bila sauti ya kwanza', 'SOUND'], ['no-mbe, bila sauti ya /g/', 'SOUND']],
    ['Shairi linasema: "Msichana kwa mvulana, wote wanaweza kuongoza." Maana yake ni nini?', 'wasichana na wavulana wana nafasi sawa ya kuongoza', 'Mstari unazungumzia nafasi sawa, si kwamba kila mtu aongoze kila siku.', ['wasichana tu ndio wawe viongozi wa darasa', 'GENDER_LITERAL'], ['kila mtoto awe kiongozi kila siku', 'GENDER_LITERAL']],
    ['"Usawa ni nguzo ya nyumba yetu." Neno "nguzo" lina maana gani hapa?', 'msingi unaoshikilia na kuimarisha', 'Katika shairi, nguzo ni kitu kinachoimarisha familia.', ['mti wa kusimamisha paa la nyumba', 'WORD'], ['ukuta wa mawe wa nyumba', 'WORD']],
    ['Shairi linasema: "Baba, mama na watoto, kila mmoja na kazi yake nyumbani." Nani afanye kazi za nyumbani?', 'wote nyumbani: baba, mama na watoto', 'Jibu hutoka katika mstari wa shairi.', ['mama peke yake kama zamani', 'OUTSIDE'], ['msaidizi wa nyumbani peke yake', 'OUTSIDE']],
  ]),
  ...X('kujieleza.ushuru', 'KUSIKI.T11_KUJIELEZA_KWA_UFASAH.KUJIELEZA', { oc: ['a', 'b'], topic: 'kuhusu kusikiliza na kusimulia masimulizi', h: H('Ujumbe ni funzo la masimulizi yote, si jambo moja dogo.', 'Simulia kwa mpangilio, kwa Kiswahili sanifu, kwa ishara zinazolingana na maneno.') }, [
    ['Ulisikiliza masimulizi kuhusu wanakijiji waliojenga barabara kwa pesa za ushuru. Ujumbe wake ni upi?', 'Tukilipa ushuru, serikali hutujengea huduma kama barabara na shule.', 'Ujumbe ni funzo la masimulizi yote.', ['Barabara ilijengwa kwa lami nyeusi.', 'DETAIL'], ['Barabara mpya ilijengwa kwa lami nyeusi na ina urefu wa kilomita kumi.', 'DETAIL']],
    ['Unaposimulia, unaanza na nini?', 'mwanzo: nani, wapi na lini', 'Masimulizi huanza kwa kutambulisha wahusika, mahali na wakati.', ['sehemu ya kusisimua zaidi', 'ORDER'], ['mwisho wa hadithi', 'ORDER']],
    ['Unasimulia: "Tuliiona barabara ndefu ikinyooka hadi mjini!" Ishara ipi inafaa?', 'kunyoosha mkono mbele kuonyesha urefu', 'Ishara hulingana na maneno.', ['kukunja mikono kifuani', 'GESTURE'], ['kuinamisha kichwa kwa huzuni', 'GESTURE']],
    ['Ni sentensi ipi inafaa unaposimulia darasani?', 'Kisha tulirudi nyumbani tukiwa na furaha.', 'Darasani tunasimulia kwa Kiswahili sanifu.', ['Then tukarudi home tukiwa happy.', 'MIX'], ['Kisha tukarudi kwa mathe tukiwa fiti.', 'MIX']],
    ['Mada ni ushuru. Ni masimulizi yapi yanafaa?', 'Siku wanakijiji walipojenga barabara kwa pesa za ushuru', 'Masimulizi lazima yahusu mada uliyopewa.', ['Siku nilipotazama mechi ya mpira', 'OFFTOPIC'], ['Safari yetu ya kwenda ziwani', 'OFFTOPIC']],
    ['Unasimulia: "Daraja la zamani lilivunjika, na watoto hawakuweza kwenda shule." Uso wako uonyeshe nini?', 'huzuni', 'Uso huonyesha hisia ya maneno.', ['tabasamu kubwa', 'GESTURE'], ['kicheko', 'GESTURE']],
    ['Ni mpangilio upi unafaa kusimulia masimulizi uliyosikia?', 'wanakijiji walilipa ushuru, serikali ilipanga mradi, barabara ilijengwa, wanakijiji walifurahia', 'Matukio husimuliwa jinsi yalivyotokea.', ['wanakijiji walifurahia, barabara ilijengwa, serikali ilipanga mradi, wanakijiji walilipa ushuru', 'ORDER'], ['barabara ilijengwa, wanakijiji walilipa ushuru, wanakijiji walifurahia, serikali ilipanga mradi', 'ORDER']],
  ]),
  // ---- KUSOMA
  ...X('sauti.amani', 'KUSOMA.T3_KUSOMA_KWA_UFASAHA.KUSOMA_KWA_SAUTI', { oc: ['d', 'b'], topic: 'kuhusu kusoma kwa sauti', h: HINT_SAUTI }, sauti({
    line: 'Ndugu wawili walipatana na kuishi kwa amani tena.', byWord: 'Ndugu ... wawili ... walipatana ... na ... kuishi ... kwa ... amani ... tena.', bySyll: 'Ndu-gu wa-wi-li wa-li-pa-ta-na na ku-i-shi kwa a-ma-ni te-na.',
    question: 'Je, mmepatana na ndugu yako?', exclaim: 'Lo, urafiki wenu umerudi!', exclaimWord: 'Lo',
    word: 'urafiki', say: ['u-ra-fi-ki, kwa sauti /r/', 'u-la-fi-ki, kwa sauti /l/', 'u-ra-vi-ki, kwa sauti /v/'],
    errQ: 'Mwanafunzi anasoma "ndugu" kama "dugu" na "njia" kama "jia". Kosa lake ni lipi?', errA: 'anaacha sauti ya /n/ mwanzoni mwa neno',
    joy: 'Hongera! Mmepatana na kuwa marafiki tena!' })),
  ...X('sauti.ushuru', 'KUSOMA.T11_KUSOMA_KWA_UFASAHA.KUSOMA_KWA_SAUTI', { oc: ['c', 'b'], topic: 'kuhusu kusoma kwa sauti', h: HINT_SAUTI }, sauti({
    line: 'Serikali hutumia ushuru kujenga hospitali, shule na barabara.', byWord: 'Serikali ... hutumia ... ushuru ... kujenga ... hospitali ... shule ... na ... barabara.', bySyll: 'Se-ri-ka-li hu-tu-mi-a u-shu-ru ku-je-nga ho-spi-ta-li.',
    question: 'Je, unajua ushuru hutumikaje?', exclaim: 'Ajabu, barabara mpya imefika kijijini!', exclaimWord: 'Ajabu',
    word: 'serikali', say: ['se-ri-ka-li, kwa /r/ kisha /l/', 'se-li-ka-li, kwa /l/ mara mbili', 'se-ri-ka-ri, kwa /r/ mara mbili'],
    errQ: 'Mwanafunzi anasoma "shule" kama "chule" na "ushuru" kama "uchuru". Kosa lake ni lipi?', errA: 'anabadilisha sauti /sh/ kuwa /ch/',
    joy: 'Hongera! Kijiji chetu kimepata zahanati mpya!' })),
  ...X('kidijitali.misimu', 'KUSOMA.T4_KUSOMA_KWA_MAPANA.KUSOMA_KIDIJITALI', { oc: ['c', 'b'], topic: 'kuhusu kusoma matini ya kidijitali', h: HINT_KID }, kidijitali({
    file: 'Misimu ya Kenya', about: 'misimu ya mvua nchini Kenya', keys: 'misimu mvua ndefu fupi Kenya', badKeys: 'misim ya mvuwa kenya', popup: 'Umeshinda simu mpya! Bonyeza hapa.' })),
  ...X('kidijitali.jamii', 'KUSOMA.T10_KUSOMA_KWA_MAPANA.KUSOMA_KIDIJITALI', { oc: 'a', topic: 'kuhusu kusoma matini ya kidijitali', h: HINT_KID }, kidijitali({
    file: 'Usalama wa Jamii', about: 'usalama katika jamii', keys: 'usalama jamii watoto Kenya', badKeys: 'usarama wa jamii yetu', popup: 'Pakua programu hii bure! Bonyeza hapa.' })),
  ...X('makala.vigezo', 'KUSOMA.T6_KUSOMA_KWA_KINA.MAKALA_MAKTABA', { oc: ['a', 'c'], topic: 'kuhusu kuchagua na kusoma makala', h: H('Chagua makala kwa mada na kiwango cha lugha, na uangalie tarehe kwa habari mpya.', 'Wazo kuu si mfano; ukweli unaweza kuthibitishwa, maoni ni hisia ya mwandishi.') }, [
    ['Ni kigezo kipi bora cha kuchagua makala maktabani?', 'mada inayokuvutia na lugha unayoielewa', 'Mada na kiwango cha lugha ndivyo vigezo bora.', ['makala marefu kuliko yote rafuni', 'CRITERIA'], ['makala yenye jalada la rangi nzuri', 'CRITERIA']],
    ['Unatafuta habari mpya kuhusu usawa wa kijinsia shuleni. Uangalie nini kwanza?', 'tarehe ya makala', 'Habari mpya hupatikana katika makala ya karibuni.', ['picha ya jalada la jarida', 'OLD'], ['idadi ya kurasa za makala', 'CRITERIA']],
    ['Wazo kuu la makala "Wasichana Katika Sayansi" ni lipi?', 'Wasichana na wavulana wanaweza kufaulu katika sayansi.', 'Wazo kuu ni hoja kubwa; Akinyi ni mfano tu.', ['Akinyi alishinda tuzo ya sayansi mwaka jana.', 'EXAMPLE'], ['Shule ya Akinyi ina maabara mpya ya sayansi.', 'EXAMPLE']],
    ['Ni sentensi ipi ni maoni ya mwandishi?', 'Shule yetu ndiyo bora zaidi nchini.', '"Bora zaidi" ni hisia ya mwandishi; idadi na mwaka ni ukweli.', ['Shule yetu ina wanafunzi mia tano.', 'OPINION'], ['Shule yetu ilijengwa mwaka 1998.', 'OPINION']],
    ['Ni sentensi ipi ni ukweli, si maoni?', 'Kenya ina kaunti arobaini na saba.', 'Ukweli unaweza kuthibitishwa.', ['Kaunti yetu ndiyo nzuri kuliko zote.', 'OPINION'], ['Watu wa kaunti yetu ndio wakarimu zaidi.', 'OPINION']],
    ['Unahitaji takwimu za mwaka huu kuhusu wanafunzi wanaojiunga na sekondari. Makala yapi yanafaa?', 'makala ya mwaka huu yenye takwimu mpya', 'Takwimu hubadilika: angalia tarehe.', ['makala ya miaka kumi iliyopita yenye picha nzuri', 'OLD'], ['makala yoyote marefu kuhusu shule', 'CRITERIA']],
    ['Makala yanasema: "Wasichana wengi sasa wanasomea uhandisi. Kwa mfano, Wanjiku ni mhandisi wa barabara." Wazo kuu ni lipi?', 'Wasichana wengi wanasomea uhandisi sasa.', 'Wazo kuu ni hoja; Wanjiku ni mfano.', ['Wanjiku ni mhandisi wa barabara.', 'EXAMPLE'], ['Barabara nyingi zinajengwa nchini.', 'EXAMPLE']],
  ]),
  ...X('matini.majanga', 'KUSOMA.T7_KUSOMA_KWA_MAPANA.MATINI_YA_KUCHAGUA', { oc: ['a', 'b'], topic: 'kuhusu kuchagua na kusoma matini', h: HINT_MATINI }, matini({
    about: 'majanga na jinsi ya kuyazuia', title: 'Mafuriko Yalipokuja', msg: 'Tukijiandaa mapema, tunaweza kupunguza madhara ya majanga.', msg2: 'Kila mtu ana jukumu la kuzuia majanga katika jamii.',
    detail: ['Mvua ilinyesha kwa siku tatu mfululizo.', 'Familia ya Otieno ilihamia shuleni kwa muda mfupi.', 'Mto Nzoia ulifurika usiku.'],
    kinds: [['Matini yenye beti na mishororo kuhusu mafuriko ni ya aina gani?', 'shairi', 'hadithi', 'gazeti'], ['Matini yenye kichwa "Mafuriko Yasomba Nyumba Kumi Budalang\'i" na habari za siku hiyo ni ya aina gani?', 'habari ya gazeti', 'hadithi', 'shairi']],
    words: [['Katika matini: "Mafuriko yalisomba nyumba kumi." Neno "yalisomba" lina maana gani?', 'yalibeba na kupeleka mbali', 'yalisoma vitabu', 'yalijenga upya'], ['Katika matini: "Wakazi walihamishwa hadi mahali salama." Neno "wakazi" lina maana gani?', 'watu wanaoishi mahali fulani', 'watu wanaofanya kazi', 'wageni wa muda mfupi']] })),
  ...X('matini.akili', 'KUSOMA.T9_KUSOMA_KWA_MAPANA.MATINI_YA_KUCHAGUA', { oc: ['a', 'b'], topic: 'kuhusu kuchagua na kusoma matini', h: HINT_MATINI }, matini({
    about: 'afya ya akili', title: 'Moyo Mtulivu', msg: 'Tukizungumza kuhusu hisia zetu, akili zetu hupata afya.', msg2: 'Afya ya akili ni muhimu kama afya ya mwili.',
    detail: ['Achieng alimweleza mwalimu wake jinsi alivyohisi.', 'Darasa lilikuwa na mazoezi ya kupumua kila asubuhi.', 'Shule ina mshauri mmoja.'],
    kinds: [['Matini inayoanza "Hapo zamani za kale, palikuwa na msichana mwenye huzuni..." ni ya aina gani?', 'hadithi', 'makala', 'shairi'], ['Matini inayoeleza kwa hoja na ukweli jinsi ya kutunza afya ya akili ni ya aina gani?', 'makala', 'hadithi', 'shairi']],
    words: [['Katika matini: "Alihisi upweke baada ya rafiki yake kuhama." Neno "upweke" lina maana gani?', 'hali ya kujihisi peke yako', 'hali ya kuwa mweupe', 'kucheza peke yako'], ['Katika matini: "Mshauri alimtuliza kwa maneno ya upole." Neno "alimtuliza" lina maana gani?', 'alimfanya awe na amani', 'alimtaka akae chini tu', 'alimtuma kazi']] })),
  // ---- KUANDIKA
  ...X('mitindo.tarakilishi', 'KUANDI.T3_KUANDIKA_KWA_TARAKIL.CHAPA_MITINDO', { topic: 'kuhusu mitindo ya maandishi kwa tarakilishi', h: H('Chagua maneno kwanza, kisha bonyeza B (nzito), I (mlazo) au U (mstari).', 'Herufi nzito ni za anwani; mlazo ni wa jina la kitabu au neno la lugha nyingine; hifadhi tena baada ya kubadilisha.') }, [
    ['Ni kipi kinafaa kuwa na herufi nzito katika kifungu chako?', 'anwani tu', 'Anwani hujitokeza ikiwa ndiyo pekee yenye herufi nzito.', ['kifungu chote', 'ALL_BOLD'], ['kila sentensi ya kwanza ya aya zote', 'ALL_BOLD']],
    ['Unataka neno "urafiki" liwe la mlazo. Unaanza na nini?', 'chagua neno "urafiki", kisha bonyeza I', 'Mtindo hubadilika tu kwa maneno uliyoyachagua.', ['bonyeza I bila kuchagua neno', 'NO_SELECT'], ['bonyeza B kisha uandike neno upya', 'NO_SELECT']],
    ['Jina la kitabu "Kisima cha Giningi" katika kifungu liandikwe vipi?', 'kwa herufi za mlazo', 'Jina la kitabu huandikwa kwa mlazo.', ['kwa rangi nyekundu', 'WRONG_STYLE'], ['kwa kupigiwa mstari na rangi ya kijani', 'WRONG_STYLE']],
    ['Umebadilisha mitindo ya kifungu ulichohifadhi jana. Ufanye nini kabla ya kufunga?', 'hifadhi tena kwa jina lilelile', 'Mabadiliko yasiyohifadhiwa hupotea.', ['funga tu bila kuhifadhi', 'UNSAVED_CHANGES'], ['hifadhi kwa jina jipya: Kazi2, Kazi3, Kazi4', 'UNSAVED_CHANGES']],
    ['Neno la Kiingereza "computer" katika kifungu cha Kiswahili liandikwe vipi?', 'kwa herufi za mlazo', 'Neno la lugha nyingine huandikwa kwa mlazo.', ['kwa herufi nzito na kubwa zote', 'WRONG_STYLE'], ['kwa rangi ya njano', 'WRONG_STYLE']],
    ['Ulibonyeza kitufe cha B lakini neno halikubadilika. Kwa nini?', 'hukuchagua neno kwanza', 'Kwanza chagua neno, kisha bonyeza kitufe cha mtindo.', ['kitufe cha B kimeharibika', 'NO_SELECT'], ['herufi nzito haziwezekani katika kifungu', 'NO_SELECT']],
    ['Kwa nini anwani tu ndiyo inafaa kuwa na herufi nzito?', 'ili ionekane wazi kuliko maandishi mengine', 'Kila kitu kikiwa kizito, hakuna kinachojitokeza.', ['ili kifungu chote kionekane muhimu zaidi', 'ALL_BOLD'], ['ili kujaza ukurasa haraka zaidi', 'ALL_BOLD']],
  ]),
  ...X('wasifu.moyo', 'KUANDI.T1_INSHA_YA_WASIFU.INSHA_WASIFU', { topic: 'kuhusu insha ya wasifu "Moyo: Kiungo Muhimu Mwilini"', h: HINT_WASIFU }, wasifu({
    title: 'Moyo: Kiungo Muhimu Mwilini',
    good: ['Moyo ni kiungo chenye umbo la ngumi, kilicho upande wa kushoto wa kifua.', 'Moyo una vyumba vinne vinavyosukuma damu mwili mzima bila kupumzika.', 'Moyo wa mtu mzima hupiga takriban mara sabini kwa dakika.'],
    empty: 'Moyo ni kiungo kizuri sana na muhimu sana kwetu sote kila siku.', emptyShort: 'Moyo ni kiungo muhimu sana, muhimu mno kwetu sote kila siku.', storyLine: 'Jana moyo wangu ulipiga haraka sana nilipokimbia uwanjani na wenzangu.',
    pictureQ: 'Ni sentensi ipi inajenga picha dhahiri ya moyo?',
    agree: ['Moyo una vyumba vinne.', 'Moyo una vyumba minne.', 'Moyo una vyumba manne.'], agreeWhy: 'Vyumba (KI-VI) ni vinne.',
    agree2Q: 'Ni sentensi ipi imeandikwa sahihi kuhusu moyo?', agree2: ['Moyo ni kiungo kidogo chenye nguvu.', 'Moyo ni kiungo mdogo chenye nguvu.', 'Moyo ni kiungo dogo chenye nguvu.'], agree2Why: 'Kiungo (KI-VI) ni kidogo.',
    off: 'Timu yetu ilishinda mechi ya mpira jana.', on: ['Damu husafiri kutoka moyoni kupitia mishipa.', 'Moyo hulindwa na mbavu za kifua.'],
    stories: ['Siku moja nilipimwa moyo hospitalini na daktari wa watoto.', 'Jana tulikimbia mbio ndefu shuleni, nikachoka sana jioni.'] })),
  ...X('wasifu.dada', 'KUANDI.T6_INSHA_YA_WASIFU.INSHA_WASIFU', { topic: 'kuhusu insha ya wasifu "Dada Yangu Mhandisi"', h: HINT_WASIFU }, wasifu({
    title: 'Dada Yangu Mhandisi',
    good: ['Dada yangu ni mrefu, mchangamfu, na huvaa kofia ngumu ya njano kazini.', 'Hushika ramani ya barabara na kuwaelekeza mafundi kwa sauti tulivu.', 'Dada yangu ni mwenye bidii na hupenda kutatua matatizo.'],
    empty: 'Dada yangu ni mzuri sana na ni mtu mzuri sana kwa kila mtu.', emptyShort: 'Dada yangu ni mhandisi mzuri sana, mzuri kuliko wote kazini.', storyLine: 'Jana dada yangu alisafiri hadi Nakuru kwa basi akarudi usiku.',
    pictureQ: 'Ni sentensi ipi inajenga picha dhahiri ya dada yako kazini?',
    agree: ['Dada yangu ana viatu vizito vya kazi.', 'Dada yangu ana viatu mizito vya kazi.', 'Dada yangu ana viatu nzito vya kazi.'], agreeWhy: 'Viatu (KI-VI) ni vizito.',
    agree2Q: 'Ni sentensi ipi imeandikwa sahihi kuhusu dada yako?', agree2: ['Ana nywele fupi na sauti nzuri.', 'Ana nywele mfupi na sauti nzuri.', 'Ana nywele fupi na sauti mzuri.'], agree2Why: 'Nywele (N) ni fupi; sauti (N) ni nzuri.',
    off: 'Simba ni mnyama mkali anayeishi mbugani.', on: ['Dada yangu husoma vitabu vya uhandisi kila jioni.', 'Huwasaidia wasichana wa kijiji kupenda hisabati.'],
    stories: ['Siku moja dada yangu alipotea njiani akirudi kutoka kazini.', 'Jana tulimtembelea dada yangu kazini tukala chakula naye.'] })),
  ...X('maelezo.umoja', 'KUANDI.T5_INSHA_ZA_MAELEZO.INSHA_MAELEZO', { topic: 'kuhusu insha ya maelezo "Jinsi ya Kudumisha Umoja Shuleni"', h: HINT_MAELEZO }, maelezo({
    title: 'Jinsi ya Kudumisha Umoja Shuleni',
    good: ['Kwanza, tuwakaribishe wanafunzi wapya kutoka jamii zote.', 'Tuchanganye vikundi vya kusoma ili kila kikundi kiwe na watoto wa jamii tofauti.', 'Pili, tutatue migogoro kwa mazungumzo, si kwa ngumi.'],
    empty: 'Umoja ni mzuri sana kwa kila mtu shuleni.', emptyShort: 'Umoja ni mzuri.', storyLine: 'Jana tulicheza mpira kisha tukaenda nyumbani.',
    steps: ['karibisha wanafunzi wapya, changanya vikundi, tatua migogoro kwa mazungumzo, sherehekea pamoja', 'sherehekea pamoja, tatua migogoro kwa mazungumzo, changanya vikundi, karibisha wanafunzi wapya', 'tatua migogoro kwa mazungumzo, sherehekea pamoja, karibisha wanafunzi wapya, changanya vikundi'],
    off: 'Mjomba wangu ana duka kubwa mjini.', on: ['Tushiriki michezo pamoja bila kubagua mtu yeyote.', 'Tuheshimu lugha na tamaduni za wenzetu wote.'],
    stories: ['Siku moja wanafunzi wawili walipigana uwanjani.', 'Jana tulipata mwanafunzi mpya kutoka Garissa.'] })),
  ...X('maelezo.moto', 'KUANDI.T7_INSHA_ZA_MAELEZO.INSHA_MAELEZO', { topic: 'kuhusu insha ya maelezo "Jinsi ya Kujikinga na Moto Nyumbani"', h: HINT_MAELEZO }, maelezo({
    title: 'Jinsi ya Kujikinga na Moto Nyumbani',
    good: ['Kwanza, zima jiko la mkaa kabla ya kulala.', 'Weka viberiti mahali pa juu ambapo watoto wadogo hawawezi kufikia.', 'Usiache mshumaa ukiwaka unapotoka chumbani.'],
    empty: 'Moto ni hatari sana kwa kila mtu nyumbani.', emptyShort: 'Moto ni mbaya.', storyLine: 'Jana mama aliwasha jiko kisha akapika chai ya asubuhi.',
    steps: ['piga kelele kuwaonya wengine, toka nje ukiinama, kusanyikeni mahali salama, piga simu ya dharura', 'piga simu ya dharura, kusanyikeni mahali salama, toka nje ukiinama, piga kelele kuwaonya wengine', 'kusanyikeni mahali salama, piga kelele kuwaonya wengine, piga simu ya dharura, toka nje ukiinama'],
    off: 'Tulinunua sare mpya ya shule mwezi uliopita.', on: ['Hakikisha nyaya za umeme hazijachakaa.', 'Weka ndoo ya mchanga karibu na jikoni.'],
    stories: ['Mwaka jana nyumba ya jirani iliungua usiku.', 'Siku moja mshumaa ulianguka chumbani.'] })),
  ...X('maelezo.mawazo', 'KUANDI.T9_INSHA_ZA_MAELEZO.INSHA_MAELEZO', { topic: 'kuhusu insha ya maelezo "Jinsi ya Kupunguza Mawazo Mengi"', h: HINT_MAELEZO }, maelezo({
    title: 'Jinsi ya Kupunguza Mawazo Mengi',
    good: ['Kwanza, zungumza na mtu unayemwamini kuhusu jambo linalokusumbua.', 'Tembea nje kwa dakika kumi ukipumua polepole na kwa kina.', 'Pia, lala saa za kutosha kila usiku.'],
    empty: 'Mawazo mengi ni mabaya sana kwa kila mtu.', emptyShort: 'Mawazo ni mabaya.', storyLine: 'Jana nilikuwa na mawazo mengi kisha nikalala mapema.',
    steps: ['tambua linalokusumbua, mweleze mtu unayemwamini, pangeni hatua za kulitatua, pumzika na lala vizuri', 'pumzika na lala vizuri, pangeni hatua za kulitatua, mweleze mtu unayemwamini, tambua linalokusumbua', 'pangeni hatua za kulitatua, pumzika na lala vizuri, tambua linalokusumbua, mweleze mtu unayemwamini'],
    off: 'Timu yetu ya shule ilishinda mechi jana.', on: ['Fanya mazoezi ya mwili angalau mara tatu kwa wiki.', 'Andika hisia zako katika daftari lako la siri.'],
    stories: ['Siku moja nilishindwa mtihani nikalia sana.', 'Jana rafiki yangu alihamia shule nyingine.'] })),
  ...X('masimulizi.mechi', 'KUANDI.T2_INSHA_ZA_MASIMULIZI.INSHA_MASIMULIZI', { topic: 'kuhusu insha ya masimulizi "Mechi Isiyosahaulika"', h: HINT_MASIMULIZI }, masimulizi({
    title: 'Mechi Isiyosahaulika', open: 'Tulifika uwanjani mapema tukiwa na hamu kubwa ya kucheza.', facts: ['Mpira wa miguu ni mchezo unaopendwa duniani.', 'Timu ya mpira huwa na wachezaji kumi na mmoja.'],
    past: ['Timu yetu ilifunga bao dakika ya mwisho.', 'Timu yetu inafunga bao dakika ya mwisho.', 'Timu yetu itafunga bao dakika ya mwisho.'],
    order: ['tulifika uwanjani, mechi ilianza, tulifunga bao, tulisherehekea', 'tulisherehekea, tulifunga bao, mechi ilianza, tulifika uwanjani', 'mechi ilianza, tulisherehekea, tulifika uwanjani, tulifunga bao'],
    end: 'Tangu siku ile, najua kuwa bidii ya timu huleta ushindi.', endWrongs: [['Kisha tukaenda nyumbani. Mwisho wa hadithi yangu.', 'END'], ['Mpira wa miguu ulianzishwa zamani sana duniani.', 'FACTS']],
    next: ['Kisha mwamuzi alipuliza kipenga cha mwisho.'], nextWrongs: [['Kisha mwamuzi anapuliza kipenga cha mwisho.', 'TENSE'], ['Mwamuzi ni mtu anayesimamia sheria za mchezo.', 'FACTS']],
    extra: [['Ni kidokezo kipi hakifai kwa insha "Mechi Isiyosahaulika"?', 'bei ya sukari dukani', 'Vidokezo vyote huhusu anwani ya insha.', ['tulifika uwanjani mapema', 'VIDOKEZO'], ['tulifunga bao dakika ya mwisho', 'VIDOKEZO']],
      ['Ni vidokezo vipi vinafaa kwa insha "Mechi Isiyosahaulika"?', 'kufika uwanjani, mechi kuanza, bao la mwisho, sherehe', 'Vidokezo hufuata kisa cha anwani kwa mpangilio.', ['kufika uwanjani, bei ya sukari, harusi, safari ya ziwani', 'VIDOKEZO'], ['sherehe, bao la mwisho, mechi kuanza, kufika uwanjani', 'ORDER']]] })),
  ...X('masimulizi.kasa', 'KUANDI.T8_INSHA_ZA_MASIMULIZI.INSHA_MASIMULIZI', { topic: 'kuhusu insha ya masimulizi "Kasa Aliyeokolewa"', h: HINT_MASIMULIZI }, masimulizi({
    title: 'Kasa Aliyeokolewa', open: 'Tulimwona kasa amenaswa kwenye nyavu za wavuvi ufukweni.', facts: ['Kasa ni mnyama anayeishi majini kwa miaka mingi.', 'Bahari Hindi ina samaki wa aina nyingi.'],
    past: ['Tuliwaita wavuvi watusaidie kukata nyavu.', 'Tunawaita wavuvi watusaidie kukata nyavu.', 'Tutawaita wavuvi watusaidie kukata nyavu.'],
    order: ['tulimwona kasa, tuliwaita wavuvi, tulikata nyavu, kasa aliogelea baharini', 'kasa aliogelea baharini, tulikata nyavu, tuliwaita wavuvi, tulimwona kasa', 'tulikata nyavu, kasa aliogelea baharini, tulimwona kasa, tuliwaita wavuvi'],
    end: 'Kasa aliogelea baharini, nasi tukafurahi kumwokoa.', endWrongs: [['Kasa ni mnyama anayeweza kuishi zaidi ya miaka mia moja.', 'FACTS']],
    next: ['Kisha mvuvi mmoja alileta kisu kikali.'], nextWrongs: [['Kisha mvuvi mmoja analeta kisu kikali.', 'TENSE'], ['Kisu ni chombo cha kukatia vitu.', 'FACTS']],
    extra: [['Maneno halisi ya mhusika huandikwaje katika masimulizi?', 'ndani ya alama za usemi, baada ya koma', 'Maneno halisi hukaa ndani ya alama za usemi, na koma huja kabla yake.', ['bila alama zozote, kama sentensi ya kawaida', 'DIALOGUE'], ['kwa herufi kubwa zote, bila koma', 'DIALOGUE']],
      ['Ni alama zipi hufunga maneno halisi ya mhusika?', 'alama za usemi', 'Maneno halisi ya mhusika hufungwa kwa alama za usemi.', ['mabano', 'DIALOGUE'], ['vistari', 'DIALOGUE']]] })),
  ...X('masimulizi.mfuko', 'KUANDI.T10_INSHA_ZA_MASIMULIZI.INSHA_MASIMULIZI', { topic: 'kuhusu insha ya masimulizi "Mfuko Uliotiliwa Shaka"', h: HINT_MASIMULIZI }, masimulizi({
    title: 'Mfuko Uliotiliwa Shaka', open: 'Mlinzi aliona mfuko mweusi ukiwa peke yake kituoni.', facts: ['Ugaidi ni tishio kwa usalama wa nchi.', 'Vituo vya basi huwa na watu wengi asubuhi.'],
    past: ['Mlinzi aliwaonya watu wasiukaribie mfuko.', 'Mlinzi anawaonya watu wasiukaribie mfuko.', 'Mlinzi atawaonya watu wasiukaribie mfuko.'],
    order: ['mlinzi aliona mfuko, aliwaonya watu, polisi walifika, mfuko ulikaguliwa', 'mfuko ulikaguliwa, polisi walifika, aliwaonya watu, mlinzi aliona mfuko', 'polisi walifika, mlinzi aliona mfuko, mfuko ulikaguliwa, aliwaonya watu'],
    end: 'Mfuko ulikuwa salama, lakini tulijifunza kuripoti kila kitu cha kutiliwa shaka.', endWrongs: [['Ugaidi unaweza kuzuiwa na kila mwananchi popote nchini kwetu. Mwisho.', 'FACTS']],
    next: ['Kisha polisi walifika na mbwa wa kunusa.'], nextWrongs: [['Kisha polisi wanafika na mbwa wa kunusa.', 'TENSE'], ['Mbwa wa polisi hufunzwa kwa miezi mingi.', 'FACTS']],
    extra: [['Katika insha "Mfuko Uliotiliwa Shaka", ni sentensi ipi haifai?', 'Rafiki yangu ana baiskeli mpya ya rangi ya bluu.', 'Sentensi isiyohusu kisa huondolewa.', ['Mlinzi aliona mfuko mweusi ukiwa peke yake kituoni.', 'OFFTOPIC'], ['Watu walisimama mbali wakisubiri polisi.', 'OFFTOPIC']]] })),
  ...X('barua.miti', 'KUANDI.T4_BARUA_RASMI.KUANDIKA_BARUA_RASMI', { oc: 'c', topic: 'kuhusu barua rasmi', h: HINT_RASMI }, baruaRasmi({
    to: 'Mwalimu Mkuu', purpose: 'ya kuomba kupanda miti shuleni', ref: 'OMBI LA KUPANDA MITI SHULENI',
    refLong: 'Nimeandika barua hii kwa sababu ninataka kukueleza mambo mengi kuhusu miti',
    q: 'Ni sentensi ipi inafaa katika barua rasmi kwa Mwalimu Mkuu?', lines: ['Ninaomba ruhusa ya klabu yetu kupanda miche hamsini kando ya uwanja.', 'Mwalimu, tukuje tupande miti tu, sawa? Itakuwa poa sana.', 'Hujambo mwalimu wangu mpendwa! Tupande miti kesho, eeh?'] })),
  ...X('barua.ushuru', 'KUANDI.T11_BARUA_RASMI.KUANDIKA_BARUA_RASMI', { oc: ['a', 'b'], topic: 'kuhusu barua rasmi', h: HINT_RASMI }, baruaRasmi({
    to: 'Afisa wa Ushuru', purpose: 'ya kuomba kuelimishwa kuhusu ushuru', ref: 'OMBI LA KUELIMISHWA KUHUSU USHURU',
    refLong: 'Nimeandika barua hii kwa sababu ninataka kukueleza mambo mengi kuhusu ushuru',
    q: 'Ni sentensi ipi inafaa katika barua rasmi kwa Afisa wa Ushuru?', lines: ['Tunaomba afisa aje shuleni kutueleza umuhimu wa kulipa ushuru.', 'Boss, kuja utuambie mambo ya ushuru, itakuwa fiti sana.', 'Hujambo rafiki yangu mpendwa! Njoo tuzungumze kuhusu ushuru.'] })),
  // ---- SARUFI
  ...X('ukubwa.ji', 'SARUFI.T11_UKUBWA_NA_UDOGO_WA_N_2.UKUBWA_JI', { oc: ['a', 'b'], topic: 'kuhusu ukubwa na udogo wa nomino za ji-', h: H('Udogo wa nomino ya ji- huongeza ki- mbele ya neno zima: jiwe, kijiwe.', 'Ukubwa huongeza ji- nyingine: jiwe, jijiwe. Udogo huchukua upatanisho wa KI-VI: kijiwe kimeanguka, vijiwe.') }, [
    ['Udogo wa "jiwe" ni ___.', 'kijiwe', 'Udogo huweka ki- mbele ya neno zima: ki + jiwe = kijiwe.', ['kiwe', 'DROP_JI'], ['jiwe', 'SAME_BIG']],
    ['Ukubwa wa "jicho" ni ___.', 'jijicho', 'Ukubwa wa nomino ya ji- huongeza ji- nyingine: jijicho.', ['jicho', 'SAME_BIG'], ['jicho kubwa', 'SAME_BIG']],
    ['Udogo wa "jino" ni ___.', 'kijino', 'Udogo huweka ki- mbele ya neno zima: kijino.', ['kino', 'DROP_JI'], ['jino', 'SAME_BIG']],
    ['Kijiwe ___ kutoka mlimani.', 'kimeanguka', 'Udogo huchukua upatanisho wa KI-VI: kijiwe kimeanguka.', ['limeanguka', 'AGREE'], ['imeanguka', 'AGREE']],
    ['Wingi wa "kijiwe" ni ___.', 'vijiwe', 'Wingi wa udogo hutumia vi-: vijiwe.', ['makijiwe', 'PLURAL'], ['vijijiwe', 'PLURAL']],
    ['Kijino cha mtoto ___ kuota.', 'kimeanza', 'Kijino ni KI-VI: kimeanza.', ['limeanza', 'AGREE'], ['umeanza', 'AGREE']],
    ['Wingi wa "kijino" ni ___.', 'vijino', 'Wingi wa udogo hutumia vi-: vijino.', ['makijino', 'PLURAL'], ['vijijino', 'PLURAL']],
  ]),
];
