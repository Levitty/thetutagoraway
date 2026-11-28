// ============================================================================
// ENGLISH GRADE 3, B: LANGUAGE USE (verbs to be, do and have, pronouns, plurals, will and shall, but and because, quantifiers,
// opposites, prepositions, -er and -est, wh questions, adverbs, interjections). DRAFT families, written offline, no model call,
// original sentences with Kenyan names. Every wrong answer names the library misconception it reveals (curriculum/english/g3.json).
// All reviewed:false until a Kenyan English teacher signs them off.
// ============================================================================
import { S } from './english_g3_lib.js';


export const FAMILIES = [
  ...S('be', 'VERB_TO_BE', { h: ['Is it one person or more than one? Is it now or in the past?', 'I am, he is, they are. In the past: I was, we were.'], typed: true, topic: 'about yesterday and today', ask: [
    ['Which sentence about Mama is right?', 'My mother is a teacher.', ['My mother a teacher.', 'BE_DROPPED'], ['My mother are a teacher.', 'BE_CHILDREN_IS'], 'Mother is one person, so we need is.'],
    ['Which sentence about us is right?', 'We are happy today.', ['We happy today.', 'BE_DROPPED'], ['We was happy today.', 'BE_WE_WAS'], 'We goes with are today.'],
    ['Which sentence about Juma is right?', 'Juma was late yesterday.', ['Juma late yesterday.', 'BE_DROPPED'], ['Juma is late yesterday.', 'BE_TIME'], 'Yesterday is past, so Juma was late.'],
    ['Which sentence about the cups is right?', 'The cups are clean.', ['The cups clean.', 'BE_DROPPED'], ['The cups is clean.', 'BE_CHILDREN_IS'], 'Cups are more than one: are.'],
    ['Which sentence about church is right?', 'You were at church last Sunday.', ['You was at church last Sunday.', 'BE_WE_WAS'], ['You are at church last Sunday.', 'BE_TIME'], 'Last Sunday is past. You goes with were.'],
  ], gap: [
    ['The children ___ playing outside now.', 'are', ['is', 'BE_CHILDREN_IS'], ['was', 'BE_WE_WAS'], 'Children are more than one, and now is the present: are.'],
    ['Yesterday we ___ at the market.', 'were', ['was', 'BE_WE_WAS'], ['are', 'BE_TIME'], 'Yesterday is past. We goes with were.'],
    ['Yesterday I ___ sick.', 'was', ['am', 'BE_TIME'], ['is', 'BE_TIME'], 'Yesterday is past. I goes with was.'],
    ['The goats ___ in the shamba now.', 'are', ['is', 'BE_CHILDREN_IS'], ['was', 'BE_WE_WAS'], 'Goats are more than one: are.'],
    ['Last week they ___ at school.', 'were', ['was', 'BE_WE_WAS'], ['are', 'BE_TIME'], 'Last week is past. They goes with were.'],
    ['Last night the baby ___ hungry.', 'was', ['is', 'BE_TIME'], ['were', 'BE_WE_WAS'], 'Last night is past. The baby is one: was.'],
  ] }),

  ...S('do', 'VERB_TO_DO', { h: ['Who does the action? Is it now or in the past?', 'He, she and it take does. I, you, we and they take do. Did is for the past.'], typed: true, topic: 'about duties at home', gap: [
    ['Juma ___ his homework every day.', 'does', ['do', 'DO_HE_DO'], ['did', 'DO_DOES_PAST'], 'Juma is he, and every day is now: does.'],
    ['I ___ my duties after school.', 'do', ['does', 'DO_I_DOES'], ['did', 'DO_DOES_PAST'], 'I goes with do.'],
    ['Last week she ___ the cleaning.', 'did', ['does', 'DO_DOES_PAST'], ['do', 'DO_DOES_PAST'], 'Last week is past: did.'],
    ['Did you ___ the dishes?', 'wash', ['washed', 'DO_DID_ED'], ['washing', 'DO_DID_ED'], 'After did we use the plain verb: wash.'],
    ['Every morning Mama ___ the cooking.', 'does', ['do', 'DO_HE_DO'], ['did', 'DO_DOES_PAST'], 'Mama is she, and every morning is now: does.'],
    ['Did Akinyi ___ her bed?', 'make', ['made', 'DO_DID_ED'], ['makes', 'DO_DID_ED'], 'After did we use the plain verb: make.'],
    ['Every day you ___ your work well.', 'do', ['does', 'DO_I_DOES'], ['did', 'DO_DOES_PAST'], 'You goes with do.'],
  ] }),

  ...S('have', 'VERB_TO_HAVE', { h: ['Who has it? Is it now or in the past?', 'He, she and it take has. I, you, we and they take have. Had is for the past.'], typed: true, topic: 'about things people have', gap: [
    ['Akinyi ___ two sisters.', 'has', ['have', 'HV_SHE_HAVE'], ['is having', 'HV_HAVING'], 'Akinyi is she: has.'],
    ['I ___ two brothers.', 'have', ['am having', 'HV_HAVING'], ['has', 'HV_I_HAS'], 'I goes with have.'],
    ['We ___ a new teacher.', 'have', ['has', 'HV_I_HAS'], ['is having', 'HV_HAVING'], 'We goes with have.'],
    ['Yesterday Baraka ___ a cold.', 'had', ['has', 'HV_PAST'], ['have', 'HV_PAST'], 'Yesterday is past: had.'],
    ['The cat ___ a long tail.', 'has', ['have', 'HV_SHE_HAVE'], ['is having', 'HV_HAVING'], 'The cat is it: has.'],
    ['Last Sunday we ___ chapati for lunch.', 'had', ['have', 'HV_PAST'], ['has', 'HV_PAST'], 'Last Sunday is past: had.'],
    ['My father ___ a bicycle.', 'has', ['have', 'HV_SHE_HAVE'], ['is having', 'HV_HAVING'], 'My father is he: has.'],
  ] }),

  ...S('indefinite', 'INDEFINITE_PRONOUNS', { h: ['Is the sentence saying yes or no?', 'Nobody already means not one person. After not we use anybody. Somebody, anybody and nobody take is, has, knows.'], topic: 'about people', gap: [
    ['Nobody ___ to the meeting.', 'came', ['did not come', 'IN_DOUBLE_NEG'], ['were coming', 'IN_PLURAL_VERB'], 'Nobody already means no one, so we say nobody came.'],
    ['Somebody ___ knocking at the door.', 'is', ['are', 'IN_PLURAL_VERB'], ['were', 'IN_PLURAL_VERB'], 'Somebody is one person: is.'],
    ['I did not see ___ at the gate.', 'anybody', ['somebody', 'IN_ANY_SOME'], ['nobody', 'IN_DOUBLE_NEG'], 'After not we use anybody.'],
    ['___ is at the door. Please open it.', 'Somebody', ['Anybody', 'IN_ANYBODY_STATEMENT'], ['Anyone', 'IN_ANYBODY_STATEMENT'], 'One person we do not know is at the door: somebody.'],
    ['We did not meet ___ on the road.', 'anybody', ['somebody', 'IN_ANY_SOME'], ['nobody', 'IN_DOUBLE_NEG'], 'After not we use anybody.'],
    ['Nobody ___ the answer.', 'knows', ['know', 'IN_PLURAL_VERB'], ['does not know', 'IN_DOUBLE_NEG'], 'Nobody takes knows, with no not.'],
    ['Somebody ___ calling you, Wanjiru.', 'is', ['are', 'IN_PLURAL_VERB'], ['were', 'IN_PLURAL_VERB'], 'Somebody is one person: is.'],
  ] }),

  ...S('plurals', 'IRREGULAR_PLURALS', { h: ['Is it one or more than one?', 'Some words change inside for more than one: child, children; tooth, teeth. Sheep stays sheep.'], typed: true, topic: 'about people and animals', gap: [
    ['The ___ are playing football.', 'children', ['childs', 'PL_ADD_S'], ['childrens', 'PL_DOUBLE'], 'More than one child are children.'],
    ['The farmer has ten ___.', 'sheep', ['sheeps', 'PL_SHEEPS'], ['sheepes', 'PL_SHEEPS'], 'Sheep stays the same for more than one.'],
    ['I have a pain in one ___.', 'tooth', ['teeth', 'PL_SINGULAR_WRONG'], ['tooths', 'PL_ADD_S'], 'One is tooth. More than one are teeth.'],
    ['Three ___ are digging the road.', 'men', ['mans', 'PL_ADD_S'], ['mens', 'PL_DOUBLE'], 'More than one man are men.'],
    ['The cat caught two ___.', 'mice', ['mouses', 'PL_ADD_S'], ['mices', 'PL_DOUBLE'], 'More than one mouse are mice.'],
    ['Wash your ___ before you sleep.', 'feet', ['foots', 'PL_ADD_S'], ['feets', 'PL_DOUBLE'], 'More than one foot are feet.'],
    ['Many ___ sell vegetables at the market.', 'women', ['womans', 'PL_ADD_S'], ['womens', 'PL_DOUBLE'], 'More than one woman are women.'],
    ['Brush your ___ every morning.', 'teeth', ['tooths', 'PL_ADD_S'], ['teeths', 'PL_DOUBLE'], 'More than one tooth are teeth.'],
  ] }),

  ...S('future', 'FUTURE_WILL_SHALL', { h: ['The sentence is about tomorrow or later.', 'After will or shall we use the plain verb, with no -s, no -ed and no to.'], typed: true, topic: 'about tomorrow', gap: [
    ['Tomorrow I will ___ my grandmother.', 'visit', ['visited', 'FU_WILL_ED'], ['to visit', 'FU_WILL_TO'], 'After will we use the plain verb: visit.'],
    ['She will ___ the computer tomorrow.', 'use', ['uses', 'FU_WILL_S'], ['used', 'FU_WILL_ED'], 'After will we use the plain verb: use.'],
    ['We will ___ a phone call.', 'make', ['to make', 'FU_WILL_TO'], ['makes', 'FU_WILL_S'], 'After will we use the plain verb: make.'],
    ['He ___ come tomorrow.', 'will', ['did', 'FU_WILL_ED'], ['wills', 'FU_WILL_S'], 'Tomorrow is later: we use will.'],
    ['Next week they ___ watch the new TV.', 'will', ['did', 'FU_WILL_ED'], ['wills', 'FU_WILL_S'], 'Next week is later: we use will.'],
    ['Baraka will ___ the radio tonight.', 'mend', ['mended', 'FU_WILL_ED'], ['mends', 'FU_WILL_S'], 'After will we use the plain verb: mend.'],
    ['Next year Amina will ___ to Grade 4.', 'go', ['went', 'FU_WILL_ED'], ['goes', 'FU_WILL_S'], 'After will we use the plain verb: go.'],
  ] }),

  ...S('but-because', 'CONJ_BUT_BECAUSE', { h: ['Do the two ideas agree, pull different ways, or give a reason?', 'But joins ideas that pull different ways. Because gives the reason.'], topic: 'about everyday things', ask: [
    ['Join "I was hungry." and "I ate." with because.', 'I ate because I was hungry.', ['I was hungry because I ate.', 'CJ_REASON_SWAP'], ['I ate. Because I was hungry.', 'CJ_BECAUSE_ALONE'], 'Being hungry is the reason, so it comes after because.'],
    ['Join "We stayed inside." and "It was raining." with because.', 'We stayed inside because it was raining.', ['It was raining because we stayed inside.', 'CJ_REASON_SWAP'], ['We stayed inside. Because it was raining.', 'CJ_BECAUSE_ALONE'], 'The rain is the reason, so it comes after because.'],
    ['Join "The sun was hot." and "We played outside." with but.', 'The sun was hot but we played outside.', ['The sun was hot and we played outside.', 'CJ_AND_FOR_BUT'], ['The sun was hot because we played outside.', 'CJ_REASON_SWAP'], 'A hot sun and playing outside pull different ways: but.'],
    ['Join "Juma fell." and "The floor was wet." with because.', 'Juma fell because the floor was wet.', ['The floor was wet because Juma fell.', 'CJ_REASON_SWAP'], ['Juma fell. Because the floor was wet.', 'CJ_BECAUSE_ALONE'], 'The wet floor is the reason Juma fell.'],
    ['Join "Mama was sick." and "She went to the clinic." with because.', 'Mama went to the clinic because she was sick.', ['Mama was sick because she went to the clinic.', 'CJ_REASON_SWAP'], ['Mama went to the clinic. Because she was sick.', 'CJ_BECAUSE_ALONE'], 'Being sick is the reason she went.'],
  ], gap: [
    ['The road was busy ___ we crossed safely.', 'but', ['and', 'CJ_AND_FOR_BUT'], ['because', 'CJ_REASON_SWAP'], 'A busy road and crossing safely pull different ways: but.'],
    ['I like mangoes ___ I like oranges.', 'and', ['but', 'CJ_BUT_AGREE'], ['because', 'CJ_REASON_SWAP'], 'The two ideas agree, so we use and.'],
    ['We carried umbrellas ___ it was raining.', 'because', ['but', 'CJ_BUT_AGREE'], ['so', 'CJ_REASON_SWAP'], 'The rain is the reason: because.'],
    ['The bus was full ___ we found seats.', 'but', ['and', 'CJ_AND_FOR_BUT'], ['because', 'CJ_REASON_SWAP'], 'A full bus and finding seats pull different ways: but.'],
    ['Ali wore a helmet ___ he wanted to be safe.', 'because', ['but', 'CJ_BUT_AGREE'], ['so', 'CJ_REASON_SWAP'], 'Wanting to be safe is the reason: because.'],
    ['The water was cold ___ Neema drank it.', 'but', ['and', 'CJ_AND_FOR_BUT'], ['because', 'CJ_REASON_SWAP'], 'Cold water and drinking it pull different ways: but.'],
  ] }),

  ...S('quantifiers', 'QUANTIFIERS', { h: ['Can you count the thing: one goat, two goats? Or not: milk, water?', 'Many and a few go with things we count. Much goes with things we do not count. A lot of and some go with both.'], typed: true, topic: 'about food and animals', gap: [
    ['There are ___ goats on the farm.', 'many', ['much', 'QT_MUCH_COUNT'], ['a lot', 'QT_LOT_NO_OF'], 'We can count goats: many goats.'],
    ['The cow gives ___ milk.', 'a lot of', ['many', 'QT_MANY_UNCOUNT'], ['a few', 'QT_FEW_UNCOUNT'], 'We do not count milk: a lot of milk.'],
    ['Give the calf ___ water.', 'some', ['a few', 'QT_FEW_UNCOUNT'], ['many', 'QT_MANY_UNCOUNT'], 'We do not count water: some water.'],
    ['There is not ___ milk in the jug.', 'much', ['many', 'QT_MANY_UNCOUNT'], ['a few', 'QT_FEW_UNCOUNT'], 'We do not count milk: not much milk.'],
    ['We saw ___ cows at the river.', 'a lot of', ['a lot', 'QT_LOT_NO_OF'], ['much', 'QT_MUCH_COUNT'], 'A lot needs of after it: a lot of cows.'],
    ['Do not put ___ salt in the food.', 'much', ['many', 'QT_MANY_UNCOUNT'], ['a few', 'QT_FEW_UNCOUNT'], 'We do not count salt: much salt.'],
    ['Only ___ hens laid eggs today.', 'a few', ['much', 'QT_MUCH_COUNT'], ['a lot', 'QT_LOT_NO_OF'], 'We can count hens: a few hens.'],
  ] }),

  ...S('opposites', 'OPPOSITES', { h: ['An opposite means the other end: big and small.', 'Do not just add not or un-. Find the word that means the other end.'], typed: true, stem: 'Choose the opposite for the gap.', topic: 'about opposites', ask: [
    ['What is the opposite of big?', 'small', ['unbig', 'OP_NOT'], ['huge', 'OP_SAME'], 'Big and small are opposites.'],
    ['What is the opposite of hot?', 'cold', ['warm', 'OP_NEAR'], ['not hot', 'OP_NOT'], 'Hot and cold are opposites. Warm is only a little hot.'],
    ['What is the opposite of wild?', 'tame', ['fierce', 'OP_SAME'], ['unwild', 'OP_NOT'], 'Wild and tame are opposites.'],
    ['What is the opposite of fast?', 'slow', ['quick', 'OP_SAME'], ['unfast', 'OP_NOT'], 'Fast and slow are opposites.'],
    ['What is the opposite of tall?', 'short', ['big', 'OP_NEAR'], ['high', 'OP_SAME'], 'Tall and short are opposites.'],
    ['What is the opposite of new?', 'old', ['young', 'OP_OLD'], ['unnew', 'OP_NOT'], 'New and old are opposites. Young is the opposite of old for living things.'],
  ], gap: [
    ['The baby elephant is young. Its mother is ___.', 'old', ['new', 'OP_OLD'], ['big', 'OP_NEAR'], 'For living things, the opposite of young is old.'],
    ['A lion is wild. A dog is ___.', 'tame', ['fierce', 'OP_SAME'], ['unwild', 'OP_NOT'], 'The opposite of wild is tame.'],
    ['A cheetah is fast. A tortoise is ___.', 'slow', ['quick', 'OP_SAME'], ['unfast', 'OP_NOT'], 'The opposite of fast is slow.'],
    ['A giraffe is tall. A tortoise is ___.', 'short', ['high', 'OP_SAME'], ['untall', 'OP_NOT'], 'The opposite of tall is short.'],
    ['The tea is hot. The water from the tap is ___.', 'cold', ['warm', 'OP_NEAR'], ['unhot', 'OP_NOT'], 'The opposite of hot is cold.'],
    ['My shoes are old. My bag is ___.', 'new', ['young', 'OP_OLD'], ['unold', 'OP_NOT'], 'For things, the opposite of old is new.'],
  ] }),

  ...S('prepositions', 'PREPOSITIONS', { h: ['Where is it? On top, inside, at the back or in the middle?', 'On means touching the top. Above means higher, not touching. Between needs two things.'], topic: 'about where things are', gap: [
    ['The book is ___ the table.', 'on', ['in', 'PP_IN_ON'], ['above', 'PP_ABOVE_ON'], 'The book touches the top of the table: on.'],
    ['The cat sits ___ the chair, next to it.', 'beside', ['between', 'PP_BETWEEN_ONE'], ['in', 'PP_IN_ON'], 'Next to one thing is beside. Between needs two things.'],
    ['A boy hides ___ the tree, so we cannot see him.', 'behind', ['in front of', 'PP_BEHIND_FRONT'], ['on', 'PP_IN_ON'], 'The tree hides him, so he is behind it.'],
    ['The ball is ___ the two chairs, one on each side.', 'between', ['beside', 'PP_BETWEEN_ONE'], ['on', 'PP_IN_ON'], 'A chair on each side: between.'],
    ['The teacher stands ___ the class to teach.', 'in front of', ['behind', 'PP_BEHIND_FRONT'], ['between', 'PP_BETWEEN_ONE'], 'The class can see the teacher: in front of.'],
    ['The clothes are ___ the box, with the lid shut.', 'in', ['on', 'PP_IN_ON'], ['above', 'PP_ABOVE_ON'], 'The lid is shut, so the clothes are inside: in.'],
    ['The bird flies high ___ the trees.', 'above', ['on', 'PP_ABOVE_ON'], ['in', 'PP_IN_ON'], 'Flying higher, not touching: above.'],
  ] }),

  ...S('compare', 'COMPARE_ER_EST', { h: ['Are you comparing two things, or more than two?', 'Two things: -er and than. Three or more: the -est. Never more with -er.'], typed: true, topic: 'about people, animals and things', gap: [
    ['A giraffe is ___ than a zebra.', 'taller', ['more taller', 'CM_MORE_ER'], ['tallest', 'CM_ER_FOR_EST'], 'Two animals with than: taller.'],
    ['Akinyi is the ___ runner in the class. (fast)', 'fastest', ['faster', 'CM_ER_FOR_EST'], ['more fastest', 'CM_MORE_ER'], 'The whole class is more than two: the fastest.'],
    ['An elephant is ___ than a lion. (big)', 'bigger', ['biger', 'CM_NO_DOUBLE'], ['more bigger', 'CM_MORE_ER'], 'Big doubles the g: bigger.'],
    ['Today I am ___ than yesterday. (happy)', 'happier', ['happyer', 'CM_Y_TO_I'], ['more happier', 'CM_MORE_ER'], 'Happy changes y to i: happier.'],
    ['Juma is the ___ boy in our team. (tall)', 'tallest', ['taller', 'CM_ER_FOR_EST'], ['more tallest', 'CM_MORE_ER'], 'The whole team: the tallest.'],
    ['This bag is the ___ of all. (heavy)', 'heaviest', ['heavyest', 'CM_Y_TO_I'], ['heavier', 'CM_ER_FOR_EST'], 'Of all means more than two, and y changes to i: heaviest.'],
    ['Today is ___ than yesterday. (hot)', 'hotter', ['hoter', 'CM_NO_DOUBLE'], ['more hotter', 'CM_MORE_ER'], 'Hot doubles the t: hotter.'],
  ] }),

  ...S('possessive', 'POSSESSIVE_PRONOUNS', { h: ['Who does it belong to? Is a noun after the gap?', 'My comes before a noun: my book. Mine stands alone: it is mine. No apostrophe in yours, hers, ours or theirs.'], typed: true, topic: 'about things and who owns them', gap: [
    ['Amina lost a pencil. The pencil is ___.', 'hers', ['his', 'PO_HIS_HER'], ["her's", 'PO_APOSTROPHE'], 'Amina is a girl: hers, with no apostrophe.'],
    ['This is ___ book. I wrote my name on it.', 'my', ['mine', 'PO_MINE_NOUN'], ['me', 'PO_OBJECT_FORM'], 'Book comes after the gap, so we use my.'],
    ['Whose bag is this? It is ___.', 'mine', ['me', 'PO_OBJECT_FORM'], ['my', 'PO_MINE_NOUN'], 'No noun follows, so we use mine.'],
    ['Is this pen ___, Juma?', 'yours', ["your's", 'PO_APOSTROPHE'], ['you', 'PO_OBJECT_FORM'], 'Yours has no apostrophe.'],
    ['Otieno has a ball. The ball is ___.', 'his', ['hers', 'PO_HIS_HER'], ['him', 'PO_OBJECT_FORM'], 'Otieno is a boy: his.'],
    ['We have a goat. The goat is ___.', 'ours', ["our's", 'PO_APOSTROPHE'], ['us', 'PO_OBJECT_FORM'], 'Ours has no apostrophe.'],
    ['They have a farm. The farm is ___.', 'theirs', ["their's", 'PO_APOSTROPHE'], ['them', 'PO_OBJECT_FORM'], 'Theirs has no apostrophe.'],
  ] }),

  ...S('wh', 'WH_WHY_WHOM_HOW', { h: ['Look at the answer. Does it give a person, a reason or a way?', 'Why asks for a reason. How asks for a way. Who does the action; whom has it done to them.'], topic: 'about questions and answers', ask: [
    ['Which question to Ali is written right?', 'Why are you late?', ['Why you are late?', 'WH_NO_INVERSION'], ['Why are you late.', 'WH_NO_MARK'], 'A question puts are before you and ends with a question mark.'],
    ['Which question to Wanjiru is written right?', 'How did you save the money?', ['How you saved the money?', 'WH_NO_INVERSION'], ['How did you save the money.', 'WH_NO_MARK'], 'A question puts did before you and ends with a question mark.'],
    ['Which question to a visitor is written right?', 'Whom did you meet?', ['Whom you met?', 'WH_NO_INVERSION'], ['Whom did you meet.', 'WH_NO_MARK'], 'A question puts did before you and ends with a question mark.'],
    ['Which question to Grandpa is written right?', 'How is your grandmother?', ['How your grandmother is?', 'WH_NO_INVERSION'], ['How is your grandmother.', 'WH_NO_MARK'], 'A question puts is before your grandmother and ends with a question mark.'],
    ['Which question to the herder is written right?', 'Why did the cow run away?', ['Why the cow ran away?', 'WH_NO_INVERSION'], ['Why did the cow run away.', 'WH_NO_MARK'], 'A question puts did before the cow and ends with a question mark.'],
  ], gap: [
    ['___ came to visit you? My uncle.', 'Who', ['Whom', 'WH_WHOM_SUBJECT'], ['Why', 'WH_WRONG_WORD'], 'My uncle did the coming, so we ask who.'],
    ['___ did you travel to Mombasa? By bus.', 'How', ['Why', 'WH_WRONG_WORD'], ['Whom', 'WH_WRONG_WORD'], 'By bus is a way: how.'],
    ['___ are you late? The bus broke down.', 'Why', ['How', 'WH_WRONG_WORD'], ['Whom', 'WH_WRONG_WORD'], 'The answer is a reason: why.'],
    ['___ did you call? I called my aunt.', 'Whom', ['Why', 'WH_WRONG_WORD'], ['How', 'WH_WRONG_WORD'], 'My aunt was called: whom.'],
    ['___ did you save the money? I kept coins in a tin.', 'How', ['Whom', 'WH_WRONG_WORD'], ['Why', 'WH_WRONG_WORD'], 'Keeping coins in a tin is a way: how.'],
    ['___ is crying outside? Baby Neema.', 'Who', ['Whom', 'WH_WHOM_SUBJECT'], ['How', 'WH_WRONG_WORD'], 'Baby Neema is doing the crying: who.'],
  ] }),

  ...S('adverbs', 'ADVERBS_MANNER', { h: ['The word tells how the action is done.', 'Most words that tell how end in -ly: slowly, carefully. Good becomes well.'], typed: true, topic: 'about how people do things', ask: [
    ['Which word tells how? "The quick boy ran slowly."', 'slowly', ['quick', 'AD_NOUN'], ['boy', 'AD_NOUN'], 'Slowly tells how he ran. Quick tells about the boy.'],
    ['Which word tells how? "The tall girl sang loudly."', 'loudly', ['tall', 'AD_NOUN'], ['girl', 'AD_NOUN'], 'Loudly tells how she sang.'],
    ['Which word tells how? "The kind nurse spoke gently."', 'gently', ['kind', 'AD_NOUN'], ['nurse', 'AD_NOUN'], 'Gently tells how she spoke.'],
    ['Which word tells how? "The brave boy climbed carefully."', 'carefully', ['brave', 'AD_NOUN'], ['boy', 'AD_NOUN'], 'Carefully tells how he climbed.'],
    ['Which word tells how? "The hungry dog ate quickly."', 'quickly', ['hungry', 'AD_NOUN'], ['dog', 'AD_NOUN'], 'Quickly tells how it ate.'],
  ], gap: [
    ['Wanjiku sings ___.', 'beautifully', ['beautiful', 'AD_ADJECTIVE'], ['beautifuly', 'AD_SPELL'], 'To tell how she sings: beautifully, with double l.'],
    ['Otieno plays the drum very ___.', 'well', ['good', 'AD_GOOD'], ['goodly', 'AD_GOOD'], 'Good becomes well when it tells how.'],
    ['Carry the eggs ___.', 'carefully', ['careful', 'AD_ADJECTIVE'], ['carefuly', 'AD_SPELL'], 'To tell how we carry: carefully, with double l.'],
    ['The cheetah ran ___.', 'quickly', ['quick', 'AD_ADJECTIVE'], ['quickely', 'AD_SPELL'], 'To tell how it ran: quickly.'],
    ['The old man walked ___.', 'slowly', ['slow', 'AD_ADJECTIVE'], ['slowely', 'AD_SPELL'], 'To tell how he walked: slowly.'],
    ['Halima dances ___.', 'well', ['good', 'AD_GOOD'], ['nice', 'AD_ADJECTIVE'], 'To tell how she dances: well.'],
  ] }),

  ...S('displeasure', 'DISPLEASURE_WORDS', { h: ['How does the person feel: happy, hurt or upset?', 'Oh no, Ugh, Yuck and Alas show we are not pleased. Put ! after them.'], topic: 'about bad news', ask: [
    ['The rain spoilt our clean clothes. What did Mama say?', '"Oh no!"', ['"Hurray!"', 'DS_HAPPY_WORD'], ['"Wow!"', 'DS_HAPPY_WORD'], 'Mama is not pleased, so she says Oh no!'],
    ['The milk has gone bad and smells. What do you say?', '"Yuck!"', ['"Ouch!"', 'DS_PAIN_DISGUST'], ['"Hurray!"', 'DS_HAPPY_WORD'], 'Yuck is for something nasty. Ouch is for pain.'],
    ['Ali dropped his lunch in the mud. What does he say?', '"Oh no!"', ['"Hurray!"', 'DS_HAPPY_WORD'], ['"Wueh!"', 'DS_HOME_WORD'], 'In English we say Oh no!'],
    ['Which sentence is written right?', 'Ugh! I missed the bus.', ['Ugh I missed the bus.', 'DS_NO_MARK'], ['Hurray! I missed the bus.', 'DS_HAPPY_WORD'], 'Ugh shows we are not pleased, and it needs !'],
    ['Which sentence is written right?', 'Oh no! The cup broke.', ['Oh no The cup broke.', 'DS_NO_MARK'], ['Wueh! The cup broke.', 'DS_HOME_WORD'], 'Oh no needs ! after it.'],
    ['There is litter all over the field. What do you say?', '"Ugh!"', ['"Ouch!"', 'DS_PAIN_DISGUST'], ['"Yay!"', 'DS_HAPPY_WORD'], 'Ugh shows we do not like it.'],
  ], gap: [
    ['"___ The bread has gone bad," said Juma.', 'Yuck!', ['Ouch!', 'DS_PAIN_DISGUST'], ['Hurray!', 'DS_HAPPY_WORD'], 'Bad bread is nasty: Yuck!'],
    ['"___ I lost my savings," cried Ali.', 'Oh no!', ['Hurray!', 'DS_HAPPY_WORD'], ['Wueh!', 'DS_HOME_WORD'], 'Ali is upset: Oh no!'],
    ['"___ Someone threw litter in the river," said the teacher.', 'Ugh!', ['Yay!', 'DS_HAPPY_WORD'], ['Ouch!', 'DS_PAIN_DISGUST'], 'The teacher does not like it: Ugh!'],
    ['"___ The rain has spoilt the flowers," said Grandma.', 'Alas!', ['Hurray!', 'DS_HAPPY_WORD'], ['Aki!', 'DS_HOME_WORD'], 'Grandma is sad: Alas!'],
    ['"___ This toilet smells bad," said Neema.', 'Ugh!', ['Ouch!', 'DS_PAIN_DISGUST'], ['Wow!', 'DS_HAPPY_WORD'], 'A bad smell: Ugh!'],
  ] }),
];
