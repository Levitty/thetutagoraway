// ============================================================================
// GRADE 2 CHRISTIAN RELIGIOUS EDUCATION, PART A: Creation (what I like about myself, the family, items shared and not
// shared, the sun, moon and stars, reading the Bible) and the Holy Bible (the Old Testament, the call of Samuel, Daniel in
// the lions' den, the widow of Zarephath). Written offline on 19 Nov 2026 from the curriculum map, from the Good News Bible
// passages the KICD design names (Psalm 139:13, Acts 10:2, Genesis 1:14-19, Psalm 119:105, 1 Samuel 3:3-10, Daniel 6,
// 1 Kings 17:7-16). Children are seven: short questions, three options, read aloud. Nothing denominational is asked. Every
// family stays reviewed:false until a CRE teacher signs it off (cre_g2_signed.js).
// ============================================================================
import { C, w, F } from './cre_g2_lib.js';

const SA = 'CREATI.SELF_AWARENESS.';
const MF = 'CREATI.MY_FAMILY.';
const SK = 'CREATI.CREATION_OF_THE_SKY_SUN_.';
const HO = 'THE_HO.';
const se = w('M_C2_SELF_'), ex = w('M_C2_EXT_'), sh = w('M_C2_SH_'), sk = w('M_C2_SKY_'), rb = w('M_C2_RB_'), ot = w('M_C2_OT_');
const sm = w('M_C2_SAM_'), dn = w('M_C2_DAN_'), wd = w('M_C2_WID_');

