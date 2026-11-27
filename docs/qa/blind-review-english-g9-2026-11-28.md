# Blind review, English Grade 9 (2026-11-28)

Reviewer: Claude (blind pass: every row of english_g9_a.js, _b.js and _c.js, the four prose texts, two poems, two play scenes and three listening scripts of english_g9_passages.js read and answered before the key; every family drawn 60 times on main with the feedback a child reads; British English and Kenyan context checked; no paid calls). A Kenyan English teacher must still confirm. All 139 Grade 9 English families (none had a blind review), as they are on main.

Nothing here is signed off. Every family stays a draft, off for children, until a teacher marks it OK. A blind verdict only says where to look first.

## Counts

| Verdict | Families |
|---|---|
| Keep as written | 72 |
| Fix (corrected text below) | 67 |
| Drop | 0 |
| **Reviewed** | **139** |

Fixed by the qa/builder-fixes branch once it is merged (no change to the family itself): **22** of the families above, marked "fixed by builder-fixes" below.

Wrong or non-unique keys found: **21**.

## Wrong or non-unique keys (read these first)

The key a child would be marked against is wrong, or a second option is also right.

### english9.qt.direct

Sample draw: Which is correct? There is a ___ of milk in the cup. Options: many / few / couple / little. Key: little.

- **Fix:** "There is a ___ of milk in the cup." is keyed "little", which makes "a little of milk": not English. The other options make it worse, so no option is right. Also: Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** "Which is correct? There is a ___ milk in the cup." (little; wrong few, many, couple). Also: In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.rp.story

Sample draw: Which question asks about belonging? Options: What bag is whom? / Who bag is this? / Whose bag is this? / Which bag is this person?. Key: Whose bag is this?.

- **Fix:** "Which sentence is correct?" keys "The dog that barked ran away." with "The dog who barked ran away." as wrong, but "who" for an animal is accepted in modern English, and "which" (not offered) is right too. Also: Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** Replace the wrong option "The dog who barked ran away." with "The dog what barked ran away." Also: In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.nf.direct

Sample draw: The noun formed from child is... Options: children / childly / childhood / childish. Key: childhood.

- **Fix:** "The noun from decide is..." offers "decider", which is also a noun (the deciding game); "The noun from teach is..." offers "teaching", also a noun; "The noun formed from child is..." offers "children", a noun. Without a sentence each has two right answers. Also: Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** Put each in a sentence as the story rows do: "The school made a ___ about uniforms. (decide)" (decision); "Her ___ was spent in a village. (child)" (childhood); "The ___ marked the books. (teach)" (teacher), and keep "decider", "children", "teaching" out of those options. Also: In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.read.predict.a

Sample draw: How will many parents probably respond to the middle path? Options: They will buy more phones. / They will refuse all rules. / They will leave the town. / They may agree.. Key: They may agree..

- **Fix:** Keys cut off mid-phrase in english_g9_passages.js, so the right option is a fragment or only part of the answer and is often the shortest option (a child can answer by length): "how the school could collect", "The writer suggests.", "a small sign showing", "a deep hole drilled", "She helps neighbours send.", "Mama Njoki uses a phone.", "\"You are late.", "People are discussing whether.", "wide paths, a roof", "the cattle, the children"; and "best summary" keys that give one detail ("Parents want phones for safety.", "Wangari missed the last bus.").
- **Corrected text:** english_g9_passages.js keys: phones predict 1 "how the school could collect and keep the phones safely each day"; phones summary 1 "Parents want phones for safety and teachers say they disturb lessons, so the writer suggests handing them in at the gate."; phones summary 2 "The writer suggests that learners hand in their phones at the gate."; village-shop main 1 "Mama Njoki's shop has grown because she uses a phone for money services and records."; village-shop summary 2 "She helps neighbours send and receive money by phone."; last-bus ctx 2 "a small sign worn to show that someone belongs to a group"; last-bus summary 1 "Wangari missed the last bus, a kind old woman gave her a bed, and she decided to help strangers one day."; last-bus image 2 "\"You are late, my child,\" she said gently."; debate ctx 2 "a deep hole drilled in the ground to reach water"; debate main 1 "A shy boy prepares well, speaks in a debate and finds his voice."; debate summary 1 "Quiet Baraka volunteers for a debate, speaks well with facts and wins the hall's applause."; poem-river persona 2 "the cattle, the children and the old women"; play-phone theme 1 "a small mistake forgiven with love and laughter"; old-market main 1 "People are discussing whether to keep the old market or build a new one."; old-market detail 2 "wide paths, a roof and clean water"; read-daily main 1 "Every learner should read for at least twenty minutes a day."; old-market effect 2 wrong "It is too small a price." -> "It sells too few goods.". Then check that the key is not always the shortest option.

### english9.read.keyevents.a

Sample draw: Which sentence is a key idea for a summary in "Mama Njoki's Shop"? Options: The shop is near Nyeri. / She helps neighbours send. / She sells soap. / Her assistant is young.. Key: She helps neighbours send..

- **Fix:** Keys cut off mid-phrase in english_g9_passages.js, so the right option is a fragment or only part of the answer and is often the shortest option (a child can answer by length): "how the school could collect", "The writer suggests.", "a small sign showing", "a deep hole drilled", "She helps neighbours send.", "Mama Njoki uses a phone.", "\"You are late.", "People are discussing whether.", "wide paths, a roof", "the cattle, the children"; and "best summary" keys that give one detail ("Parents want phones for safety.", "Wangari missed the last bus.").
- **Corrected text:** english_g9_passages.js keys: phones predict 1 "how the school could collect and keep the phones safely each day"; phones summary 1 "Parents want phones for safety and teachers say they disturb lessons, so the writer suggests handing them in at the gate."; phones summary 2 "The writer suggests that learners hand in their phones at the gate."; village-shop main 1 "Mama Njoki's shop has grown because she uses a phone for money services and records."; village-shop summary 2 "She helps neighbours send and receive money by phone."; last-bus ctx 2 "a small sign worn to show that someone belongs to a group"; last-bus summary 1 "Wangari missed the last bus, a kind old woman gave her a bed, and she decided to help strangers one day."; last-bus image 2 "\"You are late, my child,\" she said gently."; debate ctx 2 "a deep hole drilled in the ground to reach water"; debate main 1 "A shy boy prepares well, speaks in a debate and finds his voice."; debate summary 1 "Quiet Baraka volunteers for a debate, speaks well with facts and wins the hall's applause."; poem-river persona 2 "the cattle, the children and the old women"; play-phone theme 1 "a small mistake forgiven with love and laughter"; old-market main 1 "People are discussing whether to keep the old market or build a new one."; old-market detail 2 "wide paths, a roof and clean water"; read-daily main 1 "Every learner should read for at least twenty minutes a day."; old-market effect 2 wrong "It is too small a price." -> "It sells too few goods.". Then check that the key is not always the shortest option.

### english9.read.keyevents.b

Sample draw: Which sentence is a key idea for a summary in "The Last Bus to Eldoret"? Options: An old woman offered Wangari shelter and a ride to the first bus. / It was getting dark. / Wangari bought a ticket from the old woman and travelled to Eldoret by night. / Wangari carried a heavy bag.. Key: An old woman offered Wangari shelter and a ride to the first bus..

