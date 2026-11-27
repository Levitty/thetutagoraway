# Blind review, Agriculture Grade 7 (2026-11-28)

Reviewer: Claude (blind pass: every family drawn 100 times; every direct and story row in agriculture_g7_a.js and _b.js read and answered before the key; find-the-mistake workings read for order and placement; no paid calls). An Agriculture and Nutrition teacher must still confirm.. All 78 Grade 7 Agriculture and Nutrition families (none had a blind review).

Nothing here is signed off. Every family stays a draft, off for children, until a teacher marks it OK. A blind verdict only says where to look first.

## Counts

| Verdict | Families |
|---|---|
| Keep as written | 25 |
| Fix (corrected text below) | 53 |
| Drop | 0 |
| **Reviewed** | **78** |

Wrong or non-unique keys found: **1**.

## Wrong or non-unique keys (read these first)

The key a child would be marked against is wrong, or a second option is also right.

### agriculture7.hs.story

Sample draw: A school uses soap from a pump bottle. Which form is this? Options: Liquid soap / Powder soap / Bar soap / Paste soap. Key: Liquid soap.

- **Fix:** "Mama washes clothes with a soap that is poured from a packet. Which form is this?" keys Powder soap, but liquid soap is also poured and is sold in packets and sachets, so "Liquid soap" is just as good an answer. Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** "Mama sprinkles dry soap granules from a box into the water. Which form is this?" (key: Powder soap). Then Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

## Fix

### agriculture7.sp.direct

Sample draw: Which can pollute the soil? Options: Rain falling on the farm / Shade from a tree / Manure used in small amounts / Spilt oil from a machine. Key: Spilt oil from a machine.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.sp.story

Sample draw: A school sorts waste and makes compost. What does this do? Options: It wastes the rubbish and the time / It helps control soil pollution / It pollutes the soil even more / It harms the crops in the garden. Key: It helps control soil pollution.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.sp.spot

Sample draw: Step 1: Oil spills harm the land. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 every time and repeated Step 1 in the question. Left over: most false steps contradict the step before ("So ... is only for passing exams"), so they test reading, not ideas.
- **Corrected text:** Merge qa/builder-fixes for the position, then rewrite each false step as a believable wrong idea that does not contradict a step shown.

### agriculture7.ro.direct

Sample draw: What is surface run-off? Options: Water flowing over the ground / Water inside a plant / Water deep under the ground / Water inside a tank. Key: Water flowing over the ground.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.ro.story

Sample draw: A farmer digs a zai pit to hold water for maize. What is this? Options: A pit for dumping waste / A hole for burying rubbish / A well that is always dry / A water retention structure. Key: A water retention structure.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.ro.spot

Sample draw: Step 1: Mulch covers the soil. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 every time and repeated Step 1 in the question. Left over: most false steps contradict the step before ("So ... is only for passing exams"), so they test reading, not ideas.
- **Corrected text:** Merge qa/builder-fixes for the position, then rewrite each false step as a believable wrong idea that does not contradict a step shown.

### agriculture7.nk.direct

Sample draw: Which keeps vitamins best? Options: Frying them for an hour / Boiling them until soft and grey / Eating some vegetables raw / Soaking them for a day. Key: Eating some vegetables raw.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.nk.story

Sample draw: Achieng boils sukuma wiki for an hour. What is lost? Options: The salt only / Only the colour of the pot / Nothing at all / Many vitamins. Key: Many vitamins.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.nk.spot

Sample draw: Step 1: Vegetables have vitamins. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 every time and repeated Step 1 in the question. Left over: most false steps contradict the step before ("So ... is only for passing exams"), so they test reading, not ideas.
- **Corrected text:** Merge qa/builder-fixes for the position, then rewrite each false step as a believable wrong idea that does not contradict a step shown.

### agriculture7.ti.direct

Sample draw: Where do many birds make homes? Options: In trees / In the deep sea / In bare rocks / In cold rivers. Key: In trees.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.ti.story

Sample draw: A hillside has no trees and soil washes away. What would help? Options: Planting trees / Cutting more trees / Leaving it bare / Burning the grass. Key: Planting trees.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.ti.spot

Sample draw: Step 1: Bare land erodes. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 every time and repeated Step 1 in the question. Left over: most false steps contradict the step before ("So ... is only for passing exams"), so they test reading, not ideas.
- **Corrected text:** Merge qa/builder-fixes for the position, then rewrite each false step as a believable wrong idea that does not contradict a step shown.

