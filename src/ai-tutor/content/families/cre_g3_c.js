// ============================================================================
// GRADE 3 CHRISTIAN RELIGIOUS EDUCATION, PART C: Christian living (honesty and Ananias and Sapphira, thankfulness,
// forgiveness and the unforgiving servant, trusted adults, chores) and the Church (the Lord's Prayer and postures, Pentecost,
// the fruit of the Spirit). Written offline on 19 Nov 2026 from the curriculum map, from the Good News Bible passages the
// KICD design names (Acts 5:1-11, Psalm 136:1, Matthew 18:21-35, Colossians 3:23, Matthew 6:9-13, Acts 2:1-4, Galatians
// 5:22-23). Where translations differ in wording (the number of times to forgive, the lines of the Lord's Prayer, the fruit
// named humility or gentleness) the question avoids the disputed word. The trusted-adults family names a trusted adult and
// Childline 116 every time and never blames the child: a CRE teacher and the child psychology reviewer read it first.
// Every family stays reviewed:false until a CRE teacher signs it off (cre_g3_signed.js).
// ============================================================================
import { C, w, F } from './cre_g3_lib.js';

const CH = 'CHRIST.';
const TC = 'THE_CH.';
const an = w('M_C3_ANA_'), th = w('M_C3_THK_'), fo = w('M_C3_FOR_'), tr = w('M_C3_TRU_'), re = w('M_C3_RES_'), pr = w('M_C3_PRA_'), pe = w('M_C3_PEN_'), fr = w('M_C3_FRU_');

