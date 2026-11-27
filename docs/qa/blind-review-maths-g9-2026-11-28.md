# Blind review, Mathematics Grade 9 (2026-11-28)

Reviewer: Claude (blind pass, 28 Nov 2026: one fixed-seed draw of every family solved in Python before its key was read, then 40 random draws per family checked by script for a wrong option equal in value to the key, a wrong option that is a true equation (equation_check.js from qa/builder-fixes), computer floats, unit symbols used as words, the Whitestar audience rule and where the false step sits; no author notes read first; no paid calls). All 209 Grade 9 Mathematics families tagged to Grade 9 outcomes (g9.*; the two g9.construct.* families tagged to Grade 8 are in the Grade 8 review). None had a blind review. Families are judged as they are on main; where qa/builder-fixes already mends the problem the note says "fixed by builder-fixes".

Nothing here is signed off. Every family stays a draft, off for children, until a teacher marks it OK. A blind verdict only says where to look first.

## Counts

| Verdict | Families |
|---|---|
| Keep as written | 198 |
| Fix (corrected text below) | 11 |
| Drop | 0 |
| **Reviewed** | **209** |

Wrong or non-unique keys found: **0**.

## Fix

### g9.int.altitude-table

Sample draw: The table shows the altitude of four places in metres above sea level. A negative altitude means below sea level. How many metres higher is the highest place than the lowest place? Key: 810.

- **Fix:** The table is "the altitude of four places", but one row is "Kite in the air", which is not a place.
- **Corrected text:** Replace the row with a place, e.g. "Top of the school water tower" (or keep the kite and say "four places and things").

### g9.prop.machines-output

Sample draw: At a posho mill, 3 machines grind 150 kg of maize in 5 hours. All the machines work at the same rate. How many kg of maize do 4 machines grind in 6 hours? Key: 240.

- **Fix:** "How many kg of maize do 5 machines grind in 3 hours?": the unit symbol stands as a word.
- **Corrected text:** "How many kilograms of maize do 5 machines grind in 3 hours?"
- Note: fixed by builder-fixes (child_text.js writes unit symbols that stand as words in full)

### g9.mat.spot-compat

Sample draw: Asha says matrix A (order 3 × 4) and matrix B (order 4 × 3) can be added. Here is her reasoning. One step is wrong. Which one? Key: Step 3.

- **Fix:** The false step is Step 3 in every draw (40 of 40), so a child who has done it once can answer by position.
- **Corrected text:** Draw the false step at random among the steps after Step 1 (as subject_kit.js arrange() now does on qa/builder-fixes) and renumber the steps; the Maths spot builders were not changed there.

### g9.ineq.budget-max

Sample draw: Ochieng has sh 930 to spend. Each loaf of bread costs sh 65. What is the maximum number of loaves he can buy? Key: 14.

- **Fix:** "Each kg of rice costs sh 150. What is the maximum number of kg of rice he can buy?": the unit symbol stands as a word, and builder-fixes still leaves "the maximum number of kg" in some draws.
- **Corrected text:** "Each kilogram of rice costs sh 150. What is the greatest number of whole kilograms of rice he can buy?"
- Note: partly fixed by builder-fixes

### g9.ineq.steps-pickup-load

Sample draw: A pickup can carry at most 1,500 kg altogether. The driver and tools have a mass of 150 kg. Each sack of maize has a mass of 60 kg. Key: 1350 / 22 / 30.

- **Fix:** Part 3 asks "How many kg of spare room are left?": the unit symbol stands as a word.
- **Corrected text:** "How many kilograms of spare room are left?"
- Note: fixed by builder-fixes (child_text.js writes unit symbols that stand as words in full)

### g9.speed.meet-on-road

Sample draw: A bus leaves Nairobi for Nyeri at 50 km/h. At the same moment a matatu leaves Nyeri for Nairobi at 100 km/h on the same road. The road is 150 km long. The two vehicles meet on the way. Key: 150 / 1 / 50.

