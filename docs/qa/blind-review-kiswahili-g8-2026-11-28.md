# Blind review, Kiswahili Grade 8 (2026-11-28)

Reviewer: Claude (blind pass: every row of kiswahili_g8_a.js, _b.js, _c.js, every case of the shared kiswahili_q_kit.js builders they call, all four reading passages and three listening scripts of kiswahili_g8_passages.js read and answered before the key; every family drawn 80 times on main with the feedback a child reads, and the S() and feedback families drawn again on qa/builder-fixes; Kiswahili sanifu and ngeli agreement checked; no paid calls). A native Kiswahili teacher must still confirm. All 155 Grade 8 Kiswahili families (none had a blind review), as they are on main.

Nothing here is signed off. Every family stays a draft, off for children, until a teacher marks it OK. A blind verdict only says where to look first.

## Counts

| Verdict | Families |
|---|---|
| Keep as written | 97 |
| Fix (corrected text below) | 58 |
| Drop | 0 |
| **Reviewed** | **155** |

Fixed by the qa/builder-fixes branch once it is merged (no change to the family itself): **26** of the families above, marked "fixed by builder-fixes" below.

Wrong or non-unique keys found: **3**.

## Wrong or non-unique keys (read these first)

The key a child would be marked against is wrong, or a second option is also right.

### kiswahili8.gi.direct

Sample draw: Chagua sentensi sahihi ya umoja kuhusu meza. Options: Meza imevunjika. / Meza kimevunjika. / Meza zimevunjika. / Meza limevunjika.. Key: Meza imevunjika..

- **Fix:** "Ndege" (a bird) is animate and takes A-WA agreement: "Ndege wanaruka" is good Kiswahili, so the wrong option "Ndege wanaruka" is right and the key "Ndege zinaruka" is right only for aeroplanes. The hint also lists ndege among I-ZI nouns. Also: Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** Replace the ndege row: "Chagua sentensi sahihi ya wingi kuhusu kalamu." key "Kalamu zimepotea.", wrong "Kalamu imepotea.", "Kalamu wamepotea.", "Kalamu yamepotea."; hint h[1] "Nyumba, meza na kalamu ni za I-ZI." Also: In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.gi.story

Sample draw: Meza ___ vunjika. Chagua kiambishi kwa wingi. Options: i / wa / zi / ya. Key: zi.

- **Fix:** Key "ndege" for "Ni neno lipi ni la ngeli ya I-ZI?" is wrong under upatanisho (ndege the bird is A-WA). Also "Nyumba ___ nzuri." keyed "i" and "zi" ("Nyumba i nzuri", "Nyumba zi nzuri") is not standard: the copula is "ni"; and "Meza ___ vunjika", "Barua ___ fika" leave out the tense, so "zi"/"i" make "zi vunjika", "i fika". Also: Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** Rows: "Nyumba ___napendeza. Chagua kiambishi cha upatanisho kwa umoja." (i); "Nyumba ___napendeza. Chagua kiambishi cha upatanisho kwa wingi." (zi); "Ni neno lipi ni la ngeli ya I-ZI?" key "barua", wrong "mtoto", "kitabu", "jicho"; "Meza ___mevunjika. Chagua kiambishi kwa wingi." (zi); "Barua ___mefika. Chagua kiambishi kwa umoja." (i). Also: In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.gi.spot

Sample draw: Hatua 1: Meza ni ya I-ZI. Ni hatua ipi ina kosa? Key: Hatua 3.

- **Fix:** Row 3 marks "Kwa hiyo ni ya A-WA" as the false step for "Ndege huruka", but a bird is A-WA by agreement (ndege wanaruka): the step marked false is true. (Step position and stem prefix are fixed by builder-fixes.)
- **Corrected text:** Row 3: "Hatua 1: Kalamu hutumika kuandika." "Hatua 2: Ni nomino ya I-ZI." "Hatua 3: Kwa hiyo ni ya A-WA." fix "Kalamu ni ya I-ZI."

## Fix

### kiswahili8.vn.direct

Sample draw: Ni kiwakilishi kipi cha idadi? Options: wewe / sisi / wawili / huyu. Key: wawili.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.vn.story

Sample draw: Watoto watatu walicheza. "___ walishinda." Chagua kiwakilishi cha idadi. Options: Wewe / Huyu / Watatu / Sisi. Key: Watatu.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.vu.direct

Sample draw: Katika "Mrefu amefika", mrefu ni nini? Options: kielezi / kiwakilishi cha sifa / kitenzi / kivumishi. Key: kiwakilishi cha sifa.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.vu.story

