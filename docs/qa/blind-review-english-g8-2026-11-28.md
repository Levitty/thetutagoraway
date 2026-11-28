# Blind review, English Grade 8 (2026-11-28)

Reviewer: Claude (blind pass: every item of english_g8_lang.js, _write.js and _a.js, all six passages and poems and three listening scripts of english_g8_passages.js read and answered before the key; every typed-gap pool checked for a second right answer; every family drawn 60 times on main with the feedback a child reads; British English and Kenyan context checked; no paid calls). A Kenyan English teacher must still confirm. All 131 Grade 8 English families (none had a blind review), as they are on main.

Nothing here is signed off. Every family stays a draft, off for children, until a teacher marks it OK. A blind verdict only says where to look first.

## Counts

| Verdict | Families |
|---|---|
| Keep as written | 105 |
| Fix (corrected text below) | 26 |
| Drop | 0 |
| **Reviewed** | **131** |

Fixed by the qa/builder-fixes branch once it is merged (no change to the family itself): **16** of the families above, marked "fixed by builder-fixes" below.

Wrong or non-unique keys found: **8**.

## Wrong or non-unique keys (read these first)

The key a child would be marked against is wrong, or a second option is also right.

### english8.gradable.choose

Sample draw: Choose the word that completes the sentence correctly. "The soup is ___ perfect.". Options: very / absolutely / more / extremely. Key: absolutely.

- **Fix:** "The bottle is ___ empty." has the wrong option "quite", but with a non-gradable adjective "quite" means completely in British English ("quite empty"), so a second option is right (and a spot sentence "The bottle is quite empty." is marked as the mistake).
- **Corrected text:** In GRADABLE row 3 replace the wrong option "quite" with "fairly"; keep "very" and "more".

### english8.gradable.gap

Sample draw: Type the missing word in the sentence. "Juma is ___ clever for his age.". Key: very.

- **Fix:** "The bottle is ___ empty." has the wrong option "quite", but with a non-gradable adjective "quite" means completely in British English ("quite empty"), so a second option is right (and a spot sentence "The bottle is quite empty." is marked as the mistake). The typed gap is also uncued ("absolutely", "completely", "just" all fit "The soup is ___ perfect."); builder-fixes turns it into a tap question, which keeps the "quite" option.
- **Corrected text:** In GRADABLE row 3 replace the wrong option "quite" with "fairly"; keep "very" and "more".

### english8.gradable.spot

Sample draw: Achieng wrote four sentences with adjectives. One of them has a mistake. Key: Step 4.

- **Fix:** "The bottle is ___ empty." has the wrong option "quite", but with a non-gradable adjective "quite" means completely in British English ("quite empty"), so a second option is right (and a spot sentence "The bottle is quite empty." is marked as the mistake).
- **Corrected text:** In GRADABLE row 3 replace the wrong option "quite" with "fairly"; keep "very" and "more".

### english8.prep.choose

Sample draw: Choose the word that completes the sentence correctly. "The ball is ___ the two goal posts.". Options: beside / between / above / behind. Key: between.

- **Fix:** "We wake up ___ 6 o'clock." and "We eat lunch ___ noon." keep "by" as a wrong option, but "We wake up by 6 o'clock" and "We eat lunch by noon" are good English, so a second option is right (and a spot sentence with "by" is marked as the mistake).
- **Corrected text:** In PREP rows 2 and 7 replace the wrong option "by" with "for".

### english8.prep.gap

Sample draw: Type the missing word in the sentence. "The sports day is ___ Friday.". Key: on.

- **Fix:** "We wake up ___ 6 o'clock." and "We eat lunch ___ noon." keep "by" as a wrong option, but "We wake up by 6 o'clock" and "We eat lunch by noon" are good English, so a second option is right (and a spot sentence with "by" is marked as the mistake). The typed gap is also uncued ("Otieno waited ___ the school gate." takes "by", "near", "outside"); builder-fixes turns it into a tap question, which keeps "by".
- **Corrected text:** In PREP rows 2 and 7 replace the wrong option "by" with "for".

### english8.prep.spot

Sample draw: Kamau wrote four sentences with prepositions. One of them has a mistake. Key: Step 1.

- **Fix:** "We wake up ___ 6 o'clock." and "We eat lunch ___ noon." keep "by" as a wrong option, but "We wake up by 6 o'clock" and "We eat lunch by noon" are good English, so a second option is right (and a spot sentence with "by" is marked as the mistake).
- **Corrected text:** In PREP rows 2 and 7 replace the wrong option "by" with "for".

### english8.cs.comma

Sample draw: Which sentence is correct? Options: You can walk, you can take a bus. / You can walk or you can take a bus. / You can walk, or you can take a bus.. Key: You can walk, or you can take a bus..

