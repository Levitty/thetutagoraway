# Blind review, Kiswahili Grade 3 (2026-11-28)

Reviewer: Claude (blind pass: every pool item and all five passages in kiswahili_g3_a.js to _c.js read and answered before the key, including the shop arithmetic; every typed pool checked for a second right answer; 60 draws per family rendered with the feedback a child reads, on this branch and on qa/builder-fixes; Kiswahili sanifu, noun-class agreement, reading level for an eight-year-old, safeguarding and the Whitestar audience rule checked; no paid calls). A native Kiswahili teacher must still confirm.. All 84 Grade 3 Kiswahili families (none had a blind review).

Nothing here is signed off. Every family stays a draft, off for children, until a teacher marks it OK. A blind verdict only says where to look first.

## Counts

| Verdict | Families |
|---|---|
| Keep as written | 73 |
| Fix (corrected text below) | 11 |
| Drop | 0 |
| **Reviewed** | **84** |

Wrong or non-unique keys found: **5**.

## Wrong or non-unique keys (read these first)

The key a child would be marked against is wrong, or a second option is also right.

### kiswahili3.nafsi.kitenzi.gap

Sample draw: Andika kitenzi kinachokosekana: "Yeye ___ barua kwa bibi.". Key: anaandika.

- **Fix:** Typed with no cue: 'Yeye ___ maji kisimani.' takes anakunywa; 'Yeye ___ shuleni kila siku.' takes anasoma; 'Yeye ___ barua kwa bibi.' takes anatuma.
- **Corrected text:** Weka kitenzi kwenye mabano: 'Yeye ___ maji kisimani. (-chota)' (anachota).
- Note: Fixed by builder-fixes (qa/builder-fixes): the pool is now a tap question.

### kiswahili3.wingi4.kitenzi.gap

Sample draw: Andika kitenzi kinachokosekana: "Madaktari ___ wagonjwa hospitalini.". Key: wanatibu.

- **Fix:** Typed with no cue: 'Madaktari ___ wagonjwa hospitalini.' takes wanapima; 'Madereva ___ magari barabarani.' takes wanaosha.
- **Corrected text:** Weka kitenzi kwenye mabano: 'Madaktari ___ wagonjwa hospitalini. (-tibu)' (wanatibu).
- Note: Fixed by builder-fixes (qa/builder-fixes): the pool is now a tap question.

### kiswahili3.hili.gap

Sample draw: Andika neno linalokosekana: "Mayai ___ ni mabovu.". Key: haya.

- **Fix:** Typed with no cue: 'Jembe ___ ni la babu.' takes lile; 'Mayai ___ ni mabovu.' takes yale or yangu.
- **Corrected text:** Weka kidokezo: 'Jembe ___ ni la babu. (karibu)' (hili).
- Note: Fixed by builder-fixes (qa/builder-fixes): the pool is now a tap question.

### kiswahili3.imla.gap

Sample draw: Jaza pengo kwa kuandika neno moja: "Juma ni ___ wa darasa la tatu.". Key: mwanafunzi.

- **Fix:** Typed with no cue: 'Darasa letu lina wanafunzi ___.' takes ishirini or wengi; 'Juma ni ___ wa darasa la tatu.' takes kiranja.
- **Corrected text:** Herufi za neno, zimechanganywa, baada ya pengo.
- Note: Fixed by builder-fixes (qa/builder-fixes): spelling gaps show the jumbled letters.

### kiswahili3.tahajia.gap

Sample draw: Andika neno linalokosekana kwa tahajia sahihi: "Mvua ikinyesha, maji hutiririka juu ya ___ la nyumba.". Key: paa.

- **Fix:** Typed with no cue: 'Tulikunywa maziwa ya ___ wa babu.' takes mbuzi; 'Mama alinunua ___ sokoni.' takes almost any food.
- **Corrected text:** Herufi za neno, zimechanganywa, baada ya pengo.
- Note: Fixed by builder-fixes (qa/builder-fixes): spelling gaps show the jumbled letters.

## Fix

### kiswahili3.mahali.choose

Sample draw: Chagua neno linalofaa: "Maziwa yamo ___ ya chupa.". Options: nje / ndani / mbele / juu. Key: ndani.

