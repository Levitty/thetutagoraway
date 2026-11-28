// ============================================================================
// ENGLISH GRADE 2, B: LANGUAGE USE (was and were, pronouns, do and have, past tenses, or, numbers, these and those, gender
// pairs, prepositions, -er and -est, possessives, wh questions, time words, commands, words of joy). DRAFT families, written
// offline, no model call, original sentences with Kenyan names. Every wrong answer names the library misconception it reveals
// (curriculum/english/g2.json). All reviewed:false until a Kenyan English teacher signs them off.
// ============================================================================
import { S } from './english_g2_lib.js';

export const FAMILIES = [
  ...S('was-were', 'WAS_WERE', { h: ['Is it one or more than one? It happened in the past.', 'I, he, she and it take was. We, you, they and many things take were.'], typed: true, topic: 'about things that happened', gap: [
    ['Yesterday we ___ in the library.', 'were', ['was', 'WW_WE_WAS'], ['are', 'WW_IS_PAST'], 'We goes with were.'],
    ['Juma ___ late for school yesterday.', 'was', ['were', 'WW_I_WERE'], ['is', 'WW_IS_PAST'], 'Juma is one person: was.'],
    ['Last week the classroom ___ dirty.', 'was', ['is', 'WW_IS_PAST'], ['were', 'WW_I_WERE'], 'Last week is past, and the classroom is one: was.'],
    ['The children ___ happy at the party yesterday.', 'were', ['was', 'WW_CHILDREN_WAS'], ['is', 'WW_IS_PAST'], 'Children are many: were.'],
    ['Yesterday I ___ at home.', 'was', ['were', 'WW_I_WERE'], ['am', 'WW_IS_PAST'], 'I goes with was.'],
    ['Last Monday they ___ at the market.', 'were', ['was', 'WW_WE_WAS'], ['are', 'WW_IS_PAST'], 'They goes with were.'],
    ['Yesterday the books ___ on the desk.', 'were', ['was', 'WW_CHILDREN_WAS'], ['is', 'WW_IS_PAST'], 'Books are many: were.'],
  ] }),

  ...S('object-pronouns', 'OBJECT_PRONOUNS', { h: ['Does the word come after a doing word or after with or to?', 'After a doing word we use us and them, not we and they.'], typed: true, topic: 'about people', gap: [
    ['The teacher gave ___ sweets. (my class and me)', 'us', ['we', 'OP_WE_FOR_US'], ['they', 'OP_THEY_FOR_THEM'], 'After gave we use us.'],
    ['I saw ___ at the market. (Ali and Tom)', 'them', ['they', 'OP_THEY_FOR_THEM'], ['we', 'OP_WE_FOR_US'], 'After saw we use them.'],
    ['___ went to the field. (my friends and I)', 'We', ['Us', 'OP_US_SUBJECT'], ['Them', 'OP_US_SUBJECT'], 'We start the sentence and do the going: we.'],
    ['Come and play with ___. (my sister and me)', 'us', ['we', 'OP_WE_FOR_US'], ['they', 'OP_PREP_THEY'], 'After with we use us.'],
    ['Give ___ the books. (the girls)', 'them', ['they', 'OP_THEY_FOR_THEM'], ['we', 'OP_WE_FOR_US'], 'After give we use them.'],
    ['Mama sang to ___. (the babies)', 'them', ['they', 'OP_PREP_THEY'], ['we', 'OP_WE_FOR_US'], 'After to we use them.'],
    ['The bus took ___ to school. (Amina and I)', 'us', ['we', 'OP_WE_FOR_US'], ['they', 'OP_THEY_FOR_THEM'], 'After took we use us.'],
  ] }),

  ...S('subject-pronouns', 'SUBJECT_PRONOUNS', { h: ['Who does the action? Is it a boy, a girl, or more than one?', 'We, you and they start a sentence. Do not say the person twice.'], typed: true, topic: 'about home', ask: [
    ['Which sentence about Mama is right?', 'My mother cooks rice.', ['My mother she cooks rice.', 'SP_DOUBLE'], ['My mother he cooks rice.', 'SP_HE_SHE'], 'Say my mother once, with no she after it.'],
    ['Which sentence about Baba is right?', 'Baba fetches water.', ['Baba he fetches water.', 'SP_DOUBLE'], ['Baba she fetches water.', 'SP_HE_SHE'], 'Say Baba once, with no he after it.'],
    ['Which sentence about the twins is right?', 'The twins wash the cups.', ['The twins they wash the cups.', 'SP_DOUBLE'], ['The twins them wash the cups.', 'SP_THEM_SUBJECT'], 'Say the twins once.'],
    ['Which sentence about my brother and me is right?', 'We dig the garden.', ['Us dig the garden.', 'SP_US_SUBJECT'], ['My brother and I we dig.', 'SP_DOUBLE'], 'We starts the sentence.'],
    ['Which sentence about Akinyi is right?', 'Akinyi sweeps the compound.', ['Akinyi she sweeps the compound.', 'SP_DOUBLE'], ['Akinyi he sweeps the compound.', 'SP_HE_SHE'], 'Say Akinyi once.'],
  ], gap: [
    ['Amina is my friend. ___ sweeps the room.', 'She', ['He', 'SP_HE_SHE'], ['Them', 'SP_THEM_SUBJECT'], 'Amina is a girl: she.'],
    ['Ali and Tom are brothers. ___ wash the dishes.', 'They', ['Them', 'SP_THEM_SUBJECT'], ['Us', 'SP_US_SUBJECT'], 'Ali and Tom are two: they.'],
    ['My sister and I help. ___ sweep the house.', 'We', ['Us', 'SP_US_SUBJECT'], ['Them', 'SP_THEM_SUBJECT'], 'My sister and I: we.'],
    ['Baraka is in Grade 2. ___ feeds the hens.', 'He', ['She', 'SP_HE_SHE'], ['Them', 'SP_THEM_SUBJECT'], 'Baraka is a boy: he.'],
    ['The girls are kind. ___ help Grandma.', 'They', ['Them', 'SP_THEM_SUBJECT'], ['She', 'SP_HE_SHE'], 'The girls are many: they.'],
    ['You and Juma are tall. ___ can reach the shelf.', 'You', ['Us', 'SP_US_SUBJECT'], ['Them', 'SP_THEM_SUBJECT'], 'You and Juma: you.'],
  ] }),

  ...S('do', 'VERB_DO', { h: ['Who does it? Is it now or in the past?', 'He and she take does. I, we and they take do. Did is for the past, with a plain verb after it.'], typed: true, topic: 'about chores', gap: [
    ['Baba ___ the shopping every Saturday.', 'does', ['do', 'DO_HE_DO'], ['did', 'DO_DOES_PAST'], 'Baba is he: does.'],
    ['Did you ___ your bed?', 'make', ['made', 'DO_DID_ED'], ['makes', 'DO_DID_ED'], 'After did we use the plain verb: make.'],
    ['Yesterday she ___ the washing.', 'did', ['does', 'DO_DOES_PAST'], ['do', 'DO_DOES_PAST'], 'Yesterday is past: did.'],
    ['They ___ their homework every night.', 'do', ['does', 'DO_THEY_DOES'], ['did', 'DO_DOES_PAST'], 'They goes with do.'],
    ['Did Juma ___ the dishes?', 'wash', ['washed', 'DO_DID_ED'], ['washes', 'DO_DID_ED'], 'After did we use the plain verb: wash.'],
    ['Every day my sister ___ the dusting.', 'does', ['do', 'DO_HE_DO'], ['did', 'DO_DOES_PAST'], 'My sister is she: does.'],
    ['Every evening we ___ our chores.', 'do', ['does', 'DO_THEY_DOES'], ['did', 'DO_DOES_PAST'], 'We goes with do.'],
  ] }),

  ...S('have', 'VERB_HAVE', { h: ['Who has it? Is it now or in the past?', 'He, she and it take has. I, we and they take have. Had is for the past.'], typed: true, topic: 'about things people have', gap: [
    ['Baraka ___ a bicycle.', 'has', ['have', 'HV_HE_HAVE'], ['is having', 'HV_HAVING'], 'Baraka is he: has.'],
    ['I ___ a new pencil.', 'have', ['am having', 'HV_HAVING'], ['has', 'HV_WE_HAS'], 'I goes with have.'],
    ['Last year we ___ a cow.', 'had', ['has', 'HV_PAST'], ['have', 'HV_PAST'], 'Last year is past: had.'],
    ['We ___ a big garden.', 'have', ['has', 'HV_WE_HAS'], ['is having', 'HV_HAVING'], 'We goes with have.'],
    ['The lorry ___ six wheels.', 'has', ['have', 'HV_HE_HAVE'], ['is having', 'HV_HAVING'], 'The lorry is it: has.'],
    ['They ___ a red matatu.', 'have', ['has', 'HV_WE_HAS'], ['is having', 'HV_HAVING'], 'They goes with have.'],
    ['Yesterday Amina ___ a ride on a boda boda.', 'had', ['has', 'HV_PAST'], ['have', 'HV_PAST'], 'Yesterday is past: had.'],
  ] }),

  ...S('simple-past', 'SIMPLE_PAST', { h: ['Look for yesterday, last week or last month.', 'Most past words end in -ed. Some change: go, went; eat, ate; see, saw.'], typed: true, topic: 'about things that happened', gap: [
    ['Yesterday we ___ to Kisumu. (go)', 'went', ['goed', 'PA_GOED'], ['go', 'PA_PRESENT'], 'Go changes to went.'],
    ['Last month I ___ my grandmother. (visit)', 'visited', ['visit', 'PA_PRESENT'], ['did visited', 'PA_DID_PAST'], 'Visit takes -ed: visited.'],
    ['Yesterday the bus ___ at the gate. (stop)', 'stopped', ['stoped', 'PA_SPELL'], ['stop', 'PA_PRESENT'], 'Stop doubles the p: stopped.'],
    ['Yesterday I ___ football. (play)', 'played', ['did played', 'PA_DID_PAST'], ['play', 'PA_PRESENT'], 'Play takes -ed: played.'],
    ['Last night Juma ___ ugali. (eat)', 'ate', ['eated', 'PA_GOED'], ['eat', 'PA_PRESENT'], 'Eat changes to ate.'],
    ['Last January we ___ a rainbow. (see)', 'saw', ['seed', 'PA_GOED'], ['see', 'PA_PRESENT'], 'See changes to saw.'],
    ['Yesterday Mama ___ the baby. (carry)', 'carried', ['carryed', 'PA_SPELL'], ['carry', 'PA_PRESENT'], 'Carry changes y to i: carried.'],
  ] }),

  ...S('past-continuous', 'PAST_CONTINUOUS', { h: ['The action was going on at a time in the past.', 'Use was or were with an -ing word: I was digging, they were digging.'], topic: 'about what people were doing', ask: [
    ['Which sentence about the garden is right?', 'We were digging when it rained.', ['We digging when it rained.', 'PC_NO_BE'], ['We was digging when it rained.', 'PC_THEY_WAS'], 'We needs were before digging.'],
    ['Which sentence about Mama is right?', 'Mama was cooking at six.', ['Mama cooking at six.', 'PC_NO_BE'], ['Mama is cooking at six yesterday.', 'PC_IS_ING'], 'In the past, Mama was cooking.'],
    ['Which sentence about the boys is right?', 'The boys were playing.', ['The boys playing.', 'PC_NO_BE'], ['The boys was playing.', 'PC_THEY_WAS'], 'The boys are many: were playing.'],
    ['Which sentence about the rain is right?', 'It was raining all night.', ['It raining all night.', 'PC_NO_BE'], ['It is raining all night yesterday.', 'PC_IS_ING'], 'It needs was before raining.'],
    ['Which sentence about Juma is right?', 'Juma was swimming.', ['Juma swimming.', 'PC_NO_BE'], ['Juma was swiming.', 'PC_ING_SPELL'], 'Juma was swimming, with double m.'],
  ], gap: [
    ['Yesterday at four she ___ cooking.', 'was', ['is', 'PC_IS_ING'], ['were', 'PC_THEY_WAS'], 'Yesterday is past, and she takes was.'],
    ['They ___ watering the plants when it rained.', 'were', ['was', 'PC_THEY_WAS'], ['are', 'PC_IS_ING'], 'They takes were.'],
    ['He was ___ to school. (run)', 'running', ['runing', 'PC_ING_SPELL'], ['runnig', 'PC_ING_SPELL'], 'Run doubles the n: running.'],
    ['We ___ digging when it rained.', 'were', ['was', 'PC_THEY_WAS'], ['are', 'PC_IS_ING'], 'We takes were.'],
    ['Last night I ___ reading a book.', 'was', ['am', 'PC_IS_ING'], ['were', 'PC_THEY_WAS'], 'Last night is past, and I takes was.'],
    ['The girls were ___ in the garden. (sit)', 'sitting', ['siting', 'PC_ING_SPELL'], ['sitin', 'PC_ING_SPELL'], 'Sit doubles the t: sitting.'],
  ] }),

  ...S('or', 'CONJ_OR', { h: ['Is the sentence giving a choice?', 'Or gives a choice: choose one. Answer by choosing, not with yes.'], topic: 'about choices', ask: [
    ['"Do you go to school by bus or on foot?" Which is the best answer?', 'I go on foot.', ['Yes.', 'OR_YES'], ['By bus and on foot.', 'OR_BOTH'], 'Choose one of the two.'],
    ['"Would you like a mango or a banana?" Which is the best answer?', 'A mango, please.', ['Yes, please.', 'OR_YES'], ['A mango and a banana.', 'OR_BOTH'], 'Choose one of the two.'],
    ['"Is it Monday or Tuesday today?" Which is the best answer?', 'It is Monday.', ['Yes.', 'OR_YES'], ['Monday and Tuesday.', 'OR_BOTH'], 'Choose one of the two.'],
    ['Join "Is it hot?" and "Is it cold?" with or.', 'Is it hot or cold?', ['Or is it hot cold?', 'OR_POSITION'], ['Is it hot and cold?', 'OR_AND'], 'Or goes between the two choices.'],
    ['Join "Shall we sing?" and "Shall we dance?" with or.', 'Shall we sing or dance?', ['Or shall we sing dance?', 'OR_POSITION'], ['Shall we sing and dance?', 'OR_AND'], 'Or goes between the two choices.'],
    ['Join "Do you want rice?" and "Do you want ugali?" with or.', 'Do you want rice or ugali?', ['Or do you want rice ugali?', 'OR_POSITION'], ['Do you want rice and ugali?', 'OR_AND'], 'Or goes between the two choices.'],
  ], gap: [
    ['Do you want tea ___ milk? Choose one.', 'or', ['and', 'OR_AND'], ['but', 'OR_AND'], 'A choice of one needs or.'],
    ['Is it Monday ___ Tuesday today?', 'or', ['and', 'OR_AND'], ['so', 'OR_AND'], 'It cannot be both, so we use or.'],
    ['Shall we walk ___ take a bus?', 'or', ['and', 'OR_AND'], ['but', 'OR_AND'], 'We do one or the other: or.'],
    ['Would you like a mango ___ a banana? Choose one.', 'or', ['and', 'OR_AND'], ['so', 'OR_AND'], 'A choice needs or.'],
    ['Is your bag red ___ blue? It is one colour.', 'or', ['and', 'OR_AND'], ['but', 'OR_AND'], 'A choice of colour needs or.'],
  ] }),

  ...S('numbers', 'CARDINAL_ORDINAL', { h: ['Are you counting, or telling a place in order?', 'Counting: one, two, three. Order: first, second, third, fourth, fifth.'], typed: true, topic: 'about numbers and order', gap: [
    ['Akinyi came ___ in the race. She won. (1)', 'first', ['oneth', 'CO_ONETH'], ['one', 'CO_POSITION_TWO'], 'The winner comes first.'],
    ['May is the ___ month of the year. (5)', 'fifth', ['fiveth', 'CO_FIVETH'], ['five', 'CO_POSITION_TWO'], 'The order word for five is fifth.'],
    ['I came ___ in the race. (2)', 'second', ['twoth', 'CO_ONETH'], ['two', 'CO_POSITION_TWO'], 'The order word for two is second.'],
    ['I have ___ pencils. (2)', 'two', ['second', 'CO_ORDINAL_COUNT'], ['twoth', 'CO_ONETH'], 'We are counting pencils: two.'],
    ['March is the ___ month. (3)', 'third', ['threeth', 'CO_ONETH'], ['three', 'CO_POSITION_TWO'], 'The order word for three is third.'],
    ['We have ___ goats at home. (5)', 'five', ['fifth', 'CO_ORDINAL_COUNT'], ['fiveth', 'CO_FIVETH'], 'We are counting goats: five.'],
    ['Thursday is the ___ school day. (4)', 'fourth', ['four', 'CO_POSITION_TWO'], ['fourt', 'CO_FIVETH'], 'The order word for four is fourth.'],
  ] }),

  ...S('these-those', 'THESE_THOSE', { h: ['Are the things near you or far away? Is it one or many?', 'These: many, near. Those: many, far. The thing word ends in -s.'], typed: true, topic: 'about things near and far', gap: [
    ['___ books on my desk are new.', 'These', ['This', 'TT_THIS_PLURAL'], ['Them', 'TT_THEM'], 'Many books, near me: these.'],
    ['Look at ___ birds on the far tree.', 'those', ['these', 'TT_NEAR_FAR'], ['them', 'TT_THEM'], 'Many birds, far away: those.'],
    ['Those ___ are tall. (tree)', 'trees', ['tree', 'TT_SINGULAR_NOUN'], ['a tree', 'TT_SINGULAR_NOUN'], 'Those needs many: trees.'],
    ['Pass me ___ cups over there.', 'those', ['them', 'TT_THEM'], ['this', 'TT_THIS_PLURAL'], 'Many cups, over there: those.'],
    ['___ shoes in my hand are clean.', 'These', ['Those', 'TT_NEAR_FAR'], ['This', 'TT_THIS_PLURAL'], 'Many shoes, in my hand: these.'],
    ['These ___ are sharp. (pencil)', 'pencils', ['pencil', 'TT_SINGULAR_NOUN'], ['a pencil', 'TT_SINGULAR_NOUN'], 'These needs many: pencils.'],
    ['Can you see ___ cows across the river?', 'those', ['these', 'TT_NEAR_FAR'], ['them', 'TT_THEM'], 'Cows across the river are far: those.'],
  ] }),

  ...S('gender-pairs', 'GENDER_PAIRS', { h: ['Is it the male or the female?', 'Many pairs have two different words: cock and hen, bull and cow, uncle and aunt.'], typed: true, topic: 'about families and animals', ask: [
    ['A female chicken is a ...', 'hen', ['cock', 'GP_SWAP'], ['girl chicken', 'GP_BOY_COW'], 'A female chicken is a hen.'],
    ['A male cow is a ...', 'bull', ['boy cow', 'GP_BOY_COW'], ['cow', 'GP_SAME_WORD'], 'A male cow is a bull.'],
    ['A female lion is a ...', 'lioness', ['lion', 'GP_SAME_WORD'], ['girl lion', 'GP_BOY_COW'], 'A female lion is a lioness.'],
    ["My father's sister is my ...", 'aunt', ['uncle', 'GP_UNCLE_AUNT'], ['sister', 'GP_SAME_WORD'], 'A woman is an aunt, a man is an uncle.'],
    ['A male sheep is a ...', 'ram', ['ewe', 'GP_SWAP'], ['boy sheep', 'GP_BOY_COW'], 'A male sheep is a ram.'],
    ['The wife of a king is a ...', 'queen', ['king', 'GP_SAME_WORD'], ['prince', 'GP_SWAP'], 'The wife of a king is a queen.'],
  ], gap: [
    ['The cock crows. The ___ lays eggs.', 'hen', ['cock', 'GP_SAME_WORD'], ['boy hen', 'GP_BOY_COW'], 'The female lays eggs: hen.'],
    ['The cow gives milk. The ___ is the father of the calf.', 'bull', ['cow', 'GP_SAME_WORD'], ['boy cow', 'GP_BOY_COW'], 'The father is a bull.'],
    ["My mother's brother is my ___.", 'uncle', ['aunt', 'GP_UNCLE_AUNT'], ['sister', 'GP_SWAP'], 'A man is an uncle.'],
    ['The lion and the ___ have cubs.', 'lioness', ['lion', 'GP_SAME_WORD'], ['girl lion', 'GP_BOY_COW'], 'The mother is a lioness.'],
    ['The king sat next to his wife, the ___.', 'queen', ['king', 'GP_SAME_WORD'], ['prince', 'GP_SWAP'], 'The female is the queen.'],
    ['The ram and the ___ are the father and mother of the lamb.', 'ewe', ['ram', 'GP_SAME_WORD'], ['girl sheep', 'GP_BOY_COW'], 'The female sheep is a ewe.'],
  ] }),

  ...S('prepositions', 'PREPOSITIONS', { h: ['Where is it, or where is it going?', 'On touches, above is higher. Behind is at the back. Along goes the long way, across goes to the other side.'], topic: 'about where things are', gap: [
    ['The cup is ___ the table.', 'on', ['above', 'PP_ABOVE_ON'], ['at', 'PP_TO_AT'], 'The cup touches the table: on.'],
    ['The boy hid ___ the door.', 'behind', ['below', 'PP_BELOW_BEHIND'], ['above', 'PP_ABOVE_ON'], 'At the back of the door: behind.'],
    ['We walked ___ the river bank for an hour.', 'along', ['across', 'PP_ACROSS_ALONG'], ['at', 'PP_TO_AT'], 'Walking the long way beside the river: along.'],
    ['We are going ___ the market.', 'to', ['at', 'PP_TO_AT'], ['below', 'PP_BELOW_BEHIND'], 'Moving towards a place: to.'],
    ['The lamp hangs ___ the table.', 'above', ['on', 'PP_ABOVE_ON'], ['along', 'PP_ACROSS_ALONG'], 'The lamp is higher and does not touch: above.'],
    ['We walked ___ the road at the zebra crossing.', 'across', ['along', 'PP_ACROSS_ALONG'], ['at', 'PP_TO_AT'], 'From one side to the other: across.'],
    ['The bird flew ___ the house.', 'over', ['on', 'PP_ABOVE_ON'], ['at', 'PP_TO_AT'], 'Flying above and past it: over.'],
  ] }),

  ...S('compare', 'COMPARE_ER_EST', { h: ['Two things or more than two?', 'Two: -er than. More than two: the -est. Never more with -er.'], typed: true, topic: 'about animals, people and places', gap: [
    ['The river is ___ than the pond. (clean)', 'cleaner', ['more cleaner', 'CM_MORE_ER'], ['cleanest', 'CM_ER_FOR_EST'], 'Two things: cleaner than.'],
    ['This is the ___ tree in the forest. (tall)', 'tallest', ['taller', 'CM_ER_FOR_EST'], ['more tallest', 'CM_MORE_ER'], 'All the trees in the forest: the tallest.'],
    ['A cow is ___ than a goat. (big)', 'bigger', ['biger', 'CM_BIGER'], ['more bigger', 'CM_MORE_ER'], 'Big doubles the g: bigger.'],
    ['Ali is taller ___ Juma.', 'than', ['then', 'CM_NO_THAN'], ['that', 'CM_NO_THAN'], 'We compare two with than.'],
    ['A cheetah is ___ than a dog. (fast)', 'faster', ['more faster', 'CM_MORE_ER'], ['fastest', 'CM_ER_FOR_EST'], 'Two animals: faster than.'],
    ['Today is ___ than yesterday. (hot)', 'hotter', ['hoter', 'CM_BIGER'], ['more hotter', 'CM_MORE_ER'], 'Hot doubles the t: hotter.'],
    ['Mount Kenya is the ___ mountain in Kenya. (high)', 'highest', ['higher', 'CM_ER_FOR_EST'], ['more highest', 'CM_MORE_ER'], 'All the mountains in Kenya: the highest.'],
  ] }),

  ...S('possessive', 'POSSESSIVE_PRONOUNS', { h: ['Who does it belong to? Is a thing word after the gap?', 'My comes before a thing: my radio. Mine stands alone. No apostrophe in yours, ours or hers.'], typed: true, topic: 'about things and who owns them', gap: [
    ['That phone belongs to Mary. It is ___.', 'hers', ['his', 'PO_HIS_HERS'], ["her's", 'PO_APOSTROPHE'], 'Mary is a girl: hers.'],
    ['This is ___ radio. I listen to it.', 'my', ['mine', 'PO_MINE_NOUN'], ['mines', 'PO_MINE_NOUN'], 'Radio comes after the gap: my radio.'],
    ['Is this book ___, Ali?', 'yours', ["your's", 'PO_APOSTROPHE'], ['you', 'PO_US'], 'Yours has no apostrophe.'],
    ['This classroom belongs to us. It is ___.', 'ours', ['us', 'PO_US'], ["our's", 'PO_APOSTROPHE'], 'It belongs to us: ours.'],
    ['Juma has a new phone. The phone is ___.', 'his', ['hers', 'PO_HIS_HERS'], ['him', 'PO_US'], 'Juma is a boy: his.'],
    ['I have a computer. The computer is ___.', 'mine', ['me', 'PO_US'], ['my', 'PO_MINE_NOUN'], 'No thing word follows: mine.'],
    ['Amina has a tablet. It is ___.', 'hers', ['his', 'PO_HIS_HERS'], ['her', 'PO_US'], 'Amina is a girl: hers.'],
  ] }),

  ...S('wh', 'WH_QUESTIONS', { h: ['Look at the answer: a thing, a place, a time or a person?', 'What for a thing, where for a place, when for a time, who for a person.'], topic: 'about questions and answers', ask: [
    ['Which question about Juma is written right?', 'Where is Juma going?', ['Where Juma is going?', 'WH_ORDER'], ['Where is Juma going.', 'WH_NO_MARK'], 'Is comes before Juma, and a question ends with ?'],
    ['Which question about the drum is written right?', 'Who beat the drum?', ['Who beat the drum.', 'WH_NO_MARK'], ['Who the drum beat?', 'WH_ORDER'], 'A question ends with a question mark.'],
    ['Which question about the dance is written right?', 'When is the dance?', ['When the dance is?', 'WH_ORDER'], ['When is the dance.', 'WH_NO_MARK'], 'Is comes before the dance.'],
    ['Which question about the box is written right?', 'What is in the box?', ['What in the box is?', 'WH_ORDER'], ['What is in the box.', 'WH_NO_MARK'], 'Is comes after what.'],
    ['Which question about Grandma is written right?', 'Where does Grandma live?', ['Where Grandma lives?', 'WH_ORDER'], ['Where does Grandma live.', 'WH_NO_MARK'], 'Does comes before Grandma.'],
  ], gap: [
    ['___ is the dance? On Friday.', 'When', ['Where', 'WH_WHERE_WHEN'], ['Who', 'WH_WHO_WHAT'], 'On Friday is a time: when.'],
    ['___ is in the box? A drum.', 'What', ['Who', 'WH_WHO_WHAT'], ['When', 'WH_WHERE_WHEN'], 'A drum is a thing: what.'],
    ['___ is the market? Near the church.', 'Where', ['When', 'WH_WHERE_WHEN'], ['What', 'WH_WHO_WHAT'], 'Near the church is a place: where.'],
    ['___ beat the drum? Baraka did.', 'Who', ['What', 'WH_WHO_WHAT'], ['Where', 'WH_WHERE_WHEN'], 'Baraka is a person: who.'],
    ['___ did they sing? In the evening.', 'When', ['Where', 'WH_WHERE_WHEN'], ['Who', 'WH_WHO_WHAT'], 'In the evening is a time: when.'],
    ['___ is your teacher? Mrs Otieno.', 'Who', ['What', 'WH_WHO_WHAT'], ['Where', 'WH_WHERE_WHEN'], 'Mrs Otieno is a person: who.'],
  ] }),

  ...S('time-words', 'ADVERBS_TIME', { h: ['Is it in the past, now, or later?', 'Yesterday goes with the past, tomorrow with will. Soon means in a short time, not now.'], topic: 'about time', ask: [
    ['Which sentence about today is right?', 'Today I am helping my mother.', ['Today I helped my mother now.', 'AT_TODAY_TENSE'], ['Today I will helped my mother.', 'AT_TODAY_TENSE'], 'Now and today go with am helping.'],
    ['Which sentence about tomorrow is right?', 'Tomorrow I will visit Grandma.', ['Tomorrow I visited Grandma.', 'AT_TOMORROW_PAST'], ['Tomorrow I am visit Grandma.', 'AT_TODAY_TENSE'], 'Tomorrow goes with will.'],
    ['Which sentence about yesterday is right?', 'Yesterday we went to church.', ['Yesterday we will go to church.', 'AT_TOMORROW_PAST'], ['Tomorrow we went to church.', 'AT_TOMORROW_PAST'], 'Yesterday goes with went.'],
    ['Which sentence about Ali is right?', 'Ali came late, so he missed the bus.', ['Ali came early, so he missed the bus.', 'AT_EARLY_LATE'], ['Ali came soon, so he missed the bus.', 'AT_SOON_NOW'], 'Coming late makes us miss the bus.'],
    ['Which sentence about the rain is right?', 'The rain will stop soon.', ['The rain stopped soon tomorrow.', 'AT_TOMORROW_PAST'], ['The rain will stop yesterday.', 'AT_TOMORROW_PAST'], 'Will goes with soon, later.'],
  ], gap: [
    ['___ I helped my father.', 'Yesterday', ['Tomorrow', 'AT_TOMORROW_PAST'], ['Next week', 'AT_TOMORROW_PAST'], 'Helped is past: yesterday.'],
    ['The bus will come ___. Wait a little.', 'soon', ['now', 'AT_SOON_NOW'], ['yesterday', 'AT_TOMORROW_PAST'], 'In a short time: soon.'],
    ['School starts at eight. Ali came at nine. He was ___.', 'late', ['early', 'AT_EARLY_LATE'], ['soon', 'AT_SOON_NOW'], 'After the start time is late.'],
    ['___ I will help Mama sell eggs.', 'Tomorrow', ['Yesterday', 'AT_TOMORROW_PAST'], ['Last week', 'AT_TOMORROW_PAST'], 'Will is for later: tomorrow.'],
    ['We woke up ___ to catch the six o\'clock bus.', 'early', ['late', 'AT_EARLY_LATE'], ['soon', 'AT_SOON_NOW'], 'Before the bus goes: early.'],
    ['Look! It is raining ___.', 'now', ['soon', 'AT_SOON_NOW'], ['yesterday', 'AT_TODAY_TENSE'], 'Is raining is happening at this time: now.'],
  ] }),

  ...S('commands', 'COMMANDS', { h: ['A command tells someone what to do.', 'Start with the plain doing word: Sit down. Add please, most of all for an adult.'], topic: 'about things to do', ask: [
    ['Tell your friend to sit down. What do you say?', 'Sit down, please.', ['You sit down.', 'IM_YOU'], ['Sitting down.', 'IM_ING'], 'A command starts with the doing word.'],
    ['Tell your friend to close the door. What do you say?', 'Close the door, please.', ['Closing the door.', 'IM_ING'], ['Closes the door.', 'IM_S'], 'Start with close, with no -s or -ing.'],
    ['Ask the teacher to open the window. What do you say?', 'Please open the window.', ['Open the window.', 'IM_NO_PLEASE'], ['You open the window.', 'IM_YOU'], 'To an adult we add please.'],
    ['Tell the class to stand up. What do you say?', 'Stand up.', ['Stands up.', 'IM_S'], ['Standing up.', 'IM_ING'], 'Start with stand, with no -s.'],
    ['Which sentence is a command?', 'Wash your hands.', ['You washed your hands.', 'IM_YOU'], ['Washing hands is good.', 'IM_ING'], 'A command starts with the doing word.'],
  ], gap: [
    ['___ the door, please.', 'Close', ['Closing', 'IM_ING'], ['Closes', 'IM_S'], 'A command uses the plain doing word.'],
    ['___ your bag on the desk.', 'Put', ['Puts', 'IM_S'], ['Putting', 'IM_ING'], 'A command uses the plain doing word.'],
    ['Please ___ the window, Mwalimu.', 'open', ['opens', 'IM_S'], ['opening', 'IM_ING'], 'A command uses the plain doing word.'],
    ['___ the floor before you go.', 'Sweep', ['Sweeps', 'IM_S'], ['Sweeping', 'IM_ING'], 'A command uses the plain doing word.'],
    ['___ quietly in the library.', 'Read', ['Reads', 'IM_S'], ['Reading', 'IM_ING'], 'A command uses the plain doing word.'],
    ['Please ___ me a cup of water, Mama.', 'give', ['gives', 'IM_S'], ['giving', 'IM_ING'], 'A command uses the plain doing word.'],
  ] }),

  ...S('joy-words', 'EXCITEMENT_WORDS', { h: ['Is the person happy or excited?', 'Hurray, Wow and Yes show joy. Put ! after them.'], topic: 'about happy news', ask: [
    ['We won the dance competition! What do we shout?', '"Hurray!"', ['"Oh no!"', 'EX_SAD_WORD'], ['"Aii!"', 'EX_HOME_WORD'], 'Winning is happy: Hurray!'],
    ['Which sentence about the drum is written right?', 'Wow! What a big drum!', ['Wow what a big drum.', 'EX_NO_MARK'], ['Oh no! What a big drum!', 'EX_SAD_WORD'], 'Wow needs ! after it.'],
    ['You see a beautiful dance. What do you say in English?', '"Wow!"', ['"Aii!"', 'EX_HOME_WORD'], ['"Alas!"', 'EX_SAD_WORD'], 'In English we say Wow!'],
    ['Which two sentences about the festival are best?', 'Wow! We danced all day. Then we ate.', ['Wow! We danced. Wow! We ate.', 'EX_EVERY'], ['Wow We danced all day.', 'EX_NO_MARK'], 'One Wow is enough.'],
    ['Dad brought a new bicycle. What does Juma shout?', '"Yes!"', ['"Ouch!"', 'EX_SAD_WORD'], ['"Eish!"', 'EX_HOME_WORD'], 'Juma is excited: Yes!'],
    ['Which sentence about the party is written right?', 'Hurray! It is my birthday!', ['Hurray It is my birthday.', 'EX_NO_MARK'], ['Alas! It is my birthday!', 'EX_SAD_WORD'], 'Hurray needs ! after it.'],
  ], gap: [
    ['"___ We passed the test!" said Akinyi.', 'Hurray!', ['Oh no!', 'EX_SAD_WORD'], ['Aii!', 'EX_HOME_WORD'], 'Passing is happy: Hurray!'],
    ['"___ Look at that big elephant!" said Kip.', 'Wow!', ['Alas!', 'EX_SAD_WORD'], ['Eish!', 'EX_HOME_WORD'], 'Kip is amazed: Wow!'],
    ['"___ Grandma has come home!" shouted the children.', 'Yes!', ['Oh no!', 'EX_SAD_WORD'], ['Aii!', 'EX_HOME_WORD'], 'The children are glad: Yes!'],
    ['"___ Our team scored a goal!" said Baraka.', 'Hurray!', ['Ouch!', 'EX_SAD_WORD'], ['Eish!', 'EX_HOME_WORD'], 'A goal is happy: Hurray!'],
    ['"___ What a lovely cake!" said Mama.', 'Wow!', ['Alas!', 'EX_SAD_WORD'], ['Aii!', 'EX_HOME_WORD'], 'Mama is amazed: Wow!'],
  ] }),
];
