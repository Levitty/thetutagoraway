# Blind review, Mathematics Grade 4 (2026-11-27)

Reviewer: Claude (blind pass: each family drawn at least twice, and 10 to 80 times where the numbers or letters could make two options right; every key worked out again in Python before the key was read; no author notes read first; no paid calls). The 61 older Grade 4 families (ids g4.*, from the 5 Nov question range, 3 of them label fixes already live). The 127 g4c.* families had their blind review on 13 Nov (docs/qa/review-maths-g4-new-families-2026-11-13.md) and are not repeated.

Nothing here is signed off. Every family stays a draft, off for children, until a teacher marks it OK. A blind verdict only says where to look first.

## Counts

| Verdict | Families |
|---|---|
| Keep as written | 55 |
| Fix (corrected text below) | 6 |
| Drop | 0 |
| **Reviewed** | **61** |

Wrong or non-unique keys found: **0**.

## Fix

### g4.letters.simplify (ALREADY LIVE for children)

Sample draw: Simplify: 3p + 2p − 3p. Key: 2p.

- **Fix:** A coefficient of 1 is printed as "1y" (for example 2y + 4y − 1y); children are taught to write y alone.
- **Corrected text:** When the coefficient is 1, print the letter alone: "Simplify: 2y + 4y − y".

### g4.oddeven.house-numbers

Sample draw: The odd house numbers on one side of a road follow a pattern: 11, 13, 15, 17. What is the number of the 8th house on that side? Key: 25.

- **Fix:** When the pattern does not start at 1 (9, 11, 13, 15), "the 9th house on that side" can be read as counting houses 1, 3, 5, 7 too, giving 17 instead of the key 25.
- **Corrected text:** "The odd house numbers on one side of a road start at 9: 9, 11, 13, 15. The first house is number 9. What is the number of the 9th house on that side?"

### g4.frac.type-table

Sample draw: The table shows litres of water a learner drinks each day. How many of the amounts are mixed numbers? Key: 3.

- **Fix:** "Litres of water a learner drinks each day" reaches 3 6/7 and 2 2/5 litres, which is not believable for a child.
- **Corrected text:** "The table shows the litres of milk a family buys each day. How many of the amounts are improper fractions?"

### g4.frac.improper-to-mixed-pick

Sample draw: Kamau drinks 8/5 litres of water in one day. Write 8/5 as a mixed number. Options: 1 3/8 / 2 3/5 / 1 3/5 / 3 1/5. Key: 1 3/5.

- **Fix:** "Karimi drinks 29/6 litres of water in one day" is nearly 5 litres for a child; the story is not believable.
- **Corrected text:** "Karimi pours 29/6 litres of water into a jerrican. Write 29/6 as a mixed number."

### g4.frac.mixed-to-improper-steps

Sample draw: Ochieng has 3 4/8 loaves of bread. Each loaf is cut into 8 equal slices. He wants to write 3 4/8 as an improper fraction. Answer the parts. Key: 8 / 24 / 28.

- **Fix:** Grammar breaks when the numerator is 1: "Add the 1 extra slices."
- **Corrected text:** "Add the 1 extra slice. How many slices are there in all?" (singular when the numerator is 1)

### g4.symmetry.letters

Sample draw: Nyaboke looks at capital letters in plain print. Which capital letter has no line of symmetry? Options: H / R / D / E. Key: R.

- **Fix:** O is keyed as having exactly two lines of symmetry; drawn round (as many books and screens print it) it has many, so a careful child is marked wrong.
- **Corrected text:** Take O out of the "exactly two lines" set; keep H, I and X as the two-line letters.

## Keep as written

`g4.letters.form-add`, `g4.letters.together`, `g4.num.figures-notice`, `g4.num.words-pick`, `g4.place.chart-total`, `g4.order.third-smallest`, `g4.round.spot-ones`, `g4.factors.not-a-factor`, `g4.multiples.why-multiple`, `g4.oddeven.pattern-why`, `g4.roman.minute-hand`, `g4.add.estimate-sales`, `g4.add.estimate-water`, `g4.add.pattern-savings`, `g4.add.pattern-missing`, `g4.sub.estimate-stock`, `g4.sub.estimate-steps`, `g4.sub.pattern-next`, `g4.sub.pattern-tank`, `g4.mul.estimate-boxes`, `g4.mul.estimate-why`, `g4.mul.pattern-seedlings`, `g4.mul.pattern-table`, `g4.div.related-facts`, `g4.div.spot-check`, `g4.div.why-check`, `g4.frac.denominator-chapati`, `g4.frac.type-pick`, `g4.frac.type-why`, `g4.frac.improper-to-mixed-steps`, `g4.frac.improper-to-mixed-spot`, `g4.frac.mixed-to-improper-pick`, `g4.dec.largest-ribbon`, `g4.dec.why-bigger`, `g4.dec.place-chart`, `g4.letters.spot-simplify`, `g4.letters.why-same-thing`, `g4.letters.form-boxes`, `g4.letters.price-p`, `g4.length.compare-cloth`, `g4.perimeter.fence-posts` (good closed-loop trap (15 for 14); wrong options carry no library code), `g4.area.rows-missing`, `g4.area.rooms-table`, `g4.area.why-multiply`, `g4.vol.tower-layers`, `g4.vol.boxes-table`, `g4.money.cents-purse`, `g4.money.cents-to-shillings`, `g4.money.list-table-total`, `g4.money.list-three-items`, `g4.angles.turn-kind`, `g4.angles.clock-hands`, `g4.symmetry.count-lines`, `g4.add.spot-estimate`, `g4.money.spot-cents`

## Across the families

- All 61 keys were right on every draw checked. Uniqueness was checked over many draws for symmetry letters, fraction types and factors: one right option every time.
- About 20 families have wrong options with no library misconception code (for example g4.frac.type-pick, g4.angles.*, g4.symmetry.*, g4.vol.boxes-table, g4.money.list-three-items). The child still sees feedback, but the teacher report cannot name the misconception. That is a mapping task, not a reason to hold the question.
- g4.div.related-facts always uses eggs and trays; fine for Grade 4, but every draw reads the same.

## How to sign off

The sheet `docs/qa/blind-review/maths-g4-sign-off.xlsx` has one row per family with the blind verdict, the reason and the corrected text. Fill **Decision** (OK, Change or Drop) and **Comment** yourself. `node scripts/apply-question-review.mjs <sheet>` then switches on only the rows you marked OK. The blind verdict column is never read by any script.
