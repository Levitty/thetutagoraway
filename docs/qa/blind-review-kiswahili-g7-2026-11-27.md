# Blind review, Kiswahili Grade 7 (2026-11-27)

Reviewer: Claude (blind pass: every direct and story row in kiswahili_g7_a.js to _c.js, every pool in kiswahili_g7_d.js and the first passages of kiswahili_g7_passages.js read and answered before the key; spot keys drawn and counted; no paid calls). A native Kiswahili teacher must still confirm.. All 151 Grade 7 Kiswahili families (none had a blind review). The reading families on kiswahili_g7_passages.js were checked on two of the eight passages only.

Nothing here is signed off. Every family stays a draft, off for children, until a teacher marks it OK. A blind verdict only says where to look first.

## Counts

| Verdict | Families |
|---|---|
| Keep as written | 123 |
| Fix (corrected text below) | 28 |
| Drop | 0 |
| **Reviewed** | **151** |

Wrong or non-unique keys found: **2**.

## Wrong or non-unique keys (read these first)

The key a child would be marked against is wrong, or a second option is also right.

### kiswahili7.vs.story

Sample draw: Kamilisha: Ndugu zangu ___ shuleni. Options: ni / yuko / si / wako. Key: wako.

- **Fix:** "Kamilisha: Juma ___ mwanafunzi mzuri." is keyed "ni", but "si" (Juma is not a good pupil) is also good Kiswahili.
- **Corrected text:** "Kamilisha: Juma ___ mwanafunzi mzuri; anafaulu na ana adabu." (key ni).

### kiswahili7.uf.story

Sample draw: Mwanafunzi anakunakili kifungu chote. Je, huo ni ufupisho? Options: Ndiyo, ni ufupisho mzuri / Hapana, ufupisho hutoa habari kuu tu / Ndiyo, kwa kuwa ni sahihi / Ndiyo, kwa kuwa ni mrefu. Key: Hapana, ufupisho hutoa habari kuu tu.

- **Fix:** "Ni sentensi ipi ni ufupisho wa aya kuhusu mvua?" gives no aya, so any of the four could summarise some paragraph about rain.
- **Corrected text:** Give the paragraph first ("Aya: Mvua ikinyesha kwa wakati, wakulima hupanda na kuvuna mazao mengi. ...") and then ask for its summary.

## Fix

### kiswahili7.np.spot

Sample draw: Hatua 1: Wanjiru ni jina la msichana. Ni hatua ipi ina kosa? Key: Hatua 3.

- **Fix:** Built by S() in kiswahili_g7_lib.js, so the false step is always Hatua 3 (a child can learn the position, not the grammar), and the stem repeats step 1 before the question ("Hatua 1: ... Ni hatua ipi ina kosa?").
- **Corrected text:** In S(), shuffle which of the three steps is false (write each row with the false step at a chosen place and keep the working in a sensible order), and drop the `${a} ` prefix from the question so it reads "Ni hatua ipi ina kosa ...?".

### kiswahili7.nm.spot

Sample draw: Hatua 1: Upendo ni hisia. Ni hatua ipi ina kosa? Key: Hatua 3.

- **Fix:** Built by S() in kiswahili_g7_lib.js, so the false step is always Hatua 3 (a child can learn the position, not the grammar), and the stem repeats step 1 before the question ("Hatua 1: ... Ni hatua ipi ina kosa?").
- **Corrected text:** In S(), shuffle which of the three steps is false (write each row with the false step at a chosen place and keep the working in a sensible order), and drop the `${a} ` prefix from the question so it reads "Ni hatua ipi ina kosa ...?".

### kiswahili7.nw.spot

Sample draw: Hatua 1: Mafuta ni nomino ya wingi. Ni hatua ipi ina kosa? Key: Hatua 3.

- **Fix:** Built by S() in kiswahili_g7_lib.js, so the false step is always Hatua 3 (a child can learn the position, not the grammar), and the stem repeats step 1 before the question ("Hatua 1: ... Ni hatua ipi ina kosa?").
- **Corrected text:** In S(), shuffle which of the three steps is false (write each row with the false step at a chosen place and keep the working in a sensible order), and drop the `${a} ` prefix from the question so it reads "Ni hatua ipi ina kosa ...?".

### kiswahili7.ny.spot

