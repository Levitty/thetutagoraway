# Blind review, Kiswahili Grade 4 (2026-11-27)

Reviewer: Claude (blind pass: every pool item in kiswahili_g4_g.js read and answered before its key, and every wrong option drawn with the feedback a child would read; Kiswahili sanifu and noun-class agreement checked; no paid calls). A native Kiswahili teacher must still confirm, as the file header says.. The 38 families of the 19 Nov questions wave (kiswahili_g4_g.js: matamshi, masimulizi, kusoma kwa sauti, kusoma kidijitali, matini, tarakilishi, insha za wasifu, maelezo na masimulizi, barua ya kirafiki). The other 195 Grade 4 Kiswahili families had their blind review on 13 Nov (docs/qa/review-kiswahili-g4-2026-11-13.md).

Nothing here is signed off. Every family stays a draft, off for children, until a teacher marks it OK. A blind verdict only says where to look first.

## Counts

| Verdict | Families |
|---|---|
| Keep as written | 28 |
| Fix (corrected text below) | 10 |
| Drop | 0 |
| **Reviewed** | **38** |

Wrong or non-unique keys found: **0**.

## Fix

### kiswahili4.matamshi.pbtdkgchj.choose

Sample draw: Ni kipi ni kitanzandimi cha sauti /ch/ na /j/? Options: Mwalimu wetu ni mpole sana. / Tulikula wali na maharagwe jana. / Juma alichota maji chemchemini kwa jagi jipya.. Key: Juma alichota maji chemchemini kwa jagi jipya..

- **Fix:** The feedback for every wrong spelling ("japati", "kitapu", "jempe") and for "nguo nzito ya kuvaa juu" is a fixed library line about another pair, partly in English: "Neno lenye maana ya 'a coat' ni 'koti'. 'goti' lina maana ya 'a knee'." or "Sikiliza tena: 'tamu' ina sauti /t/." A child is told about the wrong words.
- **Corrected text:** Make the library lines for these misconceptions general and in Kiswahili only, for example: "Sauti moja ikibadilika, neno hubadilika. Neno sahihi ni '{neno}'; kila sauti huandikwa kwa herufi yake." (curriculum/kiswahili/g4.json, the MATAMSHI misconceptions).

### kiswahili4.matamshi.pbtdkgchj.spot

Sample draw: Hassan alijibu maswali matatu kuhusu sauti /p/ na /b/, /t/ na /d/, /k/ na /g/, /ch/ na /j/. Jibu moja si sahihi. Ni hatua ipi yenye kosa? Key: Hatua 1.

- **Fix:** The feedback for every wrong spelling ("japati", "kitapu", "jempe") and for "nguo nzito ya kuvaa juu" is a fixed library line about another pair, partly in English: "Neno lenye maana ya 'a coat' ni 'koti'. 'goti' lina maana ya 'a knee'." or "Sikiliza tena: 'tamu' ina sauti /t/." A child is told about the wrong words.
- **Corrected text:** Make the library lines for these misconceptions general and in Kiswahili only, for example: "Sauti moja ikibadilika, neno hubadilika. Neno sahihi ni '{neno}'; kila sauti huandikwa kwa herufi yake." (curriculum/kiswahili/g4.json, the MATAMSHI misconceptions).

### kiswahili4.sauti.sare.choose

Sample draw: Ni usomaji upi ni wa ufasaha: "Mama alinunua sare mpya ya shule sokoni."? Options: Mama alinunua sare mpya ya shule sokoni. / Ma-ma a-li-nu-nu-a sa-re mpya ya shu-le so-ko-ni. / Mama ... alinunua ... sare ... mpya ... ya ... shule ... sokoni.. Key: Mama alinunua sare mpya ya shule sokoni..

- **Fix:** The feedback for the wrong pronunciations "swe-da", "swe-tha" (and "pe-nki", "be-ngi") is the library line "Tamka 'rangi' kama lilivyoandikwa; 'langi' ni neno jingine", about a word that is not in the question.
- **Corrected text:** Make that library line general: "Tamka kila sauti kama ilivyoandikwa; sauti moja ikibadilika neno hubadilika." Also reword "Ni usomaji upi ni wa ufasaha" as "Ni usomaji upi ulio wa ufasaha".

