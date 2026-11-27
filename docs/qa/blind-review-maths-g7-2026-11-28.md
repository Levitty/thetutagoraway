# Blind review, Mathematics Grade 7 (2026-11-28)

Reviewer: Claude (blind pass, 28 Nov 2026: one fixed-seed draw of every family solved in Python before its key was read, then 40 random draws per family checked by script for a wrong option equal in value to the key, a wrong option that is a true equation (equation_check.js from qa/builder-fixes), computer floats, unit symbols used as words, the Whitestar audience rule and where the false step sits; no author notes read first; no paid calls). All 211 Grade 7 Mathematics families (g7.*, none had a blind review). Families are judged as they are on main; where qa/builder-fixes already mends the problem the note says "fixed by builder-fixes".

Nothing here is signed off. Every family stays a draft, off for children, until a teacher marks it OK. A blind verdict only says where to look first.

## Counts

| Verdict | Families |
|---|---|
| Keep as written | 190 |
| Fix (corrected text below) | 21 |
| Drop | 0 |
| **Reviewed** | **211** |

Wrong or non-unique keys found: **1**.

## Wrong or non-unique keys (read these first)

The key a child would be marked against is wrong, or a second option is also right.

### g7.construct.arc-reasons

Sample draw: When you bisect an angle with a ruler and compasses, you put the compass point on the corner of the angle and draw one arc across both arms. Why? Options: Otherwise the two arcs would be too short to meet / So that the two marks on the arms are the same distance from the corner / So that the crossing point is the same distance from each of the two marks on the arms / That point is equally far from both arms, so the line splits the angle into two equal angles. Key: So that the two marks on the arms are the same distance from the corner.

- **Fix:** The family asks why for one step of bisecting an angle and offers the reasons for the other steps as wrong options. For the "join the corner to the crossing point" step, the same-width reason ("the crossing point is the same distance from each of the two marks on the arms") is also a true reason, since it is what puts the crossing point on the bisector; the feedback calls it "a reason for a different step", which a child cannot see. The other three steps are fair.
- **Corrected text:** When the step asked is "join the corner to the crossing point", leave out the same-width reason and use a false one instead, e.g. "So that the new line is as long as the two arms".

## Fix

### g7.factors.eleven-spot

Sample draw: Kamau tests whether 1,705 is divisible by 11. Here is his working. Which step has the mistake? Key: Step 3.

- **Fix:** The number is never divisible by 11, so adding the two sums instead of taking the difference never changes the conclusion, and when the second sum is 0 (3,050: 8 + 0 = 8) the mistake does not even change the number; a child sees a correct final line. Also: The false step is Step 3 in every draw (40 of 40), so a child who has done it once can answer by position.
- **Corrected text:** Draw half the numbers divisible by 11 (e.g. 2,904: 2 + 0 = 2, 9 + 4 = 13, difference 11) so the wrong "combine by adding" leads to a wrong conclusion, and never draw an even-place sum of 0. Write Step 3 as "Add the two sums: 2 + 13 = 15" and Step 4 as "15 is not 0 or a multiple of 11, so 2,904 is not divisible by 11." Also: Draw the false step at random among the steps after Step 1 (as subject_kit.js arrange() now does on qa/builder-fixes) and renumber the steps; the Maths spot builders were not changed there.

### g7.factors.prime-factor-spot

Sample draw: Ochieng writes 252 as a product of prime factors. Here is his working. Which step has the mistake? Key: Step 3.

- **Fix:** The false step is Step 3 in every draw (40 of 40), so a child who has done it once can answer by position.
- **Corrected text:** Draw the false step at random among the steps after Step 1 (as subject_kit.js arrange() now does on qa/builder-fixes) and renumber the steps; the Maths spot builders were not changed there.

### g7.frac.div-operation

Sample draw: Otieno has 10 kg of maize flour. Each bag needs 3/4 of a kg. Which calculation gives how many bags he can make? Options: 10 − 3/4 / 3/4 ÷ 10 / 10 × 3/4 / 10 ÷ 3/4. Key: 10 ÷ 3/4.

- **Fix:** Some draws say "Each bag needs 1/2 of a kg"; the unit symbol stands as a word.
- **Corrected text:** "Each bag needs 1/2 of a kilogram."
- Note: fixed by builder-fixes (child_text.js writes unit symbols that stand as words in full)

