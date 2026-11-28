# Blind review, Kiswahili Grade 9 (2026-11-28)

Reviewer: Claude (blind pass: every row of kiswahili_g9_a.js and _b.js, the four prose passages, two poems and three listening scripts of kiswahili_g9_passages.js read and answered before the key; every family drawn 60 times on main with the feedback a child reads; Kiswahili sanifu and ngeli agreement checked; no paid calls). A native Kiswahili teacher must still confirm. All 92 Grade 9 Kiswahili families (none had a blind review), as they are on main. The 40 skills in kiswahili_g9_awaiting.js have no family yet and are not reviewed.

Nothing here is signed off. Every family stays a draft, off for children, until a teacher marks it OK. A blind verdict only says where to look first.

## Counts

| Verdict | Families |
|---|---|
| Keep as written | 39 |
| Fix (corrected text below) | 53 |
| Drop | 0 |
| **Reviewed** | **92** |

Fixed by the qa/builder-fixes branch once it is merged (no change to the family itself): **21** of the families above, marked "fixed by builder-fixes" below.

Wrong or non-unique keys found: **6**.

## Wrong or non-unique keys (read these first)

The key a child would be marked against is wrong, or a second option is also right.

### kiswahili9.vl.direct

Sample draw: Ni kihusishi kipi kinalinganisha vitu viwili? Options: juu ya / kwa ajili ya / baada ya / kama. Key: kama.

- **Fix:** "Kamilisha: Alikwenda sokoni ___ mama yake." keyed "pamoja na" has no cue, and "kama mama yake" (as his mother does) is good Kiswahili too. Also: Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** "Kamilisha kwa kihusishi cha kuonyesha kuwa pamoja: Alikwenda sokoni ___ mama yake." (pamoja na) Also: In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.gk.story

Sample draw: Kule ___ zuri. Chagua kiambishi sahihi. Options: ku / pa / ya / ki. Key: ku.

- **Fix:** "Nyumbani ___ napendeza." is keyed "ku", but "Nyumbani panapendeza" (a definite place, pa-) is also standard, and "pa" is an option. "Kulima ___ napunguza njaa" brings hunger in, against the Whitestar audience rule. Also: Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** "Kucheza ___ nafurahisha watoto. Chagua kiambishi sahihi." (ku; wrong pa, ki, zi) and "Kulima ___ naleta mavuno mengi. Chagua kiambishi sahihi." (ku). Also: In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.um.direct

Sample draw: Kanusha: Wakija. Options: Hawatakuja / Hawakija / Wasipokuja / Hawakuja. Key: Wasipokuja.

- **Fix:** "Hangekuja", "Hangalisoma" and "Singejua" are wrong options, but many Kiswahili grammars accept them beside "asingekuja", "asingalisoma", "nisingejua" as the negative of -nge-/-ngali-. A child who knows that form is marked wrong. Teacher to confirm which form the school teaches. Also: Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** Replace those distractors with forms that are wrong in every grammar: "Angekuja" -> wrong "Asikuja", "Hakuja", "Hatakuja"; "Angalisoma" -> "Asisome", "Hakusoma", "Hatasoma"; "Ningejua" -> "Nisijue", "Sijui", "Sitajua". Also: In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.um.story

Sample draw: Wakisafiri mapema watafika. Kanusha "wakisafiri". Options: wasiposafiri / hawatasafiri / hawakisafiri / hawakusafiri. Key: wasiposafiri.

- **Fix:** "Hangekuja", "Hangalisoma" and "Singejua" are wrong options, but many Kiswahili grammars accept them beside "asingekuja", "asingalisoma", "nisingejua" as the negative of -nge-/-ngali-. A child who knows that form is marked wrong. Teacher to confirm which form the school teaches. Also: Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** Replace those distractors with forms that are wrong in every grammar: "Angekuja" -> wrong "Asikuja", "Hakuja", "Hatakuja"; "Angalisoma" -> "Asisome", "Hakusoma", "Hatasoma"; "Ningejua" -> "Nisijue", "Sijui", "Sitajua". (the same in the story rows, lower case). Also: In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.um.spot

Sample draw: Hatua 1: Masharti hukanushwa tofauti na wakati wa kawaida. Ni hatua ipi ina kosa? Key: Hatua 3.

- **Fix:** Row 1 marks "Kwa hiyo \"angekuja\" hukanushwa \"hangekuja\"" as the false step, but "hangekuja" is accepted in many grammars, so the step marked false may be true. (Step position and stem prefix are fixed by builder-fixes.)
- **Corrected text:** Row 1, Hatua 3: "Kwa hiyo \"angekuja\" hukanushwa \"hakuja\"." fix "Hukanushwa \"asingekuja\"."