- **Fix:** Keys cut off mid-phrase in english_g9_passages.js, so the right option is a fragment or only part of the answer and is often the shortest option (a child can answer by length): "how the school could collect", "The writer suggests.", "a small sign showing", "a deep hole drilled", "She helps neighbours send.", "Mama Njoki uses a phone.", "\"You are late.", "People are discussing whether.", "wide paths, a roof", "the cattle, the children"; and "best summary" keys that give one detail ("Parents want phones for safety.", "Wangari missed the last bus.").
- **Corrected text:** english_g9_passages.js keys: phones predict 1 "how the school could collect and keep the phones safely each day"; phones summary 1 "Parents want phones for safety and teachers say they disturb lessons, so the writer suggests handing them in at the gate."; phones summary 2 "The writer suggests that learners hand in their phones at the gate."; village-shop main 1 "Mama Njoki's shop has grown because she uses a phone for money services and records."; village-shop summary 2 "She helps neighbours send and receive money by phone."; last-bus ctx 2 "a small sign worn to show that someone belongs to a group"; last-bus summary 1 "Wangari missed the last bus, a kind old woman gave her a bed, and she decided to help strangers one day."; last-bus image 2 "\"You are late, my child,\" she said gently."; debate ctx 2 "a deep hole drilled in the ground to reach water"; debate main 1 "A shy boy prepares well, speaks in a debate and finds his voice."; debate summary 1 "Quiet Baraka volunteers for a debate, speaks well with facts and wins the hall's applause."; poem-river persona 2 "the cattle, the children and the old women"; play-phone theme 1 "a small mistake forgiven with love and laughter"; old-market main 1 "People are discussing whether to keep the old market or build a new one."; old-market detail 2 "wide paths, a roof and clean water"; read-daily main 1 "Every learner should read for at least twenty minutes a day."; old-market effect 2 wrong "It is too small a price." -> "It sells too few goods.". Then check that the key is not always the shortest option.

### english9.read.questions.b

Sample draw: What was the topic of Baraka's speech? Options: the price of books / a football match / the need for a new football field at the school / the need for clean water in the school. Key: the need for clean water in the school.

- **Fix:** Keys cut off mid-phrase in english_g9_passages.js, so the right option is a fragment or only part of the answer and is often the shortest option (a child can answer by length): "how the school could collect", "The writer suggests.", "a small sign showing", "a deep hole drilled", "She helps neighbours send.", "Mama Njoki uses a phone.", "\"You are late.", "People are discussing whether.", "wide paths, a roof", "the cattle, the children"; and "best summary" keys that give one detail ("Parents want phones for safety.", "Wangari missed the last bus.").
- **Corrected text:** english_g9_passages.js keys: phones predict 1 "how the school could collect and keep the phones safely each day"; phones summary 1 "Parents want phones for safety and teachers say they disturb lessons, so the writer suggests handing them in at the gate."; phones summary 2 "The writer suggests that learners hand in their phones at the gate."; village-shop main 1 "Mama Njoki's shop has grown because she uses a phone for money services and records."; village-shop summary 2 "She helps neighbours send and receive money by phone."; last-bus ctx 2 "a small sign worn to show that someone belongs to a group"; last-bus summary 1 "Wangari missed the last bus, a kind old woman gave her a bed, and she decided to help strangers one day."; last-bus image 2 "\"You are late, my child,\" she said gently."; debate ctx 2 "a deep hole drilled in the ground to reach water"; debate main 1 "A shy boy prepares well, speaks in a debate and finds his voice."; debate summary 1 "Quiet Baraka volunteers for a debate, speaks well with facts and wins the hall's applause."; poem-river persona 2 "the cattle, the children and the old women"; play-phone theme 1 "a small mistake forgiven with love and laughter"; old-market main 1 "People are discussing whether to keep the old market or build a new one."; old-market detail 2 "wide paths, a roof and clean water"; read-daily main 1 "Every learner should read for at least twenty minutes a day."; old-market effect 2 wrong "It is too small a price." -> "It sells too few goods.". Then check that the key is not always the shortest option.

### english9.read.relate.a

Sample draw: What can a young person learn from Mama Njoki? Options: Businesses should never keep records. / New skills can help a small business. / Customers should never be helped. / Change is always bad.. Key: New skills can help a small business..

- **Fix:** Keys cut off mid-phrase in english_g9_passages.js, so the right option is a fragment or only part of the answer and is often the shortest option (a child can answer by length): "how the school could collect", "The writer suggests.", "a small sign showing", "a deep hole drilled", "She helps neighbours send.", "Mama Njoki uses a phone.", "\"You are late.", "People are discussing whether.", "wide paths, a roof", "the cattle, the children"; and "best summary" keys that give one detail ("Parents want phones for safety.", "Wangari missed the last bus.").
- **Corrected text:** english_g9_passages.js keys: phones predict 1 "how the school could collect and keep the phones safely each day"; phones summary 1 "Parents want phones for safety and teachers say they disturb lessons, so the writer suggests handing them in at the gate."; phones summary 2 "The writer suggests that learners hand in their phones at the gate."; village-shop main 1 "Mama Njoki's shop has grown because she uses a phone for money services and records."; village-shop summary 2 "She helps neighbours send and receive money by phone."; last-bus ctx 2 "a small sign worn to show that someone belongs to a group"; last-bus summary 1 "Wangari missed the last bus, a kind old woman gave her a bed, and she decided to help strangers one day."; last-bus image 2 "\"You are late, my child,\" she said gently."; debate ctx 2 "a deep hole drilled in the ground to reach water"; debate main 1 "A shy boy prepares well, speaks in a debate and finds his voice."; debate summary 1 "Quiet Baraka volunteers for a debate, speaks well with facts and wins the hall's applause."; poem-river persona 2 "the cattle, the children and the old women"; play-phone theme 1 "a small mistake forgiven with love and laughter"; old-market main 1 "People are discussing whether to keep the old market or build a new one."; old-market detail 2 "wide paths, a roof and clean water"; read-daily main 1 "Every learner should read for at least twenty minutes a day."; old-market effect 2 wrong "It is too small a price." -> "It sells too few goods.". Then check that the key is not always the shortest option.

### english9.read.relate.b

Sample draw: What is the main idea of the passage in "The Last Bus to Eldoret"? Options: Girls should never travel anywhere alone. / A girl loses her heavy bag and a driver gives her free tickets for a year. / A kind stranger helps a girl who missed the last bus, and the girl learns to help others. / Buses leave Eldoret at night for the coast.. Key: A kind stranger helps a girl who missed the last bus, and the girl learns to help others..

