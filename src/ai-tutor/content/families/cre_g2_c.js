// ============================================================================
// GRADE 2 CHRISTIAN RELIGIOUS EDUCATION, PART C: Christian living (sharing at school, obeying teachers and the children's
// government, telling the truth, thanking others, the prodigal son, caring for school items, helping parents) and the Church
// (the friend at midnight and the Lord's Prayer, the promise of the Holy Spirit). Written offline on 19 Nov 2026 from the
// curriculum map, from the Good News Bible passages the KICD design names (Hebrews 13:17, Proverbs 12:19, 1 Thessalonians
// 5:18, Luke 15:11-24, Colossians 3:23, Luke 11:5-10, Acts 1:4, John 14:26). The obedience family always says a child never
// obeys anyone who asks for something unsafe or wrong. Children are seven: short questions, three options, read aloud.
// Every family stays reviewed:false until a CRE teacher signs it off (cre_g2_signed.js).
// ============================================================================
import { C, w, F } from './cre_g2_lib.js';

const CH = 'CHRIST.';
const TC = 'THE_CH.';
const ss = w('M_C2_SS_'), ob = w('M_C2_OB_'), tt = w('M_C2_TT_'), to = w('M_C2_TO_'), ps = w('M_C2_PS_'), si = w('M_C2_SI_'), hp = w('M_C2_HP_'), fm = w('M_C2_FM_'), hs = w('M_C2_HSP_');