- **Fix:** Every wrong place word reads 'Angalia tena mpira ulipo.', and no item has a ball.
- **Corrected text:** Mstari wa M3_SAR_SWAPPOS_T9: 'Angalia tena kitu kilipo: juu, ndani, mbele au nyuma?'

### kiswahili3.mahali.gap

Sample draw: Andika neno linalokosekana: "Ndege ameketi ___ ya paa la nyumba.". Key: juu.

- **Fix:** As mahali.choose ('mpira ulipo' for plates on a table).
- **Corrected text:** Mstari wa M3_SAR_SWAPPOS_T9 kama kiswahili3.mahali.choose.

### kiswahili3.mahali.spot

Sample draw: Kiprono aliandika sentensi nne za mahali. Moja ina kosa. Ni ipi? Key: Hatua 1.

- **Fix:** As mahali.choose.
- **Corrected text:** Mstari wa M3_SAR_SWAPPOS_T9 kama kiswahili3.mahali.choose.

### kiswahili3.usalama.tabiri

Sample draw: Tabiri: Kesho Hawa akiona waya mwingine umeanguka, atafanya nini? Options: Atawaita wenzake waje kuucheza. / Atauokota na kuupeleka nyumbani. / Hataugusa na atamwita mtu mzima. / Ataukanyaga ili aone kama ni hatari.. Key: Hataugusa na atamwita mtu mzima..

- **Fix:** A wrong prediction reads 'Tabiri kwa kutumia dalili za picha na za kifungu', but the passage has no picture.
- **Corrected text:** Mstari wa M3_UFM_GUESS_T5: 'Tabiri kwa kutumia dalili za kifungu.'

### kiswahili3.sokoni.tabiri

Sample draw: Tabiri: Kesho asubuhi Bi. Neema atafanya nini kabla ya kuuza? Options: Ataosha matunda na kuyapanga vizuri. / Atauza matunda machafu bila kuyaosha. / Ataenda kuogelea baharini na wateja. / Atalala nyumbani hadi saa sita mchana.. Key: Ataosha matunda na kuyapanga vizuri..

- **Fix:** As usalama.tabiri.
- **Corrected text:** Mstari wa M3_UFM_GUESS_T9: 'Tabiri kwa kutumia dalili za kifungu.'

### kiswahili3.masimulizi.mambo.choose

Sample draw: Kichwa kipi kinafaa insha kuhusu sokoni? Options: Siku ya Kuzaliwa Kwangu / Insha / Safari Yangu ya Sokoni / Masimulizi. Key: Safari Yangu ya Sokoni.

- **Fix:** For 'Insha ya masimulizi inasimulia nini?', the option 'kichwa kirefu bila maelezo' reads 'Kichwa kinasema insha inahusu nini: Safari Yangu ya Sokoni.', the line of the title item.
- **Corrected text:** Mstari wa M3_INS_TITLE_T9: 'Kichwa peke yake si insha; insha ya masimulizi inasimulia matukio.'

## Keep as written

