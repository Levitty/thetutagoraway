# Blind review, Agriculture Grade 6 (2026-11-28)

Reviewer: Claude (blind pass: every family drawn 100 times so every case in agriculture_g6_a.js to _d.js was read and answered before the key; farming, food and laundry facts checked; no paid calls). An Agriculture and Nutrition teacher must still confirm.. All 51 Grade 6 Agriculture and Nutrition families (none had a blind review).

Nothing here is signed off. Every family stays a draft, off for children, until a teacher marks it OK. A blind verdict only says where to look first.

## Counts

| Verdict | Families |
|---|---|
| Keep as written | 45 |
| Fix (corrected text below) | 6 |
| Drop | 0 |
| **Reviewed** | **51** |

Wrong or non-unique keys found: **0**.

## Fix

### agriculture6.gm.bc.why

Sample draw: Achieng uses her friend's toothbrush. What is wrong? Options: The brush is too small for her mouth / Germs pass from one mouth to another / It saves money for the whole family / Nothing at all, because good friends share things. Key: Germs pass from one mouth to another.

- **Fix:** In "Otieno brushes his teeth once a week. What may happen?" the wrong option "Nothing will happen to it however long it stays" is copied from a grain-storage item and does not fit teeth.
- **Corrected text:** Wrong option: "Nothing will happen to his teeth".

### agriculture6.ds.spot

Sample draw: Chebet explains how she fenced her vegetables. Which step is wrong? Key: Step 3.

- **Fix:** Systemic, T() in agriculture_g6_lib.js: the false step is put at a place chosen from the question text, not from the order of the work, so in a procedure it can land before the steps that must come first. Otieno: "He left it in the same place all season (false). / He made it from old clothes and sticks. / He put it where birds land."
- **Corrected text:** In T(), keep the true steps in the order of the work and never put the false step first (as subject_kit.js arrange() does on qa/builder-fixes); or write each row with the false step at its natural place. Otieno: "He made it from old clothes and sticks. / He put it where birds land. / He left it in the same place all season because it works for ever. (false)"

### agriculture6.dry.spot

Sample draw: Faith explains how she dried mangoes. Which step is wrong? Key: Step 1.

- **Fix:** Systemic, T() in agriculture_g6_lib.js: the false step is put at a place chosen from the question text, not from the order of the work, so in a procedure it can land before the steps that must come first. Faith: "She spread them on the bare ground in the sun (false). / She washed and peeled the mangoes. / She cut them in thin, even slices." Lilian is out of order too.
- **Corrected text:** In T(), keep the true steps in the order of the work and never put the false step first (as subject_kit.js arrange() does on qa/builder-fixes); or write each row with the false step at its natural place. Faith: "She washed and peeled the mangoes. / She cut them in thin, even slices. / She spread them on the bare ground in the sun. (false)"

### agriculture6.cpg6.spot

Sample draw: Barasa explains baking. Which step is wrong? Key: Step 1.

- **Fix:** Systemic, T() in agriculture_g6_lib.js: the false step is put at a place chosen from the question text, not from the order of the work, so in a procedure it can land before the steps that must come first. Barasa opens the oven before he shapes the dough; Achieng rubs in the fat before she sifts the flour.
- **Corrected text:** In T(), keep the true steps in the order of the work and never put the false step first (as subject_kit.js arrange() does on qa/builder-fixes); or write each row with the false step at its natural place. Barasa: "He shaped the dough. / He put it in a hot oven. / He opened the door often to help the scones cook. (false)"; Achieng: "She sifted the flour. / She cut the fat into small pieces. / She rubbed it in with her palms, pressing hard. (false)"

### agriculture6.ss.spot

Sample draw: Kiprono explains removing mud. Which step is wrong? Key: Step 3.

- **Fix:** Systemic, T() in agriculture_g6_lib.js: the false step is put at a place chosen from the question text, not from the order of the work, so in a procedure it can land before the steps that must come first. Nduta irons the cloth before she rinses and dries it.
- **Corrected text:** In T(), keep the true steps in the order of the work and never put the false step first (as subject_kit.js arrange() does on qa/builder-fixes); or write each row with the false step at its natural place. Nduta: "She rinsed the cloth. / She dried it. / She ironed it before checking the stain was gone. (false)"

