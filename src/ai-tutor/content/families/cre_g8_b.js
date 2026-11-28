// ============================================================================
// CRE GRADE 8, B (10 skills): prayer, the lost sheep, the Holy Spirit, acts of compassion, family roles, staying safe from abuse, the
// sacredness of life, bullying, the parable of the talents, leisure. Written offline. Sensitive topics ask for knowledge and safe, caring
// responses only and always name a trusted adult. Every wrong answer names the library misconception it reveals. All stay reviewed:false
// until a CRE teacher signs them off.
// ============================================================================
import { T } from './cre_g8_lib.js';

const M = (...s) => s.map(x => `M_CR8_${x}`);
const PR = 'TEACHI.TEACHINGS_ON_PRAYER.', LS = 'TEACHI.THE_LOST_SHEEP.', HS = 'THE_CH.THE_HOLY_SPIRIT.', AC = 'THE_CH.ACTS_OF_COMPASSION.';
const FR = 'CHRIST.FAMILY_RELATIONSHIPS.', SX = 'CHRIST.HUMAN_SEXUALITY_RESPONSI.', SL = 'CHRIST.SACREDNESS_OF_LIFE.', BU = 'CHRIST.BULLYING.', TA = 'CHRIST.WORK_TALENTS_GIFTS_AND_A.', LE = 'CHRIST.LEISURE.';

