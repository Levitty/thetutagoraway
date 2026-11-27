# Blind review, Mathematics Grade 8 (2026-11-28)

Reviewer: Claude (blind pass, 28 Nov 2026: one fixed-seed draw of every family solved in Python before its key was read, then 40 random draws per family checked by script for a wrong option equal in value to the key, a wrong option that is a true equation (equation_check.js from qa/builder-fixes), computer floats, unit symbols used as words, the Whitestar audience rule and where the false step sits; no author notes read first; no paid calls). All 178 Grade 8 Mathematics families: 141 g8.*, 35 coverage families g8c.* and the 2 g9.construct.* families tagged to Grade 8 outcomes (none had a blind review). Families are judged as they are on main; where qa/builder-fixes already mends the problem the note says "fixed by builder-fixes".

Nothing here is signed off. Every family stays a draft, off for children, until a teacher marks it OK. A blind verdict only says where to look first.

## Counts

| Verdict | Families |
|---|---|
| Keep as written | 164 |
| Fix (corrected text below) | 14 |
| Drop | 0 |
| **Reviewed** | **178** |

Wrong or non-unique keys found: **0**.

## Fix

### g8.scale.ratio-map

Sample draw: On a 1 : 500,000 map of Kenya, a ruler laid from Nairobi to Nakuru reads 32 cm. Key: 500000 / 16000000 / 160.

- **Fix:** Part 1 asks "How many cm of real distance does 1 cm on the map stand for?": the unit symbol stands as a word.
- **Corrected text:** "How many centimetres of real distance does 1 cm on the map stand for?"
- Note: fixed by builder-fixes (child_text.js writes unit symbols that stand as words in full)

### g8.surface.cylinder-tin

Sample draw: A closed paint tin has a circular top and bottom of radius 7 cm, and stands 15 cm tall. How much metal covers the whole outside, in cm²? (Use π = 22/7). Key: 968.

- **Fix:** Some draws call a cylinder of radius 7 cm and height 15 cm a "drum"; a drum is far bigger than that.
- **Corrected text:** Use "tin" (tin of cooking fat, paint tin) for radius 7 cm or 14 cm, and keep "drum" only with a radius of 28 cm or more and a height of 80 cm or more.

### g9.construct.circum-centre

Sample draw: To draw a circle through all three corners of a triangle with sides 12 cm and 10 cm and a third side, you bisect two sides at right angles and use the point where those lines meet as the centre. Why does this work? Options: Any point on the bisector is equally far from both ends / Perpendicular bisectors always pass through a corner / They make every angle of the triangle equal / They are used to give the area of the triangle. Key: Any point on the bisector is equally far from both ends.

- **Fix:** "a triangle with sides 9 cm and 5 cm and a third side" is clumsy and the lengths play no part.
- **Corrected text:** "To draw a circle through all three corners of triangle ABC, you bisect two of its sides at right angles and use the point where the two bisectors meet as the centre. Why does this work?"

### g8.int.distance-spot

Sample draw: Fatuma works out by how many degrees the temperature rises from −3 °C to 7 °C. Which step has the mistake? Key: Step 3.

- **Fix:** The false step is Step 3 in every draw (40 of 40), so a child who has done it once can answer by position.
- **Corrected text:** Draw the false step at random among the steps after Step 1 (as subject_kit.js arrange() now does on qa/builder-fixes) and renumber the steps; the Maths spot builders were not changed there.

### g8.frac.divide-first-spot

Sample draw: Otieno works out 3/4 − 1/3 ÷ 4/3. Which step has the mistake? Key: Step 1.

- **Fix:** The false step is Step 1 in every draw (40 of 40), so a child who has done it once can answer by position.
- **Corrected text:** Draw the false step at random among the steps after Step 1 (as subject_kit.js arrange() now does on qa/builder-fixes) and renumber the steps; the Maths spot builders were not changed there.

### g8.dec.point-spot

Sample draw: Barasa works out 7.4 + 2.7 × 3.8. Which step has the mistake? Key: Step 2.

