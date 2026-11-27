// ============================================================================
// GRADE 1 CHRISTIAN RELIGIOUS EDUCATION, PART B: the life of Jesus (his birth, the boy Jesus in the temple, his baptism, the
// wedding at Cana, healing Simon's mother-in-law), Christian living (sharing at home, the boy with five loaves and two fish,
// obeying parents, telling the truth, thanking parents) and the Church (the house of God, times of prayer). Written offline
// on 19 Nov 2026 from the curriculum map, from the Good News Bible passages the KICD design names (Luke 2:4-13, Luke
// 2:42-51, Matthew 3:13-15, John 2:1-10, Luke 4:38-39, John 6:1-14, Ephesians 6:1-3, Ephesians 4:25, Matthew 21:13).
// The obedience family always says a child never obeys anyone asking for a secret or something unsafe. Children are six:
// the shortest questions, three options, read aloud. Every family stays reviewed:false until a CRE teacher signs it off.
// ============================================================================
import { C, w, F } from './cre_g1_lib.js';

const EA = 'THE_EA.';
const CH = 'CHRIST.';
const TC = 'THE_CH.';
const bj = w('M_C1_BJ_'), tb = w('M_C1_TB_'), ba = w('M_C1_BAP_'), ca = w('M_C1_CANA_'), si = w('M_C1_SIM_'), sh = w('M_C1_SH_'), bl = w('M_C1_BL_');
const op = w('M_C1_OP_'), tr = w('M_C1_TR_'), tp = w('M_C1_TP_'), ch = w('M_C1_CH_'), pt = w('M_C1_PT_');