- **Fix:** "Achieng sang and Juma danced.", "She ran fast but she lost the race." and "I was tired so I went to bed." are marked wrong for having no comma, but with short clauses the comma before a coordinating conjunction is optional in British English, so the "no comma" option is also right.
- **Corrected text:** Replace every M8_CS_NO_COMMA option with a fused sentence that has neither comma nor conjunction ("Achieng sang Juma danced.", "She ran fast she lost the race.", "I was tired I went to bed."), coded M8_CS_COMMA_SPLICE; or ask "Which sentence joins the two sentences correctly?" and keep only the comma-splice wrongs.

### english8.idiom.fit

Sample draw: Choose the idiom that completes the sentence. "Do not ___ about the surprise party; Mama must not know.". Options: call it a day / let the dog out of the bag / let the cat out of the bag / cost an arm and a leg. Key: let the cat out of the bag.

- **Fix:** "We have dug for six hours. Let us ___ and finish tomorrow." keyed "call it a day", but the wrong option "call it a night" is a real idiom with the same meaning at the end of a working evening.
- **Corrected text:** Replace the wrong option "call it a night" with "call it a week".

## Fix

### english8.read.sequence.a

Sample draw: Which event happened first in the story? Options: Otieno fell asleep at his desk. / Mrs Akinyi asked the school for a bursary. / Otieno bought new books with the bursary. / Otieno sold mandazi at the bus stage after school.. Key: Otieno sold mandazi at the bus stage after school..

- **Fix:** The passage "The Boy Who Sold Mandazi" is a poverty story: a thirteen-year-old in "a small house" sells food after school to pay for his books and exam fees, falls asleep in class and is given a bursary. Against the Whitestar audience rule (fees over 100k; no deprived-child content). The rows on it are otherwise sound.
- **Corrected text:** english_g8_passages.js, mandazi text: "Otieno was thirteen and lived near Kisumu. He wanted to go on the class trip to Kakamega Forest, so every afternoon, when school ended, he carried a basket of his aunt's mandazi to the bus stage and sold them to passengers to save for it. Some boys laughed at him. \"Why do you sell food like a woman?\" they asked. Otieno only smiled and counted his coins. One day his teacher, Mrs Akinyi, saw him asleep at his desk. After class she asked what was wrong. Otieno told her the truth. The next week she helped the class hold a cake sale for the trip. Otieno still sold mandazi on Saturdays, but now he had time to study every evening." Rows: "bursary" ctx -> "In the passage, what does the word \"stage\" mean?" (a place where buses stop for passengers); order wrongs "Mrs Akinyi asked the school for a bursary." -> "Mrs Akinyi helped the class hold a cake sale."; main key "A boy sells mandazi to save for a class trip and gets help from his teacher."; summary key "Otieno sells mandazi to save for a class trip; his teacher notices he is tired and helps the class raise the money."; summary key idea "Mrs Akinyi helped the class hold a cake sale."; infer row 2 key "He worked hard for something he wanted."

### english8.read.context.a

Sample draw: What does the passage show about Grandmother? Options: She is selfish. / She is afraid of her neighbours. / She is generous and wise. / She is careless.. Key: She is generous and wise..

- **Fix:** The passage "The Boy Who Sold Mandazi" is a poverty story: a thirteen-year-old in "a small house" sells food after school to pay for his books and exam fees, falls asleep in class and is given a bursary. Against the Whitestar audience rule (fees over 100k; no deprived-child content). The rows on it are otherwise sound.
- **Corrected text:** english_g8_passages.js, mandazi text: "Otieno was thirteen and lived near Kisumu. He wanted to go on the class trip to Kakamega Forest, so every afternoon, when school ended, he carried a basket of his aunt's mandazi to the bus stage and sold them to passengers to save for it. Some boys laughed at him. \"Why do you sell food like a woman?\" they asked. Otieno only smiled and counted his coins. One day his teacher, Mrs Akinyi, saw him asleep at his desk. After class she asked what was wrong. Otieno told her the truth. The next week she helped the class hold a cake sale for the trip. Otieno still sold mandazi on Saturdays, but now he had time to study every evening." Rows: "bursary" ctx -> "In the passage, what does the word \"stage\" mean?" (a place where buses stop for passengers); order wrongs "Mrs Akinyi asked the school for a bursary." -> "Mrs Akinyi helped the class hold a cake sale."; main key "A boy sells mandazi to save for a class trip and gets help from his teacher."; summary key "Otieno sells mandazi to save for a class trip; his teacher notices he is tired and helps the class raise the money."; summary key idea "Mrs Akinyi helped the class hold a cake sale."; infer row 2 key "He worked hard for something he wanted."

### english8.read.questions.a

Sample draw: What does the passage show about Grandmother? Options: She is selfish. / She is afraid of her neighbours. / She is careless. / She is generous and wise.. Key: She is generous and wise..