- **Fix:** Keys cut off mid-phrase in english_g9_passages.js, so the right option is a fragment or only part of the answer and is often the shortest option (a child can answer by length): "how the school could collect", "The writer suggests.", "a small sign showing", "a deep hole drilled", "She helps neighbours send.", "Mama Njoki uses a phone.", "\"You are late.", "People are discussing whether.", "wide paths, a roof", "the cattle, the children"; and "best summary" keys that give one detail ("Parents want phones for safety.", "Wangari missed the last bus.").
- **Corrected text:** english_g9_passages.js keys: phones predict 1 "how the school could collect and keep the phones safely each day"; phones summary 1 "Parents want phones for safety and teachers say they disturb lessons, so the writer suggests handing them in at the gate."; phones summary 2 "The writer suggests that learners hand in their phones at the gate."; village-shop main 1 "Mama Njoki's shop has grown because she uses a phone for money services and records."; village-shop summary 2 "She helps neighbours send and receive money by phone."; last-bus ctx 2 "a small sign worn to show that someone belongs to a group"; last-bus summary 1 "Wangari missed the last bus, a kind old woman gave her a bed, and she decided to help strangers one day."; last-bus image 2 "\"You are late, my child,\" she said gently."; debate ctx 2 "a deep hole drilled in the ground to reach water"; debate main 1 "A shy boy prepares well, speaks in a debate and finds his voice."; debate summary 1 "Quiet Baraka volunteers for a debate, speaks well with facts and wins the hall's applause."; poem-river persona 2 "the cattle, the children and the old women"; play-phone theme 1 "a small mistake forgiven with love and laughter"; old-market main 1 "People are discussing whether to keep the old market or build a new one."; old-market detail 2 "wide paths, a roof and clean water"; read-daily main 1 "Every learner should read for at least twenty minutes a day."; old-market effect 2 wrong "It is too small a price." -> "It sells too few goods.". Then check that the key is not always the shortest option.

### english9.read.context.b

Sample draw: What does the passage show about Baraka? Options: He is shy but capable when he prepares. / He is lazy. / He dislikes his friends. / He is bold but never prepares his work.. Key: He is shy but capable when he prepares..

- **Fix:** Keys cut off mid-phrase in english_g9_passages.js, so the right option is a fragment or only part of the answer and is often the shortest option (a child can answer by length): "how the school could collect", "The writer suggests.", "a small sign showing", "a deep hole drilled", "She helps neighbours send.", "Mama Njoki uses a phone.", "\"You are late.", "People are discussing whether.", "wide paths, a roof", "the cattle, the children"; and "best summary" keys that give one detail ("Parents want phones for safety.", "Wangari missed the last bus.").
- **Corrected text:** english_g9_passages.js keys: phones predict 1 "how the school could collect and keep the phones safely each day"; phones summary 1 "Parents want phones for safety and teachers say they disturb lessons, so the writer suggests handing them in at the gate."; phones summary 2 "The writer suggests that learners hand in their phones at the gate."; village-shop main 1 "Mama Njoki's shop has grown because she uses a phone for money services and records."; village-shop summary 2 "She helps neighbours send and receive money by phone."; last-bus ctx 2 "a small sign worn to show that someone belongs to a group"; last-bus summary 1 "Wangari missed the last bus, a kind old woman gave her a bed, and she decided to help strangers one day."; last-bus image 2 "\"You are late, my child,\" she said gently."; debate ctx 2 "a deep hole drilled in the ground to reach water"; debate main 1 "A shy boy prepares well, speaks in a debate and finds his voice."; debate summary 1 "Quiet Baraka volunteers for a debate, speaks well with facts and wins the hall's applause."; poem-river persona 2 "the cattle, the children and the old women"; play-phone theme 1 "a small mistake forgiven with love and laughter"; old-market main 1 "People are discussing whether to keep the old market or build a new one."; old-market detail 2 "wide paths, a roof and clean water"; read-daily main 1 "Every learner should read for at least twenty minutes a day."; old-market effect 2 wrong "It is too small a price." -> "It sells too few goods.". Then check that the key is not always the shortest option.

### english9.read.connect.a

Sample draw: How can you connect this passage to real life in "Mama Njoki's Shop"? Options: Most small shops in villages have closed and moved to the big towns. / No business uses a phone for payments. / Many small businesses use phones for payments and records. / Shops never change what they sell.. Key: Many small businesses use phones for payments and records..

- **Fix:** Keys cut off mid-phrase in english_g9_passages.js, so the right option is a fragment or only part of the answer and is often the shortest option (a child can answer by length): "how the school could collect", "The writer suggests.", "a small sign showing", "a deep hole drilled", "She helps neighbours send.", "Mama Njoki uses a phone.", "\"You are late.", "People are discussing whether.", "wide paths, a roof", "the cattle, the children"; and "best summary" keys that give one detail ("Parents want phones for safety.", "Wangari missed the last bus.").
- **Corrected text:** english_g9_passages.js keys: phones predict 1 "how the school could collect and keep the phones safely each day"; phones summary 1 "Parents want phones for safety and teachers say they disturb lessons, so the writer suggests handing them in at the gate."; phones summary 2 "The writer suggests that learners hand in their phones at the gate."; village-shop main 1 "Mama Njoki's shop has grown because she uses a phone for money services and records."; village-shop summary 2 "She helps neighbours send and receive money by phone."; last-bus ctx 2 "a small sign worn to show that someone belongs to a group"; last-bus summary 1 "Wangari missed the last bus, a kind old woman gave her a bed, and she decided to help strangers one day."; last-bus image 2 "\"You are late, my child,\" she said gently."; debate ctx 2 "a deep hole drilled in the ground to reach water"; debate main 1 "A shy boy prepares well, speaks in a debate and finds his voice."; debate summary 1 "Quiet Baraka volunteers for a debate, speaks well with facts and wins the hall's applause."; poem-river persona 2 "the cattle, the children and the old women"; play-phone theme 1 "a small mistake forgiven with love and laughter"; old-market main 1 "People are discussing whether to keep the old market or build a new one."; old-market detail 2 "wide paths, a roof and clean water"; read-daily main 1 "Every learner should read for at least twenty minutes a day."; old-market effect 2 wrong "It is too small a price." -> "It sells too few goods.". Then check that the key is not always the shortest option.

### english9.read.connect.b

Sample draw: What is the main idea of the passage in "The Last Bus to Eldoret"? Options: Buses leave Eldoret at night for the coast. / A girl loses her heavy bag and a driver gives her free tickets for a year. / Girls should never travel anywhere alone. / A kind stranger helps a girl who missed the last bus, and the girl learns to help others.. Key: A kind stranger helps a girl who missed the last bus, and the girl learns to help others..