- **Fix:** The false step is Step 2 in every draw (40 of 40), so a child who has done it once can answer by position.
- **Corrected text:** Draw the false step at random among the steps after Step 1 (as subject_kit.js arrange() now does on qa/builder-fixes) and renumber the steps; the Maths spot builders were not changed there.

### g8.dec.sf-spot

Sample draw: Muthoni writes the sh 75,000 raised at a harambee in standard form. Which step has the mistake? Key: Step 2.

- **Fix:** The false step is Step 2 in every draw (40 of 40), so a child who has done it once can answer by position.
- **Corrected text:** Draw the false step at random among the steps after Step 1 (as subject_kit.js arrange() now does on qa/builder-fixes) and renumber the steps; the Maths spot builders were not changed there.

### g8.rates.boda-same-rate

Sample draw: Omondi rides a boda boda for 2.5 hours and covers 150 km. At the same rate, how many km does he cover in 4 hours? Key: 240.

- **Fix:** "At the same rate, how many km does he cover in 6 hours?": the unit symbol stands as a word.
- **Corrected text:** "At the same rate, how many kilometres does he cover in 6 hours?"
- Note: fixed by builder-fixes (child_text.js writes unit symbols that stand as words in full)

### g8.rates.sugar-table

Sample draw: Three shops sell the same sugar in different packs. The table shows each pack. Which shop sells sugar at the lowest price per kg? Options: Shop A / Shop B / Shop C. Key: Shop A.

- **Fix:** "Which shop sells sugar at the lowest price per kg?": the unit symbol stands as a word, and builder-fixes does not change "per kg".
- **Corrected text:** "Which shop sells sugar at the lowest price for each kilogram?"

### g8.fact.hcf-spot

Sample draw: Mugambi factorises 36x + 27 completely. Which step has the mistake? Key: Step 1.

- **Fix:** The false step is Step 1 in every draw (40 of 40), so a child who has done it once can answer by position.
- **Corrected text:** Draw the false step at random among the steps after Step 1 (as subject_kit.js arrange() now does on qa/builder-fixes) and renumber the steps; the Maths spot builders were not changed there.

### g8.algfrac.divide-top-spot

Sample draw: Nyambura simplifies the algebraic fraction (6x + 12)/2. Which step has the mistake? Key: Step 3.

- **Fix:** The false step is Step 3 in every draw (40 of 40), so a child who has done it once can answer by position.
- **Corrected text:** Draw the false step at random among the steps after Step 1 (as subject_kit.js arrange() now does on qa/builder-fixes) and renumber the steps; the Maths spot builders were not changed there.

### g8.eq.form-sign-spot

Sample draw: Two bags of maize weigh 42 kg together. The big bag is 10 kg heavier than the small bag. Karimi forms two equations and solves them. Which step has the mistake? Key: Step 3.

- **Fix:** The false step is Step 3 in every draw (40 of 40), so a child who has done it once can answer by position.
- **Corrected text:** Draw the false step at random among the steps after Step 1 (as subject_kit.js arrange() now does on qa/builder-fixes) and renumber the steps; the Maths spot builders were not changed there.

### g8.eq.substitute-spot

Sample draw: Asha solves y = 2x + 3 and 3x + y = 18 by substitution. Which step has the mistake? Key: Step 4.

- **Fix:** The false step is Step 4 in every draw (40 of 40), so a child who has done it once can answer by position.
- **Corrected text:** Draw the false step at random among the steps after Step 1 (as subject_kit.js arrange() now does on qa/builder-fixes) and renumber the steps; the Maths spot builders were not changed there.

### g8c.data.mean-missing-value

Sample draw: The mean number of eggs a hen laid in 5 days was 14. In 4 of the days it laid 11, 9, 9, 14 eggs. How many eggs did it lay on the other day, for Otieno's farm? Key: 27.

- **Fix:** "The mean number of eggs a hen laid in 4 days was 29. In 3 of the days it laid 35, 23, 37 eggs" is impossible: a hen lays at most one egg a day. The tail "for Wanjiru's farm?" is tacked on.
- **Corrected text:** "The hens on Wanjiru's farm laid a mean of 29 eggs a day over 4 days. On 3 of the days they laid 35, 23 and 37 eggs. How many eggs did they lay on the fourth day?"