`kiswahili3.nafsi.neno.choose`, `kiswahili3.nafsi.kitenzi.choose`, `kiswahili3.nafsi.kitenzi.spot`, `kiswahili3.wingi2.badili.choose`, `kiswahili3.wingi2.badili.spot`, `kiswahili3.wingi2.tambua.choose`, `kiswahili3.yule.choose`, `kiswahili3.yule.gap` (The sentence gives the distance ('aliye mbali', 'walio karibu nami'), so one answer fits; builder-fixes made it a tap question, where closed: true would keep it typed.), `kiswahili3.yule.spot`, `kiswahili3.wingi4.kitenzi.choose`, `kiswahili3.wingi4.kitenzi.spot`, `kiswahili3.wingi4.badili.choose`, `kiswahili3.ake.choose`, `kiswahili3.ake.gap` (The owner is named ('Juma ana viatu vipya. Viatu ___'), so one answer fits; could stay typed with closed: true.), `kiswahili3.ake.spot`, `kiswahili3.ake.sentensi.choose`, `kiswahili3.rangi.choose`, `kiswahili3.rangi.gap`, `kiswahili3.rangi.spot` (The child's sentences keep the cue in brackets ('Kiti cheupe (-eupe) ...'); see Grade 1.), `kiswahili3.rangi.sentensi.choose`, `kiswahili3.kanusha.choose`, `kiswahili3.kanusha.gap` (The reason fixes the verb ('Wageni wameshiba, kwa hiyo ___ wali tena.'); could stay typed with closed: true.), `kiswahili3.kanusha.spot`, `kiswahili3.kanusha.sentensi.choose`, `kiswahili3.hili.choose`, `kiswahili3.hili.spot`, `kiswahili3.hili.wingi.choose`, `kiswahili3.mahali.sentensi.choose`, `kiswahili3.kinyume.neno.choose`, `kiswahili3.kinyume.choose`, `kiswahili3.kinyume.gap` (Only two items reach this family (the odd half of a five-item pool); add one or two so the draws vary.), `kiswahili3.kinyume.spot`, `kiswahili3.uzalendo.maana`, `kiswahili3.uzalendo.ujumbe`, `kiswahili3.uzalendo.tabiri`, `kiswahili3.uzalendo.funzo`, `kiswahili3.uzalendo.jibu`, `kiswahili3.kuzaliwa.maana`, `kiswahili3.kuzaliwa.ujumbe`, `kiswahili3.kuzaliwa.tabiri`, `kiswahili3.kuzaliwa.funzo`, `kiswahili3.kuzaliwa.jibu`, `kiswahili3.usalama.maana`, `kiswahili3.usalama.ujumbe`, `kiswahili3.usalama.funzo`, `kiswahili3.usalama.jibu`, `kiswahili3.dukani.maana`, `kiswahili3.dukani.ujumbe`, `kiswahili3.dukani.tabiri`, `kiswahili3.dukani.funzo`, `kiswahili3.dukani.jibu`, `kiswahili3.sokoni.maana`, `kiswahili3.sokoni.ujumbe`, `kiswahili3.sokoni.funzo`, `kiswahili3.sokoni.jibu`, `kiswahili3.pambizo.swali.choose`, `kiswahili3.pambizo.kauli.choose`, `kiswahili3.pambizo.kauli.spot`, `kiswahili3.kiulizi.choose`, `kiswahili3.kiulizi.spot`, `kiswahili3.kiulizi.matumizi.choose`, `kiswahili3.imla.choose`, `kiswahili3.imla.spot`, `kiswahili3.imla.tahajia.choose`, `kiswahili3.tahajia.choose`, `kiswahili3.tahajia.spot`, `kiswahili3.tahajia.sentensi.choose`, `kiswahili3.kisa.mambo.choose`, `kiswahili3.kisa.panga`, `kiswahili3.masimulizi.panga`, `kiswahili3.maelezo.mambo.choose`, `kiswahili3.maelezo.sentensi.choose`, `kiswahili3.maelezo.sentensi.spot`

## Across the families

- The strongest of the three lower grades: keys are right on every tap family, the passages are sound (the Kenyan flag's four colours, standing for the anthem, not touching a fallen power line, counting change: 100 - 60 - 30 = 10), and the safety passage teaches the right thing.
- Typed gaps again: five pools give no cue and take a second right answer ('Madaktari ___ wagonjwa' takes wanapima; 'Jembe ___ ni la babu' takes lile; 'Darasa letu lina wanafunzi ___' takes ishirini or wengi; 'Tulikunywa maziwa ya ___ wa babu' takes mbuzi). Fixed by builder-fixes: tap questions for the grammar pools, jumbled letters for the spelling pools. yule, ake and kanusha carry their own cue (distance, owner, the reason) and admit one answer; builder-fixes made them tap too.
- One example-bound feedback line: every wrong place word in the juu ya / ndani ya / mbele ya families reads 'Angalia tena mpira ulipo.' (look again where the ball is), and there is no ball in any item. Two prediction families still cite 'dalili za picha' with no picture (the other three already say 'dalili za kifungu').
- Nothing breaks the Whitestar audience rule.

## How to sign off

The sheet `docs/qa/blind-review/kiswahili-g3-sign-off.xlsx` has one row per family with the blind verdict, the reason and the corrected text. Fill **Decision** (OK, Change or Drop) and **Comment** yourself. The Decision column is the same one apply-question-review.mjs reads; for this subject the OK ids go into its signed list. The blind verdict column is never read by any script.