- **Fix:** Keys cut off mid-phrase in english_g9_passages.js, so the right option is a fragment or only part of the answer and is often the shortest option (a child can answer by length): "how the school could collect", "The writer suggests.", "a small sign showing", "a deep hole drilled", "She helps neighbours send.", "Mama Njoki uses a phone.", "\"You are late.", "People are discussing whether.", "wide paths, a roof", "the cattle, the children"; and "best summary" keys that give one detail ("Parents want phones for safety.", "Wangari missed the last bus.").
- **Corrected text:** english_g9_passages.js keys: phones predict 1 "how the school could collect and keep the phones safely each day"; phones summary 1 "Parents want phones for safety and teachers say they disturb lessons, so the writer suggests handing them in at the gate."; phones summary 2 "The writer suggests that learners hand in their phones at the gate."; village-shop main 1 "Mama Njoki's shop has grown because she uses a phone for money services and records."; village-shop summary 2 "She helps neighbours send and receive money by phone."; last-bus ctx 2 "a small sign worn to show that someone belongs to a group"; last-bus summary 1 "Wangari missed the last bus, a kind old woman gave her a bed, and she decided to help strangers one day."; last-bus image 2 "\"You are late, my child,\" she said gently."; debate ctx 2 "a deep hole drilled in the ground to reach water"; debate main 1 "A shy boy prepares well, speaks in a debate and finds his voice."; debate summary 1 "Quiet Baraka volunteers for a debate, speaks well with facts and wins the hall's applause."; poem-river persona 2 "the cattle, the children and the old women"; play-phone theme 1 "a small mistake forgiven with love and laughter"; old-market main 1 "People are discussing whether to keep the old market or build a new one."; old-market detail 2 "wide paths, a roof and clean water"; read-daily main 1 "Every learner should read for at least twenty minutes a day."; old-market effect 2 wrong "It is too small a price." -> "It sells too few goods.". Then check that the key is not always the shortest option.

### english9.read.clues.b

Sample draw: Why did Baraka's knees shake? Options: He was angry. / He was angry about the heavy rain. / He was cold. / He was nervous about speaking.. Key: He was nervous about speaking..

- **Fix:** Keys cut off mid-phrase in english_g9_passages.js, so the right option is a fragment or only part of the answer and is often the shortest option (a child can answer by length): "how the school could collect", "The writer suggests.", "a small sign showing", "a deep hole drilled", "She helps neighbours send.", "Mama Njoki uses a phone.", "\"You are late.", "People are discussing whether.", "wide paths, a roof", "the cattle, the children"; and "best summary" keys that give one detail ("Parents want phones for safety.", "Wangari missed the last bus.").
- **Corrected text:** english_g9_passages.js keys: phones predict 1 "how the school could collect and keep the phones safely each day"; phones summary 1 "Parents want phones for safety and teachers say they disturb lessons, so the writer suggests handing them in at the gate."; phones summary 2 "The writer suggests that learners hand in their phones at the gate."; village-shop main 1 "Mama Njoki's shop has grown because she uses a phone for money services and records."; village-shop summary 2 "She helps neighbours send and receive money by phone."; last-bus ctx 2 "a small sign worn to show that someone belongs to a group"; last-bus summary 1 "Wangari missed the last bus, a kind old woman gave her a bed, and she decided to help strangers one day."; last-bus image 2 "\"You are late, my child,\" she said gently."; debate ctx 2 "a deep hole drilled in the ground to reach water"; debate main 1 "A shy boy prepares well, speaks in a debate and finds his voice."; debate summary 1 "Quiet Baraka volunteers for a debate, speaks well with facts and wins the hall's applause."; poem-river persona 2 "the cattle, the children and the old women"; play-phone theme 1 "a small mistake forgiven with love and laughter"; old-market main 1 "People are discussing whether to keep the old market or build a new one."; old-market detail 2 "wide paths, a roof and clean water"; read-daily main 1 "Every learner should read for at least twenty minutes a day."; old-market effect 2 wrong "It is too small a price." -> "It sells too few goods.". Then check that the key is not always the shortest option.

### english9.read.images.b

Sample draw: In the passage, what does the word "announced" mean? Options: forgot about / hid from everyone / told everyone publicly / argued with. Key: told everyone publicly.

- **Fix:** Keys cut off mid-phrase in english_g9_passages.js, so the right option is a fragment or only part of the answer and is often the shortest option (a child can answer by length): "how the school could collect", "The writer suggests.", "a small sign showing", "a deep hole drilled", "She helps neighbours send.", "Mama Njoki uses a phone.", "\"You are late.", "People are discussing whether.", "wide paths, a roof", "the cattle, the children"; and "best summary" keys that give one detail ("Parents want phones for safety.", "Wangari missed the last bus.").
- **Corrected text:** english_g9_passages.js keys: phones predict 1 "how the school could collect and keep the phones safely each day"; phones summary 1 "Parents want phones for safety and teachers say they disturb lessons, so the writer suggests handing them in at the gate."; phones summary 2 "The writer suggests that learners hand in their phones at the gate."; village-shop main 1 "Mama Njoki's shop has grown because she uses a phone for money services and records."; village-shop summary 2 "She helps neighbours send and receive money by phone."; last-bus ctx 2 "a small sign worn to show that someone belongs to a group"; last-bus summary 1 "Wangari missed the last bus, a kind old woman gave her a bed, and she decided to help strangers one day."; last-bus image 2 "\"You are late, my child,\" she said gently."; debate ctx 2 "a deep hole drilled in the ground to reach water"; debate main 1 "A shy boy prepares well, speaks in a debate and finds his voice."; debate summary 1 "Quiet Baraka volunteers for a debate, speaks well with facts and wins the hall's applause."; poem-river persona 2 "the cattle, the children and the old women"; play-phone theme 1 "a small mistake forgiven with love and laughter"; old-market main 1 "People are discussing whether to keep the old market or build a new one."; old-market detail 2 "wide paths, a roof and clean water"; read-daily main 1 "Every learner should read for at least twenty minutes a day."; old-market effect 2 wrong "It is too small a price." -> "It sells too few goods.". Then check that the key is not always the shortest option.

### english9.read.summary.a

Sample draw: Which title best fits the passage in "Should Learners Carry Phones to School"? Options: A Middle Path for Phones at School / A Lost Bus on the Road / Teachers Leave the School for Ever / The Price of a Phone in Town. Key: A Middle Path for Phones at School.

- **Fix:** Keys cut off mid-phrase in english_g9_passages.js, so the right option is a fragment or only part of the answer and is often the shortest option (a child can answer by length): "how the school could collect", "The writer suggests.", "a small sign showing", "a deep hole drilled", "She helps neighbours send.", "Mama Njoki uses a phone.", "\"You are late.", "People are discussing whether.", "wide paths, a roof", "the cattle, the children"; and "best summary" keys that give one detail ("Parents want phones for safety.", "Wangari missed the last bus.").
- **Corrected text:** english_g9_passages.js keys: phones predict 1 "how the school could collect and keep the phones safely each day"; phones summary 1 "Parents want phones for safety and teachers say they disturb lessons, so the writer suggests handing them in at the gate."; phones summary 2 "The writer suggests that learners hand in their phones at the gate."; village-shop main 1 "Mama Njoki's shop has grown because she uses a phone for money services and records."; village-shop summary 2 "She helps neighbours send and receive money by phone."; last-bus ctx 2 "a small sign worn to show that someone belongs to a group"; last-bus summary 1 "Wangari missed the last bus, a kind old woman gave her a bed, and she decided to help strangers one day."; last-bus image 2 "\"You are late, my child,\" she said gently."; debate ctx 2 "a deep hole drilled in the ground to reach water"; debate main 1 "A shy boy prepares well, speaks in a debate and finds his voice."; debate summary 1 "Quiet Baraka volunteers for a debate, speaks well with facts and wins the hall's applause."; poem-river persona 2 "the cattle, the children and the old women"; play-phone theme 1 "a small mistake forgiven with love and laughter"; old-market main 1 "People are discussing whether to keep the old market or build a new one."; old-market detail 2 "wide paths, a roof and clean water"; read-daily main 1 "Every learner should read for at least twenty minutes a day."; old-market effect 2 wrong "It is too small a price." -> "It sells too few goods.". Then check that the key is not always the shortest option.