- **Fix:** The passage "The Boy Who Sold Mandazi" is a poverty story: a thirteen-year-old in "a small house" sells food after school to pay for his books and exam fees, falls asleep in class and is given a bursary. Against the Whitestar audience rule (fees over 100k; no deprived-child content). The rows on it are otherwise sound.
- **Corrected text:** english_g8_passages.js, mandazi text: "Otieno was thirteen and lived near Kisumu. He wanted to go on the class trip to Kakamega Forest, so every afternoon, when school ended, he carried a basket of his aunt's mandazi to the bus stage and sold them to passengers to save for it. Some boys laughed at him. \"Why do you sell food like a woman?\" they asked. Otieno only smiled and counted his coins. One day his teacher, Mrs Akinyi, saw him asleep at his desk. After class she asked what was wrong. Otieno told her the truth. The next week she helped the class hold a cake sale for the trip. Otieno still sold mandazi on Saturdays, but now he had time to study every evening." Rows: "bursary" ctx -> "In the passage, what does the word \"stage\" mean?" (a place where buses stop for passengers); order wrongs "Mrs Akinyi asked the school for a bursary." -> "Mrs Akinyi helped the class hold a cake sale."; main key "A boy sells mandazi to save for a class trip and gets help from his teacher."; summary key "Otieno sells mandazi to save for a class trip; his teacher notices he is tired and helps the class raise the money."; summary key idea "Mrs Akinyi helped the class hold a cake sale."; infer row 2 key "He worked hard for something he wanted."

### english8.read.setting.a

Sample draw: Which event happened first in the story? Options: Grandmother gave seed to her neighbours. / The rains failed. / The neighbours brought sacks of maize. / Grandmother kept the best seeds in a gourd.. Key: Grandmother kept the best seeds in a gourd..

- **Fix:** The passage "The Boy Who Sold Mandazi" is a poverty story: a thirteen-year-old in "a small house" sells food after school to pay for his books and exam fees, falls asleep in class and is given a bursary. Against the Whitestar audience rule (fees over 100k; no deprived-child content). The rows on it are otherwise sound.
- **Corrected text:** english_g8_passages.js, mandazi text: "Otieno was thirteen and lived near Kisumu. He wanted to go on the class trip to Kakamega Forest, so every afternoon, when school ended, he carried a basket of his aunt's mandazi to the bus stage and sold them to passengers to save for it. Some boys laughed at him. \"Why do you sell food like a woman?\" they asked. Otieno only smiled and counted his coins. One day his teacher, Mrs Akinyi, saw him asleep at his desk. After class she asked what was wrong. Otieno told her the truth. The next week she helped the class hold a cake sale for the trip. Otieno still sold mandazi on Saturdays, but now he had time to study every evening." Rows: "bursary" ctx -> "In the passage, what does the word \"stage\" mean?" (a place where buses stop for passengers); order wrongs "Mrs Akinyi asked the school for a bursary." -> "Mrs Akinyi helped the class hold a cake sale."; main key "A boy sells mandazi to save for a class trip and gets help from his teacher."; summary key "Otieno sells mandazi to save for a class trip; his teacher notices he is tired and helps the class raise the money."; summary key idea "Mrs Akinyi helped the class hold a cake sale."; infer row 2 key "He worked hard for something he wanted."

### english8.read.characters.a

Sample draw: What does the passage show about Otieno? Options: He wanted to leave school. / He worked hard so he could stay in school. / He was ashamed of his work. / He cared only about money.. Key: He worked hard so he could stay in school..

- **Fix:** The passage "The Boy Who Sold Mandazi" is a poverty story: a thirteen-year-old in "a small house" sells food after school to pay for his books and exam fees, falls asleep in class and is given a bursary. Against the Whitestar audience rule (fees over 100k; no deprived-child content). The rows on it are otherwise sound.
- **Corrected text:** english_g8_passages.js, mandazi text: "Otieno was thirteen and lived near Kisumu. He wanted to go on the class trip to Kakamega Forest, so every afternoon, when school ended, he carried a basket of his aunt's mandazi to the bus stage and sold them to passengers to save for it. Some boys laughed at him. \"Why do you sell food like a woman?\" they asked. Otieno only smiled and counted his coins. One day his teacher, Mrs Akinyi, saw him asleep at his desk. After class she asked what was wrong. Otieno told her the truth. The next week she helped the class hold a cake sale for the trip. Otieno still sold mandazi on Saturdays, but now he had time to study every evening." Rows: "bursary" ctx -> "In the passage, what does the word \"stage\" mean?" (a place where buses stop for passengers); order wrongs "Mrs Akinyi asked the school for a bursary." -> "Mrs Akinyi helped the class hold a cake sale."; main key "A boy sells mandazi to save for a class trip and gets help from his teacher."; summary key "Otieno sells mandazi to save for a class trip; his teacher notices he is tired and helps the class raise the money."; summary key idea "Mrs Akinyi helped the class hold a cake sale."; infer row 2 key "He worked hard for something he wanted."

### english8.read.main.a

Sample draw: What is the main idea of the passage? Options: Nyambura worries about seed. / A gourd is kept on a shelf. / Grandmother shares her seeds in a drought and the village is rewarded. / The rains fail every year.. Key: Grandmother shares her seeds in a drought and the village is rewarded..