### kiswahili9.im.story

Sample draw: Methali "Umoja ni nguvu" inafundisha nini? Options: Nguvu ni ya mmoja / Kila mtu afanye peke yake / Kushirikiana huleta nguvu / Umoja haufai. Key: Kushirikiana huleta nguvu.

- **Fix:** "Mkulima aliharakisha kupanda mbegu na zote zikaharibika. Methali ipi inamfaa?" keyed "Haraka haraka haina baraka", but "Subira huvuta heri" fits the lesson too; two options are cut short ("Mgeni njoo", "Heri kujikwaa"). Also: Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** Wrong options "Mgeni njoo, mwenyeji apone", "Heri kujikwaa kidole kuliko kujikwaa ulimi", "Akiba haiozi". Also: In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

## Fix

### kiswahili9.vm.direct

Sample draw: Chagua sentensi sahihi kuhusu kitabu. Options: Kitabu kiko juu ya meza. / Kitabu kiko juu wa meza. / Kitabu kiko juu meza. / Kitabu kiko juu na meza.. Key: Kitabu kiko juu ya meza..

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.vm.story

Sample draw: Mtoto alisimama ___ nyumba. Chagua kihusishi cha mahali. Options: kabla ya / wakati wa / baada ya / mbele ya. Key: mbele ya.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.vs.direct

Sample draw: Ni kihusishi kipi cha sababu? Options: ya / cha / kwa sababu ya / wa. Key: kwa sababu ya.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.vs.story

Sample draw: Alifaulu ___ bidii yake. Chagua kihusishi cha sababu. Options: cha / vya / kutokana na / wa. Key: kutokana na.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.vl.story

Sample draw: Alikimbia ___ upepo. Chagua kihusishi cha kulinganisha. Options: baada ya / kwa ajili ya / kama / juu ya. Key: kama.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.kk.direct

Sample draw: Kamilisha: Ukifika mapema ___pata kiti. Options: ukapata / unapata / utapata / ulipata. Key: utapata.

- **Fix:** The gaps keep the verb stem but the options are whole words: "Aliamka ___oga." with "akaoga" reads "akaogaoga", "Ukifika mapema ___pata kiti." with "utapata" reads "utapatapata" (also "Alifika nyumbani ___pumzika", "Mvua ___nyesha"). Also: Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** Write the gap as the whole word: "Kamilisha: Aliamka ___." (akaoga) and "Kamilisha: Ukifika mapema ___ kiti." (utapata). Also: In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.kk.story

Sample draw: Alifika nyumbani ___pumzika. Chagua kiambishi cha kufuatana. Options: akipumziki / akipumzika / akapumzika / akapumziki. Key: akapumzika.

- **Fix:** The gaps keep the verb stem but the options are whole words: "Aliamka ___oga." with "akaoga" reads "akaogaoga", "Ukifika mapema ___pata kiti." with "utapata" reads "utapatapata" (also "Alifika nyumbani ___pumzika", "Mvua ___nyesha"). Also: Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** "Alifika nyumbani ___. Chagua kitenzi cha kufuatana." (akapumzika) and "Mvua ___, tutakaa ndani. Chagua kitenzi cha sharti." (ikinyesha). Also: In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.nn.direct

Sample draw: Ni sentensi ipi ina -ngali-? Options: Angejua angekuja. / Angalijua angalikuja. / Atajua atakuja. / Alijua alikuja.. Key: Angalijua angalikuja..

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.nn.story

Sample draw: Baba alisema, "Ungesoma ungefaulu." Je, mwanafunzi alisoma? Options: Ndiyo, alifaulu / Hajulikani kamwe / Hapana, sharti halikutimia / Ndiyo, alisoma. Key: Hapana, sharti halikutimia.

- **Fix:** Wrong option "Hajulikani kamwe" is not standard for "it is not known" (Haijulikani); "Ungesoma ungefaulu" can be advice about the future, so "Je, mwanafunzi alisoma?" is not settled by -nge- alone. Also: Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** "Baba alisema, \"Ungalisoma ungalifaulu.\" Je, mwanafunzi alisoma?" (Hapana, sharti halikutimia), wrong "Haijulikani kamwe". Also: In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.vn.direct

Sample draw: Kielezi cha wakati hujibu swali gani? Options: Ngapi? / Lini? / Wapi? / Vipi?. Key: Lini?.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.vn.story

