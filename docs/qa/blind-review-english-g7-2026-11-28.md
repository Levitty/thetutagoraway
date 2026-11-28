# Blind review, English Grade 7 (2026-11-28)

Reviewer: Claude (blind pass: every item of english_g7_a.js answered before the key; each family drawn 60 times on main with the feedback a child reads; British English and Kenyan context checked; no paid calls). A Kenyan English teacher must still confirm. The 3 Grade 7 English families added after the 13 Nov blind review (english_g7_a.js, the 19 Nov questions wave: author and setting of a class reader). The other 213 Grade 7 families were blind-reviewed on 13 Nov.

Nothing here is signed off. Every family stays a draft, off for children, until a teacher marks it OK. A blind verdict only says where to look first.

## Counts

| Verdict | Families |
|---|---|
| Keep as written | 0 |
| Fix (corrected text below) | 3 |
| Drop | 0 |
| **Reviewed** | **3** |

Wrong or non-unique keys found: **0**.

## Fix

### english7.author.who

Sample draw: The cover of a class reader says: "The Well at Kalacha, by Halima Abdi. Illustrated by Tom Mwangi. Mlima Books, Nairobi." The story begins: "My name is Guyo, and I was eleven the year the well dried up." Who is the author. Options: Halima Abdi / Mlima Books / Guyo / Tom Mwangi. Key: Halima Abdi.

- **Fix:** Every question ends with a full stop, not a question mark ("Who is the author.", "Is Chebet the author.", "Which best describes the setting."): the item text in english_g7_a.js is written that way and core.js only adds "?" to some draws. Keys and options are sound; "Tom Mwangi" and "Brian Kiprop" (illustrators) are coded as publisher, so the child reads the publisher line, which still fits.
- **Corrected text:** End each AUTHOR item with "?": "... Who is the author?", "... Who wrote the book?", "... Is Chebet the author?", "... Who wrote the story?"

### english7.setting.describe

Sample draw: A story begins: "That night, as the dhows rocked in Lamu harbour, the old man lit his lamp and began to mend his nets." Which best describes the setting. Options: the harbour where the dhows rock / Lamu harbour, at night / a forest on Mount Kenya at midday / Lamu. Key: Lamu harbour, at night.

- **Fix:** Every question ends with a full stop, not a question mark ("Who is the author.", "Is Chebet the author.", "Which best describes the setting."): the item text in english_g7_a.js is written that way and core.js only adds "?" to some draws.
- **Corrected text:** End each SETTING item with "Which best describes the setting?"

### english7.setting.clue

Sample draw: Which sentence is the best clue that a story is set at the Kenyan coast? Options: The smell of the sea and the call of the muezzin woke her in Mombasa's Old Town. / She was late for school again, so she ran all the way. / Her mother made sweet tea for the whole family. / She woke up early, washed her face and dressed quickly.. Key: The smell of the sea and the call of the muezzin woke her in Mombasa's Old Town..

- **Fix:** The wrong option "Baraka was very hungry when he came home." puts a hungry child on screen, against the Whitestar audience rule.
- **Corrected text:** Wrong option "Baraka was very tired when he came home."; its explanation "Bread, tiredness and sun could be in any time."."

## Keep as written

none

## Across the families

- No wrong key. Two families end their questions with a full stop (core.js adds the question mark only when the question word opens the string); the clue family carries a hungry-child distractor.

## How to sign off

The sheet `docs/qa/blind-review/english-g7-sign-off.xlsx` has one row per family with the blind verdict, the reason and the corrected text. Fill **Decision** (OK, Change or Drop) and **Comment** yourself. The Decision column is the same one apply-question-review.mjs reads; for this subject the OK ids go into its signed list. The blind verdict column is never read by any script.
