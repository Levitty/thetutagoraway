# Blind review, Integrated Science Grade 9 (2026-11-28)

Reviewer: Claude (blind pass: every family drawn 100 times so every row in integratedscience_g9_a.js to _c.js was read and answered before the key, with the explanation and the misconception line a child reads; facts checked against the KICD Grade 9 Integrated Science design; no paid calls). An Integrated Science teacher must still confirm.. All 72 Grade 9 Integrated Science families (none had a blind review).

Nothing here is signed off. Every family stays a draft, off for children, until a teacher marks it OK. A blind verdict only says where to look first.

## Counts

| Verdict | Families |
|---|---|
| Keep as written | 5 |
| Fix (corrected text below) | 67 |
| Drop | 0 |
| **Reviewed** | **72** |

Wrong or non-unique keys found: **1**.

## Wrong or non-unique keys (read these first)

The key a child would be marked against is wrong, or a second option is also right.

### integratedscience9.dg.direct

Sample draw: Which juice in the mouth starts digesting starch? Options: Blood / Saliva / Bile / Urine. Key: Saliva.

- **Fix:** "Where is most water absorbed?" keys "In the large intestine", but most water is taken up in the small intestine; the large intestine takes back the water left in the waste. Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Food is absorbed in the small intestine; water in the large intestine."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** "Where is water taken back from the undigested waste?" (key: In the large intestine). Then Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

## Fix

### integratedscience9.ap.direct

Sample draw: Where are protons and neutrons found? Options: In the air around it / Outside the atom / In the nucleus / In the outer shells. Key: In the nucleus.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Protons are positive, electrons negative, neutrons have no charge."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.ap.story

Sample draw: A scientist says electrons orbit the centre of an atom. What is the centre called? Options: The nucleus / The ion / The shell / The charge. Key: The nucleus.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Protons are positive, electrons negative, neutrons have no charge."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.ap.spot

Sample draw: Step 1: The nucleus is in the centre. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 in every draw and repeated Step 1 in the question; arrange() now moves it and the prefix is gone. Left over: most false steps simply contradict the step before ("They have no charge. So neutrons are positive"), so the trap is wording, not an idea.
- **Corrected text:** Merge qa/builder-fixes for the position. Then rewrite each false step as a believable wrong idea that does not contradict a step shown, e.g. "Step 1: Neutrons are in the nucleus. Step 2: The nucleus holds the protons. Step 3: So neutrons must be positive too."

### integratedscience9.mn.direct

Sample draw: An atom has 6 protons and 6 neutrons. What is its mass number? Options: 6 / 12 / 36 / 0. Key: 12.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Atomic number = protons."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.mn.story

Sample draw: Carbon has 6 protons and 6 neutrons. What is the mass number? Options: 0 / 12 / 6 / 36. Key: 12.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Atomic number = protons."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.mn.spot

Sample draw: Step 1: The atomic number is the number of protons. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 in every draw and repeated Step 1 in the question; arrange() now moves it and the prefix is gone. Left over: most false steps simply contradict the step before ("They have no charge. So neutrons are positive"), so the trap is wording, not an idea.
- **Corrected text:** Merge qa/builder-fixes for the position. Then rewrite each false step as a believable wrong idea that does not contradict a step shown, e.g. "Step 1: Neutrons are in the nucleus. Step 2: The nucleus holds the protons. Step 3: So neutrons must be positive too."

### integratedscience9.ea.direct

Sample draw: What is the electron arrangement of chlorine, which has 17 electrons? Options: 8, 9 / 17 / 2, 15 / 2, 8, 7. Key: 2, 8, 7.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Sodium is 2, 8, 1."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.ea.story

Sample draw: Nitrogen has 7 electrons. Which arrangement is right? Options: 5, 2 / 7 / 2, 5 / 3, 4. Key: 2, 5.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Sodium is 2, 8, 1."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.ea.spot

Sample draw: Step 1: Chlorine has 17 electrons. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 in every draw and repeated Step 1 in the question; arrange() now moves it and the prefix is gone. Left over: most false steps simply contradict the step before ("They have no charge. So neutrons are positive"), so the trap is wording, not an idea.
- **Corrected text:** Merge qa/builder-fixes for the position. Then rewrite each false step as a believable wrong idea that does not contradict a step shown, e.g. "Step 1: Neutrons are in the nucleus. Step 2: The nucleus holds the protons. Step 3: So neutrons must be positive too."

