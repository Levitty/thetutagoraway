// ============================================================================
// GRADE 3 ENVIRONMENTAL ACTIVITIES, PART B: the natural environment and resources (bad weather, soil, heat, clean water,
// plant safety, edible plants, domestic animals, waste that earns money). Written offline on 19 Nov 2026 from the curriculum
// map. Children are six to eight: one short idea per question, three options, read aloud. Every wrong option names the
// library misconception it reveals. Safety items (lightning, floods, berries, syringes, fire) are for a teacher to read first.
// Every family stays reviewed:false until a teacher signs it off (environmentalactivities_g3_signed.js).
// ============================================================================
import { C, w, F } from './environmentalactivities_g3_lib.js';

const WE = 'NATURA.WEATHER.';
const SO = 'NATURA.SOIL.';
const HE = 'NATURA.HEAT.';
const WA = 'RESOUR.WATER.';
const PL = 'RESOUR.PLANTS.';
const AN = 'RESOUR.ANIMALS.';
const WS = 'RESOUR.WASTE_MATERIALS.';
const we = w('M_E3_WEA_'), so = w('M_E3_SOIL_'), he = w('M_E3_HEAT_'), wa = w('M_E3_WAT_'), pl = w('M_E3_PLT_'), ed = w('M_E3_EDI_'), an = w('M_E3_ANI_'), ws = w('M_E3_WST_');

