// ============================================================================
// GRADE 3 ENVIRONMENTAL ACTIVITIES, PART A: the social environment (bedding, feelings and emotional needs, food groups,
// safe places, road signs, cultural events). Written offline on 19 Nov 2026 from the curriculum map. Children are six to
// eight: one short idea per question, three options, read aloud by a parent or the voice tutor. Every wrong option names the
// library misconception it reveals. Safety items (strangers, secrets, water, wires, roads, bedwetting) are for a teacher to
// read first. Every family stays reviewed:false until a teacher signs it off (environmentalactivities_g3_signed.js).
// ============================================================================
import { C, w, F } from './environmentalactivities_g3_lib.js';

const LE = 'SOCIAL.OUR_LIVING_ENVIRONMENT.';
const FE = 'SOCIAL.FAMILY_NEEDS_EMOTIONAL_N.';
const FO = 'SOCIAL.FOOD_IN_OUR_ENVIRONMENT.';
const CO = 'SOCIAL.OUR_COMMUNITY.';
const CU = 'SOCIAL.CULTURAL_EVENTS.';
const bed = w('M_E3_BED_'), fe = w('M_E3_FEEL_'), em = w('M_E3_EMO_'), fo = w('M_E3_FOOD_'), sa = w('M_E3_SAFE_'), ro = w('M_E3_ROAD_'), cu = w('M_E3_CULT_');