### english9.read.summary.b

Sample draw: Which is the best summary of the passage in "The Last Bus to Eldoret"? Options: The old woman took Wangari to a hotel. / Wangari refused help and walked to Eldoret. / Wangari stayed at the stage all night. / Wangari missed the last bus.. Key: Wangari missed the last bus..

- **Fix:** Keys cut off mid-phrase in english_g9_passages.js, so the right option is a fragment or only part of the answer and is often the shortest option (a child can answer by length): "how the school could collect", "The writer suggests.", "a small sign showing", "a deep hole drilled", "She helps neighbours send.", "Mama Njoki uses a phone.", "\"You are late.", "People are discussing whether.", "wide paths, a roof", "the cattle, the children"; and "best summary" keys that give one detail ("Parents want phones for safety.", "Wangari missed the last bus.").
- **Corrected text:** english_g9_passages.js keys: phones predict 1 "how the school could collect and keep the phones safely each day"; phones summary 1 "Parents want phones for safety and teachers say they disturb lessons, so the writer suggests handing them in at the gate."; phones summary 2 "The writer suggests that learners hand in their phones at the gate."; village-shop main 1 "Mama Njoki's shop has grown because she uses a phone for money services and records."; village-shop summary 2 "She helps neighbours send and receive money by phone."; last-bus ctx 2 "a small sign worn to show that someone belongs to a group"; last-bus summary 1 "Wangari missed the last bus, a kind old woman gave her a bed, and she decided to help strangers one day."; last-bus image 2 "\"You are late, my child,\" she said gently."; debate ctx 2 "a deep hole drilled in the ground to reach water"; debate main 1 "A shy boy prepares well, speaks in a debate and finds his voice."; debate summary 1 "Quiet Baraka volunteers for a debate, speaks well with facts and wins the hall's applause."; poem-river persona 2 "the cattle, the children and the old women"; play-phone theme 1 "a small mistake forgiven with love and laughter"; old-market main 1 "People are discussing whether to keep the old market or build a new one."; old-market detail 2 "wide paths, a roof and clean water"; read-daily main 1 "Every learner should read for at least twenty minutes a day."; old-market effect 2 wrong "It is too small a price." -> "It sells too few goods.". Then check that the key is not always the shortest option.

### english9.read.fluency.a

Sample draw: What is the main idea of the passage in "Mama Njoki's Shop"? Options: Farmers need seed. / Nairobi is a big city. / Mama Njoki uses a phone. / Shops sell sugar and soap.. Key: Mama Njoki uses a phone..

- **Fix:** Keys cut off mid-phrase in english_g9_passages.js, so the right option is a fragment or only part of the answer and is often the shortest option (a child can answer by length): "how the school could collect", "The writer suggests.", "a small sign showing", "a deep hole drilled", "She helps neighbours send.", "Mama Njoki uses a phone.", "\"You are late.", "People are discussing whether.", "wide paths, a roof", "the cattle, the children"; and "best summary" keys that give one detail ("Parents want phones for safety.", "Wangari missed the last bus.").
- **Corrected text:** english_g9_passages.js keys: phones predict 1 "how the school could collect and keep the phones safely each day"; phones summary 1 "Parents want phones for safety and teachers say they disturb lessons, so the writer suggests handing them in at the gate."; phones summary 2 "The writer suggests that learners hand in their phones at the gate."; village-shop main 1 "Mama Njoki's shop has grown because she uses a phone for money services and records."; village-shop summary 2 "She helps neighbours send and receive money by phone."; last-bus ctx 2 "a small sign worn to show that someone belongs to a group"; last-bus summary 1 "Wangari missed the last bus, a kind old woman gave her a bed, and she decided to help strangers one day."; last-bus image 2 "\"You are late, my child,\" she said gently."; debate ctx 2 "a deep hole drilled in the ground to reach water"; debate main 1 "A shy boy prepares well, speaks in a debate and finds his voice."; debate summary 1 "Quiet Baraka volunteers for a debate, speaks well with facts and wins the hall's applause."; poem-river persona 2 "the cattle, the children and the old women"; play-phone theme 1 "a small mistake forgiven with love and laughter"; old-market main 1 "People are discussing whether to keep the old market or build a new one."; old-market detail 2 "wide paths, a roof and clean water"; read-daily main 1 "Every learner should read for at least twenty minutes a day."; old-market effect 2 wrong "It is too small a price." -> "It sells too few goods.". Then check that the key is not always the shortest option.

### english9.read.fluency.b

Sample draw: Which title best fits the passage in "The Quiet Boy and the Debate"? Options: A Quiet Monday / The Teacher's Question / The Borehole Committee / Baraka Finds His Voice. Key: Baraka Finds His Voice.

- **Fix:** Keys cut off mid-phrase in english_g9_passages.js, so the right option is a fragment or only part of the answer and is often the shortest option (a child can answer by length): "how the school could collect", "The writer suggests.", "a small sign showing", "a deep hole drilled", "She helps neighbours send.", "Mama Njoki uses a phone.", "\"You are late.", "People are discussing whether.", "wide paths, a roof", "the cattle, the children"; and "best summary" keys that give one detail ("Parents want phones for safety.", "Wangari missed the last bus.").
- **Corrected text:** english_g9_passages.js keys: phones predict 1 "how the school could collect and keep the phones safely each day"; phones summary 1 "Parents want phones for safety and teachers say they disturb lessons, so the writer suggests handing them in at the gate."; phones summary 2 "The writer suggests that learners hand in their phones at the gate."; village-shop main 1 "Mama Njoki's shop has grown because she uses a phone for money services and records."; village-shop summary 2 "She helps neighbours send and receive money by phone."; last-bus ctx 2 "a small sign worn to show that someone belongs to a group"; last-bus summary 1 "Wangari missed the last bus, a kind old woman gave her a bed, and she decided to help strangers one day."; last-bus image 2 "\"You are late, my child,\" she said gently."; debate ctx 2 "a deep hole drilled in the ground to reach water"; debate main 1 "A shy boy prepares well, speaks in a debate and finds his voice."; debate summary 1 "Quiet Baraka volunteers for a debate, speaks well with facts and wins the hall's applause."; poem-river persona 2 "the cattle, the children and the old women"; play-phone theme 1 "a small mistake forgiven with love and laughter"; old-market main 1 "People are discussing whether to keep the old market or build a new one."; old-market detail 2 "wide paths, a roof and clean water"; read-daily main 1 "Every learner should read for at least twenty minutes a day."; old-market effect 2 wrong "It is too small a price." -> "It sells too few goods.". Then check that the key is not always the shortest option.

### english9.read.ppov.b

Sample draw: From whose point of view is the poem told in "The River Remembers"? Options: a narrator, in the third person / the river, in the first person / a child, in the first person / a farmer, in the third person. Key: the river, in the first person.