- **Fix:** The passage "The Boy Who Sold Mandazi" is a poverty story: a thirteen-year-old in "a small house" sells food after school to pay for his books and exam fees, falls asleep in class and is given a bursary. Against the Whitestar audience rule (fees over 100k; no deprived-child content). The rows on it are otherwise sound.
- **Corrected text:** english_g8_passages.js, mandazi text: "Otieno was thirteen and lived near Kisumu. He wanted to go on the class trip to Kakamega Forest, so every afternoon, when school ended, he carried a basket of his aunt's mandazi to the bus stage and sold them to passengers to save for it. Some boys laughed at him. \"Why do you sell food like a woman?\" they asked. Otieno only smiled and counted his coins. One day his teacher, Mrs Akinyi, saw him asleep at his desk. After class she asked what was wrong. Otieno told her the truth. The next week she helped the class hold a cake sale for the trip. Otieno still sold mandazi on Saturdays, but now he had time to study every evening." Rows: "bursary" ctx -> "In the passage, what does the word \"stage\" mean?" (a place where buses stop for passengers); order wrongs "Mrs Akinyi asked the school for a bursary." -> "Mrs Akinyi helped the class hold a cake sale."; main key "A boy sells mandazi to save for a class trip and gets help from his teacher."; summary key "Otieno sells mandazi to save for a class trip; his teacher notices he is tired and helps the class raise the money."; summary key idea "Mrs Akinyi helped the class hold a cake sale."; infer row 2 key "He worked hard for something he wanted."

### english8.read.lesson.a

Sample draw: What is the main idea of the passage? Options: A boy lives near Kisumu. / A boy hates his classmates. / A boy sells mandazi to pay for school and gets help from his teacher. / A teacher sells mandazi.. Key: A boy sells mandazi to pay for school and gets help from his teacher..

- **Fix:** The passage "The Boy Who Sold Mandazi" is a poverty story: a thirteen-year-old in "a small house" sells food after school to pay for his books and exam fees, falls asleep in class and is given a bursary. Against the Whitestar audience rule (fees over 100k; no deprived-child content). The rows on it are otherwise sound.
- **Corrected text:** english_g8_passages.js, mandazi text: "Otieno was thirteen and lived near Kisumu. He wanted to go on the class trip to Kakamega Forest, so every afternoon, when school ended, he carried a basket of his aunt's mandazi to the bus stage and sold them to passengers to save for it. Some boys laughed at him. \"Why do you sell food like a woman?\" they asked. Otieno only smiled and counted his coins. One day his teacher, Mrs Akinyi, saw him asleep at his desk. After class she asked what was wrong. Otieno told her the truth. The next week she helped the class hold a cake sale for the trip. Otieno still sold mandazi on Saturdays, but now he had time to study every evening." Rows: "bursary" ctx -> "In the passage, what does the word \"stage\" mean?" (a place where buses stop for passengers); order wrongs "Mrs Akinyi asked the school for a bursary." -> "Mrs Akinyi helped the class hold a cake sale."; main key "A boy sells mandazi to save for a class trip and gets help from his teacher."; summary key "Otieno sells mandazi to save for a class trip; his teacher notices he is tired and helps the class raise the money."; summary key idea "Mrs Akinyi helped the class hold a cake sale."; infer row 2 key "He worked hard for something he wanted."

### english8.read.keypoints.a

Sample draw: Which is the best summary of the passage? Options: The rains failed and everyone left. / Nyambura planted alone. / When the rains failed, Grandmother shared her seed with neighbours, and later the whole village had a harvest and thanked her. / Grandmother kept her seed and sold it.. Key: When the rains failed, Grandmother shared her seed with neighbours, and later the whole village had a harvest and thanked her..

- **Fix:** The passage "The Boy Who Sold Mandazi" is a poverty story: a thirteen-year-old in "a small house" sells food after school to pay for his books and exam fees, falls asleep in class and is given a bursary. Against the Whitestar audience rule (fees over 100k; no deprived-child content). The rows on it are otherwise sound.
- **Corrected text:** english_g8_passages.js, mandazi text: "Otieno was thirteen and lived near Kisumu. He wanted to go on the class trip to Kakamega Forest, so every afternoon, when school ended, he carried a basket of his aunt's mandazi to the bus stage and sold them to passengers to save for it. Some boys laughed at him. \"Why do you sell food like a woman?\" they asked. Otieno only smiled and counted his coins. One day his teacher, Mrs Akinyi, saw him asleep at his desk. After class she asked what was wrong. Otieno told her the truth. The next week she helped the class hold a cake sale for the trip. Otieno still sold mandazi on Saturdays, but now he had time to study every evening." Rows: "bursary" ctx -> "In the passage, what does the word \"stage\" mean?" (a place where buses stop for passengers); order wrongs "Mrs Akinyi asked the school for a bursary." -> "Mrs Akinyi helped the class hold a cake sale."; main key "A boy sells mandazi to save for a class trip and gets help from his teacher."; summary key "Otieno sells mandazi to save for a class trip; his teacher notices he is tired and helps the class raise the money."; summary key idea "Mrs Akinyi helped the class hold a cake sale."; infer row 2 key "He worked hard for something he wanted."