### agriculture7.tl.direct

Sample draw: Which tilth suits maize and beans? Options: Coarse tilth / Fine tilth / Medium tilth / No tilth at all. Key: Medium tilth.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.tl.story

Sample draw: A farmer breaks big clods into fine soil for carrot seeds. Why? Options: Big clods help carrots / Carrots like clods / Small seeds need fine tilth / Fine soil is only for show. Key: Small seeds need fine tilth.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.tl.spot

Sample draw: Step 1: Maize seeds are medium sized. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 every time and repeated Step 1 in the question. Left over: most false steps contradict the step before ("So ... is only for passing exams"), so they test reading, not ideas.
- **Corrected text:** Merge qa/builder-fixes for the position, then rewrite each false step as a believable wrong idea that does not contradict a step shown.

### agriculture7.cp.direct

Sample draw: What is gapping? Options: Removing extra seedlings from rows / Digging a trench round the plot / Cutting the whole crop short / Replacing seeds that did not grow. Key: Replacing seeds that did not grow.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.cp.story

Sample draw: A farmer ties tomato plants to sticks. What is this? Options: Gapping / Mulching / Staking / Thinning. Key: Staking.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.cp.spot

Sample draw: Step 1: Some seeds fail to grow. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 every time and repeated Step 1 in the question. Left over: most false steps contradict the step before ("So ... is only for passing exams"), so they test reading, not ideas.
- **Corrected text:** Merge qa/builder-fixes for the position, then rewrite each false step as a believable wrong idea that does not contradict a step shown.

### agriculture7.ap.direct

Sample draw: What should be done before handling meat? Options: Wipe hands on clothes / Wash hands and tools / Nothing at all / Rub hands in the soil. Key: Wash hands and tools.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.ap.story

Sample draw: A cook boils eggs for ten minutes. Why? Options: To cook them well and make them safe / To make them dirty on the outside / To make them cold and hard again / To make them rotten after a day. Key: To cook them well and make them safe.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.ap.spot

Sample draw: Step 1: Heat helps germs grow. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 every time and repeated Step 1 in the question. Left over: most false steps contradict the step before ("So ... is only for passing exams"), so they test reading, not ideas.
- **Corrected text:** Merge qa/builder-fixes for the position, then rewrite each false step as a believable wrong idea that does not contradict a step shown.

### agriculture7.cf.direct

Sample draw: What is boiling? Options: Cooking in an oven / Cooking in water that bubbles / Cooking in oil / Cooking in the sun. Key: Cooking in water that bubbles.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.cf.story

Sample draw: A cook puts food over steam in a covered pot. Which method is this? Options: Frying / Baking / Roasting / Steaming. Key: Steaming.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.cf.spot

Sample draw: Step 1: Steaming uses steam. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 every time and repeated Step 1 in the question. Left over: most false steps contradict the step before ("So ... is only for passing exams"), so they test reading, not ideas.
- **Corrected text:** Merge qa/builder-fixes for the position, then rewrite each false step as a believable wrong idea that does not contradict a step shown.

### agriculture7.ah.direct

Sample draw: Why are animals dipped or sprayed? Options: To make them wet all over / To kill ticks and other pests / To make them grow very fat / To make them sleep all day. Key: To kill ticks and other pests.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.ah.story

Sample draw: Hens drink from a dirty bucket. What is the problem? Options: They grow faster / They may fall sick / They lay more eggs / They become clean. Key: They may fall sick.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.ah.spot

Sample draw: Step 1: Ticks carry disease. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 every time and repeated Step 1 in the question. Left over: most false steps contradict the step before ("So ... is only for passing exams"), so they test reading, not ideas.
- **Corrected text:** Merge qa/builder-fixes for the position, then rewrite each false step as a believable wrong idea that does not contradict a step shown.

### agriculture7.lc.direct

Sample draw: What water suits loose colours? Options: Cold water / Very hot water / Boiling water / Water with bleach. Key: Cold water.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.lc.story

Sample draw: Why is cold water better for loose colours? Options: Cold water is cleaner / Heat makes colours run more / Cold water is cheaper / Hot water is dangerous. Key: Heat makes colours run more.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.lc.spot

Sample draw: Step 1: Long soaking makes colour run. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 every time and repeated Step 1 in the question. Left over: most false steps contradict the step before ("So ... is only for passing exams"), so they test reading, not ideas.
- **Corrected text:** Merge qa/builder-fixes for the position, then rewrite each false step as a believable wrong idea that does not contradict a step shown.