- **Fix:** Part 1 asks "How many km closer do they get to each other every hour?": the unit symbol stands as a word.
- **Corrected text:** "How many kilometres closer do they get to each other every hour?"
- Note: fixed by builder-fixes (child_text.js writes unit symbols that stand as words in full)

### g9.speed.velocity-two-legs

Sample draw: Wanjiru rides a boda boda 5 km due east and then 12 km due north. The whole ride takes 2.5 hours. Find the size of her average velocity for the ride, in km/h. Key: 5.2.

- **Fix:** "Muthoni rides a boda boda 8 km due east and then 15 km due north. The whole ride takes 5 hours" gives 3.4 km/h, walking pace; the story does not fit the numbers.
- **Corrected text:** Make it a walk: "Muthoni walks 8 km due east and then 15 km due north. The whole walk takes 5 hours. Find the size of her average velocity for the walk, in km/h."

### g9.approx.error-table

Sample draw: A shopkeeper measures the mass of three items. The table shows the true mass and the measured mass of each. Which measurement has the greatest percentage error? Options: Bag of sugar / Packet of salt / Sack of maize. Key: Bag of sugar.

- **Fix:** Masses are drawn without regard to the item ("Packet of salt" 90 kg, "Tin of cooking fat" 50 kg, "Bag of sugar" 2 kg measured as 1 kg), and some errors are 80-100%, which no shopkeeper's scale makes; the percentage-error idea is lost in nonsense.
- **Corrected text:** Tie each mass to its item (packet of salt 1 or 2 kg, bag of sugar 2 kg, tin of cooking fat 5 or 10 kg, sack of maize 90 kg) and keep each error within 1-10% of the true mass, e.g. salt 2 kg read as 2.2 kg (10%), sugar 2 kg read as 1.9 kg (5%), maize 90 kg read as 91 kg (about 1%).

### g9.bearings.turn-clockwise

Sample draw: A hiker sets off on a bearing of 070°. It turns clockwise through 170° and goes on. What is its new bearing? Key: 240.

- **Fix:** A person is called "it" ("A hiker sets off on a bearing of 090°. It turns clockwise ... What is its new bearing?"); the draws mix people (hiker, cyclist) with things (boat, motorbike) under one pronoun.
- **Corrected text:** Use the noun again: "A hiker sets off on a bearing of 090°. The hiker turns clockwise through 100° and goes on. What is the hiker's new bearing?" (and the same for cyclist, boat, motorbike).

### g9.bearings.distance-from-start

Sample draw: A drone goes 8 km on a bearing of 270°. Then it goes 15 km on a bearing of 000°. How far is it from where it started, in km? Key: 17.

- **Fix:** "A hiker goes 12 km on a bearing of 180°. Then it goes 16 km ...": a person is called "it".
- **Corrected text:** "A hiker walks 12 km on a bearing of 180°. Then the hiker walks 16 km on a bearing of 270°. How far is the hiker from the start, in km?"

### g9.enlarge.then-translate

Sample draw: The point A is at (−4, 3). It is enlarged with the origin as centre of enlargement and scale factor 3. This gives A'. Then A' is translated 1 units left and 4 units down to give A''. Key: -12 / 9 / -13 / 5.

- **Fix:** About a third of the draws say "translated 5 units right and 1 units down".
- **Corrected text:** Write "1 unit" when the number is 1: "translated 5 units right and 1 unit down".

## Keep as written