Sample draw: Hatua 1: Jana ni wakati uliopita. Ni hatua ipi ina kosa? Key: Hatua 3.

- **Fix:** Built by S() in kiswahili_g7_lib.js, so the false step is always Hatua 3 (a child can learn the position, not the grammar), and the stem repeats step 1 before the question ("Hatua 1: ... Ni hatua ipi ina kosa?").
- **Corrected text:** In S(), shuffle which of the three steps is false (write each row with the false step at a chosen place and keep the working in a sensible order), and drop the `${a} ` prefix from the question so it reads "Ni hatua ipi ina kosa ...?".

### kiswahili7.nk.spot

Sample draw: Hatua 1: "Atakuwa akisoma" ina -ta-. Ni hatua ipi ina kosa? Key: Hatua 3.

- **Fix:** Built by S() in kiswahili_g7_lib.js, so the false step is always Hatua 3 (a child can learn the position, not the grammar), and the stem repeats step 1 before the question ("Hatua 1: ... Ni hatua ipi ina kosa?").
- **Corrected text:** In S(), shuffle which of the three steps is false (write each row with the false step at a chosen place and keep the working in a sensible order), and drop the `${a} ` prefix from the question so it reads "Ni hatua ipi ina kosa ...?".

### kiswahili7.vv.story

Sample draw: Nilikuwa nikilima. Kitenzi kikuu ni kipi? Options: nilikuwa / nikilima / hakuna / Nilikuwa. Key: nikilima.

- **Fix:** "Nilikuwa nikilima. Kitenzi kikuu ni kipi?" offers both "nilikuwa" and "Nilikuwa" as options: the same word twice.
- **Corrected text:** Replace "Nilikuwa" with "hakuna".

### kiswahili7.vv.spot

Sample draw: Hatua 1: Kitenzi kikuu hubeba tendo. Ni hatua ipi ina kosa? Key: Hatua 3.

- **Fix:** Built by S() in kiswahili_g7_lib.js, so the false step is always Hatua 3 (a child can learn the position, not the grammar), and the stem repeats step 1 before the question ("Hatua 1: ... Ni hatua ipi ina kosa?").
- **Corrected text:** In S(), shuffle which of the three steps is false (write each row with the false step at a chosen place and keep the working in a sensible order), and drop the `${a} ` prefix from the question so it reads "Ni hatua ipi ina kosa ...?".

### kiswahili7.vs.spot

Sample draw: Hatua 1: Mwalimu ni mmoja. Ni hatua ipi ina kosa? Key: Hatua 3.

- **Fix:** Built by S() in kiswahili_g7_lib.js, so the false step is always Hatua 3 (a child can learn the position, not the grammar), and the stem repeats step 1 before the question ("Hatua 1: ... Ni hatua ipi ina kosa?").
- **Corrected text:** In S(), shuffle which of the three steps is false (write each row with the false step at a chosen place and keep the working in a sensible order), and drop the `${a} ` prefix from the question so it reads "Ni hatua ipi ina kosa ...?".

### kiswahili7.ga.story

Sample draw: Miti ___ imekatwa. Chagua kiambishi sahihi cha upatanisho. Options: wa / i / vi / ya. Key: i.

- **Fix:** Several frames already carry the full verb, so the keyed prefix makes no sentence: "Mwalimu ___ anafundisha" (a + anafundisha), "Miti ___ imekatwa", "Kikombe ___ kimevunjika", "Jino ___ linauma"; and "Mlima ___ mrefu" with "u" is not standard Kiswahili.
- **Corrected text:** Blank the prefix inside the verb, as Grade 6 does: "Mwalimu ___nafundisha" (a), "Miti ___mekatwa" (i), "Kikombe ___mevunjika" (ki), "Jino ___nauma" (li), "Mlima ___meporomoka" (u).

### kiswahili7.ga.spot

Sample draw: Hatua 1: Mti ni wa ngeli ya U-I. Ni hatua ipi ina kosa? Key: Hatua 3.

- **Fix:** Built by S() in kiswahili_g7_lib.js, so the false step is always Hatua 3 (a child can learn the position, not the grammar), and the stem repeats step 1 before the question ("Hatua 1: ... Ni hatua ipi ina kosa?").
- **Corrected text:** In S(), shuffle which of the three steps is false (write each row with the false step at a chosen place and keep the working in a sensible order), and drop the `${a} ` prefix from the question so it reads "Ni hatua ipi ina kosa ...?".