### g7.frac.mul-land

Sample draw: Kipchoge has a shamba of 120 acres. 2/3 of the shamba is planted with maize. 1/2 of the maize land is near the river. How many acres of maize are near the river? Key: 40.

- **Fix:** One draw in 40 shows the working "2/3 of 40 = 26.666666666666668 acres", a computer float.
- **Corrected text:** Draw land sizes that are multiples of 3 (and of 12 for the second step), or write "26 2/3 acres".
- Note: fixed by builder-fixes (child_text.js writes 26 2/3)

### g7.sq.decimal-spot

Sample draw: Omondi works out the square of 0.2. Here is his working. Which step has the mistake? Key: Step 2.

- **Fix:** The false step is Step 2 in every draw (40 of 40), so a child who has done it once can answer by position.
- **Corrected text:** Draw the false step at random among the steps after Step 1 (as subject_kit.js arrange() now does on qa/builder-fixes) and renumber the steps; the Maths spot builders were not changed there.

### g7.length.spot-hm-cm

Sample draw: Muthoni changes 1.5 Hm to centimetres, in two stages. Which step has the mistake? Key: Step 2.

- **Fix:** The false step is Step 2 in every draw (40 of 40), so a child who has done it once can answer by position.
- **Corrected text:** Draw the false step at random among the steps after Step 1 (as subject_kit.js arrange() now does on qa/builder-fixes) and renumber the steps; the Maths spot builders were not changed there.

### g7.area.spot-m2-cm2

Sample draw: Kamau changes 3 m² to cm². Which step has the mistake? Key: Step 2.

- **Fix:** The false step is Step 2 in every draw (40 of 40), so a child who has done it once can answer by position.
- **Corrected text:** Draw the false step at random among the steps after Step 1 (as subject_kit.js arrange() now does on qa/builder-fixes) and renumber the steps; the Maths spot builders were not changed there.

### g7.area.spot-trapezium

Sample draw: Kamau finds the area of a trapezium. The parallel sides are 20 cm and 16 cm long, and the height is 10 cm. Which step has the mistake? Key: Step 3.

- **Fix:** The false step is Step 3 in every draw (40 of 40), so a child who has done it once can answer by position.
- **Corrected text:** Draw the false step at random among the steps after Step 1 (as subject_kit.js arrange() now does on qa/builder-fixes) and renumber the steps; the Maths spot builders were not changed there.

### g7.vol.spot-m3-cm3

Sample draw: Nyambura changes 3 m³ to cm³. Which step has the mistake? Key: Step 2.

- **Fix:** The false step is Step 2 in every draw (40 of 40), so a child who has done it once can answer by position.
- **Corrected text:** Draw the false step at random among the steps after Step 1 (as subject_kit.js arrange() now does on qa/builder-fixes) and renumber the steps; the Maths spot builders were not changed there.

### g7.speed.timetable-speed

Sample draw: A bus company prints this notice on the 24-hour clock. The bus travels at the same speed all the way. What is its speed, in km/h? Key: 75.

- **Fix:** When the minutes do not make a short decimal the working says "56 minutes = 0.9333 hours" and "Speed = 140 ÷ 0.9333 = 150 km/h", which is not exact; a child who follows it gets 150.005.
- **Corrected text:** Write the time as a fraction of an hour: "Time = 56 minutes = 56/60 hours. Speed = 140 ÷ 56/60 = 140 × 60 ÷ 56 = 150 km/h."

### g7.speed.spot-minutes-hours

Sample draw: Asha rides a bicycle 6 km in 15 minutes. She works out the speed in km/h. Which step has the mistake? Key: Step 2.

- **Fix:** The false step is Step 2 in every draw (40 of 40), so a child who has done it once can answer by position.
- **Corrected text:** Draw the false step at random among the steps after Step 1 (as subject_kit.js arrange() now does on qa/builder-fixes) and renumber the steps; the Maths spot builders were not changed there.

### g7.temp.spot-kelvin-minus

Sample draw: Karimi changes 13 °C to kelvin. Which step has the mistake? Key: Step 1.

