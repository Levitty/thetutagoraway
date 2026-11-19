// ============================================================================
// GRADE 3 CHRISTIAN RELIGIOUS EDUCATION, PART B: Bible stories (Moses and the burning bush, Jonah and the big fish, Naaman,
// the three Hebrew men, Elisha and the boys) and the life of Jesus (the wise men, the Good Samaritan, the five loaves and two
// fish, walking on water, Jairus' daughter, Easter). Written offline on 19 Nov 2026 from the curriculum map. Facts are those
// of the Good News Bible passages the KICD design names (Exodus 3:1-6, Jonah 1-2, 2 Kings 5:1-14, Daniel 3, 2 Kings
// 2:23-24, Matthew 2:1-11, Luke 10:30-37, John 6:1-14, Matthew 14:22-33, Mark 5:35-43, Matthew 28:1-6). Where translations
// differ in a name or number the question asks the event, not that word. Children are seven and eight: short questions,
// three options, read aloud. Every family stays reviewed:false until a CRE teacher signs it off (cre_g3_signed.js).
// ============================================================================
import { C, w, F } from './cre_g3_lib.js';

const BI = 'THE_BI.';
const LI = 'THE_LI.';
const mo = w('M_C3_MOS_'), jo = w('M_C3_JON_'), na = w('M_C3_NAA_'), he = w('M_C3_HEB_'), el = w('M_C3_ELI_');
const wi = w('M_C3_WISE_'), sa = w('M_C3_SAM_'), lo = w('M_C3_LOAF_'), wa = w('M_C3_WAT_'), ja = w('M_C3_JAI_'), ea = w('M_C3_EAS_');

