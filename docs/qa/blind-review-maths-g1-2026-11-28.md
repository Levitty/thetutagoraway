# Blind review, Mathematics Grade 1 (2026-11-28)

Reviewer: Claude (blind pass, 28 Nov 2026: one fixed-seed draw of every family solved in Python before its key was read, then 40 random draws per family checked by script for a wrong option equal in value to the key, computer floats, unit symbols used as words and the Whitestar audience rule, and up to 6 more draws read where a story could break; no author notes read first; no paid calls). All 15 Grade 1 Mathematics families (g1.*, none had a blind review).

Nothing here is signed off. Every family stays a draft, off for children, until a teacher marks it OK. A blind verdict only says where to look first.

## Counts

| Verdict | Families |
|---|---|
| Keep as written | 11 |
| Fix (corrected text below) | 4 |
| Drop | 0 |
| **Reviewed** | **15** |

Wrong or non-unique keys found: **0**.

## Fix

### g1.length.longest-of-three

Sample draw: An exercise book is 22 cm. A shoe is 20 cm. A pencil is 15 cm. Which is the longest? Options: exercise book / shoe / pencil. Key: exercise book.

- **Fix:** Lengths are given in "cm" ("A ruler is 30 cm") to Grade 1, where length is measured with non-standard units, and "is 30 cm" leaves out "long".
- **Corrected text:** Use non-standard units: "A ruler is 6 hand spans long. A spoon is 4 hand spans long. A rubber is 1 hand span long. Which is the longest?" (or write "centimetres" in full).

### g1.cap.holds-more

Sample draw: A kettle holds 5 cups. A teapot holds 7 cups. Which holds more? Options: kettle / teapot / same. Key: teapot.

- **Fix:** When the two hold the same, the question still asks "Which holds less?" and the right option is the bare word "same", which does not answer "which"; 2 of 6 draws were equal.
- **Corrected text:** Make the option "They hold the same" and, for equal draws, ask "Which holds more, or do they hold the same?"

### g1.time.hours-to-wait

Sample draw: Break is at 9 o'clock. It is 8 o'clock now. How many hours until break, Cherono? Key: 1.

- **Fix:** Break is drawn at 4, 5, 6, 8 or 9 o'clock ("Break is at 6 o'clock. It is 5 o'clock now"), which is not a school break time, and the child's name is tacked on at the end ("How many hours until break, Musa?").
- **Corrected text:** Use school times: "Break is at 10 o'clock. It is 8 o'clock now. How many hours until break?" (break 10 or 11, lunch 12 or 1, home time 3 or 4), with the name at the start if wanted: "Musa looks at the clock."

### g1.lines.curved-edge

Sample draw: Which one has a curved edge: coin, book, window? Options: coin / book / window. Key: coin.

- **Fix:** "Which one has a curved edge: plate, table top, ruler?" Many table tops are round, so "table top" can also be right.
- **Corrected text:** Replace "table top" with an object that is never round: "Which one has a curved edge: plate, book, ruler?"

## Keep as written

`g1.add.got-more`, `g1.add.how-many-more`, `g1.sub.gave-away`, `g1.sub.how-many-ate`, `g1.counting.ten-more`, `g1.prenumber.skip-gap`, `g1.prenumber.bead-pattern`, `g1.mass.lightest-chain`, `g1.time.days-ahead`, `g1.money.mixed-coins`, `g1.shapes.which-shape`

## Across the families

- Keys: all 15 fixed-seed draws were solved independently and all agreed with the key; no draw in 40 had a wrong option equal to the key.
- The language is short and fits Grade 1. The fixes are a story that does not fit school (break at 4, 5 or 6 o'clock), an option word ("same") that does not answer the question, a round table top offered as having no curved edge, and lengths in "cm" for a grade that measures with hand spans and sticks.

## How to sign off

The sheet `docs/qa/blind-review/maths-g1-sign-off.xlsx` has one row per family with the blind verdict, the reason and the corrected text. Fill **Decision** (OK, Change or Drop) and **Comment** yourself. `node scripts/apply-question-review.mjs <sheet>` then switches on only the rows you marked OK. The blind verdict column is never read by any script.
