// ============================================================================
// GRADE 1 ENVIRONMENTAL ACTIVITIES, PART B: the natural environment and resources (the sky by day and night, weather,
// playing with soil, sounds and danger sounds, sources and uses of water, parts of a plant, domestic animals). Written
// offline on 19 Nov 2026 from the curriculum map. Children are six: the shortest questions, one idea, three options, read
// aloud. Every wrong option names the library misconception it reveals. Every family stays reviewed:false until a teacher
// signs it off (environmentalactivities_g1_signed.js).
// ============================================================================
import { C, w, F } from './environmentalactivities_g1_lib.js';

const SK = 'NATURA.WEATHER_AND_THE_SKY.';
const SO = 'NATURA.SOIL.';
const SN = 'NATURA.SOUND.';
const WA = 'RESOUR.WATER.';
const PL = 'RESOUR.PLANTS.';
const AN = 'RESOUR.ANIMALS.';
const sk = w('M_E1_SKY_'), we = w('M_E1_WEA_'), so = w('M_E1_SOIL_'), sn = w('M_E1_SND_'), wa = w('M_E1_WAT_'), pa = w('M_E1_PART_'), dm = w('M_E1_DOM_');

export const FAMILIES = [
  // ---------------------------------------------------------------- THE SKY
  F('sky.daynight', `${SK}SKY`, 'direct', 1, 'day sky or night sky', ['In the day we see the sun. At night we see the moon and stars.', 'Stars are still there in the day, but too faint to see.'], [
    C('Can we see the sun at night?', 'No', 'The sun is not seen at night.', sk('Yes, it is small', 'SUN_NIGHT'), sk('Yes, behind the moon', 'SUN_NIGHT')),
    C('Where do the stars go in the day?', 'They are there, but too faint to see', 'The bright sun hides the stars.', sk('They go away', 'STARS_GONE'), sk('They fall down', 'STARS_GONE')),
    C('Can we sometimes see the moon in the day?', 'Yes, sometimes', 'The moon is sometimes seen in the day.', sk('No, never', 'MOON_DAY'), sk('No, only at night', 'MOON_DAY')),
    C('Can there be clouds at night?', 'Yes', 'Clouds can cover the sky at night too.', sk('No, only in the day', 'CLOUDS_NIGHT'), sk('No, clouds sleep', 'CLOUDS_NIGHT')),
    C('What do we see in the sky at night?', 'The moon and stars', 'At night the sky is dark with the moon and stars.', sk('The sun', 'SUN_NIGHT'), sk('No clouds ever', 'CLOUDS_NIGHT')),
  ]),
  F('sky.story', `${SK}SKY`, 'word', 2, 'looking at the sky', ['Think: is it day or night?', 'Some things hide but do not go away.'], [
    C('Shiku looks up at night and sees no sun. Why?', 'The sun is not out at night', 'We do not see the sun at night.', sk('It is hiding behind a star', 'SUN_NIGHT'), sk('It is out but small', 'SUN_NIGHT')),
    C('Jomo says the stars fly away every morning. What really happens?', 'The sun is too bright to see them', 'Stars are still in the sky in the day.', sk('They fly away', 'STARS_GONE'), sk('They melt', 'STARS_GONE')),
    C('On the way to school, Achieng sees the moon. Can that happen?', 'Yes, sometimes', 'The moon can be seen in the day sometimes.', sk('No, she is wrong', 'MOON_DAY'), sk('No, the moon sleeps', 'MOON_DAY')),
    C('At night, Kip cannot see the stars. Clouds are there. Is that possible?', 'Yes, clouds can hide stars', 'There can be clouds at night.', sk('No, clouds are only in the day', 'CLOUDS_NIGHT'), sk('No, stars go away', 'STARS_GONE')),
    C('Grandpa sits outside at night. What lights the sky?', 'The moon and stars', 'The moon and stars are in the night sky.', sk('The sun', 'SUN_NIGHT'), sk('Nothing at all', 'MOON_DAY')),
  ]),

  // ---------------------------------------------------------------- WEATHER
  F('weather.kinds', `${SK}WEATHER_KINDS`, 'direct', 1, 'name the weather', ['Sunny, rainy, cloudy, windy, hot or cold.', 'Wind cannot be seen, but we feel it.'], [
    C('Is a cloudy day always a rainy day?', 'No', 'It can be cloudy with no rain.', we('Yes, always', 'CLOUD_RAIN'), we('Yes, clouds are rain', 'CLOUD_RAIN')),
    C('Is wind a kind of weather?', 'Yes', 'We feel wind and see it move trees.', we('No, we cannot see it', 'WIND_SEE'), we('No, it is nothing', 'WIND_SEE')),
    C('Can a cold day be sunny?', 'Yes', 'Some days are sunny and cold.', we('No, sun is always hot', 'SUN_HOT'), we('No, never', 'SUN_HOT')),
    C('What do we wear on a cold day?', 'A sweater', 'A sweater keeps us warm.', we('A sun hat only', 'CLOTHES'), we('No sweater', 'CLOTHES')),
    C('What do we carry on a rainy day?', 'An umbrella', 'An umbrella keeps us dry.', we('A sun hat', 'CLOTHES'), we('Nothing, clouds mean no rain', 'CLOUD_RAIN')),
  ]),
  F('weather.story', `${SK}WEATHER_KINDS`, 'word', 2, 'dressing for the weather', ['Look at the sky and feel the air.', 'Pick clothes that fit the weather.'], [
    C('The trees are bending and leaves fly. What is the weather?', 'Windy', 'Moving trees show wind.', we('Nothing, wind is not weather', 'WIND_SEE'), we('Rainy', 'CLOUD_RAIN')),
    C('It is very hot. Wanjiku puts on a thick sweater. Is it right?', 'No, she should wear light clothes', 'Light clothes are best on a hot day.', we('Yes, sweaters are always good', 'CLOTHES'), we('Yes, it is sunny so it is cold', 'SUN_HOT')),
    C('The sky is grey but no rain falls. What is the weather?', 'Cloudy', 'Cloudy is not the same as rainy.', we('Rainy', 'CLOUD_RAIN'), we('Hot', 'SUN_HOT')),
    C('The sun shines, but Musa feels cold. Can that be?', 'Yes, a sunny day can be cold', 'Sunny days are not always hot.', we('No, sun means hot', 'SUN_HOT'), we('No, he is wrong', 'SUN_HOT')),
    C('Rain is falling on the way to school. What should Amina take?', 'An umbrella or raincoat', 'Rain gear keeps us dry.', we('A sun hat', 'CLOTHES'), we('Sunglasses', 'CLOTHES')),
  ]),

  // ---------------------------------------------------------------- PLAYING WITH SOIL
  F('soil.play', `${SO}SOIL_PLAY`, 'direct', 1, 'ways and rules for playing with soil', ['We can model, draw and build with soil.', 'Never eat soil, and wash your hands after.'], [
    C('Which is a way to play with soil?', 'Modelling a pot', 'We can model pots and animals with soil.', so('Throwing it at friends', 'THROW'), so('Tasting it', 'EAT')),
    C('Is it all right to taste soil?', 'No, never', 'Soil can have germs. Never eat it.', so('Yes, a little', 'EAT'), so('Yes, it is fun', 'EAT')),
    C('What should you do after playing with soil?', 'Wash your hands', 'Wash hands after playing with soil.', so('Nothing if it was dry', 'WASH_NONE'), so('Wipe them on a shirt', 'WASH_NONE')),
    C('Is playing with soil always bad?', 'No, it is fun and we learn', 'Playing with soil is good if we play safely.', so('Yes, it makes us dirty', 'DIRTY_BAD'), so('Yes, always', 'DIRTY_BAD')),
    C('Which is a safe way to play with soil?', 'Drawing in the soil', 'Drawing in soil is safe fun.', so('Throwing soil', 'THROW'), so('Putting it in the mouth', 'EAT')),
  ]),
  F('soil.story', `${SO}SOIL_PLAY`, 'word', 2, 'playing safely', ['Soil is for making things, not for eating or throwing.', 'Clean hands after play.'], [
    C('Kamau throws soil at his friends. Is it a good game?', 'No, it can hurt their eyes', 'Keep soil away from eyes.', so('Yes, it is fun', 'THROW'), so('Yes, if it is dry', 'THROW')),
    C('Wanjiru made a mud ball. Her mum says it is dirty and bad. What is true?', 'It is fine if she washes after', 'Playing with soil is good when we keep safe.', so('Soil play is always bad', 'DIRTY_BAD'), so('She must never touch soil', 'DIRTY_BAD')),
    C('After playing with dry sand, Otieno wants to eat. What first?', 'Wash his hands', 'Even dry soil leaves germs on hands.', so('Nothing, it was dry', 'WASH_NONE'), so('Shake his hands', 'WASH_NONE')),
    C('Baby Zuri puts soil in her mouth. What should her sister do?', 'Stop her and tell Mum', 'Soil must never be eaten.', so('Let her taste it', 'EAT'), so('Give her more', 'EAT')),
    C('Grade 1 builds a sand castle. What is the safe rule?', 'Keep sand away from eyes', 'Sand in the eyes hurts.', so('Throw sand to break it', 'THROW'), so('Taste the sand', 'EAT')),
  ]),

  // ---------------------------------------------------------------- SOUNDS
  F('sound.which', `${SN}SOUNDS`, 'direct', 1, 'which sound', ['Think who or what makes the sound.', 'Some sounds warn us of danger.'], [
    C('Which animal says "moo"?', 'A cow', 'Cows moo.', sn('A goat', 'ANIMAL_MIX'), sn('A dog', 'ANIMAL_MIX')),
    C('A car hoots behind you on the road. What do you do?', 'Move off the road', 'Hooting warns us. Get out of the way.', sn('Keep walking', 'HOOT_IGNORE'), sn('It is just noise', 'HOOT_IGNORE')),
    C('Is every loud sound a danger sound?', 'No', 'Music and singing are loud but safe.', sn('Yes, loud means danger', 'LOUD_DANGER'), sn('Yes, always', 'LOUD_DANGER')),
    C('The fire bell rings at school. What do you do?', 'Walk out with the teacher', 'At a fire alarm we go out to a safe place.', sn('Hide under the desk', 'ALARM_HIDE'), sn('Stay in class', 'ALARM_HIDE')),
    C('Which animal crows in the morning?', 'A cock', 'The cock crows in the morning.', sn('A cat', 'ANIMAL_MIX'), sn('A cow', 'ANIMAL_MIX')),
  ], 'c'),
  F('sound.story', `${SN}SOUNDS`, 'word', 2, 'sounds around us', ['Listen: is it a person, an animal, a machine or nature?', 'A warning sound means act at once.'], [
    C('Juma hears "baa" from the shed. Which animal is it?', 'A sheep or goat', 'Sheep and goats bleat.', sn('A cow', 'ANIMAL_MIX'), sn('A hen', 'ANIMAL_MIX')),
    C('Akinyi hears a siren coming. What should she do?', 'Move to the side of the road', 'A siren warns us to move away.', sn('Stand in the road', 'HOOT_IGNORE'), sn('Ignore it', 'HOOT_IGNORE')),
    C('The choir sings very loudly. Is it danger?', 'No, it is music', 'Loud sounds are not always danger sounds.', sn('Yes, it is loud', 'LOUD_DANGER'), sn('Yes, run', 'LOUD_DANGER')),
    C('The school fire alarm rings. Kevin wants to hide under his desk. What should he do?', 'Go out with his class', 'We leave the building at a fire alarm.', sn('Hide under the desk', 'ALARM_HIDE'), sn('Hide in the toilet', 'ALARM_HIDE')),
    C('A motorbike hoots at Nafula on the path. What should she do?', 'Step aside at once', 'A hoot warns of danger coming.', sn('Keep walking slowly', 'HOOT_IGNORE'), sn('Hooting means nothing', 'HOOT_IGNORE')),
  ], 'a'),

  // ---------------------------------------------------------------- WATER
  F('water.sources', `${WA}WATER_SOURCES`, 'direct', 1, 'sources and uses of water', ['Water comes from rain, rivers, wells, springs and taps.', 'We use water in many ways.'], [
    C('Where does tap water come from?', 'From a river, dam or tank', 'Pipes carry water to the tap.', wa('The tap makes it', 'TAP_SOURCE'), wa('From nowhere', 'TAP_SOURCE')),
    C('Is rain a source of water?', 'Yes', 'Rain fills rivers, dams and tanks.', wa('No', 'RAIN_NONE'), wa('No, rain is just weather', 'RAIN_NONE')),
    C('Which is a use of water at home?', 'Cooking', 'We cook, wash, bathe and drink with water.', wa('Only drinking', 'USE_DRINK'), wa('None', 'USE_DRINK')),
    C('Which is a small source of water?', 'A well', 'Wells and springs are sources too.', wa('Only big lakes count', 'SEA_ALL'), wa('Only rivers count', 'SEA_ALL')),
    C('Which is a source of water?', 'A spring', 'A spring is water coming out of the ground.', wa('A tap makes water', 'TAP_SOURCE'), wa('Only the sea', 'SEA_ALL')),
  ], 'a'),
  F('water.story', `${WA}WATER_SOURCES`, 'word', 2, 'water at home and school', ['Think where the water came from.', 'Think of all the jobs water does.'], [
    C('Kiprop says water is made inside the tap. What is true?', 'Pipes bring it from a river or tank', 'The tap only lets water out.', wa('He is right', 'TAP_SOURCE'), wa('Taps make water', 'TAP_SOURCE')),
    C('Mama puts a bucket under the roof when it rains. Why?', 'To collect rain water', 'Rain is a source of water.', wa('Rain water is not water', 'RAIN_NONE'), wa('To catch the roof', 'RAIN_NONE')),
    C('Wambui lists uses of water. She writes only "drinking". What else?', 'Washing and cooking', 'Water has many uses.', wa('Nothing else', 'USE_DRINK'), wa('Only drinking', 'USE_DRINK')),
    C('Ali\'s family fetches water from a well near their home. Does a well count?', 'Yes', 'Wells are sources of water.', wa('No, only lakes', 'SEA_ALL'), wa('No, only rivers', 'SEA_ALL')),
    C('At school, the gardener waters flowers. What is this water used for?', 'Watering plants', 'Watering plants is a use of water.', wa('Only drinking', 'USE_DRINK'), wa('Nothing', 'USE_DRINK')),
  ], 'b'),

  // ---------------------------------------------------------------- PARTS OF A PLANT
  F('plant.parts', `${PL}PLANT_PARTS`, 'direct', 1, 'name the part', ['Roots, stem, leaves, flowers, fruits and seeds.', 'Roots are hidden under the soil.'], [
    C('Which part of a plant is under the soil?', 'The roots', 'Roots grow under the soil.', pa('The stem', 'STEM_ROOT'), pa('There is nothing under the soil', 'ROOTS_NONE')),
    C('Does a plant have roots we cannot see?', 'Yes, under the soil', 'Roots are hidden in the soil.', pa('No, there are none', 'ROOTS_NONE'), pa('No, only stems', 'STEM_ROOT')),
    C('Is a big tree a plant?', 'Yes', 'Trees are big plants.', pa('No, it is too big', 'TREE_NOT'), pa('No, it has no flowers', 'FLOWER_ALL')),
    C('A plant has no flowers today. Is it still a plant?', 'Yes', 'Plants do not always have flowers.', pa('No', 'FLOWER_ALL'), pa('No, plants need flowers', 'FLOWER_ALL')),
    C('Which part holds the leaves up?', 'The stem', 'The stem holds up the leaves.', pa('The roots', 'STEM_ROOT'), pa('The plant has no stem', 'ROOTS_NONE')),
  ]),
  F('plant.story', `${PL}PLANT_PARTS`, 'word', 2, 'plants in the school garden', ['Point to each part as you say it.', 'Some parts hide, some come only at times.'], [
    C('Juma pulls up a bean plant. What does he see under the soil?', 'Roots', 'The roots were hidden under the soil.', pa('Nothing', 'ROOTS_NONE'), pa('The stem', 'STEM_ROOT')),
    C('Neema says the mango tree is not a plant. What do you say?', 'It is a big plant', 'Trees are plants too.', pa('She is right', 'TREE_NOT'), pa('Only small things are plants', 'TREE_NOT')),
    C('Kibet planted maize two weeks ago. It has only leaves so far. What is it?', 'A plant', 'A plant is a plant with or without flowers.', pa('Not a plant yet', 'FLOWER_ALL'), pa('Only grass, not a plant', 'FLOWER_ALL')),
    C('Atieno points at the part going into the soil and calls it the root. It is thick and green. What is it?', 'The stem', 'The stem goes up from the soil. Roots are under it.', pa('The root', 'STEM_ROOT'), pa('There are no roots', 'ROOTS_NONE')),
    C('Grandma picks beans from a plant. Which part are they?', 'Seeds', 'Beans are seeds of the bean plant.', pa('Roots', 'STEM_ROOT'), pa('Flowers, all plants have them', 'FLOWER_ALL')),
  ]),

  // ---------------------------------------------------------------- DOMESTIC ANIMALS
  F('domestic.which', `${AN}DOMESTIC`, 'direct', 1, 'domestic or wild', ['Domestic animals live with people at home.', 'Wild animals live in forests and parks.'], [
    C('Which is a domestic animal?', 'A goat', 'Goats live with people at home.', dm('A zebra', 'WILD_ZOO'), dm('A lion', 'WILD_ZOO')),
    C('Is a hen an animal?', 'Yes, a domestic animal', 'Birds are animals too.', dm('No, it is a bird', 'BIRD_NOT'), dm('No, birds are not animals', 'BIRD_NOT')),
    C('Which domestic animal do we eat?', 'A goat', 'Goats are kept for meat and milk.', dm('A dog', 'DOG_FOOD'), dm('A cat', 'DOG_FOOD')),
    C('Is every domestic animal kept for food?', 'No', 'Dogs guard and cats catch rats.', dm('Yes, all of them', 'ALL_FOOD'), dm('Yes, even dogs', 'ALL_FOOD')),
    C('Is an elephant a domestic animal?', 'No, it is wild', 'Elephants live in the wild.', dm('Yes, we see it in parks', 'WILD_ZOO'), dm('Yes, it is big', 'WILD_ZOO')),
  ], 'a'),
  F('domestic.story', `${AN}DOMESTIC`, 'word', 2, 'animals at home', ['Ask: does it live with people at home?', 'Some animals are kept for food, some for work or safety.'], [
    C('Kamau saw zebras in the park. Are zebras domestic?', 'No, they are wild', 'Zebras live in the wild.', dm('Yes, people visit them', 'WILD_ZOO'), dm('Yes, they look like donkeys', 'WILD_ZOO')),
    C('Mama keeps ducks. Wanjiru says ducks are not animals. Is she right?', 'No, ducks are animals', 'Ducks and hens are animals.', dm('Yes, they are birds', 'BIRD_NOT'), dm('Yes, they fly', 'BIRD_NOT')),
    C('Ochieng\'s family has a dog. Why do they keep it?', 'To guard the home', 'Dogs are kept to guard, not for food.', dm('For food', 'DOG_FOOD'), dm('All animals are for food', 'ALL_FOOD')),
    C('Grandpa keeps cows, rabbits and a dog. Which are kept for food?', 'The cows and rabbits', 'Cows and rabbits give food. The dog guards.', dm('The dog', 'DOG_FOOD'), dm('All three', 'ALL_FOOD')),
    C('Achieng has a cat. Is it kept for food?', 'No, it catches rats', 'Cats catch rats.', dm('Yes, all animals are food', 'ALL_FOOD'), dm('Yes, cats are food', 'DOG_FOOD')),
  ], 'b'),
];
