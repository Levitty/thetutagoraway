// ============================================================================
// GRADE 2 CHRISTIAN RELIGIOUS EDUCATION, PART B: the life of Jesus (the shepherds, the dedication of baby Jesus, the wise
// men's gifts and the safety rule about gifts from strangers, calming the storm, the great catch of fish, the man with a
// withered hand, Easter). Written offline on 19 Nov 2026 from the curriculum map, from the Good News Bible passages the
// KICD design names (Luke 2:15-38, Matthew 2:11, Matthew 8:23-27, Luke 5:3-9, Matthew 12:9-13, John 3:16). The Good News
// Bible calls the hand "paralysed"; the KICD design says "withered"; questions say the hand could not be used. Children are
// seven: short questions, three options, read aloud. Every family stays reviewed:false until a CRE teacher signs it off.
// ============================================================================
import { C, w, F } from './cre_g2_lib.js';

const EA = 'THE_EA.';
const sp = w('M_C2_SHP_'), de = w('M_C2_DED_'), wg = w('M_C2_WG_'), st = w('M_C2_STM_'), cf = w('M_C2_CF_'), wh = w('M_C2_WH_'), el = w('M_C2_EL_');

export const FAMILIES = [
  // ---------------------------------------------------------------- THE SHEPHERDS
  F('shepherds.facts', `${EA}THE_BIRTH_OF_JESUS_CHRIS.SHEPHERDS`, 'direct', 1, 'what the shepherds did', ['Luke 2:15-20.', 'They hurried to Bethlehem and then told everyone.'], [
    C('After the angels left, what did the shepherds do?', 'Hurried to Bethlehem', 'They went quickly to see the baby.', sp('Stayed in the fields, afraid', 'AFRAID_STAY'), sp('Went back to sleep', 'AFRAID_STAY')),
    C('Where did the shepherds find baby Jesus?', 'Lying in a manger', 'They found him lying in a manger.', sp('In a palace', 'PALACE'), sp('In the king\'s house', 'PALACE')),
    C('What did the shepherds do after seeing Jesus?', 'Told others the news', 'They told everyone what the angel had said.', sp('Kept it secret', 'KEPT_QUIET'), sp('Told nobody', 'KEPT_QUIET')),
    C('Did the shepherds bring gold?', 'No, the Bible names no gifts from them', 'Gold came from the wise men, later.', sp('Yes, gold and gifts', 'GIFTS'), sp('Yes, a lamb of gold', 'GIFTS')),
    C('How did the shepherds go back to their sheep?', 'Singing praises to God', 'They praised God for all they had seen.', sp('Quietly, telling no one', 'KEPT_QUIET'), sp('With empty gift bags', 'GIFTS')),
  ]),
  F('shepherds.joy', `${EA}THE_BIRTH_OF_JESUS_CHRIS.SHEPHERDS`, 'word', 2, 'the joy of the shepherds', ['The shepherds were full of joy.', 'Joy is shared, not hidden.'], [
    C('In the Christmas play, Kamau the shepherd hides in the field. What did the real shepherds do?', 'Hurried to see Jesus', 'They went quickly to Bethlehem.', sp('Hid in the field', 'AFRAID_STAY'), sp('Stayed with the sheep', 'AFRAID_STAY')),
    C('Wanjiru dresses the shepherds in crowns and gives them gold. What should she change?', 'Shepherds were poor and brought no gold', 'The wise men brought gold later.', sp('Nothing, they brought gold', 'GIFTS'), sp('Give them more gold', 'GIFTS')),
    C('Otieno\'s picture shows Jesus in a big palace. Where should he draw him?', 'In a manger', 'Jesus lay in a manger.', sp('In a palace', 'PALACE'), sp('On a throne', 'PALACE')),
    C('Good news came to Achieng\'s family. How can she be like the shepherds?', 'Share the good news', 'The shepherds told others about Jesus.', sp('Keep it secret', 'KEPT_QUIET'), sp('Tell nobody', 'KEPT_QUIET')),
    C('What made the shepherds so happy?', 'They saw the Saviour, as the angel said', 'They praised God for all they had seen.', sp('They got gold', 'GIFTS'), sp('They visited a palace', 'PALACE')),
  ]),

  // ---------------------------------------------------------------- THE DEDICATION OF JESUS
  F('dedication.facts', `${EA}THE_BIRTH_OF_JESUS_CHRIS.DEDICATION`, 'direct', 1, 'baby Jesus in the temple', ['Luke 2:22-38.', 'A pair of doves or two young pigeons; Simeon and Anna.'], [
    C('Where did Mary and Joseph take baby Jesus to present him to God?', 'To the temple in Jerusalem', 'They took him to the temple.', de('To a church like ours', 'CHURCH'), de('To the market', 'CHURCH')),
    C('What did Mary and Joseph offer?', 'Two doves or young pigeons', 'Luke 2:24 names a pair of doves or two young pigeons.', de('A lamb', 'LAMB'), de('Money', 'LAMB')),
    C('Who took baby Jesus in his arms and praised God?', 'Simeon', 'Simeon held Jesus and thanked God.', de('King Herod', 'SIMEON'), de('Eli the priest', 'SIMEON')),
    C('How old was Jesus at his dedication?', 'A baby', 'He was a baby, a few weeks old.', de('Twelve, teaching in the temple', 'TEACHER'), de('A grown man', 'TEACHER')),
    C('Who was Anna?', 'A prophet who thanked God', 'Anna thanked God and spoke about the child.', de('Herod\'s wife', 'SIMEON'), de('A teacher Jesus met at twelve', 'TEACHER')),
  ]),
  F('dedication.story', `${EA}THE_BIRTH_OF_JESUS_CHRIS.DEDICATION`, 'word', 2, 'telling the dedication', ['Think about the place, the gift and the people.', 'Do not mix it with Jesus at twelve.'], [
    C('Zawadi draws the dedication of Jesus in her church. Where should it be?', 'The temple in Jerusalem', 'It happened in the temple.', de('In her church', 'CHURCH'), de('In a school', 'CHURCH')),
    C('Baraka says Mary and Joseph gave a lamb. What does Luke say?', 'A pair of doves or two young pigeons', 'They gave doves or pigeons.', de('A lamb', 'LAMB'), de('A bag of money', 'LAMB')),
    C('Kevin says Herod held baby Jesus. Who did?', 'Simeon', 'Simeon took Jesus in his arms.', de('Herod', 'SIMEON'), de('A priest called Eli', 'SIMEON')),
    C('Moraa says Jesus was teaching the teachers when he was presented. Which story is that?', 'Jesus at twelve, a later story', 'At his dedication Jesus was a baby.', de('The same story', 'TEACHER'), de('It happened when he was a baby', 'TEACHER')),
    C('Parents bring a baby to church to thank God. Which Bible event is like this?', 'The dedication of Jesus', 'Mary and Joseph presented Jesus to God.', de('Jesus teaching at twelve', 'TEACHER'), de('Herod holding the baby', 'SIMEON')),
  ]),

  // ---------------------------------------------------------------- THE WISE MEN'S GIFTS AND GIFTS FROM STRANGERS
  F('gifts.three', `${EA}KINDNESS_OF_THE_WISE_MEN.WISE_GIFTS`, 'direct', 1, 'the three gifts', ['Matthew 2:11.', 'Gold, frankincense and myrrh.'], [
    C('What gifts did the wise men give Jesus?', 'Gold, frankincense and myrrh', 'Matthew 2:11 names these three gifts.', wg('Money and toys', 'MONEY'), wg('Gold and a lamb', 'FOUR')),
    C('How many gifts are named?', 'Three', 'Gold, frankincense and myrrh.', wg('Four', 'FOUR'), wg('Two', 'FOUR')),
    C('Who gave the gold?', 'The wise men', 'The wise men brought gold.', wg('The shepherds', 'SHEPHERDS'), wg('The angels', 'SHEPHERDS')),
    C('A stranger offers you a gift. What do you do?', 'Say no politely and tell an adult', 'Never take gifts from strangers.', wg('Take it, the wise men gave gifts', 'STRANGER_OK'), wg('Take it and hide it', 'STRANGER_OK')),
    C('Which one was a gift from the wise men?', 'Myrrh', 'Myrrh was one of the three gifts.', wg('A toy', 'MONEY'), wg('A shepherd\'s lamb', 'SHEPHERDS')),
  ], 'a'),
  F('gifts.story', `${EA}KINDNESS_OF_THE_WISE_MEN.WISE_GIFTS`, 'word', 2, 'gifts and safety', ['The wise men gave gifts in love and worship.', 'Gifts from strangers are refused.'], [
    C('Halima\'s picture shows the wise men holding money and toys. What should they hold?', 'Gold, frankincense and myrrh', 'These were the three gifts.', wg('Money and toys', 'MONEY'), wg('Sweets', 'MONEY')),
    C('A man Kip does not know offers him sweets near the gate. Kip remembers the wise men gave gifts. Should he take them?', 'No, refuse and tell a teacher', 'Gifts from strangers can be dangerous.', wg('Yes, gifts are good', 'STRANGER_OK'), wg('Yes, like the wise men', 'STRANGER_OK')),
    C('In Juma\'s play the shepherds give the gold. Who should?', 'The wise men', 'The wise men brought the gold.', wg('The shepherds', 'SHEPHERDS'), wg('Mary', 'SHEPHERDS')),
    C('Neema lists four gifts for Jesus. How many does Matthew name?', 'Three', 'Matthew names three gifts.', wg('Four', 'FOUR'), wg('One', 'FOUR')),
    C('The wise men knelt down before the child. Their gifts were a way to...', 'worship Jesus', 'They gave out of love and worship.', wg('buy him toys', 'MONEY'), wg('copy the shepherds\' gold', 'SHEPHERDS')),
  ], 'a'),

  // ---------------------------------------------------------------- CALMING THE STORM
  F('storm.facts', `${EA}JESUS_CALMS_THE_STORM.CALMS_STORM`, 'direct', 1, 'what happened in the boat', ['Matthew 8:23-27.', 'Jesus was asleep. He ordered the wind and waves to stop.'], [
    C('What was Jesus doing when the storm came?', 'Sleeping', 'Jesus was asleep in the boat.', st('Steering the boat', 'AWAKE'), st('Walking on the water', 'PETER')),
    C('What did the disciples do?', 'Woke Jesus and asked him to save them', 'They cried, "Save us, Lord!"', st('Swam to the shore', 'SWAM'), st('Jumped out', 'SWAM')),
    C('What did Jesus do to the wind and waves?', 'Ordered them to stop', 'There was a great calm.', st('Nothing, he kept steering', 'AWAKE'), st('Called Peter to walk on water', 'PETER')),
    C('Was it a sin for the disciples to feel afraid?', 'No, but Jesus wanted them to trust him', 'Feeling afraid is not a sin. Jesus helps us.', st('Yes, they were bad', 'FEAR_BAD'), st('Yes, fear is always sin', 'FEAR_BAD')),
    C('How did the storm end?', 'Jesus made it calm', 'Jesus has power over wind and waves.', st('The disciples swam away', 'SWAM'), st('Peter stopped it', 'PETER')),
  ], 'a'),
  F('storm.lessons', `${EA}JESUS_CALMS_THE_STORM.CALMS_STORM`, 'word', 2, 'trusting Jesus', ['Jesus has power over nature.', 'Call on Jesus when afraid.'], [
    C('In Wairimu\'s drawing, Jesus is steering the boat in the storm. What should she draw?', 'Jesus asleep in the boat', 'Jesus was sleeping when the storm came.', st('Jesus steering', 'AWAKE'), st('Jesus rowing hard', 'AWAKE')),
    C('Odhiambo says the disciples swam to safety. What saved them?', 'Jesus calmed the storm', 'Jesus ordered the wind and waves to stop.', st('They swam', 'SWAM'), st('They jumped out', 'SWAM')),
    C('Lisa says Peter walked on the water in this story. Which story is that?', 'A different story', 'In this story Jesus calmed the storm from the boat.', st('This one', 'PETER'), st('Peter always walks on water', 'PETER')),
    C('Mutua is scared during a thunderstorm. He thinks being scared is a sin. What is true?', 'He can pray and trust Jesus', 'Fear is not a sin. Jesus helps us.', st('Fear is a sin', 'FEAR_BAD'), st('He is bad', 'FEAR_BAD')),
    C('What lesson does the storm story teach?', 'Jesus can help in any trouble', 'Jesus has power even over storms.', st('Swim when in trouble', 'SWAM'), st('Afraid people are bad', 'FEAR_BAD')),
  ], 'b'),

  // ---------------------------------------------------------------- THE GREAT CATCH OF FISH
  F('catch.facts', `${EA}MIRACULOUS_CATCH_OF_FISH.CATCH_FISH`, 'direct', 1, 'what happened on the lake', ['Luke 5:3-9.', 'They had caught nothing all night.'], [
    C('How many fish had Simon caught in the night?', 'None', 'They had worked all night and caught nothing.', cf('Many fish', 'CAUGHT_NIGHT'), cf('A full net', 'CAUGHT_NIGHT')),
    C('Where did Jesus tell Simon to let down the nets?', 'In the deep water', 'Jesus said, "Push the boat out further to the deep water."', cf('Near the shore', 'SHALLOW'), cf('In shallow water', 'SHALLOW')),
    C('How many fish did they catch?', 'So many the nets began to break', 'Two boats were so full they began to sink.', cf('Just enough for a small basket', 'ONE_BOAT'), cf('Only one fish for supper', 'ONE_BOAT')),
    C('What did Simon say to Jesus?', '"If you say so, I will let down the nets"', 'Simon obeyed even though he was tired.', cf('"No, we are much too tired"', 'REFUSED'), cf('"I will not try again tonight"', 'REFUSED')),
    C('What did Simon do after the catch?', 'Fell on his knees before Jesus', 'Simon fell at Jesus\' knees.', cf('Went home to sleep at once', 'REFUSED'), cf('Counted his few small fish', 'ONE_BOAT')),
  ], 'a'),
  F('catch.lessons', `${EA}MIRACULOUS_CATCH_OF_FISH.CATCH_FISH`, 'word', 2, 'lessons from the catch', ['Obey Jesus even when it seems hard.', 'Jesus gives more than we expect.'], [
    C('Kamau thinks the fishermen had a big catch that night. How did their night go?', 'They caught nothing', 'They worked all night and caught nothing.', cf('They caught many', 'CAUGHT_NIGHT'), cf('They filled the boat', 'CAUGHT_NIGHT')),
    C('Rehema says Jesus told them to fish by the shore. Where did he send them?', 'Out to the deep water', 'Jesus said to go to the deep water.', cf('By the shore', 'SHALLOW'), cf('In a small pond', 'SHALLOW')),
    C('Ouma draws the catch as a small basket of fish. What should he draw?', 'Two boats full of fish', 'There were so many fish the boats began to sink.', cf('A small basket', 'ONE_BOAT'), cf('One fish', 'ONE_BOAT')),
    C('Achieng thinks Simon refused because he was tired. What did Simon do?', 'He obeyed Jesus', 'Simon said, "If you say so, I will let down the nets."', cf('He refused', 'REFUSED'), cf('He went home', 'REFUSED')),
    C('Kip is tired but his teacher asks him to try his sums again. What lesson from Simon helps?', 'Obey and try again', 'Simon obeyed and was blessed.', cf('Refuse when tired', 'REFUSED'), cf('Expect only a little', 'ONE_BOAT')),
  ], 'b'),

  // ---------------------------------------------------------------- THE MAN WITH A WITHERED HAND
  F('hand.facts', `${EA}HEALING_THE_MAN_WITH_A_W.WITHERED_HAND`, 'direct', 1, 'what Jesus healed', ['Matthew 12:9-13.', 'In the synagogue on the Sabbath.'], [
    C('What was wrong with the man Jesus healed in the synagogue?', 'He could not use his hand', 'His hand was withered and could not move.', wh('A bad leg', 'LEG'), wh('Blind eyes', 'LEG')),
    C('Where did this healing happen?', 'In the synagogue', 'It happened in the synagogue on the Sabbath.', wh('In the market', 'MARKET'), wh('On a boat', 'MARKET')),
    C('Was it right for Jesus to heal on the Sabbath?', 'Yes, it is right to do good', 'Jesus said it is right to do good on the Sabbath.', wh('No, it was wrong', 'SABBATH_WRONG'), wh('No, never on that day', 'SABBATH_WRONG')),
    C('What did Jesus tell the man?', '"Stretch out your hand"', 'The man stretched it out and it became well.', wh('"Rub this medicine on it"', 'TOUCH'), wh('"Come back tomorrow"', 'SABBATH_WRONG')),
    C('How did Jesus heal the hand?', 'By his word', 'Jesus spoke and the hand was healed.', wh('With medicine', 'TOUCH'), wh('With oil from the market', 'MARKET')),
  ], 'a'),
  F('hand.story', `${EA}HEALING_THE_MAN_WITH_A_W.WITHERED_HAND`, 'word', 2, 'doing good always', ['Jesus showed it is right to do good on the Sabbath.', 'Jesus healed by his word.'], [
    C('In Mumbi\'s retelling, Jesus heals a man\'s leg. What was really healed?', 'His hand', 'Jesus healed a man\'s hand.', wh('His leg', 'LEG'), wh('His eyes', 'LEG')),
    C('Wekesa says it happened at the market. Where was it?', 'In the synagogue', 'Jesus was in the synagogue.', wh('At the market', 'MARKET'), wh('In a field', 'MARKET')),
    C('The Pharisees said healing on the Sabbath was wrong. What did Jesus show?', 'Doing good is right on any day', 'Jesus said a person would lift a sheep out of a pit on the Sabbath.', wh('They were right', 'SABBATH_WRONG'), wh('Wait for Monday', 'SABBATH_WRONG')),
    C('Abdi thinks Jesus put medicine on the hand. What did Jesus do?', 'Told the man to stretch it out', 'Jesus healed with a word.', wh('Rubbed medicine', 'TOUCH'), wh('Tied a bandage', 'TOUCH')),
    C('On Sunday Neema sees a hurt child on the way to church. What does the story teach?', 'Help, it is right to do good', 'Doing good is right on every day.', wh('Do not help on a holy day', 'SABBATH_WRONG'), wh('Only doctors can help', 'TOUCH')),
  ], 'a'),

  // ---------------------------------------------------------------- EASTER, GOD'S LOVE
  F('easter.love', `${EA}EASTER.EASTER_LOVE`, 'direct', 1, 'why Jesus died and rose', ['John 3:16: God loved the world so much.', 'Jesus died on Good Friday and rose on the third day.'], [
    C('Why did Jesus die on the cross?', 'Because God loves us', 'John 3:16 says God loved the world so much.', el('He did something wrong', 'BAD_MAN'), el('He was a bad man', 'BAD_MAN')),
    C('Did Jesus stay in the tomb?', 'No, he rose on the third day', 'Jesus was raised to life.', el('Yes, he stayed in the tomb', 'STAYED_DEAD'), el('Yes, he is still there', 'STAYED_DEAD')),
    C('What do Christians do in church at Easter?', 'Pray, sing and read the Bible', 'Easter has special services, prayers and songs.', el('Only eat chicken and rice', 'EGGS_ONLY'), el('Only show off new clothes', 'EGGS_ONLY')),
    C('Is Easter when Jesus was born?', 'No, he died and rose', 'Christmas is his birth.', el('Yes, it is his birthday', 'CHRISTMAS'), el('Yes, born in a manger', 'CHRISTMAS')),
    C('What does Jesus\' death show?', 'God\'s great love', 'Jesus died as a sign of great love.', el('That he was bad', 'BAD_MAN'), el('That he stayed dead', 'STAYED_DEAD')),
  ], 'a'),
  F('easter.church', `${EA}EASTER.EASTER_LOVE`, 'word', 2, 'Easter in church', ['Think of what happens in church, not only at home.', 'Easter is about God\'s love.'], [
    C('Kiprop lists Easter in church as "new clothes and chicken". What does the church do?', 'Prayers, songs and Bible reading', 'Easter services remember Jesus.', el('Only new clothes', 'EGGS_ONLY'), el('Only chicken', 'EGGS_ONLY')),
    C('Wanza thinks Jesus was punished for doing wrong. Why did he die?', 'Out of love for us', 'Jesus did no wrong. He died out of love.', el('He did wrong', 'BAD_MAN'), el('He was a thief', 'BAD_MAN')),
    C('Okoth says Jesus is still in the tomb. What happened on the third day?', 'He was raised to life', 'Jesus rose from the dead.', el('He stayed there', 'STAYED_DEAD'), el('Nothing', 'STAYED_DEAD')),
    C('Nekesa sings "Away in a manger" for Easter. Which festival is that song for?', 'Christmas', 'Easter is about Jesus\' death and rising.', el('Easter', 'CHRISTMAS'), el('Both are the same', 'CHRISTMAS')),
    C('On Palm Sunday, Chebet\'s church walks waving branches. What is this?', 'An Easter activity', 'Palm Sunday processions are part of Easter.', el('A Christmas party', 'CHRISTMAS'), el('Only a holiday walk', 'EGGS_ONLY')),
  ], 'b'),
];