- **Fix:** The false step is Step 1 in every draw (40 of 40), so a child who has done it once can answer by position.
- **Corrected text:** Draw the false step at random among the steps after Step 1 (as subject_kit.js arrange() now does on qa/builder-fixes) and renumber the steps; the Maths spot builders were not changed there.

### g7.money.spot-percent-profit

Sample draw: Naliaka found the percentage profit on a jacket that was bought for sh 2,000 and sold for sh 3,000. The working is below. Which step is wrong? Key: Step 3.

- **Fix:** The false step is Step 3 in every draw (40 of 40), so a child who has done it once can answer by position.
- **Corrected text:** Draw the false step at random among the steps after Step 1 (as subject_kit.js arrange() now does on qa/builder-fixes) and renumber the steps; the Maths spot builders were not changed there.

### g7.money.spot-commission-decimal

Sample draw: A land agent earns 5% commission on sales of sh 120,000. Juma works out the commission. Which step has the mistake? Key: Step 2.

- **Fix:** The false step is Step 2 in every draw (40 of 40), so a child who has done it once can answer by position.
- **Corrected text:** Draw the false step at random among the steps after Step 1 (as subject_kit.js arrange() now does on qa/builder-fixes) and renumber the steps; the Maths spot builders were not changed there.

### g7.money.shop-bill-change

Sample draw: This receipt is from a shop. Mwende pays with a sh 1,000 note. How much change does she get, in shillings? Key: 160.

- **Fix:** The receipt shows the item "milk milk" (g7_measure.js: "litre of milk".replace("litre of ", "milk ")).
- **Corrected text:** Item cells: "sugar (kg)", "bread (loaf)", "milk (litre)", "rice (kg)", i.e. replace "litre of " with "" and add the unit in brackets.

### g7.angles.transversal-reason

Sample draw: Line AB is parallel to line CD. The transversal EF crosses both. Angle x is between the parallel lines, on the same side of the transversal as the 68° angle. What is angle x, and what is the reason? Options: 68°, because alternate angles are equal / 68°, because corresponding angles are equal / 112°, because co-interior angles add up to 180° / 68°, because vertically opposite angles are equal. Key: 112°, because co-interior angles add up to 180°.

- **Fix:** In the co-interior and alternate draws the question never says where the given angle is ("on the same side of the transversal as the 52° angle"), so without a diagram a child cannot tell co-interior from corresponding; the key depends on the 52° angle also lying between the parallel lines.
- **Corrected text:** "Line AB is parallel to line CD. The transversal EF crosses both. The 52° angle is between the parallel lines, at AB, to the right of EF. Angle x is between the parallel lines, at CD, to the right of EF. What is angle x, and what is the reason?" (and "to the left of EF" for the alternate draw).

### g7.angles.polygon-spot

Sample draw: Wafula worked out each interior angle of a regular hexagon. Which step has the mistake? Key: Step 2.

- **Fix:** The false step is Step 2 in every draw (40 of 40), so a child who has done it once can answer by position.
- **Corrected text:** Draw the false step at random among the steps after Step 1 (as subject_kit.js arrange() now does on qa/builder-fixes) and renumber the steps; the Maths spot builders were not changed there.

### g7.construct.spot-plan

Sample draw: Njeri plans to construct an angle of 135° with a ruler and compasses. Which step of the plan has the mistake? Key: Step 2.

- **Fix:** The false step is Step 2 in every draw (40 of 40), so a child who has done it once can answer by position.
- **Corrected text:** Draw the false step at random among the steps after Step 1 (as subject_kit.js arrange() now does on qa/builder-fixes) and renumber the steps; the Maths spot builders were not changed there.

### g7.data.bar-top-two

Sample draw: The bar graph shows the eggs a farm collected each day, Monday to Friday. How many eggs were there on the two busiest days together? Key: 110.

- **Fix:** Some draws ask "How many kg of tomatoes were there ..."; the unit symbol stands as a word.
- **Corrected text:** "How many kilograms of tomatoes were there on the two busiest days together?"
- Note: fixed by builder-fixes (child_text.js writes unit symbols that stand as words in full)

### g7.dec.point-spot

Sample draw: Kioko worked out 3.9 × 2. Which step has the mistake? Key: Step 3.