Sample draw: Mama anauliza kuhusu mtu aliyebisha mlangoni. Anasema "___ amefika?" Chagua kiulizi. Options: Nini / Yeye / Wao / Nani. Key: Nani.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.
- Note: "Nini kiko mezani?" is colloquial; "Kipi kiko mezani?" or "Kuna nini mezani?" is more natural. Teacher to confirm.

### kiswahili8.vm.direct

Sample draw: Ni neno lipi ni kisisitizi? Options: wake / wetu / wako / wenyewe. Key: wenyewe.

- **Fix:** Viwakilishi family, but "Kamilisha: kitabu ___ (changu/wangu)" and "nyumba ___ (yake/chake)" use the possessive after a noun, which is a kivumishi kimilikishi; the vivumishi family kiswahili8.vk calls "changu" in "kitabu changu" a kivumishi. A teacher will see the two contradict. Also: Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** Rows 3 and 4 as pronouns: "Vitabu vyako ni vipya; ___ ni vya zamani. Chagua kiwakilishi kimilikishi." key "vyangu", wrong "changu", "wangu", "zangu"; "Nyumba yetu ni ndogo; ___ ni kubwa." key "yao", wrong "chao", "wao", "lao". Also: In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.vm.story

Sample draw: Mama anasisitiza kuwa wao ndio walipika. Anasema "Wao ___ walipika." Chagua kisisitizi. Options: changu / chetu / mwenyewe / wenyewe. Key: wenyewe.

- **Fix:** Same mix-up: "Kitabu ___." and "Kikombe ___." keyed "changu"/"chetu" are vivumishi vimilikishi after a noun, not viwakilishi; row 5 repeats a direct row. Also: Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** "Achieng anaonyesha vitabu viwili: \"Hiki ni chako, ___ ni kile.\" Chagua kiwakilishi kimilikishi." key "changu", wrong "mwenyewe", "wenyewe", "nani"; "Watoto wanaonyesha kikombe chao: \"___ ni kikubwa kuliko chenu.\"" key "Chetu", wrong "Mwenyewe", "Wenyewe", "Changu"; replace row 5 with "Juma anasema kalamu yake imepotea: \"___ imepotea, nipe yako.\"" key "Yangu", wrong "Mwenyewe", "Changu", "Wangu". Also: In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.mt.direct

Sample draw: Katika "Huenda sokoni kila siku", hali ni ipi? Options: ya amri / ya kuendelea / timilifu / ya mazoea. Key: ya mazoea.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.
- Note: "Katika \"Alifika\", ni hali gani?" is keyed with a wakati ("wakati uliopita rahisi"); "ni wakati gani?" reads better.

### kiswahili8.mt.story

Sample draw: Wanafunzi walifika jana. Hali ya "walifika" ni ipi? Options: ya mazoea / ya amri / wakati uliopita rahisi / timilifu. Key: wakati uliopita rahisi.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.tw.direct

Sample draw: Atakuwa ameandika humaanisha nini? Options: Atakuwa amemaliza kuandika wakati huo / Haandiki / Huandika kila siku / Alikuwa akiandika. Key: Atakuwa amemaliza kuandika wakati huo.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.tw.story

Sample draw: Wakati wa chakula, mama alikuwa amepika. Hali ya "alikuwa amepika" ni ipi? Options: ya amri / uliopita timilifu / ujao timilifu / ya mazoea. Key: uliopita timilifu.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.vv.direct

Sample draw: Ni kifungu kipi cha maneno kimepangwa sawa? Options: Mtoto mzuri / Mtoto mzuri huyu mtoto / Mzuri mtoto / Mzuri huyu. Key: Mtoto mzuri.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.vv.story

Sample draw: Katika "mtoto mzuri", mzuri ni nini? Options: kivumishi cha kuashiria / kitenzi / kielezi / kivumishi cha sifa. Key: kivumishi cha sifa.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.vk.direct

Sample draw: Ni kivumishi gani cha idadi miongoni mwa hivi? Options: wetu / wake / watatu / wangu. Key: watatu.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.vk.story

Sample draw: Katika "kitabu changu", changu ni nini? Options: kivumishi kimilikishi / kitenzi / kivumishi cha idadi / kielezi. Key: kivumishi kimilikishi.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.mm.direct

Sample draw: Ni alama ipi hunukuu maneno halisi ya mtu? Options: mshazari / kikomo / alama za mtajo / koma. Key: alama za mtajo.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.mm.story

Sample draw: Ni sentensi ipi ina alama za mtajo sahihi? Options: Baba alisema / Nimechoka. / Baba alisema, Nimechoka. / Baba alisema (Nimechoka). / Baba alisema, "Nimechoka.". Key: Baba alisema, "Nimechoka.".

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.hr.direct

