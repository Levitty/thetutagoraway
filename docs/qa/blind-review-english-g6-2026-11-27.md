# Blind review, English Grade 6 (2026-11-27)

Reviewer: Claude (blind pass: every item, script and plan read in families/english_g6_a.js and english_g6_listening.js and answered before reading its key; each wrong option tested as possible good English; no paid calls). The 13 Grade 6 families added after the 13 Nov blind review: the 10 of the 19 Nov questions wave (english_g6_a.js: planning a composition, visuals, words about work, describing words, non-verbal cues) and the 3 listening families of 14 Nov (english_g6_listening.js). The other 143 Grade 6 English families had their blind review on 13 Nov (docs/qa/review-english-g6-2026-11-13.md).

Nothing here is signed off. Every family stays a draft, off for children, until a teacher marks it OK. A blind verdict only says where to look first.

## Counts

| Verdict | Families |
|---|---|
| Keep as written | 9 |
| Fix (corrected text below) | 4 |
| Drop | 0 |
| **Reviewed** | **13** |

Wrong or non-unique keys found: **0**.

## Fix

### english6.listen.title

Sample draw: Which title best fits the talk? Options: Coach Wins a New Car / Achieng Scores Two Goals / Football in Every School / Girls' Team Wins County Final. Key: Girls' Team Wins County Final.

- **Fix:** The script's own title rides with the talk ("Wanjiru and the Heavy Rain", "Making a Pencil Holder"), and in the rain story the keyed title is that same title word for word; if the reader or screen gives the title first, the answer is given away.
- **Corrected text:** Do not read or show listening.title before a title question; and change the rain script's title to "Saturday by the River" so it is not the key.

### english6.plan.order

Sample draw: Put these lines of a composition plan in the right order. A Introduction: the sky grew dark after lunch B Body: we waited in the classroom C Body: heavy rain flooded the road D Conclusion: Father fetched us and we got home safely. Options: D, B, C, A / A, C, B, D / A, B, C, D / D, A, C, B. Key: A, C, B, D.

- **Fix:** One wrong order swaps the two Body lines, and in the Lake Nakuru plan (flamingos, then rhinos) nothing says which came first, so that "wrong" order is just as good a plan.
- **Corrected text:** Build the swapped option only from the Introduction/Body or Body/Conclusion pair (i = 0 or 2, never 1), so the two Body lines are never the only change.

### english6.describe.choose

Sample draw: Which describes the market best? Options: a busy, noisy market smelling of mangoes / a market where people shout busily and noisily / a good market / a nice market. Key: a busy, noisy market smelling of mangoes.

- **Fix:** "The library was very colourful" is good English, so the wrong option "colourful" is defensible; and the market item's reason names "ripe", which is not in the keyed answer.
- **Corrected text:** Library item: "Which word completes 'The library was very ___. Nobody made a sound.'" (key quiet; wrongs quietly, colourful, nice). Market reason: "Busy, noisy and smelling of mangoes tell how the market looks, sounds and smells."

### english6.describe.spot

Sample draw: Fatuma wrote four sentences describing people, things and places. One of them has a mistake. Key: Step 2.

- **Fix:** Same pool as english6.describe.choose: "The library was very colourful" can be shown as the mistake though it is correct English.
- **Corrected text:** As english6.describe.choose: add "Nobody made a sound." after the library sentence.

## Keep as written

`english6.listen.main`, `english6.listen.detail`, `english6.plan.idea`, `english6.visual.predict`, `english6.visual.judge`, `english6.work.choose`, `english6.work.spot`, `english6.cues.use`, `english6.cues.judge`

## Across the families

- No keyed answer was wrong. The listening families need audio (needsAudio) and are not yet shown anywhere in the app; a Kenyan English teacher should hear the scripts read aloud before they go on.

## How to sign off

The sheet `docs/qa/blind-review/english-g6-sign-off.xlsx` has one row per family with the blind verdict, the reason and the corrected text. Fill **Decision** (OK, Change or Drop) and **Comment** yourself. The Decision column is the same one apply-question-review.mjs reads; for this subject the OK ids go into its signed list. The blind verdict column is never read by any script.
