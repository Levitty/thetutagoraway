# Blind review, other subjects (28 Nov 2026)

Continues docs/qa/blind-review-queue-2026-11-27.md for the subjects it left: Science G5, Integrated Science G8-G9, Social Studies G8-G9, CRE G1-G3 and G6-G8, Agriculture G6-G9, Creative Arts / Activities G3 and G6-G9, Pre-Technical G7 (19 Nov wave only) and G8-G9, Environmental Activities G1-G3. Every family the queue listed as not blind-reviewed in these subjects is now reviewed. Branch qa/blind-review-nov28-subjects.

Method: every family drawn 100 times so every case was seen; each answered before its key; keys checked for a second right option; facts checked (science, Bible references, Kenyan civics, music theory, sport rules, sums); reading level, British English, safeguarding and the Whitestar audience rule checked. In the Grade 7-9 kits built by S(), the direct and story rows were read for facts and keys; the find-the-mistake rows were read for placement and order.

Nothing is signed off and nothing is switched on. Verdicts: docs/qa/blind-review/<subject>-g<N>.json. Sign-off sheets (Decision column empty): docs/qa/blind-review/<subject>-g<N>-sign-off.xlsx.

| Subject | Grade | Families | Keep | Fix | Drop | Wrong or non-unique key | Summary |
|---|---|---|---|---|---|---|---|
| Science | G5 | 84 | 71 | 13 | 0 | 0 | docs/qa/blind-review-science-g5-2026-11-28.md |
| Integrated Science | G8 | 60 | 51 | 9 | 0 | 2 | docs/qa/blind-review-integratedscience-g8-2026-11-28.md |
| Integrated Science | G9 | 72 | 5 | 67 | 0 | 1 | docs/qa/blind-review-integratedscience-g9-2026-11-28.md |
| Social Studies | G8 | 60 | 55 | 5 | 0 | 0 | docs/qa/blind-review-socialstudies-g8-2026-11-28.md |
| Social Studies | G9 | 72 | 16 | 56 | 0 | 1 | docs/qa/blind-review-socialstudies-g9-2026-11-28.md |
| CRE | G1 | 40 | 38 | 2 | 0 | 0 | docs/qa/blind-review-cre-g1-2026-11-28.md |
| CRE | G2 | 50 | 46 | 4 | 0 | 0 | docs/qa/blind-review-cre-g2-2026-11-28.md |
| CRE | G3 | 52 | 48 | 4 | 0 | 1 | docs/qa/blind-review-cre-g3-2026-11-28.md |
| CRE | G6 | 58 | 55 | 3 | 0 | 1 | docs/qa/blind-review-cre-g6-2026-11-28.md |
| CRE | G7 | 66 | 3 | 63 | 0 | 0 | docs/qa/blind-review-cre-g7-2026-11-28.md |
| CRE | G8 | 72 | 12 | 60 | 0 | 0 | docs/qa/blind-review-cre-g8-2026-11-28.md |
| Agriculture | G6 | 51 | 45 | 6 | 0 | 0 | docs/qa/blind-review-agriculture-g6-2026-11-28.md |
| Agriculture | G7 | 78 | 25 | 53 | 0 | 1 | docs/qa/blind-review-agriculture-g7-2026-11-28.md |
| Agriculture | G8 | 75 | 23 | 52 | 0 | 0 | docs/qa/blind-review-agriculture-g8-2026-11-28.md |
| Agriculture | G9 | 69 | 48 | 21 | 0 | 0 | docs/qa/blind-review-agriculture-g9-2026-11-28.md |
| Creative Arts / Activities | G3 | 28 | 27 | 1 | 0 | 0 | docs/qa/blind-review-creativearts-g3-2026-11-28.md |
| Creative Arts / Activities | G6 | 50 | 46 | 4 | 0 | 1 | docs/qa/blind-review-creativearts-g6-2026-11-28.md |
| Creative Arts / Activities | G7 | 60 | 2 | 58 | 0 | 0 | docs/qa/blind-review-creativearts-g7-2026-11-28.md |
| Creative Arts / Activities | G8 | 66 | 5 | 61 | 0 | 0 | docs/qa/blind-review-creativearts-g8-2026-11-28.md |
| Creative Arts / Activities | G9 | 78 | 55 | 23 | 0 | 0 | docs/qa/blind-review-creativearts-g9-2026-11-28.md |
| Pre-Technical | G7 (19 Nov wave) | 9 | 6 | 3 | 0 | 0 | docs/qa/blind-review-pretechnical-g7-2026-11-28.md |
| Pre-Technical | G8 | 76 | 18 | 58 | 0 | 0 | docs/qa/blind-review-pretechnical-g8-2026-11-28.md |
| Pre-Technical | G9 | 72 | 15 | 57 | 0 | 0 | docs/qa/blind-review-pretechnical-g9-2026-11-28.md |
| Environmental Activities | G1 | 32 | 32 | 0 | 0 | 0 | docs/qa/blind-review-environmentalactivities-g1-2026-11-28.md |
| Environmental Activities | G2 | 32 | 32 | 0 | 0 | 0 | docs/qa/blind-review-environmentalactivities-g2-2026-11-28.md |
| Environmental Activities | G3 | 30 | 27 | 3 | 0 | 0 | docs/qa/blind-review-environmentalactivities-g3-2026-11-28.md |
| **All** | | **1,492** | **806** | **686** | **0** | **8** | |