### english8.read.images.a

Sample draw: In the passage, what does the word "passengers" mean? Options: people who sell food / teachers at a school / people who laugh at others / people travelling on a bus. Key: people travelling on a bus.

- **Fix:** The passage "The Boy Who Sold Mandazi" is a poverty story: a thirteen-year-old in "a small house" sells food after school to pay for his books and exam fees, falls asleep in class and is given a bursary. Against the Whitestar audience rule (fees over 100k; no deprived-child content). The rows on it are otherwise sound.
- **Corrected text:** english_g8_passages.js, mandazi text: "Otieno was thirteen and lived near Kisumu. He wanted to go on the class trip to Kakamega Forest, so every afternoon, when school ended, he carried a basket of his aunt's mandazi to the bus stage and sold them to passengers to save for it. Some boys laughed at him. \"Why do you sell food like a woman?\" they asked. Otieno only smiled and counted his coins. One day his teacher, Mrs Akinyi, saw him asleep at his desk. After class she asked what was wrong. Otieno told her the truth. The next week she helped the class hold a cake sale for the trip. Otieno still sold mandazi on Saturdays, but now he had time to study every evening." Rows: "bursary" ctx -> "In the passage, what does the word \"stage\" mean?" (a place where buses stop for passengers); order wrongs "Mrs Akinyi asked the school for a bursary." -> "Mrs Akinyi helped the class hold a cake sale."; main key "A boy sells mandazi to save for a class trip and gets help from his teacher."; summary key "Otieno sells mandazi to save for a class trip; his teacher notices he is tired and helps the class raise the money."; summary key idea "Mrs Akinyi helped the class hold a cake sale."; infer row 2 key "He worked hard for something he wanted."

### english8.interview.polite

Sample draw: You want to know how long a carpenter has worked. Which question is polite? Options: You are old, are you not? / Have you been a carpenter long, yes or no? / May I ask how long you have been a carpenter? / How old are you, anyway?. Key: May I ask how long you have been a carpenter?.