`g9.approx.percent-error`, `g9.approx.greatest-error`, `g9.approx.estimate-product`, `g9.approx.better-measure`, `g9.speed.acceleration`, `g9.speed.convert-kmh`, `g9.speed.average`, `g9.speed.velocity-out-back`, `g9.speed.velocity-direction`, `g9.prob.with-replacement`, `g9.prob.without-replacement`, `g9.prob.replace-or-not`, `g9.int.lift-basement`, `g9.int.overdraft-shop`, `g9.int.spot-minus-negative`, `g9.int.why-order`, `g9.int.steps-brackets`, `g9.cubes.spot-negative`, `g9.cubes.steps-decimal`, `g9.cubes.which-cube`, `g9.cubes.table-read`, `g9.cubes.table-scale`, `g9.cubes.factor-steps`, `g9.cubes.factor-spot`, `g9.cubes.smallest-multiplier`, `g9.cubes.root-table-read`, `g9.cubes.root-table-scale`, `g9.cubes.tank-litres`, `g9.cubes.carton-pack`, `g9.cubes.double-edge-why`, `g9.cubes.box-edge`, `g9.ind.growth-power`, `g9.ind.zero-why`, `g9.ind.table-powers`, `g9.ind.find-index`, `g9.ind.spot-laws`, `g9.ind.why-add-bases`, `g9.ind.rope-pieces`, `g9.log.spot-laws`, `g9.log.table-pattern`, `g9.log.tremor-scale`, `g9.log.given-values`, `g9.prop.three-way-share`, `g9.prop.spot-two-share`, `g9.prop.table-share`, `g9.prop.chain-ratio`, `g9.prop.why-chain`, `g9.prop.spot-compound`, `g9.prop.table-workers`, `g9.var.table-type`, `g9.var.steps-inverse`, `g9.work.tap-and-leak`, `g9.work.leftover-steps`, `g9.work.why-average`, `g9.mat.table-position`, `g9.mat.add-why`, `g9.mat.compat-table`, `g9.mat.spot-subtract`, `g9.mat.solve-unknown`, `g9.line.road-percent`, `g9.line.roof-table`, `g9.line.drain-negative`, `g9.line.spot-gradient`, `g9.line.steps-two-points`, `g9.line.why-eq`, `g9.line.fare-fixed-charge`, `g9.line.spot-point-gradient`, `g9.line.steps-rearrange`, `g9.line.spot-rearrange`, `g9.line.steps-intercepts`, `g9.line.tank-meets-axis`, `g9.line.why-intercept`, `g9.ineq.spot-negative-divide`, `g9.ineq.why-reverse`, `g9.ineq.number-line-words`, `g9.ineq.why-circle`, `g9.ineq.region-graph`, `g9.ineq.why-boundary`, `g9.ineq.at-least-tickets`, `g9.area.hexagon-slab`, `g9.area.pentagon-plot`, `g9.area.pentagon-spot`, `g9.area.centre-angle-why`, `g9.area.prism-doorstop`, `g9.area.prism-trough`, `g9.area.pyramid-slant`, `g9.area.pyramid-spot`, `g9.area.pyramid-roof`, `g9.area.sector-light`, `g9.area.sector-angle`, `g9.area.segment-bed`, `g9.area.cone-top`, `g9.area.cone-spot`, `g9.area.sphere-tank-paint`, `g9.area.hemisphere-dome`, `g9.vol.prism-trough`, `g9.vol.prism-pool`, `g9.vol.prism-spot`, `g9.vol.pyramid-third`, `g9.vol.pyramid-height`, `g9.vol.cone-sand`, `g9.vol.bucket-frustum`, `g9.vol.frustum-scale`, `g9.vol.hemisphere-bowl`, `g9.vol.sphere-recast`, `g9.density.lorry-weighbridge`, `g9.density.load-table`, `g9.density.weight-newtons`, `g9.density.weight-moon`, `g9.density.find-volume`, `g9.density.convert-units`, `g9.density.iron-block`, `g9.density.sample-table`, `g9.density.float-sink-why`, `g9.density.ice-volume`, `g9.density.liquid-mix`, `g9.density.stone-cylinder`, `g9.speed.stage-table`, `g9.speed.journey-table`, `g9.speed.there-and-back-spot`, `g9.speed.whole-journey-stop`, `g9.speed.accel-table`, `g9.speed.accel-graph`, `g9.speed.distance-from-graph`, `g9.speed.brake-time`, `g9.speed.longitude-minutes`, `g9.speed.local-time-options`, `g9.speed.find-longitude`, `g9.speed.longitude-spot`, `g9.speed.flight-local-arrival`, `g9.money.bureau-sell`, `g9.money.bureau-trip`, `g9.money.rate-board`, `g9.money.cross-ush`, `g9.money.duty-rate`, `g9.money.duty-shipment`, `g9.money.duty-excise-vat-steps`, `g9.money.excise-per-litre`, `g9.money.excise-find-factory`, `g9.money.layered-tax-spot`, `g9.money.vat-find-price`, `g9.money.vat-receipt`, `g9.money.vat-base-why`, `g9.approx.upper-bound-area`, `g9.approx.estimate-then-check`, `g9.money.rate-graph`, `g9.density.mass-volume-graph`, `g9.vol.sphere-double-why`, `g9.graphs.parallel-table-pick`, `g9.graphs.parallel-find-k`, `g9.graphs.perpendicular-c`, `g9.graphs.perpendicular-why-opposite`, `g9.graphs.perpendicular-spot`, `g9.graphs.fare-rate`, `g9.graphs.tariff-fixed`, `g9.graphs.tariff-cross`, `g9.bearings.back-bearing-spot`, `g9.bearings.isosceles-legs`, `g9.bearings.which-direction`, `g9.elevation.eye-height-45`, `g9.depression.equals-elevation-why`, `g9.depression.two-canoes`, `g9.similar.table-missing-side`, `g9.similar.rectangles-added-length`, `g9.similar.pole-and-tree`, `g9.similar.missing-side-spot`, `g9.enlarge.find-centre`, `g9.scalefactor.area-photo`, `g9.scalefactor.volume-tank`, `g9.scalefactor.paint-tins`, `g9.scalefactor.doubling-box-why`, `g9.scalefactor.similar-cartons-table`, `g9.trig.which-fraction`, `g9.trig.find-side-spot`, `g9.trig.table-ladder-sine`, `g9.trig.table-find-angle`, `g9.trig.table-ramp-steps`, `g9.trig.building-elevation-depression`, `g9.trig.which-ratio-ramp`, `g9.trig.tower-height-spot`, `g9.data.modal-class-table`, `g9.data.modal-gap-graph`, `g9.data.mean-from-table`, `g9.data.mean-spot`, `g9.data.mean-why-weighted`, `g9.data.median-interpolate`, `g9.data.cumulative-graph-between`, `g9.prob.raffle-either`, `g9.prob.football-netball-why`, `g9.prob.way-to-school-table`, `g9.prob.neither-road-spot`, `g9.prob.late-matatu-independent`, `g9.prob.coin-and-spinner`, `g9.prob.tree-table-one-grows`, `g9.prob.tree-without-replacement`, `g9.prob.least-likely-table`, `g9.graphs.water-bill-line`, `g9.prob.seeds-expected`

