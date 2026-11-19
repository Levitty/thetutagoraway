// ============================================================================
// GRADE 2 ENVIRONMENTAL ACTIVITIES, PART B: the natural environment and resources (weather through the day, kinds of soil,
// sources of light, storing water safely, caring for plants, food from animals). Written offline on 19 Nov 2026 from the
// curriculum map. Children are six to eight: one short idea per question, three options, read aloud. Every wrong option
// names the library misconception it reveals. Every family stays reviewed:false until a teacher signs it off
// (environmentalactivities_g2_signed.js).
// ============================================================================
import { C, w, F } from './environmentalactivities_g2_lib.js';

const WE = 'NATURA.WEATHER.';
const SO = 'NATURA.SOIL.';
const LI = 'NATURA.LIGHT.';
const WA = 'RESOUR.WATER.';
const PL = 'RESOUR.PLANTS.';
const AN = 'RESOUR.ANIMALS.';
const we = w('M_E2_WEA_'), so = w('M_E2_SOIL_'), li = w('M_E2_LIGHT_'), st = w('M_E2_STORE_'), pl = w('M_E2_PLANT_'), af = w('M_E2_AFOOD_');

export const FAMILIES = [
  // ---------------------------------------------------------------- WEATHER THROUGH THE DAY
  F('weather.times', `${WE}WEATHER_TIMES`, 'direct', 1, 'weather at different times', ['Mornings are often cool. Afternoons are often hot.', 'Curved lines are the symbol for wind.'], [
    C('Which part of the day is usually hottest?', 'The afternoon', 'The sun is high and hot in the afternoon.', we('The early morning', 'MORNING_HOT'), we('It is the same all day', 'SAME_DAY')),
    C('Does every cloud bring rain?', 'No', 'Only some clouds bring rain. Dark clouds often do.', we('Yes, every cloud', 'CLOUD_RAIN'), we('Yes, white ones too', 'CLOUD_RAIN')),
    C('What does a weather symbol of curved lines show?', 'Wind', 'Curved lines stand for wind.', we('Rain', 'SYMBOL_WIND'), we('Nothing', 'SYMBOL_WIND')),
    C('The morning is sunny. Will it be sunny all day?', 'Not always, it can change', 'Weather can change during the day.', we('Yes, always', 'SAME_DAY'), we('Yes, the sun stays', 'SAME_DAY')),
    C('How does the morning usually feel?', 'Cool', 'Early mornings are usually cool.', we('Hottest of the day', 'MORNING_HOT'), we('Same as afternoon', 'SAME_DAY')),
  ], 'a'),
  F('weather.predict', `${WE}WEATHER_TIMES`, 'word', 2, 'predicting the weather', ['Look for signs: dark clouds, wind, a hot sun.', 'Weather can change from morning to evening.'], [
    C('Dark clouds and a strong wind come in the afternoon. What may happen next?', 'It may rain', 'Dark clouds and wind are signs of rain.', we('Nothing, it was sunny', 'SAME_DAY'), we('It will get hotter', 'MORNING_HOT')),
    C('Wanjiku sees small white clouds. She takes an umbrella for rain. Was rain likely?', 'Not likely', 'Small white clouds do not usually bring rain.', we('Yes, all clouds bring rain', 'CLOUD_RAIN'), we('Yes, clouds mean rain', 'CLOUD_RAIN')),
    C('Ochieng draws curved lines on the weather chart. What did he see?', 'A windy day', 'Curved lines are the wind symbol.', we('A rainy day', 'SYMBOL_WIND'), we('Nothing happened', 'SYMBOL_WIND')),
    C('It is a sunny morning. Kerubo leaves her sweater at home for the evening walk. What may happen?', 'The evening may be cool', 'Evenings are often cool even after a sunny day.', we('It stays sunny all day', 'SAME_DAY'), we('Evenings are hottest', 'MORNING_HOT')),
    C('Tom says the sun is hottest when it first comes out. Is he right?', 'No, the afternoon is hotter', 'The sun is hottest in the afternoon.', we('Yes, morning is hottest', 'MORNING_HOT'), we('It is the same all day', 'SAME_DAY')),
  ], 'c'),

  // ---------------------------------------------------------------- KINDS OF SOIL
  F('soil.kinds', `${SO}SOIL_KINDS`, 'direct', 1, 'which soil', ['Roll wet soil into a ribbon to test it.', 'Clay makes a long ribbon. Sand makes none.'], [
    C('Which soil makes the longest ribbon when rolled wet?', 'Clay', 'Clay sticks together and makes a long ribbon.', so('Sand', 'RIBBON_SAND'), so('All soil the same', 'TWO_TYPES')),
    C('Which soil has the biggest particles?', 'Sand', 'Sand grains are big. Clay particles are tiny.', so('Clay', 'PARTICLE_BIG'), so('They are all the same', 'TWO_TYPES')),
    C('How many main types of soil do we learn about?', 'Three: sand, clay and loam', 'The three are sand, clay and loam.', so('Two: sand and mud', 'TWO_TYPES'), so('Only red and black', 'COLOUR_TYPE')),
    C('How do we best tell soils apart?', 'By how they feel', 'Feel and the ribbon test tell us the type.', so('By colour only', 'COLOUR_TYPE'), so('We cannot tell them apart', 'TWO_TYPES')),
    C('Which soil falls apart and makes no ribbon?', 'Sand', 'Sand does not stick together.', so('Clay', 'RIBBON_SAND'), so('Loam makes none either', 'TWO_TYPES')),
  ], 'b'),
  F('soil.test', `${SO}SOIL_KINDS`, 'word', 2, 'testing soil', ['Think about how the soil feels and holds together.', 'Colour does not tell the type.'], [
    C('Halima rolls wet soil into a long smooth ribbon. Which soil is it?', 'Clay', 'A long smooth ribbon shows clay.', so('Sand', 'RIBBON_SAND'), so('Red soil', 'COLOUR_TYPE')),
    C('Kiprotich says, "This is red soil, so I know its type." What is missing?', 'How it feels', 'Feel the soil to find its type.', so('Nothing, colour is enough', 'COLOUR_TYPE'), so('Only two types exist', 'TWO_TYPES')),
    C('Grade 2 rolls three soils. One makes a short ribbon and is crumbly. Which is it?', 'Loam', 'Loam makes a short ribbon and is crumbly.', so('Sand', 'RIBBON_SAND'), so('Mud, the only other type', 'TWO_TYPES')),
    C('Baraka says clay has big particles because it makes big lumps. Is he right?', 'No, clay particles are tiny', 'Clay has tiny particles that stick together.', so('Yes, big lumps mean big particles', 'PARTICLE_BIG'), so('Yes, like sand', 'PARTICLE_BIG')),
    C('Mumbi\'s soil runs through her fingers and makes no ribbon. What is it?', 'Sand', 'Sand is loose and makes no ribbon.', so('Clay', 'PARTICLE_BIG'), so('Black soil', 'COLOUR_TYPE')),
  ], 'a'),

  // ---------------------------------------------------------------- SOURCES OF LIGHT
  F('light.sources', `${LI}LIGHT_SOURCES`, 'direct', 1, 'which gives light', ['A source of light makes its own light.', 'The moon and a mirror only reflect light.'], [
    C('Does the moon make its own light?', 'No, it reflects the sun', 'The moon shines with light from the sun.', li('Yes, like the sun', 'MOON'), li('Yes, at night', 'MOON')),
    C('Which is a source of light?', 'A candle', 'A burning candle gives its own light.', li('A mirror', 'MIRROR'), li('A shiny tin', 'MIRROR')),
    C('Is the sun the only source of light?', 'No, there are many', 'Fire, stars, bulbs and torches also give light.', li('Yes, only the sun', 'SUN_ONLY'), li('Yes, and the moon', 'MOON')),
    C('How can we save light?', 'Switch off lights not in use', 'Switching off saves light and money.', li('Leave lights on in the day', 'DAY_ON'), li('Keep all lights on', 'DAY_ON')),
    C('Which is a natural source of light?', 'The stars', 'Stars make their own light.', li('A mirror', 'MIRROR'), li('Only the sun', 'SUN_ONLY')),
  ], 'a'),
  F('light.story', `${LI}LIGHT_SOURCES`, 'word', 2, 'using and saving light', ['Think: does it make light or only shine back light?', 'Use daylight when you can.'], [
    C('In the day, Kioko switches on the bulb with the window open. What should he do?', 'Switch it off and use daylight', 'Using daylight saves light energy.', li('Leave it on to be bright', 'DAY_ON'), li('Close the window too', 'DAY_ON')),
    C('Wanjiru\'s mirror shines in the sunshine. She thinks it makes light. Is she right?', 'No, it only reflects light', 'A mirror shines only when light falls on it.', li('Yes, it shines', 'MIRROR'), li('Yes, like the moon makes light', 'MOON')),
    C('There is a power blackout at night. What can Mama use for light?', 'A lantern or torch', 'Lanterns and torches are sources of light.', li('Nothing, only the sun gives light', 'SUN_ONLY'), li('A mirror', 'MIRROR')),
    C('Otieno sees the moon shining. Where does its light come from?', 'The sun', 'The moon reflects the light of the sun.', li('The moon itself', 'MOON'), li('The stars only', 'SUN_ONLY')),
    C('The family gets a solar lamp. Why is it good?', 'It saves light energy', 'Solar lamps use sunlight stored in the day.', li('It keeps lights on all day', 'DAY_ON'), li('Only the sun gives light', 'SUN_ONLY')),
  ], 'c'),

  // ---------------------------------------------------------------- STORING WATER
  F('water.store', `${WA}WATER_STORAGE`, 'direct', 1, 'ways of storing water', ['Keep stored water covered and in clean containers.', 'Dirty water can cause diseases.'], [
    C('Which is the best way to store drinking water?', 'A clean container with a lid', 'A lid keeps out dust and insects.', st('An open bucket', 'OPEN'), st('Any old drum', 'DIRTY_JERRYCAN')),
    C('Does a jerrycan need washing?', 'Yes, often', 'Dirt and germs build up inside containers.', st('No, only water goes in', 'DIRTY_JERRYCAN'), st('No, never', 'DIRTY_JERRYCAN')),
    C('Can animals drink any dirty water?', 'No, they need clean water too', 'Dirty water makes animals ill too.', st('Yes, any water', 'ANIMALS_ANY'), st('Yes, they are strong', 'ANIMALS_ANY')),
    C('Which disease can dirty water cause?', 'Cholera', 'Dirty water can cause cholera and typhoid.', st('None, water is water', 'DISEASE_NONE'), st('Only a cold', 'DISEASE_NONE')),
    C('Which is a way of storing water at school?', 'A covered tank', 'Tanks with covers store water safely.', st('An open basin outside', 'OPEN'), st('A dirty jerrycan', 'DIRTY_JERRYCAN')),
  ], 'a'),
  F('water.storestory', `${WA}WATER_STORAGE`, 'word', 2, 'keeping stored water safe', ['Think about dust, insects and germs.', 'A covered, clean container keeps water safe.'], [
    C('Mama Njeri leaves the water bucket open. What may happen?', 'Dust and insects get in', 'Open water gets dirty.', st('Nothing, it stays clean', 'OPEN'), st('It stays safe for a week', 'OPEN')),
    C('Kiplagat\'s jerrycan has green slime inside. What should he do?', 'Wash it well', 'Containers must be cleaned often.', st('Nothing, it holds water', 'DIRTY_JERRYCAN'), st('Fill it anyway', 'DIRTY_JERRYCAN')),
    C('Grandpa gives the cows water from a dirty pond. Is it good?', 'No, they need clean water', 'Animals also fall ill from dirty water.', st('Yes, cows drink anything', 'ANIMALS_ANY'), st('Yes, they are animals', 'ANIMALS_ANY')),
    C('After drinking stored dirty water, Amina has a stomach ache. Why?', 'Germs in the water', 'Dirty water carries germs that cause illness.', st('Water cannot make you ill', 'DISEASE_NONE'), st('She drank too fast', 'DISEASE_NONE')),
    C('The school tank has no lid. What should the school do?', 'Cover the tank', 'A cover keeps stored water safe.', st('Leave it open', 'OPEN'), st('Nothing, rain cleans it', 'DISEASE_NONE')),
  ], 'c'),

  // ---------------------------------------------------------------- CARING FOR PLANTS
  F('plants.care', `${PL}PLANT_CARE`, 'direct', 1, 'ways of caring for plants', ['Water at the roots, add manure, mulch and weed.', 'Too much water can harm a plant.'], [
    C('Where should we pour water on a plant?', 'At the roots', 'Roots take in water from the soil.', pl('On the leaves', 'WATER_LEAVES'), pl('On the flowers', 'WATER_LEAVES')),
    C('Is more water always better for a plant?', 'No, too much harms it', 'Too much water can rot the roots.', pl('Yes, always', 'MORE_WATER'), pl('Yes, flood the pot', 'MORE_WATER')),
    C('Does animal dung help plants?', 'Yes, it is manure', 'Dung adds food to the soil.', pl('No, it is dirty', 'DUNG_DIRTY'), pl('No, it kills plants', 'DUNG_DIRTY')),
    C('What is dry grass around a plant called?', 'Mulch', 'Mulch keeps the soil wet.', pl('Rubbish to clear', 'MULCH_RUBBISH'), pl('Weeds', 'MULCH_RUBBISH')),
    C('Which is a way of caring for plants?', 'Weeding', 'Weeding removes plants that steal water.', pl('Pouring water on leaves only', 'WATER_LEAVES'), pl('Sweeping away dry grass', 'MULCH_RUBBISH')),
  ]),
  F('plants.story', `${PL}PLANT_CARE`, 'word', 2, 'caring for the school garden', ['Think about water, food and protection for the plant.', 'Local materials can be used: a bottle with holes, dung, dry grass.'], [
    C('Kasyoka sprinkles water only on the leaves of her seedling. What should she do?', 'Water the soil at the roots', 'Roots take in water.', pl('Keep watering the leaves', 'WATER_LEAVES'), pl('Pour on the flowers', 'WATER_LEAVES')),
    C('Wesonga pours water until the pot overflows every day. What may happen?', 'The roots may rot', 'Too much water harms plants.', pl('The plant grows faster', 'MORE_WATER'), pl('Nothing bad', 'MORE_WATER')),
    C('Grade 2 puts goat droppings around the sukuma. Is this good?', 'Yes, it feeds the plants', 'Animal dung is manure.', pl('No, it is dirty', 'DUNG_DIRTY'), pl('No, it hurts plants', 'DUNG_DIRTY')),
    C('Grandma covers the soil with dry leaves. Peter wants to sweep them away. Should he?', 'No, they keep the soil wet', 'Dry leaves are mulch.', pl('Yes, they are rubbish', 'MULCH_RUBBISH'), pl('Yes, plants like bare soil', 'MULCH_RUBBISH')),
    C('There is little water at Imani\'s home. How can she water her plants?', 'Use a bottle with holes', 'A bottle with holes drips water slowly to the roots.', pl('Flood them once a week', 'MORE_WATER'), pl('Splash the leaves', 'WATER_LEAVES')),
  ]),

  // ---------------------------------------------------------------- FOOD FROM ANIMALS
  F('animalfood.which', `${AN}ANIMAL_FOODS`, 'direct', 1, 'food from animals', ['Think about which animal gives each food.', 'Many animals give milk and eggs.'], [
    C('Which animal gives honey?', 'Bees', 'Bees make honey.', af('Flowers', 'HONEY_PLANT'), af('Trees', 'HONEY_PLANT')),
    C('Which animals give milk?', 'Cows, goats and camels', 'Many animals give milk.', af('Only cows', 'MILK_COW'), af('Only goats', 'MILK_COW')),
    C('Which birds give eggs we eat?', 'Hens, ducks and quails', 'Hens, ducks and quails all lay eggs we eat.', af('Only hens', 'EGGS_DUCK'), af('Only ducks', 'EGGS_DUCK')),
    C('Where does ghee come from?', 'Milk from animals', 'Ghee and butter are made from milk.', af('A plant, like oil', 'BUTTER_PLANT'), af('Maize', 'BUTTER_PLANT')),
    C('Which is a food from an animal?', 'Eggs', 'Eggs come from birds such as hens.', af('Cooking oil', 'BUTTER_PLANT'), af('Honey is from flowers', 'HONEY_PLANT')),
  ], 'a'),
  F('animalfood.story', `${AN}ANIMAL_FOODS`, 'word', 2, 'matching food to animal', ['Name the animal that gives the food.', 'Butter, ghee and honey come from animals too.'], [
    C('Abdi drinks camel milk at home. Kamau says only cows give milk. Who is right?', 'Abdi, camels give milk too', 'Cows, goats and camels give milk.', af('Kamau', 'MILK_COW'), af('Neither, milk is from shops', 'MILK_COW')),
    C('Zawadi spreads butter on her bread at breakfast. Butter is made from...', 'Milk from cows', 'Butter is made from milk.', af('A plant', 'BUTTER_PLANT'), af('Wheat', 'BUTTER_PLANT')),
    C('Mzee Kiptoo keeps beehives. What food do they give him?', 'Honey', 'Bees make honey in the hives.', af('Nothing, honey is from flowers', 'HONEY_PLANT'), af('Eggs', 'EGGS_DUCK')),
    C('Atieno\'s ducks lay eggs. Can her family eat them?', 'Yes, duck eggs are food', 'Ducks lay eggs we can eat.', af('No, only hen eggs', 'EGGS_DUCK'), af('No, ducks give milk', 'MILK_COW')),
    C('Mama buys omena at the market. Which animal is omena?', 'A small fish', 'Omena are small fish from the lake.', af('A plant', 'BUTTER_PLANT'), af('A bird\'s egg', 'EGGS_DUCK')),
  ], 'b'),
];