- **Fix:** The question ends with a full stop, not a question mark: the items in english_g8_a.js are written "... Which is the polite way to disagree." and core.js asQuestion() adds "?" only when the question word follows ".", "?" or "!", not a closing quotation mark ('..." Which is ...').
- **Corrected text:** In core.js let Q_WORD also match after a closing quote: (^/[.?!]["'”’]?\s+); or end each item in english_g8_a.js with "?". One change fixes every family below that carries this reason.

### english8.disagree.polite

Sample draw: A friend says: "The new rule on school uniform is unfair." You think it is fair. Which is the honest and polite reply? Options: No, it is not unfair. It is not, and that is all. / I hear you, but I think the rule is fair, because it keeps us all looking the same. / Yes, it is unfair. / You always complain about everything, so nobody cares what you think.. Key: I hear you, but I think the rule is fair, because it keeps us all looking the same..

- **Fix:** The question ends with a full stop, not a question mark: the items in english_g8_a.js are written "... Which is the polite way to disagree." and core.js asQuestion() adds "?" only when the question word follows ".", "?" or "!", not a closing quotation mark ('..." Which is ...').
- **Corrected text:** In core.js let Q_WORD also match after a closing quote: (^/[.?!]["'”’]?\s+); or end each item in english_g8_a.js with "?". One change fixes every family below that carries this reason.

### english8.reference.pick

Sample draw: Which is the best reference to read a long article on the history of the Kenya-Uganda railway? Options: a dictionary / a telephone directory / an encyclopaedia / a thesaurus. Key: an encyclopaedia.

- **Fix:** The question ends with a full stop, not a question mark: the items in english_g8_a.js are written "... Which is the polite way to disagree." and core.js asQuestion() adds "?" only when the question word follows ".", "?" or "!", not a closing quotation mark ('..." Which is ...'). Also: "an atlas" is coded M8_X_RU_THESAURUS_DICTIONARY in rows 1 and 5, so a child who picks the atlas reads the line about mixing up a dictionary and a thesaurus.
- **Corrected text:** In core.js let Q_WORD also match after a closing quote: (^/[.?!]["'”’]?\s+); or end each item in english_g8_a.js with "?". One change fixes every family below that carries this reason. Code "an atlas" in rows 1 and 5 as RU_WRONG_BOOK.

### english8.dialogue.find

Sample draw: In a story, the narrator says three times: "And still the rain did not come." What is repeated. Options: the name of the village / the word "and" only / nothing is repeated / the line that the rain did not come. Key: the line that the rain did not come.

- **Fix:** The question ends with a full stop, not a question mark: the items in english_g8_a.js are written "... Which is the polite way to disagree." and core.js asQuestion() adds "?" only when the question word follows ".", "?" or "!", not a closing quotation mark ('..." Which is ...').
- **Corrected text:** In core.js let Q_WORD also match after a closing quote: (^/[.?!]["'”’]?\s+); or end each item in english_g8_a.js with "?". One change fixes every family below that carries this reason.

### english8.dialogue.why

Sample draw: Two old friends meet. One says: "You never visit any more." The other replies: "I have been busy." Why does the writer use this dialogue. Options: to show that the two friends talked / to show what time it was / to make the story longer / to show that the friends are drifting apart. Key: to show that the friends are drifting apart.

- **Fix:** The question ends with a full stop, not a question mark: the items in english_g8_a.js are written "... Which is the polite way to disagree." and core.js asQuestion() adds "?" only when the question word follows ".", "?" or "!", not a closing quotation mark ('..." Which is ...').
- **Corrected text:** In core.js let Q_WORD also match after a closing quote: (^/[.?!]["'”’]?\s+); or end each item in english_g8_a.js with "?". One change fixes every family below that carries this reason.

### english8.visual.link

Sample draw: A text says: "The price of a bag of maize went up every month from January to June." Which visual best supports it. Options: a line graph of the maize price from January to June / a diagram of a maize plant / a map of the market / a photograph of a green maize farm in Trans Nzoia. Key: a line graph of the maize price from January to June.

- **Fix:** The question ends with a full stop, not a question mark: the items in english_g8_a.js are written "... Which is the polite way to disagree." and core.js asQuestion() adds "?" only when the question word follows ".", "?" or "!", not a closing quotation mark ('..." Which is ...').
- **Corrected text:** In core.js let Q_WORD also match after a closing quote: (^/[.?!]["'”’]?\s+); or end each item in english_g8_a.js with "?". One change fixes every family below that carries this reason.

### english8.character.trait

Sample draw: A story says: "Wanjiru laughed at the new girl's torn shoes and told the whole class." Which is the best description of Wanjiru. Options: Wanjiru is unkind: she laughs at the new girl's shoes. / Wanjiru is a funny girl who likes to make the class laugh. / Wanjiru is clever. / Wanjiru is unkind.. Key: Wanjiru is unkind: she laughs at the new girl's shoes..

- **Fix:** "Amina gave her last coin to the blind man at the gate, though she had not eaten all day." puts a hungry child on screen (Whitestar audience rule); "the new girl's torn shoes" leans the same way. The question ends with a full stop, not a question mark: the items in english_g8_a.js are written "... Which is the polite way to disagree." and core.js asQuestion() adds "?" only when the question word follows ".", "?" or "!", not a closing quotation mark ('..." Which is ...').
- **Corrected text:** "Amina gave her last coin to the blind man at the gate, though she had been saving it for a storybook." and "Wanjiru laughed at the new girl's accent and told the whole class." In core.js let Q_WORD also match after a closing quote: (^/[.?!]["'”’]?\s+); or end each item in english_g8_a.js with "?". One change fixes every family below that carries this reason.

### english8.inanimate.trait

Sample draw: "The proud road ran ahead of us, / Never stopping to wait." What is the road like in these lines. Options: kind and gentle / proud and impatient / the road really runs / humble and patient. Key: proud and impatient.

- **Fix:** The question ends with a full stop, not a question mark: the items in english_g8_a.js are written "... Which is the polite way to disagree." and core.js asQuestion() adds "?" only when the question word follows ".", "?" or "!", not a closing quotation mark ('..." Which is ...').
- **Corrected text:** In core.js let Q_WORD also match after a closing quote: (^/[.?!]["'”’]?\s+); or end each item in english_g8_a.js with "?". One change fixes every family below that carries this reason.

### english8.idiom.mean

Sample draw: "Losing the first race was a blessing in disguise for Akinyi: she trained harder and won the county title." What does the idiom mean here. Options: a good thing that led to something bad / a gift wrapped in paper / a bad thing that led to something good / a hidden prayer. Key: a bad thing that led to something good.

- **Fix:** The question ends with a full stop, not a question mark: the items in english_g8_a.js are written "... Which is the polite way to disagree." and core.js asQuestion() adds "?" only when the question word follows ".", "?" or "!", not a closing quotation mark ('..." Which is ...').
- **Corrected text:** In core.js let Q_WORD also match after a closing quote: (^/[.?!]["'”’]?\s+); or end each item in english_g8_a.js with "?". One change fixes every family below that carries this reason.

## Keep as written

`english8.compound.choose`, `english8.compound.gap` (fixed by builder-fixes: the pool has no cue, so a typed answer that is good English is marked wrong ("My two ___ came to the party." keyed "mothers-in-law"; "Mama put the cups in the ___." keyed "cupboard" ("kitchen", "sink" fit)); gap_cue.js in qa/builder-fixes draws an uncued pool as a tap question. Note the tap version then repeats the .choose family of the same pool until the items get cues.), `english8.compound.spot`, `english8.collective.choose`, `english8.collective.gap` (fixed by builder-fixes: the pool has no cue, so a typed answer that is good English is marked wrong ("A ___ of fish" keyed "school" ("shoal" is right); "A ___ of bananas" ("hand")); gap_cue.js in qa/builder-fixes draws an uncued pool as a tap question. Note the tap version then repeats the .choose family of the same pool until the items get cues.), `english8.collective.spot`, `english8.auxiliary.choose`, `english8.auxiliary.gap` (fixed by builder-fixes: the pool has no cue, so a typed answer that is good English is marked wrong ("She ___ just finished her homework." keyed "has" ("had" fits); "I ___ ready for the test." ("was")); gap_cue.js in qa/builder-fixes draws an uncued pool as a tap question. Note the tap version then repeats the .choose family of the same pool until the items get cues.), `english8.auxiliary.spot`, `english8.tense.choose`, `english8.tense.gap` (fixed by builder-fixes: the pool has no cue, so a typed answer that is good English is marked wrong ("Achieng ___ to school every day." keyed "walks" ("goes", "runs")); gap_cue.js in qa/builder-fixes draws an uncued pool as a tap question. Note the tap version then repeats the .choose family of the same pool until the items get cues.), `english8.tense.spot`, `english8.fd.degree.choose`, `english8.fd.degree.gap` (fixed by builder-fixes: the pool has no cue, so a typed answer that is good English is marked wrong ("The mandazi were ___ tasty" keyed "very" ("so", "really")); gap_cue.js in qa/builder-fixes draws an uncued pool as a tap question. Note the tap version then repeats the .choose family of the same pool until the items get cues.), `english8.fd.degree.spot`, `english8.fd.place` ("She arrives on time always." and "The boys are noisy sometimes the." are marked wrong: the first is only unusual, and the second is wrong only because of a stray "the" ("The boys are noisy sometimes." is good English). Weak distractors; teacher to confirm.), `english8.reflexive.choose`, `english8.reflexive.gap` (fixed by builder-fixes: the pool has no cue, so a typed answer that is good English is marked wrong ("Everyone ___ ready for the trip." keyed "is" ("was"); "Someone ___ left a bag" ("had")); gap_cue.js in qa/builder-fixes draws an uncued pool as a tap question. Note the tap version then repeats the .choose family of the same pool until the items get cues.), `english8.reflexive.spot`, `english8.conj.choose`, `english8.conj.gap` (fixed by builder-fixes: the pool has no cue, so a typed answer that is good English is marked wrong ("We stayed indoors ___ it was raining." keyed "because" ("as", "since"); "Wait here ___ I come back." ("till")); gap_cue.js in qa/builder-fixes draws an uncued pool as a tap question. Note the tap version then repeats the .choose family of the same pool until the items get cues.), `english8.conj.spot`, `english8.demo.choose`, `english8.demo.gap` (fixed by builder-fixes: the pool has no cue, so a typed answer that is good English is marked wrong ("___ books on my desk are mine." keyed "These" ("Those")); gap_cue.js in qa/builder-fixes draws an uncued pool as a tap question. Note the tap version then repeats the .choose family of the same pool until the items get cues.), `english8.demo.spot`, `english8.advform.choose`, `english8.advform.gap` (fixed by builder-fixes: the pool has no cue, so a typed answer that is good English is marked wrong ("Wanjiru sings very ___." keyed "well" ("loudly", "sweetly")); gap_cue.js in qa/builder-fixes draws an uncued pool as a tap question. Note the tap version then repeats the .choose family of the same pool until the items get cues.), `english8.advform.spot`, `english8.phrasal.choose`, `english8.phrasal.gap` (fixed by builder-fixes: the pool has no cue, so a typed answer that is good English is marked wrong ("Please ___ the light when you leave." keyed "turn off" ("switch off")); gap_cue.js in qa/builder-fixes draws an uncued pool as a tap question. Note the tap version then repeats the .choose family of the same pool until the items get cues.), `english8.phrasal.spot`, `english8.phrasal.mean`, `english8.cs.conj.choose`, `english8.cs.conj.gap` (fixed by builder-fixes: the pool has no cue, so a typed answer that is good English is marked wrong ("She ran fast, ___ she lost the race." keyed "but" ("yet")); gap_cue.js in qa/builder-fixes draws an uncued pool as a tap question. Note the tap version then repeats the .choose family of the same pool until the items get cues.), `english8.cs.conj.spot`, `english8.passive.choose`, `english8.passive.gap` (fixed by builder-fixes: the pool has no cue, so a typed answer that is good English is marked wrong ("The window ___ broken by the wind." keyed "was" ("is", "got")); gap_cue.js in qa/builder-fixes draws an uncued pool as a tap question. Note the tap version then repeats the .choose family of the same pool until the items get cues.), `english8.passive.spot`, `english8.passive.voice`, `english8.tag.choose`, `english8.tag.gap` (Typed answers are unique; on builder-fixes this pool (no cues) becomes a tap question anyway.), `english8.tag.spot`, `english8.punct.choose`, `english8.punct.spot`, `english8.spelling.choose`, `english8.spelling.gap` (fixed by builder-fixes: the pool has no cue, so a typed answer that is good English is marked wrong ("Please ___ the red beans from the green ones." keyed "separate" ("sort")); gap_cue.js in qa/builder-fixes draws an uncued pool as a tap question. Note the tap version then repeats the .choose family of the same pool until the items get cues.), `english8.spelling.spot`, `english8.affix.choose`, `english8.affix.gap` (fixed by builder-fixes: the pool has no cue, so a typed answer that is good English is marked wrong ("The boys had a ___ about the rules." keyed "disagreement" ("discussion", "quarrel")); gap_cue.js in qa/builder-fixes draws an uncued pool as a tap question. Note the tap version then repeats the .choose family of the same pool until the items get cues.), `english8.affix.spot`, `english8.affix.mean`, `english8.figure.choose`, `english8.figure.gap`, `english8.figure.spot`, `english8.figure.mean`, `english8.person`, `english8.flash`, `english8.poem.choose`, `english8.poem.gap` (fixed by builder-fixes: the pool has no cue, so a typed answer that is good English is marked wrong ("The voice that speaks in a poem is the ___." keyed "persona" ("speaker"); "The beat ... is its ___." ("metre")); gap_cue.js in qa/builder-fixes draws an uncued pool as a tap question. Note the tap version then repeats the .choose family of the same pool until the items get cues.), `english8.poem.spot`, `english8.silent.choose`, `english8.silent.gap`, `english8.silent.spot`, `english8.silent.spell.choose`, `english8.silent.spell.gap` (fixed by builder-fixes: the pool has no cue, so a typed answer that is good English is marked wrong ("Spell the tool used to cut: ___." keyed "knife" ("saw", "panga")); gap_cue.js in qa/builder-fixes draws an uncued pool as a tap question. Note the tap version then repeats the .choose family of the same pool until the items get cues.), `english8.read.sequence.b` ("Grandmother's Seeds" (a drought, families with no seed) and "The Bridge at Mto Mkubwa" (children kept from school by a river) are hardship stories told as community action; kept, teacher to confirm against the audience rule.), `english8.read.context.b`, `english8.read.questions.b`, `english8.read.setting.b`, `english8.read.characters.b`, `english8.read.main.b`, `english8.read.lesson.b`, `english8.read.persona.a`, `english8.read.persona.b`, `english8.read.message.a`, `english8.read.message.b`, `english8.read.pmain.a`, `english8.read.pmain.b`, `english8.read.keypoints.b`, `english8.read.images.b`, `english8.listen.main.a`, `english8.listen.main.b`, `english8.listen.cause.a`, `english8.listen.cause.b`, `english8.listen.specific.a`, `english8.listen.specific.b`, `english8.phone.polite`, `english8.phone.polite.spot`, `english8.interview.polite.spot`, `english8.disagree.polite.spot`, `english8.connector.choose`, `english8.connector.find` (Questions end with the quoted sentence and no question mark ("Which word is the conjunction in this sentence: \"...\""); add "?" with the core.js fix above.), `english8.connector.order`, `english8.strategy.choose`, `english8.strategy.spot`, `english8.reference.use`, `english8.visual.type`, `english8.visual.read`, `english8.character.relation`, `english8.process.step`, `english8.process.order`, `english8.myth.kind`, `english8.myth.lesson`, `english8.myth.order`, `english8.inanimate.who` (Questions end with the quoted lines and no question mark; add "?" with the core.js fix.)

## Across the families

- Wrong or non-unique keys: "quite empty" (quite means completely with a non-gradable adjective), "by 6 o'clock" and "by noon", the comma before and/but/so between short clauses, and "call it a night". Each spreads to the choose, gap and spot families of its pool.
- Fixed by builder-fixes: 16 typed-gap families have no cue, so good English is marked wrong ("Achieng ___ to school every day." keyed "walks"); gap_cue.js turns them into tap questions. Once merged they repeat their .choose family until someone adds cues.
- Not fixed by builder-fixes: core.js adds a question mark only after ".", "?" or "!", so questions in english_g8_a.js that follow a quotation end with a full stop ("... \"Homework does not help anyone.\" Which is the polite way to disagree."). One regex change fixes 9 families; English Grade 7 wave has the same.
- Whitestar audience: the reading passage "The Boy Who Sold Mandazi" (a boy hawking food to pay his exam fees, then a bursary) is shown in all nine story "a" families; rewritten as saving for a class trip. Also a child who "had not eaten all day".

## How to sign off

The sheet `docs/qa/blind-review/english-g8-sign-off.xlsx` has one row per family with the blind verdict, the reason and the corrected text. Fill **Decision** (OK, Change or Drop) and **Comment** yourself. The Decision column is the same one apply-question-review.mjs reads; for this subject the OK ids go into its signed list. The blind verdict column is never read by any script.