export const FAMILIES = [
  // ---------------------------------------------------------------- WHAT I LIKE ABOUT MYSELF
  F('self.likes', `${SA}SELF_LIKES`, 'direct', 1, 'good things God made in me', ['God made every part of you (Psalm 139:13).', 'A chore is work that helps at home.'], [
    C('Who made every part of you?', 'God', 'Psalm 139:13 says God put us together in our mother\'s womb.', se('Nobody, I am nothing special', 'NOTHING'), se('Only my nice clothes make me', 'LOOKS_ONLY')),
    C('Which is a chore at home?', 'Washing the dishes', 'A chore is a job that helps the family.', se('Watching TV', 'CHORE_PLAY'), se('Playing football', 'CHORE_PLAY')),
    C('Which is a good thing about you that God made?', 'My kind heart', 'Good things about us are more than looks.', se('Only my new shoes', 'LOOKS_ONLY'), se('Nothing at all', 'NOTHING')),
    C('Liking yourself means...', 'Thanking God for how he made you', 'We like ourselves and respect others too.', se('Saying you are better than others', 'PROUD'), se('Only liking your clothes', 'LOOKS_ONLY')),
    C('Which of these is work that helps the family?', 'Fetching water', 'Fetching water is a chore. Cartoons and toys are play.', se('Watching cartoons', 'CHORE_PLAY'), se('Playing with toys', 'CHORE_PLAY')),
  ], 'a'),
  F('self.story', `${SA}SELF_LIKES`, 'word', 2, 'liking myself the right way', ['Everyone has good things God gave them.', 'Being special does not mean being better.'], [
    C('Juma is not the best in class. He says there is nothing good about him. What is true?', 'God gave him good things too', 'Each child has gifts from God.', se('He is right', 'NOTHING'), se('Only the best pupil is good', 'NOTHING')),
    C('Achieng says the only good thing about her is her new dress. What else is good?', 'Her voice and her kindness', 'Good things are more than clothes.', se('Only the dress', 'LOOKS_ONLY'), se('Only her hair', 'LOOKS_ONLY')),
    C('Kip lists his chores: sweeping, feeding the hens and watching TV. Which is not a chore?', 'Watching TV', 'Watching TV is not work for the family.', se('Sweeping', 'CHORE_PLAY'), se('Feeding the hens', 'CHORE_PLAY')),
    C('Neema says, "God made me, so I am better than you." What should she say?', '"God made us both special"', 'Liking yourself is not boasting.', se('"I am the best"', 'PROUD'), se('"You are nothing"', 'PROUD')),
    C('Baraka can sing well. What should he think?', 'Thank God for his voice', 'We thank God for the gifts he gives.', se('He is better than others', 'PROUD'), se('Singing is not a good thing', 'NOTHING')),
  ], 'b'),

  // ---------------------------------------------------------------- THE EXTENDED FAMILY
  F('family.ext', `${MF}EXTENDED_FAMILY`, 'direct', 1, 'who is in the family', ['The extended family is grandparents, uncles, aunts and cousins.', 'Cornelius worshipped God with all his family (Acts 10:2).'], [
    C('Who is in the extended family?', 'Grandparents and cousins', 'They are relatives beyond parents and children.', ex('Neighbours', 'FRIENDS'), ex('Best friends', 'FRIENDS')),
    C('Is Grandmother still family if she lives far away?', 'Yes', 'Family is family wherever they live.', ex('No, she is far away', 'GRAND_NO'), ex('No, only people at home', 'GRAND_NO')),
    C('Acts 10:2 says Cornelius worshipped God with...', 'All his family', 'Cornelius and all his family worshipped God.', ex('Nobody, he prayed alone', 'CORNELIUS'), ex('Only his friends', 'FRIENDS')),
    C('My aunt\'s daughter is my...', 'Cousin', 'An aunt\'s child is a cousin.', ex('Sister', 'COUSIN_SIS'), ex('Friend', 'FRIENDS')),
    C('Is a kind neighbour part of the extended family?', 'No, a neighbour is not a relative', 'The extended family are our relatives.', ex('Yes, if kind', 'FRIENDS'), ex('Yes, if near', 'FRIENDS')),
  ]),
  F('family.story', `${MF}EXTENDED_FAMILY`, 'word', 2, 'belonging to a family', ['Name the relative and how they are related.', 'Families can worship God together.'], [
    C('Wanjiru calls her uncle\'s daughter "my sister". What is the girl to her?', 'Her cousin', 'An uncle\'s child is a cousin.', ex('Her sister', 'COUSIN_SIS'), ex('Her neighbour', 'FRIENDS')),
    C('Otieno\'s grandfather lives in the village. Otieno says he is not family. What is true?', 'He is family', 'Grandparents are family wherever they live.', ex('He is not family', 'GRAND_NO'), ex('Only if he visits', 'GRAND_NO')),
    C('Mutua says his best friend is in his extended family. Is he right?', 'No, a friend is not a relative', 'The extended family are relatives.', ex('Yes, best friends are family', 'FRIENDS'), ex('Yes, if they play every day', 'FRIENDS')),
    C('Zawadi thinks Cornelius went to worship alone. What does Acts 10:2 say?', 'He worshipped with all his family', 'Cornelius and his whole family worshipped God.', ex('He went alone', 'CORNELIUS'), ex('He worshipped with neighbours only', 'FRIENDS')),
    C('What does belonging to a family give a child?', 'Love and help', 'Families love and help one another.', ex('Nothing, only friends help', 'FRIENDS'), ex('Only food, not love', 'GRAND_NO')),
  ]),

  // ---------------------------------------------------------------- ITEMS SHARED AND NOT SHARED
  F('items.share', `${MF}SHARED_ITEMS`, 'direct', 1, 'share or not share', ['We share food, chairs and the table.', 'We do not share a toothbrush, towel, comb or razor blade.'], [
    C('Which item can a family share?', 'The table', 'A family shares the table.', sh('A toothbrush', 'TOOTHBRUSH'), sh('A towel', 'TOWEL')),
    C('Can a razor blade be shared if it looks clean?', 'No, never', 'A razor blade can carry germs and blood.', sh('Yes, if it looks clean', 'RAZOR'), sh('Yes, after a rinse', 'RAZOR')),
    C('Should food be shared at home?', 'Yes, families share food', 'Sharing food brings unity.', sh('No, keep it for yourself', 'NOTHING'), sh('No, nothing is shared', 'NOTHING')),
    C('Can a towel be shared because it is washed?', 'No, each person has their own', 'A towel can carry germs.', sh('Yes, it is washed', 'TOWEL'), sh('Yes, in a family', 'TOWEL')),
    C('Which one should NOT be shared?', 'A toothbrush', 'A toothbrush carries germs from mouth to mouth.', sh('A chair', 'NOTHING'), sh('The radio', 'NOTHING')),
  ], 'c'),
  F('items.story', `${MF}SHARED_ITEMS`, 'word', 2, 'sharing at home', ['Sharing brings unity. Some things are personal for health.', 'Ask: does it touch the mouth, skin or blood?'], [
    C('Kioko\'s sister forgot her toothbrush. He offers his. Is that kind?', 'No, it can spread germs', 'Toothbrushes are never shared.', sh('Yes, sharing is always kind', 'TOOTHBRUSH'), sh('Yes, she is his sister', 'TOOTHBRUSH')),
    C('Dad\'s razor blade looks clean. Uncle wants to use it. Should he?', 'No, razors are not shared', 'Razor blades can carry germs in blood.', sh('Yes, it looks clean', 'RAZOR'), sh('Yes, they are family', 'RAZOR')),
    C('Amina hides her mandazi so nobody at home can have any. What should she do?', 'Share it with the family', 'Sharing food brings the family together.', sh('Keep it all', 'NOTHING'), sh('Share nothing at home', 'NOTHING')),
    C('After a bath, Jabali uses his brother\'s towel because it was washed. Is it right?', 'No, he needs his own towel', 'Towels are personal items.', sh('Yes, it was washed', 'TOWEL'), sh('Yes, brothers share', 'TOWEL')),
    C('Mama shares the radio and the chairs with all the family. Why?', 'Sharing brings unity', 'Sharing common items brings the family together.', sh('Nothing should be shared', 'NOTHING'), sh('She should share toothbrushes too', 'TOOTHBRUSH')),
  ], 'b'),

  // ---------------------------------------------------------------- THE SUN, MOON AND STARS
  F('sky.creation', `${SK}SKY_CREATION`, 'direct', 1, 'what Genesis 1:14-19 says', ['God made the lights in the sky on the fourth day.', 'The sun rules the day, the moon the night.'], [
    C('Who made the sun, moon and stars?', 'God', 'Genesis 1 says God made them.', sk('Scientists', 'PEOPLE'), sk('People long ago', 'PEOPLE')),
    C('On which day did God make the sun, moon and stars?', 'The fourth day', 'Genesis 1:19 says it was the fourth day.', sk('The first day', 'DAY_ONE'), sk('The second day', 'DAY_ONE')),
    C('What did God make to rule the day?', 'The sun', 'The sun rules the day.', sk('The moon', 'SUN_NIGHT'), sk('The stars', 'SUN_NIGHT')),
    C('What did God make to rule the night?', 'The moon', 'The moon rules the night.', sk('The sun', 'SUN_NIGHT'), sk('The clouds', 'SUN_NIGHT')),
    C('Why did God make the lights in the sky?', 'To mark days, seasons and years', 'They help us tell days and seasons.', sk('Only as decorations', 'STARS_FEW'), sk('For no reason', 'STARS_FEW')),
  ]),
  F('sky.story', `${SK}SKY_CREATION`, 'word', 2, 'God made the sky', ['Think about who made them and when.', 'Each light has work to do.'], [
    C('Kamau says scientists made the stars. What does the Bible say?', 'God made the stars', 'God made the sun, moon and stars.', sk('Scientists made them', 'PEOPLE'), sk('Nobody made them', 'PEOPLE')),
    C('Wambui says the sun was made on the first day. Which day was it?', 'The fourth day', 'God made the lights in the sky on day four.', sk('The first day', 'DAY_ONE'), sk('The seventh day', 'DAY_ONE')),
    C('Ouma draws the moon in the day sky and the sun at night. What does Genesis say?', 'The sun rules the day, the moon the night', 'God made the sun for the day and the moon for the night.', sk('The moon rules the day', 'SUN_NIGHT'), sk('The sun rules the night', 'SUN_NIGHT')),
    C('Kerubo thinks the stars are only for beauty. What did God make them for?', 'To mark days and seasons', 'The lights in the sky mark days, seasons and years.', sk('Only to look pretty', 'STARS_FEW'), sk('Nothing at all', 'STARS_FEW')),
    C('Looking at the night sky, what can Grandpa thank God for?', 'Making the moon and stars', 'God created the lights of the night sky.', sk('People made them', 'PEOPLE'), sk('They are only decorations', 'STARS_FEW')),
  ]),

  // ---------------------------------------------------------------- READING THE BIBLE
  F('bible.read', `${SK}READ_BIBLE`, 'direct', 1, 'why we read the Bible', ['Psalm 119:105: your word is a lamp to guide me.', 'Everyone can read the Bible, every day.'], [
    C('Who should read the Bible?', 'Everyone, children too', 'The Bible is for all of us.', rb('Only pastors', 'PASTOR'), rb('Only adults', 'PASTOR')),
    C('Psalm 119:105 says God\'s word is a lamp. What does it mean?', 'It guides how we live', 'The Bible shows us the right way.', rb('It gives real light', 'LAMP_REAL'), rb('It glows in the dark', 'LAMP_REAL')),
    C('Why do Christians read the Bible?', 'It is God\'s word and guides us', 'The Bible teaches about God.', rb('Only for nice stories', 'STORIES'), rb('Only for fun', 'STORIES')),
    C('When can a family read the Bible?', 'Any day of the week', 'Families can read the Bible every day.', rb('Only on Sunday', 'SUNDAY'), rb('Only in church', 'SUNDAY')),
    C('Which is a reason to read the Bible?', 'It teaches us about Jesus', 'The Bible teaches about God and Jesus.', rb('It is only a storybook', 'STORIES'), rb('Only the pastor needs it', 'PASTOR')),
  ], 'x4'),
  F('bible.story', `${SK}READ_BIBLE`, 'word', 2, 'reading together', ['God\'s word guides us like a lamp on a dark path.', 'Read it every day.'], [
    C('Mumbi says only her pastor needs to read the Bible. What is true?', 'Children can read it too', 'Everyone can read God\'s word.', rb('Only pastors read it', 'PASTOR'), rb('Only grown-ups', 'PASTOR')),
    C('Kevin thinks the Bible will light his room at night like a lamp. What does Psalm 119:105 mean?', 'It guides his life', 'It is a lamp for the way we live.', rb('It gives real light', 'LAMP_REAL'), rb('It shines like a torch', 'LAMP_REAL')),
    C('Faith\'s family reads the Bible only on Sundays. When else can they read it?', 'Every day at home', 'The Bible can be read every day.', rb('Never on weekdays', 'SUNDAY'), rb('Only in church', 'SUNDAY')),
    C('Chege reads the Bible only for exciting stories. What else does it give?', 'Guidance and comfort', 'The Bible guides, comforts and teaches.', rb('Nothing else', 'STORIES'), rb('Only stories', 'STORIES')),
    C('Lina is unsure what to do. How can the Bible help her?', 'It shows her the right way', 'God\'s word guides us.', rb('It cannot help children', 'PASTOR'), rb('It only has stories', 'STORIES')),
  ], 'x4'),

  // ---------------------------------------------------------------- THE OLD TESTAMENT
  F('ot.books', `${HO}DIVISIONS_OF_THE_BIBLE.OLD_TESTAMENT`, 'direct', 1, 'the Old Testament', ['The Old Testament has 39 books.', 'Genesis comes first, then Exodus.'], [
    C('How many books are in the Old Testament?', '39', 'The Old Testament has 39 books.', ot('27', '27'), ot('66', '27')),
    C('What is the first book of the Bible?', 'Genesis', 'Genesis is first, then Exodus.', ot('Exodus', 'ORDER'), ot('Matthew', 'MATTHEW')),
    C('What is the second book of the Old Testament?', 'Exodus', 'The first two are Genesis and Exodus.', ot('Mark', 'MATTHEW'), ot('Genesis', 'ORDER')),
    C('How many parts is the Bible divided into?', 'Two', 'The Old Testament and the New Testament.', ot('Three', 'THREE_PARTS'), ot('Five', 'THREE_PARTS')),
    C('Which are the first two books of the Old Testament?', 'Genesis and Exodus', 'Genesis comes first, then Exodus.', ot('Matthew and Mark', 'MATTHEW'), ot('Exodus and Genesis', 'ORDER')),
  ], 'a'),
  F('ot.story', `${HO}DIVISIONS_OF_THE_BIBLE.OLD_TESTAMENT`, 'word', 2, 'finding books', ['Old Testament first, then New Testament.', 'Genesis, Exodus...'], [
    C('Kip opens his Bible at the very first page of the Old Testament. Which book is it?', 'Genesis', 'Genesis is the first book.', ot('Exodus', 'ORDER'), ot('Matthew', 'MATTHEW')),
    C('Wanjiku says the Old Testament has 27 books. What is right?', '39 books', 'The Old Testament has 39.', ot('27 books', '27'), ot('66 books', '27')),
    C('Musa says the Bible has three parts. How many does it have?', 'Two', 'The Bible has two parts.', ot('Three', 'THREE_PARTS'), ot('Four', 'THREE_PARTS')),
    C('Atieno opens to Matthew, thinking the Bible starts there. Where does it really start?', 'At Genesis, then Exodus', 'Matthew is in the New Testament.', ot('At Matthew, then Mark', 'MATTHEW'), ot('At Luke, then John', 'MATTHEW')),
    C('Zuri puts Exodus first. Which book comes before Exodus?', 'Genesis', 'Genesis is before Exodus.', ot('Matthew', 'MATTHEW'), ot('No book', 'ORDER')),
  ], 'b'),

  // ---------------------------------------------------------------- THE CALL OF SAMUEL
  F('samuel.facts', `${HO}BIBLE_STORY_THE_CALL_OF_.SAMUEL`, 'direct', 1, 'what happened when God called', ['1 Samuel 3:3-10.', 'Samuel ran to Eli three times. Then he answered God.'], [
    C('Who was calling Samuel in the night?', 'The Lord', 'It was God calling, not Eli.', sm('Eli', 'ELI_CALLED'), sm('A friend', 'ELI_CALLED')),
    C('How many times did Samuel run to Eli?', 'Three times', 'Samuel ran to Eli three times.', sm('Once', 'ONCE'), sm('Never', 'ONCE')),
    C('What did Samuel say when he knew it was God?', '"Speak; your servant is listening."', 'Samuel was ready to listen.', sm('"I am sleeping."', 'WORDS'), sm('"Who is it?"', 'WORDS')),
    C('Was Samuel a boy or an old man?', 'A boy', 'Samuel was a boy serving in the house of the Lord.', sm('An old man', 'ADULT'), sm('A grandfather', 'ADULT')),
    C('Did God call Samuel only once?', 'No, God called again and again', 'God kept calling until Samuel answered.', sm('Yes, only once', 'ONCE'), sm('Yes, then stopped', 'ONCE')),
  ], 'a'),
  F('samuel.lesson', `${HO}BIBLE_STORY_THE_CALL_OF_.SAMUEL`, 'word', 2, 'listening to God', ['God can speak to children.', 'Answer: "Speak; your servant is listening."'], [
    C('Kamau says Eli kept calling Samuel. Who really called?', 'God', 'Eli knew it was the Lord calling.', sm('Eli', 'ELI_CALLED'), sm('Samuel\'s mother', 'ELI_CALLED')),
    C('Rehema thinks God only speaks to adults. What does Samuel\'s story show?', 'God spoke to a boy', 'Samuel was a boy when God called him.', sm('God only calls old men', 'ADULT'), sm('Samuel was a grown man', 'ADULT')),
    C('Ouma thinks Samuel answered, "Who is it?" What did he say?', '"Speak; your servant is listening."', 'Samuel said he was listening.', sm('"Who is it?"', 'WORDS'), sm('"Let me sleep."', 'WORDS')),
    C('What lesson does Samuel teach a child?', 'Listen to God and obey', 'Samuel was ready to listen and obey.', sm('Wait for Eli to call', 'ELI_CALLED'), sm('God calls only once', 'ONCE')),
    C('Wanjala says God gave up after one call. What really happened?', 'God called many times', 'God called Samuel again and again.', sm('He called once', 'ONCE'), sm('He called no more', 'ONCE')),
  ], 'b'),

  // ---------------------------------------------------------------- DANIEL IN THE LIONS' DEN
  F('daniel.facts', `${HO}BIBLE_STORY_DANIEL_IN_TH.DANIEL`, 'direct', 1, 'what happened to Daniel', ['Daniel 6.', 'God sent his angel to shut the lions\' mouths.'], [
    C('How many times a day did Daniel pray?', 'Three times', 'Daniel prayed three times a day.', dn('Once', 'TIMES'), dn('Seven times', 'TIMES')),
    C('Did Daniel stop praying when the new law came?', 'No, he kept on praying', 'Daniel still prayed at his window.', dn('Yes, to obey the king', 'STOPPED'), dn('Yes, for thirty days', 'STOPPED')),
    C('Why did the lions not hurt Daniel?', 'God\'s angel shut their mouths', 'Daniel said God\'s angel shut the lions\' mouths.', dn('Daniel fought them off', 'FOUGHT'), dn('The lions were all asleep', 'FOUGHT')),
    C('How did King Darius feel about Daniel in the den?', 'Upset, hoping Daniel was safe', 'The king liked Daniel and was glad he lived.', dn('Glad, he wanted Daniel to die', 'KING_BAD'), dn('Happy he was in danger', 'KING_BAD')),
    C('Where was Daniel thrown?', 'Into a pit of lions', 'Daniel was thrown into the lions\' pit.', dn('Into a fire to fight', 'FOUGHT'), dn('Into a river', 'FOUGHT')),
  ], 'a'),
  F('daniel.lessons', `${HO}BIBLE_STORY_DANIEL_IN_TH.DANIEL`, 'word', 2, 'lessons from Daniel', ['Keep praying. God protects those who trust him.', 'Daniel did not fight the lions.'], [
    C('Juma says Daniel stopped praying so he would not be punished. What did Daniel do?', 'He kept praying', 'Daniel prayed to God as before.', dn('He stopped', 'STOPPED'), dn('He prayed to the king', 'STOPPED')),
    C('Wambui pictures Daniel kneeling at his open window towards Jerusalem. Each day he knelt there...', 'three times', 'Daniel prayed three times a day.', dn('once', 'TIMES'), dn('seven times', 'TIMES')),
    C('Kip says Daniel was strong and fought the lions. What saved him?', 'God shut the lions\' mouths', 'God sent his angel to protect him.', dn('He fought them', 'FOUGHT'), dn('They were full', 'FOUGHT')),
    C('In Neema\'s play, King Darius cheers when Daniel goes to the lions. What should the king do instead?', 'Look sad and hope God saves him', 'The king hurried in the morning to see Daniel.', dn('Cheer, he wants him dead', 'KING_BAD'), dn('Laugh at Daniel', 'KING_BAD')),
    C('Friends laugh at Achieng for praying before lunch. What lesson from Daniel helps her?', 'Keep praying to God', 'Daniel kept praying even when it was hard.', dn('Stop praying', 'STOPPED'), dn('Pray only once a week', 'TIMES')),
  ], 'b'),

  // ---------------------------------------------------------------- THE WIDOW OF ZAREPHATH
  F('widow.facts', `${HO}THE_BIBLE_STORY_THE_WIDO.WIDOW_ZAREPHATH`, 'direct', 1, 'what happened at Zarephath', ['1 Kings 17:7-16.', 'The flour and oil did not run out.'], [
    C('How much food did the widow have?', 'A little flour and oil', 'She had only a handful of flour and a little oil.', wd('Plenty of food', 'PLENTY'), wd('A full store', 'PLENTY')),
    C('Who visited the widow?', 'Elijah', 'God sent the prophet Elijah.', wd('Jesus', 'JESUS'), wd('Moses', 'JESUS')),
    C('What happened to the flour and oil?', 'They did not run out', 'God kept the flour and oil from running out.', wd('They ran out the next day', 'RAN_OUT'), wd('They were finished', 'RAN_OUT')),
    C('Why did Elijah ask for bread first?', 'To show God would provide', 'Elijah promised God would keep the flour and oil going.', wd('He was greedy', 'SELFISH'), wd('He wanted all her food', 'SELFISH')),
    C('Who was the widow cooking for?', 'Herself and her son', 'She planned a last meal for herself and her son.', wd('A big party', 'PLENTY'), wd('Jesus and his friends', 'JESUS')),
  ], 'a'),
  F('widow.lessons', `${HO}THE_BIBLE_STORY_THE_WIDO.WIDOW_ZAREPHATH`, 'word', 2, 'God provides', ['The widow obeyed and shared.', 'God provided every day.'], [
    C('Kamau says the widow had a full store of food. What did she have?', 'A handful of flour', 'She had very little food.', wd('Plenty', 'PLENTY'), wd('Many sacks', 'PLENTY')),
    C('Moraa says, "Elijah was greedy to eat before the boy." What is the better answer?', 'To show God would provide', 'God would not let her flour run out.', wd('He was greedy', 'SELFISH'), wd('He did not care about her', 'SELFISH')),
    C('In Ali\'s drawing, Jesus knocks at the widow\'s door. Who should be there?', 'Elijah', 'The prophet Elijah came.', wd('Jesus', 'JESUS'), wd('Peter', 'JESUS')),
    C('Faith thinks the flour ran out the next day. What happened?', 'It did not run out', 'God kept the flour and oil from running out.', wd('It ran out', 'RAN_OUT'), wd('It lasted one day', 'RAN_OUT')),
    C('Kioko\'s family has only a small cake when visitors arrive, but they cut it to share. What lesson does the widow teach?', 'God provides for those who share', 'The widow shared and God provided.', wd('Never share when food is little', 'SELFISH'), wd('Food always runs out', 'RAN_OUT')),
  ], 'b'),
];
