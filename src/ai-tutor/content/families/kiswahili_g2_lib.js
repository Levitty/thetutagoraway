// ============================================================================
// KISWAHILI GRADE 2 FAMILIES: the kit kiswahili_g2_*.js are written in (kiswahili_lower_kit.js, shared by Grades 1 to 3).
// Authored offline, no model call (19 Nov 2026). Every family is DRAFT: reviewed:false keeps it away from children until a native
// Kiswahili teacher signs it off (docs/qa/kiswahili-g2-review-2026-11-19.md); every family carries native: true.
// Misconception codes come from the map (curriculum/kiswahili/g2.json, codes M2_...).
// ============================================================================
import { kit, H, shuffle, pick, randInt, person } from './kiswahili_lower_kit.js';
import { SIGNED } from './kiswahili_g2_signed.js';
import { SKILLS, OUTCOMES, MIS_FEEDBACK } from '../curriculumMap.kiswahili.g2.js';

export { H, shuffle, pick, randInt, person };
// The map's lines for these codes name the map's own example word; these say the same rule for any item.
const MT = 'Andika neno kama linavyotamkwa kwa Kiswahili sanifu, si kwa sauti ya lugha ya nyumbani.';
const NASAL = 'Neno hili lina sauti ya pua (m au n) mwanzoni; usiiache.';
const VOWEL = 'Sikiliza irabu tena: usiongeze wala usipunguze irabu katika neno.';
const NGAPOS = 'Kibainishi huwekwa pale tu sauti ng\' inaposikika, kama ng\'ombe; ngoma haina kibainishi.';
const JOIN = 'Angalia neno moja na maneno mawili: "kwa sababu" ni maneno mawili, "barabara" ni neno moja.';
const GUESS = 'Tabiri kwa kutumia dalili za kifungu.';
const general = {
  M2_TAH_MT_T6: MT, M2_TAH_MT_T8: MT, M2_TAH_MT_T10: MT, M2_TAH_NASAL_T6: NASAL, M2_TAH_NASAL_T8: NASAL, M2_TAH_NASAL_T10: NASAL,
  M2_TAH_VOWEL_T6: VOWEL, M2_TAH_VOWEL_T8: VOWEL, M2_TAH_VOWEL_T10: VOWEL, M2_TAH_NGAPOS_T6: NGAPOS, M2_TAH_NGAPOS_T8: NGAPOS, M2_TAH_NGAPOS_T10: NGAPOS,
  M2_TAH_JOIN_T6: JOIN, M2_TAH_JOIN_T8: JOIN, M2_TAH_JOIN_T10: JOIN,
  M2_INS_MIX_T9: 'Kifungu cha Kiswahili hutumia maneno ya Kiswahili tu, si ya Kiingereza.',
  M2_SAR_PERSON_T1: 'Unayezungumza naye ni "wewe"; unaozungumza nao ni "nyinyi". "Mimi" ni wewe unayesema.',
  M2_SAR_ADDUA_T10: 'Kinyume hakipatikani kwa kuongeza -ua kwa kila kitenzi; ni kitendo kingine kinachopingana nacho.',
  M2_SAR_NOUNOPP_T10: 'Kinyume cha kitendo ni kitendo kingine, si jina la mahali au la kitu.',
  M2_SAR_OPPADJ_T6: 'Soma sentensi tena na uchague neno linalolingana na maana yake.',
  M2_NAF_SPLIT_T4: 'Kitendo ni neno moja: ninakwenda, limefika, tulipanda.',
  // no passage has a picture: predict from the text (blind reviews, Kiswahili G1-G3, 28 Nov 2026)
  M2_UFM_GUESS_T1: GUESS, M2_UFM_GUESS_T3: GUESS, M2_UFM_GUESS_T5: GUESS, M2_UFM_GUESS_T7: GUESS, M2_UFM_GUESS_T9: GUESS,
};
export const { kw, feedbackOf, mc, choose, gap, spot, trio, duo, one, order, reading, readChoose, readType, outcomeLetters } = kit({ grade: 2, SKILLS, OUTCOMES, MIS_FEEDBACK, SIGNED, general });