## Worth one fix each (most of the 686 fixes)

1. **S() trio builder, ten Grade 7-9 kits (549 families).** integratedscience_g9, socialstudies_g9, cre_g7, cre_g8, agriculture_g7, agriculture_g8, creativearts_g7, creativearts_g8, pretechnical_g8 and pretechnical_g9 _lib.js all have the same S(): every case shows one family-wide explanation (often about a different case: "Sodium is 2, 8, 1." after a helium question), each wrong option is tagged with the misconception at its list position, and most wrong options are ones no child would pick ("A goal post" as a story element). The questions and keys are right. The T() shape in the same files (19 Nov) does it properly: move the S() trios to it. The S() find-the-mistake position is already fixed on qa/builder-fixes (bc3c1a5); their false steps mostly just contradict the step before.
2. **T() places the false step by a hash of the question (81 families).** In every T() kit the false step can come first, before the steps that set the scene, so procedure workings read out of order ("She spread them on the bare ground. | She washed and peeled the mangoes. | She cut them..."). Put it second or last, never first, as arrange() on qa/builder-fixes does for sp(). Not on builder-fixes.
3. **Science G5 causal chains (10 families).** Every find-the-mistake is observation, wrong rule, conclusion, so the false step is Step 2 every time; sci5 is on builder-fixes' CHAIN_GRADES list. Each fix gives two cases with the false step last.

## Keys and facts (read first)

- Integrated Science G8: "Which happens first?" in fertilisation also fits menstruation; one word-equation item has a second correct equation. Boiling point 100 degrees Celsius is given without "at sea level" three times; Whitestar learners at about 1,700 m see about 94 degrees.
- Integrated Science G9: "most water is absorbed in the large intestine" (it is the small intestine); "carbon does not conduct" (graphite does).
- Social Studies G9: "Burying in the garden" is also a way of managing waste.
- CRE G3: "Four" and "Four, one was a guard" both offered for the fiery furnace. CRE G6: "He wrestled the whole night and won" is close to Genesis 32:28.
- Agriculture G7: soap "poured from a packet" keyed powder. Agriculture G9: leftovers kept with no fridge "until the next day" (food safety, teacher to confirm).
- Creative Arts G6: one volleyball working has two false steps, and "players do not kick it" is not a current rule.

## Safeguarding and Whitestar audience

- Social Studies G8: "999 only for sweets" offered as a wrong help number; 999 is Kenya's police emergency number.
- CRE G1-G2: "beating" given as a reason to obey (four items); CRE G2: "Only my fair skin" (colourism); CRE G6: "Jesus Christ, who is not living".
- Hungry or deprived child not caught by the builder-fixes lint: CRE G2 (family with little food), CRE G7 (a father's drinking leaves the family hungry), Social Studies G8 (a family plot that cannot feed seven children), Integrated Science G8 (one pad all day "to save money"), Environmental Activities G3 (a child at a dumping site collecting to sell; gunny-bag bedding), Creative Activities G3 (no money for a toy). Seven others are already fixed on builder-fixes and are marked so.
- Teacher first: CRE G8 teenage pregnancy and hopelessness/suicide trios (careful and blame-free), CRE G3 Elisha and the bears (the count of mauled boys is dropped in the fix).

## Still to do

Nothing in these subjects. Across HOREB, the 27 Nov queue's other rows (Kiswahili and English G1-G3 and G8-G9, Maths G1-G3 and G7-G9) are with other reviewers.