- **Fix:** Keys cut off mid-phrase in english_g9_passages.js, so the right option is a fragment or only part of the answer and is often the shortest option (a child can answer by length): "how the school could collect", "The writer suggests.", "a small sign showing", "a deep hole drilled", "She helps neighbours send.", "Mama Njoki uses a phone.", "\"You are late.", "People are discussing whether.", "wide paths, a roof", "the cattle, the children"; and "best summary" keys that give one detail ("Parents want phones for safety.", "Wangari missed the last bus.").
- **Corrected text:** english_g9_passages.js keys: phones predict 1 "how the school could collect and keep the phones safely each day"; phones summary 1 "Parents want phones for safety and teachers say they disturb lessons, so the writer suggests handing them in at the gate."; phones summary 2 "The writer suggests that learners hand in their phones at the gate."; village-shop main 1 "Mama Njoki's shop has grown because she uses a phone for money services and records."; village-shop summary 2 "She helps neighbours send and receive money by phone."; last-bus ctx 2 "a small sign worn to show that someone belongs to a group"; last-bus summary 1 "Wangari missed the last bus, a kind old woman gave her a bed, and she decided to help strangers one day."; last-bus image 2 "\"You are late, my child,\" she said gently."; debate ctx 2 "a deep hole drilled in the ground to reach water"; debate main 1 "A shy boy prepares well, speaks in a debate and finds his voice."; debate summary 1 "Quiet Baraka volunteers for a debate, speaks well with facts and wins the hall's applause."; poem-river persona 2 "the cattle, the children and the old women"; play-phone theme 1 "a small mistake forgiven with love and laughter"; old-market main 1 "People are discussing whether to keep the old market or build a new one."; old-market detail 2 "wide paths, a roof and clean water"; read-daily main 1 "Every learner should read for at least twenty minutes a day."; old-market effect 2 wrong "It is too small a price." -> "It sells too few goods.". Then check that the key is not always the shortest option.

### english9.read.ppersona.b

Sample draw: Who are the other participants in the poem in "The River Remembers"? Options: the cattle, the children / the soldiers and the kings / the buses and the workers / the teachers and the doctors. Key: the cattle, the children.

- **Fix:** Keys cut off mid-phrase in english_g9_passages.js, so the right option is a fragment or only part of the answer and is often the shortest option (a child can answer by length): "how the school could collect", "The writer suggests.", "a small sign showing", "a deep hole drilled", "She helps neighbours send.", "Mama Njoki uses a phone.", "\"You are late.", "People are discussing whether.", "wide paths, a roof", "the cattle, the children"; and "best summary" keys that give one detail ("Parents want phones for safety.", "Wangari missed the last bus.").
- **Corrected text:** english_g9_passages.js keys: phones predict 1 "how the school could collect and keep the phones safely each day"; phones summary 1 "Parents want phones for safety and teachers say they disturb lessons, so the writer suggests handing them in at the gate."; phones summary 2 "The writer suggests that learners hand in their phones at the gate."; village-shop main 1 "Mama Njoki's shop has grown because she uses a phone for money services and records."; village-shop summary 2 "She helps neighbours send and receive money by phone."; last-bus ctx 2 "a small sign worn to show that someone belongs to a group"; last-bus summary 1 "Wangari missed the last bus, a kind old woman gave her a bed, and she decided to help strangers one day."; last-bus image 2 "\"You are late, my child,\" she said gently."; debate ctx 2 "a deep hole drilled in the ground to reach water"; debate main 1 "A shy boy prepares well, speaks in a debate and finds his voice."; debate summary 1 "Quiet Baraka volunteers for a debate, speaks well with facts and wins the hall's applause."; poem-river persona 2 "the cattle, the children and the old women"; play-phone theme 1 "a small mistake forgiven with love and laughter"; old-market main 1 "People are discussing whether to keep the old market or build a new one."; old-market detail 2 "wide paths, a roof and clean water"; read-daily main 1 "Every learner should read for at least twenty minutes a day."; old-market effect 2 wrong "It is too small a price." -> "It sells too few goods.". Then check that the key is not always the shortest option.

### english9.read.lmain.a

Sample draw: What does the chairman's plan show? Options: He wants to avoid a vote. / He dislikes traders. / He wants a fair solution. / He wants to close the market.. Key: He wants a fair solution..

- **Fix:** Keys cut off mid-phrase in english_g9_passages.js, so the right option is a fragment or only part of the answer and is often the shortest option (a child can answer by length): "how the school could collect", "The writer suggests.", "a small sign showing", "a deep hole drilled", "She helps neighbours send.", "Mama Njoki uses a phone.", "\"You are late.", "People are discussing whether.", "wide paths, a roof", "the cattle, the children"; and "best summary" keys that give one detail ("Parents want phones for safety.", "Wangari missed the last bus.").
- **Corrected text:** english_g9_passages.js keys: phones predict 1 "how the school could collect and keep the phones safely each day"; phones summary 1 "Parents want phones for safety and teachers say they disturb lessons, so the writer suggests handing them in at the gate."; phones summary 2 "The writer suggests that learners hand in their phones at the gate."; village-shop main 1 "Mama Njoki's shop has grown because she uses a phone for money services and records."; village-shop summary 2 "She helps neighbours send and receive money by phone."; last-bus ctx 2 "a small sign worn to show that someone belongs to a group"; last-bus summary 1 "Wangari missed the last bus, a kind old woman gave her a bed, and she decided to help strangers one day."; last-bus image 2 "\"You are late, my child,\" she said gently."; debate ctx 2 "a deep hole drilled in the ground to reach water"; debate main 1 "A shy boy prepares well, speaks in a debate and finds his voice."; debate summary 1 "Quiet Baraka volunteers for a debate, speaks well with facts and wins the hall's applause."; poem-river persona 2 "the cattle, the children and the old women"; play-phone theme 1 "a small mistake forgiven with love and laughter"; old-market main 1 "People are discussing whether to keep the old market or build a new one."; old-market detail 2 "wide paths, a roof and clean water"; read-daily main 1 "Every learner should read for at least twenty minutes a day."; old-market effect 2 wrong "It is too small a price." -> "It sells too few goods.". Then check that the key is not always the shortest option.

## Fix

### english9.gn.direct

Sample draw: Which word for a person who puts out fires is gender-neutral? Options: fire lady / firefighter / firewoman / fireman. Key: firefighter.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).
- Note: "waiter" is now often used for anyone; "server" is the safer key, so kept.

### english9.gn.story

Sample draw: A school wants a word for the person who keeps order. Which fits both sexes? Options: police officer / policeman / constable man / policewoman. Key: police officer.

- **Fix:** "A school wants a word for the person who keeps order. Which fits both sexes?" keyed "police officer": a school does not keep order with police officers, so the stem misleads. Also: Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** "The county wants a word for a person who keeps law and order. Which fits both sexes?" Also: In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.qt.story

Sample draw: Wekesa put a small amount of sugar in his tea. Which fits? He used a ___ sugar. Options: couple of / many / little / few. Key: little.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).
- Note: "It has ___ water." keyed "much" is stiff in a positive sentence ("a lot of" is usual); acceptable in school grammar.

### english9.wq.direct

Sample draw: Which is punctuated correctly? Options: She said, "I am ready." / She said, "I am ready". / She said "I am ready." / She said, I am ready.. Key: She said, "I am ready.".

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.wq.story