### kiswahili7.gk.story

Sample draw: Maembe ___ yameiva. Chagua kiambishi sahihi. Options: wa / ya / u / vi. Key: ya.

- **Fix:** Several frames already carry the full verb, so the keyed prefix makes no sentence: "Mwalimu ___ anafundisha" (a + anafundisha), "Miti ___ imekatwa", "Kikombe ___ kimevunjika", "Jino ___ linauma"; and "Mlima ___ mrefu" with "u" is not standard Kiswahili.
- **Corrected text:** Blank the prefix inside the verb, as Grade 6 does: "Mwalimu ___nafundisha" (a), "Miti ___mekatwa" (i), "Kikombe ___mevunjika" (ki), "Jino ___nauma" (li), "Mlima ___meporomoka" (u).

### kiswahili7.gk.spot

Sample draw: Hatua 1: Wingi wa jiwe ni mawe. Ni hatua ipi ina kosa? Key: Hatua 3.

- **Fix:** Built by S() in kiswahili_g7_lib.js, so the false step is always Hatua 3 (a child can learn the position, not the grammar), and the stem repeats step 1 before the question ("Hatua 1: ... Ni hatua ipi ina kosa?").
- **Corrected text:** In S(), shuffle which of the three steps is false (write each row with the false step at a chosen place and keep the working in a sensible order), and drop the `${a} ` prefix from the question so it reads "Ni hatua ipi ina kosa ...?".

### kiswahili7.vn.spot

Sample draw: Hatua 1: Kinyume cha mrefu ni neno la maana kinyume. Ni hatua ipi ina kosa? Key: Hatua 3.

- **Fix:** Built by S() in kiswahili_g7_lib.js, so the false step is always Hatua 3 (a child can learn the position, not the grammar), and the stem repeats step 1 before the question ("Hatua 1: ... Ni hatua ipi ina kosa?").
- **Corrected text:** In S(), shuffle which of the three steps is false (write each row with the false step at a chosen place and keep the working in a sensible order), and drop the `${a} ` prefix from the question so it reads "Ni hatua ipi ina kosa ...?".

### kiswahili7.ka.spot

Sample draw: Hatua 1: Chakula kimepikwa kinapokea tendo. Ni hatua ipi ina kosa? Key: Hatua 3.

- **Fix:** Built by S() in kiswahili_g7_lib.js, so the false step is always Hatua 3 (a child can learn the position, not the grammar), and the stem repeats step 1 before the question ("Hatua 1: ... Ni hatua ipi ina kosa?").
- **Corrected text:** In S(), shuffle which of the three steps is false (write each row with the false step at a chosen place and keep the working in a sensible order), and drop the `${a} ` prefix from the question so it reads "Ni hatua ipi ina kosa ...?".

### kiswahili7.st.spot

Sample draw: Hatua 1: "Mtoto mwerevu anasoma kitabu kikubwa" ina wazo moja. Ni hatua ipi ina kosa? Key: Hatua 3.

- **Fix:** Built by S() in kiswahili_g7_lib.js, so the false step is always Hatua 3 (a child can learn the position, not the grammar), and the stem repeats step 1 before the question ("Hatua 1: ... Ni hatua ipi ina kosa?").
- **Corrected text:** In S(), shuffle which of the three steps is false (write each row with the false step at a chosen place and keep the working in a sensible order), and drop the `${a} ` prefix from the question so it reads "Ni hatua ipi ina kosa ...?".

### kiswahili7.uk.spot

Sample draw: Hatua 1: "Atasoma" ni wakati ujao. Ni hatua ipi ina kosa? Key: Hatua 3.

- **Fix:** Built by S() in kiswahili_g7_lib.js, so the false step is always Hatua 3 (a child can learn the position, not the grammar), and the stem repeats step 1 before the question ("Hatua 1: ... Ni hatua ipi ina kosa?").
- **Corrected text:** In S(), shuffle which of the three steps is false (write each row with the false step at a chosen place and keep the working in a sensible order), and drop the `${a} ` prefix from the question so it reads "Ni hatua ipi ina kosa ...?".

### kiswahili7.ub.spot

Sample draw: Hatua 1: Jibwa hutumia ji-. Ni hatua ipi ina kosa? Key: Hatua 3.

