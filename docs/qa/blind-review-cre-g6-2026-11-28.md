# Blind review, CRE Grade 6 (2026-11-28)

Reviewer: Claude (blind pass: every family drawn 100 times so every case in cre_g6_a.js to _c.js was read and answered before the key; every Bible reference checked against the passage it names (NIV wording); no paid calls). A CRE teacher must still confirm.. All 58 Grade 6 CRE families (none had a blind review).

Nothing here is signed off. Every family stays a draft, off for children, until a teacher marks it OK. A blind verdict only says where to look first.

## Counts

| Verdict | Families |
|---|---|
| Keep as written | 55 |
| Fix (corrected text below) | 3 |
| Drop | 0 |
| **Reviewed** | **58** |

Wrong or non-unique keys found: **1**.

## Wrong or non-unique keys (read these first)

The key a child would be marked against is wrong, or a second option is also right.

### cre6.jacob.lessons

Sample draw: What does the new name Israel show? Options: That he was a thief / God gave Jacob a new beginning and a blessing / That he won a prize / That he was tired. Key: God gave Jacob a new beginning and a blessing.

- **Fix:** "Why was Jacob blessed?" keys "He held on and asked for a blessing", but the wrong option "He wrestled the whole night and won" is close to Genesis 32:28 ("you have struggled with God and with humans and have overcome"), so a learner who knows the verse can defend it.
- **Corrected text:** Wrong option: "He let go of the man as soon as it got hard" (key unchanged).

## Fix

### cre6.richman.lessons

Sample draw: Why was the rich man in torment? Options: Because he owned a gate / He ignored the beggar at his gate / Because he fed Lazarus / Only because he was rich. Key: He ignored the beggar at his gate.

- **Fix:** Whitestar audience: "Baraka sees a hungry child at school and shares his lunch." Fixed by builder-fixes (5e2b60e).
- **Corrected text:** As on qa/builder-fixes: "Baraka gives his old storybooks to a children's home. Which lesson does he follow?" (key unchanged: Care for the needy).

### cre6.trinity.roles

Sample draw: Who is the saviour who died and rose again? Options: The Holy Spirit / An angel / God the Son, Jesus Christ / God the Father. Key: God the Son, Jesus Christ.

- **Fix:** The wrong option "Jesus Christ, who is not living" (for the helper and comforter) says Jesus is dead, which contradicts the faith being taught and would offend Christian families.
- **Corrected text:** Wrong option: "Jesus Christ only" (key unchanged: The Holy Spirit).

## Keep as written

`cre6.talents.verses`, `cre6.talents.use`, `cre6.marriage.facts`, `cre6.marriage.meaning`, `cre6.earlymarriage.results`, `cre6.earlymarriage.values`, `cre6.rest.facts`, `cre6.rest.meaning`, `cre6.leisure.use`, `cre6.leisure.values`, `cre6.inspired.verse` (teacher to confirm: Moses named as an author (traditional authorship of the first five books)), `cre6.inspired.meaning`, `cre6.translation.reasons`, `cre6.translation.advantages`, `cre6.ten.outline`, `cre6.ten.situation`, `cre6.ten.values`, `cre6.ten.lessons`, `cre6.samson.facts`, `cre6.samson.lessons`, `cre6.elisha.facts`, `cre6.elisha.faith`, `cre6.jacob.facts`, `cre6.disciples.facts`, `cre6.disciples.today`, `cre6.temptations.facts`, `cre6.temptations.today`, `cre6.officer.facts`, `cre6.officer.lessons`, `cre6.bleeding.facts`, `cre6.bleeding.help`, `cre6.lazarus.facts`, `cre6.lazarus.lessons`, `cre6.treasure.facts`, `cre6.treasure.lessons`, `cre6.richman.facts`, `cre6.creed.lines`, `cre6.creed.use`, `cre6.trinity.persons`, `cre6.paul.suffering`, `cre6.paul.firm`, `cre6.unity.verses`, `cre6.unity.meaning`, `cre6.friends.verses`, `cre6.friends.choose`, `cre6.body.bible`, `cre6.body.help`, `cre6.skills.causes`, `cre6.skills.help`, `cre6.life.teaching`, `cre6.life.practice`, `cre6.drugs.verses`, `cre6.drugs.dangers`, `cre6.prevent.agencies`, `cre6.prevent.sayno`

## Across the families

- The Bible facts are right throughout (Judges 15:14-15, 2 Kings 6:1-7, Genesis 32:22-30, Mark 1:16-20, Luke 4 order of temptations, Matthew 8:5-13, Luke 8:43-48, John 11, Matthew 13:44, Luke 16:19-31, 2 Corinthians 6:5-6, Hosea 4:11, Ephesians 5:18). Kenyan facts right: marriage at 18, Childline 116, NACADA.
- One wrong option a Christian family would find offensive: "Jesus Christ, who is not living" (the faith holds that he is risen).
- Safeguarding content (early marriage, gifts for favours, drugs) always names a trusted adult or Childline 116.
- Whitestar audience: the one hungry-child item (Baraka shares his lunch with a hungry child) is already rewritten on qa/builder-fixes (5e2b60e).

## How to sign off

The sheet `docs/qa/blind-review/cre-g6-sign-off.xlsx` has one row per family with the blind verdict, the reason and the corrected text. Fill **Decision** (OK, Change or Drop) and **Comment** yourself. The Decision column is the same one apply-question-review.mjs reads; for this subject the OK ids go into its signed list. The blind verdict column is never read by any script.