export const FAMILIES = [
  // ---------------------------------------------------------------- BEDDING
  F('bedding.what', `${LE}BEDDING`, 'direct', 1, 'which is bedding', ['Bedding is what we sleep on or cover ourselves with.', 'A mat or a sack mattress is bedding too.'], [
    C('Which of these is bedding?', 'A sisal mat', 'We can sleep on a sisal mat, so it is bedding.', bed('A cooking pot', 'ONLY_MATTRESS'), bed('A spoon', 'ONLY_MATTRESS')),
    C('Which of these can we use as bedding?', 'A gunny-bag mattress', 'A mattress made from gunny bags is bedding we can make at home.', bed('Only a shop mattress', 'ONLY_MATTRESS'), bed('A jerrycan', 'ONLY_MATTRESS')),
    C('How do we keep a blanket clean?', 'Wash it and dry it in the sun', 'Bedding is washed and aired in the sun, even when it looks clean.', bed('Never wash it if it looks clean', 'WASH_NEVER'), bed('Eat on it and shake it', 'FOOD_OK')),
    C('Where should we eat our food?', 'At the table, not on the bed', 'Crumbs on the bed bring ants and dirt.', bed('On the bed, then shake it', 'FOOD_OK'), bed('Under the blanket', 'FOOD_OK')),
    C('Bedding got wet in the night. What should be done?', 'Wash it and dry it in the sun', 'Wet bedding is washed and dried so it stays clean and does not smell.', bed('Fold it and hide it', 'WET_HIDE'), bed('Leave it, it looks clean', 'WASH_NEVER')),
    C('Which one is NOT bedding?', 'A plate', 'A plate is for food. A pillow, a sheet and a mat are bedding.', bed('A reed mat', 'ONLY_MATTRESS'), bed('A pillow', 'ONLY_MATTRESS')),
  ]),
  F('bedding.home', `${LE}BEDDING`, 'word', 2, 'keeping a sleeping area clean', ['Think of germs, ants and bad smells.', 'Clean bedding is washed, aired and kept away from food.'], [
    C('Wanjiru\'s blanket looks clean. Should she still put it in the sun sometimes?', 'Yes, the sun keeps it fresh', 'Sun and air keep bedding fresh even when it looks clean.', bed('No, it looks clean', 'WASH_NEVER'), bed('No, only shop blankets need sun', 'ONLY_MATTRESS')),
    C('Otieno eats mandazi on his bed. What should he do?', 'Eat at the table instead', 'Food on the bed brings crumbs, ants and dirt.', bed('Shake the bed after eating', 'FOOD_OK'), bed('Eat under the blanket', 'FOOD_OK')),
    C('Little Kioko wet his bed. What should his family do?', 'Wash and dry it, and be kind', 'Wet bedding is washed and dried. Nobody should shame the child.', bed('Hide the bedding', 'WET_HIDE'), bed('Fold it back on the bed', 'WET_HIDE')),
    C('Akinyi sleeps on a reed mat. Is her mat bedding?', 'Yes, a mat is bedding', 'Anything we sleep on, such as a mat, is bedding.', bed('No, only a mattress is', 'ONLY_MATTRESS'), bed('No, a mat is for sitting', 'ONLY_MATTRESS')),
    C('Baraka keeps his shoes under his pillow. Is that clean?', 'No, shoes go away from the bed', 'Shoes carry dirt. Keep them away from the sleeping area.', bed('Yes, if the shoes look clean', 'WASH_NEVER'), bed('Yes, beds can hold anything', 'FOOD_OK')),
  ], 'a'),

  // ---------------------------------------------------------------- FEELINGS
  F('feelings.name', `${FE}FEELINGS`, 'direct', 1, 'name the feeling', ['Look at the whole face and body, not only the mouth.', 'Happy, sad, angry, afraid or surprised.'], [
    C('A boy falls and cries. What is he feeling?', 'Pain or sadness', 'Boys and girls both feel sad and cry.', fe('Nothing, boys do not cry', 'BOYS_NO_CRY'), fe('Happy, he is smiling', 'FACE_ONLY')),
    C('A child shakes and hides when a dog barks. What is she feeling?', 'Afraid', 'Shaking and hiding show fear.', fe('Happy, her mouth is open', 'FACE_ONLY'), fe('She is a bad girl', 'ANGRY_BAD')),
    C('Grandmother cries when her son comes home. How does she feel?', 'Happy', 'People can cry for joy.', fe('Sad, tears mean sad', 'TEARS_SAD'), fe('Angry, she is crying', 'TEARS_SAD')),
    C('Is a child who feels angry a bad child?', 'No, anger is a feeling', 'Everyone feels angry sometimes. What we do with it matters.', fe('Yes, anger makes you bad', 'ANGRY_BAD'), fe('Yes, good children never feel it', 'ANGRY_BAD')),
    C('How do people often show they are happy?', 'They smile and laugh', 'Smiling and laughing show happiness.', fe('They cry, so they are sad', 'TEARS_SAD'), fe('Only girls show it', 'BOYS_NO_CRY')),
  ], 'c'),
  F('feelings.story', `${FE}FEELINGS`, 'word', 2, 'how people show feelings', ['Think about what the person does: smile, cry, frown, shake or shout.', 'One feeling can show in many ways.'], [
    C('Achieng\'s book is torn and she frowns. What is she feeling?', 'Angry', 'A frown can show anger. Feeling angry does not make her bad.', fe('She is a bad girl', 'ANGRY_BAD'), fe('Happy, she is not crying', 'FACE_ONLY')),
    C('Otieno cries when his goat is lost. Is it all right for a boy to cry?', 'Yes, boys feel sad too', 'All children have all feelings.', fe('No, boys must not cry', 'BOYS_NO_CRY'), fe('No, crying means he is weak', 'BOYS_NO_CRY')),
    C('Mum cries at Zawadi\'s school prize day. What does Mum feel?', 'Proud and happy', 'People can cry when they are very happy.', fe('Sad, tears are for sadness', 'TEARS_SAD'), fe('Angry with Zawadi', 'ANGRY_BAD')),
    C('Kamau smiles, but his hands shake before he sings. What may he feel?', 'A little afraid', 'Shaking hands can show fear, even with a smile.', fe('Only happy, he smiles', 'FACE_ONLY'), fe('Nothing, boys hide it', 'BOYS_NO_CRY')),
    C('Wanjiku jumps and opens her eyes wide at a loud bang. What does she feel?', 'Surprised', 'A jump and wide eyes show surprise.', fe('Happy, her mouth is open', 'FACE_ONLY'), fe('Sad, she will cry', 'TEARS_SAD')),
  ], 'a'),

  // ---------------------------------------------------------------- EMOTIONAL NEEDS
  F('emotional.which', `${FE}EMOTIONAL_NEEDS`, 'direct', 1, 'which meets an emotional need', ['An emotional need is about feeling loved, safe and cared for.', 'Think of a hug, kind words or listening.'], [
    C('Is love a need?', 'Yes, everyone needs love', 'People need love and care as well as food and shelter.', em('No, only food and a house', 'ONLY_FOOD'), em('Only babies need love', 'ADULTS_ONLY')),
    C('Which one meets an emotional need?', 'A hug when you are sad', 'A hug shows love and comfort.', em('A big bag of sweets', 'GIFTS'), em('Only a plate of food', 'ONLY_FOOD')),
    C('A child sweeps the class well. What should the teacher do?', 'Praise the child', 'Praise for good work helps a child feel valued.', em('Say nothing, praise spoils', 'PRAISE_SPOIL'), em('Give money only', 'GIFTS')),
    C('Who needs comfort when they are sad?', 'Everyone, big and small', 'Children and adults all need comfort.', em('Only small babies', 'ADULTS_ONLY'), em('Nobody, only food is a need', 'ONLY_FOOD')),
    C('Which is a way to show care to a friend?', 'Listen to her story', 'Listening shows we care.', em('Give her a toy only', 'GIFTS'), em('Tell her she is too big to be sad', 'ADULTS_ONLY')),
  ], 'b'),
  F('emotional.story', `${FE}EMOTIONAL_NEEDS`, 'word', 2, 'what a sad person needs', ['Money and gifts do not take away sadness.', 'Kind words, a hug or listening help most.'], [
    C('Baraka is sad because Grandpa is sick. What will help him most?', 'Someone to listen and comfort him', 'A sad child needs comfort and someone to listen.', em('Some sweets', 'GIFTS'), em('Nothing, he is a big boy', 'ADULTS_ONLY')),
    C('Mother is tired and sad after a long day. What can Njeri do?', 'Hug her and help her', 'Adults need care too. A hug and help show love.', em('Nothing, mothers do not need care', 'ADULTS_ONLY'), em('Give her ten shillings', 'GIFTS')),
    C('Kiprop reads well in class. What should his father say?', '"Well done, Kiprop!"', 'Praise helps a child feel loved and try again.', em('Nothing, praise makes him proud', 'PRAISE_SPOIL'), em('"Here is money, go away"', 'GIFTS')),
    C('Amina\'s family has food and a house, but nobody talks with her. Are all her needs met?', 'No, she also needs love', 'Love and care are needs too.', em('Yes, food and a house are enough', 'ONLY_FOOD'), em('Yes, she can buy toys', 'GIFTS')),
    C('A new girl, Chebet, has no friends at school. What does she need?', 'Someone to play with her', 'Playing together meets the need to belong.', em('A new school bag only', 'GIFTS'), em('Only her lunch', 'ONLY_FOOD')),
  ]),

  // ---------------------------------------------------------------- FOOD GROUPS
  F('food.group', `${FO}FOOD_GROUPS`, 'direct', 1, 'which food group', ['Energy-giving foods give us strength to play.', 'Body-building foods help us grow. Protective foods are fruits and vegetables.'], [
    C('Which group does ugali belong to?', 'Energy-giving', 'Ugali is made from maize flour. It gives energy.', fo('Body-building', 'UGALI_BODY'), fo('Protective', 'FRUIT_SWEET')),
    C('Is sukuma wiki a protective food?', 'Yes, it is a vegetable', 'Vegetables and fruits are protective foods.', fo('No, it is not sweet', 'FRUIT_SWEET'), fo('No, it is energy-giving', 'UGALI_BODY')),
    C('Which group does milk belong to?', 'Body-building', 'Milk helps the body grow, so it is body-building.', fo('None, milk is a drink', 'MILK_DRINK'), fo('Protective', 'FRUIT_SWEET')),
    C('Which food is body-building?', 'Beans', 'Beans help the body grow and repair.', fo('Ugali', 'UGALI_BODY'), fo('Mango', 'FRUIT_SWEET')),
    C('Which meal is best for the body?', 'Rice, beans and cabbage', 'A good meal has food from all three groups.', fo('A big plate of rice only', 'ONE_GROUP'), fo('Rice and potatoes only', 'ONE_GROUP')),
    C('Which food is protective?', 'Cabbage', 'Cabbage is a vegetable, so it is protective.', fo('Rice', 'UGALI_BODY'), fo('Milk', 'MILK_DRINK')),
  ], 'b'),
  F('food.plate', `${FO}FOOD_GROUPS`, 'word', 2, 'sorting a meal', ['Name the group of each food on the plate.', 'A healthy meal has all three groups.'], [
    C('Wafula eats only ugali every day. What is missing?', 'Body-building and protective foods', 'One food group alone is not enough.', fo('Nothing, a full plate is enough', 'ONE_GROUP'), fo('More ugali to grow', 'UGALI_BODY')),
    C('Mama Atieno cooks ugali, omena and sukuma wiki. Which is the body-building food?', 'Omena', 'Fish like omena helps us grow.', fo('Ugali', 'UGALI_BODY'), fo('Sukuma wiki', 'FRUIT_SWEET')),
    C('Kemunto drinks a cup of milk at break. Is milk a food?', 'Yes, it is body-building', 'Milk is a body-building food.', fo('No, milk is only a drink', 'MILK_DRINK'), fo('No, it has no group', 'MILK_DRINK')),
    C('Musa says only sweet fruits are protective. Which food shows he is wrong?', 'Spinach', 'Spinach is a vegetable and it is protective.', fo('Bread', 'UGALI_BODY'), fo('Eggs', 'MILK_DRINK')),
    C('Nafula has rice and potatoes for lunch. What should she add?', 'Beans and a vegetable', 'Rice and potatoes are both energy-giving.', fo('More rice', 'ONE_GROUP'), fo('Nothing, she is full', 'ONE_GROUP')),
  ], 'a'),

  // ---------------------------------------------------------------- SAFE PLACES
  F('safe.place', `${CO}SAFE_PLACES`, 'direct', 1, 'safe or unsafe place', ['Think: could a child fall, drown or get hurt there?', 'Safe places have adults who care for you.'], [
    C('Which place is safe for a child to play?', 'A school field with a teacher', 'A place with caring adults is safe.', sa('A dam with shallow water', 'WATER_FUN'), sa('Near a fallen wire', 'WIRE_TOUCH')),
    C('Is a river a safe place to play without an adult?', 'No, a child can drown', 'Rivers and dams are unsafe without an adult.', sa('Yes, if the water is low', 'WATER_FUN'), sa('Yes, if you can stand', 'WATER_FUN')),
    C('You see a wire lying on the ground after a storm. What do you do?', 'Keep away and tell an adult', 'A fallen electric wire can kill. Never touch it.', sa('Touch it if it is not sparking', 'WIRE_TOUCH'), sa('Pick it up to play', 'WIRE_TOUCH')),
    C('A kind stranger offers you sweets and a ride. What do you do?', 'Say no and tell an adult', 'Never go with a stranger, even a kind one.', sa('Go, he is kind', 'STRANGER_KIND'), sa('Take the sweets only', 'STRANGER_KIND')),
    C('Someone you know asks you to keep a secret touch. What do you do?', 'Tell a trusted adult', 'Danger can come from people we know. Never keep such a secret.', sa('Keep the secret', 'KNOWN_ALWAYS'), sa('It is fine, you know him', 'KNOWN_ALWAYS')),
    C('Which place is unsafe?', 'An open quarry', 'Quarries and deep pits are unsafe.', sa('A church with adults', 'KNOWN_ALWAYS'), sa('A home with family', 'KNOWN_ALWAYS')),
  ], 'b'),
  F('safe.story', `${CO}SAFE_PLACES`, 'word', 2, 'what to do to keep safe', ['Say no, go away and tell a trusted adult.', 'Water, wires and strangers can be dangerous.'], [
    C('Kevin\'s friends want to swim in the dam after school. What should Kevin do?', 'Say no and go home', 'Dams are deep. Never swim without an adult.', sa('Swim near the edge', 'WATER_FUN'), sa('Swim if the water is calm', 'WATER_FUN')),
    C('A man Njeri does not know offers her a phone to come with him. What should she do?', 'Run and tell an adult', 'Never go with a stranger, whatever he offers.', sa('Go, the phone is nice', 'STRANGER_KIND'), sa('Go if he smiles', 'STRANGER_KIND')),
    C('Otieno sees a cut electric wire near his house. What should he do?', 'Stay away and tell Dad', 'A cut wire can still carry electricity.', sa('Move it with his hand', 'WIRE_TOUCH'), sa('Play with it, it is not sparking', 'WIRE_TOUCH')),
    C('A neighbour tells Akoth, "Do not tell your mum about this." What should Akoth do?', 'Tell her mum anyway', 'A secret that makes you uneasy must be told to a trusted adult.', sa('Keep it, he is a neighbour', 'KNOWN_ALWAYS'), sa('Keep it, he is not a stranger', 'KNOWN_ALWAYS')),
    C('Wanjala wants to play in an old empty building. Is it safe?', 'No, it may fall or hide danger', 'Abandoned buildings are unsafe places.', sa('Yes, nobody is there', 'KNOWN_ALWAYS'), sa('Yes, if a kind man is there', 'STRANGER_KIND')),
  ], 'a'),

  // ---------------------------------------------------------------- ROAD SIGNS
  F('road.sign', `${CO}ROAD_SIGNS`, 'direct', 1, 'what a sign means', ['Look right, left, then right again before crossing.', 'Cars obey the traffic lights for cars. People wait for the green walking person.'], [
    C('You reach a zebra crossing. What do you do?', 'Stop, look both ways, then cross', 'Cars may not stop. Always look first.', ro('Cross at once, cars must stop', 'ZEBRA_SAFE'), ro('Look one way, then cross', 'LOOK_ONE')),
    C('The traffic light for cars is green. Can you cross?', 'No, cars are moving', 'Green for cars means cars go. Wait for the green walking person.', ro('Yes, green means go', 'GREEN_PEOPLE'), ro('Yes, if you run', 'GREEN_PEOPLE')),
    C('Before crossing a road, how should you look?', 'Right, left, then right again', 'Cars can come from both sides.', ro('Only to the left', 'LOOK_ONE'), ro('Only to the right', 'LOOK_ONE')),
    C('Who must stop at a stop sign?', 'Drivers', 'The stop sign tells drivers to stop.', ro('Only people walking', 'STOP_PEOPLE'), ro('Nobody', 'ZEBRA_SAFE')),
    C('What does a red traffic light tell cars?', 'Stop', 'Red tells cars to stop.', ro('Go fast', 'GREEN_PEOPLE'), ro('People must never cross', 'STOP_PEOPLE')),
  ], 'c'),
  F('road.story', `${CO}ROAD_SIGNS`, 'word', 2, 'what to do at the sign', ['Think about where the cars are coming from.', 'Signs help us, but we still look before we cross.'], [
    C('Mutua and his sister reach a zebra crossing near school. A matatu is coming. What should they do?', 'Wait until it stops or passes', 'Cars do not always stop. Wait and look.', ro('Cross, the matatu must stop', 'ZEBRA_SAFE'), ro('Run across quickly', 'ZEBRA_SAFE')),
    C('Wambui sees the car light turn green. Should she start crossing?', 'No, wait for her own green light', 'The green light for cars means cars move.', ro('Yes, green means go for all', 'GREEN_PEOPLE'), ro('Yes, if no car hoots', 'GREEN_PEOPLE')),
    C('Kiplagat looks left and sees no car. Can he cross now?', 'No, he must look right too', 'Cars come from both sides. Look right, left, right.', ro('Yes, the left is clear', 'LOOK_ONE'), ro('Yes, at a zebra crossing', 'ZEBRA_SAFE')),
    C('Halima sees a stop sign at a corner. What does it tell her?', 'Drivers stop there', 'Drivers must stop at a stop sign. Halima still looks before crossing.', ro('She must never cross there', 'STOP_PEOPLE'), ro('Cars will always stop for her', 'ZEBRA_SAFE')),
    C('Ouma sees a sign showing children near a school. Who is it for?', 'Drivers, to slow down', 'The school-ahead sign tells drivers to go slowly.', ro('Children, to stop walking', 'STOP_PEOPLE'), ro('Nobody, it is a picture', 'ZEBRA_SAFE')),
  ]),

  // ---------------------------------------------------------------- CULTURAL EVENTS
  F('culture.name', `${CU}CULTURAL_EVENTS`, 'direct', 1, 'name a cultural event', ['A cultural event is something a community does together.', 'Some bring people together, some care for the environment.'], [
    C('Is a tree-planting ceremony a cultural event?', 'Yes', 'Communities plant trees together. It is a cultural event.', cu('No, there is no music', 'PARTY_ONLY'), cu('No, it is only about trees', 'ENV_NONE')),
    C('Which event cares for the environment?', 'A community clean-up', 'A clean-up cares for the environment.', cu('A wedding, it has food', 'ENV_NONE'), cu('Only parties are events', 'PARTY_ONLY')),
    C('Which is a cultural event?', 'A naming ceremony', 'Naming ceremonies are cultural events in many communities.', cu('Doing homework', 'PARTY_ONLY'), cu('Sleeping at night', 'PARTY_ONLY')),
    C('A harvest festival brings people to share food. What does it do?', 'It brings people together', 'Sharing a harvest joins the community.', cu('Nothing, it is just eating', 'PARTY_ONLY'), cu('It cares only for the soil', 'ONE_PURPOSE')),
    C('Another community has a different wedding. What should we think?', 'It is their way, and we respect it', 'Each community has its own ways.', cu('It is strange and wrong', 'OTHERS_WRONG'), cu('Only our way is right', 'OTHERS_WRONG')),
  ], 'a'),
  F('culture.sort', `${CU}CULTURAL_EVENTS`, 'word', 2, 'what an event does', ['Ask: does it bring people together? Does it care for the land?', 'One event can do both.'], [
    C('On school cultural day, everyone plants trees after the dances. What does the day do?', 'Brings people together and cares for land', 'One event can do both things.', cu('Only brings people together', 'ONE_PURPOSE'), cu('Only a party, nothing more', 'PARTY_ONLY')),
    C('Neema\'s village cleans the market every month. Is that a cultural event?', 'Yes, it cares for the environment', 'A community clean-up is a cultural event that cares for the environment.', cu('No, there is no music', 'PARTY_ONLY'), cu('No, events never clean', 'ENV_NONE')),
    C('Juma\'s friend has a naming ceremony that is not like Juma\'s. What should Juma think?', 'Both ways are good', 'We respect the events of other communities.', cu('His friend\'s way is wrong', 'OTHERS_WRONG'), cu('Only his own is real', 'OTHERS_WRONG')),
    C('Neighbours help a family at a funeral. What does this event do?', 'People support one another', 'Events like funerals bring people together to help.', cu('Nothing, it is not a party', 'PARTY_ONLY'), cu('It cares only for the land', 'ONE_PURPOSE')),
    C('Chebet\'s community plants trees at every wedding. What does this do?', 'Joins families and cares for land', 'A wedding with tree planting does two good things.', cu('It has nothing to do with land', 'ENV_NONE'), cu('A wedding can only do one thing', 'ONE_PURPOSE')),
  ], 'c'),
];
