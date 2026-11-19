// ============================================================================
// GRADE 1 ENVIRONMENTAL ACTIVITIES, PART A: the social environment (cleaning my body, cleaning the home, accidents at home,
// basic needs, food from plants and animals, the way to school and keeping safe on it, people and food in the market).
// Written offline on 19 Nov 2026 from the curriculum map. Children are six: the shortest questions, one idea, three options,
// read aloud by a parent or the voice tutor. Every wrong option names the library misconception it reveals. Safety items
// (medicines, paraffin, the jiko, sockets, strangers, roads) are for a teacher to read first. Every family stays
// reviewed:false until a teacher signs it off (environmentalactivities_g1_signed.js).
// ============================================================================
import { C, w, F } from './environmentalactivities_g1_lib.js';

const BO = 'SOCIAL.CLEANING_MY_BODY.';
const HO = 'SOCIAL.OUR_HOME.';
const NE = 'SOCIAL.FAMILY_NEEDS.';
const SC = 'SOCIAL.OUR_SCHOOL.';
const MK = 'SOCIAL.OUR_MARKET.';
const bo = w('M_E1_BODY_'), ho = w('M_E1_HOME_'), ac = w('M_E1_ACC_'), ne = w('M_E1_NEED_'), fo = w('M_E1_FOOD_'), fe = w('M_E1_FEAT_'), wy = w('M_E1_WAY_');
const mk = w('M_E1_MKT_'), fr = w('M_E1_FRUIT_'), ve = w('M_E1_VEG_');