Sample draw: Which is correct? Options: "Come here," said Mama. / Come here, said "Mama". / "Come here" said Mama, / (Come here) said Mama.. Key: "Come here," said Mama..

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.md.direct

Sample draw: Which modal shows permission? Options: shall / may / must / will. Key: may.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.md.story

Sample draw: A rule says all learners wear uniform. Which fits? Learners ___ wear uniform. Options: must / could / can / may. Key: must.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.pf.direct

Sample draw: Which words rhyme? Options: cake and bake / make and mug / bake and book / cake and cook. Key: cake and bake.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.pf.story

Sample draw: The poem says "The sun smiled at the farmers". What is this? Options: A stanza / Personification / A line / Rhyme. Key: Personification.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.pa.direct

Sample draw: What is unity in a paragraph? Options: A very long text / No main idea / One main idea / Many different ideas. Key: One main idea.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.pa.story

Sample draw: A writer uses first, next and finally. What does this add? Options: A topic / Coherence / Length / A title. Key: Coherence.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.pe.direct

Sample draw: Which sentence is in the present perfect? Options: She is finishing. / She finished. / She has finished. / She had finished.. Key: She has finished..

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.pe.story

Sample draw: They have lived here for years. Which tense is "have lived"? Options: simple past / past perfect / present perfect / future. Key: present perfect.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.ao.direct

Sample draw: Which order is correct for a box? Options: a box wooden lovely / a lovely wooden box / a wooden lovely box / a box lovely wooden. Key: a lovely wooden box.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.ao.story

Sample draw: Which phrase is right for a young, tall teacher? Options: a teacher tall young / a young tall teacher / a teacher young tall / a tall young teacher. Key: a tall young teacher.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.la.direct

Sample draw: Where does the writer's address go? Options: After the signature / At the top / At the bottom / In the middle. Key: At the top.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.la.story

Sample draw: A letter of application needs a short heading about the job. What is this? Options: The date / The closing / The signature / The subject line. Key: The subject line.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.ad.direct

Sample draw: What is the superlative of carefully? Options: carefullest / most carefully / carefuller / more carefully. Key: most carefully.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.ad.story

Sample draw: Which is the superlative? Options: earliest / earlier / more early / earlyer. Key: earliest.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.sg.direct

Sample draw: Which spelling of the word meaning apart is correct? Options: seperate / seprate / separat / separate. Key: separate.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.sg.story

Sample draw: Wekesa spells the word for "apart". Which spelling is right? Options: separat / seprate / separate / seperate. Key: separate.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.rp.direct

Sample draw: The book ___ I read was long. Options: whose / which / who / whom. Key: which.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.cp.direct

Sample draw: We stayed in ___ the rain. Options: because / instead / because of / according. Key: because of.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.cp.story

Sample draw: Wekesa chose rice ___ ugali. Which fits? Options: according / instead / instead of / because of. Key: instead of.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.co.direct

Sample draw: Not only tall ___ also strong. Options: nor / or / but / and. Key: but.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.co.story

Sample draw: Achieng and Amina both passed. Which fits? Both Achieng ___ Amina passed. Options: and / nor / or / but. Key: and.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.ne.direct

Sample draw: What is the setting of a story? Options: The people in the story / The lesson / The title / The time and place. Key: The time and place.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.ne.story

Sample draw: A story tells a problem, a struggle and a solution in order. What is this? Options: The title / The setting / The plot / The theme. Key: The plot.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.dn.direct

Sample draw: Which shows how many? Options: fifth / fifteenth / fifths / five. Key: five.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.dn.story

Sample draw: A bag holds five oranges. Which fits? The bag has ___ oranges. Options: fifteenth / five / fifth / fifths. Key: five.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.nf.story

Sample draw: Her ___ was spent in a village. (child). Options: childly / childing / childhood / childish. Key: childhood.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.ab.direct

Sample draw: What does ICT stand for? Options: internal communication tools / internet and computer tools / information and computer tests / information and communication technology. Key: information and communication technology.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.ab.story

Sample draw: A list ends with an abbreviation meaning "and so on". What does it show? Options: the list goes on / the list stops / a name / a question. Key: the list goes on.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.pv.direct

Sample draw: The car broke down. It... Options: was smashed / was painted / was sold / stopped working. Key: stopped working.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.pv.story

Sample draw: Wekesa turned up at noon. What did he do? Options: He got lost / He arrived / He stayed home / He turned around. Key: He arrived.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.sc.direct

Sample draw: She sang ___ she cooked. Options: because / unless / although / while. Key: while.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.sc.story

Sample draw: If you do not study, you will fail. Which fits? ___ you study, you will fail. Options: Unless / Because / Although / If. Key: Unless.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.di.direct

Sample draw: She said, "I am ill." In indirect speech: Options: She said that she is ill. / She said that I was ill. / She said that she was ill. / She said that I am ill.. Key: She said that she was ill..

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).
- Note: "She said that she is ill." and "He said that he likes tea." are wrong options; both are acceptable in modern English when the fact is still true. School grammar teaches the backshift; teacher to confirm.

### english9.di.story

Sample draw: Which sentence is punctuated correctly? Options: She said, "I am ready." / She said "I am ready". / She said, I am ready. / She said (I am ready).. Key: She said, "I am ready.".

- **Fix:** "Amina said, \"I am hungry.\"" puts a hungry child on screen (Whitestar audience rule). Also: Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** "Amina said, \"I am ready.\"" with key "Amina said that she was ready." and wrongs to match. Also: In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.ei.direct

Sample draw: Which is punctuated correctly? Options: Sit down? / Sit down: / Sit down. / Sit down,. Key: Sit down..

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.ei.story

Sample draw: A girl is thrilled by news. Which is the best sentence? Options: Is this exciting? / How exciting this is! / Make it exciting. / This is exciting.. Key: How exciting this is!.

- **Fix:** Wrong-answer feedback names another item: S() in english_g9_lib.js codes each wrong answer by its column, not by what it reveals, and adds that code's library line, the worked example of one row (a child who picks "little" in "There are ___ chairs" reads "Use much with non-count nouns such as water."). Not fixed by builder-fixes. The question and key are sound.
- **Corrected text:** In S() (english_g9_lib.js) stop adding the M_EN9_ library line to a direct or story wrong answer: show the family reason (h[1]) plus one line built from the row ("The answer is \"<right>\", not \"<wrong>\"."), or let each row name the code of each wrong answer so the line and the evidence fit. One change fixes every S() direct and story family (the same S() as Kiswahili Grades 8 and 9).

### english9.read.sequence.b

Sample draw: What can we learn from Mum's words "look in your hand first"? Options: Simple things are easy to overlook. / Children should not hold phones. / Mum is angry. / Phones should be hidden.. Key: Simple things are easy to overlook..

- **Fix:** "The Lost Phone" theme row 1 is keyed "a small mistake", which is an event, not a theme (the scene shows forgiveness and family warmth); the other options are clearly wrong, so the key still stands. Part of the cut-off keys in english_g9_passages.js.
- **Corrected text:** play-phone theme 1 key "a small mistake forgiven with love and laughter" (or "forgiveness in a loving family").