- **Fix:** Built by S() in kiswahili_g7_lib.js, so the false step is always Hatua 3 (a child can learn the position, not the grammar), and the stem repeats step 1 before the question ("Hatua 1: ... Ni hatua ipi ina kosa?").
- **Corrected text:** In S(), shuffle which of the three steps is false (write each row with the false step at a chosen place and keep the working in a sensible order), and drop the `${a} ` prefix from the question so it reads "Ni hatua ipi ina kosa ...?".

### kiswahili7.us.spot

Sample draw: Hatua 1: "Mimi" ni mtu wa kwanza. Ni hatua ipi ina kosa? Key: Hatua 3.

- **Fix:** Built by S() in kiswahili_g7_lib.js, so the false step is always Hatua 3 (a child can learn the position, not the grammar), and the stem repeats step 1 before the question ("Hatua 1: ... Ni hatua ipi ina kosa?").
- **Corrected text:** In S(), shuffle which of the three steps is false (write each row with the false step at a chosen place and keep the working in a sensible order), and drop the `${a} ` prefix from the question so it reads "Ni hatua ipi ina kosa ...?".

### kiswahili7.hk.spot

Sample draw: Hatua 1: Sentensi ya kawaida inaisha kwa kikomo. Ni hatua ipi ina kosa? Key: Hatua 3.

- **Fix:** Built by S() in kiswahili_g7_lib.js, so the false step is always Hatua 3 (a child can learn the position, not the grammar), and the stem repeats step 1 before the question ("Hatua 1: ... Ni hatua ipi ina kosa?").
- **Corrected text:** In S(), shuffle which of the three steps is false (write each row with the false step at a chosen place and keep the working in a sensible order), and drop the `${a} ` prefix from the question so it reads "Ni hatua ipi ina kosa ...?".

### kiswahili7.kk.spot

Sample draw: Hatua 1: Salamu ya barua huisha kwa koma. Ni hatua ipi ina kosa? Key: Hatua 3.

- **Fix:** Built by S() in kiswahili_g7_lib.js, so the false step is always Hatua 3 (a child can learn the position, not the grammar), and the stem repeats step 1 before the question ("Hatua 1: ... Ni hatua ipi ina kosa?").
- **Corrected text:** In S(), shuffle which of the three steps is false (write each row with the false step at a chosen place and keep the working in a sensible order), and drop the `${a} ` prefix from the question so it reads "Ni hatua ipi ina kosa ...?".

### kiswahili7.bm.spot

Sample draw: Hatua 1: Mwaliko hutaja tukio. Ni hatua ipi ina kosa? Key: Hatua 3.

- **Fix:** Built by S() in kiswahili_g7_lib.js, so the false step is always Hatua 3 (a child can learn the position, not the grammar), and the stem repeats step 1 before the question ("Hatua 1: ... Ni hatua ipi ina kosa?").
- **Corrected text:** In S(), shuffle which of the three steps is false (write each row with the false step at a chosen place and keep the working in a sensible order), and drop the `${a} ` prefix from the question so it reads "Ni hatua ipi ina kosa ...?".

### kiswahili7.bs.spot

Sample draw: Hatua 1: Barua rasmi hutumia lugha sanifu. Ni hatua ipi ina kosa? Key: Hatua 3.

- **Fix:** Built by S() in kiswahili_g7_lib.js, so the false step is always Hatua 3 (a child can learn the position, not the grammar), and the stem repeats step 1 before the question ("Hatua 1: ... Ni hatua ipi ina kosa?").
- **Corrected text:** In S(), shuffle which of the three steps is false (write each row with the false step at a chosen place and keep the working in a sensible order), and drop the `${a} ` prefix from the question so it reads "Ni hatua ipi ina kosa ...?".

### kiswahili7.fa.spot

Sample draw: Hatua 1: Riwaya huandikwa. Ni hatua ipi ina kosa? Key: Hatua 3.

- **Fix:** Built by S() in kiswahili_g7_lib.js, so the false step is always Hatua 3 (a child can learn the position, not the grammar), and the stem repeats step 1 before the question ("Hatua 1: ... Ni hatua ipi ina kosa?").
- **Corrected text:** In S(), shuffle which of the three steps is false (write each row with the false step at a chosen place and keep the working in a sensible order), and drop the `${a} ` prefix from the question so it reads "Ni hatua ipi ina kosa ...?".

