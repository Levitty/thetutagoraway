// ============================================================================
// GRADE 3 CHRISTIAN RELIGIOUS EDUCATION, PART A: Creation (male and female, coping with feelings, the family, Adam and Eve)
// and the Holy Bible (the Bible as God's word, the New Testament). Written offline on 19 Nov 2026 from the curriculum map. Bible facts asked are those of
// the Good News Bible passages the KICD design names; where translations differ in wording the question asks the event, not
// the words. Children are seven and eight: short questions, three options, read aloud. Nothing denominational is asked.
// Every family stays reviewed:false until a CRE teacher signs it off (cre_g3_signed.js).
// ============================================================================
import { C, w, F } from './cre_g3_lib.js';

const SA = 'CREATI.SELF_AWARENESS.';
const MF = 'CREATI.MY_FAMILY.';
const AE = 'CREATI.ADAM_AND_EVE.';
const BW = 'THE_BI.THE_BIBLE_AS_THE_WORD_OF.';
const gn = w('M_C3_GEN_'), cp = w('M_C3_COPE_'), fa = w('M_C3_FAM_'), ae = w('M_C3_AE_'), bi = w('M_C3_BIB_'), nt = w('M_C3_NT_');

export const FAMILIES = [
  // ---------------------------------------------------------------- MALE AND FEMALE
  F('gender.genesis', `${SA}GENDER`, 'direct', 1, 'what Genesis 1:27 says', ['Genesis 1:27 says God made people male and female.', 'God made both and loves both.'], [
    C('Who made people male and female?', 'God', 'Genesis 1:27 says God created them male and female.', gn('Their parents decided', 'PEOPLE_MADE_SELVES'), gn('The doctor decided', 'PEOPLE_MADE_SELVES')),
    C('Whom does God love more, boys or girls?', 'He loves both the same', 'God made boys and girls and loves them equally.', gn('Boys', 'BOYS_BETTER'), gn('Girls', 'BOYS_BETTER')),
    C('God made people in his own image. What does that mean?', 'We are like God in some ways, such as loving', 'Being in God\'s image does not mean having his face.', gn('We have God\'s face', 'IMAGE_LOOKS'), gn('We look exactly like God', 'IMAGE_LOOKS')),
    C('A boy is a boy because...', 'God made him male', 'God made him a boy. Chores and games do not decide it.', gn('He plays football', 'ACTIVITIES'), gn('He does not cook', 'ACTIVITIES')),
    C('In Genesis 1:27, how did God create human beings?', 'Male and female', 'The verse says God created them male and female.', gn('Boys first, they are better', 'BOYS_BETTER'), gn('People made themselves', 'PEOPLE_MADE_SELVES')),
  ]),
  F('gender.story', `${SA}GENDER`, 'word', 2, 'boys and girls made by God', ['Think about who decides a child is a boy or a girl.', 'God made each child with love.'], [
    C('Achieng likes football. Her cousin says that makes her a boy. What is true?', 'She is a girl, God made her female', 'Games do not change who God made us.', gn('Football has made her a boy', 'ACTIVITIES'), gn('Her parents can choose for her', 'PEOPLE_MADE_SELVES')),
    C('Kamau says God loves boys more than girls. What should we tell him?', 'God loves boys and girls the same', 'God made both and loves both.', gn('He is right, boys are loved more', 'BOYS_BETTER'), gn('God loves the girls more', 'BOYS_BETTER')),
    C('Otieno helps his mother cook. A friend says he is a girl. What is true?', 'He is a boy, God made him male', 'Helping to cook does not change who God made him.', gn('Cooking has made him a girl', 'ACTIVITIES'), gn('He chose to be a boy himself', 'PEOPLE_MADE_SELVES')),
    C('Wanjiru asks if we have God\'s face because we are made in his image. What do you say?', 'No, we can love and care like him', 'Being in God\'s image is about who we are, not our faces.', gn('Yes, our faces are like his', 'IMAGE_LOOKS'), gn('Yes, we look just like him', 'IMAGE_LOOKS')),
    C('A new baby is born to Mama Baraka. Who made the baby a boy?', 'God', 'God makes each person male or female.', gn('His parents chose', 'PEOPLE_MADE_SELVES'), gn('He will choose later by his games', 'ACTIVITIES')),
  ]),

  // ---------------------------------------------------------------- COPING WITH FEELINGS
  F('cope.ways', `${SA}COPE_FEELINGS`, 'direct', 1, 'good ways to cope', ['Pray, talk to someone, sing or rest.', 'Hitting or hiding the feeling does not help.'], [
    C('What is a good thing to do when you are sad?', 'Pray and talk to a parent', 'Telling someone and praying helps.', cp('Hide it from everyone', 'HIDE'), cp('Hit someone', 'HIT')),
    C('What is a good thing to do when you are angry?', 'Walk away and calm down', 'Calming down helps. Hitting does not.', cp('Hit back', 'HIT'), cp('Break something', 'HIT')),
    C('How can you share your joy?', 'Sing and thank God', 'We share joy by singing and thanking God.', cp('Laugh at others', 'HAPPY_SHOW'), cp('Show off to friends', 'HAPPY_SHOW')),
    C('Does God care about a child\'s small worries?', 'Yes, he cares about all of them', 'We can pray to God about every feeling.', cp('No, only big problems', 'PRAY_NOT'), cp('No, children are too small', 'PRAY_NOT')),
    C('Should a sad feeling be kept secret forever?', 'No, tell someone you trust', 'Sharing a sad feeling helps.', cp('Yes, always', 'HIDE'), cp('Yes, so nobody knows', 'HIDE')),
  ]),
  F('cope.story', `${SA}COPE_FEELINGS`, 'word', 2, 'what should the child do', ['Think about what helps the feeling and does not hurt anyone.', 'God and people who love us help.'], [
    C('Juma\'s friend pushed him. Juma is angry. What should he do?', 'Tell the teacher and calm down', 'Hitting back makes it worse.', cp('Push him back', 'HIT'), cp('Keep it inside forever', 'HIDE')),
    C('Amina is sad because her grandmother is sick. What can help her?', 'Praying and telling her mother', 'God cares, and so does her mother.', cp('Hiding her tears', 'HIDE'), cp('God does not mind small things', 'PRAY_NOT')),
    C('Kiprop won the race. How should he show he is happy?', 'Thank God and smile', 'Joy is shared kindly, not by mocking.', cp('Laugh at the losers', 'HAPPY_SHOW'), cp('Boast all day', 'HAPPY_SHOW')),
    C('Neema is afraid of the dark. She thinks God will not mind her small fear. What is true?', 'God cares, she can pray', 'God cares about every feeling.', cp('God only hears big problems', 'PRAY_NOT'), cp('She must hide it', 'HIDE')),
    C('Mutua lost his pencil and feels like crying. What helps?', 'Telling his teacher', 'Talking about a sad feeling helps.', cp('Taking another child\'s pencil', 'HIT'), cp('Keeping quiet forever', 'HIDE')),
  ]),

  // ---------------------------------------------------------------- THE FAMILY
  F('family.members', `${MF}FAMILY_MEMBERS`, 'direct', 1, 'nuclear or extended family', ['The nuclear family is father, mother, brothers and sisters.', 'The extended family adds grandparents, uncles, aunts and cousins.'], [
    C('Is a grandmother in the nuclear or the extended family?', 'The extended family', 'Grandparents are in the extended family.', fa('The nuclear family, she lives with us', 'GRANDMA_NUCLEAR'), fa('Neither', 'ONLY_PARENTS')),
    C('My mother\'s brother is my...', 'Uncle', 'A mother\'s brother is an uncle too.', fa('Not an uncle, only Dad\'s brother is', 'UNCLE_SIDE'), fa('Cousin', 'COUSIN')),
    C('My uncle\'s son is my...', 'Cousin', 'An uncle\'s child is a cousin.', fa('Brother', 'COUSIN'), fa('Uncle', 'UNCLE_SIDE')),
    C('A child lives with a guardian, not her parents. Does she have a family?', 'Yes, she has a family', 'A guardian and the child are a family.', fa('No, she needs both parents', 'ONLY_PARENTS'), fa('No, only parents make a family', 'ONLY_PARENTS')),
    C('Who is in the nuclear family?', 'Father, mother and their children', 'The nuclear family is parents and children.', fa('Grandparents and cousins', 'GRANDMA_NUCLEAR'), fa('Cousins only', 'COUSIN')),
  ]),
  F('family.tree', `${MF}FAMILY_MEMBERS`, 'word', 2, 'how we are related', ['Say who is the father or mother of whom.', 'Then name the relation.'], [
    C('Shiku\'s grandmother lives in their house. Is she part of the nuclear family?', 'No, she is extended family', 'Living together does not make a grandmother nuclear family.', fa('Yes, she lives there', 'GRANDMA_NUCLEAR'), fa('Yes, everyone in the house is', 'GRANDMA_NUCLEAR')),
    C('Kioko plays with Mutua, his aunt\'s son. What is Mutua to Kioko?', 'His cousin', 'An aunt\'s child is a cousin.', fa('His brother', 'COUSIN'), fa('His uncle', 'UNCLE_SIDE')),
    C('Wanjiku\'s mother has a brother called Peter. What is Peter to Wanjiku?', 'Her uncle', 'A mother\'s brother is an uncle.', fa('Not her uncle', 'UNCLE_SIDE'), fa('Her cousin', 'COUSIN')),
    C('Baraka lives with his grandfather, who cares for him. Does Baraka have a family?', 'Yes', 'A child and the guardian who cares for him are a family.', fa('No, he has no parents there', 'ONLY_PARENTS'), fa('No, a family needs a father and mother', 'ONLY_PARENTS')),
    C('Mama Zawadi\'s mother visits. What is she to Zawadi?', 'Her grandmother', 'My mother\'s mother is my grandmother.', fa('Her aunt', 'UNCLE_SIDE'), fa('Her sister', 'COUSIN')),
  ]),

  // ---------------------------------------------------------------- ADAM AND EVE
  F('adam.story', `${AE}FIRST_PEOPLE`, 'direct', 1, 'what Genesis 2 and 3 say', ['God made Adam from the soil and Eve from Adam\'s rib.', 'Eve ate first, then gave to Adam.'], [
    C('What did God use to make Adam?', 'Soil from the ground', 'Genesis 2:7 says God formed Adam from the soil.', ae('A rib', 'EVE_FROM_DUST'), ae('A tree', 'GOD_ALLOWED')),
    C('What did God use to make Eve?', 'A rib from Adam', 'Genesis 2:21-22 says God made Eve from Adam\'s rib.', ae('Soil, like Adam', 'EVE_FROM_DUST'), ae('Dust from the garden', 'EVE_FROM_DUST')),
    C('What fruit does the Bible say they ate?', 'It does not name the fruit', 'The Bible says "the fruit". It does not say apple.', ae('An apple', 'APPLE'), ae('A mango', 'APPLE')),
    C('Who ate the fruit first?', 'Eve', 'Eve ate first, then gave some to Adam.', ae('Adam', 'ADAM_FIRST_ATE'), ae('Adam, then Eve', 'ADAM_FIRST_ATE')),
    C('Could Adam and Eve eat from every tree?', 'No, not from one tree', 'God told them not to eat from the tree of the knowledge of good and bad.', ae('Yes, every tree', 'GOD_ALLOWED'), ae('Yes, God allowed it', 'GOD_ALLOWED')),
  ], 'a'),
  F('adam.disobey', `${AE}FIRST_PEOPLE`, 'word', 2, 'how they disobeyed', ['Think of the order: God\'s rule, the snake, Eve, then Adam.', 'They chose to disobey God\'s one rule.'], [
    C('In the garden, the snake spoke to Eve about the fruit. What did Eve do next?', 'She ate it and gave some to Adam', 'Genesis 3:6 says she ate, then gave to Adam.', ae('Adam ate first and gave it to her', 'ADAM_FIRST_ATE'), ae('She ate an apple only', 'APPLE')),
    C('Wekesa says God let Adam and Eve eat any fruit. What did God really say?', 'Do not eat from one tree', 'God gave one rule about one tree.', ae('Eat from every tree', 'GOD_ALLOWED'), ae('Eat only apples', 'APPLE')),
    C('Lisa draws Eve being made from soil like Adam. What should she draw?', 'Eve made from Adam\'s rib', 'God made Eve from Adam\'s rib.', ae('Eve made from soil', 'EVE_FROM_DUST'), ae('Eve made from a tree', 'EVE_FROM_DUST')),
    C('The teacher asks how Adam and Eve disobeyed. What is the best answer?', 'They ate the fruit God told them not to eat', 'They broke God\'s one rule.', ae('They ate an apple God allowed', 'APPLE'), ae('God allowed it, so they did not disobey', 'GOD_ALLOWED')),
    C('Kevin says Adam picked the fruit and fed Eve. Is he right?', 'No, Eve ate first', 'Eve ate first, then Adam.', ae('Yes', 'ADAM_FIRST_ATE'), ae('Yes, Adam was first', 'ADAM_FIRST_ATE')),
  ], 'b'),

  // ---------------------------------------------------------------- RESULTS OF DISOBEDIENCE
  F('adam.results', `${AE}DISOBEY_RESULTS`, 'direct', 1, 'the results of disobedience', ['Disobedience had results.', 'Think of hiding, hard work, pain, death and leaving the garden.'], [
    C('After they ate, what did Adam and Eve do when God came?', 'They hid from God', 'They were afraid and hid.', ae('They played a game', 'HID_PLAY'), ae('Nothing happened', 'NO_RESULT')),
    C('What happened to the ground?', 'It was cursed, so work became hard', 'Genesis 3:17-19 says man would work hard and sweat for food.', ae('It was blessed', 'ANIMALS_CURSE'), ae('Food grew by itself', 'ANIMALS_CURSE')),
    C('Where did Adam and Eve go in the end?', 'Out of the Garden of Eden', 'God sent them out of the garden.', ae('They stayed in the garden', 'GARDEN_STAY'), ae('They lost only one tree', 'GARDEN_STAY')),
    C('Did their disobedience have results?', 'Yes, many results', 'Disobeying God brought hard results.', ae('No, God just forgave them', 'NO_RESULT'), ae('No, nothing changed', 'NO_RESULT')),
    C('What would happen to people one day, as Genesis 3:19 says?', 'They would die and return to the soil', 'People would go back to the soil they came from.', ae('Nothing, they would live forever', 'NO_RESULT'), ae('They would stay in Eden', 'GARDEN_STAY')),
  ]),
  F('adam.lessons', `${AE}DISOBEY_RESULTS`, 'word', 2, 'what disobedience brought', ['Each result came from one wrong choice.', 'Think about what changed for Adam and Eve.'], [
    C('Zuri says Adam and Eve hid in the bushes to play. Why did they really hide?', 'They were afraid after disobeying', 'They hid because they had done wrong.', ae('They were playing a game', 'HID_PLAY'), ae('They were looking for fruit', 'HID_PLAY')),
    C('Musa says Adam got food easily after leaving the garden. What does Genesis say?', 'He had to work hard and sweat', 'The ground was cursed, so work was hard.', ae('Food grew easily for him', 'ANIMALS_CURSE'), ae('The ground was blessed', 'ANIMALS_CURSE')),
    C('Nekesa thinks Adam and Eve kept living in Eden. What really happened?', 'God sent them out of the garden', 'They had to leave the Garden of Eden.', ae('They stayed there for ever', 'GARDEN_STAY'), ae('They only lost one tree', 'GARDEN_STAY')),
    C('Ouma says nothing changed because God forgave them at once. What is true?', 'Their disobedience had results', 'They hid, had to work hard and left the garden.', ae('Nothing changed for them', 'NO_RESULT'), ae('They lived for ever after', 'NO_RESULT')),
    C('What can a child learn from the results of Adam and Eve\'s disobedience?', 'Disobeying God brings trouble', 'Their story shows obeying God matters.', ae('Disobeying has no results', 'NO_RESULT'), ae('Hiding is a fun game', 'HID_PLAY')),
  ]),

  // ---------------------------------------------------------------- THE BIBLE AS GOD'S WORD
  F('bible.word', `${BW}BIBLE_WORD`, 'direct', 1, 'how the Bible differs', ['2 Timothy 3:16 says all Scripture is inspired by God.', 'Many people wrote it, led by God.'], [
    C('Why is the Bible different from other books?', 'It is God\'s word, inspired by God', '2 Timothy 3:16 says all Scripture is inspired by God.', bi('It is big', 'BIG_BOOK'), bi('It has thin pages', 'BIG_BOOK')),
    C('Who wrote the whole Bible?', 'Many people, led by God', 'God inspired many writers.', bi('The pastor', 'PASTOR_WROTE'), bi('One man', 'PASTOR_WROTE')),
    C('Is the Bible just a storybook?', 'No, it is God\'s word', 'The Bible teaches and guides us.', bi('Yes, like any storybook', 'STORYBOOK'), bi('Yes, it has stories', 'STORYBOOK')),
    C('Where can the Bible guide us?', 'Every day, everywhere', 'The Bible guides us in daily life.', bi('Only in church', 'ONLY_CHURCH'), bi('Only on Sunday', 'ONLY_CHURCH')),
    C('What is the Bible useful for, says 2 Timothy 3:16?', 'Teaching and correcting', 'Scripture is useful for teaching the truth and correcting faults.', bi('Only for nice stories', 'STORYBOOK'), bi('Only for church', 'ONLY_CHURCH')),
  ]),
  F('bible.story', `${BW}BIBLE_WORD`, 'word', 2, 'using the Bible', ['Think: who inspired it and when do we use it?', 'We handle the Bible with respect.'], [
    C('Otieno says the Bible is special only because it is thick. What is the real reason?', 'It is God\'s word', 'The Bible is inspired by God.', bi('It is thick', 'BIG_BOOK'), bi('It is heavy', 'BIG_BOOK')),
    C('Wanjiru reads her Bible only on Sunday. When else can it help her?', 'Every day at home and school', 'The Bible guides us every day.', bi('Never, only in church', 'ONLY_CHURCH'), bi('Only when the pastor reads', 'ONLY_CHURCH')),
    C('Jabali thinks his pastor wrote the Bible. What is true?', 'God inspired many writers', 'The Bible was written by many people led by God.', bi('The pastor wrote it', 'PASTOR_WROTE'), bi('One teacher wrote it', 'PASTOR_WROTE')),
    C('Moraa puts her storybook and Bible side by side. How are they different?', 'The Bible is God\'s word', 'Storybooks are written by people. The Bible is inspired by God.', bi('They are the same', 'STORYBOOK'), bi('The Bible has bigger pages', 'BIG_BOOK')),
    C('Kip is unsure whether to tell the truth. How can the Bible help him?', 'It teaches what is right', 'The Bible teaches and corrects us in daily life.', bi('It cannot, it is for church', 'ONLY_CHURCH'), bi('It is only stories', 'STORYBOOK')),
  ]),

  // ---------------------------------------------------------------- THE NEW TESTAMENT
  F('nt.books', `${BW}NEW_TESTAMENT`, 'direct', 1, 'books of the New Testament', ['The New Testament has 27 books. The Old Testament has 39.', 'The Gospels are Matthew, Mark, Luke and John.'], [
    C('How many books are in the New Testament?', '27', 'The New Testament has 27 books.', nt('39', '39'), nt('66', '39')),
    C('Which is one of the four Gospels?', 'Luke', 'The four Gospels are Matthew, Mark, Luke and John.', nt('Acts', 'ACTS_GOSPEL'), nt('Genesis', 'ACTS_GOSPEL')),
    C('Which Gospel comes first?', 'Matthew', 'The order is Matthew, Mark, Luke, John.', nt('John', 'ORDER'), nt('Luke', 'ORDER')),
    C('Where are the Gospels found?', 'In the New Testament', 'The Gospels begin the New Testament.', nt('In the Old Testament', 'GOSPEL_OT'), nt('After Revelation', 'ORDER')),
    C('Which list is the four Gospels in order?', 'Matthew, Mark, Luke, John', 'This is the order in the Bible.', nt('John, Luke, Mark, Matthew', 'ORDER'), nt('Matthew, Mark, Luke, Acts', 'ACTS_GOSPEL')),
  ], 'b'),
  F('nt.gospels', `${BW}NEW_TESTAMENT`, 'word', 2, 'finding the Gospels', ['The Gospels tell of the life of Jesus.', 'They are the first four books of the New Testament.'], [
    C('Achieng wants to read about the life of Jesus. Which book should she open?', 'Mark', 'Mark is a Gospel. The Gospels tell of Jesus.', nt('Genesis', 'GOSPEL_OT'), nt('Acts', 'ACTS_GOSPEL')),
    C('Baraka says the New Testament has 39 books. What is right?', '27 books', 'The Old Testament has 39. The New Testament has 27.', nt('39 books', '39'), nt('66 books', '39')),
    C('Faith says John is the first Gospel. Which is first?', 'Matthew', 'Matthew comes first, then Mark, Luke and John.', nt('John', 'ORDER'), nt('Mark', 'ORDER')),
    C('Kevin looks for Matthew in the Old Testament. Where should he look?', 'In the New Testament', 'Matthew begins the New Testament.', nt('Old Testament', 'GOSPEL_OT'), nt('In Genesis', 'GOSPEL_OT')),
    C('Wambui names the Gospels: Matthew, Mark, Luke and Acts. Which is wrong?', 'Acts', 'The fourth Gospel is John, not Acts.', nt('Mark', 'ORDER'), nt('Matthew', 'ORDER')),
  ], 'c'),
];
