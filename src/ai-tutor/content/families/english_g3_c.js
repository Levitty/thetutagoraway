// ============================================================================
// ENGLISH GRADE 3, C: READING AND WRITING (comprehension of short original texts, handwriting knowledge, spelling, punctuation,
// picture words, paragraphs, the writing steps, facts). DRAFT families, written offline, no model call. Every text is two to four
// short original sentences with Kenyan names. Every wrong answer names the library misconception it reveals (curriculum/english/g3.json).
// Reading aloud, writing legibly and composing are the teacher's to judge (docs/qa/english-g3-non-question-outcomes-2026-11-19.md).
// All reviewed:false until a Kenyan English teacher signs them off.
// ============================================================================
import { S } from './english_g3_lib.js';

export const FAMILIES = [
  ...S('predict', 'PREDICT', { h: ['Use the title, the picture and what has happened so far.', 'A prediction is a good guess about what will happen next. It is not what already happened.'], ask: [
    ['The story is called "The Big Race". What might it be about?', 'children running a race', ['a wedding', 'PR_NO_CLUE'], ['a big house', 'PR_NO_CLUE'], 'The title says race, so the story is likely about a race.'],
    ['The story is called "The Lost Calf". The picture shows a boy looking behind a bush. What will happen?', 'The boy will find the calf.', ['There is a boy and a bush.', 'PR_DESCRIBES'], ['The boy will go swimming.', 'PR_NO_CLUE'], 'The title and the picture tell us the boy is looking for the calf.'],
    ['The story is called "Rain at Last". The picture shows dark clouds over a dry farm. What will happen?', 'Rain will fall on the farm.', ['The clouds are dark.', 'PR_DESCRIBES'], ['The farm will catch fire.', 'PR_NO_CLUE'], 'Dark clouds and the title tell us rain is coming.'],
    ['The story is called "Baraka Saves Money". What might it be about?', 'a boy who keeps coins to buy something', ['a girl who loses her shoe', 'PR_NO_CLUE'], ['a boy who goes to sleep', 'PR_NO_CLUE'], 'The title says Baraka saves money.'],
    ['Is a prediction wrong if the story ends in a different way?', 'No. It is a guess we check as we read.', ['Yes. It was a mistake.', 'PR_FEAR_WRONG'], ['Yes. Never guess.', 'PR_FEAR_WRONG'], 'A prediction is a good guess from clues. We check it and change it as we read.'],
  ], text: [
    ['Read: "Juma climbed the tree to get his kite." What will happen next?', 'He will get the kite and climb down.', ['Juma climbed up the tall tree.', 'PR_PAST_EVENT'], ['He will fly away to the moon.', 'PR_NO_CLUE'], 'Juma is in the tree for his kite, so he will get it.'],
    ['Read: "Wanjiru put the pot of water on the fire." What will happen next?', 'The water will get hot.', ['Wanjiru put the pot on the fire.', 'PR_PAST_EVENT'], ['The water will turn to ice.', 'PR_NO_CLUE'], 'A fire heats the water.'],
    ['Read: "The hen sat on her eggs for many days." What will happen next?', 'Chicks will come out of the eggs.', ['The hen sat on her eggs for days.', 'PR_PAST_EVENT'], ['The hen will fly away to town.', 'PR_NO_CLUE'], 'A hen sits on eggs until chicks hatch.'],
    ['Read: "Otieno forgot his umbrella. Dark clouds came." What will happen next?', 'Otieno will get wet in the rain.', ['Dark clouds came over the sky.', 'PR_PAST_EVENT'], ['Otieno will win a prize today.', 'PR_NO_CLUE'], 'Dark clouds bring rain, and he has no umbrella.'],
    ['Read: "The bell rang. The children ran to the field." What will happen next?', 'The children will play.', ['The bell rang.', 'PR_PAST_EVENT'], ['The children will go to sleep.', 'PR_NO_CLUE'], 'Children run to the field to play.'],
  ] }),

  ...S('characters', 'CHARACTERS_SETTING', { h: ['Characters are the people or animals in the story.', 'The setting is where and when the story happens.'], ask: [
    ['In a story, what is the setting?', 'where and when it happens', ['who is in it', 'CS_SETTING_PERSON'], ['only where it happens', 'CS_NO_TIME'], 'The setting is the place and the time.'],
    ['In a story, who can be a character?', 'people and animals', ['only people', 'CS_ANIMALS'], ['only the main person', 'CS_MAIN_ONLY'], 'Animals in a story are characters too.'],
    ['Which one is a setting?', 'at school on Monday', ['Teacher Achieng', 'CS_SETTING_PERSON'], ['a little dog', 'CS_SETTING_PERSON'], 'A setting tells where and when.'],
    ['Which one could be a character?', 'Grandmother', ['in the kitchen', 'CS_SETTING_PERSON'], ['in the evening', 'CS_NO_TIME'], 'A character is a person or animal.'],
    ['A story has Hare, Lion and a boy in it. How many characters are there?', '3', ['1', 'CS_ANIMALS'], ['2', 'CS_MAIN_ONLY'], 'Hare, Lion and the boy are all characters: three.'],
  ], text: [
    ['Read: "Hare and Elephant raced to the river." Who are the characters?', 'Hare and Elephant', ['There are none. They are animals.', 'CS_ANIMALS'], ['Hare only', 'CS_MAIN_ONLY'], 'Animals in a story are characters.'],
    ['Read: "Mama sold tomatoes at Gikomba market." What is the setting?', 'Gikomba market', ['Mama', 'CS_SETTING_PERSON'], ['tomatoes', 'CS_SETTING_PERSON'], 'The setting is the place: Gikomba market.'],
    ['Read: "On a cold night, Baraka sat by the fire at home." When and where is the story?', 'at home on a cold night', ['at home', 'CS_NO_TIME'], ['Baraka', 'CS_SETTING_PERSON'], 'The setting has a place and a time: at home, on a cold night.'],
    ['Read: "Akinyi and her brother helped their grandfather." Who are all the characters?', 'Akinyi, her brother and grandfather', ['Akinyi', 'CS_MAIN_ONLY'], ['Akinyi and her brother', 'CS_MAIN_ONLY'], 'All three people are characters.'],
    ['Read: "Early one morning, Tortoise walked to the farm." When and where is the story?', 'on the farm, early one morning', ['on the farm', 'CS_NO_TIME'], ['Tortoise', 'CS_SETTING_PERSON'], 'Where: the farm. When: early one morning.'],
    ['Read: "Dog and Cat shared a bone under the table." Who are the characters?', 'Dog and Cat', ['There are none. They are animals.', 'CS_ANIMALS'], ['Dog only', 'CS_MAIN_ONLY'], 'Dog and Cat are both characters.'],
  ] }),

  ...S('word-context', 'WORD_FROM_CONTEXT', { h: ['Read the words around the new word.', 'Ask: what meaning fits this sentence? A word can mean different things in different sentences.'], ask: [
    ['"The huge elephant blocked the road." Which words could take the place of huge?', 'very big', ['a hug', 'WC_LOOKS_LIKE'], ['I cannot know.', 'WC_GIVES_UP'], 'Something that blocks a road is very big.'],
    ['"Please shut the door. The wind is cold." Which word could take the place of shut?', 'close', ['shout', 'WC_LOOKS_LIKE'], ['I cannot know.', 'WC_GIVES_UP'], 'We shut the door to keep the cold wind out: close it.'],
    ['"The pupils sat quietly and listened to the teacher." Here pupils means ...', 'children in school', ['the black part of the eye', 'WC_USUAL_MEANING'], ['puppies', 'WC_LOOKS_LIKE'], 'Pupils who listen to a teacher are children in school.'],
    ['"Wanjiku felt glad when her mother came home." Which word could take the place of glad?', 'happy', ['glass', 'WC_LOOKS_LIKE'], ['I cannot know.', 'WC_GIVES_UP'], 'A child is happy when her mother comes home.'],
    ['The picture shows a smiling boy. The text says: "The boy was terrified of the dog and ran away." Terrified means ...', 'very afraid', ['happy', 'WC_PICTURE_ONLY'], ['tired', 'WC_LOOKS_LIKE'], 'He ran away from the dog, so he was very afraid.'],
  ], text: [
    ['Read: "The farmer put the hay in the barn." What is a barn?', 'a building on a farm', ['a burn on the skin', 'WC_LOOKS_LIKE'], ['I cannot know.', 'WC_GIVES_UP'], 'A farmer keeps hay in a building on the farm.'],
    ['Read: "We sat on the bank of the river and fished." Here bank means ...', 'the side of the river', ['a place to keep money', 'WC_USUAL_MEANING'], ['a bang on the door', 'WC_LOOKS_LIKE'], 'We sit on the side of a river to fish.'],
    ['Read: "The road was slippery after the rain, so Ali walked slowly." What does slippery mean?', 'easy to slide on', ['I cannot know.', 'WC_GIVES_UP'], ['full of slippers', 'WC_LOOKS_LIKE'], 'After rain a road is easy to slide on, so Ali walked slowly.'],
    ['Read: "The girl was furious when the dog tore her book. She shouted." Furious means ...', 'very angry', ['happy', 'WC_PICTURE_ONLY'], ['furry', 'WC_LOOKS_LIKE'], 'She shouted because the dog tore her book: very angry.'],
    ['Read: "Mama will iron my shirt so it is smooth." Here iron means ...', 'press clothes flat', ['a hard metal', 'WC_USUAL_MEANING'], ['I cannot know.', 'WC_GIVES_UP'], 'We iron a shirt to make it smooth.'],
    ['Read: "The baby was drowsy, so Mama put her to bed." Drowsy means ...', 'sleepy', ['drawing', 'WC_LOOKS_LIKE'], ['I cannot know.', 'WC_GIVES_UP'], 'Mama put her to bed, so she was sleepy.'],
  ] }),

  ...S('direct-q', 'DIRECT_QUESTIONS', { h: ['Find the sentence in the text that has the answer.', 'Who asks for a person, where for a place, when for a time, what for a thing.'], ask: [
    ['Read: "The shop is near the church. It sells bread and milk." Which sentence tells you where the shop is?', 'The shop is near the church.', ['It sells bread and milk.', 'DQ_WORD_MATCH'], ['The shop is in town.', 'DQ_OWN_LIFE'], 'Near the church is the place.'],
    ['Read: "Baraka has a red bicycle. He rides it to school." Which sentence tells you the colour of the bicycle?', 'Baraka has a red bicycle.', ['He rides it to school.', 'DQ_WORD_MATCH'], ['Bicycles are black.', 'DQ_OWN_LIFE'], 'Red is the colour, in the first sentence.'],
    ['Read: "The rain fell all night. In the morning the road was muddy." Which sentence tells you when the rain fell?', 'The rain fell all night.', ['In the morning the road was muddy.', 'DQ_WRONG_WORD'], ['It rains in April.', 'DQ_OWN_LIFE'], 'All night is when the rain fell.'],
    ['Read: "Grandma lives in Kisii. She keeps three cows." Which sentence tells you how many cows Grandma has?', 'She keeps three cows.', ['Grandma lives in Kisii.', 'DQ_WORD_MATCH'], ['Grandma has many cows.', 'DQ_OWN_LIFE'], 'Three cows is in the second sentence.'],
    ['Read: "Halima missed school because she was sick." Which part tells you why Halima missed school?', 'because she was sick', ['Halima missed school', 'DQ_WORD_MATCH'], ['Yes', 'DQ_YES_ONLY'], 'Because tells the reason.'],
  ], text: [
    ['Read: "Otieno ate rice for supper." What did Otieno eat for supper?', 'rice', ['ugali', 'DQ_OWN_LIFE'], ['supper', 'DQ_WORD_MATCH'], 'The text says rice.'],
    ['Read: "Mary went to the clinic on Monday." Where did Mary go?', 'to the clinic', ['on Monday', 'DQ_WRONG_WORD'], ['to school', 'DQ_OWN_LIFE'], 'Where asks for a place: the clinic.'],
    ['Read: "The goat ate grass. The cow drank water." What did the cow drink?', 'water', ['The goat ate grass.', 'DQ_WORD_MATCH'], ['milk', 'DQ_OWN_LIFE'], 'The text says the cow drank water.'],
    ['Read: "Ali was late because the bus broke down." Why was Ali late?', 'because the bus broke down', ['Yes.', 'DQ_YES_ONLY'], ['because he woke up late', 'DQ_OWN_LIFE'], 'The text gives the reason after because.'],
    ['Read: "On Saturday, Chebet visited her aunt in Eldoret." When did Chebet visit her aunt?', 'on Saturday', ['in Eldoret', 'DQ_WRONG_WORD'], ['Yes.', 'DQ_YES_ONLY'], 'When asks for a time: on Saturday.'],
    ['Read: "Kioko fed the hens. His sister milked the cow." Who milked the cow?', 'his sister', ['Kioko', 'DQ_WORD_MATCH'], ['his mother', 'DQ_OWN_LIFE'], 'The text says his sister milked the cow.'],
  ] }),

  ...S('indirect-q', 'INDIRECT_QUESTIONS', { h: ['The answer is not written. Join the clues in the text.', 'What do the people do? What does that show? Do not add what the text does not show.'], ask: [
    ['Read: "Juma shivered and put on his sweater." Which clue tells you Juma was cold?', 'He shivered.', ['He was sick.', 'IQ_TOO_FAR'], ['It does not say.', 'IQ_NOT_THERE'], 'We shiver when we are cold.'],
    ['Read: "Wanjiru smiled and hugged her new puppy." Which clue tells you Wanjiru was happy?', 'She smiled and hugged it.', ['It is a puppy.', 'IQ_FEELING_GUESS'], ['It does not say.', 'IQ_NOT_THERE'], 'Smiling and hugging show she was happy.'],
    ['Read: "The ground was wet and there were puddles." Which clue tells you it rained?', 'the wet ground and puddles', ['It does not say.', 'IQ_NOT_THERE'], ['a river burst', 'IQ_TOO_FAR'], 'Wet ground and puddles come after rain.'],
    ['Read: "Otieno held his tummy and did not eat." Which clue tells you Otieno was unwell?', 'He held his tummy.', ['It does not say.', 'IQ_NOT_THERE'], ['He was angry with Mama.', 'IQ_TOO_FAR'], 'Holding his tummy and not eating show he was unwell.'],
    ['Read: "Amina stamped her feet and shouted." How did she feel?', 'angry', ['happy', 'IQ_FEELING_GUESS'], ['It does not say.', 'IQ_NOT_THERE'], 'Stamping and shouting show she was angry.'],
  ], text: [
    ['Read: "Akinyi sat alone and cried when her goat got lost." How did she feel?', 'sad', ['It does not say.', 'IQ_NOT_THERE'], ['happy', 'IQ_FEELING_GUESS'], 'Crying alone shows she was sad.'],
    ['Read: "Baraka jumped up and down when he won the race." How did he feel?', 'happy', ['tired', 'IQ_FEELING_GUESS'], ['It does not say.', 'IQ_NOT_THERE'], 'Jumping up and down after winning shows he was happy.'],
    ['Read: "The sky turned dark and the wind blew hard." What will happen soon?', 'It will rain.', ['There will be an earthquake.', 'IQ_TOO_FAR'], ['It does not say.', 'IQ_NOT_THERE'], 'A dark sky and strong wind come before rain.'],
    ['Read: "Mama took an umbrella. The clouds were heavy." Why did Mama take an umbrella?', 'It looked like rain.', ['Mama took an umbrella.', 'IQ_COPY_LINE'], ['She wanted to sell it.', 'IQ_TOO_FAR'], 'Heavy clouds mean rain is coming.'],
    ['Read: "Kip yawned and his eyes kept closing." How did Kip feel?', 'sleepy', ['angry', 'IQ_FEELING_GUESS'], ['It does not say.', 'IQ_NOT_THERE'], 'Yawning and closing eyes show he was sleepy.'],
    ['Read: "The plate was empty and Neema licked her lips." Why was the plate empty?', 'Neema ate the food.', ['The plate was empty.', 'IQ_COPY_LINE'], ['A thief took the food.', 'IQ_TOO_FAR'], 'Licking her lips shows Neema ate it.'],
  ] }),

  ...S('main-idea', 'MAIN_IDEA', { h: ['What is the whole text about, not just one part?', 'Does the text tell a story, give facts, or tell us how to do something?'], ask: [
    ['A text lists the steps to plant beans. Why was it written?', 'to tell us how to plant beans', ['to tell a story', 'MI_PURPOSE'], ['to make us laugh', 'MI_PURPOSE'], 'Steps tell us how to do something.'],
    ['A text tells us that cows give milk and hens give eggs. Why was it written?', 'to give us facts', ['to tell a story', 'MI_PURPOSE'], ['to tell us how to milk', 'MI_PURPOSE'], 'It tells us true things: facts.'],
    ['A text begins: "One day, Hare tricked Lion." Why was it written?', 'to tell a story', ['to give us facts', 'MI_PURPOSE'], ['to tell us how to cook', 'MI_PURPOSE'], 'One day begins a story.'],
    ['A text tells how to wash your hands, step by step. Why was it written?', 'to tell us how to do something', ['to tell a story', 'MI_PURPOSE'], ['to tell us about soap', 'MI_DETAIL'], 'Step by step tells us how to do it.'],
    ['A text gives the names of birds in Kenya and what they eat. Why was it written?', 'to give us facts', ['to tell a story', 'MI_PURPOSE'], ['to tell us how to catch birds', 'MI_PURPOSE'], 'Names and food of birds are facts.'],
  ], text: [
    ['Read: "Children help at home. They sweep. They wash dishes. They feed the hens." What is it mainly about?', 'how children help at home', ['feeding hens', 'MI_DETAIL'], ['animals', 'MI_TOO_WIDE'], 'Every sentence is about children helping at home.'],
    ['Read: "Give your dog water. Feed it every day. Take it to the vet." What is it mainly about?', 'caring for a dog', ['animals', 'MI_TOO_WIDE'], ['giving water', 'MI_DETAIL'], 'Every sentence is about caring for a dog.'],
    ['Read: "On Saturday it was sunny. Mama washed the clothes. We hung them on the line." What is it mainly about?', 'washing clothes on Saturday', ['It was sunny.', 'MI_FIRST_LINE'], ['the weather', 'MI_TOO_WIDE'], 'Most of the text is about washing clothes.'],
    ['Read: "We greet elders. We say please and thank you. We wait for our turn." What is it mainly about?', 'good manners', ['saying thank you', 'MI_DETAIL'], ['We greet elders.', 'MI_FIRST_LINE'], 'Every sentence is about good manners.'],
    ['Read: "Pick up litter. Put it in the bin. Wipe the desks." What is it mainly about?', 'keeping the classroom clean', ['school', 'MI_TOO_WIDE'], ['Pick up litter.', 'MI_FIRST_LINE'], 'Every step keeps the classroom clean.'],
  ] }),

  ...S('summarise', 'SUMMARISE', { h: ['A summary gives the main things that happened, in order.', 'Leave out small details and what you think.'], ask: [
    ['What does a good summary have?', 'the main events, in order', ['every small detail', 'SU_EVERYTHING'], ['what I liked best', 'SU_OPINION'], 'A summary keeps the main events, in order.'],
    ['A story is about a girl who lost her goat and found it in the forest. Which sentence belongs in the summary?', 'She found her lost goat.', ['The goat had a white spot.', 'SU_ONE_DETAIL'], ['I felt sorry for the goat.', 'SU_OPINION'], 'Finding the goat is a main event.'],
    ['A story is about a boy who saved money to buy a ball. Which sentence belongs in the summary?', 'He saved money and bought a ball.', ['The tin for the coins was blue.', 'SU_ONE_DETAIL'], ['I liked the boy in the story.', 'SU_OPINION'], 'Saving and buying are the main events.'],
    ['How many sentences should a summary of a short story have?', 'two or three', ['as many as the story', 'SU_EVERYTHING'], ['one small detail', 'SU_ONE_DETAIL'], 'A summary is short: two or three sentences.'],
    ['A story: a hen found grain, planted it and baked bread. Which summary keeps the order?', 'The hen found grain, planted it and baked bread.', ['The hen baked bread, then planted and found grain.', 'SU_ORDER'], ['The hen planted it, found grain and baked bread.', 'SU_ORDER'], 'First she found the grain, then planted it, then baked.'],
  ], text: [
    ['Read: "Baraka wanted a ball. He saved coins in a tin for many weeks. At last he bought a red ball." Which is the best summary?', 'Baraka saved for weeks and bought a ball.', ['The coins were kept in a tin for weeks.', 'SU_ONE_DETAIL'], ['I liked Baraka. Saving money is good.', 'SU_OPINION'], 'The main events are saving and buying the ball.'],
    ['Read: "Achieng found a seed. She planted it and watered it. It grew into a tree." Which is the best summary?', 'Achieng planted a seed and it grew.', ['It grew into a tree. She planted a seed.', 'SU_ORDER'], ['The seed was small.', 'SU_ONE_DETAIL'], 'Planting comes before growing.'],
    ['Read: "The hen lost her chicks. She looked under the bush. She found them by the river." Which is the best summary?', 'The hen lost her chicks and found them.', ['She found them. The hen lost them.', 'SU_ORDER'], ['I think hens are lovely.', 'SU_OPINION'], 'The hen lost them first, then found them.'],
    ['Read: "Juma woke up late. He ran to school. The gate was shut. The teacher let him in." Which is the best summary?', 'Juma was late, but the teacher let him in.', ['Juma woke up late. He ran to school. The gate was shut. The teacher let him in.', 'SU_EVERYTHING'], ['The gate was shut.', 'SU_ONE_DETAIL'], 'A summary is short and keeps the main events.'],
    ['Read: "Neema baked a cake. She shared it with her friends. They all said thank you." Which is the best summary?', 'Neema baked a cake and shared it.', ['Cake is the best food in the world.', 'SU_OPINION'], ['Her friends all said thank you.', 'SU_ONE_DETAIL'], 'Baking and sharing are the main events.'],
  ] }),

  ...S('sequence', 'SEQUENCE_EVENTS', { h: ['Look for first, then, after, before and finally.', 'The order a sentence tells things is not always the order they happened.'], ask: [
    ['Which order is right for getting ready for school?', 'woke up, washed, dressed, walked to school', ['woke up, dressed, washed, walked to school', 'SE_ENDS_ONLY'], ['walked to school, dressed, washed, woke up', 'SE_AFTER_BEFORE'], 'We wash before we dress, and walk to school last.'],
    ['Which order is right for planting a seed?', 'dig a hole, put in the seed, cover it', ['dig a hole, cover it, put in the seed', 'SE_ENDS_ONLY'], ['cover it, put in the seed, dig a hole', 'SE_AFTER_BEFORE'], 'The seed goes in before we cover it.'],
    ['Which order is right for washing a plate?', 'scrape it, wash it, rinse it, dry it', ['scrape it, rinse it, wash it, dry it', 'SE_ENDS_ONLY'], ['dry it, rinse it, wash it, scrape it', 'SE_AFTER_BEFORE'], 'We wash before we rinse, and dry last.'],
    ['Four picture cards lie on the desk. How do we put them in order?', 'by what happens first in the story', ['as they lie on the desk', 'SE_PICTURE_PLACE'], ['the prettiest one first', 'SE_PICTURE_PLACE'], 'Picture cards go in the order the story happens.'],
    ['Which word tells us the last step?', 'finally', ['first', 'SE_AFTER_BEFORE'], ['then', 'SE_ENDS_ONLY'], 'Finally tells the last step.'],
  ], text: [
    ['Read: "Before he went to school, Juma ate breakfast." What did Juma do first?', 'ate breakfast', ['went to school', 'SE_ORDER_TOLD'], ['both at once', 'SE_ORDER_TOLD'], 'Before tells us breakfast came first.'],
    ['Read: "Amina fed the hens. Then she fetched water." What did Amina do after she fed the hens?', 'She fetched water.', ['She fed the hens.', 'SE_AFTER_BEFORE'], ['She woke up.', 'SE_AFTER_BEFORE'], 'Then tells us fetching water came after.'],
    ['Read: "After the rain stopped, the children went out to play." What happened first?', 'The rain stopped.', ['The children went out.', 'SE_ORDER_TOLD'], ['The children played.', 'SE_AFTER_BEFORE'], 'After tells us the rain stopped first.'],
    ['Read: "Kamau planted the seeds after he dug the holes." What did Kamau do first?', 'He dug the holes.', ['He planted the seeds.', 'SE_ORDER_TOLD'], ['He watered the seeds.', 'SE_AFTER_BEFORE'], 'After he dug the holes means digging came first.'],
    ['Read: "First, Wanjiru washed. Then she dressed. Finally, she ate." What did she do last?', 'She ate.', ['She washed.', 'SE_AFTER_BEFORE'], ['She dressed.', 'SE_ENDS_ONLY'], 'Finally tells the last thing.'],
    ['Read: "Mama boiled water. Then she added tea leaves. Then she added milk." What came after the tea leaves?', 'the milk', ['the water', 'SE_AFTER_BEFORE'], ['the tea leaves', 'SE_AFTER_BEFORE'], 'Milk was added after the tea leaves.'],
  ] }),

  ...S('visualise', 'VISUALISE', { h: ['Picture every describing word in the text.', 'Check who does what, and when it happens.'], ask: [
    ['"A fat orange cat slept on a green mat." What colour is the mat?', 'green', ['orange', 'VI_ONE_DETAIL'], ['red', 'VI_OWN_DETAIL'], 'The text says a green mat.'],
    ['"At sunset, the herder led his cows home." When did it happen?', 'in the evening', ['in the morning', 'VI_TIME'], ['at noon', 'VI_TIME'], 'Sunset is in the evening.'],
    ['"The big boy carried the small girl." Who carried whom?', 'the boy carried the girl', ['the girl carried the boy', 'VI_WHO_DOES'], ['the boy carried a bag', 'VI_OWN_DETAIL'], 'The big boy did the carrying.'],
    ['"An old woman with a walking stick sat under a tree." What is she holding?', 'a walking stick', ['a basket', 'VI_OWN_DETAIL'], ['a tree', 'VI_ONE_DETAIL'], 'The text says a walking stick.'],
    ['"Two black goats ate grass on a rainy day." What is the weather?', 'rainy', ['sunny', 'VI_TIME'], ['windy', 'VI_OWN_DETAIL'], 'The text says a rainy day.'],
  ], text: [
    ['Read: "A tall, thin man wore a red hat." Which picture fits?', 'a tall, thin man in a red hat', ['a short, fat man in a red hat', 'VI_ONE_DETAIL'], ['a tall man in a blue hat', 'VI_ONE_DETAIL'], 'Tall, thin and a red hat: every detail must fit.'],
    ['Read: "Under the bright moon, the children danced." Which picture fits?', 'children dancing at night', ['children dancing in the sun', 'VI_TIME'], ['children sleeping at night', 'VI_ONE_DETAIL'], 'The moon means night.'],
    ['Read: "The small dog chased the big cat." Which picture fits?', 'a small dog chasing a big cat', ['a big cat chasing a small dog', 'VI_WHO_DOES'], ['a big dog chasing a small cat', 'VI_ONE_DETAIL'], 'The small dog does the chasing.'],
    ['Read: "Amina\'s house has a blue door." Which picture fits?', 'a house with a blue door', ['a house with a green door', 'VI_OWN_DETAIL'], ['a blue car', 'VI_ONE_DETAIL'], 'The text says a blue door.'],
    ['Read: "In the morning, a brown cow drank from the river." Which picture fits?', 'a brown cow at a river in the morning', ['a brown cow at a river at night', 'VI_TIME'], ['a white cow at a river in the morning', 'VI_ONE_DETAIL'], 'Brown cow, river, morning: every detail must fit.'],
    ['Read: "The chick ran after the big goat." Which picture fits?', 'a chick running after a goat', ['a goat running after a chick', 'VI_WHO_DOES'], ['a chick running after a cat', 'VI_ONE_DETAIL'], 'The chick does the running after.'],
  ] }),

  ...S('tall-letters', 'TALL_LETTERS', { h: ['Some letters reach up, some hang down, some stay small.', 'b, d, f, h, k, l and t reach up. g, j, p, q and y hang below the line.'], ask: [
    ['Which letter is tall: b, p or a?', 'b', ['p', 'TL_P_TALL'], ['a', 'TL_SAME_HEIGHT'], 'b reaches up. p hangs below the line.'],
    ['Which letter is tall: q, d or e?', 'd', ['q', 'TL_P_TALL'], ['e', 'TL_SAME_HEIGHT'], 'd reaches up. q hangs below the line.'],
    ['Which letter hangs below the line: g, h or o?', 'g', ['h', 'TL_TAIL_ON_LINE'], ['o', 'TL_TAIL_ON_LINE'], 'g has a tail below the line.'],
    ['Where does the tail of y go?', 'below the line', ['on the line', 'TL_TAIL_ON_LINE'], ['above the line', 'TL_TAIL_ON_LINE'], 'The tail of y goes below the line.'],
    ['In "hill", how tall are h and l?', 'taller than i', ['the same as i', 'TL_SAME_HEIGHT'], ['written as capitals', 'TL_CAPS_FOR_TALL'], 'h and l reach up higher than i.'],
    ['Which way is "bread" written right?', 'bread', ['brEad', 'TL_CAPS_FOR_TALL'], ['BRead', 'TL_CAPS_FOR_TALL'], 'We do not use capitals inside a word to make letters tall.'],
  ], text: [
    ['Look at the word "jam". How many of its letters hang below the line?', '1', ['0', 'TL_TAIL_ON_LINE'], ['3', 'TL_TAIL_ON_LINE'], 'Only j hangs below the line.'],
    ['Look at the word "bus". How many of its letters reach up tall?', '1', ['0', 'TL_SAME_HEIGHT'], ['3', 'TL_SAME_HEIGHT'], 'Only b reaches up.'],
    ['Look at the word "pen". How many of its letters hang below the line?', '1', ['0', 'TL_TAIL_ON_LINE'], ['2', 'TL_TAIL_ON_LINE'], 'Only p hangs below the line.'],
    ['Look at the word "fan". How many of its letters reach up tall?', '1', ['0', 'TL_SAME_HEIGHT'], ['2', 'TL_SAME_HEIGHT'], 'Only f reaches up.'],
    ['Look at the word "happy". How many of its letters hang below the line?', '3', ['0', 'TL_TAIL_ON_LINE'], ['1', 'TL_TAIL_ON_LINE'], 'p, p and y hang below the line.'],
    ['Look at the word "pod". How many of its letters reach up tall?', '1', ['2', 'TL_P_TALL'], ['0', 'TL_SAME_HEIGHT'], 'Only d reaches up. p hangs down.'],
  ] }),

  ...S('spacing', 'WORD_SPACING', { h: ['Leave a finger space between words.', 'Leave no space inside a word.'], ask: [
    ['Which way of writing "We share the duties" is spaced right?', 'We share the duties.', ['Wesharetheduties.', 'WS_RUN_TOGETHER'], ['We sha re the duties.', 'WS_INSIDE_WORD'], 'One finger space between words, none inside a word.'],
    ['Which way of writing "I sweep the classroom" is spaced right?', 'I sweep the classroom.', ['I sweep the class room.', 'WS_INSIDE_WORD'], ['Isweeptheclassroom.', 'WS_RUN_TOGETHER'], 'Classroom is one word, with no space inside.'],
    ['How much space goes between two words?', 'one finger space', ['no space', 'WS_RUN_TOGETHER'], ['a space as wide as a hand', 'WS_HUGE'], 'A finger space is just right.'],
    ['How many words are in "Mama cooks food."?', '3', ['4', 'WS_COUNT'], ['13', 'WS_COUNT'], 'Mama, cooks, food: three words.'],
    ['How many words are in "We wash our hands."?', '4', ['5', 'WS_COUNT'], ['3', 'WS_COUNT'], 'We, wash, our, hands: four words.'],
    ['Where do we leave a space?', 'between two words', ['inside a long word', 'WS_INSIDE_WORD'], ['between every letter', 'WS_INSIDE_WORD'], 'Spaces go between words.'],
  ], text: [
    ['Read what Juma wrote: "Ilove my school." Where is a space missing?', 'between I and love', ['inside school', 'WS_INSIDE_WORD'], ['no space is missing', 'WS_RUN_TOGETHER'], 'I and love are two words, so they need a space.'],
    ['Read what Akinyi wrote: "We play foot ball." What is wrong?', 'football is one word', ['nothing is wrong', 'WS_INSIDE_WORD'], ['We needs a space inside', 'WS_INSIDE_WORD'], 'Football is one word, with no space inside.'],
    ['Read what Otieno wrote: "Mysister sings." Where is a space missing?', 'between My and sister', ['inside sings', 'WS_INSIDE_WORD'], ['no space is missing', 'WS_RUN_TOGETHER'], 'My and sister are two words.'],
    ['Read what Neema wrote: "The cl ass is clean." What is wrong?', 'class is one word', ['nothing is wrong', 'WS_INSIDE_WORD'], ['clean needs a space inside', 'WS_INSIDE_WORD'], 'Class is one word, with no space inside.'],
    ['Read what Kamau wrote: "Ilike mangoes." How many words did he mean to write?', '3', ['2', 'WS_COUNT'], ['4', 'WS_COUNT'], 'I, like, mangoes: three words.'],
  ] }),

  ...S('on-line', 'LETTERS_ON_LINE', { h: ['Letters sit on the line. Only tails go below it.', 'Start just after the margin and keep the line straight.'], ask: [
    ['Where should letters sit when we write?', 'on the line', ['just above the line', 'LL_FLOAT'], ['anywhere on the page', 'LL_FLOAT'], 'Every letter sits on the line.'],
    ['Where does the first word on a page go?', 'just after the margin line', ['in the margin', 'LL_MARGIN'], ['in the middle of the line', 'LL_MARGIN'], 'We start just after the margin.'],
    ['Which letters have a tail that goes below the line?', 'g, j, p, q and y', ['b, d, h, k and l', 'LL_TAIL_UP'], ['a, c, e, o and s', 'LL_TAIL_UP'], 'g, j, p, q and y have tails below the line.'],
    ['Where does the tail of g go?', 'below the line', ['above the line', 'LL_TAIL_UP'], ['on the line', 'LL_TAIL_UP'], 'The tail of g goes below the line.'],
    ['How should a line of writing go across the page?', 'straight along the line', ['climbing up to the right', 'LL_SLOPE'], ['falling down to the right', 'LL_SLOPE'], 'Writing goes straight along the line.'],
  ], text: [
    ["The teacher looks at Juma's book. His letters float above the line. What should he do?", 'sit each letter on the line', ['write bigger and darker letters', 'LL_FLOAT'], ['start writing in the margin', 'LL_MARGIN'], 'Letters sit on the line.'],
    ["The teacher looks at Amina's book. Her writing climbs up the page. What should she do?", 'keep her writing on the line', ['write much faster than before', 'LL_SLOPE'], ['write inside the margin space', 'LL_MARGIN'], 'Writing stays on the line, straight across.'],
    ["The teacher looks at Baraka's book. His y has its tail up. What should he do?", 'take the tail below the line', ['make the tail taller', 'LL_TAIL_UP'], ['sit the tail on the line', 'LL_TAIL_UP'], 'The tail of y goes below the line.'],
    ["The teacher looks at Wanjiru's book. She started writing in the margin. What should she do?", 'start just after the margin', ['start at the very edge of the page', 'LL_MARGIN'], ['start in the middle', 'LL_MARGIN'], 'The margin stays empty.'],
    ["The teacher looks at Kioko's book. His g sits on the line with no tail. What should he do?", 'take the tail of g below the line', ['leave the g sitting on the line', 'LL_TAIL_UP'], ['float the g above the line', 'LL_FLOAT'], 'g has a tail below the line.'],
  ] }),

  ...S('bdpq', 'B_D_P_Q', { h: ['Look at which way the letter faces.', 'b has its tummy on the right, d on the left. p and q hang down.'], typed: true, topic: 'about everyday things', gap: [
    ['I sleep in my ___.', 'bed', ['ded', 'BD_B_D'], ['beb', 'BD_B_D'], 'Bed starts with b and ends with d.'],
    ['The ___ is the wife of the king.', 'queen', ['pueen', 'BD_P_Q'], ['gueen', 'BD_P_Q'], 'Queen starts with q.'],
    ['A ___ says oink.', 'pig', ['big', 'BD_B_P'], ['qig', 'BD_P_Q'], 'The animal is a pig, with p.'],
    ['Yesterday it ___ raining.', 'was', ['saw', 'BD_WAS_SAW'], ['asw', 'BD_WAS_SAW'], 'Was is w, a, s.'],
    ['The ___ barked at the cat.', 'dog', ['bog', 'BD_B_D'], ['gob', 'BD_WAS_SAW'], 'Dog starts with d.'],
    ['I ___ a lion at the park.', 'saw', ['was', 'BD_WAS_SAW'], ['asw', 'BD_WAS_SAW'], 'Saw is s, a, w.'],
    ['Put the pen in your ___.', 'bag', ['dag', 'BD_B_D'], ['pag', 'BD_B_P'], 'Bag starts with b.'],
    ['The ducks swim in the ___.', 'pond', ['bond', 'BD_B_P'], ['qond', 'BD_P_Q'], 'Pond starts with p.'],
  ] }),

  ...S('spell-dr-gr-shr', 'SPELL_DR_GR_SHR', { h: ['Say the word slowly and write each sound.', 'Dr, gr and shr have no vowel between the letters.'], typed: true, topic: 'about everyday things', gap: [
    ['A small ___ grows by the gate.', 'shrub', ['srub', 'SP_SHR_SR'], ['shurub', 'SP_EXTRA_VOWEL'], 'Shrub starts with shr.'],
    ['Papa can ___ a car.', 'drive', ['jrive', 'SP_DR_JR'], ['durive', 'SP_EXTRA_VOWEL'], 'Drive starts with dr.'],
    ['The cows eat green ___.', 'grass', ['glass', 'SP_GR_GL'], ['garass', 'SP_EXTRA_VOWEL'], 'Grass starts with gr.'],
    ['Wool can ___ in hot water.', 'shrink', ['srink', 'SP_SHR_SR'], ['shirink', 'SP_EXTRA_VOWEL'], 'Shrink starts with shr.'],
    ['Water runs into the ___.', 'drain', ['jrain', 'SP_DR_JR'], ['darain', 'SP_EXTRA_VOWEL'], 'Drain starts with dr.'],
    ['Maize plants ___ tall.', 'grow', ['glow', 'SP_GR_GL'], ['gerow', 'SP_EXTRA_VOWEL'], 'Grow starts with gr.'],
    ['We pick ripe ___ from the vine.', 'grapes', ['glapes', 'SP_GR_GL'], ['garapes', 'SP_EXTRA_VOWEL'], 'Grapes starts with gr.'],
    ['Please ___ your water.', 'drink', ['jrink', 'SP_DR_JR'], ['dirink', 'SP_EXTRA_VOWEL'], 'Drink starts with dr.'],
  ] }),

  ...S('spell-dw-tw-nk-sq', 'SPELL_DW_TW_NK_SQ', { h: ['Say the word slowly and write each sound.', 'q is always followed by u. Nk ends with k.'], typed: true, topic: 'about things around us', gap: [
    ['A ___ has four equal sides.', 'square', ['sqare', 'SP_SQ_NO_U'], ['skware', 'SP_SQ_SKW'], 'Square has q and u: squ.'],
    ['We keep money in a ___.', 'bank', ['bang', 'SP_NK_NG'], ['bangk', 'SP_NK_NG'], 'Bank ends with nk.'],
    ['Akinyi and Atieno are ___.', 'twins', ['tuins', 'SP_TW_TU'], ['tuwins', 'SP_TW_TU'], 'Twins starts with tw.'],
    ['___ the orange to get the juice.', 'Squeeze', ['Sqeeze', 'SP_SQ_NO_U'], ['Skwiz', 'SP_SQ_SKW'], 'Squeeze has q and u: squ.'],
    ['The clock struck ___.', 'twelve', ['tuelve', 'SP_TW_TU'], ['tuwelve', 'SP_TW_TU'], 'Twelve starts with tw.'],
    ['A ___ ran up the tree.', 'squirrel', ['sqirrel', 'SP_SQ_NO_U'], ['skwirrel', 'SP_SQ_SKW'], 'Squirrel has q and u: squ.'],
    ['Wash the cups in the ___.', 'sink', ['sing', 'SP_NK_NG'], ['sinng', 'SP_NK_NG'], 'Sink ends with nk.'],
  ] }),

  ...S('spell-ft-ct-lt-rd', 'SPELL_FT_CT_LT_RD', { h: ['Say the word slowly. Write both letters at the end.', 'Do not add a vowel at the end.'], typed: true, topic: 'about things around us', gap: [
    ['Grandma gave me a ___.', 'gift', ['gif', 'SP_DROP_LAST'], ['gifti', 'SP_END_VOWEL'], 'Gift ends with ft.'],
    ['An ant is an ___.', 'insect', ['inseck', 'SP_CT_CK'], ['insec', 'SP_DROP_LAST'], 'Insect ends with ct.'],
    ['Papa wears a ___.', 'belt', ['belti', 'SP_END_VOWEL'], ['bel', 'SP_DROP_LAST'], 'Belt ends with lt.'],
    ['A ___ sang in the tree.', 'bird', ['birt', 'SP_RD_RT'], ['birdi', 'SP_END_VOWEL'], 'Bird ends with rd.'],
    ['Put ___ in the soup.', 'salt', ['sal', 'SP_DROP_LAST'], ['salti', 'SP_END_VOWEL'], 'Salt ends with lt.'],
    ['My pillow is ___.', 'soft', ['sof', 'SP_DROP_LAST'], ['softi', 'SP_END_VOWEL'], 'Soft ends with ft.'],
    ['Wanjiku sent a birthday ___.', 'card', ['cart', 'SP_RD_RT'], ['cardi', 'SP_END_VOWEL'], 'Card ends with rd.'],
    ['The ground is very ___.', 'hard', ['hart', 'SP_RD_RT'], ['har', 'SP_DROP_LAST'], 'Hard ends with rd.'],
  ] }),

  ...S('commas', 'COMMA_LIST', { h: ['Put a comma between the things in a list.', 'The last two things are joined by and, with no comma before or after and.'], ask: [
    ['Which list about the park is punctuated right?', 'We saw lions, zebras, giraffes and elephants.', ['We saw lions zebras giraffes and elephants.', 'CO_NONE'], ['We saw lions. zebras. giraffes and elephants.', 'CO_FULL_STOPS'], 'Commas go between the animals, and and joins the last two.'],
    ['Which list about the shop is punctuated right?', 'I bought rice, beans and sugar.', ['I bought rice, beans and, sugar.', 'CO_AFTER_AND'], ['I bought rice and beans and sugar.', 'CO_AND_EVERY'], 'One comma, then and before the last thing.'],
    ['Which list about the festival is written right?', 'We had drums, flags, balloons and sweets.', ['We had drums and flags and balloons and sweets.', 'CO_AND_EVERY'], ['We had drums flags balloons and sweets.', 'CO_NONE'], 'Commas between the things, and only before the last.'],
    ['Which list about breakfast is punctuated right?', 'We had tea, bread and milk.', ['We had tea, bread and, milk.', 'CO_AFTER_AND'], ['We had tea. bread. and milk.', 'CO_FULL_STOPS'], 'A comma between tea and bread, and joins the last two.'],
    ['Which list about the farm is punctuated right?', 'The farm has cows, goats, hens and ducks.', ['The farm has cows goats hens and ducks.', 'CO_NONE'], ['The farm has cows, goats, hens and, ducks.', 'CO_AFTER_AND'], 'Commas between the animals, none after and.'],
  ], text: [
    ['How many commas does this list need? "We ate rice beans peas and maize."', '2', ['0', 'CO_NONE'], ['3', 'CO_AFTER_AND'], 'Rice, beans, peas and maize: two commas.'],
    ['How many commas does this list need? "I saw a lion a zebra and a giraffe."', '1', ['0', 'CO_NONE'], ['2', 'CO_AFTER_AND'], 'A lion, a zebra and a giraffe: one comma.'],
    ['How many commas does this list need? "Bring pens books rulers rubbers and bags."', '3', ['0', 'CO_NONE'], ['4', 'CO_AFTER_AND'], 'Pens, books, rulers, rubbers and bags: three commas.'],
    ['How many commas does this list need? "We grow maize beans and peas."', '1', ['0', 'CO_NONE'], ['2', 'CO_AFTER_AND'], 'Maize, beans and peas: one comma.'],
    ['How many commas does this list need? "Pack a cup a plate a spoon and a fork."', '2', ['0', 'CO_NONE'], ['3', 'CO_AFTER_AND'], 'A cup, a plate, a spoon and a fork: two commas.'],
  ] }),

  ...S('capitals', 'CAPITAL_LETTERS', { h: ['Every sentence starts with a capital letter.', 'Names of people, places, days and festivals, and the word I, take capitals. Other words do not.'], ask: [
    ['Which sentence about Eid is written right?', 'Juma went to Mombasa for Eid.', ['Juma went to mombasa for eid.', 'CA_NAMES'], ['Juma Went to Mombasa for Eid.', 'CA_EXTRA'], 'Mombasa and Eid are names: capitals.'],
    ['Which sentence about dancing is written right?', 'My friend and I danced.', ['My friend and i danced.', 'CA_SMALL_I'], ['My Friend and I danced.', 'CA_EXTRA'], 'I is always a capital. Friend is not a name.'],
    ['Which sentence about lunch is written right?', 'My mother cooked rice.', ['My Mother cooked Rice.', 'CA_EXTRA'], ['my mother cooked rice.', 'CA_AFTER_STOP'], 'Only the first word needs a capital.'],
    ['Which two sentences about the party are written right?', 'We sang. We danced.', ['We sang. we danced.', 'CA_AFTER_STOP'], ['We Sang. We Danced.', 'CA_EXTRA'], 'A new sentence after a full stop starts with a capital.'],
    ['Which sentence about Christmas is written right?', 'On Monday we went to Nakuru for Christmas.', ['On monday we went to nakuru for christmas.', 'CA_NAMES'], ['On Monday We went to Nakuru for Christmas.', 'CA_EXTRA'], 'Monday, Nakuru and Christmas are names: capitals.'],
    ['Which sentence about the trip is written right?', 'Akinyi and I went to Kisumu.', ['akinyi and i went to kisumu.', 'CA_NAMES'], ['Akinyi and i went to Kisumu.', 'CA_SMALL_I'], 'Names and I take capitals.'],
  ], text: [
    ['Which word in "Mama took me to kitale." needs a capital letter?', 'kitale', ['took', 'CA_EXTRA'], ['me', 'CA_EXTRA'], 'Kitale is the name of a place.'],
    ['Which word in "My sister and i ate mangoes." needs a capital letter?', 'i', ['sister', 'CA_EXTRA'], ['mangoes', 'CA_EXTRA'], 'I is always a capital.'],
    ['Which word in "We play on saturday." needs a capital letter?', 'saturday', ['play', 'CA_EXTRA'], ['on', 'CA_EXTRA'], 'Saturday is the name of a day.'],
    ['Which word in "The rain stopped. then we played." needs a capital letter?', 'then', ['rain', 'CA_EXTRA'], ['played', 'CA_EXTRA'], 'Then starts a new sentence.'],
    ['Which word in "Halima lives in nyeri." needs a capital letter?', 'nyeri', ['lives', 'CA_EXTRA'], ['in', 'CA_EXTRA'], 'Nyeri is the name of a place.'],
  ] }),

  ...S('end-marks', 'END_MARKS', { h: ['Is it telling, asking, or a strong feeling?', 'Telling: full stop. Asking: question mark. Strong feeling: exclamation mark.'], ask: [
    ['Which mark goes at the end? "Where is the festival"', '?', ['.', 'EM_QUESTION_STOP'], ['!', 'EM_EXCLAIM_ALL'], 'It asks something: question mark.'],
    ['Which mark goes at the end? "We ate rice for lunch"', '.', ['!', 'EM_EXCLAIM_ALL'], ['?', 'EM_QUESTION_STOP'], 'It tells something: full stop.'],
    ['Which mark goes at the end? "What a loud drum"', '!', ['.', 'EM_NONE'], ['?', 'EM_QUESTION_STOP'], 'It shows a strong feeling: exclamation mark.'],
    ['Which mark goes at the end? "Can you play the flute"', '?', ['.', 'EM_QUESTION_STOP'], ['!', 'EM_EXCLAIM_ALL'], 'It asks something: question mark.'],
    ['Which mark goes at the end? "My brother is seven"', '.', ['!', 'EM_EXCLAIM_ALL'], ['?', 'EM_QUESTION_STOP'], 'It tells something: full stop.'],
    ['Which mark goes at the end? "Help, the pot is burning"', '!', ['.', 'EM_NONE'], ['?', 'EM_QUESTION_STOP'], 'It shows a strong feeling: exclamation mark.'],
  ], text: [
    ['Which sentence about the drums is written right?', 'The drums were loud.', ['The drums were loud', 'EM_NONE'], ['The drums were loud?', 'EM_QUESTION_STOP'], 'A telling sentence ends with a full stop.'],
    ['Which question about the bus is written right?', 'When does the bus leave?', ['When does the bus leave.', 'EM_QUESTION_STOP'], ['When does the bus leave', 'EM_NONE'], 'A question ends with a question mark.'],
    ['A sentence goes on to the next line. Where does the full stop go?', 'at the end of the sentence', ['at the end of the first line', 'EM_LINE_END'], ['at the end of every line', 'EM_LINE_END'], 'The full stop goes where the sentence ends.'],
    ['Which sentence about the fire is written right?', 'Run, the house is on fire!', ['Run, the house is on fire?', 'EM_QUESTION_STOP'], ['Run, the house is on fire', 'EM_NONE'], 'A strong feeling ends with an exclamation mark.'],
    ['Which sentence about school is written right?', 'We go to school on Monday.', ['We go to school on Monday!', 'EM_EXCLAIM_ALL'], ['We go to school on Monday', 'EM_NONE'], 'A plain telling sentence ends with a full stop.'],
  ] }),

  ...S('picture-words', 'PICTURE_WORDS', { h: ['Think of the English name of the thing.', 'One thing has one name, spelt the way it is written, not the way it sounds.'], typed: true, topic: 'about games', ask: [
    ['The referee blows it to start a game. What is it called in English?', 'whistle', ['whistles', 'PW_PLURAL'], ['filimbi', 'PW_HOME_WORD'], 'One whistle, and its English name is whistle.'],
    ['We kick it on the field. What is it called in English?', 'ball', ['mpira', 'PW_HOME_WORD'], ['goal', 'PW_NEAR_THING'], 'We kick a ball.'],
    ['The ball goes into it at the goal. What is it?', 'net', ['post', 'PW_NEAR_THING'], ['nets', 'PW_PLURAL'], 'The ball goes into the net.'],
    ['We jump over it in a game. What is it?', 'skipping rope', ['skiping rope', 'PW_SOUND_SPELL'], ['ropes', 'PW_PLURAL'], 'Skipping has double p.'],
    ['A picture shows one football. Which name is written right?', 'football', ['futbol', 'PW_SOUND_SPELL'], ['footballs', 'PW_PLURAL'], 'One football, spelt f-o-o-t-b-a-l-l.'],
    ['A picture shows one cricket bat. Which name fits it?', 'bat', ['bats', 'PW_PLURAL'], ['ball', 'PW_NEAR_THING'], 'One bat.'],
  ], gap: [
    ['A runner wins a gold ___.', 'medal', ['metal', 'PW_SOUND_SPELL'], ['medals', 'PW_PLURAL'], 'A winner gets one medal.'],
    ['We kick the ___ into the net.', 'ball', ['mpira', 'PW_HOME_WORD'], ['bal', 'PW_SOUND_SPELL'], 'In English it is a ball.'],
    ['The referee blew the ___.', 'whistle', ['wisel', 'PW_SOUND_SPELL'], ['filimbi', 'PW_HOME_WORD'], 'Whistle has a silent t.'],
    ['Amina jumps with a skipping ___.', 'rope', ['roap', 'PW_SOUND_SPELL'], ['kamba', 'PW_HOME_WORD'], 'In English it is a rope.'],
    ['The goalkeeper stands in front of the ___.', 'net', ['nets', 'PW_PLURAL'], ['neti', 'PW_SOUND_SPELL'], 'There is one net.'],
    ['Juma hit the ball with a ___.', 'bat', ['bats', 'PW_PLURAL'], ['bati', 'PW_SOUND_SPELL'], 'He hit it with one bat.'],
  ] }),

  ...S('jumbled', 'JUMBLED_MAIN_IDEA', { h: ['What are all the sentences about together?', 'Not one small part, and not something too big.'], ask: [
    ['Sentences tell us to wash hands and boil water. Which is the best title?', 'Keeping Clean to Stay Healthy', ['Water', 'JM_TOO_WIDE'], ['Boiling Water', 'JM_DETAIL'], 'Every sentence is about keeping clean to stay healthy.'],
    ['Sentences tell us to eat fruit, beans and eggs. Which is the best title?', 'Foods That Keep Us Strong', ['Food', 'JM_TOO_WIDE'], ['Eggs', 'JM_DETAIL'], 'Every sentence is about good food for our bodies.'],
    ['Sentences tell us how flies carry germs to food. Which is the best title?', 'How Flies Spread Disease', ['Insects', 'JM_TOO_WIDE'], ['Wings', 'JM_DETAIL'], 'The sentences are about flies and disease.'],
    ['Sentences tell us to cover food and wash plates. Which is the best title?', 'Keeping Food Safe', ['The Kitchen', 'JM_TOO_WIDE'], ['Plates', 'JM_DETAIL'], 'The sentences are about keeping food safe.'],
    ['Sentences tell us that a cold makes us sneeze and cough. Which is the best title?', 'What a Cold Does', ['Sickness', 'JM_TOO_WIDE'], ['Sneezing', 'JM_DETAIL'], 'The sentences are about a cold.'],
  ], text: [
    ['Read: "Eat fruit every day. Food gives us energy. Drink clean water." What are the sentences about?', 'eating and drinking well', ['eating fruit', 'JM_DETAIL'], ['Eat fruit every day.', 'JM_FIRST'], 'All the sentences are about eating and drinking well.'],
    ['Read: "Wash your hands. Cook food well. Boil water." What are the sentences about?', 'keeping away diseases', ['boiling water', 'JM_DETAIL'], ['water', 'JM_TOO_WIDE'], 'All three keep diseases away.'],
    ['Read: "Cover food. Wash fruit. My uncle has a car. Boil water." Which sentence does not belong?', 'My uncle has a car.', ['Boil water.', 'JM_ODD_ONE'], ['Wash fruit.', 'JM_ODD_ONE'], 'The car is not about keeping food clean.'],
    ['Read: "Milk makes bones strong. Beans help us grow. Eggs are good for us." What are they about?', 'foods that help our bodies', ['Milk makes bones strong.', 'JM_FIRST'], ['food', 'JM_TOO_WIDE'], 'All are about foods that help us.'],
    ['Read: "Sleep under a net. Clear bushes. Mosquitoes spread malaria." What are they about?', 'stopping malaria', ['clearing bushes', 'JM_DETAIL'], ['Sleep under a net.', 'JM_FIRST'], 'All are about stopping malaria.'],
    ['Read: "Eat vegetables. Drink clean water. The sky is blue. Wash fruit." Which sentence does not belong?', 'The sky is blue.', ['Eat vegetables.', 'JM_ODD_ONE'], ['Wash fruit.', 'JM_ODD_ONE'], 'The sky is not about healthy food.'],
  ] }),

  ...S('order-sentences', 'ORDER_SENTENCES', { h: ['Look for first, then and finally.', 'The name comes before he or she. The problem comes before the answer.'], ask: [
    ['Which sentence comes first? "Then she cooked." "First Amina washed her hands." "Finally she ate."', 'First Amina washed her hands.', ['Then she cooked.', 'OS_AS_GIVEN'], ['Finally she ate.', 'OS_END_FIRST'], 'First tells us it comes first.'],
    ['Which sentence comes first? "She washed the plates." "Wanjiru finished eating." "Finally she slept."', 'Wanjiru finished eating.', ['She washed the plates.', 'OS_PRONOUN_FIRST'], ['Finally she slept.', 'OS_END_FIRST'], 'The name Wanjiru comes before she.'],
    ['Which sentence comes first? "He fed the calf." "Kipchoge woke up early." "At last he went to school."', 'Kipchoge woke up early.', ['He fed the calf.', 'OS_PRONOUN_FIRST'], ['At last he went to school.', 'OS_END_FIRST'], 'The name comes before he, and waking comes first.'],
    ['Which sentence comes first? "Then it grew." "Finally we ate the beans." "First we planted a bean."', 'First we planted a bean.', ['Then it grew.', 'OS_AS_GIVEN'], ['Finally we ate the beans.', 'OS_END_FIRST'], 'First tells us it comes first.'],
    ['How do we write the sentences of a paragraph?', 'one after another on the line', ['each one on a new line', 'OS_ONE_PER_LINE'], ['in the order they were given', 'OS_AS_GIVEN'], 'A paragraph runs on, one sentence after another.'],
    ['Which sentence comes first? "So she put on a sweater." "Neema felt cold." "Then she felt warm."', 'Neema felt cold.', ['So she put on a sweater.', 'OS_AS_GIVEN'], ['Then she felt warm.', 'OS_END_FIRST'], 'The problem comes first: Neema felt cold.'],
  ], text: [
    ['"First Otieno fetched water." What comes next?', '"Then he washed his face."', ['"Finally he slept."', 'OS_END_FIRST'], ['"First he fetched water."', 'OS_AS_GIVEN'], 'Then comes after first.'],
    ['"Halima had a problem: her goat was lost." What comes next?', '"She looked for it in the bush."', ['"At last the goat came home."', 'OS_END_FIRST'], ['"Halima had a goat."', 'OS_AS_GIVEN'], 'After the problem, she looks for the goat.'],
    ['"Baraka mixed flour and water." What comes next?', '"Then he cooked the chapati."', ['"Finally they ate the chapati."', 'OS_END_FIRST'], ['"He mixed flour."', 'OS_AS_GIVEN'], 'After mixing, he cooks.'],
    ['"First we dug a hole." What comes next?', '"Then we put in the seedling."', ['"Finally we watered it."', 'OS_END_FIRST'], ['"It grew into a tree."', 'OS_END_FIRST'], 'After the hole, the seedling goes in.'],
    ['"Mama lit the jiko." What comes next?', '"Then she put the pot on it."', ['"Finally we ate supper."', 'OS_END_FIRST'], ['"She lit the jiko."', 'OS_AS_GIVEN'], 'After lighting the jiko, the pot goes on.'],
  ] }),

  ...S('writing-steps', 'WRITING_STEPS', { h: ['The steps are plan, draft, revise, edit, publish.', 'Revising changes the ideas. Editing fixes spelling and full stops.'], ask: [
    ['What do we do first when we write?', 'plan our ideas', ['start writing the story', 'PRC_SKIP_PLAN'], ['publish it', 'PRC_ORDER'], 'First we plan.'],
    ['At which step do we fix spelling and full stops?', 'editing', ['revising', 'PRC_REVISE_EDIT'], ['planning', 'PRC_ORDER'], 'Editing fixes spelling and punctuation.'],
    ['Which order of the writing steps is right?', 'plan, draft, revise, edit, publish', ['draft, plan, revise, edit, publish', 'PRC_ORDER'], ['plan, draft, publish, revise, edit', 'PRC_ORDER'], 'Plan, draft, revise, edit, then publish.'],
    ['Is the first draft ready to hang on the wall?', 'No. We revise and edit it first.', ['Yes. It is finished.', 'PRC_DRAFT_FINAL'], ['Yes, if it is long.', 'PRC_DRAFT_FINAL'], 'A draft is revised and edited before we publish it.'],
    ['At which step do we change or add ideas?', 'revising', ['editing', 'PRC_REVISE_EDIT'], ['publishing', 'PRC_ORDER'], 'Revising changes the ideas.'],
    ['What do we do last?', 'publish the clean copy', ['plan the ideas', 'PRC_ORDER'], ['write the first draft', 'PRC_DRAFT_FINAL'], 'Publishing is the last step.'],
  ], text: [
    ['Amina has planned her story. Which step comes next?', 'drafting', ['publishing', 'PRC_DRAFT_FINAL'], ['editing', 'PRC_ORDER'], 'After planning we draft.'],
    ['Juma has written his first draft. Which step comes next?', 'revising', ['publishing', 'PRC_DRAFT_FINAL'], ['planning', 'PRC_ORDER'], 'After the draft we revise.'],
    ['Neema has revised her ideas. Which step comes next?', 'editing', ['drafting', 'PRC_ORDER'], ['revising again', 'PRC_REVISE_EDIT'], 'After revising we edit.'],
    ['Kamau has edited his spelling. Which step comes next?', 'publishing', ['revising', 'PRC_REVISE_EDIT'], ['planning', 'PRC_ORDER'], 'After editing we publish.'],
    ['Wanjiru wants to write about her goat. Which step comes first?', 'planning', ['drafting', 'PRC_SKIP_PLAN'], ['editing', 'PRC_ORDER'], 'We plan before we write.'],
  ] }),

  ...S('facts', 'FACT_SENTENCES', { h: ['A fact can be checked and is true.', 'An opinion is what someone thinks. A story sentence tells of something made up.'], ask: [
    ['Which sentence about trees is a fact?', 'Trees give us shade.', ['Trees are the most beautiful plants.', 'FA_OPINION'], ['Trees grow in one day.', 'FA_FALSE'], 'We can check that trees give shade.'],
    ['Which sentence about birds is a fact?', 'Birds build nests in trees.', ['One day a tree talked to a bird.', 'FA_STORY'], ['Birds are the best animals.', 'FA_OPINION'], 'We can check that birds build nests.'],
    ['Which sentence about water is a fact?', 'Plants need water to grow.', ['Rain is lovely.', 'FA_OPINION'], ['Plants grow without water.', 'FA_FALSE'], 'We can check that plants need water.'],
    ['Which sentence about litter is a fact?', 'Litter can block drains.', ['Litter is ugly.', 'FA_NO_I_THINK'], ['Once, the litter sang a song.', 'FA_STORY'], 'We can check that litter blocks drains.'],
    ['Which sentence about rivers is a fact?', 'Fish live in rivers.', ['Rivers are fun.', 'FA_OPINION'], ['Rivers are made of milk.', 'FA_FALSE'], 'We can check that fish live in rivers.'],
  ], text: [
    ['Is "Litter is ugly." a fact or an opinion?', 'an opinion', ['a fact', 'FA_NO_I_THINK'], ['a story sentence', 'FA_STORY'], 'Ugly is what someone thinks: an opinion.'],
    ['Is "Trees give us fruit." a fact or an opinion?', 'a fact', ['an opinion', 'FA_OPINION'], ['a story sentence', 'FA_STORY'], 'We can check it: a fact.'],
    ['Is "The forest is the nicest place." a fact or an opinion?', 'an opinion', ['a fact', 'FA_NO_I_THINK'], ['a story sentence', 'FA_STORY'], 'Nicest is what someone thinks: an opinion.'],
    ['Is "One day the river spoke to Juma." a fact or a story sentence?', 'a story sentence', ['a fact', 'FA_STORY'], ['an opinion', 'FA_OPINION'], 'Rivers do not speak. One day starts a story.'],
    ['Is "Cows eat grass." a fact or an opinion?', 'a fact', ['an opinion', 'FA_OPINION'], ['a story sentence', 'FA_STORY'], 'We can check it: a fact.'],
  ] }),

  ...S('order-facts', 'ORDER_FACTS', { h: ['Each step must happen before the next one can.', 'Look for first, next and finally. Check that no step is missing.'], ask: [
    ['What is the first step to plant a tree?', 'dig a hole', ['water it', 'OF_LAST_FIRST'], ['cover the roots', 'OF_LAST_FIRST'], 'We dig a hole before anything else.'],
    ['Steps to plant a tree: dig a hole, ..., cover the roots, water it. Which step is missing?', 'put in the seedling', ['water it again', 'OF_SKIP'], ['nothing is missing', 'OF_SKIP'], 'The seedling must go in before we cover the roots.'],
    ['Which order is right for picking up litter?', 'put on gloves, collect litter, throw it in the bin', ['throw it in the bin, collect litter, put on gloves', 'OF_INTEREST'], ['collect litter, put on gloves, throw it in the bin', 'OF_INTEREST'], 'Gloves first, then collect, then throw away.'],
    ['Which comes last: "First, dig." "Finally, water." "Next, plant."', '"Finally, water."', ['"Next, plant."', 'OF_TIME_WORDS'], ['"First, dig."', 'OF_TIME_WORDS'], 'Finally tells us the last step.'],
    ['What is the first step to wash your hands?', 'wet your hands', ['dry your hands', 'OF_LAST_FIRST'], ['rinse off the soap', 'OF_LAST_FIRST'], 'We wet our hands first.'],
    ['Steps to wash hands: wet them, ..., rinse them, dry them. Which step is missing?', 'rub them with soap', ['dry them again', 'OF_SKIP'], ['nothing is missing', 'OF_SKIP'], 'Soap comes before rinsing.'],
  ], text: [
    ['What comes just before "water the seedling"?', 'cover the roots', ['dig a hole', 'OF_SKIP'], ['pick the fruit', 'OF_LAST_FIRST'], 'We cover the roots, then water.'],
    ['What comes just before "throw the litter in the bin"?', 'collect the litter', ['put on gloves', 'OF_SKIP'], ['wash your hands', 'OF_LAST_FIRST'], 'We collect it, then throw it away.'],
    ['What comes just before "rinse your hands"?', 'rub them with soap', ['wet them', 'OF_SKIP'], ['dry them', 'OF_LAST_FIRST'], 'We rub with soap, then rinse.'],
    ['What comes just before "Finally, we ate the beans."?', '"Next, we cooked the beans."', ['"First, we planted beans."', 'OF_TIME_WORDS'], ['"Later, we sold the pot."', 'OF_INTEREST'], 'We cook the beans, then eat them.'],
    ['What comes just before "plant the seed"?', 'dig a hole', ['water the plant', 'OF_LAST_FIRST'], ['pick the beans', 'OF_LAST_FIRST'], 'We dig a hole, then plant.'],
  ] }),
];
