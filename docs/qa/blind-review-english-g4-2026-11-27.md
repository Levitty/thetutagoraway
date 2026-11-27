# Blind review, English Grade 4 (2026-11-27)

Reviewer: Claude (blind pass: every item of every pool read in families/english_g4_a.js and answered before reading its key; each wrong option tested as possible good English; no paid calls). The 14 families of the 19 Nov questions wave (families/english_g4_a.js: family words, SMS, I like ... but ..., choosing a book, interrupting politely, gestures and faces, very ... but ...). The other 147 Grade 4 English families had their blind review on 13 Nov (docs/qa/review-english-g4-2026-11-13.md). Each pool feeds a choose and a spot family, so one fix changes both.

Nothing here is signed off. Every family stays a draft, off for children, until a teacher marks it OK. A blind verdict only says where to look first.

## Counts

| Verdict | Families |
|---|---|
| Keep as written | 8 |
| Fix (corrected text below) | 6 |
| Drop | 0 |
| **Reviewed** | **14** |

Wrong or non-unique keys found: **0**.

## Fix

### english4.family.choose

Sample draw: Choose the word that completes the sentence. "My father's sister is my ___.". Options: uncle / cousin / aunt / niece. Key: aunt.

- **Fix:** "Big sister" is standard English (informal but correct), so the wrong option "big" in "Achieng was born before me. She is my ___ sister" marks a correct answer wrong; the spot hint also says not to use "big".
- **Corrected text:** In the older-sister item change the wrong options to "old", "large", "tall" (keep "older/elder" as the key). In english4.family.spot change the second hint to: "Say younger or older for brothers and sisters, not small or tall."

### english4.family.spot

Sample draw: Baraka wrote four sentences about family members. One of them has a mistake. Key: Step 2.

- **Fix:** "Big sister" is standard English (informal but correct), so the wrong option "big" in "Achieng was born before me. She is my ___ sister" marks a correct answer wrong; the spot hint also says not to use "big".
- **Corrected text:** In the older-sister item change the wrong options to "old", "large", "tall" (keep "older/elder" as the key). In english4.family.spot change the second hint to: "Say younger or older for brothers and sisters, not small or tall."

### english4.sms.choose

Sample draw: Baraka wants his friend Kibet to bring his ball tomorrow. Which SMS is best? Options: Please bring your ball tomorrow. / Kibet, bring ur bal 2mrw / Hi Kibet, please bring your ball to school tomorrow. Baraka / Hi Kibet, please bring it with you when you come. Baraka. Key: Hi Kibet, please bring your ball to school tomorrow. Baraka.

- **Fix:** The meeting item's reason says parents need "the new day, time and place", but the keyed SMS gives no place, so the reason argues against its own key.
- **Corrected text:** Key: "Dear parents, the meeting is now on Friday at 2 pm in the school hall. Mr Kamau". Reason: "The parents need the new day, time and place, and who the SMS is from."

### english4.sms.spot

Sample draw: Fatuma wrote four sentences as four text messages. One of them has a mistake. Key: Step 2.

- **Fix:** Same pool as english4.sms.choose: the meeting SMS has no place though the reason asks for one.
- **Corrected text:** As english4.sms.choose: add "in the school hall" to the keyed meeting SMS.

### english4.verybut.choose

Sample draw: Choose the word that completes the sentence. "The market is very ___ but it is far.". Options: cheapest / cheaper / much cheap / cheap. Key: cheap.

- **Fix:** "And" is also good English in three items ("The phone is very cheap and it breaks easily", "The road is very short and it is very rough", "The dress is very pretty and it is too small for me"): a child choosing "and" is not wrong, and in the spot family a correct sentence can be shown as the mistake.
- **Corrected text:** Replace the wrong option "and" with "or" in the phone, road and dress items ("The phone is very cheap or it breaks easily" is wrong in meaning); keep "so" and "because". Change the spot topic from "about things at the market" to "about things we buy and use".

### english4.verybut.spot

Sample draw: Kiprono wrote four sentences about things at the market. One of them has a mistake. Key: Step 4.

- **Fix:** "And" is also good English in three items ("The phone is very cheap and it breaks easily", "The road is very short and it is very rough", "The dress is very pretty and it is too small for me"): a child choosing "and" is not wrong, and in the spot family a correct sentence can be shown as the mistake.
- **Corrected text:** Replace the wrong option "and" with "or" in the phone, road and dress items ("The phone is very cheap or it breaks easily" is wrong in meaning); keep "so" and "because". Change the spot topic from "about things at the market" to "about things we buy and use".

## Keep as written

`english4.likebut.choose`, `english4.likebut.spot`, `english4.book.choose`, `english4.book.spot`, `english4.interrupt.choose` (the assembly item is not an interruption (the headteacher asks for questions); a teacher may prefer a different scene), `english4.interrupt.spot`, `english4.cues.read`, `english4.cues.use` (some wrong options are too silly to tempt ("pointing at him with your foot", "frown and smile at the same time"))

## Across the families

- No keyed answer was wrong. The two real problems are wrong options that are acceptable English ("big sister"; "and" in the very ... but items), which mark a correct child wrong.
- Names, places and things (matatu, ugali, chapati, Kitale, Nyeri) fit a Kenyan Grade 4 reader; sentences are short.

## How to sign off

The sheet `docs/qa/blind-review/english-g4-sign-off.xlsx` has one row per family with the blind verdict, the reason and the corrected text. Fill **Decision** (OK, Change or Drop) and **Comment** yourself. The Decision column is the same one apply-question-review.mjs reads; for this subject the OK ids go into its signed list. The blind verdict column is never read by any script.