## Keep as written

`g8.scale.real-length`, `g8.scale.on-paper`, `g8.graphs.table-complete`, `g8.graphs.fare-graph`, `g8.graphs.meet`, `g8.prob.tree-two-stage`, `g9.construct.polygon-angle`, `g8.int.lift-floors`, `g8.int.order-why`, `g8.int.balance-table`, `g8.int.mountain-rate`, `g8.int.borehole-steps`, `g8.frac.shamba-share`, `g8.frac.tank-steps`, `g8.frac.day-table`, `g8.dec.recurring-why`, `g8.dec.recurring-steps`, `g8.dec.cloth-profit`, `g8.dec.sf-product-steps`, `g8.sq.table-shift`, `g8.sq.root-table-shift`, `g8.sq.between-why`, `g8.sq.tiles-cost`, `g8.rates.pump-steps`, `g8.ratio.class-table`, `g8.ratio.mix-why`, `g8.ratio.rope-units`, `g8.ratio.three-way-share`, `g8.ratio.one-part-known`, `g8.ratio.increase-flour`, `g8.ratio.decrease-rent`, `g8.ratio.fare-steps`, `g8.ratio.increase-why`, `g8.pct.fare-change`, `g8.pct.before-change`, `g8.pct.enrolment-table`, `g8.prop.workers-days`, `g8.prop.which-inverse`, `g8.prop.wall-table`, `g8.fact.fully-outside`, `g8.fact.rectangle-steps`, `g8.algfrac.add-why`, `g8.algfrac.shamba-solve`, `g8.subst.boda-fare`, `g8.subst.negative-steps`, `g8.subst.sign-why`, `g8.eq.form-prices`, `g8.eq.eliminate-steps`, `g8.eq.museum-tickets`, `g8.eq.coins`, `g8.eq.hens-goats-steps`, `g8.eq.eliminate-why`, `g8.circ.wheel-distance`, `g8.circ.radius-slip`, `g8.circ.track-laps`, `g8.arc.flowerbed`, `g8.arc.minute-hand`, `g8.arc.table-angles`, `g8.arc.spot-fraction`, `g8.sector.fence`, `g8.sector.semicircle-radius`, `g8.area.path-round-field`, `g8.area.arched-window`, `g8.area.double-radius`, `g8.sector.sprinkler-area`, `g8.sector.find-angle`, `g8.sector.fraction-why`, `g8.surface.carton-table`, `g8.surface.classroom-paint`, `g8.surface.spot-cuboid`, `g8.surface.open-water-tank`, `g8.surface.tin-label`, `g8.prism.tent`, `g8.prism.table-faces`, `g8.prism.spot-working`, `g8.grid.count-squares`, `g8.grid.scaled-plot`, `g8.grid.compare-fields`, `g8.money.compound-two-years`, `g8.money.compound-steps`, `g8.money.compound-why`, `g8.money.depreciate-motorcycle`, `g8.money.depreciate-table`, `g8.money.depreciate-why`, `g8.money.hp-extra`, `g8.money.hp-plans`, `g8.construct.ray-parts`, `g8.construct.divide-fence`, `g8.construct.parallel-why`, `g8.construct.circle-right-triangle`, `g8.construct.which-centre-lines`, `g8.graphs.shop-point`, `g8.graphs.rectangle-corners`, `g8.graphs.table-pattern`, `g8.graphs.spot-negative-x`, `g8.graphs.scale-why`, `g8.graphs.scale-number`, `g8.graphs.scale-choose`, `g8.graphs.hall-hire-graph`, `g8.graphs.table-meet`, `g8.graphs.cross-why`, `g8.scale.plan-table`, `g8.scale.ratio-to-km`, `g8.scale.spot-ratio`, `g8.scale.more-detail-why`, `g8.scale.find-scale-route`, `g8.scale.two-legs`, `g8.scale.shamba-area`, `g8.solids.edges-euler`, `g8.solids.cylinder-net`, `g8.solids.cube-net-yes-no`, `g8.solids.cylinder-net-steps`, `g8.solids.tray-volume`, `g8.solids.double-edge-why`, `g8.solids.ant-two-faces`, `g8.solids.beetle-tin`, `g8.data.bar-top-two`, `g8.data.line-biggest-rise`, `g8.data.table-bar-squares`, `g8.data.which-graph-why`, `g8.data.table-mean`, `g8.data.table-median`, `g8.data.new-mean`, `g8.data.seven-days`, `g8.data.which-average-why`, `g8.prob.bottle-top-table`, `g8.prob.spinner-expected`, `g8.prob.expected-times`, `g8.prob.more-tosses-why`, `g8c.int.number-line-lift`, `g8c.dec.recurring-to-fraction` (On main it is right. On qa/builder-fixes "0.59595959..." becomes "0.59..." (see notes).), `g8c.dec.significant-figures`, `g8c.dec.to-standard-form` (On main it is right. On qa/builder-fixes it breaks: child_text.js turns 0.0000047 m into "0 m" (see notes); do not merge that branch before kidNumbers is narrowed.), `g8c.dec.combined-operations`, `g8c.dec.shopping-change`, `g8c.sq.root-plot`, `g8c.sq.square-decimal`, `g8c.rate.per-unit`, `g8c.ratio.compare-two`, `g8c.pct.change-amount`, `g8c.pct.which-method`, `g8c.prop.direct-or-inverse`, `g8c.eq.eliminate-subtract`, `g8c.eq.eliminate-add`, `g8c.data.line-difference`, `g8c.data.line-fall`, `g8c.data.mean-of-scores`, `g8c.data.median-of-list`, `g8c.data.median-spot-reason`, `g8c.prob.experimental`, `g8c.prob.fraction-to-decimal`, `g8c.prob.as-percentage`, `g8c.prob.by-chance`, `g8c.graph.point-description`, `g8c.graph.point-after-moves`, `g8c.graph.boda-meet`, `g8c.scale.represent-length`, `g8c.scale.map-to-actual`, `g8c.scale.write-statement`, `g8c.scale.ratio-to-ground`, `g8c.scale.write-ratio`, `g8c.scale.statement-to-ratio`, `g8c.scale.ratio-to-statement`, `g8.money.interest-table`