Sample draw: Ni neno lipi limeandikwa sawa? Options: ng ambo / ngambo / nga'mbo / ng'ambo. Key: ng'ambo.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.hr.story

Sample draw: Mwalimu anaandika neno kwa upande mwingine wa bahari. Ni lipi sahihi? Options: ngambo / nga'mbo / ng'ambo / ng ambo. Key: ng'ambo.

- **Fix:** "Mwalimu anaandika neno kwa upande mwingine wa bahari" reads as writing on the other side of the sea; "Hodi___ Chagua alama ya kawaida" is vague. Also: Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** "Mwalimu anaandika neno lenye maana ya upande wa pili wa bahari. Ni lipi sahihi?" and "Mgeni anagonga mlango na kuita. Atasema \"Hodi___\" Chagua alama inayofaa." Also: In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.gu.direct

Sample draw: Chagua sentensi sahihi ya umoja kuhusu ugonjwa. Options: Ugonjwa yanaumiza. / Ugonjwa unaumiza. / Ugonjwa kinaumiza. / Ugonjwa wanaumiza.. Key: Ugonjwa unaumiza..

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.gu.story

Sample draw: Ugonjwa ___ naumiza. Chagua kiambishi sahihi kwa umoja. Options: ki / ya / wa / u. Key: u.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.bh.direct

Sample draw: Barua ya shukrani huandikwa kwa nini? Options: kuonya mtu / kuamuru mtu / kuomba kitu / kuthamini wema. Key: kuthamini wema.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.bh.story

Sample draw: Achieng anamshukuru rafiki aliyemsaidia kusoma. Anaandika barua gani? Options: barua ya shukrani / barua ya mwaliko / barua ya malalamiko / barua ya kuomba kazi. Key: barua ya shukrani.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.ba.direct

Sample draw: Lugha ya barua rasmi ni ipi? Options: ya heshima na sanifu / ya vichekesho / ya matusi / ya mtaani. Key: ya heshima na sanifu.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.ba.story

Sample draw: Ni hitimisho lipi linafaa barua rasmi? Options: Wako tu / Kwaherini wapendwa / Wako mwaminifu / Rafiki yako. Key: Wako mwaminifu.

- **Fix:** "Kijiji kinaomba msaada wa chakula kwa kamishna" is a food-aid (hunger) example, against the Whitestar audience rule. Also: Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** "Klabu ya mazingira ya shule inaomba miche ya miti kutoka kwa Afisa wa Misitu. Ni salamu ipi inafaa?" key "Mheshimiwa Afisa,", wrong "Mpendwa rafiki,", "Habari yako rafiki,", "Mambo vipi Afisa,"; in row 2 "jina la kamishna" becomes "jina la afisa". Also: In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.vt.direct

Sample draw: Kinyume cha juu ni kipi? Options: nyuma / mbele / chini / karibu. Key: chini.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.vt.story

Sample draw: Gari liko mbele ya nyumba. Kinyume cha mbele ni kipi? Options: juu / haraka / nyuma / chini. Key: nyuma.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.kt.direct

Sample draw: Chakula kinaweza kuliwa. Ni kitenzi kipi cha kutendeka? Options: kuliwa / kulika / kula / kulia. Key: kulika.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.kt.story

Sample draw: Mtoto alipigapiga mlango kwa hasira. Alifanya nini? Options: Aligonga mara moja / Hakugonga / Aligonga mara nyingi / Alipigwa. Key: Aligonga mara nyingi.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.sc.direct

Sample draw: Kishazi tegemezi hufanya nini? Options: kinajitegemea / kinasimama peke yake / kinaisha kwa kikomo / hakijitegemei. Key: hakijitegemei.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.sc.story

Sample draw: Ni sentensi ipi ni sahili? Options: Baba aliyeondoka atarudi. / Baba aliyefika anapumzika. / Baba aliyelima amechoka. / Baba analima shambani.. Key: Baba analima shambani..

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.ut.direct

Sample draw: Kanusha: Hupika. Options: Hahupiki / Hakupika / Hajapika / Hapiki. Key: Hapiki.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.ut.story

Sample draw: Baba hufika nyumbani mapema. Kanusha sentensi hii. Options: Baba hafiki nyumbani mapema. / Baba hajafika nyumbani mapema. / Baba hahufiki nyumbani mapema. / Baba hakufika nyumbani mapema.. Key: Baba hafiki nyumbani mapema..

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.ud.direct