### agriculture7.kn.direct

Sample draw: What is casting off? Options: Winding the wool into a ball / Starting the knitting on needles / Finishing the edge of the knitting / Changing the colour of the wool. Key: Finishing the edge of the knitting.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.kn.story

Sample draw: Amina finishes the last row and secures the edge. What is this called? Options: Winding / Casting off / Purling / Casting on. Key: Casting off.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.kn.spot

Sample draw: Step 1: Stocking stitch alternates rows. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 every time and repeated Step 1 in the question. Left over: most false steps contradict the step before ("So ... is only for passing exams"), so they test reading, not ideas.
- **Corrected text:** Merge qa/builder-fixes for the position, then rewrite each false step as a believable wrong idea that does not contradict a step shown.

### agriculture7.fg.direct

Sample draw: What must the containers have? Options: No holes at all / Holes for drainage / A tight lid / No soil. Key: Holes for drainage.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.fg.story

Sample draw: A learner fills sacks with only sand. What is wrong? Options: They need only stones / Nothing, sand is best / They need only water / They need soil with manure. Key: They need soil with manure.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.fg.spot

Sample draw: Step 1: A frame holds the containers. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 every time and repeated Step 1 in the question. Left over: most false steps contradict the step before ("So ... is only for passing exams"), so they test reading, not ideas.
- **Corrected text:** Merge qa/builder-fixes for the position, then rewrite each false step as a believable wrong idea that does not contradict a step shown.

### agriculture7.va.direct

Sample draw: What comes first in preparing produce for sale? Options: Cleaning and sorting / Leaving it in the sun / Mixing good and bad / Selling it dirty. Key: Cleaning and sorting.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.va.story

Sample draw: A farmer packs clean, sorted eggs in trays. What does this do? Options: It wastes time / It adds value and a better price / It lowers the price / It spoils the eggs. Key: It adds value and a better price.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.va.spot

Sample draw: Step 1: Produce must be clean. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 every time and repeated Step 1 in the question. Left over: most false steps contradict the step before ("So ... is only for passing exams"), so they test reading, not ideas.
- **Corrected text:** Merge qa/builder-fixes for the position, then rewrite each false step as a believable wrong idea that does not contradict a step shown.

### agriculture7.hs.direct

Sample draw: Which is a liquid soap use? Options: Washing hands at a basin / Fuelling a lamp / Painting a gate / Building a wall. Key: Washing hands at a basin.

- **Fix:** Systemic, S() in agriculture_g7_lib.js: every case shows the same family-wide explanation (often about another case), and each wrong option is tagged with the misconception at its list position, not the one it shows. Many wrong options are not believable, so they test little. The question and key are right.
- **Corrected text:** Rewrite the trio in the T() row shape already used in this subject-grade (rb, tp, tlp, ps, eh, cpr, hc, cs, ka, fb, vs, sm): each wrong option names its own misconception ("text/i"), each row carries its own one-line why, and each wrong option is a mistake a learner really makes.

### agriculture7.hs.spot

Sample draw: Step 1: Handwashing stops disease. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 every time and repeated Step 1 in the question. Left over: most false steps contradict the step before ("So ... is only for passing exams"), so they test reading, not ideas.
- **Corrected text:** Merge qa/builder-fixes for the position, then rewrite each false step as a believable wrong idea that does not contradict a step shown.

### agriculture7.rb.spot

Sample draw: Otieno explains how he made a retention ditch. Which step is wrong? Key: Step 1.

- **Fix:** Systemic, T() in agriculture_g7_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]He threw the soil on the uphill side to make the bank. / He marked a line along the contour with pegs. / He dug the ditch along that line.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture7.tp.spot

Sample draw: Njeri explains the planting depth. Which step is wrong? Key: Step 1.

- **Fix:** Systemic, T() in agriculture_g7_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]She planted the seedling with its polythene sleeve still on. / She dug the hole early and kept the topsoil apart. / She mixed the topsoil with manure.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture7.tlp.spot

Sample draw: Kimani explains his tools. Which step is wrong? Key: Step 1.

- **Fix:** Systemic, T() in agriculture_g7_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]He dug while the soil was soaking wet and sticky. / He waited for rain to soften the ground. / He wanted the soil easy to work.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture7.ps.spot

Sample draw: Hassan explains his gapping. Which step is wrong? Key: Step 1.

- **Fix:** Systemic, T() in agriculture_g7_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]He did it by pulling out the biggest plants first. / He heaps soil round the maize stems. / This helps hold the plants up in the wind.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture7.eh.spot