### english9.read.themes.b

Sample draw: Which theme does the scene show in "The Lost Phone (a scene)"? Options: a business problem / a dangerous journey / a school exam / a small mistake. Key: a small mistake.

- **Fix:** "The Lost Phone" theme row 1 is keyed "a small mistake", which is an event, not a theme (the scene shows forgiveness and family warmth); the other options are clearly wrong, so the key still stands. Part of the cut-off keys in english_g9_passages.js.
- **Corrected text:** play-phone theme 1 key "a small mistake forgiven with love and laughter" (or "forgiveness in a loving family").

### english9.read.relationship.b

Sample draw: Which character teases Njeri gently? Options: Kioko / a teacher / Mum / a neighbour. Key: Kioko.

- **Fix:** "The Lost Phone" theme row 1 is keyed "a small mistake", which is an event, not a theme (the scene shows forgiveness and family warmth); the other options are clearly wrong, so the key still stands. Part of the cut-off keys in english_g9_passages.js.
- **Corrected text:** play-phone theme 1 key "a small mistake forgiven with love and laughter" (or "forgiveness in a loving family").

### english9.props.direct

Sample draw: Which prop best creates the mood of a quiet night scene in a village hut? Options: bright balloons / a dim lantern / a loud radio / an expensive electric chandelier. Key: a dim lantern.

- **Fix:** "A torn, faded kanga worn by the mother in a play creates which mood?" keyed "a feeling of poverty and hardship": a poverty example, against the Whitestar audience rule.
- **Corrected text:** "A black kanga and a dim lamp in a scene after a funeral create which mood?" key "a feeling of sorrow and loss", wrong "a feeling of joy and celebration", "a feeling of wealth", "a feeling that the play is set in the future".

### english9.props.story

Sample draw: Atieno wants to fill the stage with fifty objects for a market scene. What advice is best? Options: add even more objects that learners bring from home / use a few baskets and a stall, so the actors stand out / buy new things so the stage looks rich / yes, the more props the better. Key: use a few baskets and a stall, so the actors stand out.

- **Fix:** The wrong option "torn clothes, empty pots and a dim lamp" is a poverty picture (Whitestar audience rule).
- **Corrected text:** "dark clothes, a silent room and a dim lamp".

## Keep as written

`english9.gn.spot` (fixed by builder-fixes: S() put the false step last (Step 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `english9.qt.spot` (fixed by builder-fixes: S() put the false step last (Step 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `english9.wq.spot` (fixed by builder-fixes: S() put the false step last (Step 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `english9.md.spot` (fixed by builder-fixes: S() put the false step last (Step 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `english9.pf.spot` (fixed by builder-fixes: S() put the false step last (Step 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `english9.pa.spot` (fixed by builder-fixes: S() put the false step last (Step 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `english9.pe.spot` (fixed by builder-fixes: S() put the false step last (Step 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `english9.ao.spot` (fixed by builder-fixes: S() put the false step last (Step 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `english9.la.spot` (fixed by builder-fixes: S() put the false step last (Step 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `english9.ad.spot` (fixed by builder-fixes: S() put the false step last (Step 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `english9.sg.spot` (fixed by builder-fixes: S() put the false step last (Step 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `english9.rp.spot` (fixed by builder-fixes: S() put the false step last (Step 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `english9.cp.spot` (fixed by builder-fixes: S() put the false step last (Step 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `english9.co.spot` (fixed by builder-fixes: S() put the false step last (Step 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `english9.ne.spot` (fixed by builder-fixes: S() put the false step last (Step 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `english9.dn.spot` (fixed by builder-fixes: S() put the false step last (Step 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `english9.nf.spot` (fixed by builder-fixes: S() put the false step last (Step 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `english9.ab.spot` (fixed by builder-fixes: S() put the false step last (Step 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `english9.pv.spot` (fixed by builder-fixes: S() put the false step last (Step 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `english9.sc.spot` (fixed by builder-fixes: S() put the false step last (Step 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `english9.di.spot` (fixed by builder-fixes: S() put the false step last (Step 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `english9.ei.spot` (fixed by builder-fixes: S() put the false step last (Step 3) in every draw and the stem repeated step 1 before the question; movable sp() in qa/builder-fixes moves the false step and drops the prefix.), `english9.read.predict.b`, `english9.read.questions.a`, `english9.read.context.a`, `english9.read.clues.a`, `english9.read.images.a`, `english9.read.pstyle.a`, `english9.read.pstyle.b`, `english9.read.ppov.a`, `english9.read.ppersona.a`, `english9.read.sequence.a`, `english9.read.characters.a`, `english9.read.characters.b`, `english9.read.themes.a`, `english9.read.relationship.a`, `english9.read.lessons.a`, `english9.read.lessons.b`, `english9.read.traits.a`, `english9.read.traits.b`, `english9.read.structure.a`, `english9.read.structure.b`, `english9.read.lmain.b` (Only "Plastic Bags and Our Town"; main key "Plastic bags block drains." is thin but true.), `english9.euph.direct`, `english9.euph.story`, `english9.euph.spot`, `english9.short.direct`, `english9.short.story`, `english9.short.spot`, `english9.research.direct`, `english9.research.story`, `english9.playstyle.direct`, `english9.playstyle.story` (Row 5 is a play on early marriage; literary and fine for Grade 9, teacher to confirm.), `english9.negotiate.direct`, `english9.negotiate.story`, `english9.negotiate.spot`, `english9.interpret.direct`, `english9.interpret.story`, `english9.process.direct`, `english9.process.story`, `english9.process.spot`, `english9.fiction.direct`, `english9.fiction.story`, `english9.idiom.direct`, `english9.idiom.story`, `english9.idiom.spot`, `english9.tags.direct`, `english9.tags.story`, `english9.tags.spot`, `english9.skimscan.direct`, `english9.skimscan.story`, `english9.skimscan.spot`

## Across the families

- Worst problem: english_g9_passages.js has about 17 keys cut off mid-phrase ("The writer suggests.", "a deep hole drilled", "People are discussing whether.") or reduced to one detail for a "best summary". 18 reading families draw them; a child can find the key as the shortest option. Each family is marked wrong-key; one list of corrected keys fixes all.
- Other wrong or non-unique keys: "a little of milk"; "decider", "teaching", "children" offered as wrong nouns; "who" for a dog.
- Same builder flaw as Kiswahili Grades 8 and 9, not fixed by builder-fixes: S() shows each direct and story wrong answer another row's library line (44 families).
- Fixed by builder-fixes: the 22 S() find-the-mistake families put the false step last every time; marked and kept. The 7 spot families in english_g9_c.js already move the false step.
- Audience: a poverty costume ("torn, faded kanga ... poverty and hardship"), "torn clothes, empty pots", and "I am hungry" in reported speech; rewritten.

## How to sign off

The sheet `docs/qa/blind-review/english-g9-sign-off.xlsx` has one row per family with the blind verdict, the reason and the corrected text. Fill **Decision** (OK, Change or Drop) and **Comment** yourself. The Decision column is the same one apply-question-review.mjs reads; for this subject the OK ids go into its signed list. The blind verdict column is never read by any script.