export const FAMILIES = [
  // ---------------------------------------------------------------- BAD WEATHER
  F('weather.danger', `${WE}BAD_WEATHER`, 'direct', 1, 'what danger it brings', ['Think of what the weather can do to people.', 'Heavy rain, lightning, strong wind and great heat can all hurt us.'], [
    C('It starts to thunder while you walk home. Where should you go?', 'Into a house', 'A building is safer than a tree in a storm.', we('Under a tall tree', 'TREE_SHELTER'), we('Keep playing outside', 'LIGHTNING_PHONE')),
    C('Can very hot weather be dangerous?', 'Yes, it can burn and make us thirsty', 'Great heat can cause sunburn and thirst.', we('No, sunshine is always good', 'HOT_GOOD'), we('No, only rain is dangerous', 'HOT_GOOD')),
    C('What danger does a flood bring?', 'People can drown', 'Moving floodwater can sweep people away.', we('None, if it is knee-deep', 'FLOOD_CROSS'), we('It only makes the road wet', 'FLOOD_CROSS')),
    C('You hear thunder but it is not raining yet. What should you do?', 'Go indoors now', 'Lightning can strike before the rain comes.', we('Play until it rains', 'LIGHTNING_PHONE'), we('Stand under a tree', 'TREE_SHELTER')),
    C('What can strong winds do?', 'Blow off roofs and break trees', 'Strong winds can knock things over and hurt people.', we('Nothing, wind is soft', 'HOT_GOOD'), we('Make trees a safe shelter', 'TREE_SHELTER')),
  ], 'b'),
  F('weather.story', `${WE}BAD_WEATHER`, 'word', 2, 'what to do', ['Keep safe first: go indoors, keep away from water, drink water.', 'Ask an adult when the weather is bad.'], [
    C('A small river is flooded up to Ochieng\'s knees on the way to school. What should he do?', 'Wait or go back home', 'Moving water can knock a child down.', we('Cross, it is only knee-deep', 'FLOOD_CROSS'), we('Cross holding a stick', 'FLOOD_CROSS')),
    C('Wairimu is in the field when lightning flashes. What should she do?', 'Run into the classroom', 'Get inside a building during lightning.', we('Hide under the big tree', 'TREE_SHELTER'), we('Finish the game first', 'LIGHTNING_PHONE')),
    C('It is very hot and Kiptoo is playing in the sun. What should he do?', 'Drink water and rest in the shade', 'Great heat can make us ill.', we('Play on, sun is always good', 'HOT_GOOD'), we('Run faster to finish', 'HOT_GOOD')),
    C('Thunder rumbles far away while Lisa plays football. What is safest?', 'Stop and go indoors', 'Lightning can strike from far away.', we('Play, it is not raining', 'LIGHTNING_PHONE'), we('Shelter by a tall tree', 'TREE_SHELTER')),
    C('Hailstones start falling on Ali\'s way home. What should he do?', 'Shelter in a building', 'Hailstones can hurt. A building keeps us safe.', we('Stand under a tall tree', 'TREE_SHELTER'), we('Keep walking, it will stop', 'LIGHTNING_PHONE')),
  ], 'c'),

  // ---------------------------------------------------------------- SOIL TYPES
  F('soil.feel', `${SO}SOIL_TYPES`, 'direct', 1, 'which soil feels like this', ['Sand is rough and loose. Clay is smooth and sticky.', 'Loam is dark and crumbly.'], [
    C('Which soil feels smooth and sticky when wet?', 'Clay', 'Clay has tiny particles and sticks together.', so('Sand', 'ALL_SAME'), so('All soil feels the same', 'ALL_SAME')),
    C('Water is poured on sand and on clay. Which lets water through faster?', 'Sand', 'Sand has big spaces, so water drains fast.', so('Clay', 'CLAY_DRAIN'), so('Both the same', 'ALL_SAME')),
    C('Which soil is best for growing vegetables?', 'Loam', 'Loam is dark and crumbly and holds water and food for plants.', so('Sand, it is clean', 'SAND_PLANTS'), so('Clay, it drains fastest', 'CLAY_DRAIN')),
    C('Which soil feels rough and loose?', 'Sand', 'Sand has big grains and feels rough.', so('Clay', 'ALL_SAME'), so('They only differ in colour', 'ALL_SAME')),
    C('Which garden protects the soil better?', 'Soil covered with dry grass', 'Mulch keeps soil moist and stops it washing away.', so('Bare, swept soil', 'BARE_GOOD'), so('Soil with no plants', 'BARE_GOOD')),
  ], 'a'),
  F('soil.story', `${SO}SOIL_TYPES`, 'word', 2, 'soil in the school garden', ['Think about how each soil feels and holds water.', 'Covered soil is protected soil.'], [
    C('Mwangi\'s pot has clay soil. After rain, water stays on top. Why?', 'Clay holds water', 'Clay has tiny particles, so water drains slowly.', so('Clay drains fastest', 'CLAY_DRAIN'), so('All soil holds water the same', 'ALL_SAME')),
    C('Atieno wants to plant sukuma wiki. Which soil should she choose?', 'Dark, crumbly loam', 'Loam is the best soil for plants.', so('Clean sand', 'SAND_PLANTS'), so('Any soil, they are the same', 'ALL_SAME')),
    C('Our class covers the garden with dry leaves. Musa says it is rubbish. Is he right?', 'No, it protects the soil', 'Mulch keeps soil wet and stops erosion.', so('Yes, sweep it away', 'BARE_GOOD'), so('Yes, bare soil is best', 'BARE_GOOD')),
    C('Kamau rubs two soils. One is rough, one is smooth. Are they the same?', 'No, they are different soils', 'Sand is rough and clay is smooth.', so('Yes, soil is soil', 'ALL_SAME'), so('Only their colours differ', 'ALL_SAME')),
    C('Rehema says sand is best for plants because it looks clean. What do you say?', 'Loam is better for plants', 'Sand lets water run away. Loam holds water for roots.', so('She is right', 'SAND_PLANTS'), so('Clay is best, it drains fast', 'CLAY_DRAIN')),
  ]),

  // ---------------------------------------------------------------- HEAT SOURCES
  F('heat.source', `${HE}HEAT_SOURCES`, 'direct', 1, 'which one gives heat', ['A heat source makes things warm or hot.', 'Some things give light but almost no heat.'], [
    C('Which is a source of heat?', 'A charcoal jiko', 'A burning jiko gives heat for cooking.', he('A torch', 'LIGHT_SAME'), he('A phone screen', 'LIGHT_SAME')),
    C('Why do clothes dry when hung in the sun?', 'The sun gives heat', 'The sun gives light and heat.', he('The sun gives only light', 'SUN_ONLY_LIGHT'), he('A torch could dry them too', 'LIGHT_SAME')),
    C('Which pot of water boils faster?', 'A covered pot', 'A lid keeps heat in.', he('An uncovered pot', 'COVER_NO'), he('Both the same', 'COVER_NO')),
    C('Cooking is finished. What should be done with the fire?', 'Put it out', 'A fire left burning wastes fuel and can be dangerous.', he('Leave it to go out', 'FIRE_LEAVE'), he('Add more firewood', 'FIRE_LEAVE')),
    C('Which one do we use heat for?', 'Boiling water', 'Heat cooks food and boils water.', he('Reading in the dark', 'LIGHT_SAME'), he('Nothing, heat has no use', 'SUN_ONLY_LIGHT')),
  ], 'a'),
  F('heat.use', `${HE}HEAT_SOURCES`, 'word', 2, 'what heat is used for here', ['Think of cooking, warming, drying and ironing.', 'Saving heat saves firewood.'], [
    C('Mama Njoki spreads maize on a sack in the sun. Why?', 'To dry it with the sun\'s heat', 'The heat of the sun dries grain.', he('The sun gives only light', 'SUN_ONLY_LIGHT'), he('To keep it cold', 'SUN_ONLY_LIGHT')),
    C('Baraka puts a lid on the sufuria. Why is this good?', 'It keeps the heat in', 'Covering the pot saves heat and fuel.', he('A lid does not matter', 'COVER_NO'), he('It makes the food cold', 'COVER_NO')),
    C('Wanza wants to warm her hands at night. Which helps?', 'Sitting near the jiko', 'A jiko gives heat. A torch gives light.', he('Holding a torch', 'LIGHT_SAME'), he('Holding a phone', 'LIGHT_SAME')),
    C('After cooking, Kibet\'s family leaves the fire burning. Is that right?', 'No, they should put it out', 'Put out fires after use to save fuel and keep safe.', he('Yes, it will go out alone', 'FIRE_LEAVE'), he('Yes, fires are harmless', 'FIRE_LEAVE')),
    C('Grandmother irons the school uniform. What does the iron use?', 'Heat', 'An iron uses heat to smooth clothes.', he('Only light', 'LIGHT_SAME'), he('Water from the sun', 'SUN_ONLY_LIGHT')),
  ], 'b'),

  // ---------------------------------------------------------------- CLEAN WATER
  F('water.safe', `${WA}CLEAN_WATER`, 'direct', 1, 'which water is safe', ['Clear water can still have germs.', 'Boil water, and keep it covered.'], [
    C('River water looks clear. Is it safe to drink straight away?', 'No, boil it first', 'Germs are too small to see.', wa('Yes, it is clear', 'CLEAR_SAFE'), wa('Yes, it is flowing', 'WASH_RIVER')),
    C('Water has gone through a sand filter. What else should be done before drinking?', 'Boil it', 'A filter takes out dirt, not all germs.', wa('Nothing, it is safe now', 'FILTER_GERMS'), wa('Nothing, it looks clear', 'CLEAR_SAFE')),
    C('How should we keep boiled water?', 'In a clean, covered container', 'A cover keeps out dust and insects.', wa('In an open bucket', 'COVER_NO'), wa('In any old tin', 'COVER_NO')),
    C('How can water in a river get dirty?', 'Washing clothes in it', 'Soap and dirt from washing go into the water.', wa('It cannot, it flows away', 'WASH_RIVER'), wa('Only if it looks brown', 'CLEAR_SAFE')),
    C('Which water is safest to drink?', 'Boiled water in a covered jug', 'Boiling kills germs and the cover keeps it clean.', wa('Clear water from a pond', 'CLEAR_SAFE'), wa('Filtered water, not boiled', 'FILTER_GERMS')),
  ], 'a'),
  F('water.story', `${WA}CLEAN_WATER`, 'word', 2, 'how this water got dirty', ['Think about what people and animals did near the water.', 'Germs we cannot see make us ill.'], [
    C('Cows drink and leave dung at the river where Jeptoo fetches water. Is the water clean?', 'No, dung makes it dirty', 'Animal dung puts germs in the water.', wa('Yes, it looks clear', 'CLEAR_SAFE'), wa('Yes, the river carries it away', 'WASH_RIVER')),
    C('People wash clothes upstream. Kioko fetches water downstream. Is his water clean?', 'No, it carries the dirt down', 'Dirty water flows down the river.', wa('Yes, the dirt flows away', 'WASH_RIVER'), wa('Yes, if it looks clear', 'CLEAR_SAFE')),
    C('Aunt Mary filters water through sand and cloth. What should she do next?', 'Boil it before drinking', 'Filtering removes dirt but not all germs.', wa('Drink it, filtering is enough', 'FILTER_GERMS'), wa('Leave it open to cool', 'COVER_NO')),
    C('Faith boiled water and left the pot open. What may happen?', 'Dust and flies may get in', 'Keep boiled water covered.', wa('Nothing, it was boiled', 'COVER_NO'), wa('It will stay clean', 'COVER_NO')),
    C('Otieno sees clear water in a pond. Should he drink it?', 'No, boil it first', 'Clear water can carry germs.', wa('Yes, clear water is safe', 'CLEAR_SAFE'), wa('Yes, after filtering only', 'FILTER_GERMS')),
  ]),

  // ---------------------------------------------------------------- PLANT SAFETY
  F('plants.safety', `${PL}PLANT_SAFETY`, 'direct', 1, 'is this safe to do', ['Never taste a plant you do not know.', 'Use gloves near thorns and nettle, and wash your hands after.'], [
    C('You find red berries on a bush. What should you do?', 'Do not eat them, ask an adult', 'Unknown berries can be poisonous.', pl('Taste one to check', 'BERRY_TASTE'), pl('Eat them, they are bright', 'BRIGHT_SAFE')),
    C('A flower smells sweet. Is it safe to eat?', 'No, not unless an adult says so', 'A nice smell does not make a plant safe.', pl('Yes, it smells nice', 'BRIGHT_SAFE'), pl('Taste a little first', 'BERRY_TASTE')),
    C('What should you use to pull stinging nettle?', 'Gloves', 'Gloves protect hands from stings.', pl('Bare hands, very fast', 'NETTLE_HANDS'), pl('Your fingers only', 'NETTLE_HANDS')),
    C('You have weeded the garden. What do you do before eating?', 'Wash your hands with soap', 'Hands pick up dirt and germs from soil and plants.', pl('Nothing, plants are clean', 'HANDS_WASH'), pl('Wipe them on your shorts', 'HANDS_WASH')),
    C('Which is a safe rule with plants?', 'Never eat a plant you do not know', 'Only eat plants an adult says are food.', pl('Eat bright fruit only', 'BRIGHT_SAFE'), pl('Taste to find out', 'BERRY_TASTE')),
  ]),
  F('plants.story', `${PL}PLANT_SAFETY`, 'word', 2, 'what to do with a plant', ['Ask an adult before touching or tasting a plant you do not know.', 'Protect your hands and wash them after.'], [
    C('Nafula finds a yellow Sodom apple fruit. What should she do?', 'Leave it, it is poisonous', 'Sodom apple is poisonous. Never eat it.', pl('Eat it, it is bright', 'BRIGHT_SAFE'), pl('Taste a small piece', 'BERRY_TASTE')),
    C('Kiprono must clear thorny bushes. What should he do?', 'Use gloves or a stick', 'Thorns can cut. Protect your hands.', pl('Pull them fast by hand', 'NETTLE_HANDS'), pl('Use bare hands carefully', 'NETTLE_HANDS')),
    C('Wambui finds purple berries she does not know. Her friend says, "Just taste one." What should Wambui do?', 'Refuse and tell an adult', 'Even one taste of a poisonous berry can make you ill.', pl('Taste one', 'BERRY_TASTE'), pl('Eat them, they look sweet', 'BRIGHT_SAFE')),
    C('Juma plants beans and then wants to eat his lunch. What first?', 'Wash his hands', 'Wash hands after handling plants and soil.', pl('Nothing, plants are clean', 'HANDS_WASH'), pl('Only shake his hands', 'HANDS_WASH')),
    C('Mumbi sees a pretty, sweet-smelling flower. Can she eat it?', 'No, ask an adult first', 'Pretty or sweet-smelling plants can be poisonous.', pl('Yes, it smells sweet', 'BRIGHT_SAFE'), pl('Yes, if she tastes a little', 'BERRY_TASTE')),
  ]),

  // ---------------------------------------------------------------- EDIBLE PLANTS
  F('edible.sort', `${PL}EDIBLE`, 'direct', 1, 'edible or not edible', ['Edible means people can eat it.', 'Think about which part of the plant we eat.'], [
    C('Cows eat grass. Is grass food for people?', 'No', 'Some plants are food for animals but not for people.', ed('Yes, cows eat it', 'ANIMAL_FOOD'), ed('Yes, it is green', 'GREEN_ALL')),
    C('Which plant can people eat?', 'Sukuma wiki', 'Sukuma wiki is a vegetable people eat.', ed('Grass', 'ANIMAL_FOOD'), ed('A rose flower', 'FLOWER_FOOD')),
    C('Is every green leafy plant a vegetable?', 'No', 'Some green plants are weeds or poisonous.', ed('Yes, green leaves are food', 'GREEN_ALL'), ed('Yes, if animals eat it', 'ANIMAL_FOOD')),
    C('We eat cassava roots. Can we eat every part of cassava?', 'No, only some parts', 'Not every part of a food plant is food.', ed('Yes, all of it', 'WHOLE_PLANT'), ed('Yes, the stem too', 'WHOLE_PLANT')),
    C('Is a rose flower food?', 'No, it is grown for beauty', 'Flowers grown for beauty are not food.', ed('Yes, flowers are food', 'FLOWER_FOOD'), ed('Yes, it is a plant', 'GREEN_ALL')),
    C('Which one is NOT edible?', 'Stinging nettle, raw', 'Raw stinging nettle stings. It is not eaten raw.', ed('A mango', 'GREEN_ALL'), ed('Maize', 'WHOLE_PLANT')),
  ], 'b'),
  F('edible.story', `${PL}EDIBLE`, 'word', 2, 'which part we eat', ['We eat some parts of a plant, not always all of it.', 'Food for animals is not always food for people.'], [
    C('Zawadi\'s goats eat the maize stalks. Do people eat maize stalks?', 'No, we eat the maize grain', 'People eat the grain. Animals eat the stalks.', ed('Yes, goats eat them', 'ANIMAL_FOOD'), ed('Yes, we eat all of maize', 'WHOLE_PLANT')),
    C('Mutua sees a weed with big green leaves. Can he cook it like sukuma wiki?', 'No, not unless an adult says it is food', 'Not every green leaf is a vegetable.', ed('Yes, green leaves are food', 'GREEN_ALL'), ed('Yes, cows eat it', 'ANIMAL_FOOD')),
    C('Mum grows roses and beans. Which does the family eat?', 'The beans', 'Roses are grown for beauty, beans for food.', ed('The roses', 'FLOWER_FOOD'), ed('Both, they are plants', 'GREEN_ALL')),
    C('Achieng picks a ripe mango. Which part does she eat?', 'The flesh, not the seed', 'We eat the soft flesh of a mango.', ed('All of it, seed too', 'WHOLE_PLANT'), ed('The leaves', 'GREEN_ALL')),
    C('Kibet\'s rabbits eat grass and weeds. Should Kibet eat them too?', 'No, they are not food for people', 'Plants animals eat are not always food for us.', ed('Yes, rabbits eat them', 'ANIMAL_FOOD'), ed('Yes, if they have flowers', 'FLOWER_FOOD')),
  ]),

  // ---------------------------------------------------------------- DOMESTIC ANIMALS
  F('animals.give', `${AN}DOMESTIC_ANIMALS`, 'direct', 1, 'what this animal gives us', ['Domestic animals give food, work, safety and money.', 'Caring means food, water, shelter and a vet when sick.'], [
    C('Why do some families keep a donkey?', 'To carry loads', 'Donkeys carry water and goods.', an('To eat it', 'FOOD_ONLY'), an('Only for meat', 'FOOD_ONLY')),
    C('Does a cow need water every day?', 'Yes, clean water', 'Animals need clean water every day.', an('No, wet grass is enough', 'WATER_RAIN'), an('Only when it rains', 'WATER_RAIN')),
    C('A goat stops eating and looks weak. What should the family do?', 'Call a vet', 'A sick animal needs a vet.', an('Wait, it will get better', 'SICK_WAIT'), an('Beat it to make it eat', 'BEAT_WORK')),
    C('Why do families keep a dog?', 'To guard the home', 'Dogs guard homes. Not all animals are kept for food.', an('To eat it', 'FOOD_ONLY'), an('Only for meat', 'FOOD_ONLY')),
    C('A donkey stops because its load is too heavy. What should be done?', 'Make the load lighter', 'Caring means not overloading or beating animals.', an('Beat it to keep going', 'BEAT_WORK'), an('Shout and push it', 'BEAT_WORK')),
  ], 'a'),
  F('animals.care', `${AN}DOMESTIC_ANIMALS`, 'word', 2, 'how to care for it', ['Think: food, clean water, a clean shelter, kindness and a vet.', 'An animal cannot tell us it is ill.'], [
    C('Kamau\'s hens give eggs. What else do they need from him?', 'Food, water and a clean house', 'Caring animals have food, water and shelter.', an('Nothing, rain gives water', 'WATER_RAIN'), an('Nothing, they are for food', 'FOOD_ONLY')),
    C('Wanjiru\'s calf is coughing. What should her family do?', 'Ask a vet to see it', 'Sick animals need treatment.', an('Wait for it to heal', 'SICK_WAIT'), an('Leave it alone', 'SICK_WAIT')),
    C('Ali beats the ox so it ploughs faster. Is this caring?', 'No, it is cruel', 'Beating hurts animals. Care means kindness.', an('Yes, it helps it work', 'BEAT_WORK'), an('Yes, oxen do not feel pain', 'BEAT_WORK')),
    C('It rained, so Neema says the goats need no water today. Is she right?', 'No, give them clean water', 'Animals need clean water every day.', an('Yes, wet grass is enough', 'WATER_RAIN'), an('Yes, they drink rain', 'WATER_RAIN')),
    C('Grandpa uses cow dung in his garden. What does the cow give him here?', 'Manure for crops', 'Cows give manure as well as milk and meat.', an('Nothing, cows are for meat', 'FOOD_ONLY'), an('Only milk', 'FOOD_ONLY')),
  ], 'b'),

  // ---------------------------------------------------------------- WASTE THAT EARNS MONEY
  F('waste.which', `${WS}WASTE_INCOME`, 'direct', 1, 'which waste can earn money', ['Some waste can be sold or made into things.', 'Never pick sharp or dangerous waste.'], [
    C('Can an empty plastic bottle earn money?', 'Yes, it can be sold to collectors', 'Bottles can be sold to recyclers.', ws('No, it is rubbish', 'ALL_RUBBISH'), ws('No, only burn it', 'BURN_BEST')),
    C('On a school walk, the class sees a used syringe by the road. What do you do?', 'Leave it and tell an adult', 'Syringes and broken glass are dangerous. Never pick them.', ws('Pick it up to show the class', 'PICK_ANY'), ws('Carry it home', 'PICK_ANY')),
    C('What is better than burning plastic bottles?', 'Selling or reusing them', 'Burning plastic makes harmful smoke.', ws('Burning, it disappears', 'BURN_BEST'), ws('Throwing them in the river', 'ALL_RUBBISH')),
    C('What can banana and potato peels be used for?', 'Making compost', 'Kitchen waste makes compost for gardens.', ws('Nothing', 'KITCHEN_NONE'), ws('Only burning', 'BURN_BEST')),
    C('Which waste can earn money?', 'Old scrap metal', 'Scrap metal is bought by collectors.', ws('None, waste is useless', 'ALL_RUBBISH'), ws('Broken glass picked by a child', 'PICK_ANY')),
  ], 'a'),
  F('waste.story', `${WS}WASTE_INCOME`, 'word', 2, 'how waste earns money', ['Waste can be sold, reused or made into new things.', 'Children leave sharp waste to adults.'], [
    C('Halima makes mats from old clothes. What does this show?', 'Old clothes can become things to sell', 'Old clothes can become mats and bags.', ws('Old clothes are only rubbish to throw', 'ALL_RUBBISH'), ws('Old clothes should always be burnt', 'BURN_BEST')),
    C('Musa wants to burn plastic bags behind the house. What could he do instead?', 'Sell or reuse them', 'Plastic can be sold to recyclers. Burning harms us.', ws('Burn them, it is best', 'BURN_BEST'), ws('Throw them in the bush', 'ALL_RUBBISH')),
    C('Mama Wanjiku puts peels in a pit. Later she sells vegetables. How did the peels help?', 'They made compost', 'Compost from peels helps vegetables grow.', ws('They did not help at all', 'KITCHEN_NONE'), ws('Peels have no use', 'KITCHEN_NONE')),
    C('Otieno sees broken glass bottles in the school compound. Should he pick them up?', 'No, leave them and tell an adult', 'Broken glass cuts. Children must not pick it.', ws('Yes, and put them in the bin himself', 'PICK_ANY'), ws('Yes, with his bare hands', 'PICK_ANY')),
    C('The school collects old cartons and sells them. What does this show?', 'Paper waste earns money', 'Paper and cartons can be sold.', ws('Cartons are useless', 'ALL_RUBBISH'), ws('Cartons are best burnt', 'BURN_BEST')),
  ], 'b'),
];