Sample draw: Mtoto alijibu kwa upole. Kwa upole ni kielezi cha nini? Options: mahali / wakati / idadi / namna. Key: namna.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.ve.direct

Sample draw: Ni kielezi gani cha idadi miongoni mwa hivi? Options: kule / mara nyingi / mjini / pale. Key: mara nyingi.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.ve.story

Sample draw: Alikaa pale kwa saa moja. Pale ni kielezi cha nini? Options: mahali / wakati / idadi / namna. Key: mahali.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.ko.direct

Sample draw: Alama ya semi koloni ni ipi? Options: : / ; / ? / !. Key: ;.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).
- Note: Sanifu names are "nukta pacha" (:) and "nukta mkato" (;); "koloni" and "semi koloni" are the skill's names. Teacher to say which the class uses.

### kiswahili9.ko.story

Sample draw: Ni sentensi ipi ina alama sahihi ya kuleta orodha? Options: Tunahitaji haya! unga, sukari na mafuta. / Tunahitaji haya; unga, sukari na mafuta. / Tunahitaji haya: unga, sukari na mafuta. / Tunahitaji haya? unga, sukari na mafuta.. Key: Tunahitaji haya: unga, sukari na mafuta..

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.mk.direct

Sample draw: Ni sentensi ipi imetumia mabano sawa? Options: Nairobi (mji mkuu) ni mkubwa. / Nairobi ((mji mkuu ni mkubwa. / Nairobi: mji mkuu) ni mkubwa. / Nairobi mji mkuu() ni mkubwa.. Key: Nairobi (mji mkuu) ni mkubwa..

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.mk.story

Sample draw: Soma kurasa 12-18. Alama ya kistari inaonyesha nini? Options: kuanzia hadi / swali / mshangao / orodha. Key: kuanzia hadi.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.gu.direct

Sample draw: Chagua sentensi sahihi ya wingi kuhusu kuta. Options: Kuta limeanguka. / Kuta kimeanguka. / Kuta umeanguka. / Kuta zimeanguka.. Key: Kuta zimeanguka..

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.gu.story

Sample draw: Nyimbo ___ mevutia. Chagua kiambishi sahihi kwa wingi. Options: zi / ki / ya / u. Key: zi.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.gk.direct

Sample draw: Chagua sentensi sahihi kuhusu kuimba. Options: Kuimba yanapendeza. / Kuimba kunapendeza. / Kuimba zinapendeza. / Kuimba kinapendeza.. Key: Kuimba kunapendeza..

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.vh.direct

Sample draw: Kinyume cha kabla ya ni kipi? Options: karibu na / wakati wa / juu ya / baada ya. Key: baada ya.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.vh.story

Sample draw: Gari liko mbele ya nyumba. Kinyume cha "mbele ya" ni kipi? Options: chini ya / kando ya / juu ya / nyuma ya. Key: nyuma ya.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.kn.direct

Sample draw: Kusomesha humaanisha nini? Options: kusoma peke yako / kutosoma / kusoma pamoja / kumfanya mtu asome. Key: kumfanya mtu asome.

- **Fix:** "Kupigana humaanisha nini?" is keyed "kupigana wawili wawili": the key repeats the word it defines. Also: Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** Key "watu wawili kupiga kila mmoja mwenzake". Also: In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.kn.story

Sample draw: Majirani wanasaidiana kwa kila jambo. Ni kauli gani? Options: kutendwa / kutendana / kutenda / kutendesha. Key: kutendana.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.sz.direct

Sample draw: Sentensi tata ina nini? Options: maana zaidi ya moja / maswali mawili ndani yake / maana moja tu kila mara / maneno matatu tu ndani yake. Key: maana zaidi ya moja.

- **Fix:** "Mama alimpiga mtoto na fimbo" is the only ambiguous example for most draws, is weak as sentensi tata (the natural instrument is "kwa fimbo"), and puts a parent beating a child in front of the learner (corporal punishment). Also: Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** Row 2: "Ni sentensi ipi ni tata?" key "Mtoto wa mwalimu mrefu amefika." (who is tall?), wrong "Mama anapika chakula kitamu.", "Baba analima shamba kubwa.", "Mtoto analia kwa sauti." Also: In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.sz.story

Sample draw: Mwalimu anaandika sentensi upya ili isiwe tata. Anafanya nini? Options: Anaongeza utata / Anaiacha vilevile / Anaifuta / Anaondoa utata. Key: Anaondoa utata.

- **Fix:** "Mama alimpiga mtoto na fimbo" is the only ambiguous example for most draws, is weak as sentensi tata (the natural instrument is "kwa fimbo"), and puts a parent beating a child in front of the learner (corporal punishment). Also: Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** Row 1: "\"Mtoto wa mwalimu mrefu amefika\" inaweza kumaanisha mambo mangapi?" (zaidi ya moja); row 5 key "Mtoto mrefu wa mwalimu amefika.", wrong "Mtoto wa mwalimu mrefu amefika.", "Alimwona mwanafunzi mwenye darubini.", "Alimsalimu mama yake rafiki." Also: In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.uu.direct

Sample draw: Kijiti ni nini? Options: mti mdogo / mti mpya / mti mrefu / mti mkubwa. Key: mti mdogo.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.uu.story

Sample draw: Alimwona jitu likitembea barabarani. Jitu ni nini? Options: mtu mdogo / mtu mkubwa / mzee / mtoto. Key: mtu mkubwa.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.jb.direct

Sample draw: Lugha ya kujibu barua ya kirafiki ni ipi? Options: ya kiofisi kali / ya vitisho / ya kirafiki na heshima / ya matusi. Key: ya kirafiki na heshima.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.jb.story

Sample draw: Wekesa anaanza jibu lake. Salamu ipi inafaa? Options: Mkuu wa Shule, / Bwana Mkubwa, / Kwa Mkurugenzi, / Mpendwa rafiki yangu Juma,. Key: Mpendwa rafiki yangu Juma,.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.sj.direct

Sample draw: Shajara huandikwa kwa nafsi ipi? Options: ya pili / ya tatu / ya kwanza / ya nne. Key: ya kwanza.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.sj.story

Sample draw: Wanjiru anaanza ingizo kwa "Jumatatu, 5 Mei". Ameandika nini? Options: jina la rafiki / anwani / tarehe / salamu. Key: tarehe.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.im.direct

Sample draw: Methali "Mgeni njoo, mwenyeji apone" inafundisha nini? Options: Wageni ni mzigo / Nyumba haina wageni / Wageni huleta faida kwa wenyeji / Wageni hawakaribishwi. Key: Wageni huleta faida kwa wenyeji.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.bk.direct

Sample draw: Barua ya kuomba kazi hutaja nini kuhusu mwombaji? Options: rangi anayopenda / chakula chake / sifa zake / jina la mbwa wake. Key: sifa zake.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).
- Note: "Mkurugenzi Mtendaji" is the addressee line, not a salamu; teacher to confirm the school's letter format (also kiswahili9.bk.story).

