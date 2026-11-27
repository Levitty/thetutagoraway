# Blind review, CRE Grade 3 (2026-11-28)

Reviewer: Claude (blind pass: every family drawn 100 times so every case in cre_g3_a.js to _c.js was read and answered before the key; Bible references checked; reading level and safeguarding checked for eight-year-olds; no paid calls). A CRE teacher must still confirm.. All 52 Grade 3 CRE families (none had a blind review).

Nothing here is signed off. Every family stays a draft, off for children, until a teacher marks it OK. A blind verdict only says where to look first.

## Counts

| Verdict | Families |
|---|---|
| Keep as written | 48 |
| Fix (corrected text below) | 4 |
| Drop | 0 |
| **Reviewed** | **52** |

Wrong or non-unique keys found: **1**.

## Wrong or non-unique keys (read these first)

The key a child would be marked against is wrong, or a second option is also right.

### cre3.hebrews.facts

Sample draw: How many men did the king see in the fire? Options: Four, one was a guard / Four / Three, all burning. Key: Four.

- **Fix:** "How many men did the king see in the fire?" keys "Four", but the wrong option "Four, one was a guard" also says four, so a child who counts right can pick either.
- **Corrected text:** Wrong options: "Three, all burning" and "Two".

## Fix

### cre3.elisha.facts

Sample draw: Was Elisha wrong to be bald? Options: No, mocking him was wrong / Yes, so the boys had a reason / Yes, baldness is bad. Key: No, mocking him was wrong.

- **Fix:** Age-appropriateness: "How many boys did the bears attack? Forty-two" and "How many bears came out of the woods?" make eight-year-olds dwell on children being mauled; the lesson is respect for elders.
- **Corrected text:** Replace the two count questions with "Who were the boys rude to?" (key: Elisha, a servant of God) and "What should the boys have done when they met Elisha?" (key: Greet him with respect).

### cre3.elisha.lessons

Sample draw: Your grandmother greets you at the gate. How do you show respect? Options: Laugh at her walking stick / Greet her kindly and help her / Call her names for fun. Key: Greet her kindly and help her.

- **Fix:** Same as elisha.facts: "Ouma says one bear attacked two boys. What does the Bible say? Two bears, forty-two boys."
- **Corrected text:** "Ouma says the boys did nothing wrong because they were only joking. What is true?" (key: Mocking an elder is wrong, even as a joke).

### cre3.fruit.match

Sample draw: Amina says the fruit of the Spirit are mangoes and bananas. What are they? Options: Only love / Good ways of behaving / Fruits we eat. Key: Good ways of behaving.

- **Fix:** Whitestar audience: "Chebet shares her lunch with a hungry friend." Fixed by builder-fixes (5e2b60e).
- **Corrected text:** As on qa/builder-fixes: "Chebet helps a friend pick up the books she dropped. Which fruit does she show?" (key unchanged: Kindness).

## Keep as written

`cre3.gender.genesis` (sensitive topic (male and female); a CRE teacher should read the trio first), `cre3.gender.story`, `cre3.cope.ways`, `cre3.cope.story`, `cre3.family.members`, `cre3.family.tree`, `cre3.adam.story`, `cre3.adam.disobey`, `cre3.adam.results`, `cre3.adam.lessons`, `cre3.bible.word`, `cre3.bible.story`, `cre3.nt.books`, `cre3.nt.gospels`, `cre3.moses.facts`, `cre3.moses.lessons`, `cre3.jonah.facts`, `cre3.jonah.results`, `cre3.naaman.facts`, `cre3.naaman.lessons`, `cre3.hebrews.lessons`, `cre3.wisemen.facts`, `cre3.wisemen.story`, `cre3.samaritan.facts`, `cre3.samaritan.lessons`, `cre3.loaves.facts`, `cre3.loaves.lessons`, `cre3.water.facts`, `cre3.water.lessons`, `cre3.jairus.facts`, `cre3.jairus.lessons`, `cre3.easter.facts`, `cre3.easter.events`, `cre3.honesty.ananias`, `cre3.honesty.story`, `cre3.thanks.ways`, `cre3.thanks.story`, `cre3.forgive.story`, `cre3.forgive.lessons`, `cre3.trust.who`, `cre3.trust.story`, `cre3.chores.why`, `cre3.chores.story`, `cre3.prayer.lords`, `cre3.prayer.story`, `cre3.pentecost.facts`, `cre3.pentecost.story`, `cre3.fruit.name`

## Across the families

- No Bible slip: Genesis 2-3, the four Gospels and 27 New Testament books, the burning bush and Jethro's flock, Jonah three days and nights, Naaman washing seven times, the furnace (Daniel 3), the wise men at a house, the Good Samaritan, John 6, Peter on the water, Jairus' daughter, Easter, Ananias and Sapphira, Psalm 136:1, the unforgiving servant, the Lord's Prayer, Pentecost and the fruit of the Spirit.
- One non-unique key: "How many men did the king see in the fire?" offers both "Four" and "Four, one was a guard".
- Safeguarding is strong: bad touch is never the child's fault, tell another adult if the first does not listen, Childline 116.
- Teacher to decide: the Elisha and the bears story (2 Kings 2:23-24) asks eight-year-olds how many boys the bears attacked (forty-two). The lesson (respect elders) is in the KICD design; the count of mauled children is not needed.
- Whitestar audience: the one hungry-friend item is fixed on builder-fixes.

## How to sign off

The sheet `docs/qa/blind-review/cre-g3-sign-off.xlsx` has one row per family with the blind verdict, the reason and the corrected text. Fill **Decision** (OK, Change or Drop) and **Comment** yourself. The Decision column is the same one apply-question-review.mjs reads; for this subject the OK ids go into its signed list. The blind verdict column is never read by any script.