## Across the families

- Keys: all 209 fixed-seed draws were solved independently and all 209 agreed with the key, including the table-reading trigonometry, longitude and time, layered import taxes and grouped-data medians. No draw in 40 per family had a wrong option equal in value to the key or a wrong option that is a true equation.
- Grade 9 find-the-mistake families move the false step from draw to draw (only g9.mat.spot-compat keeps it last). Across Grades 7-9 every working carries the mistake forward, so a later line is often false too ("Step 4: The cube root is 1000"), while several Grade 9 questions say "One step is wrong". The marking (workingTruth) counts only the first mistake, which is fair, but the question should say so: "Which step has the first mistake?" (one wording change in the spot builders).
- Four families show a unit symbol as a word in a part prompt ("How many kg of spare room", "How many km closer"); builder-fixes writes three of them in full but still leaves "the maximum number of kg of rice" in g9.ineq.budget-max.
- Contexts are Kenyan and fit a fee-paying school (forex bureaus, import duty, excise and VAT, Rift Valley tremors, Limuru road signs, flights to Dubai). No hungry or deprived child anywhere. Two contexts do not fit their numbers: a boda boda doing 35 km in 5 hours, and a 90 kg packet of salt.

## How to sign off

The sheet `docs/qa/blind-review/maths-g9-sign-off.xlsx` has one row per family with the blind verdict, the reason and the corrected text. Fill **Decision** (OK, Change or Drop) and **Comment** yourself. `node scripts/apply-question-review.mjs <sheet>` then switches on only the rows you marked OK. The blind verdict column is never read by any script.