### kiswahili9.bk.story

Sample draw: Njeri anaanza barua ya kuomba kazi. Salamu ipi inafaa? Options: Mambo vipi, / Habari rafiki, / Mkurugenzi Mtendaji, / Mpendwa rafiki,. Key: Mkurugenzi Mtendaji,.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.hk.direct

Sample draw: Hotuba ya kushawishi hutumia nini kuunga wazo? Options: hoja na mifano / vitisho / matusi / kelele tu. Key: hoja na mifano.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.hk.story

Sample draw: Mhutubu anamaliza kwa "Nawashukuru kwa kunisikiliza." Hii ni nini? Options: wito / hoja / utangulizi / shukrani. Key: shukrani.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.uf.direct

Sample draw: Ufupisho ni nini? Options: kubadilisha maana / kutoa habari kuu kwa ufupi / kuongeza habari mpya / kunakili kifungu chote. Key: kutoa habari kuu kwa ufupi.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.uf.story

Sample draw: Kabla ya kuandika ufupisho mwanafunzi anafanya nini? Options: ananakili / anaandika bila kusoma / anasoma kifungu kwa makini / anabadilisha maana. Key: anasoma kifungu kwa makini.

- **Fix:** Wrong-answer feedback names another item: S() in kiswahili_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "nyuma ya" as a kihusishi cha wakati reads "Mbele ya ni kihusishi cha mahali."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (kiswahili_g9_lib.js) stop adding the M_KS9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("Jibu ni \"<right>\", si \"<wrong>\"."), or let each row name the code of each wrong answer ([wrong, code]) so the line and the evidence fit. One change fixes every S() direct and story family (same as Grade 8).

### kiswahili9.read.ushawishi.b

Sample draw: Baba ataendelea kumchukuliaje Neema? Options: Atamhamishia shule ya wavulana tu. / Atamlazimisha kuacha shule mara moja. / Atamkataza kusoma hesabu tena. / Atamuunga mkono katika masomo yake.. Key: Atamuunga mkono katika masomo yake..