Sample draw: Daudi explains how he stores honey. Which step is wrong? Key: Step 2.

- **Fix:** Systemic, T() in agriculture_g7_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]He puts each egg pointed end up. / He grades eggs by size. / He keeps the trays in a cool place.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture7.cpr.spot

Sample draw: Imani explains steaming. Which step is wrong? Key: Step 1.

- **Fix:** Systemic, T() in agriculture_g7_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]His long sleeves can hang loose over the coals. / He wears an apron. / He uses tongs to turn the food.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture7.hc.spot

Sample draw: Fatuma explains her daily routine. Which step is wrong? Key: Step 3.

- **Fix:** Systemic, T() in agriculture_g7_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]He left the feeders dirty because the house was clean. / He opened the windows to air the house. / He waited for the floor to dry.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture7.cs.spot

Sample draw: Mwende explains how she launders a coloured skirt. Which step is wrong? Key: Step 2.

- **Fix:** Systemic, T() in agriculture_g7_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]She folded it wet and left it to dry later. / She rinsed until the water was clear. / She squeezed out the water gently.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture7.ka.spot

Sample draw: Kiprop explains casting on. Which step is wrong? Key: Step 2.

- **Fix:** Systemic, T() in agriculture_g7_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]She cut the yarn ends short and left them loose. / She cast off the last row. / She pressed the article.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture7.fb.spot

Sample draw: Wambui explains the materials. Which step is wrong? Key: Step 3.

- **Fix:** Systemic, T() in agriculture_g7_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]He hung them as close together as possible to save space. / He made drainage holes in each container. / He filled them with soil and manure.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

### agriculture7.sm.spot

Sample draw: Wanjiru explains soap ingredients. Which step is wrong? Key: Step 2.

- **Fix:** Systemic, T() in agriculture_g7_lib.js: the false step's place is taken from a hash of the question, not from the order of the work, so some cases open with the false step before the steps that set the scene (e.g. "[F]It is there to give the soap a good taste. / Salt is added near the end. / It is stirred in.").
- **Corrected text:** In T(), put the false step second or last, never first, and keep the true steps in the order of the work (as subject_kit.js arrange() does on qa/builder-fixes for sp()); or write each row with the false step at its natural place.

## Keep as written

`agriculture7.rb.direct`, `agriculture7.rb.story`, `agriculture7.tp.direct`, `agriculture7.tp.story`, `agriculture7.tlp.direct`, `agriculture7.tlp.story`, `agriculture7.ps.direct`, `agriculture7.ps.story`, `agriculture7.eh.direct`, `agriculture7.eh.story`, `agriculture7.cpr.direct`, `agriculture7.cpr.story`, `agriculture7.hc.direct`, `agriculture7.hc.story`, `agriculture7.cs.direct`, `agriculture7.cs.story`, `agriculture7.ka.direct`, `agriculture7.ka.story`, `agriculture7.fb.direct`, `agriculture7.fb.story`, `agriculture7.vs.direct`, `agriculture7.vs.story`, `agriculture7.vs.spot`, `agriculture7.sm.direct`, `agriculture7.sm.story`

## Across the families

- One key a learner can dispute (soap "poured from a packet" keyed powder). No factual slip: soil pollution, run-off and retention ditches, tilth, crop care (thinning, gapping, earthing up), food hygiene, cooking methods, animal health, loose colours, knitting, suspended gardens, value addition, eggs and honey, tree planting and soap making are right.
- 14 of the 26 skill trios (42 families) are built by S() in agriculture_g7_lib.js: one family-wide explanation, misconception tags by position, weak wrong options. Spot position fixed by builder-fixes.
- The 12 T() trios (19 Nov) are well written, but T() takes the false step's place from a hash of the question, so many workings open with the false step before the steps that set the scene ("He threw the soil on the uphill side. | He marked a line along the contour. | He dug the ditch."). One change in T() fixes all of them; it is not on qa/builder-fixes.
- Teacher to confirm: "trees help bring rain" (commonly taught, debated).

## How to sign off

The sheet `docs/qa/blind-review/agriculture-g7-sign-off.xlsx` has one row per family with the blind verdict, the reason and the corrected text. Fill **Decision** (OK, Change or Drop) and **Comment** yourself. The Decision column is the same one apply-question-review.mjs reads; for this subject the OK ids go into its signed list. The blind verdict column is never read by any script.