export const FAMILIES = [
  // ---------------------------------------------------------------- THE BIRTH OF JESUS
  F('birth.facts', `${EA}THE_BIRTH_OF_JESUS_CHRIS.BIRTH_JESUS`, 'direct', 1, 'where and how Jesus was born', ['Luke 2:4-13.', 'There was no room in the inn. Jesus lay in a manger.'], [
    C('In which town was Jesus born?', 'Bethlehem', 'Mary and Joseph went to Bethlehem.', bj('Nazareth', 'NAZARETH'), bj('Nairobi', 'NAZARETH')),
    C('Where was baby Jesus laid?', 'In a manger', 'Mary laid him in a manger.', bj('In a hospital bed', 'HOSPITAL'), bj('In a big house', 'HOSPITAL')),
    C('Why did Mary and Joseph not stay in the inn?', 'There was no room', 'The inn was full.', bj('They stayed in the inn', 'INN_ROOM'), bj('They had a room there', 'INN_ROOM')),
    C('Who told the shepherds the good news?', 'An angel', 'An angel told the shepherds.', bj('The wise men', 'WISE_ANGEL'), bj('A king', 'WISE_ANGEL')),
    C('What did the angels sing?', '"Glory to God in the highest heaven"', 'Many angels praised God.', bj('The wise men sang it', 'WISE_ANGEL'), bj('Nothing, they stayed in the inn', 'INN_ROOM')),
  ]),
  F('birth.play', `${EA}THE_BIRTH_OF_JESUS_CHRIS.BIRTH_JESUS`, 'word', 2, 'the Christmas play', ['Put each part of the story in the right place.', 'Bethlehem, a manger, an angel and shepherds.'], [
    C('In Kamau\'s Christmas play, Jesus is born in a hospital. Where should it be?', 'In a manger', 'Jesus was laid in a manger.', bj('A hospital', 'HOSPITAL'), bj('A hotel room', 'HOSPITAL')),
    C('Wanjiru paints a sign for the play: "Jesus born here in Nazareth". What should the sign say?', 'Born here in Bethlehem', 'Jesus was born in Bethlehem.', bj('Born here in Nazareth', 'NAZARETH'), bj('Born here in Nairobi', 'NAZARETH')),
    C('In the play, the innkeeper gives Mary and Joseph a nice room. What should he say?', '"There is no room"', 'There was no room for them in the inn.', bj('"Here is a big room"', 'INN_ROOM'), bj('"Stay in my best room"', 'INN_ROOM')),
    C('Otieno plays a wise man telling the shepherds the news. Who should tell them?', 'An angel', 'An angel told the shepherds.', bj('A wise man', 'WISE_ANGEL'), bj('Herod', 'WISE_ANGEL')),
    C('Why do Christians sing at Christmas, like the angels?', 'Jesus the Saviour was born', 'We praise God for Jesus\' birth.', bj('Jesus was born in Nairobi', 'NAZARETH'), bj('Wise men sang first', 'WISE_ANGEL')),
  ]),

  // ---------------------------------------------------------------- THE BOY JESUS IN THE TEMPLE
  F('temple.facts', `${EA}JESUS_CHRIST_IN_THE_TEMP.TEMPLE_BOY`, 'direct', 1, 'Jesus at twelve', ['Luke 2:42-51.', 'Jesus listened and asked questions, then went home and obeyed.'], [
    C('How old was Jesus in this story?', 'Twelve', 'Jesus was twelve years old.', tb('A baby', 'BABY'), tb('One year old', 'BABY')),
    C('Where did Mary and Joseph find Jesus?', 'In the temple', 'They found him in the temple.', tb('In the market', 'LOST_PLAY'), tb('Playing outside', 'LOST_PLAY')),
    C('What was Jesus doing with the teachers?', 'Listening and asking questions', 'Jesus listened and asked good questions.', tb('Shouting at them', 'TEACHING_ADULTS'), tb('Being rude to them', 'TEACHING_ADULTS')),
    C('Did Jesus go home with his parents?', 'Yes, and he obeyed them', 'Jesus went home and obeyed them.', tb('No, he refused', 'DISOBEYED'), tb('No, he stayed', 'DISOBEYED')),
    C('What did Jesus call the temple?', 'His Father\'s house', 'Jesus said he had to be in his Father\'s house.', tb('A playground', 'LOST_PLAY'), tb('A market', 'LOST_PLAY')),
  ]),
  F('temple.story', `${EA}JESUS_CHRIST_IN_THE_TEMP.TEMPLE_BOY`, 'word', 2, 'obeying like Jesus', ['Jesus loved God\'s house and obeyed his parents.', 'He was twelve, not a baby.'], [
    C('Juma draws baby Jesus in the temple with the teachers. How old should Jesus be?', 'Twelve', 'Jesus was twelve.', tb('A baby', 'BABY'), tb('A newborn', 'BABY')),
    C('Neema thinks Jesus was lost playing at the market. Where was he?', 'In the temple', 'He was in the temple, his Father\'s house.', tb('At the market', 'LOST_PLAY'), tb('At a friend\'s house', 'LOST_PLAY')),
    C('Kip says Jesus shouted at the teachers. What did Jesus really do?', 'Listened and asked questions', 'Jesus was respectful.', tb('Shouted at them', 'TEACHING_ADULTS'), tb('Told them off rudely', 'TEACHING_ADULTS')),
    C('Back in Nazareth, Mary asked Jesus to help. Luke 2:51 tells us Jesus...', 'obeyed them', 'Luke 2:51 says he was obedient to them.', tb('refused to help', 'DISOBEYED'), tb('ran back to the temple', 'DISOBEYED')),
    C('Mama asks Wambui to come to church. What can Wambui learn from Jesus?', 'Go gladly and obey', 'Jesus loved God\'s house and obeyed.', tb('Refuse and play', 'DISOBEYED'), tb('Play at the market', 'LOST_PLAY')),
  ]),

  // ---------------------------------------------------------------- THE BAPTISM OF JESUS
  F('baptism.facts', `${EA}BAPTISM_OF_JESUS_CHRIST.BAPTISM_JESUS`, 'direct', 1, 'where and who', ['Matthew 3:13-15.', 'John the Baptist, in the River Jordan.'], [
    C('Who baptised Jesus?', 'John the Baptist', 'John baptised Jesus.', ba('Peter', 'PETER'), ba('A pastor', 'PETER')),
    C('Where was Jesus baptised?', 'In the River Jordan', 'Jesus was baptised in the River Jordan.', ba('In a church', 'CHURCH'), ba('In Lake Victoria', 'LAKE')),
    C('How did John feel about baptising Jesus?', 'Humble before Jesus', 'John said Jesus should baptise him.', ba('Proud of himself', 'JOHN_PROUD'), ba('Pleased with himself', 'JOHN_PROUD')),
    C('Was Jesus baptised in a lake?', 'No, in a river', 'It was the River Jordan.', ba('Yes, Lake Victoria', 'LAKE'), ba('Yes, the Sea of Galilee', 'LAKE')),
    C('Which word fits John at the baptism?', 'Humble', 'John said Jesus was greater.', ba('Proud', 'JOHN_PROUD'), ba('Peter', 'PETER')),
  ], 'a'),
  F('baptism.story', `${EA}BAPTISM_OF_JESUS_CHRIST.BAPTISM_JESUS`, 'word', 2, 'John\'s humility', ['John was humble.', 'Name the river and the person.'], [
    C('In Otieno\'s picture, Peter pours water on Jesus. Whom should he draw instead?', 'John the Baptist', 'John baptised Jesus.', ba('Peter', 'PETER'), ba('Paul', 'PETER')),
    C('Achieng draws the baptism inside a church. Where should she draw it?', 'At the River Jordan', 'Jesus was baptised in the River Jordan.', ba('In a church', 'CHURCH'), ba('In a school', 'CHURCH')),
    C('Kamau writes that Jesus was baptised in Lake Victoria. What is right?', 'The River Jordan', 'It was the River Jordan.', ba('Lake Victoria', 'LAKE'), ba('The Indian Ocean', 'LAKE')),
    C('Faith thinks John was proud to baptise Jesus. How did John feel?', 'Humble', 'John said Jesus should baptise him.', ba('Proud', 'JOHN_PROUD'), ba('Better than Jesus', 'JOHN_PROUD')),
    C('Kip is chosen to lead the class line. How can he be humble like John?', 'Be kind and not boast', 'John was humble.', ba('Boast to everyone', 'JOHN_PROUD'), ba('Say he is the best', 'JOHN_PROUD')),
  ], 'b'),

  // ---------------------------------------------------------------- THE WEDDING AT CANA
  F('cana.facts', `${EA}WEDDING_AT_CANA_OF_GALIL.CANA`, 'direct', 1, 'water into wine', ['John 2:1-10.', 'Mary said, "Do whatever he tells you."'], [
    C('What ran out at the wedding?', 'The wine', 'The wine ran out.', ca('The food', 'FOOD'), ca('The bread', 'FOOD')),
    C('What did the water become?', 'Wine', 'Jesus turned the water into wine.', ca('Milk', 'MILK'), ca('Juice', 'MILK')),
    C('Where did the new wine come from?', 'From water, by a miracle', 'It was a miracle.', ca('Jesus bought it', 'SHOP'), ca('From a shop in town', 'SHOP')),
    C('Did the servants obey Jesus?', 'Yes, they filled the jars', 'They did what Jesus told them.', ca('No, they refused', 'SERVANTS_NO'), ca('No, they ran away', 'SERVANTS_NO')),
    C('What did Mary tell the servants?', '"Do whatever he tells you"', 'Mary told them to obey Jesus.', ca('"Go to the shop"', 'SHOP'), ca('"Do not listen"', 'SERVANTS_NO')),
  ]),
  F('cana.story', `${EA}WEDDING_AT_CANA_OF_GALIL.CANA`, 'word', 2, 'obeying at Cana', ['The servants obeyed and saw a miracle.', 'Water became wine.'], [
    C('At Wanza\'s pretend wedding, the plates of food are empty. In the Bible story, what was empty?', 'The wine jars', 'The wine ran out.', ca('The food plates', 'FOOD'), ca('The cake tins', 'FOOD')),
    C('In Baraka\'s play, Jesus goes to buy more wine. What should Jesus do?', 'Turn water into wine', 'Jesus did a miracle.', ca('Buy wine', 'SHOP'), ca('Send for more from town', 'SHOP')),
    C('Mumbi pours white milk from the jars in her play. What should come out?', 'Wine', 'It became the best wine.', ca('Milk', 'MILK'), ca('Tea', 'MILK')),
    C('Kevin acts a servant who refuses to fill the jars. What should the servant do?', 'Obey and fill the jars', 'The servants obeyed.', ca('Refuse', 'SERVANTS_NO'), ca('Run away', 'SERVANTS_NO')),
    C('The teacher asks the class to tidy up. What do the Cana servants teach?', 'Obey at once', 'The servants obeyed and saw a miracle.', ca('Refuse to help', 'SERVANTS_NO'), ca('Wait for someone to buy help', 'SHOP')),
  ]),

  // ---------------------------------------------------------------- SIMON'S MOTHER-IN-LAW
  F('simon.facts', `${EA}HEALING_SIMON_S_MOTHER_I.SIMON_MIL`, 'direct', 1, 'how Jesus healed her', ['Luke 4:38-39.', 'She had a high fever. She got up and served them.'], [
    C('What was wrong with Simon\'s mother-in-law?', 'A high fever', 'She was sick with a high fever.', si('A broken leg', 'LEG'), si('A cut hand', 'LEG')),
    C('How did Jesus heal her?', 'He spoke to the fever', 'Jesus spoke and the fever left.', si('He gave her medicine', 'MEDICINE'), si('He gave her tablets', 'MEDICINE')),
    C('What did she do after she was healed?', 'Got up and served them', 'She showed her thanks by serving.', si('Went back to sleep', 'SLEPT'), si('Stayed in bed', 'SLEPT')),
    C('Who was she?', 'His wife\'s mother', 'A mother-in-law is the mother of your husband or wife.', si('Simon\'s own mother', 'MOTHER'), si('Simon\'s sister', 'MOTHER')),
    C('How did she show she was thankful?', 'By serving them', 'She got up and served them.', si('By sleeping', 'SLEPT'), si('By taking medicine', 'MEDICINE')),
  ]),
  F('simon.story', `${EA}HEALING_SIMON_S_MOTHER_I.SIMON_MIL`, 'word', 2, 'thankful like her', ['She served to say thank you.', 'Jesus healed with a word.'], [
    C('Juma says she had a broken leg. What was her sickness?', 'A high fever', 'She had a high fever.', si('A broken leg', 'LEG'), si('A sore foot', 'LEG')),
    C('Neema thinks Jesus gave her tablets. What did Jesus do?', 'Spoke to the fever', 'Jesus ordered the fever to leave.', si('Gave tablets', 'MEDICINE'), si('Gave syrup', 'MEDICINE')),
    C('In the play, the healed woman lies down to sleep. What should she do?', 'Get up and serve', 'She got up at once and served them.', si('Sleep', 'SLEPT'), si('Rest all day', 'SLEPT')),
    C('Kip says she was Simon\'s own mother. Who was she?', 'His wife\'s mother', 'She was Simon\'s mother-in-law.', si('His own mother', 'MOTHER'), si('His aunt', 'MOTHER')),
    C('Grandma cooked for Wanjiku. How can Wanjiku say thank you like Simon\'s mother-in-law?', 'Help and serve her', 'Serving others shows thanks.', si('Go to sleep', 'SLEPT'), si('Do nothing', 'SLEPT')),
  ]),

  // ---------------------------------------------------------------- SHARING AT HOME
  F('share.home', `${CH}SHARING.SHARE_HOME`, 'direct', 1, 'what a family shares', ['We share food, water, chairs and the radio.', 'We do not share a toothbrush, towel or comb.'], [
    C('Which item does a family share?', 'The table', 'A family shares the table.', sh('A towel', 'TOWEL'), sh('A comb', 'TOWEL')),
    C('Why do families share?', 'Sharing shows love', 'Sharing shows we love each other.', sh('There is no reason', 'WHY'), sh('To get more for yourself', 'GREEDY')),
    C('Who should get the biggest piece?', 'Share fairly with all', 'Sharing is fair.', sh('The one who grabs first', 'GREEDY'), sh('The fastest child', 'GREEDY')),
    C('Whose is the family TV?', 'Everyone\'s', 'The TV is shared by all.', sh('Only the child who likes it', 'TV_MINE'), sh('Only mine', 'TV_MINE')),
    C('Is a towel shared by the whole family?', 'No, each has one', 'A towel is personal.', sh('Yes', 'TOWEL'), sh('Yes, all use one', 'TOWEL')),
  ], 'a'),
  F('share.homestory', `${CH}SHARING.SHARE_HOME`, 'word', 2, 'sharing kindly', ['Share fairly and kindly.', 'Some personal things are kept for one person.'], [
    C('Kamau grabs the biggest piece of chapati first. Is it fair?', 'No, share fairly', 'Sharing is fair, not grabbing.', sh('Yes, he was first', 'GREEDY'), sh('Yes, the fastest wins', 'GREEDY')),
    C('Achieng wants to watch cartoons while her brother wants the news. Whose is the TV?', 'The whole family\'s', 'The TV is shared.', sh('Achieng\'s', 'TV_MINE'), sh('Only the one who likes it', 'TV_MINE')),
    C('Otieno\'s sister wants to use his towel. What should he say?', 'Use your own towel', 'Towels are personal.', sh('Yes, families share towels', 'TOWEL'), sh('Yes, anyone can', 'TOWEL')),
    C('Mama asks why we share food at home. What should Zuri say?', 'We love each other', 'Sharing shows love.', sh('I do not know', 'WHY'), sh('So I get more', 'GREEDY')),
    C('There are four oranges and four children. What should they do?', 'One each', 'Sharing fairly shows love.', sh('The first grabs all', 'GREEDY'), sh('Keep them, no reason to share', 'WHY')),
  ], 'a'),

  // ---------------------------------------------------------------- THE BOY WITH FIVE LOAVES AND TWO FISH
  F('boy.facts', `${CH}SHARING.BOY_LOAVES`, 'direct', 1, 'the boy who shared', ['John 6:1-14.', 'Five loaves, two fish, twelve baskets.'], [
    C('What did the little boy have?', 'Five loaves and two fish', 'He had five loaves and two fish.', bl('Two loaves and five fish', 'NUMBERS'), bl('Five fish and two loaves', 'NUMBERS')),
    C('What did the boy do with his food?', 'Gave it to Jesus', 'The boy shared his food.', bl('Kept it', 'KEPT'), bl('Ate it all', 'KEPT')),
    C('How many people ate?', 'A very large crowd', 'About five thousand men ate.', bl('Only a few', 'FEW'), bl('Just the boy', 'FEW')),
    C('What happened to the leftovers?', 'Twelve baskets were filled', 'Nothing was wasted.', bl('They were thrown away', 'WASTE'), bl('Dogs ate them', 'WASTE')),
    C('How many baskets of food were left over?', 'Twelve', 'Twelve baskets were gathered.', bl('None, all thrown away', 'WASTE'), bl('One, a few ate', 'FEW')),
  ], 'c'),
  F('boy.story', `${CH}SHARING.BOY_LOAVES`, 'word', 2, 'sharing what we have', ['The boy shared his small lunch.', 'Do not waste food.'], [
    C('In Wambui\'s play, the boy runs off with his basket. What should he do?', 'Give it to Jesus', 'He shared it.', bl('Hide it', 'KEPT'), bl('Eat it alone', 'KEPT')),
    C('Ouma says the boy had two loaves and five fish. What is right?', 'Five loaves and two fish', 'Five loaves, two fish.', bl('Two loaves, five fish', 'NUMBERS'), bl('Seven fish', 'NUMBERS')),
    C('In the play, only three people eat. How many should eat?', 'A huge crowd', 'About five thousand men ate.', bl('Three', 'FEW'), bl('Only the disciples', 'FEW')),
    C('After lunch, Kioko throws his leftover rice in the bin. What did the disciples do with leftovers?', 'Gathered them up', 'They gathered twelve baskets so nothing was wasted.', bl('Threw them away', 'WASTE'), bl('Left them on the grass', 'WASTE')),
    C('Faith has a small snack and her friend has none. What would the boy do?', 'Share it', 'The boy shared what he had.', bl('Keep it', 'KEPT'), bl('Throw half away', 'WASTE')),
  ], 'c'),

  // ---------------------------------------------------------------- OBEYING PARENTS
  F('obey.why', `${CH}OBEDIENCE.OBEY_PARENTS`, 'direct', 1, 'why we obey parents', ['Ephesians 6:1: children, obey your parents, for this is right.', 'Never obey anyone who asks for a secret or something unsafe.'], [
    C('Why should children obey their parents?', 'God says it is right', 'Ephesians 6:1 says it is the right thing to do.', op('Only so they are not told off', 'FEAR'), op('Only out of fear', 'FEAR')),
    C('Mum asks you to come now. Is "later" the same as obeying?', 'No, obey now', 'Obeying means doing it when asked.', op('Yes, later is fine', 'LATER'), op('Yes, tomorrow is fine', 'LATER')),
    C('Whom should children obey at home?', 'Both parents', 'We obey father and mother.', op('Only Mum', 'MOTHER_ONLY'), op('Only the mother', 'MOTHER_ONLY')),
    C('An adult asks you to keep a secret and go with him alone. Should you obey?', 'No, tell a parent', 'Never obey such an adult.', op('Yes, obey all adults', 'ANY_ADULT'), op('Yes, he is a grown-up', 'ANY_ADULT')),
    C('What does Ephesians 6:3 promise to those who obey?', 'Things will go well', 'It will go well with you.', op('Nothing', 'FEAR'), op('Only that they are not told off', 'FEAR')),
  ]),
  F('obey.story', `${CH}OBEDIENCE.OBEY_PARENTS`, 'word', 2, 'obeying at home', ['Obey because it is right and keeps you safe.', 'Unsafe or secret requests are never obeyed.'], [
    C('Baba asks Juma to bring water. Juma says, "Later." What should he do?', 'Bring it now', 'Obeying means doing it when asked.', op('Wait till later', 'LATER'), op('Do it tomorrow', 'LATER')),
    C('Neema obeys Mama but not Baba. What is right?', 'Obey both parents', 'We obey father and mother.', op('Only Mama', 'MOTHER_ONLY'), op('Only the mother', 'MOTHER_ONLY')),
    C('Kip obeys only so he will not be punished. What is a better reason?', 'It pleases God', 'Obeying parents is right.', op('Fear is the reason', 'FEAR'), op('There is no reason', 'FEAR')),
    C('A neighbour tells Akinyi to come to his house alone and keep it secret. What should she do?', 'Say no and tell her mother', 'Never go alone or keep such secrets.', op('Go, he is an adult', 'ANY_ADULT'), op('Go and keep the secret', 'ANY_ADULT')),
    C('Mama says, "Do not touch the jiko." Why should Wanjiru obey?', 'It keeps her safe', 'Obeying parents keeps us safe.', op('Only so Mama is not cross', 'FEAR'), op('She can touch it later', 'LATER')),
  ]),

  // ---------------------------------------------------------------- TELLING THE TRUTH
  F('truth.reasons', `${CH}HONESTY.TRUTH_G1`, 'direct', 1, 'why we tell the truth', ['Ephesians 4:25: everyone must tell the truth.', 'God hears every word.'], [
    C('Why should we tell the truth?', 'God wants us to', 'Ephesians 4:25 says tell the truth.', tr('Lies are fun', 'FUN_LIE'), tr('A lie nobody hears is fine', 'GOD_SEE')),
    C('Is a lie for fun still a lie?', 'Yes', 'Every lie is a lie.', tr('No, it is a joke', 'FUN_LIE'), tr('No, it is fun', 'FUN_LIE')),
    C('You pick up a friend\'s eraser. What should you do?', 'Give it back', 'It belongs to your friend.', tr('Keep it', 'PICK'), tr('Hide it', 'PICK')),
    C('You spilt the milk. What should you say?', '"I did it, sorry"', 'Owning up is honest.', tr('"My sister did it"', 'BLAME'), tr('"The cat did it"', 'BLAME')),
    C('Is a lie fine if nobody hears it?', 'No, God hears', 'God knows every word.', tr('Yes', 'GOD_SEE'), tr('Yes, if it is quiet', 'GOD_SEE')),
  ]),
  F('truth.story', `${CH}HONESTY.TRUTH_G1`, 'word', 2, 'being honest', ['Own up, give back, speak the truth.', 'People trust those who tell the truth.'], [
    C('Kamau broke a cup and says his little brother did it. What should he do?', 'Say he did it', 'Blaming others is a lie.', tr('Blame his brother', 'BLAME'), tr('Blame the dog', 'BLAME')),
    C('Achieng tells a lie and laughs, "It was only for fun!" Was it a lie?', 'Yes, it was a lie', 'A lie for fun is still a lie.', tr('No, it was fun', 'FUN_LIE'), tr('No, it was a joke', 'FUN_LIE')),
    C('Otieno finds his friend\'s eraser on the floor. What should he do?', 'Give it back', 'It belongs to his friend.', tr('Keep it', 'PICK'), tr('Put it in his bag', 'PICK')),
    C('Zuri tells a tiny lie in a whisper to her doll. Did God hear it?', 'Yes, God hears it', 'God hears even whispers.', tr('No, nobody heard', 'GOD_SEE'), tr('No, it was soft', 'GOD_SEE')),
    C('Why do friends trust Mutua?', 'He tells the truth', 'People trust truthful friends.', tr('He tells fun lies', 'FUN_LIE'), tr('He keeps found things', 'PICK')),
  ]),

  // ---------------------------------------------------------------- THANKING PARENTS
  F('thanks.parents', `${CH}THANKFULNESS.THANK_PARENTS`, 'direct', 1, 'ways to thank parents', ['Say thank you, help, obey, pray for them, give a hug.', 'Thank parents and guardians every day.'], [
    C('Which is a way to thank your parents?', 'Help them and say thanks', 'Words and help show thanks.', tp('Only buy them a present', 'GIFT_ONLY'), tp('Only give them money', 'GIFT_ONLY')),
    C('Should you thank Mum for food?', 'Yes, every day', 'We thank parents for food.', tp('No, it is her job', 'DUTY'), tp('No, she must cook', 'DUTY')),
    C('How often should you thank your parents?', 'Often, every day', 'We thank them often.', tp('Once a year', 'ONCE'), tp('Only on birthdays', 'ONCE')),
    C('Should you thank a grandmother who cares for you?', 'Yes', 'We thank guardians and grandparents too.', tp('No, only parents', 'GUARDIAN'), tp('No, only Mum and Dad', 'GUARDIAN')),
    C('Which is a way to say thank you without money?', 'Give a hug', 'Hugs and help say thank you.', tp('There is none', 'GIFT_ONLY'), tp('Wait a year', 'ONCE')),
  ]),
  F('thanks.parentstory', `${CH}THANKFULNESS.THANK_PARENTS`, 'word', 2, 'thankful at home', ['Thank the people who care for you.', 'Thanks can be words, help or a hug.'], [
    C('Juma has no money for a present. How can he thank Baba?', 'Help and say thank you', 'Help and words show thanks.', tp('He cannot thank him', 'GIFT_ONLY'), tp('Only with a present', 'GIFT_ONLY')),
    C('Wambui says she need not thank Mama for supper because it is Mama\'s job. What is true?', 'She should thank her', 'We thank parents for their care.', tp('It is Mama\'s job', 'DUTY'), tp('Mama does not need thanks', 'DUTY')),
    C('Kip thanked his parents at Christmas and says that is enough for the year. What is better?', 'Thank them every day', 'We thank parents often.', tp('Once a year', 'ONCE'), tp('Only at Christmas', 'ONCE')),
    C('Amani lives with his auntie. Should he thank her?', 'Yes', 'We thank guardians who care for us.', tp('No, only parents', 'GUARDIAN'), tp('No, she is not his mother', 'GUARDIAN')),
    C('Mama washes Neema\'s uniform. What can Neema do?', 'Say thank you and hug her', 'A hug and words show thanks.', tp('Nothing, it is Mama\'s duty', 'DUTY'), tp('Wait for her birthday', 'ONCE')),
  ]),

  // ---------------------------------------------------------------- THE HOUSE OF GOD
  F('church.respect', `${TC}A_HOUSE_OF_GOD.CHURCH_G1`, 'direct', 1, 'respecting the house of God', ['The church is a place to worship God.', 'Walk quietly, listen and keep it clean.'], [
    C('What do Christians do in church?', 'Worship God', 'We pray, sing and listen to God\'s word.', ch('Run and play', 'PLAYGROUND'), ch('Buy things', 'SHOP')),
    C('How should you move in church?', 'Walk quietly', 'We respect God\'s house.', ch('Run around', 'PLAYGROUND'), ch('Shout and play', 'PLAYGROUND')),
    C('Can a church meet under a tree or in a small room?', 'Yes, it is still a church', 'The church is God\'s people meeting to worship.', ch('No, only a stone building', 'BUILDING_ONLY'), ch('No, only big buildings', 'BUILDING_ONLY')),
    C('What should you do with sweet papers in church?', 'Put them in the bin', 'We keep God\'s house clean.', ch('Drop them on the floor', 'DIRTY'), ch('Leave them on the seat', 'DIRTY')),
    C('Is church a place to buy sweets?', 'No, it is for worship', 'Church is for worship.', ch('Yes', 'SHOP'), ch('Yes, like a shop', 'SHOP')),
  ]),
  F('church.story', `${TC}A_HOUSE_OF_GOD.CHURCH_G1`, 'word', 2, 'in church on Sunday', ['Think: is it worship and respect?', 'God\'s house is kept clean and quiet.'], [
    C('During the service, Kevin runs between the benches. What should he do?', 'Sit and listen', 'Church is for worship, not play.', ch('Keep running', 'PLAYGROUND'), ch('Play tag', 'PLAYGROUND')),
    C('Wanza\'s church meets in a classroom. Her cousin says it is not a real church. What is true?', 'It is a church', 'A church is people worshipping God.', ch('Only stone buildings count', 'BUILDING_ONLY'), ch('Only big churches count', 'BUILDING_ONLY')),
    C('Ali drops a sweet paper under his seat in church. What should he do?', 'Pick it up for the bin', 'We keep God\'s house clean.', ch('Leave it', 'DIRTY'), ch('Kick it away', 'DIRTY')),
    C('Moraa brings shillings to church to buy a toy there. What should she know?', 'Church is for worship', 'Church is for worship.', ch('Church sells toys', 'SHOP'), ch('Church is a shop', 'SHOP')),
    C('How can Baraka help in God\'s house?', 'Arrange the chairs neatly', 'Serving keeps God\'s house tidy.', ch('Run on the chairs', 'PLAYGROUND'), ch('Throw papers', 'DIRTY')),
  ]),

  // ---------------------------------------------------------------- TIMES OF PRAYER
  F('prayer.times', `${TC}A_HOUSE_OF_PRAYER.PRAYER_TIMES`, 'direct', 1, 'when and how we pray', ['We can pray in the morning, at meals, at bedtime, anytime.', 'A simple prayer: thank you, please, sorry.'], [
    C('Where can you pray?', 'Anywhere', 'We can pray at home, school or church.', pt('Only in church', 'CHURCH_ONLY'), pt('Only on Sunday', 'CHURCH_ONLY')),
    C('Must a prayer be long with big words?', 'No, short prayers are good', 'God hears simple prayers.', pt('Yes, long with big words', 'LONG'), pt('Yes, it must be long', 'LONG')),
    C('Is prayer only asking for things?', 'No, also thanks and sorry', 'Prayer is talking to God.', pt('Yes, only asking', 'ASK_ONLY'), pt('Yes, only for gifts', 'ASK_ONLY')),
    C('When can you pray?', 'Every day, anytime', 'We pray at many times of the day.', pt('Only when sick', 'SICK_ONLY'), pt('Only in trouble', 'SICK_ONLY')),
    C('Which is a time to pray?', 'Before meals', 'We thank God before meals.', pt('Only in church', 'CHURCH_ONLY'), pt('Only when sick', 'SICK_ONLY')),
  ], 'b'),
  F('prayer.story', `${TC}A_HOUSE_OF_PRAYER.PRAYER_TIMES`, 'word', 2, 'talking to God', ['Prayer is talking to God: thank you, please, sorry.', 'God hears short prayers anywhere.'], [
    C('Juma wakes up in the morning. Can he pray at home?', 'Yes, anywhere', 'We can pray at home.', pt('No, only in church', 'CHURCH_ONLY'), pt('No, wait for Sunday', 'CHURCH_ONLY')),
    C('Wanjiru says, "Thank you, God, for today. Amen." Is it a real prayer?', 'Yes, God hears it', 'God hears short prayers.', pt('No, it is too short', 'LONG'), pt('No, it needs big words', 'LONG')),
    C('Kip prays only to ask for toys. What else can he say to God?', 'Thank you and sorry', 'Prayer is more than asking.', pt('Only asking', 'ASK_ONLY'), pt('Nothing else', 'ASK_ONLY')),
    C('Neema prays only when she is sick. When else can she pray?', 'Every day', 'We pray at all times.', pt('Only when sick', 'SICK_ONLY'), pt('Only in trouble', 'SICK_ONLY')),
    C('At bedtime, what can Amani say to God?', 'Thank you for today', 'A bedtime prayer can thank God.', pt('Nothing, only church prayers count', 'CHURCH_ONLY'), pt('Only a long prayer', 'LONG')),
  ], 'b'),
];
