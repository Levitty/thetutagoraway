// ============================================================================
// KISWAHILI GRADE 3 FAMILIES: the kit kiswahili_g3_*.js are written in (kiswahili_lower_kit.js, shared by Grades 1 to 3).
// Authored offline, no model call (19 Nov 2026). Every family is DRAFT: reviewed:false keeps it away from children until a native
// Kiswahili teacher signs it off (docs/qa/kiswahili-g3-review-2026-11-19.md); every family carries native: true.
// Misconception codes come from the map (curriculum/kiswahili/g3.json, codes M3_...).
// ============================================================================
import { kit, H, shuffle, pick, randInt, person } from './kiswahili_lower_kit.js';
import { SIGNED } from './kiswahili_g3_signed.js';
import { SKILLS, OUTCOMES, MIS_FEEDBACK } from '../curriculumMap.kiswahili.g3.js';

export { H, shuffle, pick, randInt, person };
// The map's lines for these codes name the map's own example word; these say the same rule for any item.
const MT = 'Andika neno kama linavyotamkwa kwa Kiswahili sanifu, si kwa sauti ya lugha ya nyumbani.';
const NASAL = 'Neno hili lina sauti ya pua (m au n) mwanzoni; usiiache.';
const VOWEL = 'Sikiliza irabu tena: usiongeze wala usipunguze irabu katika neno.';
const NGAPOS = 'Kibainishi huwekwa pale tu sauti ng\' inaposikika, kama ng\'ombe; ngoma haina kibainishi.';
const JOIN = 'Angalia neno moja na maneno mawili: "kwa sababu" ni maneno mawili, "mwanafunzi" ni neno moja.';
const MIX = 'Insha ya Kiswahili hutumia maneno ya Kiswahili tu, si ya Kiingereza wala Sheng.';
const GUESS = 'Tabiri kwa kutumia dalili za kifungu.';
const general = {
  M3_TAH_MT_T6: MT, M3_TAH_MT_T8: MT, M3_TAH_NASAL_T6: NASAL, M3_TAH_NASAL_T8: NASAL, M3_TAH_VOWEL_T6: VOWEL, M3_TAH_VOWEL_T8: VOWEL,
  M3_TAH_NGAPOS_T6: NGAPOS, M3_TAH_NGAPOS_T8: NGAPOS, M3_TAH_JOIN_T6: JOIN, M3_TAH_JOIN_T8: JOIN,
  M3_INS_MIX_T7: MIX, M3_INS_MIX_T9: MIX, M3_INS_MIX_T10: MIX,
  M3_SAR_ADDUA_T10: 'Kinyume hakipatikani kwa kuongeza -ua kwa kila kitenzi; ni kitendo kingine kinachopingana nacho.',
  M3_SAR_NOUNOPP_T10: 'Kinyume cha kitendo ni kitendo kingine, si jina la mahali au la kitu.',
  M3_SAR_PERSON_T1: 'Tunamzungumzia mtu mwingine, si mimi wala wewe: tunasema "yeye" kwa mmoja na "wao" kwa wengi.',
  // no passage has a picture: predict from the text (blind reviews, Kiswahili G1-G3, 28 Nov 2026)
  M3_UFM_GUESS_T5: GUESS, M3_UFM_GUESS_T9: GUESS,
  M3_SAR_SWAPPOS_T9: 'Angalia tena kitu kilipo: juu, ndani, mbele au nyuma?',
  M3_INS_TITLE_T9: 'Kichwa kizuri kinaonyesha insha inahusu nini; insha yenyewe inasimulia matukio.',
};
export const { kw, feedbackOf, mc, choose, gap, spot, trio, duo, one, order, reading, readChoose, readType, outcomeLetters } = kit({ grade: 3, SKILLS, OUTCOMES, MIS_FEEDBACK, SIGNED, general });