Sample draw: Kijumba ni nini? Options: nyumba mpya / nyumba ndogo / nyumba kubwa / nyumba ya zamani. Key: nyumba ndogo.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.ud.story

Sample draw: Alikata kijiti cha kuchoma. Kijiti ni nini? Options: mti mdogo / mti mrefu / mti mpya / mti mkubwa. Key: mti mdogo.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.ut2.direct

Sample draw: Usemi halisi una nini? Options: maneno kamili katika alama za usemi / maneno ya mwandishi / maneno ya msikilizaji / maneno bila alama. Key: maneno kamili katika alama za usemi.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.ut2.story

Sample draw: Ni sentensi ipi ni usemi halisi? Options: Mama alisema, "Njoo." / Mama alitaka aje. / Mama alimwambia aje. / Mama alisema kwamba aje.. Key: Mama alisema, "Njoo.".

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.bp.direct

Sample draw: Baruapepe ya kiofisi huanza kwa nini baada ya mada? Options: jina la mwandishi / hitimisho / saini / salamu. Key: salamu.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.bp.story

Sample draw: Wekesa anaandika baruapepe ya kiofisi. Lugha ipi inafaa? Options: rasmi na fupi / ya vichekesho / ya matusi / ya mtaani. Key: rasmi na fupi.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.uf.direct

Sample draw: Ni kipi hakifai katika ufupisho? Options: mifano yote ya kina / habari kuu / maana ya kifungu / sentensi fupi. Key: mifano yote ya kina.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.uf.story

Sample draw: Mwanafunzi ananakili kifungu chote. Je, huo ni ufupisho? Options: Ndiyo, kwa kuwa ni mrefu / Ndiyo, ni ufupisho mzuri / Ndiyo, kwa kuwa ni sahihi / Hapana, ufupisho hutoa habari kuu tu. Key: Hapana, ufupisho hutoa habari kuu tu.

- **Fix:** "Ni sentensi ipi ni ufupisho wa aya kuhusu maji?" gives no aya, so it cannot be summarised (the key is a guess at a general truth); rows 1 and 4 state the habari kuu in the question. Also: Wrong-answer feedback names another item: S() in kiswahili_g8_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, which is the worked example of one row (a child who picks "yule" for "huyu" reads "Sisi ni nafsi ya kwanza wingi."). Not fixed by builder-fixes (no quoted word for feedback_fit.js to catch). The question and key are sound.
- **Corrected text:** Row 5: "Aya: \"Watu hunywa maji kila siku. Mimea huhitaji maji ili ikue. Wanyama nao hufa bila maji.\" Ni sentensi ipi ni ufupisho wa aya hii?" key "Viumbe vyote huhitaji maji ili kuishi.", wrong "Watu hunywa maji kila siku.", "Mimea pekee huhitaji maji.", "Maji yalimwagika jana."; row 1: "Aya: \"Mvua ikinyesha, mahindi hukua haraka. Maharagwe huchanua. Mashamba hujaa majani mabichi.\" Habari kuu ni ipi?" key "mvua ina faida kwa mazao". Also: In S() (kiswahili_g8_lib.js) stop adding the M_KS8_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family.

### kiswahili8.read.ushawishi.a

Sample draw: Wanafunzi wakiona taka tena, watafanya nini? Options: Watazichoma moto kando ya shule yote. / Watazitupa barabarani kando ya kituo. / Watazikusanya na kuzitupa mapipani. / Watamwomba dereva azibebe kwenda mbali.. Key: Watazikusanya na kuzitupa mapipani..

- **Fix:** RS_USHAWISHI (reading persuasive text) draws only "Kituo Safi cha Kitale" (a narrative) and "Akiba: Nyumbani au Benki?" (a debate); no question asks about persuasion. The persuasive text "Usisahau Stakabadhi" goes only to ushawishi.b.
- **Corrected text:** In R() pick texts by kind for this skill (kind "ushawishi" for both halves, split by question type), or write a second persuasive text for half a.

### kiswahili8.read.mjadala.b

Sample draw: Neno "dozi" katika kifungu lina maana gani? Options: chupa ya kuhifadhia maji safi / chakula cha mgonjwa wa homa / jina la zahanati ya mjini / kiasi cha dawa anachomeza mgonjwa. Key: kiasi cha dawa anachomeza mgonjwa.

- **Fix:** RS_MJADALA (reading a debate) draws only "Dozi ya Mwisho" and "Usisahau Stakabadhi"; the debate text "Akiba: Nyumbani au Benki?" goes only to mjadala.a.
- **Corrected text:** In R() pick texts by kind for this skill (kind "mjadala"), or write a second debate text for half b.

### kiswahili8.read.sikiujumbe.b

