// ============================================================================
// GRADE 2 ENVIRONMENTAL ACTIVITIES, PART A: the social environment (personal and common items at home, needs and wants,
// where needs are met, a clean and safe school, the Kenya flag and anthem, child rights, the way to the market and what
// happens there). Written offline on 19 Nov 2026 from the curriculum map. Children are six to eight: one short idea per
// question, three options, read aloud. Every wrong option names the library misconception it reveals. Every family stays
// reviewed:false until a teacher signs it off (environmentalactivities_g2_signed.js).
// ============================================================================
import { C, w, F } from './environmentalactivities_g2_lib.js';

const HO = 'SOCIAL.OUR_HOME.';
const NW = 'SOCIAL.FAMILY_NEEDS_AND_WANTS.';
const SC = 'SOCIAL.OUR_SCHOOL.';
const FL = 'SOCIAL.OUR_NATIONAL_FLAG.';
const RI = 'SOCIAL.OUR_RIGHTS_AND_RESPONSIB.';
const MK = 'SOCIAL.OUR_MARKET.';
const ho = w('M_E2_HOME_'), ne = w('M_E2_NEED_'), pl = w('M_E2_PLACE_'), cl = w('M_E2_CLEAN_'), ac = w('M_E2_ACC_'), fl = w('M_E2_FLAG_'), an = w('M_E2_ANTHEM_');
const ri = w('M_E2_RIGHT_'), wy = w('M_E2_WAY_'), mk = w('M_E2_MKT_');

