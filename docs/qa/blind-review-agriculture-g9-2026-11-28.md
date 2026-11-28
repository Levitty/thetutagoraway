# Blind review, Agriculture Grade 9 (2026-11-28)

Reviewer: Claude (blind pass: every family drawn 100 times so every row in agriculture_g9_a.js and _b.js was read and answered before the key; working order checked; food-safety and grafting facts checked; no paid calls). An Agriculture and Nutrition teacher must still confirm.. All 69 Grade 9 Agriculture and Nutrition families (none had a blind review).

Nothing here is signed off. Every family stays a draft, off for children, until a teacher marks it OK. A blind verdict only says where to look first.

## Counts

| Verdict | Families |
|---|---|
| Keep as written | 48 |
| Fix (corrected text below) | 21 |
| Drop | 0 |
| **Reviewed** | **69** |

Wrong or non-unique keys found: **0**.

## Fix

### agriculture9.hm.spot

Sample draw: Mumbi explains drought plans. Which step is wrong? Key: Step 1.

- **Fix:** Systemic, T() in agriculture_g9_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]They need not store feed; they can always move. / Her family keeps goats. / Droughts come every few years.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture9.hk.spot

Sample draw: Nekesa explains drying. Which step is wrong? Key: Step 2.

- **Fix:** Systemic, T() in agriculture_g9_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]He stacked it on the bare ground with a flat top. / He collected the dry hay. / He chose a dry place.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture9.lw.direct

Sample draw: Why should leftover food be conserved? Options: There is no reason / It saves food and money / So it can be kept a week / Leftovers are rubbish. Key: It saves food and money.

- **Fix:** "Without a fridge, how long can leftovers be kept? Until the next day." Food safety, teacher to confirm: cooked food kept with no fridge is safe only for a few hours (WHO: no more than two hours at room temperature before it is cooled and kept cold). "Until the next day" teaches children to keep stew or beans in a cupboard overnight.
- **Corrected text:** Key: "Only until the next meal, cooled, covered and kept cool" (wrong options unchanged).

### agriculture9.lw.story

Sample draw: After supper Mama Njeri leaves the githeri in the warm sufuria, uncovered, overnight. What is the risk? Options: It will keep a week / None, warm is safe / It smells fine, so none / Germs grow in it. Key: Germs grow in it.

- **Fix:** "A school has leftover ugali and beans after lunch. Which plan is best? Cool, cover and use tomorrow" and "Mutua ... Use them by the next day". Food safety, teacher to confirm: cooked food kept with no fridge is safe only for a few hours (WHO: no more than two hours at room temperature before it is cooled and kept cold). "Until the next day" teaches children to keep stew or beans in a cupboard overnight.
- **Corrected text:** Keys: "Cool, cover, keep it cold and use it at the next meal" and "Use them at the next meal, or keep them in a fridge".

### agriculture9.lw.spot

Sample draw: Kevin explains safety. Which step is wrong? Key: Step 1.

- **Fix:** Systemic, T() in agriculture_g9_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]He keeps it for a week in the cupboard. / He cools the food fast. / He covers it.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture9.lp.spot

Sample draw: Mueni explains new dishes. Which step is wrong? Key: Step 1.

- **Fix:** Systemic, T() in agriculture_g9_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]She mixed the old stew into the fresh to use it up. / She had leftover chicken stew. / She was cooking fresh stew.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture9.im.spot

Sample draw: Zawadi explains starting. Which step is wrong? Key: Step 3.

- **Fix:** Systemic, T() in agriculture_g9_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]He drew the arrow from the pond to the hutch. / He sketched the plot first. / He put the hutch over the pond.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture9.op.spot

Sample draw: Halima explains yields. Which step is wrong? Key: Step 3.

- **Fix:** Systemic, T() in agriculture_g9_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]An organic garden needs no inputs at all. / Mulch keeps moisture in. / It adds organic matter.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture9.sp.spot

Sample draw: Kariuki explains preparing his store. Which step is wrong? Key: Step 3.

- **Fix:** Systemic, T() in agriculture_g9_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]She stored the beans and will fix the leak later. / She cleaned the store. / She sealed the cracks.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture9.sm.spot

Sample draw: Esther explains warm grain. Which step is wrong? Key: Step 3.

- **Fix:** Systemic, T() in agriculture_g9_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]He never checks the store after that. / He fitted rat guards. / He keeps the surroundings clean.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture9.mp.spot

Sample draw: Lucy explains her batter. Which step is wrong? Key: Step 3.

- **Fix:** Systemic, T() in agriculture_g9_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]She poured all the water in at once. / She measured the flour. / She sifted it.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture9.fp.spot

Sample draw: Otieno explains mandazi. Which step is wrong? Key: Step 1.

- **Fix:** Systemic, T() in agriculture_g9_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]The oil temperature does not matter. / He cut the dough into triangles. / The teacher fried them.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture9.wf.spot

Sample draw: Moses explains typhoid. Which step is wrong? Key: Step 2.