- **Fix:** The false step is Step 3 in every draw (40 of 40), so a child who has done it once can answer by position.
- **Corrected text:** Draw the false step at random among the steps after Step 1 (as subject_kit.js arrange() now does on qa/builder-fixes) and renumber the steps; the Maths spot builders were not changed there.

## Keep as written

`g7.temp.mountain-nairobi`, `g7.temp.kelvin-drop`, `g7.temp.order-scales`, `g7.data.bar-read`, `g7.data.line-rise`, `g7.construct.halving`, `g7.construct.how-to`, `g7.whole.place-chart`, `g7.whole.words-spot`, `g7.whole.words-cheque`, `g7.whole.round-report`, `g7.whole.prime-jerseys`, `g7.whole.matatu-takings`, `g7.whole.mangoes-spot`, `g7.whole.hall-rows`, `g7.whole.odd-term-out`, `g7.whole.rule-fourth-term`, `g7.whole.sticks-rule`, `g7.factors.div-baskets`, `g7.factors.div-six-table`, `g7.factors.not-prime-why`, `g7.factors.gcd-rope`, `g7.factors.hcf-gift-boxes`, `g7.factors.lcm-matatus`, `g7.factors.lcm-product-why`, `g7.factors.lcm-three-bells`, `g7.frac.compare-books`, `g7.frac.one-piece-short`, `g7.frac.recip-cups`, `g7.frac.recip-mixed-why`, `g7.frac.div-tank-buckets`, `g7.frac.seq-tank`, `g7.frac.seq-fill-table`, `g7.frac.seq-rule`, `g7.dec.read-chart`, `g7.dec.how-many-hundredths`, `g7.dec.price-per-kg`, `g7.dec.garden-steps`, `g7.dec.ribbon-bows`, `g7.dec.beans-steps`, `g7.sq.garden-double`, `g7.sq.fraction-options`, `g7.sq.plot-side`, `g7.sq.between-roots`, `g7.sq.root-of-sum-why`, `g7.sq.root-table-sides`, `g7.expr.vendor-table`, `g7.expr.three-ages`, `g7.expr.perimeter-spot`, `g7.simplify.triangle-plot`, `g7.eq.form-books`, `g7.eq.consecutive-spot`, `g7.eq.solve-from-table`, `g7.eq.both-sides-spot`, `g7.eq.apply-ages`, `g7.eq.parking-table`, `g7.eq.mango-boxes`, `g7.ineq.symbol-notice`, `g7.ineq.true-statement`, `g7.ineq.form-pickup`, `g7.ineq.seats-spot`, `g7.ineq.most-books`, `g7.ineq.circle-why`, `g7.ineq.match-line`, `g7.ineq.which-in-shade`, `g7.ineq.compound-swim`, `g7.ineq.compound-line`, `g7.ineq.compound-fridge`, `g7.ineq.compound-list`, `g7.ineq.compound-rides`, `g7.ineq.compound-solve-spot`, `g7.ineq.compound-or-why`, `g7.pyth.name-hypotenuse`, `g7.pyth.which-triangle`, `g7.pyth.spot-missing-side`, `g7.pyth.gate-brace`, `g7.pyth.shortcut-path`, `g7.pyth.pole-wire`, `g7.pyth.why-345`, `g7.length.convert-story`, `g7.length.table-compare`, `g7.length.why-divide`, `g7.length.rope-left`, `g7.length.fence-posts-line`, `g7.perim.l-shape`, `g7.perim.longest-fence`, `g7.perim.fence-posts-round`, `g7.circ.wheel-distance`, `g7.circ.find-diameter`, `g7.circ.why-double`, `g7.circ.table-pattern`, `g7.circ.running-track`, `g7.area.acres-to-m2`, `g7.area.hectares-field`, `g7.area.table-total-ha`, `g7.area.parallelogram-slant`, `g7.area.trapezium-shamba`, `g7.area.trapezium-missing`, `g7.area.why-height`, `g7.area.tiles-floor`, `g7.area.circle-diameter`, `g7.area.semicircle-window`, `g7.area.from-circumference`, `g7.area.why-radius-double`, `g7.area.path-around`, `g7.area.l-floor-cost`, `g7.area.rect-and-semicircle`, `g7.area.pond-path-ring`, `g7.vol.why-million`, `g7.vol.blocks-in-cubic-metre`, `g7.vol.cube-edges`, `g7.vol.cylinder-diameter`, `g7.vol.drum-litres`, `g7.vol.cylinder-height`, `g7.vol.tank-litres`, `g7.vol.jerricans-fill-tank`, `g7.vol.days-of-water`, `g7.vol.cups-from-can`, `g7.speed.seconds-to-hm`, `g7.speed.timetable-moving`, `g7.speed.laps-km`, `g7.speed.walk-to-school-week`, `g7.speed.hours-and-minutes`, `g7.speed.minutes-for-trip`, `g7.speed.average-two-legs`, `g7.speed.ms-steps`, `g7.speed.kmh-to-ms-animal`, `g7.speed.why-divide-60`, `g7.speed.fastest-mixed-units`, `g7.temp.word-from-table`, `g7.temp.rise-then-fall`, `g7.temp.daily-range-graph`, `g7.money.profit-tomatoes`, `g7.money.loss-fault`, `g7.money.cement-transport`, `g7.money.percent-profit`, `g7.money.table-best-percent`, `g7.money.reverse-discount`, `g7.money.why-two-discounts`, `g7.money.commission-above-target`, `g7.money.electricity-bill`, `g7.money.water-bill-bands`, `g7.money.kplc-tokens`, `g7.money.parcels-table`, `g7.money.parcel-per-100g`, `g7.money.mobile-two-sends`, `g7.money.mobile-withdraw-left`, `g7.angles.point-cake`, `g7.angles.line-algebra`, `g7.angles.opposite-why`, `g7.angles.gate-brace`, `g7.angles.spot-cointerior`, `g7.angles.gable-isosceles`, `g7.angles.triangle-algebra`, `g7.angles.exterior-triangle`, `g7.angles.quad-why`, `g7.angles.parallelogram-steps`, `g7.angles.parallelogram-why`, `g7.angles.rhombus-diagonal`, `g7.angles.polygon-sum-table`, `g7.angles.exterior-sides`, `g7.angles.hexagon-why`, `g7.construct.triangle-possible`, `g7.data.freq-items-total`, `g7.data.tally-fruit`, `g7.data.freq-percent`, `g7.data.freq-missing-steps`, `g7.data.scale-choose`, `g7.data.pictograph-compare`, `g7.data.symbol-choose`, `g7.data.pie-missing-steps`, `g7.data.pie-percent-read`, `g7.data.pie-totals-why`, `g7.data.line-biggest-rise`, `g7.data.line-halfway`, `g7.data.which-graph-why`, `g7.data.travel-stages-steps`, `g7.data.travel-spot-average`, `g7.data.travel-meet`, `g7.dec.tiles-row`, `g7.dec.share-litres`, `g7.dec.how-many-packets`, `g7.eq.money-left`, `g7.eq.balance-why`, `g7.vol.box-carton`, `g7.vol.find-height`, `g7.whole.cheque-digit`, `g7.whole.round-county-budget`, `g7.angles.road-crossing`, `g7.angles.parallel-reason`

## Across the families

- Keys: all 211 fixed-seed draws were solved independently and 210 agreed with the key; the one that differed (g7.construct.arc-reasons) has two defensible options. No draw in 40 per family had a wrong option equal in value to the key or a wrong option that is a true equation.
- The main template problem: 14 of the 21 find-the-mistake families put the false step in the same place in all 40 draws (g7.factors.prime-factor-spot always Step 3, g7.sq.decimal-spot always Step 2, and so on). qa/builder-fixes moved the false step only in subject_kit.js, not in the Maths builders, so these are still open there.
- Three families show a unit symbol as a word ("1/2 of a kg", "How many kg of tomatoes") and one shows a computer float in the working; all four are fixed by builder-fixes (child_text.js).
- Contexts are Kenyan and fit a fee-paying school (matatus, KPLC tokens, mobile money with a note that the price list is an example, county budgets, shambas). No hungry or deprived child anywhere.

## How to sign off

The sheet `docs/qa/blind-review/maths-g7-sign-off.xlsx` has one row per family with the blind verdict, the reason and the corrected text. Fill **Decision** (OK, Change or Drop) and **Comment** yourself. `node scripts/apply-question-review.mjs <sheet>` then switches on only the rows you marked OK. The blind verdict column is never read by any script.