### kiswahili4.sauti.sare.spot

Sample draw: Kiprono alijibu maswali matatu kuhusu kusoma kwa sauti. Jibu moja si sahihi. Ni hatua ipi yenye kosa? Key: Hatua 3.

- **Fix:** The feedback for the wrong pronunciations "swe-da", "swe-tha" (and "pe-nki", "be-ngi") is the library line "Tamka 'rangi' kama lilivyoandikwa; 'langi' ni neno jingine", about a word that is not in the question.
- **Corrected text:** Make that library line general: "Tamka kila sauti kama ilivyoandikwa; sauti moja ikibadilika neno hubadilika." Also reword "Ni usomaji upi ni wa ufasaha" as "Ni usomaji upi ulio wa ufasaha".

### kiswahili4.sauti.mahindi.choose

Sample draw: Sentensi "Hongera! Umeweka akiba ya shilingi mia moja!" inasomwa vipi? Options: kwa sauti yenye furaha na mshangao / kwa sauti tulivu ya kawaida bila hisia / kwa haraka bila kusimama baada ya alama ya hisi. Key: kwa sauti yenye furaha na mshangao.

- **Fix:** The feedback for the wrong pronunciations "swe-da", "swe-tha" (and "pe-nki", "be-ngi") is the library line "Tamka 'rangi' kama lilivyoandikwa; 'langi' ni neno jingine", about a word that is not in the question.
- **Corrected text:** Make that library line general: "Tamka kila sauti kama ilivyoandikwa; sauti moja ikibadilika neno hubadilika." Also reword "Ni usomaji upi ni wa ufasaha" as "Ni usomaji upi ulio wa ufasaha".

### kiswahili4.sauti.mahindi.spot

Sample draw: Mugambi alijibu maswali matatu kuhusu kusoma kwa sauti. Jibu moja si sahihi. Ni hatua ipi yenye kosa? Key: Hatua 2.

- **Fix:** The feedback for the wrong pronunciations "swe-da", "swe-tha" (and "pe-nki", "be-ngi") is the library line "Tamka 'rangi' kama lilivyoandikwa; 'langi' ni neno jingine", about a word that is not in the question.
- **Corrected text:** Make that library line general: "Tamka kila sauti kama ilivyoandikwa; sauti moja ikibadilika neno hubadilika." Also reword "Ni usomaji upi ni wa ufasaha" as "Ni usomaji upi ulio wa ufasaha".

### kiswahili4.matini.mimea.choose

Sample draw: Ni ipi ni ujumbe wa matini kuhusu matunda na mimea? Options: Mwembe wa bibi una matawi marefu na majani mengi. / Mimea ni muhimu kwa chakula na hewa safi. / Juma alipanda mti wa mpapai.. Key: Mimea ni muhimu kwa chakula na hewa safi..

- **Fix:** The feedback for wrong word meanings ("bichi lisiloiva", "ulichana nywele", "aina ya tunda") is a library line about another word ("'kivuli' hapa ni mahali pasipo na jua", "'lishe' hapa ni chakula"). The stem "Ni ipi ni ujumbe wa matini ...?" also breaks agreement (ujumbe is U-class).
- **Corrected text:** Make the context-clue library line general: "Soma sentensi nzima: maana ya neno jipya hutokana na sentensi iliyomo." Reword the stem: "Ujumbe wa matini kuhusu matunda na mimea ni upi?"

### kiswahili4.matini.mimea.spot

Sample draw: Barasa alijibu maswali matatu kuhusu kuchagua na kusoma matini. Jibu moja si sahihi. Ni hatua ipi yenye kosa? Key: Hatua 1.

- **Fix:** The feedback for wrong word meanings ("bichi lisiloiva", "ulichana nywele", "aina ya tunda") is a library line about another word ("'kivuli' hapa ni mahali pasipo na jua", "'lishe' hapa ni chakula"). The stem "Ni ipi ni ujumbe wa matini ...?" also breaks agreement (ujumbe is U-class).
- **Corrected text:** Make the context-clue library line general: "Soma sentensi nzima: maana ya neno jipya hutokana na sentensi iliyomo." Reword the stem: "Ujumbe wa matini kuhusu matunda na mimea ni upi?"