export const FAMILIES = [
  // ---------------------------------------------------------------- HOME ITEMS
  F('home.personal', `${HO}HOME_ITEMS`, 'direct', 1, 'personal or common item', ['A personal item is used by one person only.', 'A common item is used by everyone at home.'], [
    C('Which is a personal item?', 'A toothbrush', 'Only one person uses a toothbrush.', ho('A chair', 'COMMON_MINE'), ho('The broom', 'COMMON_MINE')),
    C('Can a toothbrush be shared if it is rinsed?', 'No, never share it', 'A toothbrush carries germs from one mouth to another.', ho('Yes, after rinsing', 'SHARE_BRUSH'), ho('Yes, with a sister', 'SHARE_BRUSH')),
    C('Is a towel personal or common?', 'Personal', 'Each person has a towel of their own.', ho('Common, it hangs outside', 'TOWEL_COMMON'), ho('Common, everyone can use it', 'TOWEL_COMMON')),
    C('Which is a common item at home?', 'The table', 'Everyone at home uses the table.', ho('A comb', 'TOWEL_COMMON'), ho('Dad\'s favourite chair is his own', 'COMMON_MINE')),
    C('What cleans greasy plates best?', 'Water and soap', 'Soap takes away grease. Water alone does not.', ho('Water only', 'WATER_ONLY'), ho('A dry cloth only', 'WATER_ONLY')),
  ], 'a'),
  F('home.clean', `${HO}HOME_ITEMS`, 'word', 2, 'cleaning items at home', ['Personal items are kept for one person and washed.', 'Soap, ash, sand or a brush help clean.'], [
    C('Juma\'s brother asks to use his toothbrush. What should Juma say?', 'No, use your own', 'Toothbrushes are never shared.', ho('Yes, if you rinse it', 'SHARE_BRUSH'), ho('Yes, we are brothers', 'SHARE_BRUSH')),
    C('Achieng always sits on the same chair. Is it her personal item?', 'No, it is a common item', 'The family shares the chairs.', ho('Yes, she uses it most', 'COMMON_MINE'), ho('Yes, she likes it', 'COMMON_MINE')),
    C('Mama scrubs a sooty sufuria. What helps her most?', 'Sand or ash with water', 'Sand and ash scrub off soot.', ho('Water only', 'WATER_ONLY'), ho('Nothing, it will clean itself', 'WATER_ONLY')),
    C('Kibet\'s towel hangs on the line with the others. Can his cousin use it?', 'No, a towel is personal', 'Each person uses their own towel.', ho('Yes, it hangs outside', 'TOWEL_COMMON'), ho('Yes, towels are common', 'TOWEL_COMMON')),
    C('Wanjiru washes her school socks. What does she use?', 'Water and soap', 'Soap helps remove dirt from clothes.', ho('Water only', 'WATER_ONLY'), ho('Her sister\'s towel', 'TOWEL_COMMON')),
  ], 'b'),

  // ---------------------------------------------------------------- NEEDS AND WANTS
  F('needs.sort', `${NW}NEEDS_WANTS`, 'direct', 1, 'need or want', ['A need is something we cannot live well without.', 'A want is nice to have.'], [
    C('Which is a need?', 'Food', 'We cannot live without food.', ne('Sweets', 'WANT_LIKE'), ne('A toy car', 'WANT_LIKE')),
    C('Which is a want?', 'A television', 'We can live well without a television.', ne('Water', 'EXPENSIVE'), ne('A house', 'EXPENSIVE')),
    C('Is school a need or a want?', 'A need', 'Every child needs to learn.', ne('A want, some do not go', 'SCHOOL_WANT'), ne('A want, it costs money', 'EXPENSIVE')),
    C('There is only a little money. What should a family buy first?', 'Food', 'Needs come before wants.', ne('Soda', 'WANT_FIRST'), ne('A new phone', 'WANT_FIRST')),
    C('Is a new phone a need because it costs a lot?', 'No, it is a want', 'Costing a lot does not make something a need.', ne('Yes, it is expensive', 'EXPENSIVE'), ne('Yes, I like it a lot', 'WANT_LIKE')),
  ], 'a'),
  F('needs.story', `${NW}NEEDS_WANTS`, 'word', 2, 'needs first', ['Ask: can the family live well without it?', 'Buy needs first when money is little.'], [
    C('Otieno has fifty shillings. He needs a pencil for school and wants sweets. What should he buy?', 'The pencil', 'Needs come before wants.', ne('The sweets', 'WANT_FIRST'), ne('Both, half each', 'WANT_FIRST')),
    C('Nekesa loves her doll very much. Is the doll a need?', 'No, it is a want', 'Loving something does not make it a need.', ne('Yes, she loves it', 'WANT_LIKE'), ne('Yes, it was costly', 'EXPENSIVE')),
    C('Mum must choose: school shoes or a cake. Which first?', 'School shoes', 'Clothing for school is a need.', ne('The cake', 'WANT_FIRST'), ne('The cake, it is cheaper', 'EXPENSIVE')),
    C('Kamau\'s neighbour does not go to school. Is school still a need?', 'Yes, every child needs school', 'Education is a need for every child.', ne('No, it is a want', 'SCHOOL_WANT'), ne('No, only some need it', 'SCHOOL_WANT')),
    C('Grandpa buys cheap maize flour. Is it a want because it is cheap?', 'No, food is a need', 'Cheap or costly, food is a need.', ne('Yes, cheap things are wants', 'EXPENSIVE'), ne('Yes, he likes ugali', 'WANT_LIKE')),
  ], 'd'),

  // ---------------------------------------------------------------- PLACES WHERE NEEDS ARE MET
  F('places.where', `${NW}NEED_PLACES`, 'direct', 1, 'where a need is met', ['Think: where do we go for this need?', 'Some places meet more than one need.'], [
    C('Where do we get treated when we are sick?', 'At a clinic or hospital', 'Health care is given at a clinic or hospital.', pl('At a shop', 'SHOP_ALL'), pl('At the market', 'SHOP_ALL')),
    C('Where else does food come from besides the shop?', 'A farm or garden', 'Families grow food on farms and in gardens.', pl('Nowhere, only shops', 'FOOD_SHOP'), pl('Only the supermarket', 'FOOD_SHOP')),
    C('Where can a family get water?', 'A well, river or tap', 'Water comes from many places.', pl('Only a tap', 'WATER_TAP'), pl('Only a shop', 'SHOP_ALL')),
    C('A market sells food and clothes. How many needs does it meet?', 'More than one', 'One place can meet many needs.', pl('Only one', 'ONE_NEED'), pl('Only food', 'ONE_NEED')),
    C('Where do children go to learn?', 'School', 'Learning is a need met at school.', pl('A shop', 'SHOP_ALL'), pl('Only home', 'ONE_NEED')),
  ]),
  F('places.story', `${NW}NEED_PLACES`, 'word', 2, 'matching need to place', ['Name the need first, then the place.', 'Water comes from wells, rivers, boreholes and taps.'], [
    C('Nafula\'s village has no tap. Where can her family get water?', 'A borehole or a river', 'Water also comes from boreholes, wells and rivers.', pl('They cannot get water', 'WATER_TAP'), pl('Only from a tap', 'WATER_TAP')),
    C('Baraka has a bad cough. Where should he go?', 'To the dispensary', 'Health care is given at a dispensary or clinic.', pl('To the shop', 'SHOP_ALL'), pl('To the posho mill', 'SHOP_ALL')),
    C('Grandma grows sukuma wiki and beans. Where does her food come from?', 'Her garden', 'Food comes from farms and gardens too.', pl('Only from the shop', 'FOOD_SHOP'), pl('Only from the market', 'FOOD_SHOP')),
    C('Chebet\'s family buys maize, a dress and sandals at one market. What does this show?', 'One place meets many needs', 'A market can meet several needs.', pl('A place meets one need', 'ONE_NEED'), pl('Markets sell only food', 'ONE_NEED')),
    C('Mutua\'s family goes to church every Sunday. Which need is met there?', 'Worship', 'People worship at a church or mosque.', pl('Buying food', 'SHOP_ALL'), pl('No need is met there', 'ONE_NEED')),
  ], 'b'),

  // ---------------------------------------------------------------- CLEAN SCHOOL
  F('school.clean', `${SC}SCHOOL_CLEAN`, 'direct', 1, 'ways of keeping school clean', ['Everyone keeps the school clean.', 'Litter goes in the bin. Hands are washed after the toilet.'], [
    C('Who should keep the school clean?', 'Everyone at school', 'Keeping school clean is a shared duty.', cl('Only the workers', 'WORKER_JOB'), cl('Only the teachers', 'WORKER_JOB')),
    C('Where does a sweet paper go?', 'In the litter bin', 'All litter goes in the bin, even small pieces.', cl('On the ground, it is small', 'LITTER_GROUND'), cl('Under the desk', 'LITTER_GROUND')),
    C('What should you do before sweeping a dusty floor?', 'Sprinkle a little water', 'Water stops the dust from rising.', cl('Sweep it dry and fast', 'SWEEP_DUST'), cl('Nothing, dust is fine', 'SWEEP_DUST')),
    C('When should you wash your hands after the toilet?', 'Every time', 'Germs on hands cannot be seen.', cl('Only if they look dirty', 'TOILET_HANDS'), cl('Only at lunch time', 'TOILET_HANDS')),
    C('Which is a way of keeping school clean?', 'Picking litter in the compound', 'Picking litter keeps the school clean.', cl('Leaving it for workers', 'WORKER_JOB'), cl('Dropping small papers', 'LITTER_GROUND')),
  ]),
  F('school.cleanstory', `${SC}SCHOOL_CLEAN`, 'word', 2, 'a clean school', ['A clean school stops disease.', 'Think about what each child can do.'], [
    C('Kiprop drops a small sweet paper. He says it is too small to matter. Is he right?', 'No, put it in the bin', 'Small litter adds up. It goes in the bin.', cl('Yes, it is small', 'LITTER_GROUND'), cl('Yes, workers will pick it', 'WORKER_JOB')),
    C('Grade 2 sweeps the classroom and dust fills the air. What should they do?', 'Sprinkle water, then sweep', 'A little water keeps dust down.', cl('Sweep faster', 'SWEEP_DUST'), cl('Keep sweeping dry', 'SWEEP_DUST')),
    C('Amani\'s hands look clean after the toilet. Should he wash them?', 'Yes, with soap', 'Germs are there even if hands look clean.', cl('No, they look clean', 'TOILET_HANDS'), cl('No, only if dirty', 'TOILET_HANDS')),
    C('Rose says cleaning the toilets is only the cleaner\'s job. What do you say?', 'We all keep school clean', 'Everyone helps keep the school clean.', cl('She is right', 'WORKER_JOB'), cl('Only teachers clean', 'WORKER_JOB')),
    C('After lunch there are peels on the field. What should Grade 2 do?', 'Pick them and put them in the bin', 'Children can help keep the field clean.', cl('Leave them for the workers', 'WORKER_JOB'), cl('Leave them, they are small', 'LITTER_GROUND')),
  ]),

  // ---------------------------------------------------------------- SCHOOL ACCIDENTS
  F('accidents.common', `${SC}SCHOOL_ACCIDENTS`, 'direct', 1, 'common accidents and how to stop them', ['Most accidents can be stopped by being careful.', 'Tell a teacher at once when someone is hurt.'], [
    C('Can accidents at school be prevented?', 'Yes, most can', 'Walking, not running, and reporting dangers stop many accidents.', ac('No, they are bad luck', 'LUCK'), ac('No, they just happen', 'LUCK')),
    C('You see broken glass in class. What should you do?', 'Tell the teacher', 'An adult should pick up broken glass.', ac('Pick it up yourself', 'GLASS_PICK'), ac('Kick it away', 'GLASS_PICK')),
    C('How should you move in a corridor?', 'Walk', 'Running in corridors causes falls.', ac('Run carefully', 'RUN_SAFE'), ac('Run if late', 'RUN_SAFE')),
    C('A child falls and hurts her knee. What should she do?', 'Tell a teacher', 'A hurt child should get help at once.', ac('Hide it to avoid trouble', 'HIDE_HURT'), ac('Say nothing', 'HIDE_HURT')),
    C('Which is a common accident at school?', 'Falling on a wet floor', 'Wet floors are slippery.', ac('None, school is always safe', 'LUCK'), ac('Only bad luck accidents', 'LUCK')),
  ]),
  F('accidents.story', `${SC}SCHOOL_ACCIDENTS`, 'word', 2, 'what to do', ['Keep safe and tell an adult.', 'Do not touch sharp or broken things.'], [
    C('Mwende cuts her finger on a broken window. What should she do?', 'Tell the teacher at once', 'A hurt child should tell an adult.', ac('Hide it so she is not punished', 'HIDE_HURT'), ac('Wait until home time', 'HIDE_HURT')),
    C('Odhiambo sees a broken bottle on the field. What should he do?', 'Tell a teacher', 'Broken glass is picked up by an adult.', ac('Pick it up himself', 'GLASS_PICK'), ac('Throw it over the fence', 'GLASS_PICK')),
    C('Wafula runs in the corridor and says he is careful. Is it safe?', 'No, he should walk', 'Running in corridors leads to falls.', ac('Yes, he is careful', 'RUN_SAFE'), ac('Yes, if nobody is there', 'RUN_SAFE')),
    C('Neema says accidents are just bad luck. What do you say?', 'We can stop many accidents', 'Being careful prevents most accidents.', ac('She is right', 'LUCK'), ac('Nobody can stop them', 'LUCK')),
    C('Kioko bumps his head on the swing. He fears trouble. What should he do?', 'Tell the teacher', 'Getting help matters more than fear of trouble.', ac('Hide it', 'HIDE_HURT'), ac('Keep playing', 'HIDE_HURT')),
  ]),

  // ---------------------------------------------------------------- FLAG COLOURS
  F('flag.colours', `${FL}FLAG_COLOURS`, 'direct', 1, 'what the colours mean', ['Black, white, red, white and green, from the top.', 'Each colour has a meaning.'], [
    C('What does black on the Kenya flag stand for?', 'The people of Kenya', 'Black stands for the people.', fl('Danger', 'RED_DANGER'), fl('It is only a colour', 'WHITE_NONE')),
    C('What does red on the Kenya flag stand for?', 'Blood shed for freedom', 'Red stands for the blood shed in the struggle for independence.', fl('Danger, like a sign', 'RED_DANGER'), fl('Stop, like a light', 'RED_DANGER')),
    C('What does green on the Kenya flag stand for?', 'The land and its resources', 'Green stands for the land and natural resources.', fl('Only trees', 'GREEN_TREES'), fl('Only grass', 'GREEN_TREES')),
    C('What do the white stripes stand for?', 'Peace', 'White stands for peace.', fl('Nothing, they are spaces', 'WHITE_NONE'), fl('Danger', 'RED_DANGER')),
    C('Which colour is at the top of the Kenya flag?', 'Black', 'From the top: black, white, red, white, green.', fl('Green', 'ORDER'), fl('Red', 'ORDER')),
  ]),
  F('flag.story', `${FL}FLAG_COLOURS`, 'word', 2, 'reading the flag', ['Say the colours from the top.', 'Think of people, peace, freedom and land.'], [
    C('Sifa draws the flag with green at the top. What is wrong?', 'Black goes at the top', 'The order from the top is black, white, red, white, green.', fl('Nothing, green is first', 'ORDER'), fl('Red goes at the top', 'ORDER')),
    C('Kevin says the red stripe means danger. What does it really mean?', 'Blood shed for freedom', 'On the flag, red is for the struggle for independence.', fl('He is right, danger', 'RED_DANGER'), fl('It means stop', 'RED_DANGER')),
    C('Faith colours the bottom stripe and says it is for trees only. What is it for?', 'Land and natural resources', 'Green stands for all our land and resources.', fl('Only trees', 'GREEN_TREES'), fl('Only grass', 'GREEN_TREES')),
    C('Musa colours the white stripes grey. His teacher says they matter. Why?', 'White means peace', 'The white stripes stand for peace.', fl('They are just gaps', 'WHITE_NONE'), fl('White means danger', 'RED_DANGER')),
    C('Zuhura points at the black stripe at assembly. What does it stand for?', 'The people of Kenya', 'Black is for the people of Kenya.', fl('The night', 'WHITE_NONE'), fl('The land', 'GREEN_TREES')),
  ]),

  // ---------------------------------------------------------------- FLAG ETIQUETTE AND ANTHEM
  F('flag.etiquette', `${FL}FLAG_ETIQUETTE`, 'direct', 1, 'how to behave at the flag', ['Stand still, face the flag and keep quiet or sing.', 'Remove caps and keep the flag off the ground.'], [
    C('When is the national anthem sung?', 'At assemblies and national days', 'The anthem is sung on special occasions.', an('At any time, like a play song', 'ANYTIME'), an('Only at home', 'ANYTIME')),
    C('The flag is being raised. What should you do?', 'Stand still and face it', 'We stop and stand at attention for the flag.', fl('Keep walking if far away', 'KEEP_WALKING'), fl('Keep playing quietly', 'KEEP_WALKING')),
    C('What do you do with your cap during the anthem?', 'Take it off', 'We remove caps to show respect.', an('Keep it on', 'CAP_ON'), an('Wave it', 'CAP_ON')),
    C('Can the flag touch the ground when it is folded?', 'No, never', 'The flag is never allowed to touch the ground.', fl('Yes, while folding', 'GROUND_OK'), fl('Yes, if the ground is clean', 'GROUND_OK')),
    C('On which day is the anthem sung?', 'Jamhuri Day', 'The anthem is sung on national holidays such as Jamhuri Day.', an('Any day at play time', 'ANYTIME'), an('Only on birthdays', 'ANYTIME')),
  ], 'c'),
  F('flag.etistory', `${FL}FLAG_ETIQUETTE`, 'word', 2, 'respect at the flag', ['Respect for the flag shows love for Kenya.', 'Stop, stand, face the flag.'], [
    C('Kamau is far from the flag post when the flag goes up. What should he do?', 'Stop and stand still', 'Everyone stops, even far away.', fl('Keep walking, he is far', 'KEEP_WALKING'), fl('Run to class', 'KEEP_WALKING')),
    C('Wekesa wears his cap at assembly when the anthem starts. What should he do?', 'Take it off', 'Caps are removed during the anthem.', an('Keep it on', 'CAP_ON'), an('Turn it backwards', 'CAP_ON')),
    C('Two pupils fold the flag. One end drops to the ground. Is that right?', 'No, keep it off the ground', 'The flag must never touch the ground.', fl('Yes, it is being folded', 'GROUND_OK'), fl('Yes, it can be shaken', 'GROUND_OK')),
    C('Moraa sings the national anthem while skipping in the field. Is that right?', 'No, it is for special times', 'The anthem is sung with respect at assemblies and events.', an('Yes, it is a play song', 'ANYTIME'), an('Yes, any time is fine', 'ANYTIME')),
    C('At a sports day the anthem plays. Some children chat. What should they do?', 'Stand still and sing or keep quiet', 'We show respect when the anthem plays.', fl('Keep chatting', 'KEEP_WALKING'), an('Sing it as a game', 'ANYTIME')),
  ], 'b'),

  // ---------------------------------------------------------------- RIGHTS AND RESPONSIBILITIES
  F('rights.which', `${RI}RIGHTS`, 'direct', 1, 'right or responsibility', ['A right is what every child should have.', 'A responsibility is what a child should do.'], [
    C('Which is a right of a child?', 'Going to school', 'Every child has a right to education.', ri('Doing homework', 'RESP_MIX'), ri('Sweeping the house', 'RESP_MIX')),
    C('Which is a responsibility of a child?', 'Doing homework', 'Homework is something a child should do.', ri('Being given food', 'RESP_MIX'), ri('Having a name', 'RESP_MIX')),
    C('Is play a right?', 'Yes', 'Children have a right to play and rest.', ri('No, it is not work', 'PLAY_NONE'), ri('No, only learning is', 'PLAY_NONE')),
    C('Does a right mean getting anything you ask for?', 'No', 'Rights are what every child needs, not everything a child wants.', ri('Yes, anything', 'ANYTHING'), ri('Yes, if you cry', 'ANYTHING')),
    C('Do children have responsibilities too?', 'Yes, at home and school', 'Rights come with responsibilities.', ri('No, only rights', 'NO_RESP'), ri('No, only adults do', 'NO_RESP')),
  ]),
  F('rights.story', `${RI}RIGHTS`, 'word', 2, 'rights come with responsibilities', ['Ask: is it something given to the child, or something the child does?', 'Every right comes with a duty.'], [
    C('Achieng says, "Having a right means I can have a new bike." Is she right?', 'No, a right is a need', 'A right is a need such as food or school, not every wish.', ri('Yes, rights are wishes', 'ANYTHING'), ri('Yes, if parents can pay', 'ANYTHING')),
    C('Mwangi\'s mother asks him to help with dishes. He says he has only rights. What is true?', 'He has responsibilities too', 'Children help at home as a responsibility.', ri('He has only rights', 'NO_RESP'), ri('Dishes are his right', 'RESP_MIX')),
    C('Atieno is told she cannot play because play is not important. Is play her right?', 'Yes, play is a right', 'Every child has the right to play.', ri('No, play is not work', 'PLAY_NONE'), ri('No, only school is', 'PLAY_NONE')),
    C('Musa says sweeping his class is his right. What is it?', 'A responsibility', 'Sweeping is a duty a child does.', ri('A right', 'RESP_MIX'), ri('Neither', 'NO_RESP')),
    C('Wanjiku gets food and goes to school. What should she do in return?', 'Obey and do her work', 'Rights come with responsibilities.', ri('Nothing, these are rights', 'NO_RESP'), ri('Ask for more things', 'ANYTHING')),
  ]),

  // ---------------------------------------------------------------- THE WAY TO THE MARKET
  F('market.way', `${MK}MARKET_WAY`, 'direct', 1, 'features on the way', ['A feature stays in one place: a hill, river, bridge or building.', 'Say the features in order and which way to turn.'], [
    C('Which is a good feature to find the way to the market?', 'A bridge', 'A bridge stays in one place.', wy('A parked lorry', 'MOVING_THINGS'), wy('A cow on the road', 'MOVING_THINGS')),
    C('Which of these is a physical feature?', 'A hill', 'Hills, rivers and valleys are physical features.', wy('Only buildings count', 'BUILT_NATURAL'), wy('A boda boda', 'MOVING_THINGS')),
    C('Which direction helps a visitor most?', '"Turn left at the big tree"', 'Good directions say which way to turn.', wy('"Go to the big tree"', 'LEFT_RIGHT'), wy('"Look for a red car"', 'MOVING_THINGS')),
    C('Is a river a feature on the way?', 'Yes', 'Rivers are natural physical features.', wy('No, only buildings', 'BUILT_NATURAL'), wy('No, it moves', 'MOVING_THINGS')),
    C('You pass the school, then the bridge, then the market. What comes just before the market?', 'The bridge', 'The order is school, bridge, market.', wy('The school', 'ORDER'), wy('The market comes first', 'ORDER')),
  ], 'a'),
  F('market.directions', `${MK}MARKET_WAY`, 'word', 2, 'giving directions', ['Name features that do not move.', 'Keep them in order and say left or right.'], [
    C('Kemunto walks past the church, then the river, then the market. What does she pass second?', 'The river', 'The order is church, river, market.', wy('The church', 'ORDER'), wy('The market', 'ORDER')),
    C('Okoth tells a visitor, "Turn at the big tree." What is missing?', 'Left or right', 'Directions must say which way to turn.', wy('Nothing is missing', 'LEFT_RIGHT'), wy('The colour of the tree', 'MOVING_THINGS')),
    C('Wairimu says, "Go past the goats." Why is this a poor direction?', 'Goats move away', 'Use features that stay in place.', wy('It is a good direction', 'MOVING_THINGS'), wy('Goats are not buildings', 'BUILT_NATURAL')),
    C('Jabali names only shops on the way. What else could he use?', 'The hill and the river', 'Natural features help too.', wy('Nothing else counts', 'BUILT_NATURAL'), wy('A lorry parked by the road', 'MOVING_THINGS')),
    C('Neema says, "Cross the bridge, then turn right at the church." Is this clear?', 'Yes, it gives order and turns', 'Good directions give the order and the turn.', wy('No, churches do not count', 'BUILT_NATURAL'), wy('No, turns do not matter', 'LEFT_RIGHT')),
  ], 'b'),

  // ---------------------------------------------------------------- MARKET ACTIVITIES
  F('market.activities', `${MK}MARKET_ACTIVITIES`, 'direct', 1, 'what happens in a market', ['People buy, sell, bargain, carry and clean.', 'Prices in an open market can change by bargaining.'], [
    C('Which is an activity in a market?', 'Bargaining over price', 'Buyers and sellers bargain in open markets.', mk('Only buying', 'BUY_ONLY'), mk('Nothing, goods just sit', 'TRANSPORT_NONE')),
    C('Can the price of tomatoes in an open market change?', 'Yes, by bargaining', 'In an open market people can bargain.', mk('No, prices are fixed', 'PRICE_FIXED'), mk('No, like a supermarket', 'PRICE_FIXED')),
    C('How do goods get to the market?', 'People carry them by handcart or lorry', 'People transport goods to the market.', mk('They appear there', 'TRANSPORT_NONE'), mk('They grow in the market', 'TRANSPORT_NONE')),
    C('Who keeps the market clean?', 'Market cleaners', 'Cleaners sweep and collect rubbish.', mk('Nobody', 'CLEAN_NONE'), mk('The rubbish stays', 'CLEAN_NONE')),
    C('A seller lays out her mangoes for buyers to see. What is she doing?', 'Displaying goods', 'Sellers display goods so buyers can see them.', mk('Buying mangoes', 'BUY_ONLY'), mk('Nothing, mangoes appear', 'TRANSPORT_NONE')),
  ], 'c'),
  F('market.story', `${MK}MARKET_ACTIVITIES`, 'word', 2, 'people at work in a market', ['Look for who is selling, carrying, weighing or cleaning.', 'A market is busy with many jobs.'], [
    C('Mama Akinyi says, "Fifty shillings?" and the seller says, "Sixty." What are they doing?', 'Bargaining', 'Agreeing on a price is bargaining.', mk('The price is fixed', 'PRICE_FIXED'), mk('Only buying', 'BUY_ONLY')),
    C('A man pushes a handcart of cabbages into the market. What is he doing?', 'Transporting goods', 'Goods are carried to the market by people.', mk('Buying cabbages', 'BUY_ONLY'), mk('Nothing, cabbages come alone', 'TRANSPORT_NONE')),
    C('At the end of the day a woman sweeps the market. Why?', 'To keep it clean', 'Markets are cleaned by workers.', mk('Nobody cleans markets', 'CLEAN_NONE'), mk('She is buying brooms', 'BUY_ONLY')),
    C('Juma says people only buy things at the market. What else happens?', 'Selling and weighing goods', 'Many activities happen in a market.', mk('Nothing else', 'BUY_ONLY'), mk('Goods just appear', 'TRANSPORT_NONE')),
    C('Wambui thinks market prices never change. What can a buyer do?', 'Bargain for a lower price', 'In an open market, buyers can bargain.', mk('Nothing, prices are fixed', 'PRICE_FIXED'), mk('Take the goods free', 'PRICE_FIXED')),
  ], 'c'),
];