Sample draw: Matini hii inafaa kupewa kichwa kipi? Options: Mpira wa Kaka / Jirani Mpya / Usalama Jikoni / Maharagwe ya Mama. Key: Usalama Jikoni.

- **Fix:** The listening text "Usalama Jikoni" ctx row "Neno \"alimzuia\" lina maana gani?" is keyed "alimzuia asifanye jambo hatari": the key repeats the word it defines. The "kwa bahati nzuri" row has two near-identical wrongs ("kwa makusudi" and "kwa makusudi na mapema").
- **Corrected text:** kiswahili8_passages.js, jiko ctx: key "alimshika na kumkataza asiguse sufuria"; second row wrong 4 "jambo lilitokea kwa sababu ya hasira".

### kiswahili8.read.sikihabari.b

Sample draw: Matini hii inafaa kupewa kichwa kipi? Options: Maharagwe ya Mama / Mpira wa Kaka / Jirani Mpya / Usalama Jikoni. Key: Usalama Jikoni.

- **Fix:** The listening text "Usalama Jikoni" ctx row "Neno \"alimzuia\" lina maana gani?" is keyed "alimzuia asifanye jambo hatari": the key repeats the word it defines. The "kwa bahati nzuri" row has two near-identical wrongs ("kwa makusudi" and "kwa makusudi na mapema").
- **Corrected text:** kiswahili8_passages.js, jiko ctx: key "alimshika na kumkataza asiguse sufuria"; second row wrong 4 "jambo lilitokea kwa sababu ya hasira".

### kiswahili8.read.maagizo.b

Sample draw: Ujumbe mkuu wa matini hii ni upi? Options: majirani wasitembeleane jioni / moto jikoni usiachwe bila mtu / maharagwe hupikwa kwa mkaa tu / watoto wapike chakula wenyewe. Key: moto jikoni usiachwe bila mtu.

