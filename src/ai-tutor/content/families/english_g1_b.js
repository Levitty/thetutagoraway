// ============================================================================
// ENGLISH GRADE 1, B: LANGUAGE USE (am, is, are; I, he, she, it; do and does; have and has; me, him, her; plurals; present and
// past; this and that; naming words; position words; describing words; my, our, their; yes or no questions; here and there;
// words of surprise). DRAFT families, written offline, no model call. Very short sentences read aloud; three options each.
// Every wrong answer names the library misconception it reveals (curriculum/english/g1.json). All reviewed:false.
// ============================================================================
import { S } from './english_g1_lib.js';

export const FAMILIES = [
  ...S('be', 'VERB_BE_PRESENT', { h: ['Who is it: I, you, he or she?', 'I am. You are. He is. She is.'], ask: [
    ['How does Juma say his name?', 'I am Juma.', ['I Juma.', 'BE_DROP'], ['I is Juma.', 'BE_I_IS'], 'I goes with am.'],
    ['Which sentence about Amina is right?', 'She is my sister.', ['She are my sister.', 'BE_HE_ARE'], ['She my sister.', 'BE_DROP'], 'She goes with is.'],
    ['Which sentence about the teacher is right?', 'You are my teacher.', ['You is my teacher.', 'BE_YOU_IS'], ['You my teacher.', 'BE_DROP'], 'You goes with are.'],
    ['Which sentence about Baraka is right?', 'He is my friend.', ['He are my friend.', 'BE_HE_ARE'], ['He my friend.', 'BE_DROP'], 'He goes with is.'],
    ['How does Achieng say her name?', 'I am Achieng.', ['I is Achieng.', 'BE_I_IS'], ['I are Achieng.', 'BE_I_IS'], 'I goes with am.'],
  ], gap: [
    ['I ___ Amina.', 'am', ['is', 'BE_I_IS'], ['are', 'BE_I_IS'], 'I goes with am.'],
    ['She ___ my sister.', 'is', ['are', 'BE_HE_ARE'], ['am', 'BE_HE_ARE'], 'She goes with is.'],
    ['You ___ my friend.', 'are', ['is', 'BE_YOU_IS'], ['am', 'BE_YOU_IS'], 'You goes with are.'],
    ['He ___ my brother.', 'is', ['are', 'BE_HE_ARE'], ['am', 'BE_HE_ARE'], 'He goes with is.'],
    ['I ___ six years old.', 'am', ['is', 'BE_I_IS'], ['are', 'BE_I_IS'], 'I goes with am.'],
    ['Mama ___ at home.', 'is', ['are', 'BE_HE_ARE'], ['am', 'BE_HE_ARE'], 'Mama is she, so is.'],
  ] }),

  ...S('subject-pronouns', 'SUBJECT_PRONOUNS_SG', { h: ['Is it a boy, a girl, me, or a thing?', 'He for a boy, she for a girl, it for a thing, I for me. Say the name once.'], ask: [
    ['Which sentence about Juma is right?', 'Juma plays.', ['Juma he plays.', 'SP_DOUBLE'], ['Juma she plays.', 'SP_HE_SHE'], 'Say Juma once.'],
    ['Which sentence about Mama is right?', 'Mama cooks.', ['Mama she cooks.', 'SP_DOUBLE'], ['Mama it cooks.', 'SP_IT_PERSON'], 'Say Mama once.'],
    ['Which sentence about me is right?', 'I go to school.', ['Me go to school.', 'SP_ME_SUBJECT'], ['Me I go to school.', 'SP_DOUBLE'], 'I starts the sentence.'],
    ['Which sentence about Baba is right?', 'Baba sings.', ['Baba he sings.', 'SP_DOUBLE'], ['Baba it sings.', 'SP_IT_PERSON'], 'Say Baba once.'],
    ['This is Grandma. Which sentence is right?', 'She is kind.', ['It is kind.', 'SP_IT_PERSON'], ['He is kind.', 'SP_HE_SHE'], 'Grandma is a woman: she.'],
  ], gap: [
    ['This is Amina. ___ is my sister.', 'She', ['He', 'SP_HE_SHE'], ['It', 'SP_IT_PERSON'], 'Amina is a girl: she.'],
    ['___ go to school every day.', 'I', ['Me', 'SP_ME_SUBJECT'], ['My', 'SP_ME_SUBJECT'], 'I starts the sentence.'],
    ['This is my grandmother. ___ is kind.', 'She', ['It', 'SP_IT_PERSON'], ['He', 'SP_HE_SHE'], 'A grandmother is a woman: she.'],
    ['This is Otieno. ___ is my brother.', 'He', ['She', 'SP_HE_SHE'], ['It', 'SP_IT_PERSON'], 'Otieno is a boy: he.'],
    ['This is my ball. ___ is red.', 'It', ['She', 'SP_IT_PERSON'], ['He', 'SP_HE_SHE'], 'A ball is a thing: it.'],
    ['___ like mangoes.', 'I', ['Me', 'SP_ME_SUBJECT'], ['My', 'SP_ME_SUBJECT'], 'I starts the sentence.'],
  ] }),

  ...S('do-does', 'DO_DOES', { h: ['Who does it: I, you, he or she?', 'He and she take does. I and you take do. After does, the plain word: does she like.'], ask: [
    ['Which sentence about rain is right?', 'I do not like rain.', ['I not like rain.', 'DD_NOT_NO_DO'], ['I does not like rain.', 'DD_I_DOES'], 'We say do not.'],
    ['Which sentence about milk is right?', 'Does she like milk?', ['Does she likes milk?', 'DD_DOES_S'], ['Do she like milk?', 'DD_HE_DO'], 'After does, the plain word: like.'],
    ['Which sentence about Baba is right?', 'Baba does the cooking.', ['Baba do the cooking.', 'DD_HE_DO'], ['Baba not does the cooking.', 'DD_NOT_NO_DO'], 'Baba is he: does.'],
    ['Which sentence about homework is right?', 'I do my homework.', ['I does my homework.', 'DD_I_DOES'], ['I dos my homework.', 'DD_I_DOES'], 'I goes with do.'],
    ['Which sentence about tea is right?', 'He does not like tea.', ['He not like tea.', 'DD_NOT_NO_DO'], ['He do not like tea.', 'DD_HE_DO'], 'He goes with does not.'],
  ], gap: [
    ['Baba ___ the cooking on Sunday.', 'does', ['do', 'DD_HE_DO'], ['dos', 'DD_HE_DO'], 'Baba is he: does.'],
    ['I ___ my homework.', 'do', ['does', 'DD_I_DOES'], ['dos', 'DD_I_DOES'], 'I goes with do.'],
    ['Does she ___ milk?', 'like', ['likes', 'DD_DOES_S'], ['liking', 'DD_DOES_S'], 'After does, the plain word: like.'],
    ['I ___ like rain.', 'do not', ['not', 'DD_NOT_NO_DO'], ['does not', 'DD_I_DOES'], 'We say I do not.'],
    ['Amina ___ her work well.', 'does', ['do', 'DD_HE_DO'], ['dos', 'DD_HE_DO'], 'Amina is she: does.'],
    ['Does Juma ___ football?', 'play', ['plays', 'DD_DOES_S'], ['playing', 'DD_DOES_S'], 'After does, the plain word: play.'],
  ] }),

  ...S('have-has', 'HAVE_HAS', { h: ['Who has it: I, you, he or she?', 'I have. You have. He has. She has.'], ask: [
    ['Which sentence about Baraka is right?', 'Baraka has a ball.', ['Baraka is with a ball.', 'HH_WITH'], ['Baraka have a ball.', 'HH_SHE_HAVE'], 'Baraka is he: has.'],
    ['Which sentence about me is right?', 'I have a cat.', ['I has a cat.', 'HH_I_HAS'], ['I am having a cat.', 'HH_HAVING'], 'I goes with have.'],
    ['Which sentence about Mama is right?', 'Mama has a phone.', ['Mama have a phone.', 'HH_SHE_HAVE'], ['Mama is with a phone.', 'HH_WITH'], 'Mama is she: has.'],
    ['Which sentence about my family is right?', 'I have a big family.', ['I am having a big family.', 'HH_HAVING'], ['I has a big family.', 'HH_I_HAS'], 'I goes with have.'],
    ['Which sentence about the goat is right?', 'The goat has a kid.', ['The goat have a kid.', 'HH_SHE_HAVE'], ['The goat is with a kid.', 'HH_WITH'], 'The goat is it: has.'],
  ], gap: [
    ['Amina ___ a doll.', 'has', ['have', 'HH_SHE_HAVE'], ['is with', 'HH_WITH'], 'Amina is she: has.'],
    ['I ___ a brother.', 'have', ['has', 'HH_I_HAS'], ['am having', 'HH_HAVING'], 'I goes with have.'],
    ['I ___ two sisters.', 'have', ['am having', 'HH_HAVING'], ['has', 'HH_I_HAS'], 'I goes with have.'],
    ['Juma ___ a pencil.', 'has', ['is with', 'HH_WITH'], ['have', 'HH_SHE_HAVE'], 'Juma is he: has.'],
    ['You ___ a red bag.', 'have', ['has', 'HH_I_HAS'], ['are with', 'HH_WITH'], 'You goes with have.'],
    ['The cat ___ a long tail.', 'has', ['have', 'HH_SHE_HAVE'], ['is with', 'HH_WITH'], 'The cat is it: has.'],
  ] }),

  ...S('object-pronouns', 'OBJECT_PRONOUNS_SG', { h: ['The word comes after a doing word.', 'After a doing word: me, him, her. Not I, he, she.'], ask: [
    ['Which sentence about the ball is right?', 'Give me the ball.', ['Give I the ball.', 'OP_I_ME'], ['Give my the ball.', 'OP_I_ME'], 'After give we say me.'],
    ['Which sentence about Baba is right?', 'I called him.', ['I called he.', 'OP_HE_HIM'], ['I called her.', 'OP_HIM_HER'], 'Baba is a man: him.'],
    ['Which sentence about Grandma is right?', 'I love her.', ['I love she.', 'OP_SHE_HER'], ['I love him.', 'OP_HIM_HER'], 'Grandma is a woman: her.'],
    ['Which sentence about my brother is right?', 'I play with him.', ['I play with he.', 'OP_HE_HIM'], ['I play with her.', 'OP_HIM_HER'], 'My brother is a boy: him.'],
    ['Which sentence about my friend Wanjiru is right?', 'I wave to her.', ['I wave to she.', 'OP_SHE_HER'], ['I wave to him.', 'OP_HIM_HER'], 'Wanjiru is a girl: her.'],
  ], gap: [
    ['Give ___ the ball, please.', 'me', ['I', 'OP_I_ME'], ['my', 'OP_I_ME'], 'After give we say me.'],
    ['Mama called Juma. Mama called ___.', 'him', ['he', 'OP_HE_HIM'], ['her', 'OP_HIM_HER'], 'Juma is a boy: him.'],
    ['I love my sister. I hug ___.', 'her', ['him', 'OP_HIM_HER'], ['she', 'OP_SHE_HER'], 'My sister is a girl: her.'],
    ['Amina fell. I helped ___.', 'her', ['she', 'OP_SHE_HER'], ['him', 'OP_HIM_HER'], 'Amina is a girl: her.'],
    ['Baba is tall. I see ___.', 'him', ['he', 'OP_HE_HIM'], ['her', 'OP_HIM_HER'], 'Baba is a man: him.'],
    ['Please help ___ with my bag.', 'me', ['I', 'OP_I_ME'], ['mine', 'OP_I_ME'], 'After help we say me.'],
  ] }),

  ...S('plurals', 'PLURAL_S_ES', { h: ['Is it one or more than one?', 'Add -s for more than one. Add -es after s, x, ch and sh.'], ask: [
    ['One cup, two ...', 'cups', ['cupes', 'PL_ES_ALL'], ['cup', 'PL_NUMBER_NO_S'], 'Cup takes -s: cups.'],
    ['One box, two ...', 'boxes', ['boxs', 'PL_S_FOR_ES'], ['box', 'PL_NUMBER_NO_S'], 'Box ends in x, so it takes -es.'],
    ['One bus, two ...', 'buses', ['buss', 'PL_S_FOR_ES'], ['bus', 'PL_NUMBER_NO_S'], 'Bus ends in s, so it takes -es.'],
    ['One hen, three ...', 'hens', ['henes', 'PL_ES_ALL'], ['hen', 'PL_NUMBER_NO_S'], 'Hen takes -s: hens.'],
    ['Many cats, but only one ...', 'cat', ['cats', 'PL_A_CUPS'], ['cates', 'PL_ES_ALL'], 'One is cat, with no -s.'],
    ['One dish, two ...', 'dishes', ['dishs', 'PL_S_FOR_ES'], ['dish', 'PL_NUMBER_NO_S'], 'Dish ends in sh, so it takes -es.'],
  ], gap: [
    ['I have two ___. (box)', 'boxes', ['boxs', 'PL_S_FOR_ES'], ['box', 'PL_NUMBER_NO_S'], 'Two boxes, with -es.'],
    ['I have two ___. (cup)', 'cups', ['cup', 'PL_NUMBER_NO_S'], ['cupes', 'PL_ES_ALL'], 'Two cups, with -s.'],
    ['I want a ___. (cup)', 'cup', ['cups', 'PL_A_CUPS'], ['cupes', 'PL_ES_ALL'], 'After a, one cup.'],
    ['Mama washed three ___. (dish)', 'dishes', ['dishs', 'PL_S_FOR_ES'], ['dish', 'PL_NUMBER_NO_S'], 'Three dishes, with -es.'],
    ['We saw two ___. (bus)', 'buses', ['buss', 'PL_S_FOR_ES'], ['bus', 'PL_NUMBER_NO_S'], 'Two buses, with -es.'],
    ['Juma has a ___. (book)', 'book', ['books', 'PL_A_CUPS'], ['bookes', 'PL_ES_ALL'], 'After a, one book.'],
  ] }),

  ...S('present-simple', 'PRESENT_SIMPLE', { h: ['It happens every day.', 'He and she take -s or -es: Mama fetches. I and we take the plain word: I brush.'], ask: [
    ['Which sentence about Mama is right?', 'Mama sweeps every day.', ['Mama sweep every day.', 'PS_HE_NO_S'], ['Mama is sweeping every day.', 'PS_ING_ROUTINE'], 'Mama is she: sweeps.'],
    ['Which sentence about me is right?', 'I wash my face every day.', ['I washes my face every day.', 'PS_I_S'], ['I am washing my face every day.', 'PS_ING_ROUTINE'], 'I takes the plain word: wash.'],
    ['Which sentence about Juma is right?', 'Juma goes to school.', ['Juma go to school.', 'PS_HE_NO_S'], ['Juma gos to school.', 'PS_ES_SPELL'], 'Juma is he: goes, with -es.'],
    ['Which sentence about the baby is right?', 'The baby sleeps a lot.', ['The baby sleep a lot.', 'PS_HE_NO_S'], ['The baby is sleep a lot.', 'PS_ING_ROUTINE'], 'The baby is it: sleeps.'],
    ['Which sentence about Amina is right?', 'Amina catches the ball.', ['Amina catchs the ball.', 'PS_ES_SPELL'], ['Amina catch the ball.', 'PS_HE_NO_S'], 'Catch ends in ch, so it takes -es.'],
  ], gap: [
    ['Every day Mama ___ water. (fetch)', 'fetches', ['fetch', 'PS_HE_NO_S'], ['fetchs', 'PS_ES_SPELL'], 'Mama is she, and fetch takes -es.'],
    ['I ___ my teeth every morning. (brush)', 'brush', ['brushes', 'PS_I_S'], ['am brushing', 'PS_ING_ROUTINE'], 'I takes the plain word.'],
    ['Every day I ___ to school. (go)', 'go', ['am going', 'PS_ING_ROUTINE'], ['goes', 'PS_I_S'], 'Every day, I go.'],
    ['She ___ the dishes. (wash)', 'washes', ['washs', 'PS_ES_SPELL'], ['wash', 'PS_HE_NO_S'], 'She washes, with -es.'],
    ['Juma ___ up at six. (wake)', 'wakes', ['wake', 'PS_HE_NO_S'], ['is waking', 'PS_ING_ROUTINE'], 'Juma is he: wakes.'],
    ['Baba ___ the cows every day. (milk)', 'milks', ['milk', 'PS_HE_NO_S'], ['is milking', 'PS_ING_ROUTINE'], 'Baba is he: milks.'],
  ] }),

  ...S('present-continuous', 'PRESENT_CONTINUOUS', { h: ['It is happening now.', 'Use am, is or are with an -ing word: I am writing.'], ask: [
    ['Which sentence about the dog is right?', 'The dog is running.', ['The dog running.', 'PC_NO_BE'], ['The dog is run.', 'PC_NO_ING'], 'Is and -ing: is running.'],
    ['Which sentence about the rain is right?', 'It is raining.', ['It raining.', 'PC_NO_BE'], ['It am raining.', 'PC_WRONG_BE'], 'It goes with is.'],
    ['Which sentence about me is right?', 'I am reading.', ['I reading.', 'PC_NO_BE'], ['I is reading.', 'PC_WRONG_BE'], 'I goes with am.'],
    ['Which sentence about the girls is right?', 'The girls are dancing.', ['The girls dancing.', 'PC_NO_BE'], ['The girls are danceing.', 'PC_SPELL'], 'Dance drops the e: dancing.'],
    ['Which sentence about Baba is right?', 'Baba is digging.', ['Baba digging.', 'PC_NO_BE'], ['Baba is diging.', 'PC_SPELL'], 'Dig doubles the g: digging.'],
  ], gap: [
    ['Look! The dog ___ running.', 'is', ['am', 'PC_WRONG_BE'], ['are', 'PC_WRONG_BE'], 'The dog goes with is.'],
    ['She is ___ now. (cook)', 'cooking', ['cook', 'PC_NO_ING'], ['cooks', 'PC_NO_ING'], 'Is needs the -ing word.'],
    ['He is ___ fast. (run)', 'running', ['runing', 'PC_SPELL'], ['run', 'PC_NO_ING'], 'Run doubles the n: running.'],
    ['I ___ writing.', 'am', ['is', 'PC_WRONG_BE'], ['are', 'PC_WRONG_BE'], 'I goes with am.'],
    ['The children ___ playing.', 'are', ['is', 'PC_WRONG_BE'], ['am', 'PC_WRONG_BE'], 'Children are many: are.'],
    ['It is ___ now. (rain)', 'raining', ['rain', 'PC_NO_ING'], ['rainning', 'PC_SPELL'], 'Is needs the -ing word: raining.'],
  ] }),

  ...S('past-ed', 'PAST_ED', { h: ['It happened yesterday.', 'Add -ed: play, played. Go is different: went.'], ask: [
    ['Which sentence about yesterday is right?', 'Yesterday I washed my hands.', ['Yesterday I wash my hands.', 'PA_NO_ED'], ['Yesterday I did washed my hands.', 'PA_DID_ED'], 'Yesterday needs -ed: washed.'],
    ['Which sentence about the shop is right?', 'We went to the shop.', ['We goed to the shop.', 'PA_GOED'], ['We did went to the shop.', 'PA_DID_ED'], 'Go becomes went.'],
    ['Which word is spelt right?', 'jumped', ['jumpt', 'PA_SPELL'], ['jumpd', 'PA_SPELL'], 'We write -ed: jumped.'],
    ['Which sentence about the game is right?', 'We played a game yesterday.', ['We play a game yesterday.', 'PA_NO_ED'], ['We playd a game yesterday.', 'PA_SPELL'], 'Yesterday needs -ed: played.'],
    ['Which sentence about Amina is right?', 'Amina cleaned her shoes.', ['Amina cleant her shoes.', 'PA_SPELL'], ['Amina did cleaned her shoes.', 'PA_DID_ED'], 'We write -ed: cleaned.'],
  ], gap: [
    ['Yesterday I ___ football. (play)', 'played', ['play', 'PA_NO_ED'], ['did played', 'PA_DID_ED'], 'Yesterday needs -ed.'],
    ['Yesterday I ___ my hands. (wash)', 'washed', ['did washed', 'PA_DID_ED'], ['washt', 'PA_SPELL'], 'Wash becomes washed.'],
    ['Yesterday we ___ to the shop. (go)', 'went', ['goed', 'PA_GOED'], ['go', 'PA_NO_ED'], 'Go becomes went.'],
    ['Last night Mama ___ the baby. (help)', 'helped', ['helpt', 'PA_SPELL'], ['help', 'PA_NO_ED'], 'Help becomes helped.'],
    ['Yesterday it ___ a lot. (rain)', 'rained', ['rain', 'PA_NO_ED'], ['did rained', 'PA_DID_ED'], 'Rain becomes rained.'],
    ['Yesterday Juma ___ his teeth. (brush)', 'brushed', ['brusht', 'PA_SPELL'], ['brush', 'PA_NO_ED'], 'Brush becomes brushed.'],
  ] }),

  ...S('this-that', 'DEMONSTRATIVES', { h: ['Is it near or far? One or many?', 'This: one, near. These: many, near. That: one, far. Those: many, far.'], ask: [
    ['You point to your two eyes. What do you say?', 'These are my eyes.', ['This are my eyes.', 'DM_THIS_MANY'], ['Them are my eyes.', 'DM_THEM'], 'Two eyes, near: these.'],
    ['You point to a tree far away. What do you say?', 'That is a tree.', ['This is a tree.', 'DM_NEAR_FAR'], ['These is a tree.', 'DM_THESE_ONE'], 'One tree, far: that.'],
    ['You touch your mouth. What do you say?', 'This is my mouth.', ['These is my mouth.', 'DM_THESE_ONE'], ['That is my mouth.', 'DM_NEAR_FAR'], 'One mouth, near: this.'],
    ['You point to birds far away. What do you say?', 'Those are birds.', ['These are birds.', 'DM_NEAR_FAR'], ['Them are birds.', 'DM_THEM'], 'Many birds, far: those.'],
    ['You hold two books. What do you say?', 'These are my books.', ['This are my books.', 'DM_THIS_MANY'], ['That are my books.', 'DM_THIS_MANY'], 'Two books, near: these.'],
  ], gap: [
    ['___ are my shoes. They are on my feet.', 'These', ['This', 'DM_THIS_MANY'], ['Them', 'DM_THEM'], 'Many shoes, near: these.'],
    ['___ is a bird on that far tree.', 'That', ['This', 'DM_NEAR_FAR'], ['These', 'DM_THESE_ONE'], 'One bird, far: that.'],
    ['___ is my nose.', 'This', ['These', 'DM_THESE_ONE'], ['Those', 'DM_THESE_ONE'], 'One nose, near: this.'],
    ['Look at ___ cows over there.', 'those', ['them', 'DM_THEM'], ['this', 'DM_THIS_MANY'], 'Many cows, far: those.'],
    ['___ are my hands.', 'These', ['This', 'DM_THIS_MANY'], ['That', 'DM_THIS_MANY'], 'Two hands, near: these.'],
    ['Can you see ___ goats far away?', 'those', ['these', 'DM_NEAR_FAR'], ['them', 'DM_THEM'], 'Many goats, far: those.'],
  ] }),

  ...S('nouns', 'NOUNS', { h: ['A naming word names a person, a thing or a place.', 'Special names like Wanjiru and Nakuru start with a capital letter.'], ask: [
    ['Which word names a thing?', 'ball', ['run', 'NN_ACTION'], ['big', 'NN_ACTION'], 'Ball names a thing.'],
    ['Which word names a place?', 'school', ['jump', 'NN_ACTION'], ['eat', 'NN_ACTION'], 'School names a place.'],
    ['Which word names a person?', 'girl', ['sing', 'NN_ACTION'], ['sit', 'NN_ACTION'], 'Girl names a person.'],
    ['Is "market" a naming word?', 'yes, it names a place', ['no', 'NN_PEOPLE_ONLY'], ['no, only people have names', 'NN_PEOPLE_ONLY'], 'A place has a name too.'],
    ['Which sentence about Juma is written right?', 'Juma lives in Nakuru.', ['juma lives in nakuru.', 'NN_PROPER_SMALL'], ['Juma Lives in Nakuru.', 'NN_COMMON_CAPITAL'], 'Juma and Nakuru are special names.'],
    ['Which sentence about my dog is written right?', 'I have a dog.', ['I have a Dog.', 'NN_COMMON_CAPITAL'], ['I Have a dog.', 'NN_COMMON_CAPITAL'], 'Dog is not a special name.'],
  ], gap: [
    ['My friend ___ is kind.', 'Wanjiru', ['wanjiru', 'NN_PROPER_SMALL'], ['runs', 'NN_ACTION'], 'Wanjiru is a special name: capital W.'],
    ['We live in ___.', 'Kisumu', ['kisumu', 'NN_PROPER_SMALL'], ['eat', 'NN_ACTION'], 'Kisumu is a special name: capital K.'],
    ['I have a ___.', 'cat', ['Cat', 'NN_COMMON_CAPITAL'], ['jump', 'NN_ACTION'], 'Cat is not a special name.'],
    ['The ___ is big.', 'house', ['House', 'NN_COMMON_CAPITAL'], ['sing', 'NN_ACTION'], 'House is not a special name.'],
    ['Our teacher is ___.', 'Mr Otieno', ['mr otieno', 'NN_PROPER_SMALL'], ['walk', 'NN_ACTION'], 'Mr Otieno is a special name.'],
    ['We go to ___ every day.', 'school', ['School', 'NN_COMMON_CAPITAL'], ['sleep', 'NN_ACTION'], 'School is not a special name here.'],
  ] }),

  ...S('prepositions', 'PREPOSITIONS', { h: ['Where is it?', 'On is on top. In is inside. Behind is at the back. Between needs two things.'], ask: [
    ['A boy hides at the back of a tree. Where is he?', 'behind the tree', ['under the tree', 'PP_UNDER_BEHIND'], ['in the tree', 'PP_IN_ON'], 'At the back is behind.'],
    ['A cat sits next to one chair. Where is the cat?', 'beside the chair', ['between the chair', 'PP_BETWEEN_ONE'], ['in the chair', 'PP_IN_ON'], 'Next to one thing is beside.'],
    ['A plate is on top of the table. Where is the plate?', 'on the table', ['in the table', 'PP_IN_ON'], ['under the table', 'PP_UNDER_BEHIND'], 'On top is on.'],
    ['A girl sits with Ali on one side and Juma on the other. Where is she?', 'between Ali and Juma', ['behind Ali and Juma', 'PP_UNDER_BEHIND'], ['in Ali and Juma', 'PP_IN_ON'], 'In the middle of two is between.'],
    ['It is raining hard. Where should children play?', 'inside', ['outside', 'PP_IN_INSIDE'], ['on the roof', 'PP_IN_ON'], 'In the rain we play inside.'],
  ], gap: [
    ['It is raining. Let us play ___.', 'inside', ['outside', 'PP_IN_INSIDE'], ['on', 'PP_IN_ON'], 'In the rain we play inside.'],
    ['Juma is first in the line. Stand ___ him.', 'behind', ['under', 'PP_UNDER_BEHIND'], ['in', 'PP_IN_ON'], 'Juma is at the front, so you stand behind him.'],
    ['The fish swim ___ the water.', 'in', ['on', 'PP_IN_ON'], ['behind', 'PP_UNDER_BEHIND'], 'Fish swim in water.'],
    ['The ball rolled ___ the bed. I cannot see it.', 'under', ['on', 'PP_IN_ON'], ['between', 'PP_BETWEEN_ONE'], 'Below the bed is under.'],
    ['Juma sits ___ Amina and Otieno.', 'between', ['behind', 'PP_UNDER_BEHIND'], ['in', 'PP_IN_ON'], 'In the middle of two is between.'],
    ['The sun is out and it is dry. Let us play ___.', 'outside', ['inside', 'PP_IN_INSIDE'], ['between', 'PP_BETWEEN_ONE'], 'On a dry day we can play outside.'],
  ] }),

  ...S('adjectives', 'ADJECTIVES', { h: ['A describing word tells what something is like.', 'It comes before the thing: a red ball. It has no -s.'], ask: [
    ['Which word describes?', 'tall', ['jump', 'AJ_ACTION'], ['run', 'AJ_ACTION'], 'Tall tells what someone is like.'],
    ['Which words are in the right order?', 'a red ball', ['a ball red', 'AJ_AFTER'], ['ball a red', 'AJ_AFTER'], 'Red comes before ball.'],
    ['An elephant is very ...', 'big', ['small', 'AJ_OPPOSITE'], ['run', 'AJ_ACTION'], 'An elephant is big.'],
    ['Which words are right?', 'two red balls', ['two reds balls', 'AJ_PLURAL'], ['two balls red', 'AJ_AFTER'], 'Red has no -s.'],
    ['A mouse is very ...', 'small', ['big', 'AJ_OPPOSITE'], ['sing', 'AJ_ACTION'], 'A mouse is small.'],
    ['Which word describes the chief?', 'kind', ['talk', 'AJ_ACTION'], ['walk', 'AJ_ACTION'], 'Kind tells what he is like.'],
  ], gap: [
    ['The chief is a ___ man.', 'tall', ['talls', 'AJ_PLURAL'], ['walk', 'AJ_ACTION'], 'Tall describes the man.'],
    ['We sweep to keep the market ___.', 'clean', ['dirty', 'AJ_OPPOSITE'], ['run', 'AJ_ACTION'], 'Sweeping makes it clean.'],
    ['I have two ___ shoes.', 'black', ['blacks', 'AJ_PLURAL'], ['jump', 'AJ_ACTION'], 'Black has no -s.'],
    ['A giraffe has a ___ neck.', 'long', ['short', 'AJ_OPPOSITE'], ['longs', 'AJ_PLURAL'], 'A giraffe has a long neck.'],
    ['The sun is ___ today.', 'hot', ['cold', 'AJ_OPPOSITE'], ['sit', 'AJ_ACTION'], 'The sun is hot.'],
    ['Mama bought three ___ mangoes.', 'sweet', ['sweets', 'AJ_PLURAL'], ['eat', 'AJ_ACTION'], 'Sweet has no -s.'],
  ] }),

  ...S('possessives', 'POSSESSIVES', { h: ['Who does it belong to?', 'My, our, his, her, their, its. Not me, us or they.'], ask: [
    ['Which sentence about Amina is right?', 'Amina has her book.', ['Amina has his book.', 'PO_HIS_HER'], ['Amina has she book.', 'PO_ME'], 'Amina is a girl: her.'],
    ['Which sentence about me is right?', 'This is my cup.', ['This is me cup.', 'PO_ME'], ['This is I cup.', 'PO_ME'], 'It is mine: my cup.'],
    ['Which sentence about our school is right?', 'This is our school.', ['This is us school.', 'PO_US'], ['This is we school.', 'PO_US'], 'It belongs to us: our school.'],
    ['Which sentence about the twins is right?', 'That is their goat.', ['That is they goat.', 'PO_THEY'], ['That is them goat.', 'PO_THEY'], 'It belongs to them: their goat.'],
    ['Which sentence about Otieno is right?', 'Otieno lost his pen.', ['Otieno lost her pen.', 'PO_HIS_HER'], ['Otieno lost he pen.', 'PO_ME'], 'Otieno is a boy: his.'],
  ], gap: [
    ['Amina has a pen. It is ___ pen.', 'her', ['his', 'PO_HIS_HER'], ['she', 'PO_ME'], 'Amina is a girl: her.'],
    ['This is ___ bag. I carry it.', 'my', ['me', 'PO_ME'], ['I', 'PO_ME'], 'It is mine: my bag.'],
    ['This is ___ classroom. We learn here.', 'our', ['us', 'PO_US'], ['we', 'PO_US'], 'It belongs to us: our.'],
    ['That is ___ house. They live there.', 'their', ['they', 'PO_THEY'], ['them', 'PO_THEY'], 'It belongs to them: their.'],
    ['Juma has a cup. It is ___ cup.', 'his', ['her', 'PO_HIS_HER'], ['he', 'PO_ME'], 'Juma is a boy: his.'],
    ['The dog wags ___ tail.', 'its', ['it', 'PO_ME'], ['they', 'PO_THEY'], 'It belongs to the dog: its.'],
  ] }),

  ...S('yes-no', 'YES_NO_QUESTIONS', { h: ['Answer with the same helping word: can, may or will.', 'Can you? Yes, I can. Will you? Yes, I will. After can, the plain word.'], ask: [
    ['"Can you ride a bicycle?" Which is the best answer?', 'Yes, I can.', ['Yes.', 'YN_ONE_WORD'], ['Yes, I will.', 'YN_WRONG_HELPER'], 'Can you? Yes, I can.'],
    ['"Will you come tomorrow?" Which is the best answer?', 'Yes, I will.', ['Yes, I can.', 'YN_WRONG_HELPER'], ['Yes.', 'YN_ONE_WORD'], 'Will you? Yes, I will.'],
    ['"May I go out?" What does the teacher say?', 'Yes, you may.', ['Yes, you will.', 'YN_WRONG_HELPER'], ['Yes.', 'YN_ONE_WORD'], 'May I? Yes, you may.'],
    ['Ask your friend if she can swim. What do you say?', 'Can you swim?', ['You can swim?', 'YN_ORDER'], ['Can you swimming?', 'YN_CAN_ING'], 'Can comes first in the question.'],
    ['"Will it rain today?" Which is the best answer?', 'No, it will not.', ['No.', 'YN_ONE_WORD'], ['No, it cannot.', 'YN_WRONG_HELPER'], 'Will it? No, it will not.'],
    ['Ask Mama if you may play. What do you say?', 'May I play?', ['I may play?', 'YN_ORDER'], ['May I playing?', 'YN_CAN_ING'], 'May comes first in the question.'],
  ], gap: [
    ['Can you ___ here? (come)', 'come', ['coming', 'YN_CAN_ING'], ['comes', 'YN_CAN_ING'], 'After can, the plain word: come.'],
    ['Will you ___ me? (help)', 'help', ['helping', 'YN_CAN_ING'], ['helps', 'YN_CAN_ING'], 'After will, the plain word: help.'],
    ['"Can you sing?" "Yes, I ___."', 'can', ['will', 'YN_WRONG_HELPER'], ['may', 'YN_WRONG_HELPER'], 'Can you? Yes, I can.'],
    ['"Will you eat?" "Yes, I ___."', 'will', ['can', 'YN_WRONG_HELPER'], ['may', 'YN_WRONG_HELPER'], 'Will you? Yes, I will.'],
    ['May I ___ the phone? (use)', 'use', ['using', 'YN_CAN_ING'], ['uses', 'YN_CAN_ING'], 'After may, the plain word: use.'],
    ['"May I sit?" "Yes, you ___."', 'may', ['will', 'YN_WRONG_HELPER'], ['are', 'YN_WRONG_HELPER'], 'May I? Yes, you may.'],
  ] }),

  ...S('place-words', 'ADVERBS_PLACE', { h: ['Where is it, or where does it go?', 'Here is near me, there is away. Up goes to the sky, down to the ground.'], ask: [
    ['Your friend is next to you. Which word tells where she is?', 'here', ['there', 'AP_HERE_THERE'], ['far', 'AP_NEAR_FAR'], 'Next to me is here.'],
    ['The rain is falling. Where do we stay dry?', 'inside', ['outside', 'AP_INSIDE_OUTSIDE'], ['up', 'AP_UP_DOWN'], 'We stay dry inside.'],
    ['A ball goes from the ground to the sky. Which way does it go?', 'up', ['down', 'AP_UP_DOWN'], ['inside', 'AP_INSIDE_OUTSIDE'], 'To the sky is up.'],
    ['Grandma lives in another town. Is she near or far?', 'far', ['near', 'AP_NEAR_FAR'], ['here', 'AP_HERE_THERE'], 'Another town is far.'],
    ['The children play on the field, not in the class. Where are they?', 'outside', ['inside', 'AP_INSIDE_OUTSIDE'], ['down', 'AP_UP_DOWN'], 'The field is outside.'],
  ], gap: [
    ['Come ___ and sit by me.', 'here', ['there', 'AP_HERE_THERE'], ['up', 'AP_UP_DOWN'], 'By me is here.'],
    ['The goats sleep ___ the shed at night.', 'inside', ['outside', 'AP_INSIDE_OUTSIDE'], ['up', 'AP_UP_DOWN'], 'At night goats sleep inside.'],
    ['The cat climbed ___ to the top of the tree.', 'up', ['down', 'AP_UP_DOWN'], ['here', 'AP_HERE_THERE'], 'We climb up a tree.'],
    ['The shop is ___. We walk for one hour.', 'far', ['near', 'AP_NEAR_FAR'], ['here', 'AP_HERE_THERE'], 'One hour of walking is far.'],
    ['The shop is ___. We walk for one minute.', 'near', ['far', 'AP_NEAR_FAR'], ['up', 'AP_UP_DOWN'], 'One minute of walking is near.'],
    ['The ball fell ___ from the roof.', 'down', ['up', 'AP_UP_DOWN'], ['near', 'AP_NEAR_FAR'], 'Falling goes down.'],
  ] }),

  ...S('surprise-words', 'SURPRISE_WORDS', { h: ['Is the person surprised?', 'Oh and Wow show surprise. Put ! after them.'], ask: [
    ['Your aunt visits and you did not know. What do you say?', '"Oh!"', ['"Oh no!"', 'SU_SAD'], ['"Ouch!"', 'SU_OUCH'], 'A happy surprise: Oh!'],
    ['You see a big elephant. What do you say in English?', '"Wow!"', ['"Kumbe!"', 'SU_HOME_WORD'], ['"Ouch!"', 'SU_OUCH'], 'In English we say Wow!'],
    ['You see a rainbow. What do you say?', '"Wow!"', ['"Ouch!"', 'SU_OUCH'], ['"Oh no!"', 'SU_SAD'], 'A rainbow is a nice surprise: Wow!'],
    ['Which words about the cake are written right?', 'Wow! A big cake!', ['Wow a big cake.', 'SU_NO_MARK'], ['Ouch! A big cake!', 'SU_OUCH'], 'Wow needs ! after it.'],
    ['Which words about the gift are written right?', 'Oh! A new bag!', ['Oh a new bag.', 'SU_NO_MARK'], ['Oh no! A new bag!', 'SU_SAD'], 'Oh needs ! after it.'],
    ['Baba comes home early with sweets. What do you say?', '"Wow!"', ['"Kumbe!"', 'SU_HOME_WORD'], ['"Oh no!"', 'SU_SAD'], 'A happy surprise: Wow!'],
  ], gap: [
    ['"___ A big fish!" said Kip.', 'Wow!', ['Ouch!', 'SU_OUCH'], ['Kumbe!', 'SU_HOME_WORD'], 'Kip is surprised: Wow!'],
    ['"___ You are here!" said Mama.', 'Oh!', ['Oh no!', 'SU_SAD'], ['Ouch!', 'SU_OUCH'], 'Mama is surprised: Oh!'],
    ['"___ What a tall tree!" said Amina.', 'Wow!', ['Kumbe!', 'SU_HOME_WORD'], ['Alas!', 'SU_SAD'], 'Amina is surprised: Wow!'],
    ['"___ The tap has water today!" said Juma.', 'Oh!', ['Ouch!', 'SU_OUCH'], ['Alas!', 'SU_SAD'], 'Juma is surprised: Oh!'],
    ['"___ So many birds!" said Grandpa.', 'Wow!', ['Oh no!', 'SU_SAD'], ['Kumbe!', 'SU_HOME_WORD'], 'Grandpa is surprised: Wow!'],
  ] }),
];