### integratedscience9.mm.direct

Sample draw: Which property do metals usually have? Options: They are dull and brittle / They conduct electricity / They are gases at room temperature / They cannot be shaped. Key: They conduct electricity.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Metals usually conduct electricity."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.mm.story

Sample draw: Which element is used for electric wires? Options: Oxygen / Copper / Carbon / Sulphur. Key: Copper.

- **Fix:** "A black, brittle solid does not conduct electricity. What is it likely to be? A non-metal such as carbon": graphite (pencil lead), a form of carbon, does conduct, so a learner who knows this is caught out. Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Metals usually conduct electricity."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** "A yellow, brittle solid does not conduct electricity. What is it likely to be?" (key: A non-metal such as sulphur; wrong: a metal such as iron, copper, zinc). Then Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.mm.spot

Sample draw: Step 1: Sulphur is a yellow solid. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 in every draw and repeated Step 1 in the question; arrange() now moves it and the prefix is gone. Left over: most false steps simply contradict the step before ("They have no charge. So neutrons are positive"), so the trap is wording, not an idea.
- **Corrected text:** Merge qa/builder-fixes for the position. Then rewrite each false step as a believable wrong idea that does not contradict a step shown, e.g. "Step 1: Neutrons are in the nucleus. Step 2: The nucleus holds the protons. Step 3: So neutrons must be positive too."

### integratedscience9.mp.direct

Sample draw: Which is a property of most metals? Options: Dull and crumbly / Soft like chalk / Shiny when polished / Floats on water. Key: Shiny when polished.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Copper conducts electricity well."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.mp.story

Sample draw: A worker pulls a metal into a long thin wire. Which property is shown? Options: Ductility / Softness / Brittleness / Malleability. Key: Ductility.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Copper conducts electricity well."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.mp.spot

Sample draw: Step 1: Metals are usually solid. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 in every draw and repeated Step 1 in the question; arrange() now moves it and the prefix is gone. Left over: most false steps simply contradict the step before ("They have no charge. So neutrons are positive"), so the trap is wording, not an idea.
- **Corrected text:** Merge qa/builder-fixes for the position. Then rewrite each false step as a believable wrong idea that does not contradict a step shown, e.g. "Step 1: Neutrons are in the nucleus. Step 2: The nucleus holds the protons. Step 3: So neutrons must be positive too."

### integratedscience9.al.direct

Sample draw: Bronze is made of copper and... Options: zinc / carbon / lead / tin. Key: tin.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Brass: copper and zinc. Steel: iron and carbon."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.al.story

Sample draw: A bridge is made of iron with a little carbon. What is this alloy? Options: Brass / Steel / Copper / Bronze. Key: Steel.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Brass: copper and zinc. Steel: iron and carbon."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.al.spot

Sample draw: Step 1: Bronze contains copper. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 in every draw and repeated Step 1 in the question; arrange() now moves it and the prefix is gone. Left over: most false steps simply contradict the step before ("They have no charge. So neutrons are positive"), so the trap is wording, not an idea.
- **Corrected text:** Merge qa/builder-fixes for the position. Then rewrite each false step as a believable wrong idea that does not contradict a step shown, e.g. "Step 1: Neutrons are in the nucleus. Step 2: The nucleus holds the protons. Step 3: So neutrons must be positive too."

### integratedscience9.ru.direct

Sample draw: Which is a way of preventing rust on a roof? Options: Scratching it / Soaking it / Galvanising it / Leaving it bare. Key: Galvanising it.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Painting and oiling prevent rust."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.ru.story

Sample draw: A farmer oils his panga after use. Why? Options: To make it rust more quickly / To make it wet all the time / To keep air and water away / To make it weaker than before. Key: To keep air and water away.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Painting and oiling prevent rust."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.ru.spot

Sample draw: Step 1: Rust needs oxygen from air. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 in every draw and repeated Step 1 in the question; arrange() now moves it and the prefix is gone. Left over: most false steps simply contradict the step before ("They have no charge. So neutrons are positive"), so the trap is wording, not an idea.
- **Corrected text:** Merge qa/builder-fixes for the position. Then rewrite each false step as a believable wrong idea that does not contradict a step shown, e.g. "Step 1: Neutrons are in the nucleus. Step 2: The nucleus holds the protons. Step 3: So neutrons must be positive too."

### integratedscience9.hs.direct