export const FAMILIES = [
  // ---------------------------------------------------------------- MOSES AND THE BURNING BUSH
  F('moses.facts', `${BI}BIBLE_STORY_MOSES_AND_TH.MOSES_BUSH`, 'direct', 1, 'what happened at the bush', ['Exodus 3:1-6.', 'The bush was on fire but did not burn up.'], [
    C('What did Moses see on the mountain?', 'A bush on fire that did not burn up', 'Exodus 3:2 says the bush was on fire but was not burning up.', mo('A bush burnt to ashes', 'BUSH_BURNT'), mo('A burnt tree that fell', 'BUSH_BURNT')),
    C('What was Moses looking after?', 'Jethro\'s sheep and goats', 'Moses took care of the flock of Jethro, his father-in-law.', mo('His own cows', 'COWS'), mo('A herd of cattle', 'COWS')),
    C('Why did God tell Moses to take off his sandals?', 'He stood on holy ground', 'God said the place was holy ground.', mo('They were dirty', 'SHOES_DIRTY'), mo('They were wet', 'SHOES_DIRTY')),
    C('God called, "Moses! Moses!" What did Moses say?', '"Here I am."', 'Moses answered God.', mo('He ran away', 'RAN_AWAY'), mo('Nothing, he hid in a cave', 'RAN_AWAY')),
    C('What happened to the bush in the end?', 'It did not burn up', 'The fire did not burn up the bush.', mo('It turned to ashes', 'BUSH_BURNT'), mo('It burnt down', 'BUSH_BURNT')),
  ], 'a'),
  F('moses.lessons', `${BI}BIBLE_STORY_MOSES_AND_TH.MOSES_BUSH`, 'word', 2, 'lessons from the bush', ['God speaks to people and his place is holy.', 'Moses listened and answered.'], [
    C('Kamau says Moses took off his sandals to keep them clean. What is the real reason?', 'The ground was holy', 'God said, "You are standing on holy ground."', mo('They were dirty', 'SHOES_DIRTY'), mo('They were too small', 'SHOES_DIRTY')),
    C('Wanjiru draws Moses running away from the bush. What did Moses do?', 'He answered God', 'Moses said, "Here I am."', mo('He ran away', 'RAN_AWAY'), mo('He threw stones at it', 'RAN_AWAY')),
    C('Baraka thinks Moses was herding his own cows. Whose animals were they?', 'Jethro\'s sheep and goats', 'They belonged to his father-in-law Jethro.', mo('His own cows', 'COWS'), mo('The king\'s cattle', 'COWS')),
    C('What lesson does the burning bush teach a child in church?', 'Show respect in God\'s house', 'God\'s place is holy, so we respect it.', mo('Take off dirty shoes only', 'SHOES_DIRTY'), mo('Run away when God calls', 'RAN_AWAY')),
    C('Achieng says the bush burnt to ashes. What makes the story a wonder?', 'The bush did not burn up', 'The fire did not burn the bush.', mo('It burnt quickly', 'BUSH_BURNT'), mo('It was only smoke', 'BUSH_BURNT')),
  ], 'b'),

  // ---------------------------------------------------------------- JONAH
  F('jonah.facts', `${BI}BIBLE_STORY_THE_BIG_FISH.JONAH`, 'direct', 1, 'what happened to Jonah', ['God sent Jonah to Nineveh, but he ran away.', 'He was inside the fish three days and three nights.'], [
    C('Where did God send Jonah?', 'To Nineveh', 'God told Jonah to go to Nineveh.', jo('Into the fish as a reward', 'WHALE_LIED'), jo('Nowhere, he went at once to rest', 'WHALE_LIED')),
    C('How long was Jonah inside the fish?', 'Three days and three nights', 'Jonah 1:17 says three days and three nights.', jo('One day', 'DAYS'), jo('Seven days', 'DAYS')),
    C('Why did the sailors throw Jonah into the sea?', 'To stop the storm', 'Jonah told them to throw him in so the sea would calm.', jo('For fun', 'SAILORS_BAD'), jo('Because they were cruel', 'SAILORS_BAD')),
    C('What happened to Jonah at the end?', 'The fish spat him onto land', 'Jonah 2:10 says the fish spat him out on the beach.', jo('The fish ate him', 'FISH_ATE'), jo('He died in the fish', 'FISH_ATE')),
    C('What did Jonah do when God sent him?', 'He ran away on a ship', 'Jonah disobeyed and ran away.', jo('He went at once', 'WHALE_LIED'), jo('He went to Nineveh happily', 'WHALE_LIED')),
  ], 'a'),
  F('jonah.results', `${BI}BIBLE_STORY_THE_BIG_FISH.JONAH`, 'word', 2, 'results of disobedience', ['Each trouble came after Jonah ran away.', 'God still kept Jonah alive.'], [
    C('Otieno says the big fish was a reward for Jonah. What is true?', 'It came after he disobeyed', 'Jonah ran away, and then the storm and the fish came.', jo('It was a reward for him', 'WHALE_LIED'), jo('Jonah had obeyed first', 'WHALE_LIED')),
    C('Neema says the sailors were wicked men. Why did they throw Jonah in?', 'To calm the sea, as Jonah said', 'The sailors did it to stop the storm.', jo('They were cruel to him', 'SAILORS_BAD'), jo('They wanted to have fun', 'SAILORS_BAD')),
    C('In Kip\'s drawing, Jonah spends a week in the fish. What should the caption say?', 'Three days and three nights', 'It was three days and three nights.', jo('Seven days and seven nights', 'DAYS'), jo('One day and one night', 'DAYS')),
    C('Zawadi thinks the fish ate Jonah and he died. What happened?', 'God kept him alive in the fish', 'The fish spat Jonah onto dry land.', jo('He died inside the fish', 'FISH_ATE'), jo('The fish ate him all up', 'FISH_ATE')),
    C('Which is a result of Jonah\'s disobedience?', 'A great storm came', 'God sent a great storm on the sea.', jo('A reward of a big fish', 'WHALE_LIED'), jo('He died in the sea', 'FISH_ATE')),
  ], 'b'),

  // ---------------------------------------------------------------- NAAMAN
  F('naaman.facts', `${BI}BIBLE_STORY_NAAMAN_IS_HE.NAAMAN`, 'direct', 1, 'how Naaman was healed', ['2 Kings 5:1-14.', 'Elisha sent a message: wash seven times in the Jordan.'], [
    C('How many times did Naaman wash in the River Jordan?', 'Seven times', 'Elisha said to wash seven times.', na('Once', 'ONCE'), na('Three times', 'ONCE')),
    C('Who told Naaman\'s wife about the prophet?', 'A young servant girl', 'A young Israelite girl knew God\'s prophet could help.', na('Nobody important', 'GIRL_NOBODY'), na('Only the king', 'GIRL_NOBODY')),
    C('How did Elisha tell Naaman to be healed?', 'He sent a messenger', 'Elisha sent a message. He did not come out and touch him.', na('He touched him', 'ELISHA_TOUCH'), na('He laid hands on him', 'ELISHA_TOUCH')),
    C('Who healed Naaman?', 'God', 'God healed Naaman when he obeyed.', na('The river water itself', 'RIVER_MAGIC'), na('Elisha\'s hands', 'ELISHA_TOUCH')),
    C('Naaman was angry at first. Who helped him to obey?', 'His servants', 'His servants persuaded him to do what Elisha said.', na('Elisha came out and touched him', 'ELISHA_TOUCH'), na('Nobody, the river healed him anyway', 'RIVER_MAGIC')),
  ], 'a'),
  F('naaman.lessons', `${BI}BIBLE_STORY_NAAMAN_IS_HE.NAAMAN`, 'word', 2, 'lessons from Naaman', ['God heals. Obey God\'s word fully.', 'Even a child can help.'], [
    C('Juma says the Jordan was magic water. Why was Naaman healed?', 'God healed him when he obeyed', 'It was God, not the water.', na('The water was magic', 'RIVER_MAGIC'), na('Elisha touched him', 'ELISHA_TOUCH')),
    C('Amina thinks the servant girl did nothing important. What did she do?', 'She told them about God\'s prophet', 'A child helped Naaman find healing.', na('Nothing, she was a child', 'GIRL_NOBODY'), na('She only cooked', 'GIRL_NOBODY')),
    C('Kioko says Naaman washed once and was healed. What did he really do?', 'He washed seven times', 'He obeyed and washed seven times.', na('He washed once', 'ONCE'), na('He washed twice', 'ONCE')),
    C('Wekesa says Elisha came out and touched Naaman. What did Elisha do?', 'He sent a messenger', 'Elisha sent a message to wash in the Jordan.', na('He touched him', 'ELISHA_TOUCH'), na('He prayed over him outside', 'ELISHA_TOUCH')),
    C('What lesson does Naaman teach us?', 'Obey God fully', 'Naaman was healed when he obeyed all seven times.', na('Wash once is enough', 'ONCE'), na('Rivers heal people', 'RIVER_MAGIC')),
  ], 'b'),

  // ---------------------------------------------------------------- THE THREE HEBREW MEN
  F('hebrews.facts', `${BI}BIBLE_STORY_THE_THREE_HE.THREE_HEBREWS`, 'direct', 1, 'what happened in Daniel 3', ['Shadrach, Meshach and Abednego would not bow to the gold statue.', 'They were thrown into a blazing furnace.'], [
    C('Where were the three Hebrew men thrown?', 'Into a blazing furnace', 'Daniel 3 tells of the blazing furnace.', he('Into a den of lions', 'LIONS'), he('Into a pit of lions', 'LIONS')),
    C('Did the three men bow to the gold statue?', 'No, they worshipped only God', 'They refused to bow.', he('Yes, to save their lives', 'BOWED'), he('Yes, once', 'BOWED')),
    C('How many men did the king see in the fire?', 'Four', 'The king saw four men walking in the fire.', he('Four, one was a guard', 'FOUR_GUARD'), he('Three, all burning', 'BURNT')),
    C('How were the men when they came out?', 'Not harmed at all', 'They did not even smell of smoke.', he('Badly burnt', 'BURNT'), he('Their clothes burnt', 'BURNT')),
    C('Who did the fourth man in the fire look like?', 'An angel', 'The king said the fourth looked like an angel.', he('A guard', 'FOUR_GUARD'), he('Another prisoner', 'FOUR_GUARD')),
  ], 'a'),
  F('hebrews.lessons', `${BI}BIBLE_STORY_THE_THREE_HE.THREE_HEBREWS`, 'word', 2, 'lessons from the furnace', ['Worship only God. God protects those who trust him.', 'Do not mix this story with Daniel and the lions.'], [
    C('Kevin says the three men were thrown to lions. What is the right story?', 'They were thrown into fire', 'The lions\' den is Daniel\'s story.', he('Lions, like Daniel', 'LIONS'), he('Into a river', 'LIONS')),
    C('Mumbi says the men bowed so the king would not hurt them. What did they do?', 'They refused to bow', 'They worshipped only God.', he('They bowed', 'BOWED'), he('They bowed a little', 'BOWED')),
    C('Ali says the fourth man was a soldier. What did the king say he looked like?', 'An angel', 'The king said the fourth man looked like an angel.', he('A soldier', 'FOUR_GUARD'), he('A prisoner', 'FOUR_GUARD')),
    C('Faith thinks the men came out with burns. What does Daniel 3 say?', 'They were not harmed', 'Not even their hair was burnt.', he('They had burns', 'BURNT'), he('They smelt of smoke', 'BURNT')),
    C('Friends tell Moraa to worship something other than God. What lesson helps her?', 'Worship only God', 'The three men worshipped only God.', he('Bow to stay safe', 'BOWED'), he('Lions will eat her', 'LIONS')),
  ], 'b'),

  // ---------------------------------------------------------------- ELISHA AND THE BOYS
  F('elisha.facts', `${BI}BIBLE_STORY_ELISHA_AND_T.ELISHA_BOYS`, 'direct', 1, 'what happened to the boys', ['2 Kings 2:23-24.', 'Two bears came out of the woods.'], [
    C('What did the boys call Elisha?', 'Baldy', 'They mocked him and called him baldy.', el('Nothing, they greeted him', 'NAMES_FUN'), el('His name, politely', 'NAMES_FUN')),
    C('How many bears came out of the woods?', 'Two', 'Two bears came out.', el('One', 'NUMBER'), el('Forty-two', 'NUMBER')),
    C('How many boys did the bears attack?', 'Forty-two', 'The bears attacked forty-two of the boys.', el('Two', 'NUMBER'), el('One', 'NUMBER')),
    C('Was Elisha wrong to be bald?', 'No, mocking him was wrong', 'Being bald is not wrong. Mocking an old man is.', el('Yes, so the boys had a reason', 'BALD_BAD'), el('Yes, baldness is bad', 'BALD_BAD')),
    C('What is the main lesson of the story?', 'Respect elders and God\'s servants', 'The story teaches respect.', el('Beware of bears', 'LESSON_BEARS'), el('Stay out of the woods', 'LESSON_BEARS')),
  ], 'a'),
  F('elisha.lessons', `${BI}BIBLE_STORY_ELISHA_AND_T.ELISHA_BOYS`, 'word', 2, 'respect for elders', ['Calling old people names is not fun for them.', 'Respect elders and God\'s servants.'], [
    C('Some boys laugh at an old man walking slowly. They say it is only fun. What is true?', 'Mocking elders is wrong', 'The story teaches us to respect elders.', el('It is harmless fun', 'NAMES_FUN'), el('It is fine if he is bald', 'BALD_BAD')),
    C('Musa says the lesson is to keep away from bears. What is the real lesson?', 'Respect the elderly', 'The lesson is respect, not bears.', el('Keep away from bears', 'LESSON_BEARS'), el('Do not go to the woods', 'LESSON_BEARS')),
    C('Nafula says the boys had a reason because Elisha was bald. Is she right?', 'No, being bald is not wrong', 'Nobody should be mocked for how they look.', el('Yes, he was bald', 'BALD_BAD'), el('Yes, bald men deserve it', 'BALD_BAD')),
    C('Ouma says one bear attacked two boys. What does the Bible say?', 'Two bears, forty-two boys', 'Two bears attacked forty-two boys.', el('One bear, two boys', 'NUMBER'), el('Two bears, two boys', 'NUMBER')),
    C('Your grandmother greets you at the gate. How do you show respect?', 'Greet her kindly and help her', 'We honour and help elders.', el('Laugh at her walking stick', 'NAMES_FUN'), el('Call her names for fun', 'NAMES_FUN')),
  ], 'b'),

  // ---------------------------------------------------------------- THE WISE MEN
  F('wisemen.facts', `${LI}THE_BIRTH_OF_JESUS_CHRIS.WISE_MEN`, 'direct', 1, 'the visit of the wise men', ['Matthew 2:1-11.', 'A star led them to the house where Jesus was.'], [
    C('What led the wise men to Jesus?', 'A star', 'The star went ahead of them.', wi('King Herod, who loved Jesus', 'HEROD_HELP'), wi('The shepherds', 'STABLE')),
    C('What gifts did the wise men bring?', 'Gold, frankincense and myrrh', 'Matthew 2:11 names the three gifts.', wi('Lambs, like the shepherds', 'STABLE'), wi('Nothing, only songs', 'STABLE')),
    C('What was Jesus\' hometown?', 'Nazareth', 'Jesus was born in Bethlehem but grew up in Nazareth.', wi('Bethlehem', 'HOMETOWN_BETH'), wi('Jerusalem', 'HOMETOWN_BETH')),
    C('Where did the wise men find Jesus?', 'In a house', 'Matthew 2:11 says they went into the house.', wi('In the stable on the night he was born', 'STABLE'), wi('In Herod\'s palace', 'HEROD_HELP')),
    C('Does the Bible say how many wise men came?', 'No, it names three gifts only', 'The Bible names the gifts, not the number of men.', wi('Yes, exactly three, with names', 'THREE_KNOWN'), wi('Yes, three kings', 'THREE_KNOWN')),
  ], 'a'),
  F('wisemen.story', `${LI}THE_BIRTH_OF_JESUS_CHRIS.WISE_MEN`, 'word', 2, 'Herod and the wise men', ['Herod pretended. God warned the wise men in a dream.', 'Jesus grew up in Nazareth.'], [
    C('Herod told the wise men he wanted to worship Jesus too. Did he?', 'No, he wanted to harm Jesus', 'God warned the wise men in a dream not to go back to Herod.', wi('Yes, he loved Jesus', 'HEROD_HELP'), wi('Yes, he went with them', 'HEROD_HELP')),
    C('Kemunto says Jesus came from Bethlehem. Where did he grow up?', 'Nazareth', 'Jesus was born in Bethlehem and grew up in Nazareth.', wi('Bethlehem', 'HOMETOWN_BETH'), wi('Egypt', 'HOMETOWN_BETH')),
    C('In the Christmas play, the wise men stand with the shepherds at the manger. What does Matthew say?', 'They came later, to a house', 'The wise men found Jesus in a house.', wi('They came the same night', 'STABLE'), wi('They met the shepherds there', 'STABLE')),
    C('Tom says the Bible names three wise men. What does it really tell us?', 'It tells of three gifts', 'The Bible names gold, frankincense and myrrh.', wi('Three named kings', 'THREE_KNOWN'), wi('Exactly three men', 'THREE_KNOWN')),
    C('How did the wise men go home?', 'By another road', 'They were warned in a dream and went home another way.', wi('Back to tell Herod', 'HEROD_HELP'), wi('They stayed in the stable', 'STABLE')),
  ], 'b'),

  // ---------------------------------------------------------------- THE GOOD SAMARITAN
  F('samaritan.facts', `${LI}THE_GOOD_SAMARITAN.GOOD_SAMARITAN`, 'direct', 1, 'what happened on the road', ['Luke 10:30-37.', 'A priest and a Levite passed by. A Samaritan helped.'], [
    C('Who helped the hurt man?', 'A Samaritan', 'The Samaritan took pity and helped.', sa('The priest', 'PRIEST_HELPED'), sa('The Levite', 'PRIEST_HELPED')),
    C('What did the priest do?', 'He passed by on the other side', 'The priest did not help.', sa('He helped the man', 'PRIEST_HELPED'), sa('He took him to an inn', 'PRIEST_HELPED')),
    C('Where did the Samaritan take the man?', 'To an inn', 'He took him to an inn and cared for him.', sa('He left him on the road', 'LEFT_INN'), sa('Nowhere, he only bandaged him', 'LEFT_INN')),
    C('What did the Samaritan give the innkeeper?', 'Two silver coins', 'He paid two silver coins for the man\'s care.', sa('Nothing, he left', 'LEFT_INN'), sa('Only bandages', 'LEFT_INN')),
    C('Who is our neighbour, as Jesus taught?', 'Anyone who needs help', 'A neighbour is anyone in need.', sa('Only people next door', 'NEIGHBOUR_NEAR'), sa('Only our friends', 'ONLY_FRIENDS')),
  ], 'a'),
  F('samaritan.lessons', `${LI}THE_GOOD_SAMARITAN.GOOD_SAMARITAN`, 'word', 2, 'being a neighbour', ['Help anyone in need, not only friends.', 'Help fully, as the Samaritan did.'], [
    C('A new girl from another place falls at school. Her classmates do not know her. Should they help?', 'Yes, help anyone in need', 'The Samaritan helped a stranger.', sa('No, only help friends', 'ONLY_FRIENDS'), sa('No, she is not like us', 'ONLY_FRIENDS')),
    C('Baraka says his neighbour is only the family next door. What did Jesus teach?', 'Anyone in need is our neighbour', 'A neighbour is anyone we can help.', sa('Only the family next door', 'NEIGHBOUR_NEAR'), sa('Only people in our village', 'NEIGHBOUR_NEAR')),
    C('Wambui is sure a man who serves God would stop to help. In the story, the priest...', 'passed by', 'Being religious did not make him help.', sa('helped first', 'PRIEST_HELPED'), sa('prayed with the man', 'PRIEST_HELPED')),
    C('Kip helps a hurt boy, then walks away and leaves him alone. What did the Samaritan do?', 'He stayed and made sure the man was cared for', 'He took him to an inn and paid for his care.', sa('He left him on the road', 'LEFT_INN'), sa('He only gave a bandage', 'LEFT_INN')),
    C('What lesson does the Good Samaritan teach?', 'Show kindness to all', 'Jesus said, "You go, then, and do the same."', sa('Help only those like us', 'ONLY_FRIENDS'), sa('Religious people always help', 'PRIEST_HELPED')),
  ], 'b'),

  // ---------------------------------------------------------------- FIVE LOAVES AND TWO FISH
  F('loaves.facts', `${LI}THE_LITTLE_BOY_WITH_FIVE.LOAVES_FISH`, 'direct', 1, 'what the boy had', ['John 6:1-14.', 'Five loaves, two fish, twelve baskets left over.'], [
    C('What did the boy have?', 'Five loaves and two fish', 'John 6:9 says five loaves and two fish.', lo('Two loaves and five fish', 'NUMBERS'), lo('Five fish and two loaves', 'NUMBERS')),
    C('Andrew brought the food to Jesus. Who had it?', 'A boy in the crowd', 'Andrew found a boy with the food.', lo('The disciples\' own bags', 'DISCIPLES_FOOD'), lo('A shop nearby', 'DISCIPLES_FOOD')),
    C('What did Jesus do before sharing the food?', 'He gave thanks to God', 'Jesus gave thanks, then shared the food.', lo('He shared it without praying', 'THANKS'), lo('He ate first', 'THANKS')),
    C('How many baskets of leftovers were there?', 'Twelve', 'The disciples filled twelve baskets.', lo('None, it was just enough', 'NO_LEFT'), lo('One', 'NO_LEFT')),
    C('About how many men ate?', 'About five thousand', 'About five thousand men ate.', lo('About fifty', 'NUMBERS'), lo('Only the disciples', 'DISCIPLES_FOOD')),
  ], 'a'),
  F('loaves.lessons', `${LI}THE_LITTLE_BOY_WITH_FIVE.LOAVES_FISH`, 'word', 2, 'lessons from sharing', ['The boy shared what he had. Jesus gave thanks.', 'God gives more than enough.'], [
    C('Juma says the disciples had food in their bags. Where did it come from?', 'A boy shared his food', 'A boy shared five loaves and two fish.', lo('The disciples\' bags', 'DISCIPLES_FOOD'), lo('Jesus bought it', 'DISCIPLES_FOOD')),
    C('Wanjiru says there was no food left over. What does John 6 say?', 'Twelve baskets were left', 'There was more than enough.', lo('Nothing was left', 'NO_LEFT'), lo('Only crumbs were left', 'NO_LEFT')),
    C('Before lunch, Otieno starts eating at once. What did Jesus do before eating?', 'He gave thanks', 'We give thanks before meals, as Jesus did.', lo('He ate at once', 'THANKS'), lo('He did not pray', 'THANKS')),
    C('Amina says the boy had two loaves and five fish. What is right?', 'Five loaves and two fish', 'Five loaves and two fish.', lo('Two loaves and five fish', 'NUMBERS'), lo('Seven loaves', 'NUMBERS')),
    C('Chebet has two sweets and her friend has none. What lesson from the boy helps her?', 'Share what she has', 'The boy shared his small lunch.', lo('Keep it, it is too little', 'NO_LEFT'), lo('Wait for the teacher to bring food', 'DISCIPLES_FOOD')),
  ], 'b'),

  // ---------------------------------------------------------------- WALKING ON WATER
  F('water.facts', `${LI}JESUS_CHRIST_WALKS_ON_WA.WALKS_ON_WATER`, 'direct', 1, 'Jesus walks on the water', ['Matthew 14:22-33.', 'Peter walked, then was afraid and began to sink.'], [
    C('How did the disciples feel when they first saw Jesus on the water?', 'Terrified', 'They thought he was a ghost.', wa('Happy', 'GHOST'), wa('Calm', 'GHOST')),
    C('When did Peter begin to sink?', 'When he saw the strong wind and was afraid', 'Peter walked, then was afraid of the wind.', wa('As soon as he stepped out', 'PETER_SANK_START'), wa('Before he left the boat', 'PETER_SANK_START')),
    C('Where was Jesus in this story?', 'Walking on the water', 'Jesus came walking on the lake.', wa('Asleep in the boat', 'STORM_CALMS'), wa('Sleeping on a cushion', 'STORM_CALMS')),
    C('What did Peter cry out?', '"Save me, Lord!"', 'Peter called to Jesus for help.', wa('"Teach me to swim!"', 'LESSON_SWIM'), wa('"Wake up, Lord!"', 'STORM_CALMS')),
    C('Which lesson does Peter\'s walk teach?', 'Trust Jesus when afraid', 'Jesus helps those who call on him.', wa('Learn to swim', 'LESSON_SWIM'), wa('Never go on boats', 'LESSON_SWIM')),
  ], 'a'),
  F('water.lessons', `${LI}JESUS_CHRIST_WALKS_ON_WA.WALKS_ON_WATER`, 'word', 2, 'faith when afraid', ['Keep your eyes on Jesus.', 'Jesus has power over nature.'], [
    C('Kevin says the disciples cheered when they saw Jesus on the lake. What really happened?', 'They were afraid: a ghost!', 'They were terrified at first.', wa('They cheered happily', 'GHOST'), wa('They waved and smiled', 'GHOST')),
    C('Neema says Peter sank at his first step. What does the Bible say?', 'He walked, then began to sink', 'Peter walked on the water before he was afraid.', wa('He sank at his first step', 'PETER_SANK_START'), wa('He never stepped out', 'PETER_SANK_START')),
    C('Mutua says Jesus was asleep in the boat in this story. Which story is that?', 'Calming the storm', 'Here Jesus was walking on the water.', wa('This same story', 'STORM_CALMS'), wa('Walking on water', 'STORM_CALMS')),
    C('Rehema is afraid before a test. What lesson from this story can help her?', 'Trust Jesus and pray', 'Peter called on Jesus and was saved.', wa('Learn to swim', 'LESSON_SWIM'), wa('Stay away from water', 'LESSON_SWIM')),
    C('What did the disciples say after Jesus got into the boat?', '"Truly you are the Son of God!"', 'They worshipped Jesus.', wa('"Let us learn to swim"', 'LESSON_SWIM'), wa('"We are happy, it is a ghost"', 'GHOST')),
  ], 'b'),

  // ---------------------------------------------------------------- JAIRUS' DAUGHTER
  F('jairus.facts', `${LI}RAISING_OF_JAIRUS_DAUGHT.JAIRUS`, 'direct', 1, 'what Jesus did', ['Mark 5:35-43.', 'The girl had died. Jesus raised her up.'], [
    C('How old was Jairus\' daughter?', 'Twelve years old', 'Mark 5:42 says she was twelve.', ja('A baby', 'AGE'), ja('Two years old', 'AGE')),
    C('Which disciples went into the house with Jesus?', 'Peter, James and John', 'Jesus took only three disciples.', ja('All twelve', 'ALL_DISCIPLES'), ja('Every disciple and the crowd', 'ALL_DISCIPLES')),
    C('What had happened to the girl before Jesus came?', 'She had died', 'Messengers said she had died.', ja('She was only sick', 'SICK_ONLY'), ja('She had a cold', 'SICK_ONLY')),
    C('What did Jesus say to Jairus when the news came?', '"Don\'t be afraid, only believe."', 'Jesus told Jairus to keep believing.', ja('"Stop asking me now"', 'GIVE_UP'), ja('"It is too late"', 'GIVE_UP')),
    C('What did Jesus say to the girl?', '"Little girl, get up!"', 'Jesus said "Talitha, koum", which means "Little girl, get up!"', ja('"Take this medicine"', 'SICK_ONLY'), ja('"Go to sleep"', 'SICK_ONLY')),
  ], 'a'),
  F('jairus.lessons', `${LI}RAISING_OF_JAIRUS_DAUGHT.JAIRUS`, 'word', 2, 'Jesus\' power over death', ['Jesus has power over life and death.', 'Keep believing, as Jairus did.'], [
    C('Kamau says Jesus only healed a sick girl. What did Jesus really do?', 'He raised her from death', 'She had died, and Jesus raised her.', ja('Healed a cough', 'SICK_ONLY'), ja('Gave her medicine', 'SICK_ONLY')),
    C('Wanjiku says all the disciples went into the girl\'s room. Who went in?', 'Peter, James and John', 'Jesus took only three disciples with the parents.', ja('All twelve', 'ALL_DISCIPLES'), ja('The whole crowd', 'ALL_DISCIPLES')),
    C('Ali says Jairus should have stopped asking Jesus when the girl died. What did Jesus say?', 'Keep believing', 'Jesus said, "Don\'t be afraid, only believe."', ja('Give up now', 'GIVE_UP'), ja('Go home and cry', 'GIVE_UP')),
    C('Kerubo draws the girl as a baby. How old was she?', 'Twelve', 'She was twelve years old.', ja('A baby', 'AGE'), ja('Five', 'AGE')),
    C('What does this miracle show about Jesus?', 'He has power over death', 'Jesus raised a girl who had died.', ja('He only heals colds', 'SICK_ONLY'), ja('He needs all his disciples', 'ALL_DISCIPLES')),
  ], 'c'),

  // ---------------------------------------------------------------- EASTER
  F('easter.facts', `${LI}EASTER.EASTER`, 'direct', 1, 'why Christians celebrate Easter', ['Easter remembers Jesus\' death and his rising again.', 'He died on Good Friday and rose on Sunday.'], [
    C('What does Easter celebrate?', 'Jesus rising from the dead', 'Easter remembers Jesus\' death and resurrection.', ea('Jesus\' birth', 'BIRTH'), ea('A school holiday', 'HOLIDAY')),
    C('On which day did Jesus rise?', 'Easter Sunday', 'Jesus rose on the Sunday.', ea('Good Friday', 'DAYS'), ea('Christmas Day', 'BIRTH')),
    C('What did the women find at the tomb?', 'It was empty', 'The angel said, "He is not here; he has been raised."', ea('Jesus\' body', 'TOMB_FULL'), ea('Jesus asleep', 'TOMB_FULL')),
    C('Why is Easter important?', 'It reminds us Jesus is alive', 'Easter is about Jesus\' death and rising.', ea('There is no school', 'HOLIDAY'), ea('We get new clothes', 'HOLIDAY')),
    C('What happened on Good Friday?', 'Jesus died on the cross', 'Christians remember Jesus\' death on Good Friday.', ea('Jesus rose', 'DAYS'), ea('Jesus was born', 'BIRTH')),
  ], 'a'),
  F('easter.events', `${LI}EASTER.EASTER`, 'word', 2, 'Easter events', ['Palm Sunday, Good Friday and Easter Sunday.', 'Think what each day remembers.'], [
    C('Lisa says Easter is Jesus\' birthday. What is it?', 'The day we remember Jesus rose', 'Christmas is Jesus\' birth. Easter is his rising.', ea('His birthday', 'BIRTH'), ea('Only a holiday', 'HOLIDAY')),
    C('Kiprop thinks Jesus rose on Good Friday. When did he rise?', 'On Sunday', 'Jesus died on Friday and rose on Sunday.', ea('Friday', 'DAYS'), ea('Monday', 'DAYS')),
    C('Mama Atieno\'s church waves palm branches the Sunday before Easter. Which day is it?', 'Palm Sunday', 'Palm Sunday remembers Jesus entering Jerusalem.', ea('Christmas', 'BIRTH'), ea('Just a holiday', 'HOLIDAY')),
    C('Odhiambo says the women found Jesus\' body in the tomb. What does Matthew 28 say?', 'The tomb was empty', 'The angel said Jesus had been raised.', ea('His body was there', 'TOMB_FULL'), ea('He was sleeping', 'TOMB_FULL')),
    C('Zuri says Easter matters only because there is no school. What is true?', 'It reminds us Jesus rose', 'Easter is about Jesus rising from the dead.', ea('Only no school', 'HOLIDAY'), ea('Only Easter eggs', 'HOLIDAY')),
  ], 'b'),
];