### agriculture6.csg6.spot

Sample draw: Musa explains his rows. Which step is wrong? Key: Step 1.

- **Fix:** Systemic, T() in agriculture_g6_lib.js: the false step is put at a place chosen from the question text, not from the order of the work, so in a procedure it can land before the steps that must come first. Halima makes the chain before the slip knot; Wafula skips the turning chain before making the chain.
- **Corrected text:** In T(), keep the true steps in the order of the work and never put the false step first (as subject_kit.js arrange() does on qa/builder-fixes); or write each row with the false step at its natural place. Halima: "She made a slip knot. / She held the hook and yarn. / She made a chain without counting it. (false)"; Wafula: "He made a slip knot. / He made a chain. / At the row ends he skipped the turning chain. (false)"

## Keep as written

`agriculture6.er.ty.name`, `agriculture6.er.ty.cause`, `agriculture6.er.ty.spot`, `agriculture6.er.ct.pick`, `agriculture6.er.ct.why`, `agriculture6.er.ct.spot`, `agriculture6.wt.sb.pick`, `agriculture6.wt.sb.place`, `agriculture6.wt.sb.spot`, `agriculture6.wl.dt.pick`, `agriculture6.wl.dt.why`, `agriculture6.wl.dt.spot`, `agriculture6.sm.sa.routine`, `agriculture6.sm.sa.care`, `agriculture6.sm.sa.spot`, `agriculture6.ps.pr.steps`, `agriculture6.ps.pr.why`, `agriculture6.ps.pr.spot`, `agriculture6.ck.cm.method`, `agriculture6.ck.cm.food`, `agriculture6.ck.cm.spot`, `agriculture6.gm.bc.practice`, `agriculture6.gm.bc.spot`, `agriculture6.ls.st.treat`, `agriculture6.ls.st.name`, `agriculture6.ls.st.spot`, `agriculture6.cr.cs.tool`, `agriculture6.cr.cs.order` (teacher to confirm: "a row of chain stitches" first, while csg6 says a slip knot is made first), `agriculture6.cr.cs.spot`, `agriculture6.mb.gd.what` (wrong options no child would pick ("A stone", "A cactus", "A tall tree")), `agriculture6.mb.gd.steps`, `agriculture6.mb.gd.spot`, `agriculture6.ds.direct`, `agriculture6.ds.story`, `agriculture6.rh.direct`, `agriculture6.rh.story`, `agriculture6.rh.spot`, `agriculture6.dry.direct`, `agriculture6.dry.story`, `agriculture6.cpg6.direct`, `agriculture6.cpg6.story`, `agriculture6.ss.direct`, `agriculture6.ss.story`, `agriculture6.csg6.direct`, `agriculture6.csg6.story`

## Across the families

- No wrong key and no factual slip. Erosion types and controls, seedbeds, wildlife deterrents (beehive and chilli fences, kei apple hedge), small-animal care, drying and storing, cooking methods, grooming, stain removal and crochet are all right for the KICD design.
- The five 19 Nov depth-pass find-the-mistake families on procedures (deterrents, drying, baking, stains, crochet) put the false step at a place chosen from the question text, so a working can read out of order ("She spread them on the bare ground. | She washed and peeled the mangoes. | She cut them..."). One change in T() fixes all.
- Two crochet families disagree on what comes first (a row of chain stitches, or a slip knot). Both are taught; a slip knot comes before the chain. A teacher may want one wording.
- Several older direct families have wrong options no child would pick ("A stone", "A cactus" for a crop in a moist bed).

## How to sign off

The sheet `docs/qa/blind-review/agriculture-g6-sign-off.xlsx` has one row per family with the blind verdict, the reason and the corrected text. Fill **Decision** (OK, Change or Drop) and **Comment** yourself. The Decision column is the same one apply-question-review.mjs reads; for this subject the OK ids go into its signed list. The blind verdict column is never read by any script.