export const FAMILIES = [
  ...T('pr', 'TEACHI.TEACHINGS_ON_PRAYER.PRAYER', M('PR_LORDS', 'PR_FAITH', 'PR_PERSIST'),
    ['The Lord\'s Prayer is in Matthew 6:9-13.', 'Jesus taught to pray with faith and to keep on praying.'], [
      ['Where is the Lord\'s Prayer in Matthew?', 'Matthew 6:9-13', 'Matthew 1:1|0', 'Matthew 28:1|0', 'Matthew 3:3|0', 'The Lord\'s Prayer is in Matthew 6:9-13.'],
      ['How should we pray, according to Jesus?', 'With faith', 'With many words|1', 'Only in public|1', 'Only once a year|1', 'Jesus taught to pray with faith.'],
      ['What does the story of the friend at midnight teach?', 'Keep on praying', 'Give up quickly|2', 'Pray only once|2', 'Pray only in the day|2', 'The friend at midnight teaches us to keep on praying.'],
      ['What is prayer?', 'Talking with God', 'Only asking for things|1', 'Only reading|1', 'Only singing|1', 'Prayer is talking with God.'],
      ['How did Jesus say we should address God in the Lord\'s Prayer?', 'Our Father', 'Our King of war|0', 'Our Judge|0', 'Our Shepherd|0', 'The Lord\'s Prayer begins, Our Father.'],
    ], [
      ['A learner wants to recite the prayer Jesus taught. Where does she find it?', 'Matthew 6:9-13', 'Matthew 1:1|0', 'Matthew 28:1|0', 'Matthew 3:3|0', 'The prayer Jesus taught is in Matthew 6:9-13.'],
      ['Jesus said "whatever you ask in prayer, believe that you have received it." What is He teaching?', 'To pray with faith', 'To pray with many words|1', 'To stop praying|1', 'To pray only in public|1', 'Jesus is teaching to pray with faith.'],
      ['A man keeps knocking until his friend opens the door at midnight. What does Jesus teach?', 'Persistence in prayer', 'Giving up|2', 'Praying once|2', 'Praying loudly|2', 'Knocking until the door opens teaches persistence in prayer.'],
      ['A youth prays for her sick friend every day. What is she showing?', 'Love and persistence', 'Fear|2', 'Pride|2', 'Doubt|2', 'Praying every day shows love and persistence.'],
      ['Wekesa begins his prayer "Our Father in heaven". Whose prayer is this?', 'The Lord\'s Prayer', 'A prayer of Moses|0', 'A song of David|0', 'A creed|0', 'It is the Lord\'s Prayer.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Jesus taught His followers to pray.', 'Step 2: The Lord\'s Prayer is in Matthew 6.', 'Step 3: So it is in Matthew 1.', 'It is in Matthew 6:9-13.', 2],
      ['Which step is the mistake?', 'Step 1: Jesus taught about prayer.', 'Step 2: Faith matters.', 'Step 3: So we pray without faith.', 'We pray with faith.', 2],
      ['Which step is the mistake?', 'Step 1: The friend at midnight kept asking.', 'Step 2: He received help.', 'Step 3: So we should give up quickly.', 'We should keep on praying.', 2],
      ['Which step is the mistake?', 'Step 1: Prayer is talking with God.', 'Step 2: We can thank and ask.', 'Step 3: So prayer is only asking.', 'Prayer includes thanks and praise.', 2],
      ['Which step is the mistake?', 'Step 1: Christians pray for others.', 'Step 2: This shows love.', 'Step 3: So we should pray only for ourselves.', 'We pray for all people.', 2],
    ], [null, 'a', 'b']),
  ...T('ls', 'TEACHI.THE_LOST_SHEEP.LOST_SHEEP', M('LS_NUMBER', 'LS_ACTION', 'LS_JOY'),
    ['The shepherd left the ninety-nine to find the one.', 'There is joy in heaven over one sinner who repents.'], [
      ['How many sheep did the shepherd leave?', 'Ninety-nine', 'Ten|0', 'Fifty|0', 'Nine|0', 'He left the ninety-nine.'],
      ['What did the shepherd do about the lost sheep?', 'Looked for it', 'Waited for it to come back|1', 'Sold the others|1', 'Gave up|1', 'He went to look for it until he found it.'],
      ['Who rejoices when one sinner repents?', 'Heaven', 'Nobody|2', 'Only the shepherd|2', 'Only the sheep|2', 'There is joy in heaven over one sinner who repents.'],
      ['In which Gospel is the lost sheep parable found?', 'Luke 15', 'Genesis 15|0', 'Exodus 15|0', 'Psalm 15|0', 'The lost sheep is in Luke 15.'],
      ['What does the lost sheep represent?', 'A person who has strayed from God', 'A farm animal only|1', 'A wealthy man|1', 'A king|1', 'The lost sheep is a person who has strayed from God.'],
    ], [
      ['A shepherd has a hundred sheep and one is lost. How many remain in the flock?', 'Ninety-nine', 'Ten|0', 'Fifty|0', 'Nine|0', 'One lost from a hundred leaves ninety-nine.'],
      ['The shepherd goes out looking until he finds the sheep. What does this show?', 'God seeks the lost', 'God ignores the lost|1', 'God waits for the lost to return|1', 'God punishes the lost|1', 'Looking until he finds it shows God seeks the lost.'],
      ['The shepherd calls friends to rejoice. What does Jesus say about this?', 'Heaven rejoices over one sinner who repents', 'Heaven ignores sinners|2', 'Heaven is sad|2', 'Heaven is silent|2', 'Heaven rejoices over one sinner who repents.'],
      ['A learner reaches out to a lonely classmate. What does this reflect?', 'God\'s care for the lost', 'God\'s anger|1', 'God\'s silence|1', 'God\'s absence|1', 'Reaching out to a lonely classmate reflects God\'s care for the lost.'],
      ['The sheep represent people. Who is the shepherd?', 'God', 'A king|1', 'A thief|1', 'A hunter|1', 'The shepherd is God.'],
    ], [
      ['Which step is the mistake?', 'Step 1: A shepherd had a hundred sheep.', 'Step 2: One was lost.', 'Step 3: So he left ten behind.', 'He left ninety-nine.', 2],
      ['Which step is the mistake?', 'Step 1: The sheep was lost.', 'Step 2: The shepherd cared.', 'Step 3: So he ignored it.', 'He looked for it.', 2],
      ['Which step is the mistake?', 'Step 1: The sheep was found.', 'Step 2: The shepherd rejoiced.', 'Step 3: So heaven is sad when a sinner repents.', 'Heaven rejoices.', 2],
      ['Which step is the mistake?', 'Step 1: The story shows God\'s love.', 'Step 2: He seeks those who stray.', 'Step 3: So He ignores them.', 'He seeks them.', 2],
      ['Which step is the mistake?', 'Step 1: Christians share God\'s love.', 'Step 2: They reach out to the lost.', 'Step 3: So they avoid the lost.', 'They reach out to the lost.', 2],
    ], [null, 'a', 'a']),
  ...T('hs', 'THE_CH.THE_HOLY_SPIRIT.HOLY_SPIRIT', M('HS_DAY', 'HS_SIGN', 'HS_FRUIT'),
    ['The Spirit came on Pentecost with a sound like wind and tongues like fire.', 'Love, joy and peace are fruit of the Spirit.'], [
      ['On which day did the Spirit come on the disciples?', 'Pentecost', 'Passover|0', 'Christmas|0', 'The Sabbath|0', 'The Spirit came on the day of Pentecost.'],
      ['What signs came with the Spirit?', 'A sound like wind and tongues like fire', 'An earthquake|1', 'A dove only|1', 'A rainbow|1', 'A sound like wind and tongues like fire came.'],
      ['Which is a fruit of the Spirit?', 'Love', 'Anger|2', 'Jealousy|2', 'Pride|2', 'Love is a fruit of the Spirit.'],
      ['Where is the fruit of the Spirit listed?', 'Galatians 5:22-23', 'Genesis 1:1|2', 'Exodus 20:1|2', 'Psalm 23:1|2', 'The fruit of the Spirit is in Galatians 5:22-23.'],
      ['What did the disciples do after receiving the Spirit?', 'Spoke in other languages', 'Went into hiding|1', 'Went fishing|1', 'Fell asleep|1', 'They spoke in other languages.'],
    ], [
      ['The disciples were gathered together when a sound like wind came. Which day was this?', 'The day of Pentecost', 'Passover|0', 'Christmas|0', 'The Sabbath|0', 'It was the day of Pentecost.'],
      ['Tongues like fire rested on each disciple. What did this show?', 'The coming of the Holy Spirit', 'A fire in the house|1', 'An earthquake|1', 'A flood|1', 'The tongues of fire showed the Holy Spirit had come.'],
      ['A learner is patient and kind to a hard classmate. Which fruit does she show?', 'Patience and kindness', 'Anger|2', 'Jealousy|2', 'Pride|2', 'Patience and kindness are fruit of the Spirit.'],
      ['The crowd heard the disciples speaking in their own languages. What did this show?', 'The power of the Spirit', 'A trick|1', 'A mistake|1', 'They had studied languages|1', 'Speaking in other languages showed the power of the Spirit.'],
      ['Peter preached and about three thousand believed. What happened on that day?', 'The church grew', 'The church ended|2', 'The disciples fled|2', 'Only the apostles believed|2', 'About three thousand believed and the church grew.'],
    ], [
      ['Which step is the mistake?', 'Step 1: The Spirit came on the disciples.', 'Step 2: This was in Acts 2.', 'Step 3: So it was at Passover.', 'It was at Pentecost.', 2],
      ['Which step is the mistake?', 'Step 1: There was a sound like wind.', 'Step 2: There were tongues like fire.', 'Step 3: So there was snow.', 'There was no snow.', 2],
      ['Which step is the mistake?', 'Step 1: The Spirit produces fruit.', 'Step 2: Love and joy are fruit.', 'Step 3: So anger is fruit of the Spirit.', 'Anger is not.', 2],
      ['Which step is the mistake?', 'Step 1: The fruit of the Spirit is in Galatians.', 'Step 2: It lists nine qualities.', 'Step 3: So it is in Genesis.', 'It is in Galatians 5.', 2],
      ['Which step is the mistake?', 'Step 1: The Spirit gave power.', 'Step 2: The disciples spoke boldly.', 'Step 3: So they went into hiding.', 'They spoke boldly.', 2],
    ], [null, 'a', 'b']),
  ...T('ac', 'THE_CH.ACTS_OF_COMPASSION.COMPASSION', M('CM_FED', 'CM_STRANGER', 'CM_LEAST'),
    ['The king welcomes those who fed the hungry and welcomed strangers.', 'What was done for the least was done for Him.'], [
      ['What did the king say was done for Him?', 'Feeding the hungry', 'Ignoring the hungry|0', 'Closing the door|0', 'Praying only|0', 'Feeding the hungry is named in Matthew 25.'],
      ['How should strangers be treated, according to Matthew 25?', 'Welcomed', 'Turned away|1', 'Ignored|1', 'Blamed|1', 'The king said, I was a stranger and you welcomed me.'],
      ['What does the king say about helping the least?', 'It was done for Him', 'It was for nothing|2', 'It counts only for family|2', 'It counts only if others see|2', 'What was done for the least was done for Him.'],
      ['Which is an act of compassion in Matthew 25?', 'Visiting the sick', 'Avoiding the sick|0', 'Laughing at the sick|0', 'Ignoring the sick|0', 'Visiting the sick is an act of compassion.'],
      ['Which is an act of compassion in Matthew 25?', 'Visiting those in prison', 'Locking prison doors|0', 'Avoiding the prisoners|0', 'Mocking the prisoners|0', 'Visiting those in prison is an act of compassion.'],
    ], [
      ['A learner visits a classmate who is sick in hospital. What does Matthew 25 say about this?', 'It is done for Jesus', 'It is a waste|2', 'It counts only for adults|2', 'It is unimportant|2', 'Visiting a sick classmate is done for Jesus.'],
      ['A family welcomes a traveller who has nowhere to stay. Which act is this?', 'Welcoming a stranger', 'Turning away|1', 'Ignoring a need|1', 'Blaming|1', 'Welcoming a traveller is welcoming a stranger.'],
      ['A church gives clothes to a family in need. Which act is this?', 'Clothing the naked', 'Wasting clothes|0', 'Hiding clothes|0', 'Selling clothes|0', 'Giving clothes is clothing the naked.'],
      ['A youth group visits a sick neighbour. Which act is this?', 'Visiting the sick', 'Avoiding the sick|0', 'Laughing at the sick|0', 'Ignoring the sick|0', 'Visiting a sick neighbour is visiting the sick.'],
      ['In the story, those who did nothing for the needy were told to depart. What does this teach?', 'Not helping others is wrong', 'Helping is optional|2', 'Only big gifts count|2', 'Helping is a waste|2', 'Not helping others is wrong.'],
    ], [
      ['Which step is the mistake?', 'Step 1: The king was hungry.', 'Step 2: Some fed Him.', 'Step 3: So feeding the hungry is a waste.', 'Feeding the hungry is done for Him.', 2],
      ['Which step is the mistake?', 'Step 1: A stranger came.', 'Step 2: Some welcomed him.', 'Step 3: So strangers should be turned away.', 'Strangers should be welcomed.', 2],
      ['Which step is the mistake?', 'Step 1: Jesus spoke of the least.', 'Step 2: Helping them is serving Him.', 'Step 3: So helping the least means nothing.', 'It is done for Him.', 2],
      ['Which step is the mistake?', 'Step 1: The sick need care.', 'Step 2: Visiting is compassion.', 'Step 3: So we should avoid the sick.', 'We should visit the sick.', 2],
      ['Which step is the mistake?', 'Step 1: Some did not help the needy.', 'Step 2: They were rebuked.', 'Step 3: So not helping is right.', 'Not helping is wrong.', 2],
    ], ['a', 'e', 'c']),
  ...T('fr', 'CHRIST.FAMILY_RELATIONSHIPS.FAMILY_ROLES', M('FRL_PARENT', 'FRL_HEALTHY', 'FRL_CHILD'),
    ['Parents provide, guide and care; children obey and help.', 'Talking and forgiving make healthy families.'], [
      ['What do parents do for children?', 'Provide, guide and care for them', 'Only give orders|0', 'Leave all guidance to teachers|0', 'Leave them alone|0', 'Parents provide, guide and care for their children.'],
      ['Which is a healthy family practice?', 'Talking and forgiving', 'Shouting at each other|1', 'Keeping secrets|1', 'Refusing to listen|1', 'Talking and forgiving are healthy family practices.'],
      ['What does Ephesians 6:1 say children should do?', 'Obey their parents', 'Ignore their parents|2', 'Argue with their parents|2', 'Obey only when they agree|2', 'Ephesians 6:1 says children should obey their parents.'],
      ['Which is a cause of conflict in families?', 'Selfishness', 'Sharing|1', 'Listening|1', 'Forgiving|1', 'Selfishness causes family conflict.'],
      ['Which helps to solve family conflict?', 'Honest and calm talk', 'Shouting|1', 'Silence for weeks|1', 'Blaming others|1', 'Honest, calm talk solves family conflict.'],
    ], [
      ['A mother works to feed and teach her children. What role is she playing?', 'Providing and guiding', 'Ignoring|0', 'Only giving orders|0', 'Leaving them alone|0', 'Feeding and teaching is providing and guiding.'],
      ['A family sits together each evening to talk and listen. Is this healthy?', 'Yes, talking builds closeness', 'No, it wastes time|1', 'No, it causes conflict|1', 'No, it hides problems|1', 'Talking and listening build closeness.'],
      ['A girl is asked to help with chores and does so gladly. Which value is this?', 'Obedience and responsibility', 'Laziness|2', 'Pride|2', 'Fear only|2', 'Helping gladly is obedience and responsibility.'],
      ['Two brothers quarrel over a toy because each wants it all. What is the cause?', 'Selfishness', 'Sharing|1', 'Listening|1', 'Forgiving|1', 'Each wanting it all is selfishness.'],
      ['Parents and children disagree. Which approach helps most?', 'Honest and calm talk', 'Shouting|1', 'Silence for weeks|1', 'Blaming others|1', 'Honest, calm talk helps most.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Parents have duties.', 'Step 2: They provide and guide.', 'Step 3: So they only punish.', 'They also care.', 2],
      ['Which step is the mistake?', 'Step 1: Families have problems.', 'Step 2: Talking helps.', 'Step 3: So shouting helps most.', 'Calm talk helps.', 2],
      ['Which step is the mistake?', 'Step 1: Ephesians 6 speaks to children.', 'Step 2: It says obey your parents.', 'Step 3: So children need not obey.', 'Children obey their parents.', 2],
      ['Which step is the mistake?', 'Step 1: Conflict has causes.', 'Step 2: Selfishness is one.', 'Step 3: So sharing causes conflict.', 'Sharing builds harmony.', 2],
      ['Which step is the mistake?', 'Step 1: Family members have different roles.', 'Step 2: Roles help everyone.', 'Step 3: So one person does everything.', 'Roles are shared.', 2],
    ], ['a', 'c', 'e']),
  ...T('as', 'CHRIST.HUMAN_SEXUALITY_RESPONSI.ABUSE_SAFETY', M('AS_TELL', 'AS_MEANING', 'AS_VALUE'),
    ['Tell a trusted adult if someone hurts or frightens you.', 'Respect and self-control keep people safe.'], [
      ['What should a child do if someone hurts or frightens her?', 'Tell a trusted adult', 'Keep it a secret|0', 'Hide from everyone|0', 'Blame herself|0', 'Tell a trusted adult; it is never her fault.'],
      ['What is abuse?', 'Hurting or using someone', 'Playing a game with friends|1', 'Being corrected by a teacher|1', 'Helping a friend in need|1', 'Abuse is hurting or taking advantage of someone.'],
      ['Which value helps people stay safe?', 'Respect and self-control', 'Pressure on others to obey|2', 'Secrecy about everything|2', 'Cruelty towards the weak|2', 'Respect and self-control keep people safe.'],
      ['Who is a trusted adult?', 'A parent, teacher or counsellor', 'A stranger met online|0', 'Anyone who gives you gifts|0', 'Anyone who asks you for secrets|0', 'A trusted adult is a parent, teacher or counsellor.'],
      ['If a friend tells you she is being hurt, what should you do?', 'Urge her to tell a trusted adult', 'Keep it a secret|0', 'Laugh about it|0', 'Tell the whole school|0', 'Urge her to tell a trusted adult, and tell one yourself if she cannot.'],
    ], [
      ['A learner feels unsafe because of something an older person said to her. What should she do?', 'Tell a parent, teacher or counsellor', 'Keep it to herself|0', 'Hide from everyone|0', 'Blame herself|0', 'Tell a parent, teacher or counsellor.'],
      ['A person forces a child to do something she does not want. What is this?', 'Abuse', 'A game|1', 'A lesson|1', 'A gift|1', 'Forcing a child is abuse.'],
      ['A teacher shows respect to every learner and keeps boundaries. What does this protect?', 'Everyone\'s safety', 'Nobody|2', 'Only adults|2', 'Only teachers|2', 'Respect and boundaries protect everyone\'s safety.'],
      ['A friend hints that someone is hurting her. What should you do?', 'Urge her to tell a trusted adult', 'Keep it a secret|0', 'Laugh about it|0', 'Ignore it|0', 'Urge her to tell a trusted adult.'],
      ['A message from a stranger asks to meet you secretly. What should you do?', 'Not reply and tell a trusted adult', 'Reply and agree to meet|0', 'Share your address|0', 'Keep it secret from your family|0', 'Do not reply; tell a trusted adult.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Abuse hurts people.', 'Step 2: A child who is unsafe needs help.', 'Step 3: So she should keep it secret.', 'She should tell a trusted adult.', 2],
      ['Which step is the mistake?', 'Step 1: Abuse means hurting or taking advantage.', 'Step 2: It is wrong.', 'Step 3: So it is a game.', 'It is not a game.', 2],
      ['Which step is the mistake?', 'Step 1: Values protect people.', 'Step 2: Respect is a value.', 'Step 3: So pressure keeps people safe.', 'Respect keeps people safe.', 2],
      ['Which step is the mistake?', 'Step 1: Trusted adults help.', 'Step 2: Parents and teachers are examples.', 'Step 3: So any stranger is a trusted adult.', 'Strangers are not.', 2],
      ['Which step is the mistake?', 'Step 1: Friends may be hurting.', 'Step 2: We can support them.', 'Step 3: So we should keep their secret.', 'We should urge them to tell a trusted adult.', 2],
    ], [null, 'a', 'd']),
  ...T('sl', 'CHRIST.SACREDNESS_OF_LIFE.LIFE_SACRED', M('LF_GIFT', 'LF_COMMAND', 'LF_HELP'),
    ['Life is a gift from God; Exodus 20:13 says do not murder.', 'A person who feels hopeless should tell a trusted adult or counsellor.'], [
      ['Where does life come from?', 'From God as a gift', 'From chance only|0', 'From parents alone|0', 'From money|0', 'Life is a gift from God.'],
      ['What does Exodus 20:13 say?', 'You shall not murder', 'You shall not steal|1', 'You shall honour your parents|1', 'You shall keep the Sabbath|1', 'Exodus 20:13 says, You shall not murder.'],
      ['What should a child do who feels hopeless?', 'Tell a trusted adult or counsellor', 'Keep it to herself|2', 'Wait for it to pass alone|2', 'Blame herself|2', 'Hopeless feelings can be helped: tell a trusted adult, a counsellor or Childline 116.'],
      ['In whose image are people made, according to Genesis 1:27?', 'God\'s image', 'The animals\' image|0', 'The angels\' image|0', 'The kings\' image|0', 'Genesis 1:27 says people are made in God\'s image.'],
      ['Which way can the right to life be violated?', 'Murder', 'Sharing food|1', 'Healing the sick|1', 'Planting trees|1', 'Murder violates the right to life.'],
    ], [
      ['A learner says life has no value. What can you say?', 'Life is a gift from God', 'She is right|0', 'Only some lives matter|0', 'Life is an accident|0', 'Every life is a gift from God.'],
      ['A teacher reads "You shall not murder". Where is this?', 'Exodus 20:13', 'Genesis 1:1|1', 'Psalm 23:1|1', 'John 3:16|1', 'The verse is Exodus 20:13.'],
      ['A friend says she feels hopeless. What should you encourage her to do?', 'Talk to a trusted adult or counsellor', 'Keep it a secret between friends|2', 'Wait for it to pass|2', 'Tell her to cheer up and forget it|2', 'Encourage her to talk to a trusted adult, a counsellor or Childline 116, and tell an adult yourself.'],
      ['A speaker says every person is made in God\'s image. What follows?', 'Every life is valuable', 'Some lives are cheap|0', 'Only good people matter|0', 'Life has no meaning|0', 'Being made in God\'s image means every life is valuable.'],
      ['A war kills many innocent people. What is violated?', 'The right to life', 'The right to trade|1', 'The right to rest|1', 'The right to travel|1', 'War that kills the innocent violates the right to life.'],
    ], [
      ['Which step is the mistake?', 'Step 1: God made people.', 'Step 2: Life is His gift.', 'Step 3: So life has no value.', 'Life is sacred.', 2],
      ['Which step is the mistake?', 'Step 1: The commandments guide life.', 'Step 2: One says do not murder.', 'Step 3: So it says do not steal.', 'Exodus 20:13 says do not murder.', 2],
      ['Which step is the mistake?', 'Step 1: Some people feel hopeless.', 'Step 2: Help is available.', 'Step 3: So they should hide it.', 'They should tell a trusted adult.', 2],
      ['Which step is the mistake?', 'Step 1: People are made in God\'s image.', 'Step 2: Life is precious.', 'Step 3: So some lives matter less.', 'Every life matters.', 2],
      ['Which step is the mistake?', 'Step 1: The right to life must be protected.', 'Step 2: Violence violates it.', 'Step 3: So violence is acceptable.', 'Violence is wrong.', 2],
    ], ['a', 'b', 'c']),
  ...T('bu', 'CHRIST.BULLYING.BULLYING', M('BL_CAUSE', 'BL_EFFECT', 'BL_VALUE'),
    ['Bullying can come from wanting power; it causes fear and loneliness.', 'Kindness and treating others as you wish to be treated stop bullying.'], [
      ['Which can cause bullying?', 'Wanting power over others', 'Kindness|0', 'Sharing|0', 'Listening|0', 'Wanting power over others causes bullying.'],
      ['Which is an effect of bullying?', 'Fear and loneliness', 'Happiness|1', 'It makes the victim tougher|1', 'More friends|1', 'Bullying causes fear and loneliness.'],
      ['Which value stops bullying?', 'Kindness', 'Cruelty|2', 'Getting even|2', 'Jealousy|2', 'Kindness stops bullying.'],
      ['What does Luke 6:31 say?', 'Treat others as you want to be treated', 'Take what you want|2', 'Hide from others|2', 'Treat others as they treat you|2', 'Luke 6:31: treat others as you want to be treated.'],
      ['What should you do if you see someone being bullied?', 'Tell a trusted adult', 'Join in|2', 'Laugh|2', 'Walk away silently|2', 'Tell a trusted adult.'],
    ], [
      ['A boy picks on smaller learners to feel powerful. What is the cause?', 'Wanting power over others', 'Kindness|0', 'Sharing|0', 'Being bored only|0', 'Picking on others to feel powerful: wanting power.'],
      ['A girl who is bullied stops coming to school. What is an effect?', 'Fear and low marks', 'Happiness|1', 'More friends|1', 'Good health|1', 'Fear and low marks are effects of bullying.'],
      ['A class makes a rule to be kind to all. Which value is this?', 'Kindness', 'Cruelty|2', 'Pride|2', 'Jealousy|2', 'A rule to be kind to all is kindness.'],
      ['"Do to others what you would want them to do to you." Which verse says this?', 'Luke 6:31', 'Genesis 1:1|2', 'Psalm 23:1|2', 'John 3:16|2', 'The verse is Luke 6:31.'],
      ['A learner sees a classmate being teased. What is the best action?', 'Tell a trusted adult', 'Join in|2', 'Laugh|2', 'Walk away silently|2', 'Tell a trusted adult.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Bullies often want power.', 'Step 2: They choose weaker people.', 'Step 3: So kindness causes bullying.', 'Wanting power causes bullying.', 2],
      ['Which step is the mistake?', 'Step 1: Bullying hurts.', 'Step 2: Victims feel afraid.', 'Step 3: So bullying makes them happy.', 'It causes fear.', 2],
      ['Which step is the mistake?', 'Step 1: Values guide behaviour.', 'Step 2: Kindness is a value.', 'Step 3: So cruelty stops bullying.', 'Kindness stops bullying.', 2],
      ['Which step is the mistake?', 'Step 1: Luke 6:31 is the golden rule.', 'Step 2: It asks us to treat others well.', 'Step 3: So it says to take what we want.', 'It says treat others as you want to be treated.', 2],
      ['Which step is the mistake?', 'Step 1: Bystanders can help.', 'Step 2: They can tell an adult.', 'Step 3: So they should join in.', 'They should tell an adult.', 2],
    ], ['a', 'b', 'c']),
  ...T('tp', 'CHRIST.WORK_TALENTS_GIFTS_AND_A.TALENTS_PARABLE', M('TP_NUMBER', 'TP_BURY', 'TP_LESSON'),
    ['The servants got five, two and one talents; the third buried his.', 'Use what God gives you faithfully.'], [
      ['How many talents did the first servant get?', 'Five', 'One|0', 'Two|0', 'Ten|0', 'The first servant got five talents.'],
      ['What did the third servant do with his talent?', 'Buried it', 'Traded and doubled it|1', 'Gave it away|1', 'Spent it|1', 'The third servant buried his talent.'],
      ['What does the parable teach?', 'Use what you have faithfully', 'Keep it safe and do nothing|2', 'Waste it|2', 'Use it only for yourself|2', 'Use what God gives you faithfully.'],
      ['Where is the parable of the talents?', 'Matthew 25:14-30', 'Genesis 25:14|2', 'Luke 15:4|2', 'John 3:16|2', 'The parable of the talents is in Matthew 25:14-30.'],
      ['What did the master say to the faithful servants?', 'Well done, good and faithful servant', 'You are wasteful|2', 'You have failed|2', 'Go away|2', 'Well done, good and faithful servant.'],
    ], [
      ['A master leaves five talents with one servant. How many did the first servant receive?', 'Five', 'One|0', 'Two|0', 'Ten|0', 'The first servant received five.'],
      ['The third servant was afraid and hid the money in the ground. What did he do?', 'Buried the talent', 'Traded and doubled it|1', 'Gave it away|1', 'Spent it|1', 'He buried the talent.'],
      ['A learner has a gift for singing and practises to serve in church. What does this reflect?', 'Using talents faithfully', 'Hiding talents|2', 'Wasting talents|2', 'Showing off|2', 'Practising to serve is using talents faithfully.'],
      ['The master praised two servants who doubled their talents. What does this show?', 'Faithfulness is rewarded', 'Faithfulness is ignored|2', 'Hiding is rewarded|2', 'Only big talents matter|2', 'Faithfulness is rewarded.'],
      ['A youth says her talent is too small to matter. What can you say?', 'Use it faithfully like the servants', 'She is right, hide it|2', 'Only big talents matter|2', 'Give it to someone else|2', 'Use it faithfully, however small.'],
    ], [
      ['Which step is the mistake?', 'Step 1: The servants got different talents.', 'Step 2: The first got five.', 'Step 3: So the first got one.', 'The first got five.', 2],
      ['Which step is the mistake?', 'Step 1: The third servant was afraid.', 'Step 2: He hid his talent.', 'Step 3: So he traded and doubled it.', 'He buried it.', 2],
      ['Which step is the mistake?', 'Step 1: Talents are gifts.', 'Step 2: They should be used.', 'Step 3: So they should be hidden.', 'They should be used faithfully.', 2],
      ['Which step is the mistake?', 'Step 1: The master returned.', 'Step 2: He praised the faithful.', 'Step 3: So he praised the one who hid his talent.', 'He rebuked the one who did nothing.', 2],
      ['Which step is the mistake?', 'Step 1: Everyone has a gift.', 'Step 2: Gifts differ.', 'Step 3: So only some should use them.', 'Everyone should use theirs.', 2],
    ], [null, 'c', 'd']),
  ...T('le', 'CHRIST.LEISURE.LEISURE', M('LE_MEANING', 'LE_MISUSE', 'LE_GOOD'),
    ['Leisure is free time; gambling and drugs are misuse.', 'Sport and helping at home are constructive.'], [
      ['What is leisure?', 'Free time', 'Hard work|0', 'School time|0', 'Sleep only|0', 'Leisure is free time.'],
      ['Which is a misuse of leisure?', 'Gambling or taking drugs', 'Reading a book|1', 'Playing sports|1', 'Helping at home|1', 'Gambling or taking drugs misuses leisure.'],
      ['Which is a constructive use of leisure?', 'Sport or helping at home', 'Idling all day|2', 'Gambling|2', 'Taking drugs|2', 'Sport or helping at home uses leisure well.'],
      ['What is an effect of misusing leisure?', 'Poor school work and health', 'Better marks|1', 'More energy|1', 'More friends|1', 'Misusing leisure harms school work and health.'],
      ['What did God give people as a day of rest?', 'The Sabbath', 'Market day|2', 'A holiday every month|2', 'No day of rest|2', 'God gave the Sabbath as a day of rest.'],
    ], [
      ['After school Njeri has two hours free. What is this time called?', 'Leisure', 'Work|0', 'Homework time|0', 'Sleep|0', 'Free time is leisure.'],
      ['A youth spends all his free time gambling online. What is this?', 'Misuse of leisure', 'Good use of leisure|1', 'Rest|1', 'Study|1', 'Gambling all free time misuses leisure.'],
      ['A girl reads, plays netball and helps at home in her free time. What is this?', 'Constructive use of leisure', 'Misuse of leisure|2', 'Idleness|2', 'Waste|2', 'Reading, netball and helping use leisure well.'],
      ['A learner plays games every night and her marks drop. What is the effect?', 'Poor school work', 'Better marks|1', 'More energy|1', 'More friends|1', 'Games every night lower her marks.'],
      ['A family rests on the Sabbath. What does this reflect?', 'God\'s command to rest', 'Idleness|2', 'Laziness|2', 'A punishment|2', 'Resting on the Sabbath reflects God\'s command to rest.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Leisure is free time.', 'Step 2: It can be used well.', 'Step 3: So leisure is hard work.', 'Leisure is free time.', 2],
      ['Which step is the mistake?', 'Step 1: Some free time is misused.', 'Step 2: Gambling is one misuse.', 'Step 3: So gambling is constructive.', 'Gambling is misuse.', 2],
      ['Which step is the mistake?', 'Step 1: Free time can build skills.', 'Step 2: Sport and reading help.', 'Step 3: So idling all day is best.', 'Sport and reading are constructive.', 2],
      ['Which step is the mistake?', 'Step 1: Misuse of leisure harms.', 'Step 2: Health and school work suffer.', 'Step 3: So misuse improves marks.', 'Misuse harms school work.', 2],
      ['Which step is the mistake?', 'Step 1: God gave a day of rest.', 'Step 2: Rest renews people.', 'Step 3: So rest is wasteful.', 'Rest is valuable.', 2],
    ], ['d', 'b', 'c']),
];