export const FAMILIES = [
  // ---------------------------------------------------------------- ANANIAS AND SAPPHIRA, AND OTHER PEOPLE'S PROPERTY
  F('honesty.ananias', `${CH}HONESTY.ANANIAS`, 'direct', 1, 'what Ananias did wrong', ['Acts 5:1-11.', 'They pretended they gave all the money.'], [
    C('What was the wrong that Ananias and Sapphira did?', 'They lied about the money', 'Peter said they had lied to God.', an('They kept some money', 'KEPT_WRONG'), an('They sold their land', 'KEPT_WRONG')),
    C('To whom did Ananias lie, Peter said?', 'To God', 'Peter said, "You have lied to God."', an('Only to people', 'LIE_PEOPLE'), an('To nobody, nobody knew', 'LIE_PEOPLE')),
    C('You find a pen on the floor at school. Whose is it?', 'It belongs to its owner', 'Finding a thing does not make it yours.', an('It is yours now', 'PICK_FOUND'), an('Finders keepers', 'PICK_FOUND')),
    C('Can you take a friend\'s rubber without asking if you return it?', 'No, ask first', 'We ask before we use what is not ours.', an('Yes, if you return it', 'BORROW_KEEP'), an('Yes, friends share', 'BORROW_KEEP')),
    C('Is a lie wrong even if nobody finds out?', 'Yes, God knows', 'God sees every lie.', an('No, only if found out', 'LIE_PEOPLE'), an('No, it is a secret', 'LIE_PEOPLE')),
  ], 'a'),
  F('honesty.story', `${CH}HONESTY.ANANIAS`, 'word', 2, 'respecting property', ['Ask first, give back, tell the truth.', 'Things we find belong to someone.'], [
    C('Mutua finds fifty shillings in class. What should he do?', 'Give it to the teacher', 'The money belongs to someone else.', an('Keep it, he found it', 'PICK_FOUND'), an('Spend it quietly', 'PICK_FOUND')),
    C('Wanjiru takes Amina\'s crayons without asking and plans to return them. Is it right?', 'No, she must ask first', 'Using things without asking is not honest.', an('Yes, she will return them', 'BORROW_KEEP'), an('Yes, crayons are small', 'BORROW_KEEP')),
    C('Kevin says Ananias did wrong only because he kept some money. What was the real wrong?', 'He lied that it was all the money', 'Keeping some was allowed. Lying was the sin.', an('Keeping some money', 'KEPT_WRONG'), an('Selling the land', 'KEPT_WRONG')),
    C('Neema broke a cup and said her brother did it. Nobody knows. Was it wrong?', 'Yes, it was a lie to God too', 'God sees even when people do not.', an('No, nobody knows', 'LIE_PEOPLE'), an('No, it was only a cup', 'LIE_PEOPLE')),
    C('Mama gives Baraka twenty shillings for the church offering. What should he do?', 'Give it all at church', 'Honesty means giving what was given for God.', an('Keep some and say he gave it all', 'KEPT_WRONG'), an('Keep it, nobody will know', 'LIE_PEOPLE')),
  ], 'c'),

  // ---------------------------------------------------------------- THANKFULNESS
  F('thanks.ways', `${CH}THANKFULNESS.THANK_GOD`, 'direct', 1, 'ways and reasons to thank God', ['We thank God by praying, singing, giving and helping.', 'Psalm 136:1: give thanks to the Lord, because he is good.'], [
    C('Psalm 136:1 says give thanks to the Lord because...', 'He is good', 'We thank God because he is good.', th('We are good', 'PSALM'), th('We got a gift', 'ONLY_GIFTS')),
    C('Where can we thank God?', 'Anywhere, at any time', 'We can thank God at home, at school, anywhere.', th('Only in church', 'ONLY_CHURCH'), th('Only on Sunday', 'ONLY_CHURCH')),
    C('When should we thank God?', 'Every day', 'We thank God every day, not only for new things.', th('Only when we get a gift', 'ONLY_GIFTS'), th('Only at Christmas', 'ONLY_GIFTS')),
    C('Should we thank God for our teachers?', 'Yes, they teach and guide us', 'Teachers are a gift from God.', th('No, they are paid', 'TEACHER_PAID'), th('No, it is their job', 'TEACHER_PAID')),
    C('Which is a way of thanking God?', 'Saying grace before meals', 'Grace thanks God for food.', th('Only going to church', 'ONLY_CHURCH'), th('Thanking only for new shoes', 'ONLY_GIFTS')),
  ], 'a'),
  F('thanks.story', `${CH}THANKFULNESS.THANK_GOD`, 'word', 2, 'thankful every day', ['Think of family, friends and teachers.', 'God is good even on ordinary days.'], [
    C('Juma thanks God only on his birthday when he gets presents. What should he learn?', 'Thank God every day', 'God is good every day.', th('Only for presents', 'ONLY_GIFTS'), th('Only on birthdays', 'ONLY_GIFTS')),
    C('Achieng says her teacher is paid, so there is no need to thank God for her. What is true?', 'We thank God for teachers', 'Teachers teach and guide us. We thank God for them.', th('No need, she is paid', 'TEACHER_PAID'), th('Only thank for parents', 'TEACHER_PAID')),
    C('Kip learns his memory verse wrongly: "...because we are good." Which ending is right?', 'Because he is good', 'The psalm says God is good.', th('Because we are good', 'PSALM'), th('Because we get gifts', 'ONLY_GIFTS')),
    C('Wambui wants to thank God at school before lunch. Can she?', 'Yes, she can pray anywhere', 'We can thank God anywhere.', th('No, only in church', 'ONLY_CHURCH'), th('No, wait for Sunday', 'ONLY_CHURCH')),
    C('Why should Otieno thank God for his friends?', 'They play with him and help him', 'Friends are a gift from God.', th('Only if they give him gifts', 'ONLY_GIFTS'), th('He should not', 'TEACHER_PAID')),
  ], 'b'),

  // ---------------------------------------------------------------- THE UNFORGIVING SERVANT
  F('forgive.story', `${CH}FORGIVENESS.UNFORGIVING_SERVANT`, 'direct', 1, 'what happened in the story', ['Matthew 18:21-35.', 'The king forgave a huge debt. The servant would not forgive a small one.'], [
    C('Peter asked if he should forgive seven times. What did Jesus say?', 'Not seven, but many more times', 'Jesus said we keep on forgiving.', fo('Seven times only', 'SEVEN'), fo('Seven, then stop', 'SEVEN')),
    C('The first servant begged the king on his knees. The king...', 'forgave all the debt', 'The king took pity and forgave him.', fo('refused to forgive him', 'KING_REFUSED'), fo('put him in prison', 'KING_REFUSED')),
    C('How much did the fellow servant owe?', 'A small amount', 'He owed far less than the first servant.', fo('More than the first servant', 'SMALL_DEBT'), fo('A huge amount', 'SMALL_DEBT')),
    C('What did the first servant do to the fellow servant?', 'He would not forgive him', 'He had him thrown into prison.', fo('He forgave him', 'KING_REFUSED'), fo('He forgot about it', 'FORGET')),
    C('Does forgiving mean the wrong never happened?', 'No, it means letting go of anger', 'We forgive even when we remember the wrong.', fo('Yes, it never happened', 'FORGET'), fo('Yes, you must forget at once', 'FORGET')),
  ]),
  F('forgive.lessons', `${CH}FORGIVENESS.UNFORGIVING_SERVANT`, 'word', 2, 'forgiving others', ['God forgives us, so we forgive others.', 'We forgive again and again.'], [
    C('Kamau forgave his sister six times. Now he says he will stop at seven. What did Jesus teach?', 'Keep on forgiving', 'Jesus said to forgive many more times.', fo('Stop at seven', 'SEVEN'), fo('Seven is the rule', 'SEVEN')),
    C('In Zawadi\'s retelling, the king refuses to forgive the first servant. What really happened?', 'The king forgave him everything', 'The king forgave the whole debt.', fo('The king refused', 'KING_REFUSED'), fo('The king sold him', 'KING_REFUSED')),
    C('Musa thinks the fellow servant owed more. Who owed more?', 'The first servant', 'The first servant owed the king a huge debt.', fo('The fellow servant', 'SMALL_DEBT'), fo('They owed the same', 'SMALL_DEBT')),
    C('Atieno forgave her friend but still feels sad. Did she forgive?', 'Yes, forgiving is not forgetting', 'We can forgive and still remember.', fo('No, she must forget first', 'FORGET'), fo('No, it must never have happened', 'FORGET')),
    C('A classmate says sorry for taking Wekesa\'s pencil again. What should Wekesa do?', 'Forgive him again', 'Jesus teaches us to forgive again and again.', fo('Refuse, as the servant did', 'KING_REFUSED'), fo('Forgive only seven times', 'SEVEN')),
  ]),

  // ---------------------------------------------------------------- TRUSTED ADULTS
  F('trust.who', `${CH}TRUST.TRUSTED_ADULTS`, 'direct', 1, 'whom to tell', ['Tell a parent, a teacher, the head teacher, the police or Childline 116.', 'It is never the child\'s fault.'], [
    C('Someone touches you in a wrong way and says, "Keep it secret." What should you do?', 'Tell a trusted adult', 'A secret touch must always be told.', tr('Keep the secret', 'SECRET_KEEP'), tr('Keep it because an adult asked', 'SECRET_KEEP')),
    C('Is it a child\'s fault if someone touches them wrongly?', 'No, never', 'It is never the child\'s fault.', tr('Yes, sometimes', 'OWN_FAULT'), tr('Yes, if they did not run', 'OWN_FAULT')),
    C('Which number can a child call for help in Kenya?', 'Childline 116', 'Childline 116 helps children.', tr('Nobody, keep quiet', 'TELL_ONCE'), tr('Only a neighbour', 'KNOWN_SAFE')),
    C('Is everyone the family knows always safe?', 'No, tell if anyone hurts you', 'Even a known person can do wrong.', tr('Yes, always', 'KNOWN_SAFE'), tr('Yes, if they are relatives', 'KNOWN_SAFE')),
    C('You told one adult and they did not listen. What next?', 'Tell another trusted adult', 'Keep telling until someone helps.', tr('Give up, nobody else', 'TELL_ONCE'), tr('Keep quiet now', 'TELL_ONCE')),
  ], 'b'),
  F('trust.story', `${CH}TRUST.TRUSTED_ADULTS`, 'word', 2, 'staying safe', ['Say no, go away, tell.', 'Parents, teachers, the head teacher, a pastor or the police can help.'], [
    C('A visitor tells Akinyi, "Do not tell your mother what I did." What should Akinyi do?', 'Tell her mother', 'A secret like this must be told.', tr('Keep the secret', 'SECRET_KEEP'), tr('Obey the visitor', 'SECRET_KEEP')),
    C('Kioko thinks he caused a bad touch because he was alone. Whose fault is it?', 'Never Kioko\'s', 'It is never the child\'s fault.', tr('Kioko\'s', 'OWN_FAULT'), tr('Kioko\'s for being alone', 'OWN_FAULT')),
    C('A relative does something that makes Wanjiku afraid. She thinks relatives are always safe. What should she do?', 'Tell a trusted adult', 'Anyone who hurts a child must be reported.', tr('Keep quiet, he is family', 'KNOWN_SAFE'), tr('Nothing, relatives are safe', 'KNOWN_SAFE')),
    C('Ouma told his aunt, but she did not help. What should he do?', 'Tell his teacher', 'If one adult does not help, tell another.', tr('Stop telling anyone', 'TELL_ONCE'), tr('Nobody else will listen', 'TELL_ONCE')),
    C('Who is a trusted adult Faith can tell at school?', 'Her class teacher', 'Teachers keep children safe.', tr('A stranger at the gate', 'KNOWN_SAFE'), tr('Nobody, she must keep secrets', 'SECRET_KEEP')),
  ], 'a'),

  // ---------------------------------------------------------------- CHORES
  F('chores.why', `${CH}RESPONSIBILITY.CHORES`, 'direct', 1, 'chores without a reward', ['Helping at home pleases God and shows love.', 'Colossians 3:23: work as if for the Lord.'], [
    C('Should a child be paid for every chore?', 'No, we help because we love', 'Helping at home is part of a family.', re('Yes, every time', 'PAY'), re('Yes, with sweets', 'PAY')),
    C('Who can wash the dishes at home?', 'Boys and girls', 'Chores are for everyone.', re('Only girls', 'GIRLS_ONLY'), re('Only mothers and girls', 'GIRLS_ONLY')),
    C('When should you do your chores?', 'Even when nobody is watching', 'We work as for the Lord.', re('Only when a parent watches', 'ONLY_WATCHED'), re('Only when told twice', 'ONLY_WATCHED')),
    C('Your brother drops litter. How do you correct him?', 'Tell him kindly to pick it up', 'We correct others gently.', re('Shout at him', 'TELL_TALES'), re('Hit him', 'TELL_TALES')),
    C('Colossians 3:23 says to work as if for...', 'The Lord', 'We work as if for the Lord.', re('A reward', 'PAY'), re('Whoever is watching', 'ONLY_WATCHED')),
  ], 'c'),
  F('chores.story', `${CH}RESPONSIBILITY.CHORES`, 'word', 2, 'a responsible child', ['Do chores gladly, with or without a reward.', 'Correct others kindly.'], [
    C('Baraka says he will fetch water only if Mama gives him ten shillings. What is the better way?', 'Fetch it gladly to help', 'A responsible child helps without a reward.', re('Wait for the money', 'PAY'), re('Ask for sweets first', 'PAY')),
    C('Kiprono says cooking is only for his sisters. What is true?', 'Boys can cook and help too', 'Chores are for everyone in the family.', re('Only girls cook', 'GIRLS_ONLY'), re('Boys never help', 'GIRLS_ONLY')),
    C('Mama has gone to the market. Nekesa\'s bed is not made. What should she do?', 'Make it anyway', 'We do our chores even when nobody watches.', re('Wait until Mama comes back', 'ONLY_WATCHED'), re('Leave it, nobody will see', 'ONLY_WATCHED')),
    C('Odhiambo sees his friend writing on the wall. How should he correct him?', 'Tell him kindly it is wrong', 'Correcting others is done gently.', re('Beat him', 'TELL_TALES'), re('Shout at him', 'TELL_TALES')),
    C('Wanjiku feeds the hens every morning without being asked. What does this show?', 'She is responsible', 'Doing chores gladly shows responsibility.', re('She wants a reward', 'PAY'), re('She is doing a girls\' job', 'GIRLS_ONLY')),
  ], 'c'),

  // ---------------------------------------------------------------- THE LORD'S PRAYER AND POSTURES
  F('prayer.lords', `${TC}PRAYER.LORDS_PRAYER`, 'direct', 1, 'the Lord\'s Prayer and postures', ['Jesus taught the Lord\'s Prayer (Matthew 6:9-13).', 'We may kneel, stand or sit, with eyes closed and heads bowed.'], [
    C('The Lord\'s Prayer was first taught by...', 'Jesus', 'Jesus taught it to his disciples.', pr('Moses', 'WHO_TAUGHT'), pr('Our pastor', 'WHO_TAUGHT')),
    C('How does the Lord\'s Prayer begin?', '"Our Father in heaven"', 'It begins by calling on our Father in heaven.', pr('"Give us today the food we need"', 'ORDER'), pr('"Forgive us the wrongs we have done"', 'ORDER')),
    C('Which is a good way to pray?', 'Kneeling or standing quietly', 'There is more than one respectful posture.', pr('Only kneeling is right', 'ONE_POSTURE'), pr('Looking around and playing', 'PLAY_PRAY')),
    C('Others are praying. What should you do?', 'Close your eyes and be quiet', 'We show respect when people pray.', pr('Play quietly', 'PLAY_PRAY'), pr('Look around', 'PLAY_PRAY')),
    C('Is it wrong to pray sitting down with your head bowed?', 'No, it is respectful too', 'Sitting, kneeling and standing can all be respectful.', pr('Yes, only kneeling counts', 'ONE_POSTURE'), pr('Yes, only standing counts', 'ONE_POSTURE')),
  ]),
  F('prayer.story', `${TC}PRAYER.LORDS_PRAYER`, 'word', 2, 'praying with respect', ['Respect God when you pray.', 'Remember who taught the prayer.'], [
    C('Achieng\'s family kneels to pray. Otieno\'s family stands. Who is right?', 'Both are respectful', 'Different postures can all show respect.', pr('Only Achieng\'s family', 'ONE_POSTURE'), pr('Only Otieno\'s family', 'ONE_POSTURE')),
    C('During assembly prayer, Kip pulls his friend\'s shirt. What should he do?', 'Stand still and pray', 'We do not play while others pray.', pr('Keep playing quietly', 'PLAY_PRAY'), pr('Laugh softly', 'PLAY_PRAY')),
    C('Wambui thinks Moses wrote the Lord\'s Prayer. Who taught it?', 'Jesus', 'Jesus taught the Lord\'s Prayer.', pr('Moses', 'WHO_TAUGHT'), pr('The bishop', 'WHO_TAUGHT')),
    C('Musa starts the Lord\'s Prayer with "Give us today the food we need." What comes first?', '"Our Father in heaven"', 'The prayer begins with "Our Father in heaven".', pr('"Give us today the food we need"', 'ORDER'), pr('"Keep us safe"', 'ORDER')),
    C('Grandma prays sitting because her knees hurt. Is her prayer respectful?', 'Yes', 'God hears us in any respectful posture.', pr('No, she must kneel', 'ONE_POSTURE'), pr('No, only the pastor\'s way', 'WHO_TAUGHT')),
  ], 'b'),

  // ---------------------------------------------------------------- PENTECOST
  F('pentecost.facts', `${TC}THE_HOLY_SPIRIT.PENTECOST`, 'direct', 1, 'what happened at Pentecost', ['Acts 2:1-4.', 'A sound like a strong wind and what looked like tongues of fire.'], [
    C('What did the disciples hear at Pentecost?', 'A sound like a strong wind', 'It sounded like wind, but nothing was blown down.', pe('A storm blew the house down', 'STORM'), pe('Christmas songs', 'CHRISTMAS')),
    C('What rested on each disciple?', 'Something like tongues of fire', 'It looked like fire but did not burn them.', pe('Real fire that burnt them', 'REAL_FIRE'), pe('Hot coals that burnt them', 'REAL_FIRE')),
    C('What did the disciples do after they were filled with the Holy Spirit?', 'They spoke in other languages', 'Acts 2:4 says they spoke in other languages.', pe('They all became rich', 'WORK_MAGIC'), pe('They did magic tricks', 'WORK_MAGIC')),
    C('Is Pentecost the same as Christmas?', 'No, the Holy Spirit came', 'Christmas is Jesus\' birth. Pentecost is the Holy Spirit coming.', pe('Yes, it is the same day', 'CHRISTMAS'), pe('No, it is Easter', 'CHRISTMAS')),
    C('What does the Holy Spirit do for Christians?', 'Helps and guides them', 'The Holy Spirit helps and guides.', pe('Gives magic powers', 'WORK_MAGIC'), pe('Gives them money', 'WORK_MAGIC')),
  ], 'a'),
  F('pentecost.story', `${TC}THE_HOLY_SPIRIT.PENTECOST`, 'word', 2, 'the work of the Holy Spirit', ['The Holy Spirit is a helper and guide.', 'What came at Pentecost looked like fire and sounded like wind.'], [
    C('Juma thinks the disciples\' heads were burnt at Pentecost. What does Acts 2 say?', 'It looked like fire but did not burn', 'They were not burnt.', pe('They were burnt', 'REAL_FIRE'), pe('Their hair caught fire', 'REAL_FIRE')),
    C('Neema says a storm blew the house down at Pentecost. What happened?', 'There was a sound like wind', 'It was a sound like wind from the sky.', pe('A storm broke the house', 'STORM'), pe('The roof flew off', 'STORM')),
    C('Kip asks the Holy Spirit to make him rich. What does the Holy Spirit really do?', 'Helps him to do right', 'The Holy Spirit guides and helps us.', pe('Makes people rich', 'WORK_MAGIC'), pe('Gives magic', 'WORK_MAGIC')),
    C('Lisa says Pentecost is when Jesus was born. What is Pentecost?', 'When the Holy Spirit came', 'Pentecost remembers the Holy Spirit coming.', pe('Jesus\' birthday', 'CHRISTMAS'), pe('When Jesus rose', 'CHRISTMAS')),
    C('Mutua must choose between telling the truth and lying. How can the Holy Spirit help?', 'He guides him to do right', 'The Holy Spirit guides Christians in choices.', pe('He makes lies magic', 'WORK_MAGIC'), pe('He blows a storm', 'STORM')),
  ], 'b'),

  // ---------------------------------------------------------------- FRUIT OF THE SPIRIT
  F('fruit.name', `${TC}THE_HOLY_SPIRIT.FRUIT_SPIRIT`, 'direct', 1, 'name the fruit of the Spirit', ['Galatians 5:22-23: love, joy, peace, patience, kindness, goodness, faithfulness, self-control.', 'They are ways of behaving, not fruit we eat.'], [
    C('Which is a fruit of the Spirit?', 'Kindness', 'Kindness is a fruit of the Spirit.', fr('A mango', 'EAT'), fr('Money', 'MONEY')),
    C('Are the fruit of the Spirit fruits we eat?', 'No, they are ways of behaving', 'The fruit of the Spirit are good ways of living.', fr('Yes, like oranges', 'EAT'), fr('Yes, like bananas', 'EAT')),
    C('How many fruit of the Spirit are there?', 'More than one', 'Galatians names love, joy, peace, patience and more.', fr('Only one, love', 'ONE'), fr('Just love', 'ONE')),
    C('Which one does the Holy Spirit grow in a Christian?', 'Faithfulness', 'Faithfulness is a fruit of the Spirit. Money and cleverness are not.', fr('Being clever', 'MONEY'), fr('Lots of money', 'MONEY')),
    C('Waiting for your turn shows which fruit?', 'Patience', 'Waiting calmly is patience.', fr('Joy', 'STORY_MATCH'), fr('Money', 'MONEY')),
  ], 'c'),
  F('fruit.match', `${TC}THE_HOLY_SPIRIT.FRUIT_SPIRIT`, 'word', 2, 'match the action to the fruit', ['Think about what the child is doing.', 'Sharing is kindness. Waiting is patience.'], [
    C('Chebet helps a friend pick up the books she dropped. Which fruit does she show?', 'Kindness', 'Helping others is kindness.', fr('Patience', 'STORY_MATCH'), fr('A mango', 'EAT')),
    C('Kamau waits quietly in the lunch line. Which fruit is this?', 'Patience', 'Waiting calmly is patience.', fr('Joy', 'STORY_MATCH'), fr('Money', 'MONEY')),
    C('Amina says the fruit of the Spirit are mangoes and bananas. What are they?', 'Good ways of behaving', 'They are love, joy, peace, patience and more.', fr('Fruits we eat', 'EAT'), fr('Only love', 'ONE')),
    C('Ouma thinks love is the only fruit of the Spirit. What do you tell him?', 'There are many, like joy and peace', 'Galatians names many fruit.', fr('Only love', 'ONE'), fr('Love and money', 'MONEY')),
    C('Two friends stop fighting and make up. Which fruit do they show?', 'Peace', 'Making up shows peace.', fr('Money', 'MONEY'), fr('Patience', 'STORY_MATCH')),
  ], 'c'),
];