## Across the families

- Keys: all 178 fixed-seed draws were solved independently and all 178 agreed with the key. No draw in 40 per family had a wrong option equal in value to the key or a wrong option that is a true equation.
- Eight of the 15 find-the-mistake families put the false step in the same place in all 40 draws (g8.eq.substitute-spot always Step 4, g8.fact.hcf-spot always Step 1). qa/builder-fixes did not change the Maths spot builders.
- REGRESSION on qa/builder-fixes, not on main: child_text.js kidNumbers() treats any number with 7 or more decimals as a float. In g8c.dec.to-standard-form it turns "0.0000047 m" into "0 m" (the question then has no right answer), and in g8c.dec.recurring-to-fraction "0.59595959..." becomes "0.59...". Any small measurement or recurring decimal with 7+ digits after the point is hit. kidNumbers should touch only numbers that are exactly a binary float of a short decimal or fraction (e.g. 26.666666666666668, 0.30000000000000004), not a number the template wrote on purpose.
- Contexts are Kenyan and fit a fee-paying school (SACCO interest, hire purchase, boda boda fares, harambee, maps of Nakuru, Eldoret and Kitale). No hungry or deprived child anywhere. One family has an impossible fact: a single hen laying 30 eggs a day.

## How to sign off

The sheet `docs/qa/blind-review/maths-g8-sign-off.xlsx` has one row per family with the blind verdict, the reason and the corrected text. Fill **Decision** (OK, Change or Drop) and **Comment** yourself. `node scripts/apply-question-review.mjs <sheet>` then switches on only the rows you marked OK. The blind verdict column is never read by any script.