### kiswahili7.uf.spot

Sample draw: Hatua 1: Ufupisho hutoa habari kuu. Ni hatua ipi ina kosa? Key: Hatua 3.

- **Fix:** Built by S() in kiswahili_g7_lib.js, so the false step is always Hatua 3 (a child can learn the position, not the grammar), and the stem repeats step 1 before the question ("Hatua 1: ... Ni hatua ipi ina kosa?").
- **Corrected text:** In S(), shuffle which of the three steps is false (write each row with the false step at a chosen place and keep the working in a sensible order), and drop the `${a} ` prefix from the question so it reads "Ni hatua ipi ina kosa ...?".

### kiswahili7.nyimbo.lugha.choose

Sample draw: "Senti senti hujaza kibubu" ni kipengele gani cha lugha? Options: takriri na methali / kosa la lugha / tashbihi. Key: takriri na methali.

- **Fix:** "Senti senti hujaza kibubu" is taught as a methali, but it is a made-up saying; the real methali is "Haba na haba hujaza kibaba".
- **Corrected text:** Use "Haba na haba hujaza kibaba" (takriri of "haba" and a methali).

### kiswahili7.nyimbo.lugha.spot

Sample draw: Atieno alijibu maswali matatu kuhusu lugha katika nyimbo. Jibu moja si sahihi. Ni hatua ipi yenye kosa? Key: Hatua 1.

- **Fix:** "Senti senti hujaza kibubu" is taught as a methali, but it is a made-up saying; the real methali is "Haba na haba hujaza kibaba".
- **Corrected text:** Use "Haba na haba hujaza kibaba" (takriri of "haba" and a methali).

## Keep as written