- **Fix:** A "kusikiliza maagizo" family whose only text is "Usalama Jikoni", a story with a warning, not a set of instructions (R() splits the three listening texts by position, so maagizo.b never gets the maagizo text). Its ctx row also defines "alimzuia" with "alimzuia".
- **Corrected text:** In R() (kiswahili_g8_reading.js) let LS_MAAGIZO draw only texts of kind "maagizo", or add a second maagizo script (for example \"Maagizo ya Kuzima Moto Jikoni\": kwanza zima jiko, pili funika sufuria kwa mfuniko, tatu usimwage maji kwenye mafuta yanayowaka, mwisho piga simu 999); and kiswahili8_passages.js, jiko ctx: key "alimshika na kumkataza asiguse sufuria"; second row wrong 4 "jambo lilitokea kwa sababu ya hasira".

### kiswahili8.matamshi.ghg.choose

Sample draw: Katika sentensi "Mwalimu aliuliza: Rangi gani unaipenda?", neno "gani" lina maana gani? Options: ni sawa na "ghani"; ni neno moja / neno la kuuliza: ipi / kuimba au kukariri shairi kwa mahadhi. Key: neno la kuuliza: ipi.

- **Fix:** The tongue twister "Ghafla Ghalib aliona gari la ghali ghalani." has "gari la ghali", which is not standard ("ghali" takes no agreement: "gari ghali"). The library lines with English glosses ("a language", "not a Kiswahili word") are fixed by builder-fixes.
- **Corrected text:** "Ghafla Ghalib aliona gari ghali ghalani."
- Note: fixed by builder-fixes: the M8_MAT_ lines that carry English glosses and other words are cut by feedback_fit.js.

### kiswahili8.matamshi.ghg.spot

Sample draw: Kibet alijibu maswali matatu kuhusu sauti /gh/ na /g/. Jibu moja si sahihi. Ni hatua ipi yenye kosa? Key: Hatua 1.

- **Fix:** The same twister ("gari la ghali") is shown as a right answer in the working.
- **Corrected text:** "Ghafla Ghalib aliona gari ghali ghalani."

### kiswahili8.matamshi.chsh.choose

Sample draw: Chagua jibu linalojaza pengo: "Mama alipika ___ na ugali jana jioni.". Options: mshicha / mchisha / mchicha. Key: mchicha.

- **Fix:** "Sikula ___ tangu asubuhi." (I have not eaten anything since morning) is a hungry-child line, against the Whitestar audience rule. Library lines with English glosses ("lying on one's back", "a shawl") are fixed by builder-fixes.
- **Corrected text:** "Sikununua ___ sokoni leo." (chochote)
- Note: fixed by builder-fixes: the M8_MAT_ lines with English glosses are cut by feedback_fit.js.

### kiswahili8.matamshi.chsh.spot

Sample draw: Mutua alijibu maswali matatu kuhusu sauti /ch/ na /sh/. Jibu moja si sahihi. Ni hatua ipi yenye kosa? Key: Hatua 1.

- **Fix:** Same "Sikula ___ tangu asubuhi." item appears in the working.
- **Corrected text:** "Sikununua ___ sokoni leo." (chochote)

### kiswahili8.tamthilia.maudhui.choose

Sample draw: Tamthilia fupi "Kilio cha Msitu": Mzee Tamaa anakata msitu wa kijiji kwa faida yake; Bi. Zuhura anaongoza wanakijiji kuzuia malori ya mbao, na msitu unalindwa. Ni ipi ni maudhui ya tamthilia hii? Options: Zuhura anazuia malori ya mbao / Kilio cha Msitu / uharibifu wa mazingira na ufisadi. Key: uharibifu wa mazingira na ufisadi.

- **Fix:** The invented summary says only that Mzee Tamaa cuts the forest "kwa faida yake"; nothing in it is ufisadi (corruption), yet the key for maudhui ("uharibifu wa mazingira na ufisadi") and dhamira ("... kupinga ufisadi") needs it.
- **Corrected text:** TAMTHILIA in kiswahili_g8_c.js: "Tamthilia fupi \"Kilio cha Msitu\": Mzee Tamaa, kwa hongo aliyopewa na wafanyabiashara wa mbao, anakata msitu wa kijiji; Bi. Zuhura anaongoza wanakijiji kuzuia malori ya mbao, na msitu unalindwa."

### kiswahili8.tamthilia.maudhui.spot

Sample draw: Wanjiru alijibu maswali matatu kuhusu maudhui na dhamira katika tamthilia. Jibu moja si sahihi. Ni hatua ipi yenye kosa? Key: Hatua 2.

- **Fix:** The invented summary says only that Mzee Tamaa cuts the forest "kwa faida yake"; nothing in it is ufisadi (corruption), yet the key for maudhui ("uharibifu wa mazingira na ufisadi") and dhamira ("... kupinga ufisadi") needs it.
- **Corrected text:** TAMTHILIA in kiswahili_g8_c.js: "Tamthilia fupi \"Kilio cha Msitu\": Mzee Tamaa, kwa hongo aliyopewa na wafanyabiashara wa mbao, anakata msitu wa kijiji; Bi. Zuhura anaongoza wanakijiji kuzuia malori ya mbao, na msitu unalindwa."

### kiswahili8.tamthilia.mandhari.choose

Sample draw: Tamthilia fupi: wakati wa kampeni za uchaguzi katika kijiji cha Msitu Mweusi, Mzee Tamaa anaanza kukata msitu; Bi. Zuhura anawaamsha wanakijiji; wanazuia malori ya mbao; msitu unalindwa. Ni tukio lipi huja kwanza katika ploti? Options: wanakijiji wanazuia malori ya mbao / msitu unalindwa na wanakijiji wote / Mzee Tamaa anaanza kukata msitu. Key: Mzee Tamaa anaanza kukata msitu.

- **Fix:** "Mandhari ya kampeni za uchaguzi yana umuhimu gani?" is keyed "yanaeleza kwa nini viongozi walinyamaza mbele ya Mzee Tamaa", but the PLOTI summary never mentions viongozi, so the key cannot be read from the text.
- **Corrected text:** PLOTI: "Tamthilia fupi: wakati wa kampeni za uchaguzi katika kijiji cha Msitu Mweusi, Mzee Tamaa anaanza kukata msitu; viongozi wanaotaka kura na fedha zake wanakaa kimya; Bi. Zuhura anawaamsha wanakijiji; wanazuia malori ya mbao; msitu unalindwa."

### kiswahili8.tamthilia.mandhari.spot

Sample draw: Nekesa alijibu maswali matatu kuhusu mandhari na ploti ya tamthilia. Jibu moja si sahihi. Ni hatua ipi yenye kosa? Key: Hatua 3.

- **Fix:** "Mandhari ya kampeni za uchaguzi yana umuhimu gani?" is keyed "yanaeleza kwa nini viongozi walinyamaza mbele ya Mzee Tamaa", but the PLOTI summary never mentions viongozi, so the key cannot be read from the text.
- **Corrected text:** PLOTI: "Tamthilia fupi: wakati wa kampeni za uchaguzi katika kijiji cha Msitu Mweusi, Mzee Tamaa anaanza kukata msitu; viongozi wanaotaka kura na fedha zake wanakaa kimya; Bi. Zuhura anawaamsha wanakijiji; wanazuia malori ya mbao; msitu unalindwa."

### kiswahili8.kubuni.mbinu.choose

Sample draw: Ni sentensi ipi inamgusa msomaji zaidi? Options: Machozi yalinitiririka nilipoona kibanda chetu kikisombwa na maji. / Nilihuzunika. / Nilihisi vibaya sana siku hiyo, vibaya mno kabisa, kwa kweli.. Key: Machozi yalinitiririka nilipoona kibanda chetu kikisombwa na maji..

- **Fix:** "Machozi yalinitiririka nilipoona kibanda chetu kikisombwa na maji" (our hut swept away) is a poverty and loss image, against the Whitestar audience rule.
- **Corrected text:** "Machozi yalinitiririka nilipoona bustani ya maua ya mama ikisombwa na maji."

### kiswahili8.kubuni.mbinu.spot

Sample draw: Baraka alijibu maswali matatu kuhusu insha "Siku Mto Ulipofurika". Jibu moja si sahihi. Ni hatua ipi yenye kosa? Key: Hatua 2.

- **Fix:** Same "kibanda chetu kikisombwa" sentence can appear in the working.
- **Corrected text:** "Machozi yalinitiririka nilipoona bustani ya maua ya mama ikisombwa na maji."

## Keep as written

`kiswahili8.vn.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili8.vu.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili8.vm.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili8.mt.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili8.tw.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili8.vv.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili8.vk.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili8.mm.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili8.hr.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili8.gu.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili8.bh.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili8.ba.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili8.vt.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili8.kt.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili8.sc.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili8.ut.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili8.ud.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili8.ut2.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili8.bp.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili8.uf.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili8.read.habari.a`, `kiswahili8.read.habari.b`, `kiswahili8.read.matukio.a`, `kiswahili8.read.matukio.b`, `kiswahili8.read.utabiri.a`, `kiswahili8.read.utabiri.b`, `kiswahili8.read.msamiati.a`, `kiswahili8.read.msamiati.b`, `kiswahili8.read.ufahamu5.a`, `kiswahili8.read.ufahamu5.b`, `kiswahili8.read.ushawishi.b`, `kiswahili8.read.mjadala.a`, `kiswahili8.read.ujumbe.a`, `kiswahili8.read.ujumbe.b`, `kiswahili8.read.ufupisho.a`, `kiswahili8.read.ufupisho.b`, `kiswahili8.read.sikiujumbe.a`, `kiswahili8.read.sikihabari.a`, `kiswahili8.read.maagizo.a`, `kiswahili8.mahojiano.kujibu.choose`, `kiswahili8.mahojiano.kujibu.spot`, `kiswahili8.hadithi.mighani.choose` (fixed by builder-fixes: a library line quoting a word from another item ("Paukwa!", "Fumo Liyongo", "rasilimali", "dhuluma") is cut by feedback_fit.js when it does not fit.), `kiswahili8.hadithi.mighani.spot`, `kiswahili8.hadithi.hurafa.choose` (fixed by builder-fixes: a library line quoting a word from another item ("Paukwa!", "Fumo Liyongo", "rasilimali", "dhuluma") is cut by feedback_fit.js when it does not fit.), `kiswahili8.hadithi.hurafa.spot`, `kiswahili8.hadithi.visasili.choose` (fixed by builder-fixes: a library line quoting a word from another item ("Paukwa!", "Fumo Liyongo", "rasilimali", "dhuluma") is cut by feedback_fit.js when it does not fit.), `kiswahili8.hadithi.visasili.spot`, `kiswahili8.hadithi.wahusika.choose` (The Mzee Busara fable has animals "wenye njaa"; it is about generosity among animals, not a hungry child, so kept; teacher to confirm against the audience rule.), `kiswahili8.hadithi.wahusika.spot`, `kiswahili8.hadithi.lugha.choose`, `kiswahili8.hadithi.lugha.spot`, `kiswahili8.husishi.upweke.choose`, `kiswahili8.husishi.upweke.spot`, `kiswahili8.husishi.familia.choose` (Row 1 (a friend says his parents quarrel at home) is sensitive; fine for usikilizaji husishi, but a teacher should confirm.), `kiswahili8.husishi.familia.spot`, `kiswahili8.papo.kwahapo.choose`, `kiswahili8.papo.kwahapo.spot`, `kiswahili8.vidokezo.hoja.choose` ("karo isiwe kizuizi" and "bila kujali hali ya wazazi wake" lean towards fees as a barrier; acceptable as a rights topic, teacher to confirm for Whitestar.), `kiswahili8.vidokezo.hoja.spot`, `kiswahili8.sauti.mitaro.choose` (fixed by builder-fixes: a library line quoting a word from another item ("Paukwa!", "Fumo Liyongo", "rasilimali", "dhuluma") is cut by feedback_fit.js when it does not fit.), `kiswahili8.sauti.mitaro.spot`, `kiswahili8.sauti.lishe.choose` (fixed by builder-fixes: a library line quoting a word from another item ("Paukwa!", "Fumo Liyongo", "rasilimali", "dhuluma") is cut by feedback_fit.js when it does not fit.), `kiswahili8.sauti.lishe.spot`, `kiswahili8.matini.haki.choose` (fixed by builder-fixes: a library line quoting a word from another item ("Paukwa!", "Fumo Liyongo", "rasilimali", "dhuluma") is cut by feedback_fit.js when it does not fit.), `kiswahili8.matini.haki.spot`, `kiswahili8.ufupisho.kifungu.choose`, `kiswahili8.ufupisho.kifungu.spot`, `kiswahili8.tamthilia.utanzu.choose`, `kiswahili8.tamthilia.utanzu.spot`, `kiswahili8.tamthilia.wahusika.choose`, `kiswahili8.tamthilia.wahusika.spot`, `kiswahili8.tamthilia.mbinu.choose`, `kiswahili8.tamthilia.mbinu.spot`, `kiswahili8.barua.shukrani.choose`, `kiswahili8.barua.shukrani.spot`, `kiswahili8.barua.msaada.choose` (refLong says "shule yetu haina vitabu vya kutosha"; standard KCSE letter topic, kept.), `kiswahili8.barua.msaada.spot`, `kiswahili8.kubuni.wazokuu.choose`, `kiswahili8.kubuni.wazokuu.spot`, `kiswahili8.kubuni.aya.choose`, `kiswahili8.kubuni.aya.spot`, `kiswahili8.mdokezo.insha.choose`, `kiswahili8.mdokezo.insha.spot`, `kiswahili8.maelezo.tamathali.choose`, `kiswahili8.maelezo.tamathali.spot`, `kiswahili8.maelezo.vipengele.choose`, `kiswahili8.maelezo.vipengele.spot`, `kiswahili8.maelezo.mahali.choose`, `kiswahili8.maelezo.mahali.spot`, `kiswahili8.maelekezo.kupika.choose`, `kiswahili8.maelekezo.kupika.spot`, `kiswahili8.maelekezo.simu.choose`, `kiswahili8.maelekezo.simu.spot`, `kiswahili8.hotuba.maji.choose`, `kiswahili8.hotuba.maji.spot`, `kiswahili8.baruapepe.ofisi.choose`, `kiswahili8.baruapepe.ofisi.spot`

## Across the families

- Wrong keys: the I-ZI ngeli families treat "ndege" (bird) as I-ZI ("Ndege zinaruka"), but by agreement a bird is A-WA ("ndege wanaruka"); the direct, story and spot families each carry it, so one wrong option is right and one false step is true.
- Not fixed by builder-fixes, one change: S() in kiswahili_g8_lib.js codes every direct and story wrong answer by its column and shows that code's library line, which is one row's worked example. So in 42 families a child who picks the wrong answer reads a sentence about another word, and the misconception evidence is filed under the wrong code. Each of those families is marked fix for this alone unless it has an item finding too.
- Fixed by builder-fixes: the 21 S() find-the-mistake families put the false step last every time and repeat step 1 before the question; the matamshi and hadithi library lines carry English glosses and words from other items. These are marked "fixed by builder-fixes" and kept.
- Reading: R() in kiswahili_g8_reading.js splits texts by position, not kind, so the persuasion, debate and instructions skills each get one family that never sees a text of that kind.
- Whitestar audience: three items lean on hunger or loss (food aid for a village, "Sikula chochote tangu asubuhi", a hut swept away); rewritten. Kept with a teacher note: the generous tortoise who feeds hungry animals, parents quarrelling, fees as a barrier.
- Sanifu: "gari la ghali" in a tongue twister; the hali/wakati label in mt.direct; viwakilishi vs vivumishi vimilikishi contradict between vm and vk.

## How to sign off

The sheet `docs/qa/blind-review/kiswahili-g8-sign-off.xlsx` has one row per family with the blind verdict, the reason and the corrected text. Fill **Decision** (OK, Change or Drop) and **Comment** yourself. The Decision column is the same one apply-question-review.mjs reads; for this subject the OK ids go into its signed list. The blind verdict column is never read by any script.
