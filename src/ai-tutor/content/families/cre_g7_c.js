// ============================================================================
// CRE GRADE 7, C (5 skills): human sexuality, marriage and family, alcohol and drug abuse, gambling and social media. Written offline.
// Sensitive topics: knowledge and safe, caring responses only, never details; every unsafe case points to a trusted adult. Every wrong
// answer names the library misconception it reveals. All stay reviewed:false until a CRE teacher signs them off.
// ============================================================================
import { T } from './cre_g7_lib.js';

const M = (...s) => s.map(x => `M_CR7_${x}`);
const HS = 'CHRIST.HUMAN_SEXUALITY.', MF = 'CHRIST.CHRISTIAN_MARRIAGE_AND_F.', AD = 'CHRIST.ALCOHOL_DRUGS_AND_SUBSTA.', GA = 'CHRIST.GAMBLING.', SM = 'CHRIST.SOCIAL_MEDIA.';

export const FAMILIES = [
  ...T('sb', 'CHRIST.HUMAN_SEXUALITY.SEXUALITY_BASICS', M('SB_SHAME', 'SB_HEALTHY', 'SB_PART'),
    ['Tell a trusted adult if you feel unsafe.', 'Healthy relationships have respect and honesty.'], [
      ['What should a child do if someone makes them feel unsafe?', 'Tell a trusted adult', 'Keep it a secret|0', 'Only tell a friend your age|0', 'Hide from everyone|0', 'Tell a trusted adult if someone makes you feel unsafe.'],
      ['Which is part of a healthy relationship?', 'Respect and honesty', 'Pressure|1', 'Secrets that hurt|1', 'Insults|1', 'Respect and honesty are part of a healthy relationship.'],
      ['What is human sexuality?', 'Part of who we are as male and female', 'Only the body parts|2', 'A shameful secret|2', 'Something only adults have|2', 'Sexuality is part of who we are as male and female.'],
      ['Which shows an unhealthy relationship?', 'Being forced or insulted', 'Being respected|1', 'Being listened to|1', 'Being treated kindly|1', 'Being forced or insulted shows an unhealthy relationship.'],
      ['Who is a trusted adult?', 'A parent, teacher or pastor you trust', 'A stranger you met online|0', 'Anyone who asks you to keep secrets|0', 'Anyone who gives you gifts|0', 'A trusted adult is a parent, teacher or pastor you trust.'],
    ], [
      ['A friend pressures Ann to keep a secret that makes her uneasy. What should Ann do?', 'Tell a trusted adult', 'Keep the secret|0', 'Tell only her friends|0', 'Run away|0', 'Ann should tell a trusted adult.'],
      ['A boy says insulting words to a girl at school. What kind of relationship is this?', 'An unhealthy one', 'A healthy one|1', 'Just teasing|1', 'A respectful one|1', 'Insulting words make an unhealthy relationship.'],
      ['Which words describe a healthy friendship?', 'Respect, honesty and trust', 'Force and secrecy|1', 'Pressure and insults|1', 'Fear and silence|1', 'Respect, honesty and trust describe a healthy friendship.'],
      ['A learner says sexuality is only about the body. What is a better answer?', 'It is part of who we are as male and female', 'He is right, it is only the body|2', 'It is a joke to laugh at|2', 'It is a secret never to speak of|2', 'Sexuality is part of who we are as male and female.'],
      ['A child feels afraid after a touch that was not right. What should she do?', 'Tell a parent or teacher she trusts', 'Say nothing and keep it to herself|0', 'Blame herself|0', 'Wait to see if it happens again|0', 'She should tell a parent or teacher she trusts; it is not her fault.'],
    ], [
      ['Which step is the mistake?', 'Step 1: A child may feel unsafe.', 'Step 2: A trusted adult can help.', 'Step 3: So the child should keep it secret.', 'The child should tell a trusted adult.', 2],
      ['Which step is the mistake?', 'Step 1: Healthy relationships have respect.', 'Step 2: They also have honesty.', 'Step 3: So pressure is part of them.', 'Pressure is not healthy.', 2],
      ['Which step is the mistake?', 'Step 1: We are made male and female.', 'Step 2: Sexuality is part of who we are.', 'Step 3: So it is only the body.', 'It is part of who we are.', 2],
      ['Which step is the mistake?', 'Step 1: Unhealthy relationships hurt.', 'Step 2: Force and insults are signs.', 'Step 3: So we should stay and say nothing.', 'We should tell a trusted adult.', 2],
      ['Which step is the mistake?', 'Step 1: A trusted adult listens.', 'Step 2: Parents and teachers can be trusted.', 'Step 3: So any stranger online can be trusted.', 'Strangers online are not trusted.', 2],
    ], ['c', 'a', 'b']),
  ...T('mf', 'CHRIST.CHRISTIAN_MARRIAGE_AND_F.MARRIAGE_FAMILY', M('MF_GENESIS', 'MF_VALUE', 'MF_LASTING'),
    ['Genesis 2:24: a man is joined to his wife and they become one.', 'Love and forgiveness keep a family stable.'], [
      ['What does Genesis 2:24 say a man does?', 'Is joined to his wife', 'Leaves his wife|0', 'Rules over his wife|0', 'Stays with his parents|0', 'Genesis 2:24 says a man is joined to his wife and they become one.'],
      ['Which value keeps a family stable?', 'Love and forgiveness', 'Selfishness|1', 'Anger|1', 'Lies|1', 'Love and forgiveness keep a family stable.'],
      ['How did God plan marriage?', 'To be a lasting union', 'To last a short time|2', 'To last until there is trouble|2', 'To last only while there are children|2', 'God planned marriage to be a lasting union.'],
      ['Which helps a family live well together?', 'Sharing duties', 'Refusing to help|1', 'Shouting|1', 'Leaving the work to one person|1', 'Sharing duties helps a family live well.'],
      ['Who started the family, according to the Bible?', 'God', 'Kings|0', 'The elders|0', 'Moses|0', 'The Bible says God started the family.'],
    ], [
      ['A family forgives a member who made a mistake. Which value is this?', 'Forgiveness', 'Anger|1', 'Pride|1', 'Selfishness|1', 'Forgiving a member is forgiveness.'],
      ['A couple promise to stay together for life. What does the Bible say of marriage?', 'It is meant to last', 'It is meant for a short time|2', 'It ends when there is trouble|2', 'It is only a contract|2', 'The Bible says marriage is meant to last.'],
      ['A family shares the work at home. What does this show?', 'Cooperation', 'Laziness|1', 'Selfishness|1', 'Anger|1', 'Sharing work at home is cooperation.'],
      ['A learner says the Bible does not speak about families. What can you say?', 'It teaches about marriage and family', 'He is right|0', 'It only speaks about kings|0', 'It only speaks about the Temple|0', 'The Bible teaches about marriage and family.'],
      ['A family prays together and respects each other. What does this build?', 'A stable family', 'A weak family|1', 'A divided family|1', 'A lonely family|1', 'Prayer and respect build a stable family.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Genesis 2:24 speaks of marriage.', 'Step 2: A man is joined to his wife.', 'Step 3: So he leaves her.', 'He is joined to his wife.', 2],
      ['Which step is the mistake?', 'Step 1: Families have problems.', 'Step 2: Forgiveness helps.', 'Step 3: So anger keeps families stable.', 'Forgiveness keeps families stable.', 2],
      ['Which step is the mistake?', 'Step 1: God planned marriage.', 'Step 2: It is a union.', 'Step 3: So it should be short.', 'It is meant to last.', 2],
      ['Which step is the mistake?', 'Step 1: Family members have duties.', 'Step 2: They should share them.', 'Step 3: So one person does everything.', 'Duties are shared.', 2],
      ['Which step is the mistake?', 'Step 1: The family is sacred.', 'Step 2: God ordained it.', 'Step 3: So it should not be respected.', 'It should be respected.', 2],
    ], ['c', 'a', 'b']),
  ...T('da', 'CHRIST.ALCOHOL_DRUGS_AND_SUBSTA.DRUGS_ABUSE', M('DA_DRUG', 'DA_EFFECT', 'DA_REFUSE'),
    ['Bhang, alcohol, miraa and tobacco are abused.', 'Refuse and tell a trusted adult.'], [
      ['Which is a drug abused by young people?', 'Bhang', 'Water|0', 'Milk|0', 'Tea|0', 'Bhang is a drug abused by young people.'],
      ['Which is an effect of drug abuse?', 'Poor health and school work', 'Better health|1', 'More friends|1', 'Better sleep|1', 'Drug abuse harms health and school work.'],
      ['What should you do if a friend offers drugs?', 'Refuse and tell a trusted adult', 'Take a little to fit in|2', 'Hide them for the friend|2', 'Say no but tell nobody|2', 'Refuse and tell a trusted adult.'],
      ['Why do some young people try drugs?', 'Peer pressure', 'Good advice|1', 'Healthy food|1', 'Exercise|1', 'Peer pressure leads some young people to try drugs.'],
      ['Which is a substance often abused?', 'Alcohol', 'Water|0', 'Maize|0', 'Milk|0', 'Alcohol is a substance often abused.'],
    ], [
      ['A classmate offers Peter a cigarette. What should he do?', 'Refuse and tell a trusted adult', 'Accept to be liked|2', 'Take one just to try|2', 'Keep it for later|2', 'Refuse and tell a trusted adult.'],
      ['A father spends the family\'s savings on alcohol and the home is full of quarrels. What effect is this?', 'Family suffering', 'Family wealth|1', 'Family joy|1', 'Family health|1', 'Drinking away the savings and quarrels cause family suffering.'],
      ['Why is drug abuse dangerous?', 'It harms health and school work', 'They make you stronger|1', 'They help you think better|1', 'They are safe if you try only once|1', 'Drugs harm health and school work.'],
      ['A learner says drugs are harmless. What can you say?', 'They harm the body and family', 'He is right, they harm no one|1', 'They are safe in small amounts|1', 'They help a learner do well at school|1', 'Drugs harm the body and the family.'],
      ['Where can a young person get help to stay drug-free?', 'From a parent, teacher or pastor', 'The person who sells the drugs|2', 'A stranger on the road|2', 'A friend who uses drugs too|2', 'Parents, teachers and pastors help young people stay drug-free.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Friends may offer drugs.', 'Step 2: Refusing is hard but right.', 'Step 3: So we should accept to fit in.', 'We should refuse.', 2],
      ['Which step is the mistake?', 'Step 1: Drugs affect health.', 'Step 2: They also affect school work.', 'Step 3: So they improve health.', 'They harm health.', 2],
      ['Which step is the mistake?', 'Step 1: Young people face pressure.', 'Step 2: A trusted adult can help.', 'Step 3: So we should keep it hidden.', 'We should tell a trusted adult.', 2],
      ['Which step is the mistake?', 'Step 1: Alcohol is abused.', 'Step 2: It harms families.', 'Step 3: So it is safe for children.', 'It is not safe for children.', 2],
      ['Which step is the mistake?', 'Step 1: Bhang is an illegal drug.', 'Step 2: It harms the mind.', 'Step 3: So it is a good gift.', 'It is harmful.', 2],
    ], ['c', 'a', 'b']),
  ...T('gm', 'CHRIST.GAMBLING.GAMBLING', M('GM_TYPE', 'GM_EFFECT', 'GM_WEALTH'),
    ['Betting money on a game is gambling.', '1 Timothy 6:10 warns about the love of money.'], [
      ['Which is gambling?', 'Betting on a game', 'Farming|0', 'Saving in a bank|0', 'Buying a ticket to watch|0', 'Betting money on a game is gambling.'],
      ['Which is an effect of gambling?', 'Debt and family quarrels', 'Savings grow|1', 'Peace at home|1', 'Quick, safe riches|1', 'Gambling leads to debt and family quarrels.'],
      ['What does 1 Timothy 6:10 warn about?', 'The love of money', 'Working hard|2', 'Giving to the poor|2', 'Paying taxes|2', '1 Timothy 6:10 warns about the love of money.'],
      ['Why do some people gamble?', 'They want quick money', 'They want exercise|1', 'They want to study|1', 'They want to help others|1', 'People gamble hoping for quick money.'],
      ['What does the Bible teach about work?', 'Earn money honestly', 'Win money by tricks|2', 'Wait for luck|2', 'Never think about money|2', 'The Bible teaches us to earn money honestly.'],
    ], [
      ['A man bets his salary on a football match. What is this?', 'Gambling', 'Investing|0', 'Saving|0', 'Giving|0', 'Betting a salary on a match is gambling.'],
      ['A family loses its rent money to betting. What is the effect?', 'Debt and quarrels', 'More money|1', 'A quick win next time|1', 'Peace|1', 'Losing rent money to betting brings debt and quarrels.'],
      ['A teacher reads "the love of money is a root of all kinds of evil". Where is this?', '1 Timothy 6:10', 'Genesis 1:1|2', 'John 3:16|2', 'Psalm 23|2', 'The verse is 1 Timothy 6:10.'],
      ['A friend says gambling is a quick way to get rich. What can you say?', 'It often leads to debt', 'He is right|1', 'It always pays in the end|1', 'It is a job like any other|1', 'Gambling often leads to debt.'],
      ['A farmer works hard and sells his crops honestly. What does this show?', 'True riches come with honest work', 'Gambling is quicker|2', 'Work is useless|2', 'Money is everything|2', 'Honest work brings true riches.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Betting is gambling.', 'Step 2: It can lead to debt.', 'Step 3: So it always makes people rich.', 'It often leads to debt.', 2],
      ['Which step is the mistake?', 'Step 1: Gambling hurts families.', 'Step 2: It causes quarrels.', 'Step 3: So it brings peace at home.', 'It causes quarrels.', 2],
      ['Which step is the mistake?', 'Step 1: The Bible speaks about money.', 'Step 2: It warns about loving money.', 'Step 3: So it says money is the root of true happiness.', 'It warns about the love of money.', 2],
      ['Which step is the mistake?', 'Step 1: People want quick money.', 'Step 2: Some turn to betting.', 'Step 3: So betting is honest work.', 'Betting is not honest work.', 2],
      ['Which step is the mistake?', 'Step 1: True riches are more than money.', 'Step 2: Faith and family matter.', 'Step 3: So money alone is the true riches.', 'True riches are not money alone.', 2],
    ], ['d', 'a', 'b']),
  ...T('sm', 'CHRIST.SOCIAL_MEDIA.SOCIAL_MEDIA', M('SM_PLATFORM', 'SM_BULLY', 'SM_PRIVATE'),
    ['WhatsApp, Facebook, TikTok and YouTube are platforms.', 'Save the message and tell a trusted adult about bullying.'], [
      ['Which is a social media platform?', 'WhatsApp', 'A calculator|0', 'A word processor|0', 'A dictionary|0', 'WhatsApp is a social media platform.'],
      ['What should you do about cyberbullying?', 'Save it and tell a trusted adult', 'Reply with insults|1', 'Join in|1', 'Delete everything and say nothing|1', 'Save the messages and tell a trusted adult.'],
      ['Which is responsible use of social media?', 'Keeping private information safe', 'Sharing others\' pictures freely|2', 'Posting hurtful words|2', 'Sharing passwords with friends|2', 'Keeping private information safe is responsible use.'],
      ['Which is misuse of social media?', 'Spreading false news', 'Sharing kind words|2', 'Keeping time limits|2', 'Protecting privacy|2', 'Spreading false news misuses social media.'],
      ['Which habit is responsible?', 'Using kind words online', 'Posting in anger|2', 'Sharing a friend\'s secrets|2', 'Chatting all night|2', 'Using kind words online is responsible.'],
    ], [
      ['Someone sends Amina insulting messages. What should she do?', 'Save them and tell a trusted adult', 'Insult them back|1', 'Leave the group and tell nobody|1', 'Ignore it and say nothing|1', 'Save them and tell a trusted adult.'],
      ['A learner posts a classmate\'s picture to mock them. What is this?', 'Cyberbullying', 'A joke|1', 'Sharing|1', 'Free speech|1', 'Posting a picture to mock someone is cyberbullying.'],
      ['A friend asks for your password. What should you do?', 'Keep it private', 'Give it to a best friend|2', 'Post it|2', 'Write it on your desk|2', 'Keep your password private.'],
      ['False news spreads on a group chat. What is a good response?', 'Check before sharing', 'Share to all at once|2', 'Add to it|2', 'Believe it if many share it|2', 'Check before sharing.'],
      ['A youth uses social media for a Bible study group. What is this?', 'Responsible use', 'Misuse|0', 'Waste|0', 'Bullying|0', 'A Bible study group online is responsible use.'],
    ], [
      ['Which step is the mistake?', 'Step 1: WhatsApp is a platform.', 'Step 2: It is used to chat.', 'Step 3: So a calculator is a platform too.', 'A calculator is not a platform.', 2],
      ['Which step is the mistake?', 'Step 1: Cyberbullying hurts.', 'Step 2: A trusted adult can help.', 'Step 3: So we should reply with insults.', 'We should save it and tell a trusted adult.', 2],
      ['Which step is the mistake?', 'Step 1: Private information is personal.', 'Step 2: It should be protected.', 'Step 3: So we may share it freely.', 'We keep it private.', 2],
      ['Which step is the mistake?', 'Step 1: False news can spread fast.', 'Step 2: It can hurt people.', 'Step 3: So we should share it quickly.', 'We should check before sharing.', 2],
      ['Which step is the mistake?', 'Step 1: Social media can be used well.', 'Step 2: Kind words help.', 'Step 3: So any post is fine.', 'We choose kind words.', 2],
    ], ['c', 'a', 'b']),
];