- **Fix:** RS_USHAWISHI half b draws only "Neema Anataka Kuwa Rubani" (a story) and "Kodi: Mzigo au Mchango?" (a debate); the persuasive text "Tumia Simu kwa Busara" goes only to half a. R() splits texts by position, not kind.
- **Corrected text:** In R() (kiswahili_g9_reading.js) pick texts by kind for this skill (kind "ushawishi"), or write a second persuasive text for half b.

### kiswahili9.read.mjadala.a

Sample draw: Neno "aliwakusanya" katika kifungu lina maana gani? Options: aliwaita na kuwaleta pamoja / aliwafukuza na kuwatawanya / aliwaficha mahali pa mbali / aliwapiga na kuwaadhibu. Key: aliwaita na kuwaleta pamoja.

- **Fix:** RS_MJADALA half a draws only "Mto Nyando Unarudi" and "Tumia Simu kwa Busara"; the debate text "Kodi: Mzigo au Mchango?" goes only to half b.
- **Corrected text:** In R() pick texts by kind for this skill (kind "mjadala"), or write a second debate text for half a.

### kiswahili9.read.shairi.a

Sample draw: Maudhui makuu ya shairi ni yapi katika "Maji ya Kijiji"? Options: kazi za wanawake kijijini / ubora wa mazao ya shambani / ujenzi wa visima vipya vya mjini / umuhimu wa kutunza maji ya kijiji. Key: umuhimu wa kutunza maji ya kijiji.

- **Fix:** "Maji ya Kijiji": the key for "Neno \"yanatiririka\" lina maana gani?" repeats the word ("yanatiririka kwa mfululizo kama mto"), and the line "Baba huyatumia shambani, mazao yawe kivulini" (crops in the shade) does not say what the key "kunyunyizia mazao shambani" says.
- **Corrected text:** Key "yanakwenda kwa mfululizo kama mto"; poem line 6 "Baba huyanyunyizia shambani, mazao yastawi vizuri,".

### kiswahili9.read.sikiufahamu.a

Sample draw: Bw Odhiambo anawashauri wakazi kufanya nini? Options: kunywa maji ya ziwa moja kwa moja / kuhamia vijiji vya mjini / kuchemsha maji na kuosha mikono / kuacha kutumia vyoo. Key: kuchemsha maji na kuosha mikono.

- **Fix:** Listening text "Magonjwa ya Maji Machafu": two wrongs for the main idea are almost the same ("ujenzi wa hospitali mpya ya Homa Bay" and "... ya kisasa Homa Bay mjini"), so the row has two real distractors.
- **Corrected text:** kiswahili_g9_passages.js, maji-machafu: main row 1 wrong 4 "safari ya wavuvi kwenda ziwani".

### kiswahili9.read.sikimsimamo.a

Sample draw: Bw Odhiambo anawashauri wakazi kufanya nini? Options: kuhamia vijiji vya mjini / kunywa maji ya ziwa moja kwa moja / kuchemsha maji na kuosha mikono / kuacha kutumia vyoo. Key: kuchemsha maji na kuosha mikono.

- **Fix:** Listening text "Magonjwa ya Maji Machafu": the key "Haikubaliani nayo kwa sababu vijidudu havionekani." has the wrong subject prefix for Bw Odhiambo (a person: "Hakubaliani"); two wrongs for the main idea are almost the same ("ujenzi wa hospitali mpya ya Homa Bay" and "... ya kisasa Homa Bay mjini").
- **Corrected text:** kiswahili_g9_passages.js, maji-machafu: infer key "Hakubaliani nayo kwa sababu vijidudu havionekani."; main row 1 wrong 4 "safari ya wavuvi kwenda ziwani".

### kiswahili9.read.sikimsimamo.b

Sample draw: Ujumbe mkuu wa Bi Wanjiku ni upi? Options: bodaboda zote zipigwe marufuku / safari fupi hazihitaji tahadhari / abiria wasilipe nauli kamili / kofia ya usalama ivaliwe kila safari. Key: kofia ya usalama ivaliwe kila safari.

- **Fix:** Listening text "Kofia ya Usalama": the wrong option "Haijali kama inavaliwa au la." has the wrong subject prefix for Bi Wanjiku ("Hajali").
- **Corrected text:** "Hajali kama inavaliwa au la."

### kiswahili9.read.sikitathmini.a

