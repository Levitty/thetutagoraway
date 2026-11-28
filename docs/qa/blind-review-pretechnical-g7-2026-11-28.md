# Blind review, Pre-Technical Grade 7 (2026-11-28)

Reviewer: Claude (blind pass: every family drawn 100 times so every row in pretechnical_g7_d.js was read and answered before the key; working order checked; no paid calls). A Pre-Technical Studies teacher must still confirm.. The 9 Grade 7 Pre-Technical families added on 19 Nov (computer use, drawing lettering, measuring and marking tools; pretechnical_g7_d.js). The other 98 Grade 7 families had their blind review on 13 Nov.

Nothing here is signed off. Every family stays a draft, off for children, until a teacher marks it OK. A blind verdict only says where to look first.

## Counts

| Verdict | Families |
|---|---|
| Keep as written | 6 |
| Fix (corrected text below) | 3 |
| Drop | 0 |
| **Reviewed** | **9** |

Wrong or non-unique keys found: **0**.

## Fix

### pretechnical7.cu.spot

Sample draw: Juma explains how he keeps his work. Which step is wrong? Key: Step 3.

- **Fix:** Systemic, T() in pretechnical_g7_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]She kept Document1 and the folder it offered. / She clicked Save. / The computer suggested the name Document1.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### pretechnical7.dlt.spot

Sample draw: Hassan explains spacing. Which step is wrong? Key: Step 1.

- **Fix:** Systemic, T() in pretechnical_g7_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]She wrote her own name in joined-up writing. / She printed NAME and DATE in capitals. / She drew guide lines first.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### pretechnical7.tu.spot

Sample draw: Kimani explains reading the scale. Which step is wrong? Key: Step 2.

- **Fix:** Systemic, T() in pretechnical_g7_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]She let the stock rest anywhere on the board. / She chose the straight face edge. / She scribed along the blade.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

## Keep as written

`pretechnical7.cu.direct`, `pretechnical7.cu.story`, `pretechnical7.dlt.direct`, `pretechnical7.dlt.story`, `pretechnical7.tu.direct`, `pretechnical7.tu.story`

## Across the families

- No wrong key and no factual slip: shutting down before switching off, saving with a clear name and folder, double-clicking an icon, plain single-stroke capitals with guide lines and wider word gaps, try-square stock on the face edge, reading a rule from 0 with the eye straight above, scribing before dot-punching.
- All three find-the-mistake families have cases that open with the false step before the scene is set (T() in pretechnical_g7_lib.js places it by a hash of the question).

## How to sign off

The sheet `docs/qa/blind-review/pretechnical-g7-sign-off.xlsx` has one row per family with the blind verdict, the reason and the corrected text. Fill **Decision** (OK, Change or Drop) and **Comment** yourself. The Decision column is the same one apply-question-review.mjs reads; for this subject the OK ids go into its signed list. The blind verdict column is never read by any script.