### kiswahili4.matini.afya.choose

Sample draw: Katika matini: "Piga mswaki ili meno yasioze." Neno "yasioze" lina maana gani? Options: yasiharibike / yasiuzwe sokoni / yasioshwe kamwe. Key: yasiharibike.

- **Fix:** The feedback for wrong word meanings ("bichi lisiloiva", "ulichana nywele", "aina ya tunda") is a library line about another word ("'kivuli' hapa ni mahali pasipo na jua", "'lishe' hapa ni chakula"). The stem "Ni ipi ni ujumbe wa matini ...?" also breaks agreement (ujumbe is U-class).
- **Corrected text:** Make the context-clue library line general: "Soma sentensi nzima: maana ya neno jipya hutokana na sentensi iliyomo." Reword the stem: "Ujumbe wa matini kuhusu matunda na mimea ni upi?"

### kiswahili4.matini.afya.spot

Sample draw: Mwangi alijibu maswali matatu kuhusu kuchagua na kusoma matini. Jibu moja si sahihi. Ni hatua ipi yenye kosa? Key: Hatua 3.

- **Fix:** The feedback for wrong word meanings ("bichi lisiloiva", "ulichana nywele", "aina ya tunda") is a library line about another word ("'kivuli' hapa ni mahali pasipo na jua", "'lishe' hapa ni chakula"). The stem "Ni ipi ni ujumbe wa matini ...?" also breaks agreement (ujumbe is U-class).
- **Corrected text:** Make the context-clue library line general: "Soma sentensi nzima: maana ya neno jipya hutokana na sentensi iliyomo." Reword the stem: "Ujumbe wa matini kuhusu matunda na mimea ni upi?"

## Keep as written

`kiswahili4.masimulizi.sikiliza.choose`, `kiswahili4.masimulizi.sikiliza.spot`, `kiswahili4.kidijitali.dira.choose`, `kiswahili4.kidijitali.dira.spot`, `kiswahili4.kidijitali.usalama.choose`, `kiswahili4.kidijitali.usalama.spot`, `kiswahili4.tarakilishi.hifadhi.choose`, `kiswahili4.tarakilishi.hifadhi.spot`, `kiswahili4.wasifu.nyumbani.choose`, `kiswahili4.wasifu.nyumbani.spot`, `kiswahili4.wasifu.bendera.choose` ("mistari myeupe" is keyed; many books write "mieupe" for the MI plural. A native teacher should confirm which form the school uses.), `kiswahili4.wasifu.bendera.spot`, `kiswahili4.maelezo.huzuni.choose`, `kiswahili4.maelezo.huzuni.spot`, `kiswahili4.maelezo.mti.choose` ("kina cha futi mbili" uses feet; Kenyan classrooms use metric (sentimita sitini).), `kiswahili4.maelezo.mti.spot`, `kiswahili4.maelezo.mikono.choose`, `kiswahili4.maelezo.mikono.spot`, `kiswahili4.masimulizi.wageni.choose`, `kiswahili4.masimulizi.wageni.spot`, `kiswahili4.masimulizi.mbuga.choose`, `kiswahili4.masimulizi.mbuga.spot`, `kiswahili4.masimulizi.mwizi.choose`, `kiswahili4.masimulizi.mwizi.spot`, `kiswahili4.barua.safari.choose`, `kiswahili4.barua.safari.spot`, `kiswahili4.barua.akiba.choose`, `kiswahili4.barua.akiba.spot`

## Across the families

- No keyed answer was wrong. The fixes are all feedback: some library misconception lines carry a concrete example from a different item (koti/goti, tamu/damu, rangi/langi, kivuli, lishe), so a child who picks a wrong option is told about words that are not in the question. The fix belongs in the misconception library, once, not in each family.
- Online-safety items (do not give your name, school or a parent's number; do not click a prize pop-up) are good and child-appropriate.

## How to sign off

The sheet `docs/qa/blind-review/kiswahili-g4-sign-off.xlsx` has one row per family with the blind verdict, the reason and the corrected text. Fill **Decision** (OK, Change or Drop) and **Comment** yourself. The Decision column is the same one apply-question-review.mjs reads; for this subject the OK ids go into its signed list. The blind verdict column is never read by any script.
