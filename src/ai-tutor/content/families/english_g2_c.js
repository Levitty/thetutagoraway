// ============================================================================
// ENGLISH GRADE 2, C: READING AND WRITING (comprehension of short original texts, handwriting knowledge, spelling, plurals,
// punctuation, picture names, word order). DRAFT families, written offline, no model call. Every text is one to three short
// original sentences with Kenyan names. Every wrong answer names the library misconception it reveals (curriculum/english/g2.json).
// Reading aloud, neat handwriting and writing sentences are the teacher's to judge (docs/qa/english-g2-non-question-outcomes-2026-11-19.md).
// All reviewed:false until a Kenyan English teacher signs them off.
// ============================================================================
import { S } from './english_g2_lib.js';

export const FAMILIES = [
  ...S('predict', 'PREDICT', { h: ['Use the title, the picture and what has happened.', 'A prediction is a guess about what will happen next.'], ask: [
    ['The story is called "The Lost Goat". The picture shows a girl calling. What will happen?', 'She will find her goat.', ['A girl is calling.', 'PR_DESCRIBE'], ['She will go to sleep.', 'PR_NO_CLUE'], 'The title and picture say she is looking for her goat.'],
    ['The story is called "Our New Garden". What might it be about?', 'planting a garden', ['a football match', 'PR_NO_CLUE'], ['a new car', 'PR_NO_CLUE'], 'The title says garden.'],
    ['The story is called "The Big Rain". The picture shows black clouds. What will happen?', 'It will rain hard.', ['The clouds are black.', 'PR_DESCRIBE'], ['A lion will come.', 'PR_NO_CLUE'], 'Black clouds and the title tell us rain is coming.'],
    ['Is it wrong to guess what happens next?', 'No. Good readers guess.', ['Yes, it is wrong.', 'PR_AFRAID'], ['Yes, never guess.', 'PR_AFRAID'], 'Good readers guess, then check as they read.'],
    ['The story is called "A Gift for Mama". What might it be about?', 'a child giving Mama a present', ['a goat that runs away', 'PR_NO_CLUE'], ['a rainy day at school', 'PR_NO_CLUE'], 'The title says a gift for Mama.'],
  ], text: [
    ['Read: "Ali fell off his bicycle." What will happen next?', 'Someone will help him up.', ['Ali fell off his bicycle.', 'PR_ALREADY'], ['Ali will fly home.', 'PR_NO_CLUE'], 'After a fall, someone helps.'],
    ['Read: "Wanjiru planted a seed and watered it every day." What will happen next?', 'The seed will grow.', ['Wanjiru planted a seed.', 'PR_ALREADY'], ['The seed will sing.', 'PR_NO_CLUE'], 'A watered seed grows.'],
    ['Read: "The cat saw a mouse and got ready to jump." What will happen next?', 'The cat will chase the mouse.', ['The cat saw the little mouse.', 'PR_ALREADY'], ['The cat will read a book.', 'PR_NO_CLUE'], 'The cat is ready to jump at the mouse.'],
    ['Read: "Baba put the kettle on the fire." What will happen next?', 'The water will boil.', ['Baba put the kettle on.', 'PR_ALREADY'], ['The kettle will run away.', 'PR_NO_CLUE'], 'Fire makes the water boil.'],
    ['Read: "The bell rang for lunch." What will the children do next?', 'They will go to eat.', ['The bell rang.', 'PR_ALREADY'], ['They will go to sleep.', 'PR_NO_CLUE'], 'The lunch bell means it is time to eat.'],
  ] }),

  ...S('word-context', 'WORD_FROM_CONTEXT', { h: ['Read the words around the new word.', 'Ask: what meaning fits this sentence?'], ask: [
    ['"The hungry baby cried for milk." Which words could take the place of hungry?', 'wanting food', ['angry', 'WC_LOOKS_LIKE'], ['I do not know.', 'WC_GIVE_UP'], 'A baby who cries for milk wants food.'],
    ['"We play in the park after school." Here play means ...', 'have fun with games', ['a show on a stage', 'WC_USUAL_MEANING'], ['pray', 'WC_LOOKS_LIKE'], 'In the park, play means have fun.'],
    ['The picture shows a smiling girl. The text says: "The girl was sad because her cup broke." Sad means ...', 'not happy', ['smiling', 'WC_PICTURE_ONLY'], ['sand', 'WC_LOOKS_LIKE'], 'Her cup broke, so she was not happy.'],
    ['"The tiny ant carried a crumb." Which words could take the place of tiny?', 'very small', ['tidy', 'WC_LOOKS_LIKE'], ['I do not know.', 'WC_GIVE_UP'], 'An ant is very small.'],
    ['"Shut the gate so the goats stay in." Which word could take the place of shut?', 'close', ['shout', 'WC_LOOKS_LIKE'], ['I do not know.', 'WC_GIVE_UP'], 'To keep goats in, we close the gate.'],
  ], text: [
    ['Read: "The farmer fed the calf some milk." What is a calf?', 'a young cow', ['a cliff', 'WC_LOOKS_LIKE'], ['I do not know.', 'WC_GIVE_UP'], 'A farmer feeds milk to a young cow.'],
    ['Read: "The road was muddy after the rain." What does muddy mean?', 'wet and dirty with soil', ['I do not know.', 'WC_GIVE_UP'], ['mummy', 'WC_LOOKS_LIKE'], 'After rain a road is wet and dirty.'],
    ['Read: "The boy was scared of the barking dog and ran." What does scared mean?', 'afraid', ['happy', 'WC_PICTURE_ONLY'], ['scarf', 'WC_LOOKS_LIKE'], 'He ran from the dog, so he was afraid.'],
    ['Read: "Please turn left at the shop." Here left means ...', 'the side opposite right', ['went away', 'WC_USUAL_MEANING'], ['I do not know.', 'WC_GIVE_UP'], 'Turn left means go to the left side.'],
    ['Read: "Mama will mend my torn shirt with a needle." What does mend mean?', 'fix', ['mind', 'WC_LOOKS_LIKE'], ['I do not know.', 'WC_GIVE_UP'], 'A needle fixes a torn shirt.'],
  ] }),

  ...S('direct-q', 'DIRECT_QUESTIONS', { h: ['Find the words in the text that answer the question.', 'Who asks for a person, where for a place, when for a time.'], ask: [
    ['Read: "The goat is black. It eats grass." Which sentence tells you the colour of the goat?', 'The goat is black.', ['It eats grass.', 'DQ_WORD_MATCH'], ['Goats are white.', 'DQ_OWN_LIFE'], 'Black is the colour.'],
    ['Read: "Wanjiru lives in Nyeri. She has two brothers." Which sentence tells you where Wanjiru lives?', 'Wanjiru lives in Nyeri.', ['She has two brothers.', 'DQ_WORD_MATCH'], ['She lives in town.', 'DQ_OWN_LIFE'], 'Nyeri is the place.'],
    ['Read: "On Monday, Otieno lost his pen." Which part tells you when he lost it?', 'On Monday', ['his pen', 'DQ_WRONG_WORD'], ['Yes', 'DQ_YES_NO'], 'On Monday is the time.'],
    ['Read: "Baraka has a dog. The dog is called Simba." Which sentence tells you the name of the dog?', 'The dog is called Simba.', ['Baraka has a dog.', 'DQ_WORD_MATCH'], ['Dogs are called Bosco.', 'DQ_OWN_LIFE'], 'Simba is the name.'],
    ['Read: "Grandma made chapati for lunch." Which part tells you what Grandma made?', 'chapati', ['for lunch', 'DQ_WRONG_WORD'], ['Grandma', 'DQ_WORD_MATCH'], 'Chapati is what she made.'],
  ], text: [
    ['Read: "Akinyi ate an orange." What did Akinyi eat?', 'an orange', ['a mango', 'DQ_OWN_LIFE'], ['Akinyi', 'DQ_WORD_MATCH'], 'The text says an orange.'],
    ['Read: "We went to the farm on Sunday." When did we go?', 'on Sunday', ['to the farm', 'DQ_WRONG_WORD'], ['Yes.', 'DQ_YES_NO'], 'When asks for a time: on Sunday.'],
    ['Read: "The hen laid an egg. The cow ate grass." What did the cow eat?', 'grass', ['The hen laid an egg.', 'DQ_WORD_MATCH'], ['maize', 'DQ_OWN_LIFE'], 'The text says the cow ate grass.'],
    ['Read: "Tom has a red ball." What colour is the ball?', 'red', ['Yes.', 'DQ_YES_NO'], ['blue', 'DQ_OWN_LIFE'], 'The text says red.'],
    ['Read: "Mama went to the market." Where did Mama go?', 'to the market', ['Mama', 'DQ_WRONG_WORD'], ['to church', 'DQ_OWN_LIFE'], 'Where asks for a place: the market.'],
    ['Read: "Juma and Ali kicked a ball." Who kicked the ball?', 'Juma and Ali', ['a ball', 'DQ_WRONG_WORD'], ['Yes.', 'DQ_YES_NO'], 'Who asks for people: Juma and Ali.'],
  ] }),

  ...S('indirect-q', 'INDIRECT_QUESTIONS', { h: ['The answer is not written. Use the clues.', 'What does the person do? What does that show?'], ask: [
    ['Read: "Juma shivered by the door." Which clue shows Juma was cold?', 'He shivered.', ['He was by the door.', 'IQ_GUESS'], ['It does not say.', 'IQ_NOT_SAID'], 'We shiver when we are cold.'],
    ['Read: "Akinyi jumped and laughed." Which clue shows she was happy?', 'She jumped and laughed.', ['Her name is Akinyi.', 'IQ_GUESS'], ['It does not say.', 'IQ_NOT_SAID'], 'Jumping and laughing show joy.'],
    ['Read: "There were puddles on the road." Which clue shows it rained?', 'the puddles', ['the road', 'IQ_GUESS'], ['a pipe burst', 'IQ_TOO_FAR'], 'Puddles come after rain.'],
    ['Read: "Otieno held his tummy and did not eat." Why did he not eat?', 'His tummy hurt.', ['Otieno did not eat.', 'IQ_COPY'], ['He hated food.', 'IQ_TOO_FAR'], 'Holding his tummy shows it hurt.'],
    ['Read: "The dog wagged its tail when Ali came home." How did the dog feel?', 'glad', ['It does not say.', 'IQ_NOT_SAID'], ['angry', 'IQ_GUESS'], 'A wagging tail shows the dog is glad.'],
  ], text: [
    ['Read: "Tom smiled and clapped his hands." How did Tom feel?', 'happy', ['It does not say.', 'IQ_NOT_SAID'], ['sleepy', 'IQ_GUESS'], 'Smiling and clapping show he was happy.'],
    ['Read: "Amina cried when she fell." How did she feel?', 'hurt and sad', ['sleepy', 'IQ_GUESS'], ['It does not say.', 'IQ_NOT_SAID'], 'Crying after a fall shows she was hurt and sad.'],
    ['Read: "The ground was wet in the morning." Why was it wet?', 'It rained in the night.', ['A lorry poured water.', 'IQ_TOO_FAR'], ['It does not say.', 'IQ_NOT_SAID'], 'Wet ground in the morning usually means night rain.'],
    ['Read: "The sky was grey, so Ben took an umbrella." Why did Ben take an umbrella?', 'It might rain.', ['Ben took an umbrella.', 'IQ_COPY'], ['He wanted to sell it.', 'IQ_TOO_FAR'], 'A grey sky means rain may come.'],
    ['Read: "Kip yawned and rubbed his eyes." How did Kip feel?', 'tired', ['angry', 'IQ_GUESS'], ['It does not say.', 'IQ_NOT_SAID'], 'Yawning shows he was tired.'],
    ['Read: "Neema shared her lunch with a new girl." What is Neema like?', 'kind', ['It does not say.', 'IQ_NOT_SAID'], ['lazy', 'IQ_GUESS'], 'Sharing shows she is kind.'],
  ] }),

  ...S('text-to-life', 'TEXT_TO_LIFE', { h: ['Think about the text and your own life.', 'Say what is the same and what is different, and keep to what the text says.'], ask: [
    ['A story is about a boy who helps his mother cook. Which answer links it to your life?', 'I also help my mother cook.', ['I went to Mombasa.', 'TL_OFF_TEXT'], ['Yes.', 'TL_ONE_WORD'], 'Link the story to something you do too.'],
    ["In the story, Juma's family eats rice. What does Juma's family eat?", 'rice', ['ugali, like us', 'TL_CHANGES_TEXT'], ['chapati, like us', 'TL_CHANGES_TEXT'], 'The text says rice. Do not change it.'],
    ['The farm in the story has cows. Your home has no cows. How is it different?', 'The farm has cows; we have none.', ['It is the same as my home.', 'TL_SAME_ONLY'], ['I like cows very much.', 'TL_OFF_TEXT'], 'Say what is different.'],
    ['Have you been to a market like the one in the story? Which is the best answer?', 'Yes. I go with my aunt.', ['Yes.', 'TL_ONE_WORD'], ['I have a red bag.', 'TL_OFF_TEXT'], 'Say yes and tell a little more.'],
    ['In the story, Amina sweeps the house. Which answer links it to your life?', 'I sweep our house too.', ['I like football.', 'TL_OFF_TEXT'], ['No.', 'TL_ONE_WORD'], 'Link the story to what you do.'],
    ['In the story, the school has a big field. Your school has a small one. Which answer is best?', 'Their field is big; ours is small.', ['Their field is like ours.', 'TL_SAME_ONLY'], ['Their field is small like ours.', 'TL_CHANGES_TEXT'], 'Say what is different, and keep to the story.'],
  ], text: [
    ['Read: "Halima feeds the hens every morning." Which answer links this to your life?', 'I feed our hens too.', ['I went to town.', 'TL_OFF_TEXT'], ['Yes.', 'TL_ONE_WORD'], 'Link it to something you do.'],
    ['Read: "Baraka walks to school with his sister." What does Baraka do?', 'He walks with his sister.', ['He goes by bus, like me.', 'TL_CHANGES_TEXT'], ['He walks alone, like me.', 'TL_CHANGES_TEXT'], 'The text says he walks with his sister.'],
    ['Read: "Wambui lives near a big lake." Your home is near a hill. How is it different?', 'She is near a lake; I am near a hill.', ['It is the same as my home.', 'TL_SAME_ONLY'], ['I like to eat fish.', 'TL_OFF_TEXT'], 'Say what is different.'],
    ['Read: "Kamau washes his school shoes on Friday." Which answer links this to your life?', 'I wash my shoes too.', ['Yes.', 'TL_ONE_WORD'], ['My dog is brown.', 'TL_OFF_TEXT'], 'Link it to something you do.'],
    ['Read: "The family in the story eats supper at seven." When does the family eat?', 'at seven', ['at eight, like us', 'TL_CHANGES_TEXT'], ['at six, like us', 'TL_CHANGES_TEXT'], 'The text says at seven.'],
  ] }),

  ...S('characters-events', 'CHARACTERS_EVENTS', { h: ['Characters are the people and animals in the story.', 'What is a character like? What happened?'], ask: [
    ['Read: "Wafula pulled a girl out of the river." What is Wafula like?', 'brave', ['tall', 'CE_LOOKS_ONLY'], ['wet', 'CE_LOOKS_ONLY'], 'Saving someone from a river is brave.'],
    ['Read: "A dog bit Neema. Her father took her to hospital." What happened first?', 'A dog bit Neema.', ['Neema', 'CE_EVENT_PERSON'], ['her father', 'CE_EVENT_PERSON'], 'What happened is an event, not a person.'],
    ['Read: "Cat, Rat and a boy lived in a hut." How many characters are there?', '3', ['1', 'CE_ANIMALS'], ['2', 'CE_MAIN_ONLY'], 'Cat, Rat and the boy: three.'],
    ['Read: "Grandpa and his goat walked to the market." Who is in the story?', 'Grandpa and his goat', ['Grandpa', 'CE_MAIN_ONLY'], ['only Grandpa, not a goat', 'CE_ANIMALS'], 'Grandpa and the goat are both characters.'],
    ['Read: "Amina helped an old man carry his bag." What is Amina like?', 'helpful', ['short', 'CE_LOOKS_ONLY'], ['pretty', 'CE_LOOKS_ONLY'], 'Helping shows she is helpful.'],
  ], text: [
    ['Read: "Hare and Tortoise had a race." Who are the characters?', 'Hare and Tortoise', ['none, they are animals', 'CE_ANIMALS'], ['Hare', 'CE_MAIN_ONLY'], 'Animals can be characters.'],
    ['Read: "Mama and Baba took Ali to the clinic." Who is in the story?', 'Mama, Baba and Ali', ['Ali', 'CE_MAIN_ONLY'], ['the clinic', 'CE_EVENT_PERSON'], 'All three people are in the story.'],
    ['Read: "Juma shared his lunch with a new boy." What is Juma like?', 'kind', ['tall', 'CE_LOOKS_ONLY'], ['thin', 'CE_LOOKS_ONLY'], 'Sharing shows he is kind.'],
    ['Read: "Achieng broke a cup and said sorry." What happened?', 'She broke a cup.', ['Achieng', 'CE_EVENT_PERSON'], ['a cup', 'CE_EVENT_PERSON'], 'What happened is an event.'],
    ['Read: "Kip ran across the road without looking." What is Kip like?', 'careless', ['short', 'CE_LOOKS_ONLY'], ['thin', 'CE_LOOKS_ONLY'], 'Not looking is careless.'],
    ['Read: "Lion and Mouse became friends." Who are the characters?', 'Lion and Mouse', ['none, they are animals', 'CE_ANIMALS'], ['Lion', 'CE_MAIN_ONLY'], 'Both animals are characters.'],
  ] }),

  ...S('setting', 'SETTING', { h: ['The setting is where and when the story happens.', 'Use the words of the story, not your own home.'], ask: [
    ['In a story, what does the setting tell us?', 'where and when it happens', ['who is in it', 'SE_PERSON'], ['only where it happens', 'SE_NO_TIME'], 'The setting is the place and the time.'],
    ['Which one is a setting?', 'on the farm in the morning', ['Grandpa', 'SE_PERSON'], ['a brown cow', 'SE_PERSON'], 'A setting tells where and when.'],
    ['A story happens at the beach. A child says it happens at his home. What is wrong?', 'The story says the beach.', ['Nothing is wrong.', 'SE_OWN_PLACE'], ['The beach is a person.', 'SE_PERSON'], 'Use the place the story gives.'],
    ['The text says "at night". Which picture fits the time?', 'a dark sky with the moon', ['a bright sky with the sun', 'SE_PICTURE_WRONG'], ['a morning sky', 'SE_PICTURE_WRONG'], 'Night has the moon.'],
    ['Which one tells when a story happens?', 'on a sunny afternoon', ['in the garden', 'SE_NO_TIME'], ['Mama', 'SE_PERSON'], 'A sunny afternoon is a time.'],
  ], text: [
    ['Read: "Grandma sat under the tree in the evening." Where is the story?', 'under the tree', ['Grandma', 'SE_PERSON'], ['at my home', 'SE_OWN_PLACE'], 'The place is under the tree.'],
    ['Read: "On a rainy night, the family sat in the kitchen." When and where is it?', 'in the kitchen on a rainy night', ['in the kitchen', 'SE_NO_TIME'], ['in the kitchen of my house', 'SE_OWN_PLACE'], 'The setting has a place and a time.'],
    ['Read: "The story happens at a lake." Where does it happen?', 'at a lake', ['at my home', 'SE_OWN_PLACE'], ['at my school', 'SE_OWN_PLACE'], 'The story says a lake.'],
    ['Read: "In the morning, the sun came up over the farm." Which picture fits?', 'a farm in the morning sun', ['a farm at night with the moon', 'SE_PICTURE_WRONG'], ['my home at night', 'SE_OWN_PLACE'], 'The text says morning.'],
    ['Read: "On Monday morning, Otieno walked to the river." When and where is it?', 'at the river, Monday morning', ['at the river', 'SE_NO_TIME'], ['Otieno at the river', 'SE_PERSON'], 'Where: the river. When: Monday morning.'],
  ] }),

  ...S('main-idea', 'MAIN_IDEA', { h: ['What is the whole text about, not one small part?', 'Does it tell a story or give facts?'], ask: [
    ['A text tells the months of the year in order. Why was it written?', 'to give facts', ['to tell a story', 'MI_STORY_ONLY'], ['to make us laugh', 'MI_STORY_ONLY'], 'The months in order are facts.'],
    ['A text tells us how many legs insects have. Why was it written?', 'to give facts', ['to tell a story', 'MI_STORY_ONLY'], ['to sing a song', 'MI_STORY_ONLY'], 'The number of legs is a fact.'],
    ['A text tells us what a bus driver does. Why was it written?', 'to give facts', ['to tell a story', 'MI_STORY_ONLY'], ['to tell a joke', 'MI_STORY_ONLY'], 'What a driver does is a fact.'],
    ['A text has sentences about washing hands, cooking and boiling water. Which is the best title?', 'Keeping Healthy at Home', ['Boiling Water', 'MI_DETAIL'], ['Water', 'MI_TOO_WIDE'], 'Every sentence is about keeping healthy.'],
    ['A text has sentences about feeding, cleaning and milking a cow. Which is the best title?', 'Caring for a Cow', ['Milk', 'MI_DETAIL'], ['Animals', 'MI_TOO_WIDE'], 'Every sentence is about caring for a cow.'],
  ], text: [
    ['Read: "Children help at home. They sweep, cook and fetch water." What is it about?', 'how children help at home', ['fetching water', 'MI_DETAIL'], ['water', 'MI_TOO_WIDE'], 'Every part is about children helping at home.'],
    ['Read: "Give your goat water. Feed it grass. Keep it warm." What is it about?', 'caring for a goat', ['animals', 'MI_TOO_WIDE'], ['grass', 'MI_DETAIL'], 'Every sentence is about caring for a goat.'],
    ['Read: "It was Saturday. We dug holes. We planted beans." What is it about?', 'planting beans', ['It was Saturday.', 'MI_FIRST'], ['digging holes', 'MI_DETAIL'], 'Most of the text is about planting beans.'],
    ['Read: "Wash your hands. Brush your teeth. Bathe every day." What is it about?', 'keeping clean', ['brushing teeth', 'MI_DETAIL'], ['Wash your hands.', 'MI_FIRST'], 'Every sentence is about keeping clean.'],
    ['Read: "Cows give milk. Hens give eggs. Goats give meat." What is it about?', 'what farm animals give us', ['eggs', 'MI_DETAIL'], ['the world', 'MI_TOO_WIDE'], 'Every sentence is about what animals give us.'],
  ] }),

  ...S('mental-picture', 'MENTAL_PICTURE', { h: ['Picture every describing word.', 'Check the number, the colour, and who does what.'], ask: [
    ['"Four ducks swam in the pond." How many ducks would you see?', '4', ['1', 'MP_NUMBER'], ['2', 'MP_NUMBER'], 'The text says four ducks.'],
    ['"The baby held a yellow ball." What colour is the ball?', 'yellow', ['red', 'MP_OWN'], ['blue', 'MP_OWN'], 'The text says yellow.'],
    ['"The big dog chased the small boy." Who is chasing?', 'the dog', ['the boy', 'MP_WHO'], ['nobody', 'MP_WHO'], 'The dog does the chasing.'],
    ['"The hut had a grass roof and a blue door." What colour is the door?', 'blue', ['brown, like mine', 'MP_OWN'], ['green', 'MP_ONE_DETAIL'], 'The text says a blue door.'],
    ['"Two cows and one calf drank water." How many animals drank?', '3', ['2', 'MP_NUMBER'], ['1', 'MP_NUMBER'], 'Two cows and one calf: three.'],
  ], text: [
    ['Read: "A small brown dog had a long tail." Which picture fits?', 'a small brown dog with a long tail', ['a big brown dog with a long tail', 'MP_ONE_DETAIL'], ['a small white dog with a long tail', 'MP_ONE_DETAIL'], 'Small, brown and a long tail: every detail must fit.'],
    ['Read: "The house had a red roof." Which picture fits?', 'a house with a red roof', ['a house with a grey roof like mine', 'MP_OWN'], ['a red car', 'MP_ONE_DETAIL'], 'The text says a red roof.'],
    ['Read: "The cat chased the big rat." Which picture fits?', 'a cat chasing a rat', ['a rat chasing a cat', 'MP_WHO'], ['a cat chasing a dog', 'MP_ONE_DETAIL'], 'The cat does the chasing.'],
    ['Read: "Three birds sat on the wall." Which picture fits?', 'three birds on a wall', ['one bird on a wall', 'MP_NUMBER'], ['three cats on a wall', 'MP_ONE_DETAIL'], 'Three birds.'],
    ['Read: "Two goats stood under a tall tree." Which picture fits?', 'two goats under a tall tree', ['five goats under a tall tree', 'MP_NUMBER'], ['two goats under a small tree', 'MP_ONE_DETAIL'], 'Two goats and a tall tree.'],
    ['Read: "The girl pushed the boy on the swing." Which picture fits?', 'a girl pushing a boy on a swing', ['a boy pushing a girl on a swing', 'MP_WHO'], ['a girl sitting on a swing alone', 'MP_ONE_DETAIL'], 'The girl does the pushing.'],
  ] }),

  ...S('descenders', 'DESCENDERS', { h: ['Some letters have a tail that hangs below the line.', 'g, j, p, q and y hang below the line.'], ask: [
    ['Where does the tail of g go?', 'below the line', ['on the line', 'DE_ON_LINE'], ['above the line', 'DE_TALL'], 'The tail of g hangs below the line.'],
    ['Which letter hangs down below the line: b, p or d?', 'p', ['b', 'DE_TALL'], ['d', 'DE_TALL'], 'p hangs down. b and d reach up.'],
    ['Which letter hangs down below the line: y, h or k?', 'y', ['h', 'DE_TALL'], ['k', 'DE_TALL'], 'y hangs down. h and k reach up.'],
    ['How is the letter j written?', 'a dot and a hook below the line', ['a dot and a stick on the line', 'DE_J_I'], ['a hook above the line', 'DE_TALL'], 'j has a hook that hangs below the line.'],
    ['Which way is "dog" written right?', 'dog', ['doG', 'DE_CAPITAL'], ['DOG', 'DE_CAPITAL'], 'We write g with its tail, not a capital G.'],
    ['Which way is "pig" written right?', 'pig', ['piG', 'DE_CAPITAL'], ['pIG', 'DE_CAPITAL'], 'We write g with its tail, not a capital G.'],
  ], text: [
    ['Look at the word "jug". How many of its letters hang below the line?', '2', ['0', 'DE_ON_LINE'], ['3', 'DE_ON_LINE'], 'j and g hang below the line.'],
    ['Look at the word "happy". How many of its letters hang below the line?', '3', ['1', 'DE_ON_LINE'], ['4', 'DE_TALL'], 'p, p and y hang below the line. h reaches up.'],
    ['Look at the word "queen". How many of its letters hang below the line?', '1', ['0', 'DE_ON_LINE'], ['2', 'DE_ON_LINE'], 'Only q hangs below the line.'],
    ['Look at the word "frog". How many of its letters hang below the line?', '1', ['2', 'DE_TALL'], ['0', 'DE_ON_LINE'], 'Only g hangs below. f reaches up.'],
    ['Look at the word "jam". How many of its letters hang below the line?', '1', ['0', 'DE_J_I'], ['2', 'DE_ON_LINE'], 'Only j hangs below the line.'],
  ] }),

  ...S('ascenders', 'ASCENDERS', { h: ['Some letters reach up tall.', 'b, d, f, h, k, l and t reach up. t is a little shorter.'], ask: [
    ['Which letter is tall: a, k or n?', 'k', ['a', 'AS_WHICH'], ['n', 'AS_WHICH'], 'k reaches up.'],
    ['Which letter is tall: o, d or e?', 'd', ['o', 'AS_WHICH'], ['e', 'AS_WHICH'], 'd reaches up.'],
    ['In "hat", how tall are h and t?', 'taller than a', ['the same as a', 'AS_SHORT'], ['written as capitals', 'AS_CAPITAL'], 'h and t reach up higher than a.'],
    ['Which way is "bed" written right in the middle of a sentence?', 'bed', ['Bed', 'AS_CAPITAL'], ['BeD', 'AS_CAPITAL'], 'We do not use capitals to make letters tall.'],
    ['How tall is t next to l in "little"?', 'a bit shorter than l', ['as tall as l', 'AS_T_LIKE_L'], ['as short as i', 'AS_SHORT'], 't is tall, but a little shorter than l.'],
    ['Which letters reach up tall?', 'b, d, f, h, k, l and t', ['a, c, e, o and s', 'AS_WHICH'], ['g, j, p, q and y', 'AS_WHICH'], 'b, d, f, h, k, l and t reach up.'],
  ], text: [
    ['In the word "bat", which letters are tall?', 'b and t', ['a', 'AS_WHICH'], ['none of them', 'AS_SHORT'], 'b and t reach up.'],
    ['In the word "fish", which letters are tall?', 'f and h', ['i and s', 'AS_WHICH'], ['none of them', 'AS_SHORT'], 'f and h reach up.'],
    ['In the word "kite", which letters are tall?', 'k and t', ['i and e', 'AS_WHICH'], ['none of them', 'AS_SHORT'], 'k and t reach up.'],
    ['In the word "doll", which letters are tall?', 'd, l and l', ['o', 'AS_WHICH'], ['none of them', 'AS_SHORT'], 'd, l and l reach up.'],
    ['In the word "hen", which letter is tall?', 'h', ['e', 'AS_WHICH'], ['n', 'AS_WHICH'], 'h reaches up.'],
  ] }),

  ...S('handwriting', 'HANDWRITING_ASPECTS', { h: ['Good writing has spaces, letters on the line and capitals only where needed.', 'Neat letters are light and even, not thick and dark.'], ask: [
    ['Which way of writing "We played football" is best?', 'We played football.', ['Weplayedfootball.', 'HA_NO_SPACE'], ['WE PLAYED FOOTBALL.', 'HA_CAPS'], 'Spaces between words, and capitals only at the start.'],
    ['Which way of writing "My home is nice" is best?', 'My home is nice.', ['MY HOME IS NICE.', 'HA_CAPS'], ['Myhomeisnice.', 'HA_NO_SPACE'], 'Spaces between words, and capitals only at the start.'],
    ['Where should letters sit?', 'on the line', ['above the line', 'HA_FLOAT'], ['anywhere on the page', 'HA_FLOAT'], 'Letters sit on the line.'],
    ['Which writing is neatest?', 'light, even letters', ['thick, dark letters', 'HA_DARK'], ['letters above the line', 'HA_FLOAT'], 'Neat letters are light and even.'],
    ['Which way of writing "I like my school" is best?', 'I like my school.', ['I LIKE MY SCHOOL.', 'HA_CAPS'], ['Ilikemyschool.', 'HA_NO_SPACE'], 'Spaces between words, and capitals only for I and the start.'],
  ], text: [
    ['Juma wrote: "Ilovemymother." What is wrong with it?', 'it has no spaces', ['nothing is wrong', 'HA_NO_SPACE'], ['it needs capitals', 'HA_CAPS'], 'Words need spaces between them.'],
    ['Akinyi wrote every letter as a capital: "WE SING." What is wrong with it?', 'too many capitals', ['capitals are neater', 'HA_CAPS'], ['it needs darker letters', 'HA_DARK'], 'Capitals are only for the start and names.'],
    ['Otieno pressed so hard that his letters are thick and dark. What is wrong?', 'neat letters are light', ['dark letters are neat', 'HA_DARK'], ['it needs capitals', 'HA_CAPS'], 'Neat writing is light and even.'],
    ["Neema's letters float above the line. What is wrong?", 'they should sit on the line', ['nothing is wrong', 'HA_FLOAT'], ['it needs capitals', 'HA_CAPS'], 'Letters sit on the line.'],
    ['Kamau wrote: "Wego toschool." What is wrong?', 'the spaces are wrong', ['nothing is wrong', 'HA_NO_SPACE'], ['it needs darker letters', 'HA_DARK'], 'We go to school has four words.'],
  ] }),

  ...S('gl-y-words', 'GL_Y_WORDS', { h: ['Say the word slowly and write each sound.', 'Gl has g and l together. Y at the end says ee.'], typed: true, topic: 'about everyday things', gap: [
    ['Today is hot and ___.', 'sunny', ['sunni', 'GY_IE_FOR_Y'], ['sunnie', 'GY_IE_FOR_Y'], 'Sunny ends with y.'],
    ['I am ___ to see you.', 'glad', ['grad', 'GY_GR_FOR_GL'], ['gulad', 'GY_EXTRA_VOWEL'], 'Glad starts with gl.'],
    ['Stick the paper with ___.', 'glue', ['grue', 'GY_GR_FOR_GL'], ['gulue', 'GY_EXTRA_VOWEL'], 'Glue starts with gl.'],
    ['The month after June is ___.', 'July', ['Julai', 'GY_JULY'], ['Jully', 'GY_JULY'], 'July has one l and ends with y.'],
    ['The first month of the year is ___.', 'January', ['Januari', 'GY_IE_FOR_Y'], ['Januarie', 'GY_IE_FOR_Y'], 'January ends with y.'],
    ['Drink water from a ___.', 'glass', ['grass', 'GY_GR_FOR_GL'], ['galass', 'GY_EXTRA_VOWEL'], 'Glass starts with gl.'],
    ['The baby is ___ and wants to sleep.', 'sleepy', ['sleepi', 'GY_IE_FOR_Y'], ['sleepie', 'GY_IE_FOR_Y'], 'Sleepy ends with y.'],
  ] }),

  ...S('plurals', 'IRREGULAR_PLURALS', { h: ['Is it one or more than one?', 'Some words change for more than one: child, children; tooth, teeth. Sheep stays sheep.'], typed: true, topic: 'about people and things', gap: [
    ['The ___ are buying sweets.', 'children', ['childs', 'PL_CHILDS'], ['childrens', 'PL_FEETS'], 'More than one child are children.'],
    ['Wash your ___ before bed.', 'feet', ['feets', 'PL_FEETS'], ['foots', 'PL_CHILDS'], 'More than one foot are feet.'],
    ['The shopkeeper sold three ___.', 'sheep', ['sheeps', 'PL_SHEEPS'], ['sheepes', 'PL_SHEEPS'], 'Sheep stays the same.'],
    ['I lost one ___ yesterday.', 'tooth', ['teeth', 'PL_ONE_TEETH'], ['tooths', 'PL_CHILDS'], 'One is tooth.'],
    ['Two ___ carried the sacks.', 'men', ['mans', 'PL_CHILDS'], ['mens', 'PL_FEETS'], 'More than one man are men.'],
    ['The ___ sold tomatoes at the market.', 'women', ['womans', 'PL_CHILDS'], ['womens', 'PL_FEETS'], 'More than one woman are women.'],
    ['One ___ bought a pencil.', 'child', ['children', 'PL_ONE_TEETH'], ['childs', 'PL_CHILDS'], 'One is child.'],
  ] }),

  ...S('spell-words', 'SPELL_GRADE_WORDS', { h: ['Say the word slowly. Picture how it looks.', 'Some words are not spelt the way they sound.'], typed: true, topic: 'about everyday things', gap: [
    ['I save my ___ in a tin.', 'money', ['mani', 'SG_SOUND'], ['mony', 'SG_DROP_LETTER'], 'Money: m-o-n-e-y.'],
    ['We grow sukuma in the ___.', 'garden', ['gardn', 'SG_DROP_LETTER'], ['gaden', 'SG_DROP_LETTER'], 'Garden: g-a-r-d-e-n.'],
    ['Mama ___ hello to the teacher.', 'said', ['siad', 'SG_SWAP'], ['sed', 'SG_SOUND'], 'Said: s-a-i-d.'],
    ['Baba went to the ___.', 'shop', ['shopp', 'SG_DOUBLE'], ['shp', 'SG_DROP_LETTER'], 'Shop: s-h-o-p.'],
    ['I drink clean ___.', 'water', ['wota', 'SG_SOUND'], ['watter', 'SG_DOUBLE'], 'Water: w-a-t-e-r.'],
    ['The ___ grows maize.', 'farmer', ['famer', 'SG_DROP_LETTER'], ['farmar', 'SG_SOUND'], 'Farmer: f-a-r-m-e-r.'],
    ['We ___ bread at the shop.', 'buy', ['bai', 'SG_SOUND'], ['byu', 'SG_SWAP'], 'Buy: b-u-y.'],
    ['My ___ is Juma.', 'friend', ['freind', 'SG_SWAP'], ['frend', 'SG_DROP_LETTER'], 'Friend: f-r-i-e-n-d.'],
  ] }),

  ...S('spell-th-wh', 'SPELL_TH_WH_TW_EAR', { h: ['Say the word slowly and write each sound.', 'Write th, not t or d. Write wh, not w. Ear says eer.'], typed: true, topic: 'about everyday things', gap: [
    ['A rose has a sharp ___.', 'thorn', ['torn', 'SWT_TH_T'], ['dorn', 'SWT_TH_T'], 'Thorn starts with th.'],
    ['The car has a flat ___.', 'wheel', ['weel', 'SWT_WH_W'], ['heel', 'SWT_WH_W'], 'Wheel starts with wh.'],
    ['A small ___ fell from the tree.', 'twig', ['tuig', 'SWT_TW_TU'], ['tuwig', 'SWT_TW_TU'], 'Twig starts with tw.'],
    ['The shop is ___ my house.', 'near', ['nia', 'SWT_EAR_IA'], ['niar', 'SWT_EAR_IA'], 'Near has ear.'],
    ['Put the bag over ___.', 'there', ['dere', 'SWT_TH_T'], ['tere', 'SWT_TH_T'], 'There starts with th.'],
    ['___ is my pencil?', 'Where', ['Were', 'SWT_WH_W'], ['Wer', 'SWT_WH_W'], 'Where starts with wh.'],
    ['The ___ are playing.', 'twins', ['tuins', 'SWT_TW_TU'], ['tuwins', 'SWT_TW_TU'], 'Twins starts with tw.'],
    ['I can ___ the birds sing.', 'hear', ['hia', 'SWT_EAR_IA'], ['hiar', 'SWT_EAR_IA'], 'Hear has ear.'],
  ] }),

  ...S('spell-nk-nd-ar', 'SPELL_NK_ND_AR', { h: ['Say the word slowly. Write both letters at the end.', 'Nk ends with k. Ar is written a and r.'], typed: true, topic: 'about home and play', gap: [
    ['My dress is ___.', 'pink', ['ping', 'SNA_NK_NG'], ['pingk', 'SNA_NK_NG'], 'Pink ends with nk.'],
    ['Raise your ___.', 'hand', ['han', 'SNA_ND_N'], ['hant', 'SNA_ND_N'], 'Hand ends with nd.'],
    ['Baba drives a ___.', 'car', ['ca', 'SNA_AR_A'], ['caa', 'SNA_AR_AA'], 'Car ends with ar.'],
    ['We play in the ___.', 'park', ['pak', 'SNA_AR_A'], ['paak', 'SNA_AR_AA'], 'Park has ar.'],
    ['Wash the cups in the ___.', 'sink', ['sing', 'SNA_NK_NG'], ['sinng', 'SNA_NK_NG'], 'Sink ends with nk.'],
    ['The children play in the ___.', 'sand', ['san', 'SNA_ND_N'], ['sant', 'SNA_ND_N'], 'Sand ends with nd.'],
    ['A ___ shines at night.', 'star', ['sta', 'SNA_AR_A'], ['staa', 'SNA_AR_AA'], 'Star ends with ar.'],
    ['Please ___ some water.', 'drink', ['dring', 'SNA_NK_NG'], ['dringk', 'SNA_NK_NG'], 'Drink ends with nk.'],
  ] }),

  ...S('spell-vowel-teams', 'SPELL_VOWEL_TEAMS', { h: ['Say the word slowly. Is the vowel long?', 'A long vowel often needs two letters: read, board. Br has an r.'], typed: true, topic: 'about everyday things', gap: [
    ['I like to ___ books.', 'read', ['red', 'SVT_ONE_LETTER'], ['rid', 'SVT_ONE_LETTER'], 'Read has ea.'],
    ['___ your teeth every morning.', 'Brush', ['Blush', 'SVT_BR_BL'], ['Bush', 'SVT_BR_BL'], 'Brush starts with br.'],
    ['Our ___ is kind.', 'teacher', ['ticha', 'SVT_ER_A'], ['teacha', 'SVT_ER_A'], 'Teacher ends with er.'],
    ['Write on the ___.', 'board', ['bord', 'SVT_OA_O'], ['bod', 'SVT_OA_O'], 'Board has oa.'],
    ['Mama baked ___.', 'bread', ['blead', 'SVT_BR_BL'], ['bred', 'SVT_ONE_LETTER'], 'Bread starts with br and has ea.'],
    ['Sit on your ___.', 'seat', ['set', 'SVT_ONE_LETTER'], ['sit', 'SVT_ONE_LETTER'], 'Seat has ea.'],
    ['The ___ sailed on the lake.', 'boat', ['bot', 'SVT_OA_O'], ['bout', 'SVT_OA_O'], 'Boat has oa.'],
    ['My ___ plays football.', 'brother', ['blother', 'SVT_BR_BL'], ['bratha', 'SVT_ER_A'], 'Brother starts with br and ends with er.'],
  ] }),

  ...S('commas', 'COMMA_LIST', { h: ['Put a comma between the things in a list.', 'Join the last two things with and, with no comma after and.'], ask: [
    ['Which list about the farm is punctuated right?', 'We keep cows, goats, hens and ducks.', ['We keep cows goats hens and ducks.', 'LC_NONE'], ['We keep cows. goats. hens and ducks.', 'LC_FULL_STOP'], 'Commas between the animals, and before the last one.'],
    ['Which list about the animals is written right?', 'I see a cow, a goat and a hen.', ['I see a cow and a goat and a hen.', 'LC_AND_EVERY'], ['I see a cow. a goat. and a hen.', 'LC_FULL_STOP'], 'A comma, then and before the last one.'],
    ['Which list about the crops is punctuated right?', 'We grow maize, beans and peas.', ['We grow maize, beans and, peas.', 'LC_AFTER_AND'], ['We grow maize beans and peas.', 'LC_NONE'], 'One comma, and no comma after and.'],
    ['Which list about lunch is punctuated right?', 'We ate rice, meat and greens.', ['We ate rice and meat and greens.', 'LC_AND_EVERY'], ['We ate rice, meat and, greens.', 'LC_AFTER_AND'], 'One comma, then and.'],
    ['Which list about the shamba is punctuated right?', 'Baba has a hoe, a spade and a rake.', ['Baba has a hoe a spade and a rake.', 'LC_NONE'], ['Baba has a hoe, a spade and, a rake.', 'LC_AFTER_AND'], 'One comma, and no comma after and.'],
  ], text: [
    ['How many commas does this list need? "We keep cows goats and hens."', '1', ['0', 'LC_NONE'], ['2', 'LC_AFTER_AND'], 'Cows, goats and hens: one comma.'],
    ['How many commas does this list need? "I saw a cat a dog a hen and a duck."', '2', ['0', 'LC_NONE'], ['3', 'LC_AFTER_AND'], 'A cat, a dog, a hen and a duck: two commas.'],
    ['How many commas does this list need? "Mama bought eggs milk bread and tea."', '2', ['0', 'LC_NONE'], ['3', 'LC_AFTER_AND'], 'Eggs, milk, bread and tea: two commas.'],
    ['How many commas does this list need? "We grow maize beans and peas."', '1', ['0', 'LC_NONE'], ['2', 'LC_AFTER_AND'], 'Maize, beans and peas: one comma.'],
    ['How many commas does this list need? "The farm has pigs sheep goats cows and ducks."', '3', ['0', 'LC_NONE'], ['4', 'LC_AFTER_AND'], 'Pigs, sheep, goats, cows and ducks: three commas.'],
  ] }),

  ...S('exclamation', 'EXCLAMATION_MARK', { h: ['Does the sentence show a strong feeling or a warning?', 'A strong feeling or warning ends with !. A question ends with ?. A plain sentence ends with a full stop.'], ask: [
    ['Which mark goes at the end? "We walked to school"', '.', ['!', 'XM_EVERY'], ['?', 'XM_QUESTION'], 'A plain sentence ends with a full stop.'],
    ['Which mark goes at the end? "Look out"', '!', ['.', 'XM_NONE'], ['?', 'XM_QUESTION'], 'A warning ends with an exclamation mark.'],
    ['Which mark goes at the end? "Where is the dog"', '?', ['!', 'XM_QUESTION'], ['.', 'XM_NONE'], 'A question ends with a question mark.'],
    ['Which mark goes at the end? "Stop, a car is coming"', '!', ['.', 'XM_NONE'], ['?', 'XM_QUESTION'], 'A warning ends with an exclamation mark.'],
    ['Which mark goes at the end? "My bag is blue"', '.', ['!', 'XM_EVERY'], ['?', 'XM_QUESTION'], 'A plain sentence ends with a full stop.'],
    ['Which mark goes at the end? "Help, the goat is in the river"', '!', ['.', 'XM_NONE'], ['?', 'XM_QUESTION'], 'A cry for help ends with an exclamation mark.'],
  ], text: [
    ['Which sentences about the car are written right?', 'Stop! The car is coming.', ['Stop! the car is coming.', 'XM_MIDDLE'], ['Stop. The car is coming!', 'XM_EVERY'], 'After ! a new sentence starts with a capital.'],
    ['Which sentence about the fire is written right?', 'Run, there is a fire!', ['Run, there is a fire.', 'XM_NONE'], ['Run! there is a fire.', 'XM_MIDDLE'], 'A warning ends with !'],
    ['Which sentence about lunch is written right?', 'We ate rice for lunch.', ['We ate rice for lunch!', 'XM_EVERY'], ['We ate! rice for lunch.', 'XM_MIDDLE'], 'A plain sentence ends with a full stop.'],
    ['Which question about the market is written right?', 'Where is the market?', ['Where is the market!', 'XM_QUESTION'], ['Where! is the market.', 'XM_MIDDLE'], 'A question ends with a question mark.'],
    ['Which warning about the dog is written right?', 'Watch out for the dog!', ['Watch out for the dog.', 'XM_NONE'], ['Watch! out for the dog.', 'XM_MIDDLE'], 'A warning ends with !'],
  ] }),

  ...S('picture-names', 'PICTURE_NAMES', { h: ['Think of the English name of the thing.', 'One thing has one name, spelt the way it is written.'], typed: true, topic: 'about things we use', ask: [
    ['We listen to music and news on it. What is it called in English?', 'radio', ['redio', 'PN_HOME_WORD'], ['radios', 'PN_PLURAL'], 'Its English name is radio.'],
    ['A picture shows a phone on a table. What is the picture of?', 'a phone', ['a table', 'PN_NEAR'], ['simu', 'PN_HOME_WORD'], 'The picture is of the phone.'],
    ['A picture shows one computer. Which name is written right?', 'computer', ['kompyuta', 'PN_SOUND'], ['computers', 'PN_PLURAL'], 'One computer, spelt c-o-m-p-u-t-e-r.'],
    ['A picture shows one television. Which name fits it?', 'television', ['televisions', 'PN_PLURAL'], ['televisheni', 'PN_HOME_WORD'], 'One television.'],
    ['A picture shows a torch on a shelf. What is the picture of?', 'a torch', ['a shelf', 'PN_NEAR'], ['tochi', 'PN_HOME_WORD'], 'The picture is of the torch.'],
    ['A picture shows one phone. Which name is written right?', 'phone', ['fone', 'PN_SOUND'], ['phones', 'PN_PLURAL'], 'Phone starts with ph.'],
  ], gap: [
    ['We watch cartoons on the ___.', 'television', ['televisheni', 'PN_HOME_WORD'], ['telivision', 'PN_SOUND'], 'Television: t-e-l-e-v-i-s-i-o-n.'],
    ['Mama called Grandma on her ___.', 'phone', ['simu', 'PN_HOME_WORD'], ['fone', 'PN_SOUND'], 'In English it is a phone.'],
    ['We type on a ___.', 'computer', ['kompyuta', 'PN_HOME_WORD'], ['computers', 'PN_PLURAL'], 'In English it is a computer.'],
    ['Baba listens to the news on the ___.', 'radio', ['redio', 'PN_HOME_WORD'], ['radios', 'PN_PLURAL'], 'In English it is a radio.'],
    ['At night we use a ___ to see the path.', 'torch', ['tochi', 'PN_HOME_WORD'], ['torches', 'PN_PLURAL'], 'In English it is a torch.'],
    ['I wear a ___ on my wrist to tell the time.', 'watch', ['saa', 'PN_HOME_WORD'], ['wach', 'PN_SOUND'], 'In English it is a watch.'],
  ] }),

  ...S('word-order', 'WORD_ORDER', { h: ['Find the word with the capital letter. It comes first.', 'Who does it comes before what they do. The describing word comes before the thing.'], ask: [
    ['Put the words in order: drum / beat / Juma / the', 'Juma beat the drum.', ['drum beat Juma the', 'WO_AS_GIVEN'], ['Beat the drum Juma.', 'WO_VERB_FIRST'], 'Juma did it, so Juma comes first.'],
    ['Put the words in order: a / dress / red / wore / She', 'She wore a red dress.', ['She wore a dress red.', 'WO_ADJ_AFTER'], ['a dress red wore She', 'WO_AS_GIVEN'], 'Red comes before dress.'],
    ['Put the words in order: danced / girls / The', 'The girls danced.', ['Danced the girls.', 'WO_VERB_FIRST'], ['danced girls The', 'WO_AS_GIVEN'], 'The girls did the dancing, so they come first.'],
    ['Put the words in order: market / We / to / went / the', 'We went to the market.', ['went We to the market', 'WO_CAPITAL'], ['market We to went the', 'WO_AS_GIVEN'], 'We has the capital, so it comes first.'],
    ['Put the words in order: big / a / has / Ali / house', 'Ali has a big house.', ['Ali has a house big.', 'WO_ADJ_AFTER'], ['Has Ali a big house.', 'WO_VERB_FIRST'], 'Big comes before house.'],
    ['Put the words in order: sang / The / children / a / song', 'The children sang a song.', ['Sang the children a song.', 'WO_VERB_FIRST'], ['children The sang a song', 'WO_CAPITAL'], 'The has the capital, so it comes first.'],
  ], text: [
    ['Which word comes first in the sentence? market / We / to / went', 'We', ['market', 'WO_AS_GIVEN'], ['went', 'WO_VERB_FIRST'], 'We has the capital letter.'],
    ['Which word comes first in the sentence? danced / Amina / well', 'Amina', ['danced', 'WO_VERB_FIRST'], ['well', 'WO_AS_GIVEN'], 'Amina did the dancing.'],
    ['Which word comes first in the sentence? goat / The / ate / grass', 'The', ['goat', 'WO_CAPITAL'], ['ate', 'WO_VERB_FIRST'], 'The has the capital letter.'],
    ['Which word comes first in the sentence? played / We / football', 'We', ['played', 'WO_VERB_FIRST'], ['football', 'WO_AS_GIVEN'], 'We has the capital letter.'],
    ['Which word comes first in the sentence? red / Baraka / a / has / ball', 'Baraka', ['red', 'WO_ADJ_AFTER'], ['has', 'WO_VERB_FIRST'], 'Baraka is the name, with a capital.'],
  ] }),

  ...S('punctuate', 'PUNCTUATE_SENTENCES', { h: ['Start with a capital. Names and I take capitals.', 'End a question with ?. After a full stop, start again with a capital.'], ask: [
    ['Which sentence about the visit is written right?', 'Mary visited Grandma in Kisumu.', ['mary visited grandma in kisumu.', 'PU_NAMES'], ['Mary visited Grandma in kisumu.', 'PU_NAMES'], 'Mary, Grandma and Kisumu are names.'],
    ['Which sentence about helping is written right?', 'Tom and I helped.', ['Tom and i helped.', 'PU_SMALL_I'], ['tom and I helped.', 'PU_NAMES'], 'I is always a capital, and so is Tom.'],
    ['Which mark goes at the end? "Are you feeling better"', '?', ['.', 'PU_QUESTION_STOP'], ['!', 'PU_QUESTION_STOP'], 'It asks something: question mark.'],
    ['Which two sentences about caring are written right?', 'We helped. We cared.', ['We helped. we cared.', 'PU_AFTER_STOP'], ['we helped. We cared.', 'PU_AFTER_STOP'], 'Each sentence starts with a capital.'],
    ['Which question about Grandpa is written right?', 'Is Grandpa feeling well?', ['Is Grandpa feeling well.', 'PU_QUESTION_STOP'], ['is grandpa feeling well?', 'PU_NAMES'], 'A question ends with ?'],
    ['Which sentence about Otieno is written right?', 'Otieno and I fed the baby.', ['otieno and i fed the baby.', 'PU_NAMES'], ['Otieno and i fed the baby.', 'PU_SMALL_I'], 'Otieno and I take capitals.'],
  ], text: [
    ['Which word in "Mama took me to nakuru." needs a capital letter?', 'nakuru', ['took', 'PU_NAMES'], ['me', 'PU_NAMES'], 'Nakuru is the name of a place.'],
    ['Which word in "My brother and i swept." needs a capital letter?', 'i', ['brother', 'PU_NAMES'], ['swept', 'PU_NAMES'], 'I is always a capital.'],
    ['Which word in "We cared for the baby. then we sang." needs a capital letter?', 'then', ['baby', 'PU_AFTER_STOP'], ['sang', 'PU_AFTER_STOP'], 'Then starts a new sentence.'],
    ['Which word in "Our neighbour is wanjiru." needs a capital letter?', 'wanjiru', ['neighbour', 'PU_NAMES'], ['is', 'PU_NAMES'], 'Wanjiru is a name.'],
    ['Which word in "We visited the sick. then we went home." needs a capital letter?', 'then', ['sick', 'PU_AFTER_STOP'], ['home', 'PU_AFTER_STOP'], 'Then starts a new sentence.'],
  ] }),
];