export const FAMILIES = [
  // ---------------------------------------------------------------- CLEANING MY BODY
  F('body.what', `${BO}BODY_CLEANING`, 'direct', 1, 'what cleans this body part', ['Think of the body part first.', 'Soap and water clean most of the body.'], [
    C('What do we use to clean our teeth?', 'A toothbrush', 'We brush teeth with a toothbrush or a mswaki.', bo('A towel', 'TOWEL_TEETH'), bo('A comb', 'TOWEL_TEETH')),
    C('How do we wash our hands well?', 'With soap and water', 'Soap takes away germs. Water alone does not.', bo('With water only', 'WATER_HANDS'), bo('Wipe them on a dress', 'WATER_HANDS')),
    C('Do our feet need washing?', 'Yes, every day', 'Feet get dirty too.', bo('No, nobody sees them', 'FEET_NO'), bo('No, shoes cover them', 'FEET_NO')),
    C('How do we clean our hair?', 'Wash it with soap and water', 'Hair is washed, then combed.', bo('Only comb it', 'HAIR_WATER'), bo('Only brush it', 'HAIR_WATER')),
    C('Which one can clean teeth?', 'A mswaki', 'A chewing stick, the mswaki, cleans teeth.', bo('A nail cutter', 'TOWEL_TEETH'), bo('A towel', 'TOWEL_TEETH')),
  ]),
  F('body.story', `${BO}BODY_CLEANING`, 'word', 2, 'keeping clean', ['Soap and water for hands, face, feet and hair.', 'A toothbrush for teeth.'], [
    C('Juma rinses his hands in water before lunch. What did he forget?', 'Soap', 'Hands need soap to be clean.', bo('Nothing', 'WATER_HANDS'), bo('A comb', 'TOWEL_TEETH')),
    C('Akinyi combs her hair every day. Does it need washing too?', 'Yes, with soap', 'Combing alone does not clean hair.', bo('No, combing is enough', 'HAIR_WATER'), bo('No, hair is clean', 'HAIR_WATER')),
    C('Kip walked on a dusty path. He wants to sleep. What should he wash?', 'His feet', 'Dusty feet should be washed.', bo('Nothing, feet are hidden', 'FEET_NO'), bo('Only his hair', 'HAIR_WATER')),
    C('Wanjiru wants to clean her teeth. What should she pick?', 'A toothbrush', 'A toothbrush cleans teeth.', bo('A towel', 'TOWEL_TEETH'), bo('A comb', 'TOWEL_TEETH')),
    C('Baraka washes only his face. What else needs soap and water?', 'His hands and feet', 'The whole body needs to be clean.', bo('Nothing, feet are hidden', 'FEET_NO'), bo('Nothing, water is enough', 'WATER_HANDS')),
  ]),

  // ---------------------------------------------------------------- CLEANING THE HOME
  F('home.tools', `${HO}HOME_CLEANING`, 'direct', 1, 'what cleans the home', ['A broom sweeps. A cloth wipes. A mop washes the floor.', 'Litter goes in the bin.'], [
    C('What do we use to sweep the floor?', 'A broom', 'A broom, a fagio, sweeps the floor.', ho('A mop, dry', 'MOP_DRY'), ho('A cloth on the table', 'BROOM_WIPE')),
    C('What do we use to wipe the table?', 'A cloth', 'A cloth wipes and dusts.', ho('A broom', 'BROOM_WIPE'), ho('A rake', 'BROOM_WIPE')),
    C('Where does swept litter go?', 'In the litter bin', 'Litter goes in the bin.', ho('In a corner', 'LITTER_CORNER'), ho('Under the bed', 'LITTER_CORNER')),
    C('How do we use a mop?', 'With water', 'A mop is wet with water to clean the floor.', ho('Dry, like a broom', 'MOP_DRY'), ho('To wipe the table', 'BROOM_WIPE')),
    C('Who can help clean the home?', 'Everyone in the family', 'Children help clean the home too.', ho('Only mothers', 'ADULT_ONLY'), ho('Only adults', 'ADULT_ONLY')),
  ]),
  F('home.help', `${HO}HOME_CLEANING`, 'word', 2, 'helping at home', ['Pick the right tool for the job.', 'Children can help too.'], [
    C('Amina sweeps the floor. Where should she put the dust?', 'In the bin', 'Swept dust and litter go into the bin.', ho('In the corner', 'LITTER_CORNER'), ho('Behind the door', 'LITTER_CORNER')),
    C('Dust is on the table after Otieno\'s homework. He should pick...', 'A cloth', 'A cloth wipes the table.', ho('The broom', 'BROOM_WIPE'), ho('A dry mop', 'MOP_DRY')),
    C('Nafula says only Mum cleans the house. Can Nafula help?', 'Yes, she can help', 'All the family can help keep the home clean.', ho('No, only adults', 'ADULT_ONLY'), ho('No, only mothers', 'ADULT_ONLY')),
    C('Kamau mops the floor with a dry mop. What should he add?', 'Water', 'A mop is used with water.', ho('Nothing', 'MOP_DRY'), ho('Dust', 'LITTER_CORNER')),
    C('Grandma rakes leaves in the compound. What should she do with them?', 'Put them in the pit', 'Collected litter goes in a pit or bin.', ho('Leave them in a heap', 'LITTER_CORNER'), ho('Wait for an adult', 'ADULT_ONLY')),
  ]),

  // ---------------------------------------------------------------- ACCIDENTS AT HOME
  F('accidents.what', `${HO}HOME_ACCIDENTS`, 'direct', 1, 'is it safe', ['Keep away and tell an adult.', 'Never touch, taste or play with it.'], [
    C('You find coloured tablets. What should you do?', 'Tell an adult', 'Tablets are medicine, not sweets.', ac('Eat them, they are sweets', 'MEDICINE_SWEET'), ac('Share them', 'MEDICINE_SWEET')),
    C('A soda bottle has paraffin in it. Can you drink it?', 'No, never', 'Paraffin is poison. Never drink from unknown bottles.', ac('Yes, it is a soda bottle', 'PARAFFIN_WATER'), ac('Yes, a little', 'PARAFFIN_WATER')),
    C('The jiko fire looks out. Can you touch it?', 'No, it may still be hot', 'A jiko stays hot after the fire looks out.', ac('Yes, the fire is out', 'JIKO_TOUCH'), ac('Yes, quickly', 'JIKO_TOUCH')),
    C('Is a socket a toy?', 'No, it can shock you', 'Never put fingers or sticks into a socket.', ac('Yes, it is fun', 'SOCKET_PLAY'), ac('Yes, with a stick', 'SOCKET_PLAY')),
    C('What can burn you at home?', 'Hot water', 'Hot water, fire and a jiko can burn.', ac('A cold jiko is always safe', 'JIKO_TOUCH'), ac('Nothing at home', 'SOCKET_PLAY')),
  ], 'b'),
  F('accidents.story', `${HO}HOME_ACCIDENTS`, 'word', 2, 'what to do at home', ['Do not touch it.', 'Tell an adult at once.'], [
    C('Ali finds pink syrup on a shelf. He thinks it is juice. What should he do?', 'Ask an adult first', 'Syrup may be medicine.', ac('Drink it', 'MEDICINE_SWEET'), ac('Taste a little', 'MEDICINE_SWEET')),
    C('Wambui is thirsty. She sees a bottle near the lamp. What should she do?', 'Ask Mum what is in it', 'It may be paraffin. Never drink from unknown bottles.', ac('Drink it', 'PARAFFIN_WATER'), ac('Smell then drink', 'PARAFFIN_WATER')),
    C('Cooking is over. Kevin wants to sit on the jiko. Is it safe?', 'No, it is still hot', 'A jiko stays hot for a long time.', ac('Yes, the fire is out', 'JIKO_TOUCH'), ac('Yes, if he is fast', 'JIKO_TOUCH')),
    C('Mumbi\'s brother pushes a pin into the socket. What should Mumbi do?', 'Call an adult', 'Sockets can shock and kill.', ac('Help him play', 'SOCKET_PLAY'), ac('Try it too', 'SOCKET_PLAY')),
    C('Baby Tumaini crawls to the medicine box. What should Zuri do?', 'Move it high and tell Mum', 'Medicines must be kept away from children.', ac('Give him a tablet', 'MEDICINE_SWEET'), ac('Let him play with it', 'MEDICINE_SWEET')),
  ], 'b'),

  // ---------------------------------------------------------------- BASIC NEEDS
  F('needs.basic', `${NE}BASIC_NEEDS`, 'direct', 1, 'is it a basic need', ['The basic needs are food, water, clothing and shelter.', 'A hut is shelter too.'], [
    C('Which is a basic need?', 'Water', 'We cannot live without water.', ne('A toy', 'TOY'), ne('A sweet', 'TOY')),
    C('Is a manyatta a shelter?', 'Yes', 'A manyatta, a hut or a house is shelter.', ne('No, only stone houses', 'HOUSE_SHAPE'), ne('No, only iron roofs', 'HOUSE_SHAPE')),
    C('Which one is clothing?', 'A dress', 'A dress is clothing.', ne('Ugali', 'SHOES_FOOD'), ne('A ball', 'TOY')),
    C('Which one is food?', 'Beans', 'Beans are food.', ne('Shoes', 'SHOES_FOOD'), ne('A shirt', 'SHOES_FOOD')),
    C('Food, clothing, shelter and what else is a basic need?', 'Water', 'The four basic needs are food, water, clothing and shelter.', ne('Toys', 'TOY'), ne('Nothing else', 'WATER_FOOD')),
  ]),
  F('needs.story', `${NE}BASIC_NEEDS`, 'word', 2, 'sorting needs', ['Ask: can the family live without it?', 'Food, water, clothing and shelter.'], [
    C('Lemayian\'s family sleeps in a manyatta. Has the family got shelter?', 'Yes, a manyatta is shelter', 'A manyatta is shelter.', ne('No, it is not stone', 'HOUSE_SHAPE'), ne('No, it has no iron roof', 'HOUSE_SHAPE')),
    C('Neema cries for a doll at the shop. Can the family live well without it?', 'Yes, a doll is not a need', 'A doll is nice, but not a basic need.', ne('No, a doll is a need', 'TOY'), ne('No, she likes it a lot', 'TOY')),
    C('Mama brings home a warm blanket. It meets the need for...', 'Clothing', 'A blanket keeps us warm like clothing.', ne('Food', 'SHOES_FOOD'), ne('A toy', 'TOY')),
    C('Kamau lists food, clothing and shelter. What did he leave out?', 'Water', 'Water is a basic need too.', ne('Toys', 'TOY'), ne('Nothing', 'WATER_FOOD')),
    C('Atieno sorts things. Where do sandals go?', 'With clothing', 'Sandals and shoes go with clothing.', ne('With food', 'SHOES_FOOD'), ne('With toys', 'TOY')),
  ], 'b'),

  // ---------------------------------------------------------------- FOOD FROM PLANTS AND ANIMALS
  F('food.source', `${NE}FOOD_SOURCES`, 'direct', 1, 'plant or animal food', ['Milk, eggs, meat and fish come from animals.', 'Maize, beans, bread and fruits come from plants.'], [
    C('Where do eggs come from?', 'Hens', 'Eggs come from animals such as hens.', fo('A plant', 'EGG_PLANT'), fo('The shop makes them', 'EGG_PLANT')),
    C('Bread is made from wheat. Is it from a plant or an animal?', 'A plant', 'Wheat is a plant.', fo('An animal', 'BREAD_ANIMAL'), fo('A cow', 'BREAD_ANIMAL')),
    C('Which food is best for a healthy body?', 'Fruits', 'Fruits help keep us healthy.', fo('Sweets', 'SWEET_HEALTHY'), fo('Soda', 'SWEET_HEALTHY')),
    C('Is the biggest plate of food always the healthiest?', 'No', 'A healthy meal has the right foods, not the most food.', fo('Yes, more is better', 'BIG_HEALTHY'), fo('Yes, always', 'BIG_HEALTHY')),
    C('Where does milk come from?', 'A cow', 'Milk comes from animals such as cows.', fo('A plant', 'EGG_PLANT'), fo('Maize', 'BREAD_ANIMAL')),
  ], 'c'),
  F('food.story', `${NE}FOOD_SOURCES`, 'word', 2, 'choosing food', ['Name where the food comes from.', 'Choose fruits, vegetables, milk and clean water.'], [
    C('Kioko has chapati for supper. It is made from wheat, so it comes from...', 'A plant', 'Chapati is made from wheat flour.', fo('An animal', 'BREAD_ANIMAL'), fo('A goat', 'BREAD_ANIMAL')),
    C('Mama gets packet milk from the duka. Which animal gave it?', 'A cow', 'Shops sell milk, but it comes from cows.', fo('A plant', 'EGG_PLANT'), fo('The shop', 'EGG_PLANT')),
    C('Wanjiku wants a snack for strength. Which is best?', 'A banana', 'Fruits are good food for the body.', fo('Sweets', 'SWEET_HEALTHY'), fo('Crisps', 'SWEET_HEALTHY')),
    C('Otieno piles a very big plate of chips. Is it healthy?', 'No, he needs other foods', 'More food is not always healthier.', fo('Yes, it is big', 'BIG_HEALTHY'), fo('Yes, he is hungry', 'BIG_HEALTHY')),
    C('Chebet eats githeri. Where do maize and beans come from?', 'Plants', 'Maize and beans are plants.', fo('Animals', 'BREAD_ANIMAL'), fo('Hens', 'EGG_PLANT')),
  ], 'd'),

  // ---------------------------------------------------------------- FEATURES BETWEEN HOME AND SCHOOL
  F('features.what', `${SC}HOME_SCHOOL_FEATURES`, 'direct', 1, 'features on the way', ['A feature stays in one place outside: a river, a hill, a road.', 'Cows and people move, so they are not features.'], [
    C('Which is a feature between home and school?', 'A river', 'A river stays in one place.', fe('A cow', 'ANIMALS'), fe('A desk', 'INSIDE')),
    C('Is the road a feature?', 'Yes', 'A road or path is a feature.', fe('No, it is just a road', 'ROAD_NONE'), fe('No, only buildings', 'ROAD_NONE')),
    C('Which is a feature on the way?', 'A bridge', 'A bridge stays in one place.', fe('The blackboard', 'INSIDE'), fe('A dog', 'ANIMALS')),
    C('Does every child pass the same features?', 'No', 'Each child walks a different way.', fe('Yes, all the same', 'ALL_SAME'), fe('Yes, always', 'ALL_SAME')),
    C('Which one do you pass outside on the way to school?', 'A hill', 'A hill is a feature outside. Desks are inside the classroom.', fe('My desk', 'INSIDE'), fe('The blackboard', 'INSIDE')),
  ]),
  F('features.story', `${SC}HOME_SCHOOL_FEATURES`, 'word', 2, 'my way to school', ['Think of things that stay in one place outside.', 'Each child has a different way.'], [
    C('Wafula passes a big tree and a bridge. Which is a feature?', 'Both', 'A big tree and a bridge stay in one place.', fe('Neither', 'ROAD_NONE'), fe('Only the goats he sees', 'ANIMALS')),
    C('Achieng says the goats are her features. Why is that wrong?', 'Goats move about', 'Features stay in one place.', fe('It is right', 'ANIMALS'), fe('Goats are inside', 'INSIDE')),
    C('Kamau follows a footpath to school each morning. Can the footpath help a visitor find school?', 'Yes', 'A path is a feature.', fe('No, paths do not count', 'ROAD_NONE'), fe('No, only rivers', 'ROAD_NONE')),
    C('Neema passes a church. Juma passes a river. Do they pass the same things?', 'No, they go different ways', 'Each child passes different features.', fe('Yes, everyone does', 'ALL_SAME'), fe('Yes, the same road', 'ALL_SAME')),
    C('Baraka draws his desk on his map of the way home. What should he draw instead?', 'The shop he passes', 'Features are outside on the way.', fe('The blackboard', 'INSIDE'), fe('His teacher', 'ANIMALS')),
  ]),

  // ---------------------------------------------------------------- SAFE ON THE WAY
  F('way.safe', `${SC}WAY_SAFETY`, 'direct', 1, 'keeping safe on the way', ['Walk with friends, look both ways, go straight home.', 'Never take things from strangers.'], [
    C('A stranger offers you sweets. What do you do?', 'Say no and walk away', 'Never take things from strangers.', wy('Take them, he is kind', 'STRANGER_GIFT'), wy('Take just one', 'STRANGER_GIFT')),
    C('Is the road a place to play?', 'No', 'Roads are for cars. Play away from roads.', wy('Yes, if it is quiet', 'ROAD_PLAY'), wy('Yes, if no car comes', 'ROAD_PLAY')),
    C('How should you cross the road?', 'Look both ways, then walk', 'Look right and left, then cross carefully.', wy('Run fast', 'RUN_CROSS'), wy('Run without looking', 'RUN_CROSS')),
    C('After school, where should you go?', 'Straight home', 'Go straight home so your family knows you are safe.', wy('Play on the way', 'ALONE_LATE'), wy('Stay out late', 'ALONE_LATE')),
    C('Who should you walk to school with?', 'Friends or an adult', 'Walking together is safer.', wy('A stranger', 'STRANGER_GIFT'), wy('Nobody, and stop to play', 'ALONE_LATE')),
  ], 'c'),
  F('way.story', `${SC}WAY_SAFETY`, 'word', 2, 'what should the child do', ['Stay safe and tell a trusted adult.', 'Look, walk and go home.'], [
    C('A man in a car tells Halima, "Come, I will give you a sweet." What should she do?', 'Run and tell an adult', 'Never go with or take from strangers.', wy('Take the sweet', 'STRANGER_GIFT'), wy('Get in the car', 'STRANGER_GIFT')),
    C('Kiprono\'s friends play ball on a quiet road. What should he do?', 'Play away from the road', 'A quiet road is still a road.', wy('Join them', 'ROAD_PLAY'), wy('Play in the middle', 'ROAD_PLAY')),
    C('Moraa is in a hurry to cross. What should she do?', 'Stop, look, then walk', 'Running across the road is dangerous.', wy('Run fast across', 'RUN_CROSS'), wy('Close her eyes and run', 'RUN_CROSS')),
    C('Omondi wants to stop at the river on the way home. What should he do?', 'Go straight home', 'Stopping to play is unsafe and worries the family.', wy('Play until dark', 'ALONE_LATE'), wy('Play by the river', 'ROAD_PLAY')),
    C('Waceke feels afraid on the way home. What should she do?', 'Tell a trusted adult', 'A trusted adult can help.', wy('Ask a stranger for a lift', 'STRANGER_GIFT'), wy('Stop and hide alone', 'ALONE_LATE')),
  ], 'c'),

  // ---------------------------------------------------------------- PEOPLE IN THE MARKET
  F('market.people', `${MK}MARKET_PEOPLE`, 'direct', 1, 'who does what in the market', ['Sellers sell. Buyers buy and pay.', 'Porters carry. Cleaners clean.'], [
    C('Who sells things in a market?', 'A trader', 'Traders sell goods.', mk('A buyer', 'BUYER_PAY'), mk('Nobody, food is free', 'FREE_FOOD')),
    C('Who pays money in the market?', 'The buyer', 'The buyer pays the seller.', mk('The seller', 'BUYER_PAY'), mk('Nobody', 'FREE_FOOD')),
    C('A man carries sacks for people. What is his job?', 'A porter', 'Porters carry goods for others.', mk('A buyer', 'PORTER_BUYER'), mk('A seller', 'ONLY_SELLERS')),
    C('Is food in the market free?', 'No, we pay for it', 'We pay sellers for what we take.', mk('Yes, take it', 'FREE_FOOD'), mk('Yes, if you are hungry', 'FREE_FOOD')),
    C('Who else works in a market besides sellers?', 'Cleaners and porters', 'Many people work in a market.', mk('Nobody else', 'ONLY_SELLERS'), mk('Only sellers', 'ONLY_SELLERS')),
  ]),
  F('market.peoplestory', `${MK}MARKET_PEOPLE`, 'word', 2, 'people at the market', ['Look at what each person does.', 'The buyer pays. The seller gets the money.'], [
    C('Mama Wanjiru gives money for tomatoes. Who is she?', 'The buyer', 'The buyer pays for the goods.', mk('The seller', 'BUYER_PAY'), mk('A porter', 'PORTER_BUYER')),
    C('Kevin sees a man pushing a handcart of sacks. Is he buying them?', 'No, he is carrying them', 'He is a porter or handcart puller.', mk('Yes, he is a buyer', 'PORTER_BUYER'), mk('Yes, they are free', 'FREE_FOOD')),
    C('Achieng picks a mango and walks away without paying. Is it right?', 'No, she must pay', 'Food in the market is sold, not free.', mk('Yes, food is free', 'FREE_FOOD'), mk('Yes, the seller pays her', 'BUYER_PAY')),
    C('A woman sweeps the market at the end of the day. What is her job?', 'A cleaner', 'Cleaners keep the market clean.', mk('A seller', 'ONLY_SELLERS'), mk('A buyer', 'PORTER_BUYER')),
    C('Jabali thinks a market has sellers and nobody else. Name more people there.', 'Buyers, porters and cleaners', 'Many people are in a market.', mk('Nobody else', 'ONLY_SELLERS'), mk('Only sellers', 'ONLY_SELLERS')),
  ]),

  // ---------------------------------------------------------------- FRUITS AND VEGETABLES
  F('fruitveg.sort', `${MK}FRUIT_VEG`, 'direct', 1, 'fruit or vegetable', ['Fruits include mangoes, oranges and avocados.', 'Vegetables include sukuma wiki, cabbage and carrots.'], [
    C('Is an avocado a fruit or a vegetable?', 'A fruit', 'An avocado is a fruit, even though it is not sweet.', fr('A vegetable, it is not sweet', 'SWEET_ONLY'), fr('A vegetable, it is green', 'COLOUR')),
    C('Is sukuma wiki a fruit or a vegetable?', 'A vegetable', 'Sukuma wiki is a vegetable.', fr('A fruit, it is green like oranges', 'COLOUR'), ve('Not a vegetable until cooked', 'COOKED_ONLY')),
    C('Is a raw carrot a vegetable?', 'Yes', 'A carrot is a vegetable, raw or cooked.', ve('No, only cooked ones', 'COOKED_ONLY'), ve('No, it is orange', 'COOKED_ONLY')),
    C('Can we buy fish in the market?', 'Yes', 'Markets sell fish, meat and eggs too.', mk('No, only fruits', 'FOOD_NOT_MEAT'), mk('No, only vegetables', 'FOOD_NOT_MEAT')),
    C('Which is a fruit?', 'A pawpaw', 'A pawpaw is a fruit.', fr('Cabbage, it is green', 'COLOUR'), ve('Spinach', 'COOKED_ONLY')),
  ], 'c'),
  F('fruitveg.story', `${MK}FRUIT_VEG`, 'word', 2, 'shopping in the market', ['Name each food: fruit, vegetable or other food.', 'Colour does not tell us.'], [
    C('Mama buys oranges and cabbage. Which is the vegetable?', 'The cabbage', 'Cabbage is a vegetable.', fr('The oranges, they are green', 'COLOUR'), fr('Both are fruits', 'COLOUR')),
    C('Wekesa says an avocado is not a fruit because it is not sweet. Is he right?', 'No, it is a fruit', 'Not all fruits are sweet.', fr('Yes', 'SWEET_ONLY'), fr('Yes, fruits are sweet', 'SWEET_ONLY')),
    C('Grandma crunches a carrot without cooking it. What kind of food is she eating?', 'A vegetable', 'Carrots are vegetables, raw or cooked.', ve('Not a vegetable, it is raw', 'COOKED_ONLY'), ve('Not food until cooked', 'COOKED_ONLY')),
    C('Abdi wants eggs. Can he find them at the market?', 'Yes', 'Markets sell eggs, meat and fish.', mk('No, only fruits and vegetables', 'FOOD_NOT_MEAT'), mk('No, eggs are not food', 'FOOD_NOT_MEAT')),
    C('Lina buys a mango and sukuma wiki. Which is the fruit?', 'The mango', 'A mango is a fruit.', fr('Sukuma wiki, it is green', 'COLOUR'), fr('Neither', 'SWEET_ONLY')),
  ], 'b'),
];