Sample draw: Kwa nini baadhi ya wakazi wanaamini maji ya ziwa ni salama? Options: Yamechemshwa na afisa wa afya. / Yana ladha tamu ya sukari. / Yanatoka kwenye kisima kirefu. / Yanaonekana safi kwa macho.. Key: Yanaonekana safi kwa macho..

- **Fix:** Listening text "Magonjwa ya Maji Machafu": the key "Haikubaliani nayo kwa sababu vijidudu havionekani." has the wrong subject prefix for Bw Odhiambo (a person: "Hakubaliani"); two wrongs for the main idea are almost the same ("ujenzi wa hospitali mpya ya Homa Bay" and "... ya kisasa Homa Bay mjini").
- **Corrected text:** kiswahili_g9_passages.js, maji-machafu: infer key "Hakubaliani nayo kwa sababu vijidudu havionekani."; main row 1 wrong 4 "safari ya wavuvi kwenda ziwani".

### kiswahili9.read.sikitathmini.b

Sample draw: Bi Wanjiku anatoka mji gani? Options: Meru / Nairobi / Eldoret / Nakuru. Key: Nakuru.

- **Fix:** Listening text "Kofia ya Usalama": the wrong option "Haijali kama inavaliwa au la." has the wrong subject prefix for Bi Wanjiku ("Hajali").
- **Corrected text:** "Hajali kama inavaliwa au la."

## Keep as written

`kiswahili9.vm.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili9.vs.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili9.vl.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili9.kk.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili9.nn.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili9.vn.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili9.ve.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili9.ko.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili9.mk.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili9.gu.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili9.gk.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili9.vh.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili9.kn.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili9.sz.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili9.uu.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili9.jb.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili9.sj.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili9.im.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili9.bk.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili9.hk.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili9.uf.spot` (fixed by builder-fixes: S() put the false step last (Hatua 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `kiswahili9.read.habari.a`, `kiswahili9.read.habari.b`, `kiswahili9.read.matukio.a`, `kiswahili9.read.matukio.b`, `kiswahili9.read.utabiri.a`, `kiswahili9.read.utabiri.b`, `kiswahili9.read.msamiati.a`, `kiswahili9.read.msamiati.b`, `kiswahili9.read.ufahamu5.a`, `kiswahili9.read.ufahamu5.b`, `kiswahili9.read.ushawishi.a`, `kiswahili9.read.mjadala.b`, `kiswahili9.read.ujumbe.a`, `kiswahili9.read.ujumbe.b`, `kiswahili9.read.ufupisho.a`, `kiswahili9.read.ufupisho.b`, `kiswahili9.read.shairi.b` ("Kabla ya kuvuka pita, tazama kushoto na kulia" reads oddly ("pita"); no question depends on it. Both poems are free verse without vina or mizani; fine for content questions, teacher to confirm for RP_SHAIRI.), `kiswahili9.read.sikiufahamu.b`

## Across the families

- Wrong or non-unique keys: the negative of -nge-/-ngali- ("hangekuja", "singejua" are accepted in many grammars but are wrong options and one false step); "Nyumbani ___ napendeza" takes pa- as well as ku-; "kama" fits an uncued "pamoja na" gap; "Subira huvuta heri" fits the rushed farmer as well as the key.
- Same builder flaw as Grade 8, not fixed by builder-fixes: S() shows each direct and story wrong answer the library line of another row (44 families). Each is marked fix for this alone unless it has an item finding too.
- Fixed by builder-fixes: the 22 S() find-the-mistake families put the false step last every time; marked "fixed by builder-fixes" and kept (except um.spot, whose marked-false step may be true).
- -ki-/-ka- gaps keep the verb stem but offer whole words ("___oga" with "akaoga").
- Reading: R() splits texts by position, so ushawishi.b and mjadala.a never get a text of their own kind (as in Grade 8). Two listening rows put the wrong subject prefix on a person ("Haikubaliani", "Haijali").
- Audience: "Mama alimpiga mtoto na fimbo" (corporal punishment) as the sentensi tata example and "Kulima kunapunguza njaa" are rewritten.

## How to sign off

The sheet `docs/qa/blind-review/kiswahili-g9-sign-off.xlsx` has one row per family with the blind verdict, the reason and the corrected text. Fill **Decision** (OK, Change or Drop) and **Comment** yourself. The Decision column is the same one apply-question-review.mjs reads; for this subject the OK ids go into its signed list. The blind verdict column is never read by any script.