Sample draw: Which water lathers easily with soap? Options: Salt water only / Muddy water / Soft water / Hard water. Key: Soft water.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Boiling can soften temporary hard water."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.hs.story

Sample draw: A kettle is lined with a white crust. What kind of water was boiled in it? Options: Distilled water / Soft water / Hard water / Rain water. Key: Hard water.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Boiling can soften temporary hard water."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.hs.spot

Sample draw: Step 1: Hard water has dissolved salts. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 in every draw and repeated Step 1 in the question; arrange() now moves it and the prefix is gone. Left over: most false steps simply contradict the step before ("They have no charge. So neutrons are positive"), so the trap is wording, not an idea.
- **Corrected text:** Merge qa/builder-fixes for the position. Then rewrite each false step as a believable wrong idea that does not contradict a step shown, e.g. "Step 1: Neutrons are in the nucleus. Step 2: The nucleus holds the protons. Step 3: So neutrons must be positive too."

### integratedscience9.lp.direct

Sample draw: Where is chlorophyll found? Options: In the bark / In the roots / In the flowers only / In chloroplasts in leaves. Key: In chloroplasts in leaves.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("A broad thin leaf catches light."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.lp.story

Sample draw: A learner points to the stalk of a leaf. What is it called? Options: The vein / The root / The petiole / The stoma. Key: The petiole.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("A broad thin leaf catches light."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.lp.spot

Sample draw: Step 1: The petiole is the leaf stalk. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 in every draw and repeated Step 1 in the question; arrange() now moves it and the prefix is gone. Left over: most false steps simply contradict the step before ("They have no charge. So neutrons are positive"), so the trap is wording, not an idea.
- **Corrected text:** Merge qa/builder-fixes for the position. Then rewrite each false step as a believable wrong idea that does not contradict a step shown, e.g. "Step 1: Neutrons are in the nucleus. Step 2: The nucleus holds the protons. Step 3: So neutrons must be positive too."

### integratedscience9.ps.direct

Sample draw: Which gas is used in photosynthesis? Options: Carbon dioxide / Nitrogen / Hydrogen / Oxygen. Key: Carbon dioxide.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Iodine turns blue-black with starch."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.ps.story

Sample draw: A plant has no chlorophyll. What can it not do well? Options: Grow roots / Make food by photosynthesis / Take in water / Have flowers. Key: Make food by photosynthesis.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Iodine turns blue-black with starch."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.ps.spot

Sample draw: Step 1: Water comes from the roots. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 in every draw and repeated Step 1 in the question; arrange() now moves it and the prefix is gone. Left over: most false steps simply contradict the step before ("They have no charge. So neutrons are positive"), so the trap is wording, not an idea.
- **Corrected text:** Merge qa/builder-fixes for the position. Then rewrite each false step as a believable wrong idea that does not contradict a step shown, e.g. "Step 1: Neutrons are in the nucleus. Step 2: The nucleus holds the protons. Step 3: So neutrons must be positive too."

### integratedscience9.an.direct

Sample draw: Which is a herbivore? Options: Leopard / Zebra / Hyena / Lion. Key: Zebra.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Animals are grouped by what they eat."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.an.story

Sample draw: A chicken eats grain and insects. What is it? Options: A carnivore / A herbivore / A parasite / An omnivore. Key: An omnivore.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Animals are grouped by what they eat."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.an.spot

Sample draw: Step 1: Carnivores eat flesh. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 in every draw and repeated Step 1 in the question; arrange() now moves it and the prefix is gone. Left over: most false steps simply contradict the step before ("They have no charge. So neutrons are positive"), so the trap is wording, not an idea.
- **Corrected text:** Merge qa/builder-fixes for the position. Then rewrite each false step as a believable wrong idea that does not contradict a step shown, e.g. "Step 1: Neutrons are in the nucleus. Step 2: The nucleus holds the protons. Step 3: So neutrons must be positive too."

### integratedscience9.te.direct

Sample draw: Which teeth cut food? Options: Molars / Wisdom teeth / Incisors / Canines. Key: Incisors.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Carnivores have large canines."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.te.story

Sample draw: A cow chews grass with flat teeth at the back. Which teeth are they? Options: Molars / Canines / Incisors / Fangs. Key: Molars.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Carnivores have large canines."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.te.spot

Sample draw: Step 1: Herbivores eat plants. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 in every draw and repeated Step 1 in the question; arrange() now moves it and the prefix is gone. Left over: most false steps simply contradict the step before ("They have no charge. So neutrons are positive"), so the trap is wording, not an idea.
- **Corrected text:** Merge qa/builder-fixes for the position. Then rewrite each false step as a believable wrong idea that does not contradict a step shown, e.g. "Step 1: Neutrons are in the nucleus. Step 2: The nucleus holds the protons. Step 3: So neutrons must be positive too."

### integratedscience9.dg.story

Sample draw: Which tube carries food from the mouth to the stomach? Options: The ureter / The rectum / The windpipe / The oesophagus. Key: The oesophagus.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Food is absorbed in the small intestine; water in the large intestine."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.dg.spot

Sample draw: Step 1: The oesophagus carries food. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 in every draw and repeated Step 1 in the question; arrange() now moves it and the prefix is gone. Left over: most false steps simply contradict the step before ("They have no charge. So neutrons are positive"), so the trap is wording, not an idea.
- **Corrected text:** Merge qa/builder-fixes for the position. Then rewrite each false step as a believable wrong idea that does not contradict a step shown, e.g. "Step 1: Neutrons are in the nucleus. Step 2: The nucleus holds the protons. Step 3: So neutrons must be positive too."

### integratedscience9.fp.direct

Sample draw: Which part is the male part of a flower? Options: Carpel / Petal / Sepal / Stamen. Key: Stamen.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Petals attract insects."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.fp.story

Sample draw: Green sepals cover a flower bud. What do they do? Options: Attract bees / Make pollen / Make seeds / Protect the bud. Key: Protect the bud.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Petals attract insects."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.fp.spot

Sample draw: Step 1: Petals are often bright. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 in every draw and repeated Step 1 in the question; arrange() now moves it and the prefix is gone. Left over: most false steps simply contradict the step before ("They have no charge. So neutrons are positive"), so the trap is wording, not an idea.
- **Corrected text:** Merge qa/builder-fixes for the position. Then rewrite each false step as a believable wrong idea that does not contradict a step shown, e.g. "Step 1: Neutrons are in the nucleus. Step 2: The nucleus holds the protons. Step 3: So neutrons must be positive too."

### integratedscience9.pl.direct

Sample draw: Which is a feature of a wind-pollinated flower? Options: Bright petals and nectar / Sticky pollen / Strong scent / Feathery stigma and light pollen. Key: Feathery stigma and light pollen.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Wind flowers have feathery stigmas; insect flowers have bright petals."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.pl.story

Sample draw: Pollen from one plant lands on another plant's stigma. What is this? Options: Cross-pollination / Self-pollination / Dispersal / Germination. Key: Cross-pollination.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Wind flowers have feathery stigmas; insect flowers have bright petals."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.pl.spot

Sample draw: Step 1: Pollen is made in the anther. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 in every draw and repeated Step 1 in the question; arrange() now moves it and the prefix is gone. Left over: most false steps simply contradict the step before ("They have no charge. So neutrons are positive"), so the trap is wording, not an idea.
- **Corrected text:** Merge qa/builder-fixes for the position. Then rewrite each false step as a believable wrong idea that does not contradict a step shown, e.g. "Step 1: Neutrons are in the nucleus. Step 2: The nucleus holds the protons. Step 3: So neutrons must be positive too."

### integratedscience9.fd.direct

Sample draw: Which seeds are carried by wind? Options: Heavy seeds / Seeds with thick shells / Seeds with wings or hairs / Seeds with hooks. Key: Seeds with wings or hairs.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Wind-dispersed seeds have wings or hairs."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.fd.story

Sample draw: A seed with a silky parachute floats away. How is it dispersed? Options: By wind / By water / By bursting / By animals. Key: By wind.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Wind-dispersed seeds have wings or hairs."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.fd.spot

Sample draw: Step 1: Animals eat fruits. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 in every draw and repeated Step 1 in the question; arrange() now moves it and the prefix is gone. Left over: most false steps simply contradict the step before ("They have no charge. So neutrons are positive"), so the trap is wording, not an idea.
- **Corrected text:** Merge qa/builder-fixes for the position. Then rewrite each false step as a believable wrong idea that does not contradict a step shown, e.g. "Step 1: Neutrons are in the nucleus. Step 2: The nucleus holds the protons. Step 3: So neutrons must be positive too."

### integratedscience9.ba.direct

Sample draw: Which soil factor is biotic? Options: Wind / Rock / Sunlight / A termite. Key: A termite.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Light, temperature, water and soil are abiotic."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.ba.story

Sample draw: A learner lists grass, zebras and lions. What kind of factors are these? Options: Rocks / Non-living things / Abiotic factors / Biotic factors. Key: Biotic factors.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Light, temperature, water and soil are abiotic."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.ba.spot

Sample draw: Step 1: Plants are living. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 in every draw and repeated Step 1 in the question; arrange() now moves it and the prefix is gone. Left over: most false steps simply contradict the step before ("They have no charge. So neutrons are positive"), so the trap is wording, not an idea.
- **Corrected text:** Merge qa/builder-fixes for the position. Then rewrite each false step as a believable wrong idea that does not contradict a step shown, e.g. "Step 1: Neutrons are in the nucleus. Step 2: The nucleus holds the protons. Step 3: So neutrons must be positive too."

### integratedscience9.fc.direct

Sample draw: In grass, zebra, lion, which is the producer? Options: None of them / Zebra / Grass / Lion. Key: Grass.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Cutting forests upsets food webs."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.fc.story

Sample draw: A chain reads grass, rabbit, eagle. Which eats the rabbit? Options: The grass / The rabbit / No one / The eagle. Key: The eagle.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Cutting forests upsets food webs."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.fc.spot

Sample draw: Step 1: A food web is linked chains. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 in every draw and repeated Step 1 in the question; arrange() now moves it and the prefix is gone. Left over: most false steps simply contradict the step before ("They have no charge. So neutrons are positive"), so the trap is wording, not an idea.
- **Corrected text:** Merge qa/builder-fixes for the position. Then rewrite each false step as a believable wrong idea that does not contradict a step shown, e.g. "Step 1: Neutrons are in the nucleus. Step 2: The nucleus holds the protons. Step 3: So neutrons must be positive too."

### integratedscience9.cv.direct

Sample draw: Which mirror curves inwards? Options: Plane / Concave / Convex / Flat. Key: Concave.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("A convex mirror forms a small upright virtual image."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.cv.story

Sample draw: The back of a spoon curves outwards. Which mirror is it like? Options: A plane mirror / A convex mirror / A concave mirror / No mirror. Key: A convex mirror.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("A convex mirror forms a small upright virtual image."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.cv.spot

Sample draw: Step 1: A convex mirror curves outwards. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 in every draw and repeated Step 1 in the question; arrange() now moves it and the prefix is gone. Left over: most false steps simply contradict the step before ("They have no charge. So neutrons are positive"), so the trap is wording, not an idea.
- **Corrected text:** Merge qa/builder-fixes for the position. Then rewrite each false step as a believable wrong idea that does not contradict a step shown, e.g. "Step 1: Neutrons are in the nucleus. Step 2: The nucleus holds the protons. Step 3: So neutrons must be positive too."

### integratedscience9.mu.direct

Sample draw: Which mirror gives a wide view in a shop? Options: Concave / Convex / None / Plane only. Key: Convex.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Shaving and torch mirrors are concave."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.mu.story

Sample draw: A shop uses a round mirror in a corner to watch the aisles. Which mirror is it? Options: A convex mirror / A concave mirror / A window / A plane mirror. Key: A convex mirror.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Shaving and torch mirrors are concave."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.mu.spot

Sample draw: Step 1: Shaving needs an enlarged image. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 in every draw and repeated Step 1 in the question; arrange() now moves it and the prefix is gone. Left over: most false steps simply contradict the step before ("They have no charge. So neutrons are positive"), so the trap is wording, not an idea.
- **Corrected text:** Merge qa/builder-fixes for the position. Then rewrite each false step as a believable wrong idea that does not contradict a step shown, e.g. "Step 1: Neutrons are in the nucleus. Step 2: The nucleus holds the protons. Step 3: So neutrons must be positive too."

### integratedscience9.wt.direct

Sample draw: In a longitudinal wave, particles move... Options: Back and forth along the direction of travel / They do not move at all / Up and down across the direction only / In a circle around the source only. Key: Back and forth along the direction of travel.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("In a transverse wave particles move at right angles to the direction of travel."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.wt.story

Sample draw: A stone is dropped in water. What makes the waves? Options: The stone staying still / Silence / The vibration of the water / Still water. Key: The vibration of the water.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("In a transverse wave particles move at right angles to the direction of travel."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.wt.spot

Sample draw: Step 1: Sound needs a medium. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 in every draw and repeated Step 1 in the question; arrange() now moves it and the prefix is gone. Left over: most false steps simply contradict the step before ("They have no charge. So neutrons are positive"), so the trap is wording, not an idea.
- **Corrected text:** Merge qa/builder-fixes for the position. Then rewrite each false step as a believable wrong idea that does not contradict a step shown, e.g. "Step 1: Neutrons are in the nucleus. Step 2: The nucleus holds the protons. Step 3: So neutrons must be positive too."

### integratedscience9.wp.direct

Sample draw: In what unit is frequency measured? Options: Seconds only / Kilograms / Hertz / Metres. Key: Hertz.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Frequency is measured in hertz."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.wp.story

Sample draw: A wave makes 50 vibrations each second. How is this measured? Options: In hertz / In litres / In metres / In kilograms. Key: In hertz.

- **Fix:** Systemic, S() in integratedscience_g9_lib.js: every case shows the same explanation ("Frequency is measured in hertz."), which often has nothing to do with the question asked, and each wrong option is given the misconception at its list position, not the one it shows, so the feedback can name the wrong idea. The questions and keys themselves are right.
- **Corrected text:** Rewrite the trio in the T() row shape already in this file (wpp, rd): each wrong option names its own misconception ("text/i") and each row carries its own one-line why, e.g. for the helium row "Helium has only 2 electrons, so they all fit in the first shell."

### integratedscience9.wp.spot

Sample draw: Step 1: Frequency counts waves per second. Which step is the mistake? Key: Step 3.

- **Fix:** Fixed by builder-fixes (bc3c1a5): S() put the false step at Step 3 in every draw and repeated Step 1 in the question; arrange() now moves it and the prefix is gone. Left over: most false steps simply contradict the step before ("They have no charge. So neutrons are positive"), so the trap is wording, not an idea.
- **Corrected text:** Merge qa/builder-fixes for the position. Then rewrite each false step as a believable wrong idea that does not contradict a step shown, e.g. "Step 1: Neutrons are in the nucleus. Step 2: The nucleus holds the protons. Step 3: So neutrons must be positive too."

### integratedscience9.rd.spot

Sample draw: Lucy explains a convex mirror. Which step is wrong? Key: Step 2.

- **Fix:** In the Ochieng case the steps come out of order: "The ray leaves the top of the object. / It reflects back parallel to the axis (false). / It travels parallel to the principal axis." The ray is reflected before it has travelled to the mirror.
- **Corrected text:** Ochieng case: "The ray leaves the top of the object. / It travels parallel to the principal axis to the mirror. / It reflects back parallel to the axis." (false: the last step; fix unchanged).

## Keep as written

`integratedscience9.wpp.direct`, `integratedscience9.wpp.story`, `integratedscience9.wpp.spot`, `integratedscience9.rd.direct`, `integratedscience9.rd.story`

## Across the families

- One cause behind 66 of the 67 fixes: 22 of the 24 skill trios are built by S() in integratedscience_g9_lib.js, which shows one family-wide sentence as the explanation for every case and gives each wrong option the misconception at its list position. A child who picks a wrong answer reads feedback about something else ("Sodium is 2, 8, 1." after a helium question; "Cutting forests upsets food webs." after "which is the producer?"). The T() shape in the same file (wpp, rd, 19 Nov) already does it right; move the S() trios to it. This is not on qa/builder-fixes.
- The S() find-the-mistake families had the false step at Step 3 every time with Step 1 repeated in the question: fixed by builder-fixes (bc3c1a5). The false steps mostly contradict the step before, so they test reading, not ideas.
- Two factual slips: "most water is absorbed in the large intestine" (it is the small intestine) and "carbon does not conduct electricity" (graphite does).
- Teacher to confirm: hard water "good for bones and teeth" (KICD wording) and water ripples as transverse waves (the usual simplification).

## How to sign off

The sheet `docs/qa/blind-review/integratedscience-g9-sign-off.xlsx` has one row per family with the blind verdict, the reason and the corrected text. Fill **Decision** (OK, Change or Drop) and **Comment** yourself. The Decision column is the same one apply-question-review.mjs reads; for this subject the OK ids go into its signed list. The blind verdict column is never read by any script.