export const FAMILIES = [
  // ---------------------------------------------------------------- SHARING AT SCHOOL
  F('share.school', `${CH}SHARING.SCHOOL_SHARING`, 'direct', 1, 'what we share at school', ['We share desks, books, balls and the classroom.', 'We do not share a water bottle mouthpiece or a handkerchief.'], [
    C('Which item do pupils share at school?', 'The classroom desks', 'Pupils share desks, books and play things.', ss('Nothing, each has his own', 'NONE'), ss('A handkerchief', 'BOTTLE')),
    C('What does sharing mean?', 'Letting others use things kindly', 'Sharing is kind and fair.', ss('Taking things when you want', 'GRAB'), ss('Only giving to best friends', 'FRIENDS_ONLY')),
    C('Whom should we share with?', 'Everyone in class', 'Sharing shows love to all.', ss('Only best friends', 'FRIENDS_ONLY'), ss('Nobody', 'NONE')),
    C('Should you drink from a friend\'s water bottle?', 'No, it can spread germs', 'Bottle mouthpieces are personal.', ss('Yes, it is sharing', 'BOTTLE'), ss('Yes, friends share all', 'BOTTLE')),
    C('Which is good sharing?', 'Taking turns with the ball', 'Taking turns is sharing.', ss('Grabbing the ball', 'GRAB'), ss('Keeping it for yourself', 'NONE')),
  ]),
  F('share.story', `${CH}SHARING.SCHOOL_SHARING`, 'word', 2, 'kind sharing in class', ['Share with everyone, kindly and fairly.', 'Some personal things are not shared for health.'], [
    C('Baraka takes Juma\'s crayons without asking and calls it sharing. Is it?', 'No, sharing is giving kindly', 'Grabbing is not sharing.', ss('Yes, it is sharing', 'GRAB'), ss('Yes, crayons are for all', 'GRAB')),
    C('Wanjiru shares her book only with her best friend. A new girl has none. What should she do?', 'Share with the new girl too', 'We share with everyone.', ss('Only her best friend', 'FRIENDS_ONLY'), ss('Share with nobody', 'NONE')),
    C('Kip says nothing in school is shared because he has his own things. Which is shared?', 'The library books', 'Library books are shared by all.', ss('Nothing', 'NONE'), ss('Only his own pencil', 'NONE')),
    C('At break Neema\'s friend offers her a sip from her bottle. What should Neema say?', 'No thank you, I have my own', 'Drinking from another bottle spreads germs.', ss('Yes, sharing is kind', 'BOTTLE'), ss('Yes, we are friends', 'BOTTLE')),
    C('Grade 2 has one football. How can they share it?', 'Take turns', 'Taking turns is fair sharing.', ss('The strongest grabs it', 'GRAB'), ss('Only friends play', 'FRIENDS_ONLY')),
  ]),

  // ---------------------------------------------------------------- OBEYING TEACHERS AND THE CHILDREN'S GOVERNMENT
  F('obey.ways', `${CH}OBEDIENCE.OBEY_TEACHERS`, 'direct', 1, 'ways and reasons to obey', ['Hebrews 13:17 says obey your leaders.', 'Never obey anyone who asks you to do something unsafe or wrong.'], [
    C('When should you obey class rules?', 'Always, even when the teacher is away', 'We obey whether or not we are watched.', ob('Only when the teacher watches', 'ONLY_WATCHED'), ob('Only on Monday', 'ONLY_WATCHED')),
    C('Should pupils obey the class monitor?', 'Yes, monitors help keep order', 'The children\'s government helps the school.', ob('No, monitors are children too', 'PREFECT'), ob('No, only teachers count', 'PREFECT')),
    C('Why do we obey teachers?', 'They guide and care for us', 'Teachers help us learn and keep safe.', ob('Only so they are not sent out of class', 'FEAR'), ob('Only out of fear', 'FEAR')),
    C('Someone tells you to do something unsafe. Should you obey?', 'No, say no and tell a teacher', 'We never obey a wrong or unsafe order.', ob('Yes, obey anyone', 'WRONG_ORDER'), ob('Yes, if they are older', 'WRONG_ORDER')),
    C('Which is a way of obeying teachers?', 'Doing homework on time', 'Homework done on time is obedience.', ob('Working only when watched', 'ONLY_WATCHED'), ob('Ignoring the monitor', 'PREFECT')),
  ], 'a'),
  F('obey.story', `${CH}OBEDIENCE.OBEY_TEACHERS`, 'word', 2, 'obeying in school', ['Obey because it is right, not only from fear.', 'Unsafe orders are never obeyed.'], [
    C('The teacher leaves the class. Mutua starts to play. What should he do?', 'Keep working', 'We obey even when no one watches.', ob('Play until she returns', 'ONLY_WATCHED'), ob('Work only when watched', 'ONLY_WATCHED')),
    C('The class prefect asks Amina to pick litter. Amina says prefects are only children. What should she do?', 'Obey the prefect', 'The children\'s government helps keep order.', ob('Refuse, he is a child', 'PREFECT'), ob('Wait for a teacher', 'PREFECT')),
    C('Ochieng obeys only so he will not be punished. What better reason is there?', 'Teachers care for him', 'We obey because leaders guide us and God asks it.', ob('Fear is the only reason', 'FEAR'), ob('He should not obey', 'FEAR')),
    C('An older pupil tells Shiku to climb the school fence. What should she do?', 'Refuse and tell a teacher', 'We never obey an unsafe order.', ob('Obey, he is older', 'WRONG_ORDER'), ob('Obey anyone at school', 'WRONG_ORDER')),
    C('Hebrews 13:17 tells us to obey our leaders. Who leads Grade 2 at school?', 'The class teacher', 'Teachers lead and guide us.', ob('Nobody, monitors are children', 'PREFECT'), ob('Anyone who shouts', 'WRONG_ORDER')),
  ], 'b'),

  // ---------------------------------------------------------------- TELLING THE TRUTH
  F('truth.why', `${CH}HONESTY.TELL_TRUTH`, 'direct', 1, 'reasons for telling the truth', ['Proverbs 12:19: truth lives on for ever.', 'God wants us to be truthful.'], [
    C('Why should we tell the truth?', 'God wants us to be truthful', 'Truth pleases God and builds trust.', tt('Only if we may be caught', 'CAUGHT'), tt('Small lies are fine', 'SMALL_LIE')),
    C('Is a small lie fine if it stops trouble?', 'No, every lie is wrong', 'Lies lead to more lies.', tt('Yes, small lies are fine', 'SMALL_LIE'), tt('Yes, if it helps', 'SMALL_LIE')),
    C('Is copying a friend\'s work honest if you get it right?', 'No, it is not your work', 'Copying is not honest.', tt('Yes, if it is right', 'COPY'), tt('Yes, friends help', 'COPY')),
    C('What should you do with a pen you find?', 'Take it to the teacher', 'Found things belong to someone.', tt('Keep it', 'FOUND_KEEP'), tt('Hide it', 'FOUND_KEEP')),
    C('Is lying wrong only if you are caught?', 'No, it is always wrong', 'God knows even when people do not.', tt('Yes, only if caught', 'CAUGHT'), tt('Yes, if no one sees', 'CAUGHT')),
  ]),
  F('truth.story', `${CH}HONESTY.TELL_TRUTH`, 'word', 2, 'being honest', ['Own up, return found things, do your own work.', 'People trust those who tell the truth.'], [
    C('Kamau broke a window. He wants to say a dog did it so he is not punished. What should he do?', 'Tell the truth', 'Even small lies are wrong.', tt('Blame the dog', 'SMALL_LIE'), tt('Say nothing, nobody saw', 'CAUGHT')),
    C('Wambui copies her friend\'s sums and gets them all right. Was she honest?', 'No, she copied', 'Doing your own work is honest.', tt('Yes, the sums are right', 'COPY'), tt('Yes, friends share answers', 'COPY')),
    C('Otieno finds a watch on the field. What should he do?', 'Give it to the teacher', 'Found items go back to the owner.', tt('Keep it', 'FOUND_KEEP'), tt('Sell it', 'FOUND_KEEP')),
    C('Faith lied, and nobody found out. Was it still wrong?', 'Yes, it was still a lie', 'Lying is wrong even if no one knows.', tt('No, nobody knows', 'CAUGHT'), tt('No, it was small', 'SMALL_LIE')),
    C('Why do friends trust Jabali?', 'He always tells the truth', 'People trust those who tell the truth.', tt('He tells only small lies', 'SMALL_LIE'), tt('He copies well', 'COPY')),
  ]),

  // ---------------------------------------------------------------- THANKING OTHERS
  F('thanks.others', `${CH}THANKFULNESS.THANK_OTHERS`, 'direct', 1, 'why and when we thank others', ['1 Thessalonians 5:18: be thankful in all circumstances.', 'Thank people for small and big things.'], [
    C('When should you say thank you?', 'Whenever someone helps you', 'We thank for small and big things.', to('Only for big gifts', 'BIG_GIFTS'), to('Only at Christmas', 'BIG_GIFTS')),
    C('Should we thank our parents?', 'Yes, they care for us', 'Thanking parents shows love.', to('No, it is their duty', 'PARENTS_DUTY'), to('No, they must care', 'PARENTS_DUTY')),
    C('How can you thank someone?', 'With words or a kind deed', 'We thank with words, a card, or helping.', to('Only with words', 'WORDS_ONLY'), to('Only by saying it loudly', 'WORDS_ONLY')),
    C('Whom should we thank?', 'God and the people who help us', 'We thank God and people.', to('Only God', 'ONLY_GOD'), to('Only teachers', 'ONLY_GOD')),
    C('Why is it good to thank others?', 'It makes them happy', 'Thanking shows we appreciate them.', to('Only for big gifts', 'BIG_GIFTS'), to('There is no reason', 'ONLY_GOD')),
  ]),
  F('thanks.story', `${CH}THANKFULNESS.THANK_OTHERS`, 'word', 2, 'saying thank you', ['Notice who helps you each day.', 'Thank them in words or deeds.'], [
    C('A classmate lends Kioko a pencil. Kioko says thanks is only for big presents. What should he do?', 'Say thank you', 'We thank for small things too.', to('Say nothing, it is small', 'BIG_GIFTS'), to('Wait for a big gift', 'BIG_GIFTS')),
    C('Mama cooks supper every night. Achieng says she need not thank her. What is true?', 'She should thank her mother', 'Parents should be thanked too.', to('It is Mama\'s duty', 'PARENTS_DUTY'), to('Parents need no thanks', 'PARENTS_DUTY')),
    C('Kip wants to thank Grandma but feels shy to speak. What else can he do?', 'Draw her a card', 'Thanks can be shown by deeds.', to('Nothing, only words count', 'WORDS_ONLY'), to('Speak or do nothing', 'WORDS_ONLY')),
    C('Neema thanks God for food but not the cook. Whom else should she thank?', 'The cook', 'We thank God and the people who help.', to('Only God', 'ONLY_GOD'), to('Nobody else', 'ONLY_GOD')),
    C('The teacher helps Ouma read a hard word. What should Ouma do?', 'Thank the teacher', 'We thank those who help us.', to('Nothing, teachers are paid', 'PARENTS_DUTY'), to('Thank only God', 'ONLY_GOD')),
  ]),

  // ---------------------------------------------------------------- THE PRODIGAL SON
  F('prodigal.order', `${CH}FORGIVENESS.PRODIGAL_SON`, 'direct', 1, 'the story in order', ['Luke 15:11-24.', 'The father ran, hugged him and held a feast.'], [
    C('Which son left home?', 'The younger son', 'The younger son asked for his share and left.', ps('The elder son', 'ELDER'), ps('Both sons', 'ELDER')),
    C('What work did the son do when the money ran out?', 'Looked after pigs', 'He was sent to take care of pigs.', ps('Looked after cows', 'COWS'), ps('Herded goats', 'COWS')),
    C('What did the father do when the son came home?', 'Ran and hugged him', 'The father ran to him and kissed him.', ps('Chased him away', 'FATHER_ANGRY'), ps('Punished him', 'FATHER_ANGRY')),
    C('What did the father give him?', 'The best robe, a ring and shoes', 'He gave him the best robe, a ring and shoes.', ps('Nothing at all', 'FATHER_ANGRY'), ps('Some goats to herd', 'COWS')),
    C('What is the main lesson?', 'God forgives those who come back', 'Like the father, God forgives.', ps('Save your money', 'LESSON_MONEY'), ps('Never leave home', 'LESSON_MONEY')),
  ]),
  F('prodigal.drama', `${CH}FORGIVENESS.PRODIGAL_SON`, 'word', 2, 'acting the story', ['Get the people and their actions right.', 'The lesson is forgiveness.'], [
    C('In the class drama, Juma plays the father and shouts at the son. What should the father do?', 'Run, hug and forgive him', 'The father welcomed his son with joy.', ps('Shout and send him away', 'FATHER_ANGRY'), ps('Beat him', 'FATHER_ANGRY')),
    C('In the drama, the elder son packs his bag and leaves. What should happen?', 'The younger son leaves', 'The younger son went away.', ps('The elder son leaves', 'ELDER'), ps('Both sons leave', 'ELDER')),
    C('Wanjiku brings toy cows for the far country scene. Which animals should she bring?', 'Pigs', 'He looked after pigs.', ps('Cows', 'COWS'), ps('Goats', 'COWS')),
    C('After the drama the teacher asks for the lesson. Kip says, "Save your money." What is the main lesson?', 'God forgives us', 'The father\'s welcome shows God\'s forgiveness.', ps('Save money', 'LESSON_MONEY'), ps('Spend money wisely only', 'LESSON_MONEY')),
    C('Your friend says sorry after hurting you. How can you be like the father?', 'Forgive your friend', 'The father forgave his son.', ps('Send the friend away', 'FATHER_ANGRY'), ps('Tell him to save money', 'LESSON_MONEY')),
  ]),

  // ---------------------------------------------------------------- CARING FOR SCHOOL ITEMS
  F('schoolitems.care', `${CH}RESPONSIBILITY.SCHOOL_ITEMS`, 'direct', 1, 'caring for school items', ['Cover books, label items, keep them in the bag.', 'Colossians 3:23: work as if for the Lord.'], [
    C('Why should you label your pencil case?', 'So it can be found if lost', 'A label shows whose it is.', si('There is no need', 'LABEL'), si('Labels are only for teachers', 'LABEL')),
    C('Where should your books be at break?', 'In your school bag', 'Books are kept in the bag, not on the floor.', si('On the floor', 'BAG_FLOOR'), si('On the field', 'BAG_FLOOR')),
    C('Whose job is it to care for your items?', 'Yours', 'Each pupil cares for his own items.', si('The teacher\'s', 'TEACHER_JOB'), si('The cleaner\'s', 'TEACHER_JOB')),
    C('Does losing a rubber matter if parents can buy another?', 'Yes, we must care for things', 'Parents work hard for school items.', si('No, they will buy new', 'PARENTS_BUY'), si('No, it is cheap', 'PARENTS_BUY')),
    C('Which is a way to care for a book?', 'Cover it', 'A cover keeps a book clean.', si('Leave it on the ground', 'BAG_FLOOR'), si('Let the teacher keep it safe', 'TEACHER_JOB')),
  ]),
  F('schoolitems.story', `${CH}RESPONSIBILITY.SCHOOL_ITEMS`, 'word', 2, 'a responsible pupil', ['Bring items back home and keep them safe.', 'Do it well, as for the Lord.'], [
    C('Kevin loses his ruler again. He says his mother will buy another. What should he do?', 'Look after his things', 'Lost items cost parents money.', si('Let Mama buy more', 'PARENTS_BUY'), si('It does not matter', 'PARENTS_BUY')),
    C('Zawadi leaves her reader on the field after games. What should she do?', 'Pick it up and put it in her bag', 'Books are kept safe in the bag.', si('Leave it there', 'BAG_FLOOR'), si('Leave it for tomorrow', 'BAG_FLOOR')),
    C('Mutua thinks the teacher should keep track of his crayons. Who should?', 'Mutua', 'Pupils care for their own items.', si('The teacher', 'TEACHER_JOB'), si('The class monitor', 'TEACHER_JOB')),
    C('Two pupils have the same water bottle. How can Wanza tell hers?', 'Write her name on it', 'Labels help us find our things.', si('She cannot', 'LABEL'), si('Labels do not help', 'LABEL')),
    C('Kip covers his books neatly and brings them home daily. What does this show?', 'He is responsible', 'Caring for items is responsibility.', si('He has nothing to do', 'TEACHER_JOB'), si('His parents will buy new ones', 'PARENTS_BUY')),
  ]),

  // ---------------------------------------------------------------- HELPING PARENTS
  F('help.ways', `${CH}WORK.HELP_PARENTS`, 'direct', 1, 'how children help parents', ['Children help with safe, simple work.', 'Work is good, not a punishment.'], [
    C('Which is a way of helping your parents?', 'Sweeping the house', 'Sweeping helps the family.', hp('Playing with toys', 'PLAY'), hp('Watching TV', 'PLAY')),
    C('Which job is too dangerous for a small child?', 'Using a panga alone', 'Children do simple, safe chores.', hp('Making the bed', 'HEAVY'), hp('Feeding the hens', 'HEAVY')),
    C('Who can help in the kitchen?', 'Boys and girls', 'Everyone can help.', hp('Only girls', 'GIRLS'), hp('Only mothers', 'GIRLS')),
    C('Is work a punishment?', 'No, work is good', 'Helping shows love.', hp('Yes, it is a punishment', 'LAZY_OK'), hp('Yes, for bad children', 'LAZY_OK')),
    C('Which is a safe chore for a child?', 'Picking up litter', 'Children do simple, safe chores.', hp('Cooking alone on the jiko', 'HEAVY'), hp('Playing outside', 'PLAY')),
  ]),
  F('help.story', `${CH}WORK.HELP_PARENTS`, 'word', 2, 'helping at home', ['Helping shows love for the family.', 'Choose a safe job for a child.'], [
    C('Kamau says he helped Mama by playing with his toy car. Did he help?', 'No, playing is not helping', 'Helping means doing a chore.', hp('Yes, he played well', 'PLAY'), hp('Yes, toys count', 'PLAY')),
    C('Baba asks Otieno to wash the plates. Otieno says that is only for his sisters. What is true?', 'Boys can wash plates too', 'Chores are for all children.', hp('Only girls wash plates', 'GIRLS'), hp('Only Mama should', 'GIRLS')),
    C('Wambui wants to help by cutting firewood with the big panga. What should she do instead?', 'Carry small sticks', 'Children do safe chores.', hp('Use the panga', 'HEAVY'), hp('Cook alone', 'HEAVY')),
    C('Kip thinks chores are a punishment. What does the Bible teach about work?', 'Work is good', 'Work done gladly pleases God.', hp('Work is punishment', 'LAZY_OK'), hp('Only lazy people work', 'LAZY_OK')),
    C('Achieng feeds the hens and waters the sukuma wiki. Why is it good?', 'She shows love by helping', 'Helping parents shows love.', hp('It is a punishment', 'LAZY_OK'), hp('Only girls should help', 'GIRLS')),
  ]),

  // ---------------------------------------------------------------- THE FRIEND AT MIDNIGHT AND THE LORD'S PRAYER
  F('midnight.facts', `${TC}PRAYER.FRIEND_MIDNIGHT`, 'direct', 1, 'the friend at midnight', ['Luke 11:5-10.', 'He kept asking, and his friend got up.'], [
    C('What did the man ask his friend for?', 'Three loaves of bread', 'He asked for three loaves.', fm('Some money', 'THREE'), fm('One loaf', 'THREE')),
    C('Did the friend get up at once?', 'No, but he got up because the man kept asking', 'He got up because his friend kept on asking.', fm('Yes, at once', 'FIRST'), fm('Yes, he was awake', 'FIRST')),
    C('What did Jesus teach with this story?', 'Keep on asking God in prayer', 'Jesus said, "Ask, and you will receive."', fm('Do not wake people at night', 'LESSON'), fm('Never visit at night', 'LESSON')),
    C('How does the Lord\'s Prayer begin?', '"Our Father in heaven"', 'It begins with "Our Father in heaven".', fm('"Give us today the food we need"', 'LP_START'), fm('"Give us this day"', 'LP_START')),
    C('Why did the man need bread at midnight?', 'A friend had come on a journey', 'He had nothing to give his visitor.', fm('To sell it for money', 'THREE'), fm('Because his friend was awake', 'FIRST')),
  ], 'b'),
  F('midnight.story', `${TC}PRAYER.FRIEND_MIDNIGHT`, 'word', 2, 'keep on praying', ['God wants us to keep asking.', 'The Lord\'s Prayer begins "Our Father in heaven".'], [
    C('Wanjiru prayed once for her sick grandmother and stopped. What does the friend at midnight teach?', 'Keep on praying', 'Jesus teaches us to keep asking.', fm('Do not disturb God', 'LESSON'), fm('Never ask at night', 'LESSON')),
    C('In the class drama, the friend jumps out of bed at the first knock. What should happen?', 'He gets up after much asking', 'He got up because the man kept knocking.', fm('He jumps up at once', 'FIRST'), fm('He was waiting by the door', 'FIRST')),
    C('Musa acts the man knocking at midnight and asks for shillings. What should he ask for?', 'Three loaves of bread', 'He asked to borrow three loaves.', fm('Money', 'THREE'), fm('A cup of tea', 'THREE')),
    C('Leading prayers, Halima begins, "Give us today the food we need." Which line should come first?', '"Our Father in heaven"', 'The Lord\'s Prayer begins with "Our Father in heaven".', fm('"Give us today the food we need"', 'LP_START'), fm('"Give us this day"', 'LP_START')),
    C('Kioko says the lesson is "do not wake people at night". What did Jesus really mean?', 'Ask God and keep asking', 'Jesus said, "Ask, and you will receive."', fm('Do not wake people', 'LESSON'), fm('Stay home at night', 'LESSON')),
  ], 'b'),

  // ---------------------------------------------------------------- THE PROMISE OF THE HOLY SPIRIT
  F('promise.facts', `${TC}THE_HOLY_SPIRIT.HS_PROMISE`, 'direct', 1, 'what Jesus promised', ['Acts 1:4: wait in Jerusalem for the gift the Father promised.', 'The Holy Spirit gives power, teaches and reminds.'], [
    C('What did Jesus promise his disciples?', 'The Holy Spirit', 'Jesus promised the gift of the Holy Spirit.', hs('Money and houses', 'MONEY'), hs('Big farms', 'MONEY')),
    C('Where did Jesus tell the disciples to wait?', 'In Jerusalem', 'Acts 1:4 says do not leave Jerusalem.', hs('At their homes far away', 'GO_HOME'), hs('Anywhere they liked', 'GO_HOME')),
    C('What does the Holy Spirit do for Christians?', 'Teaches and reminds them', 'John 14:26 says he will teach and remind.', hs('Punishes children', 'ROLE_PUNISH'), hs('Gives money', 'MONEY')),
    C('Did Jesus keep his promise?', 'Yes, the Holy Spirit came', 'Jesus\' promise came true.', hs('Maybe not', 'PROMISE_BROKEN'), hs('No, promises can be broken', 'PROMISE_BROKEN')),
    C('Which is a work of the Holy Spirit?', 'Giving power to do right', 'Luke 24:49 speaks of power from above.', hs('Punishing pupils', 'ROLE_PUNISH'), hs('Giving houses', 'MONEY')),
  ], 'a'),
  F('promise.story', `${TC}THE_HOLY_SPIRIT.HS_PROMISE`, 'word', 2, 'the Holy Spirit helps', ['The Holy Spirit helps, teaches and comforts.', 'Jesus keeps his promises.'], [
    C('Kemunto thinks Jesus promised his friends money. What did he promise?', 'The Holy Spirit', 'Jesus promised the gift of the Holy Spirit.', hs('Money', 'MONEY'), hs('Houses', 'MONEY')),
    C('In Ouma\'s story the disciples go back to their villages after Jesus leaves. Which city should they stay in?', 'In Jerusalem', 'They waited in Jerusalem.', hs('At home', 'GO_HOME'), hs('In the fields', 'GO_HOME')),
    C('Lisa fears the Holy Spirit will punish her for a mistake. What does he really do?', 'Helps and comforts her', 'The Holy Spirit helps and guides.', hs('Punishes her', 'ROLE_PUNISH'), hs('Waits to catch her', 'ROLE_PUNISH')),
    C('Abdi\'s friend broke a promise. Abdi wonders if Jesus keeps his. What is true?', 'Jesus keeps his promises', 'The Holy Spirit came as Jesus promised.', hs('Jesus may break them', 'PROMISE_BROKEN'), hs('Promises do not matter', 'PROMISE_BROKEN')),
    C('Chebet forgets her memory verse. How can the Holy Spirit help her?', 'He helps her remember', 'John 14:26 says he reminds us.', hs('He punishes forgetting', 'ROLE_PUNISH'), hs('He gives her money', 'MONEY')),
  ], 'b'),
];
