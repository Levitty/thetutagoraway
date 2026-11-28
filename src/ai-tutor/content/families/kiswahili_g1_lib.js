// ============================================================================
// KISWAHILI GRADE 1 FAMILIES: the kit kiswahili_g1_*.js are written in (kiswahili_lower_kit.js, shared by Grades 1 to 3).
// Authored offline, no model call (19 Nov 2026). Every family is DRAFT: reviewed:false keeps it away from children until a native
// Kiswahili teacher signs it off (docs/qa/kiswahili-g1-review-2026-11-19.md); every family carries native: true.
// Misconception codes come from the map (curriculum/kiswahili/g1.json, codes M1_...).
// ============================================================================
import { kit, H, shuffle, pick, randInt, person } from './kiswahili_lower_kit.js';
import { SIGNED } from './kiswahili_g1_signed.js';
import { SKILLS, OUTCOMES, MIS_FEEDBACK } from '../curriculumMap.kiswahili.g1.js';

export { H, shuffle, pick, randInt, person };
// The map's lines for these codes name the map's own example word; these say the same rule for any item.
const MT = 'Andika neno kama linavyotamkwa kwa Kiswahili sanifu, si kwa sauti ya lugha ya nyumbani.';
const NASAL = 'Neno hili lina sauti ya pua (m au n) mwanzoni; usiiache.';
const VOWEL = 'Sikiliza irabu tena: usiongeze wala usipunguze irabu katika neno.';
const NGAPOS = 'Kibainishi huwekwa pale tu sauti ng\' inaposikika, kama ng\'ombe.';
const JOIN = 'Angalia neno moja na maneno mawili: "kwa sababu" ni maneno mawili, "ninanawa" ni neno moja.';
const MIX = 'Kifungu cha Kiswahili hutumia maneno ya Kiswahili tu, si ya Kiingereza.';
const GUESS = 'Tabiri kwa kutumia dalili za kifungu.';
const general = {
  M1_TAH_MT_T6: MT, M1_TAH_MT_T7: MT, M1_TAH_MT_T8: MT, M1_TAH_NASAL_T6: NASAL, M1_TAH_NASAL_T7: NASAL, M1_TAH_NASAL_T8: NASAL,
  M1_TAH_VOWEL_T6: VOWEL, M1_TAH_VOWEL_T7: VOWEL, M1_TAH_VOWEL_T8: VOWEL, M1_TAH_NGAPOS_T6: NGAPOS, M1_TAH_NGAPOS_T7: NGAPOS, M1_TAH_NGAPOS_T8: NGAPOS,
  M1_TAH_JOIN_T6: JOIN, M1_TAH_JOIN_T7: JOIN, M1_TAH_JOIN_T8: JOIN, M1_INS_MIX_T9: MIX, M1_INS_MIX_T10: MIX,
  M1_SAR_PERSON_T1: 'Ukijizungumzia wewe peke yako, unasema "mimi"; ukiwa na wenzako, unasema "sisi".',
  M1_SAR_ADDUA_T10: 'Kinyume hakipatikani kwa kuongeza -ua kwa kila kitenzi; ni kitendo kingine kinachopingana nacho.',
  M1_SAR_NOUNOPP_T10: 'Kinyume cha kitendo ni kitendo kingine, si jina la mahali au la kitu.',
  M1_SAR_OPPADJ_T6: 'Soma sentensi tena na uchague neno linalolingana na maana yake.',
  M1_SAR_VBARE_T9: 'Kitendo huwa na mwanzo unaomtaja mtenda: anapika, wanacheza, tunasoma.',
  M1_SAR_VNOUN_T9: 'Hilo ni jina la mtu au kitu. Neno la kitendo linaonyesha kinachofanywa.',
  M1_UNG_ORDER_T4: 'Andika silabi kwa mpangilio unaozisikia: ya kwanza kwanza.',
  M1_UNG_DROP_T4: 'Kila silabi huishia kwa irabu; usiiache.',
  M1_UNG_GAPS_T4: 'Herufi za neno moja hukaa pamoja, bila nafasi katikati.',
  // no passage has a picture: predict from the text (blind reviews, Kiswahili G1-G3, 28 Nov 2026)
  M1_UFM_GUESS_T7: GUESS, M1_UFM_GUESS_T9: GUESS,
};
export const { kw, feedbackOf, mc, choose, gap, spot, trio, duo, one, order, reading, readChoose, readType, outcomeLetters } = kit({ grade: 1, SKILLS, OUTCOMES, MIS_FEEDBACK, SIGNED, general });
