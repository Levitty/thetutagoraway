# Blind review, Mathematics Grade 2 (2026-11-28)

Reviewer: Claude (blind pass, 28 Nov 2026: one fixed-seed draw of every family solved in Python before its key was read, then 40 random draws per family checked by script for a wrong option equal in value to the key, computer floats, unit symbols used as words and the Whitestar audience rule, and up to 6 more draws read where a story could break; no author notes read first; no paid calls). All 31 Grade 2 Mathematics families: 13 older g2.* and 18 coverage families g2c.* (mass and lines). None had a blind review.

Nothing here is signed off. Every family stays a draft, off for children, until a teacher marks it OK. A blind verdict only says where to look first.

## Counts

| Verdict | Families |
|---|---|
| Keep as written | 30 |
| Fix (corrected text below) | 1 |
| Drop | 0 |
| **Reviewed** | **31** |

Wrong or non-unique keys found: **0**.

## Fix

### g2c.mass.kg.big-box

Sample draw: Makena holds a big empty basket in one hand and a 1 kg packet of rice in the other. Is the big empty basket heavier than 1 kg? Options: Yes, it is bigger / No, it is lighter than 1 kg. Key: No, it is lighter than 1 kg.

- **Fix:** "Is the big empty basket heavier than 1 kg?" keys "No", but a big woven basket can weigh more than 1 kg; the child has nothing in the question to decide from (cartons and sacks are fine).
- **Corrected text:** Drop "basket" from the items, or give the evidence: "The packet of sugar pulls her hand down more than the basket does. Is the big empty basket heavier than 1 kg?"

## Keep as written

`g2c.mass.fixed.level`, `g2c.mass.fixed.down-side`, `g2c.mass.fixed.heavier-unit`, `g2c.mass.fixed.same-units`, `g2c.mass.kg.short`, `g2c.mass.kg.same-kg`, `g2c.mass.kg.sold-by`, `g2c.mass.inkg.read`, `g2c.mass.inkg.heaviest`, `g2c.lines.straight.slanting`, `g2c.lines.straight.zigzag`, `g2c.lines.straight.wobbly`, `g2c.lines.straight.ruler-slips`, `g2c.lines.curved.plate`, `g2c.lines.curved.corner`, `g2c.lines.curved.rainbow`, `g2c.lines.curved.road`, `g2.add.make-100`, `g2.sub.how-many-fewer`, `g2.counting.skip-gap`, `g2.place.tens-and-ones`, `g2.mul.rows`, `g2.mul.legs`, `g2.div.benches`, `g2.frac.half-of`, `g2.length.which-unit`, `g2.cap.buckets-fill`, `g2.time.weeks-days`, `g2.money.two-things`, `g2.shapes.tile-pattern`

## Across the families

- Keys: all 31 fixed-seed draws were solved independently and all agreed with the key; no draw in 40 had a wrong option equal to the key.
- The g2c mass families teach balance and the kilogram well (fewer heavier units, same-size units, 1 kg of cotton wool). One asks a child to judge an object she cannot weigh.

## How to sign off

The sheet `docs/qa/blind-review/maths-g2-sign-off.xlsx` has one row per family with the blind verdict, the reason and the corrected text. Fill **Decision** (OK, Change or Drop) and **Comment** yourself. `node scripts/apply-question-review.mjs <sheet>` then switches on only the rows you marked OK. The blind verdict column is never read by any script.
