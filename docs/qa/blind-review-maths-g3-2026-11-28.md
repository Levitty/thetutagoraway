# Blind review, Mathematics Grade 3 (2026-11-28)

Reviewer: Claude (blind pass, 28 Nov 2026: one fixed-seed draw of every family solved in Python before its key was read, then 40 random draws per family checked by script for a wrong option equal in value to the key, computer floats, unit symbols used as words and the Whitestar audience rule, and up to 6 more draws read where a story could break; no author notes read first; no paid calls). All 25 Grade 3 Mathematics families: 14 older g3.* and 11 coverage families g3c.* (mass). None had a blind review.

Nothing here is signed off. Every family stays a draft, off for children, until a teacher marks it OK. A blind verdict only says where to look first.

## Counts

| Verdict | Families |
|---|---|
| Keep as written | 24 |
| Fix (corrected text below) | 1 |
| Drop | 0 |
| **Reviewed** | **25** |

Wrong or non-unique keys found: **0**.

## Fix

### g3c.mass.kg.level

Sample draw: Mwangi has a bag of 4 cabbages. He puts 1 kg masses in the other pan. With 3 masses on, the masses' pan drops. He takes one off and the beam is level. What is the mass of the bag in kilograms? Key: 2.

- **Fix:** The count and the mass are drawn separately, so a bag of 3 potatoes weighs 6 kg and a bag of 9 cabbages weighs 4 kg; a Grade 3 child who knows potatoes and cabbages sees a wrong story.
- **Corrected text:** Tie the count to the mass: about 6 potatoes or 1 cabbage to each kilogram (e.g. "a bag of 24 potatoes ... 4 kg", "a bag of 5 cabbages ... 5 kg"), or leave the count out: "Omondi has a bag of potatoes."

## Keep as written

`g3c.mass.kg.up-side`, `g3c.mass.kg.big-small`, `g3c.mass.add.shopping`, `g3c.mass.add.basket`, `g3c.mass.sub.heavier`, `g3c.mass.sub.left`, `g3c.mass.sub.lighter`, `g3c.mass.est.sensible`, `g3c.mass.est.five`, `g3c.mass.est.close`, `g3.count.build-number`, `g3.count.greatest-of-three`, `g3.add.two-days`, `g3.sub.trip`, `g3.mul.shelves`, `g3.mul.buy-many`, `g3.div.rope-pieces`, `g3.frac.biggest-piece`, `g3.length.cut-rope`, `g3.cap.pour-buckets`, `g3.time.weeks-and-days`, `g3.money.bread-and-milk`, `g3.position.turn`, `g3.shapes.name-by-count`

## Across the families

- Keys: all 25 fixed-seed draws were solved independently and all agreed with the key; no draw in 40 had a wrong option equal to the key.
- Kenyan contexts throughout (posho mill, mandazi, a 50 kg sack of maize flour). One family draws the number of items and the mass apart, so 3 potatoes weigh 6 kg.

## How to sign off

The sheet `docs/qa/blind-review/maths-g3-sign-off.xlsx` has one row per family with the blind verdict, the reason and the corrected text. Fill **Decision** (OK, Change or Drop) and **Comment** yourself. `node scripts/apply-question-review.mjs <sheet>` then switches on only the rows you marked OK. The blind verdict column is never read by any script.