- **Fix:** Systemic, T() in agriculture_g9_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]Rain will always clean a blocked drain. / Drains carry dirty water away. / Rubbish can block them.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture9.wc.spot

Sample draw: Kiprop explains the drain. Which step is wrong? Key: Step 3.

- **Fix:** Systemic, T() in agriculture_g9_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]He put the wet bin back with the lid shut. / He put on gloves. / He cleaned the bin and the sink.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture9.dm.spot

Sample draw: Ouma explains ironing. Which step is wrong? Key: Step 3.

- **Fix:** Systemic, T() in agriculture_g9_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]If a shirt looks clean, it is free of germs. / Germs cannot be seen. / Some clothes carry germs after illness.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture9.dp.spot

Sample draw: Neema explains boiling. Which step is wrong? Key: Step 3.

- **Fix:** Systemic, T() in agriculture_g9_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]He dried them in a damp shaded corner. / He disinfected the sheets. / He rinsed them.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture9.gm.spot

Sample draw: Mwangi explains grafting. Which step is wrong? Key: Step 1.

- **Fix:** Systemic, T() in agriculture_g9_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]The rootstock is the shoot on top. / Grafting joins two plants. / The scion comes from a good plant.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture9.gs.spot

Sample draw: Wanjiku explains the knife. Which step is wrong? Key: Step 3.

- **Fix:** Systemic, T() in agriculture_g9_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]He fitted any part of the cuts together. / He chose a healthy rootstock. / The teacher made matching cuts."). Also: the Kiptoo case is titled "Kiptoo explains labelling" but is about matching the cambium layers.
- **Corrected text:** Title: "Kiptoo explains how he fitted the graft." In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture9.gp.spot

Sample draw: Kendi explains old trees. Which step is wrong? Key: Step 1.

- **Fix:** Systemic, T() in agriculture_g9_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]The good fruit came from the rootstock. / His avocado was grafted for improvement. / It fruited in three years.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture9.sd.spot

Sample draw: Grace explains why use a dryer. Which step is wrong? Key: Step 1.

- **Fix:** Systemic, T() in agriculture_g9_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]A dryer is no better than a mat. / Mats are cheap. / Dryers take time to build.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture9.su.spot

Sample draw: Esther explains turning. Which step is wrong? Key: Step 3.

- **Fix:** Systemic, T() in agriculture_g9_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]He left it in the dryer for days until needed. / His spinach was crisp. / It was ready.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

## Keep as written

`agriculture9.hm.direct`, `agriculture9.hm.story`, `agriculture9.hk.direct`, `agriculture9.hk.story`, `agriculture9.lp.direct`, `agriculture9.lp.story`, `agriculture9.ip.direct`, `agriculture9.ip.story`, `agriculture9.ip.spot`, `agriculture9.im.direct`, `agriculture9.im.story`, `agriculture9.op.direct`, `agriculture9.op.story`, `agriculture9.oi.direct`, `agriculture9.oi.story`, `agriculture9.oi.spot`, `agriculture9.sp.direct`, `agriculture9.sp.story`, `agriculture9.sm.direct`, `agriculture9.sm.story`, `agriculture9.fm.direct`, `agriculture9.fm.story`, `agriculture9.fm.spot`, `agriculture9.mp.direct`, `agriculture9.mp.story`, `agriculture9.fp.direct`, `agriculture9.fp.story`, `agriculture9.wf.direct`, `agriculture9.wf.story`, `agriculture9.wc.direct`, `agriculture9.wc.story`, `agriculture9.dm.direct` (teacher to confirm: "soaking in salt solution" as a disinfecting method), `agriculture9.dm.story`, `agriculture9.dp.direct`, `agriculture9.dp.story`, `agriculture9.gm.direct`, `agriculture9.gm.story`, `agriculture9.gs.direct`, `agriculture9.gs.story`, `agriculture9.gc.direct`, `agriculture9.gc.story`, `agriculture9.gc.spot`, `agriculture9.gp.direct`, `agriculture9.gp.story`, `agriculture9.sd.direct`, `agriculture9.sd.story`, `agriculture9.su.direct`, `agriculture9.su.story`

## Across the families

- All 23 trios are T() (19 Nov): wrong options name their own misconception and the facts are sound (forage and hay, integrated farming, organic inputs, store hygiene, flour mixtures, waste facilities, disinfecting clothes, grafting, sun dryers). No wrong key.
- Food safety for a teacher: three items teach that leftovers kept with no fridge are fine "until the next day". Cooked food should be cooled and kept cold, or eaten at the next meal.
- Most find-the-mistake workings open with the false step before the scene is set (T() places it by a hash of the question). One change in T() fixes all.
- Teacher to confirm: "soaking in salt solution" as a way of disinfecting clothes (KICD lists it; it is a weak disinfectant).

## How to sign off

The sheet `docs/qa/blind-review/agriculture-g9-sign-off.xlsx` has one row per family with the blind verdict, the reason and the corrected text. Fill **Decision** (OK, Change or Drop) and **Comment** yourself. The Decision column is the same one apply-question-review.mjs reads; for this subject the OK ids go into its signed list. The blind verdict column is never read by any script.