`kiswahili7.np.direct`, `kiswahili7.np.story`, `kiswahili7.nm.direct`, `kiswahili7.nm.story`, `kiswahili7.nw.direct`, `kiswahili7.nw.story`, `kiswahili7.ny.direct`, `kiswahili7.ny.story`, `kiswahili7.nk.direct`, `kiswahili7.nk.story`, `kiswahili7.vv.direct`, `kiswahili7.vs.direct`, `kiswahili7.ga.direct`, `kiswahili7.gk.direct`, `kiswahili7.vn.direct`, `kiswahili7.vn.story`, `kiswahili7.ka.direct`, `kiswahili7.ka.story`, `kiswahili7.st.direct`, `kiswahili7.st.story`, `kiswahili7.uk.direct`, `kiswahili7.uk.story`, `kiswahili7.ub.direct`, `kiswahili7.ub.story`, `kiswahili7.us.direct`, `kiswahili7.us.story`, `kiswahili7.hk.direct`, `kiswahili7.hk.story`, `kiswahili7.kk.direct`, `kiswahili7.kk.story`, `kiswahili7.bm.direct`, `kiswahili7.bm.story`, `kiswahili7.bs.direct`, `kiswahili7.bs.story`, `kiswahili7.fa.direct`, `kiswahili7.fa.story`, `kiswahili7.uf.direct`, `kiswahili7.read.habari.a`, `kiswahili7.read.habari.b`, `kiswahili7.read.matukio.a`, `kiswahili7.read.matukio.b`, `kiswahili7.read.utabiri.a`, `kiswahili7.read.utabiri.b`, `kiswahili7.read.msamiati.a`, `kiswahili7.read.msamiati.b`, `kiswahili7.read.ufahamu5.a`, `kiswahili7.read.ufahamu5.b`, `kiswahili7.read.ushawishi.a`, `kiswahili7.read.ushawishi.b`, `kiswahili7.read.mjadala.a`, `kiswahili7.read.mjadala.b`, `kiswahili7.read.ufupisho.a`, `kiswahili7.read.ufupisho.b`, `kiswahili7.read.ujumbe.a`, `kiswahili7.read.ujumbe.b`, `kiswahili7.read.masuala.a`, `kiswahili7.read.masuala.b`, `kiswahili7.read.hoja.a`, `kiswahili7.read.hoja.b`, `kiswahili7.read.habarisikiza.a`, `kiswahili7.read.habarisikiza.b`, `kiswahili7.mazungumzo.kujibu.choose`, `kiswahili7.mazungumzo.kujibu.spot`, `kiswahili7.matamshi.dhth.choose`, `kiswahili7.matamshi.dhth.spot`, `kiswahili7.matamshi.dnd.choose`, `kiswahili7.matamshi.dnd.spot`, `kiswahili7.maamkuzi.jamii.choose`, `kiswahili7.maamkuzi.jamii.spot`, `kiswahili7.kupasha.habari.choose`, `kiswahili7.kupasha.habari.spot`, `kiswahili7.ishara.vitendo.choose`, `kiswahili7.ishara.vitendo.spot`, `kiswahili7.nyimbo.bembelezi.choose`, `kiswahili7.nyimbo.bembelezi.spot`, `kiswahili7.nyimbo.kazi.choose`, `kiswahili7.nyimbo.kazi.spot`, `kiswahili7.nyimbo.wahusika.choose`, `kiswahili7.nyimbo.wahusika.spot`, `kiswahili7.matini.lishe.choose`, `kiswahili7.matini.lishe.spot`, `kiswahili7.matini.majukumu.choose`, `kiswahili7.matini.majukumu.spot`, `kiswahili7.sauti.maliasili.choose`, `kiswahili7.sauti.maliasili.spot`, `kiswahili7.sauti.usafi.choose`, `kiswahili7.sauti.usafi.spot`, `kiswahili7.novela.utanzu.choose`, `kiswahili7.novela.utanzu.spot`, `kiswahili7.novela.maudhui.choose`, `kiswahili7.novela.maudhui.spot`, `kiswahili7.novela.mandhari.choose`, `kiswahili7.novela.mandhari.spot`, `kiswahili7.novela.wahusika.choose`, `kiswahili7.novela.wahusika.spot`, `kiswahili7.novela.mbinu.choose`, `kiswahili7.novela.mbinu.spot`, `kiswahili7.barua.mwaliko.choose`, `kiswahili7.barua.mwaliko.spot`, `kiswahili7.barua.msamaha.choose`, `kiswahili7.barua.msamaha.spot`, `kiswahili7.kubuni.vidokezo.choose`, `kiswahili7.kubuni.vidokezo.spot`, `kiswahili7.kubuni.lugha.choose`, `kiswahili7.kubuni.lugha.spot`, `kiswahili7.kubuni.picha.choose`, `kiswahili7.kubuni.picha.spot`, `kiswahili7.kubuni.aya.choose`, `kiswahili7.kubuni.aya.spot`, `kiswahili7.maelezo.msamiati.choose`, `kiswahili7.maelezo.msamiati.spot`, `kiswahili7.maelezo.mpangilio.choose`, `kiswahili7.maelezo.mpangilio.spot`, `kiswahili7.maelezo.sifamtu.choose`, `kiswahili7.maelezo.sifamtu.spot`, `kiswahili7.maelekezo.unyanyasaji.choose` (child-safety essay (reporting abuse, Childline 116): a teacher and the school counsellor should read it before it goes on.), `kiswahili7.maelekezo.unyanyasaji.spot` (child-safety essay (reporting abuse, Childline 116): a teacher and the school counsellor should read it before it goes on.), `kiswahili7.maelekezo.akiba.choose`, `kiswahili7.maelekezo.akiba.spot`, `kiswahili7.hotuba.chanjo.choose`, `kiswahili7.hotuba.chanjo.spot`, `kiswahili7.baruapepe.rafiki.choose`, `kiswahili7.baruapepe.rafiki.spot`

## Across the families

- No wrong single key was found in the direct and story rows, but two have a second right option (vishirikishi "ni/si"; an ufupisho question with no paragraph).
- All 21 find-the-mistake families built by S() put the false step last, every time: a child can answer by position. One change in kiswahili_g7_lib.js fixes all of them.
- The novela, nyimbo, insha and barua pools (kiswahili_g7_d.js) are rich and in good standard Kiswahili; the one factual slip is a made-up methali.

## How to sign off

The sheet `docs/qa/blind-review/kiswahili-g7-sign-off.xlsx` has one row per family with the blind verdict, the reason and the corrected text. Fill **Decision** (OK, Change or Drop) and **Comment** yourself. The Decision column is the same one apply-question-review.mjs reads; for this subject the OK ids go into its signed list. The blind verdict column is never read by any script.
