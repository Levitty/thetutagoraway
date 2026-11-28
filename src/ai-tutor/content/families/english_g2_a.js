// ============================================================================
// ENGLISH GRADE 2, A: LISTENING AND SPEAKING (letter sounds, blends, long and short vowels, theme words). DRAFT families,
// written offline, no model call, original sentences with Kenyan names. A parent or the voice tutor reads each one aloud.
// Every wrong answer names the library misconception it reveals (curriculum/english/g2.json). Saying the sounds is the
// teacher's to hear (docs/qa/english-g2-non-question-outcomes-2026-11-19.md). All reviewed:false until a teacher signs them off.
// ============================================================================
import { S } from './english_g2_lib.js';

const beats = (w, code, why) => [`How many beats do you clap for "${w}"?`, '1', ['2', code], ['3', code], why];

export const FAMILIES = [
  ...S('bl-sp-sc-ck', 'BL_SP_SC_SK_CK', { h: ['Say the word slowly. Listen to the sounds.', 'Sc and sk say the same sound. Ck says k.'], ask: [
    ['Which word starts with the same sound as "school"?', 'skirt', ['shirt', 'SC_SK_DIFFERENT'], ['sun', 'SP_FIRST_LETTER'], 'School and skirt start with the same sk sound.'],
    ['Which word starts with the same sound as "skip"?', 'scarf', ['sheep', 'SC_SK_DIFFERENT'], ['sip', 'SP_FIRST_LETTER'], 'Sc and sk say the same sound.'],
    ['Which word starts with sp, like spoon?', 'spade', ['sun', 'SP_FIRST_LETTER'], ['soap', 'SP_FIRST_LETTER'], 'Spade starts with s and p together.'],
    ['Which word ends with ck, like duck?', 'back', ['bag', 'CK_VOICED'], ['dog', 'CK_VOICED'], 'Back ends with a k sound.'],
    ['Which word ends with the same sound as "sock"?', 'rock', ['log', 'CK_VOICED'], ['frog', 'CK_VOICED'], 'Sock and rock end with ck.'],
    beats('black', 'BL_TWO_BEATS', 'Black has one beat: b and l go together.'),
  ], text: [
    ['Read: "Sam has soap and a spoon." Which word starts with sp?', 'spoon', ['Sam', 'SP_FIRST_LETTER'], ['soap', 'SP_FIRST_LETTER'], 'Spoon starts with sp.'],
    ['Read: "The duck and the dog sat on a bag." Which word ends with ck?', 'duck', ['dog', 'CK_VOICED'], ['bag', 'CK_VOICED'], 'Duck ends with ck.'],
    ['Read: "Mwangi wore a scarf and a shirt to school." Which two words start with the same sound?', 'scarf and school', ['scarf and shirt', 'SC_SK_DIFFERENT'], ['shirt and school', 'SC_SK_DIFFERENT'], 'Scarf and school both start with sk.'],
    ['Read: "Bella has a black bag." How many beats in "black"?', '1', ['2', 'BL_TWO_BEATS'], ['3', 'BL_TWO_BEATS'], 'Black has one beat.'],
    ['Read: "Simon saw the sky from school." Which word starts with the same sound as "sky"?', 'school', ['Simon', 'SP_FIRST_LETTER'], ['saw', 'SP_FIRST_LETTER'], 'Sky and school start with sk.'],
  ] }),

  ...S('theme-words', 'THEME_WORDS', { h: ['Think about what the sentence is about.', 'Choose the English word that means what the sentence needs.'], typed: true, topic: 'about school and home', ask: [
    ['We use a ... to clean the chalkboard.', 'duster', ['broom', 'TW_SAME_GROUP'], ['dust', 'TW_SOUND_ALIKE'], 'A duster cleans the chalkboard.'],
    ['The person who sells things in a shop is a ...', 'shopkeeper', ['shop', 'TW_PERSON_THING'], ['farmer', 'TW_SAME_GROUP'], 'The person is a shopkeeper. The shop is the place.'],
    ['We travelled to town in a ...', 'matatu', ['gari', 'TW_HOME_WORD'], ['tomato', 'TW_SOUND_ALIKE'], 'We travel in a matatu.'],
    ['A nurse puts a ... on a cut.', 'bandage', ['medicine', 'TW_SAME_GROUP'], ['baggage', 'TW_SOUND_ALIKE'], 'A bandage covers a cut.'],
    ['A young cow is a ...', 'calf', ['goat', 'TW_SAME_GROUP'], ['ndama', 'TW_HOME_WORD'], 'A young cow is a calf.'],
    ['The month after June is ...', 'July', ['May', 'TW_SAME_GROUP'], ['Julai', 'TW_HOME_WORD'], 'July comes after June.'],
  ], gap: [
    ['Mama asked me to ___ the floor.', 'sweep', ['sleep', 'TW_SOUND_ALIKE'], ['cook', 'TW_SAME_GROUP'], 'We sweep the floor.'],
    ['Throw the ___ in the bin.', 'litter', ['letter', 'TW_SOUND_ALIKE'], ['takataka', 'TW_HOME_WORD'], 'Litter goes in the bin.'],
    ['Turn ___ at the gate. Do not go right.', 'left', ['lift', 'TW_SOUND_ALIKE'], ['up', 'TW_SAME_GROUP'], 'Not right, so left.'],
    ['The ___ in the shop sells sugar and salt.', 'shopkeeper', ['shop', 'TW_PERSON_THING'], ['teacher', 'TW_SAME_GROUP'], 'A shopkeeper sells things.'],
    ['After school I do my ___ at home.', 'chores', ['chairs', 'TW_SOUND_ALIKE'], ['kazi', 'TW_HOME_WORD'], 'Chores are jobs at home.'],
    ['Ali stayed home because he was ___.', 'sick', ['sock', 'TW_SOUND_ALIKE'], ['mgonjwa', 'TW_HOME_WORD'], 'He stayed home because he was sick.'],
  ] }),

  ...S('ch-oa-sh-cl', 'CH_OA_SH_CL', { h: ['Say the word slowly. Listen to the sounds.', 'Ch starts with a stop. Sh is a long hush. Oa says the long o of boat.'], ask: [
    ['Which word starts with the sound in chair?', 'chop', ['shop', 'CH_SH'], ['ship', 'CH_SH'], 'Chop starts with ch, like chair.'],
    ['Which word starts with sh, like shoe?', 'sheep', ['sea', 'SH_S'], ['cheap', 'CH_SH'], 'Sheep starts with sh.'],
    ['Which word starts with the same sound as "shop"?', 'shell', ['sell', 'SH_S'], ['chill', 'CH_SH'], 'Shop and shell start with sh.'],
    ['Which word has the long o sound, like boat?', 'coat', ['cot', 'OA_SHORT_O'], ['hot', 'OA_SHORT_O'], 'Coat has the long o of boat.'],
    ['Which word has the long o sound, like home?', 'soap', ['sock', 'OA_SHORT_O'], ['pot', 'OA_SHORT_O'], 'Soap has the long o of home.'],
    ['Which word starts with cl, like clap?', 'clean', ['cream', 'CL_CR'], ['crab', 'CL_CR'], 'Clean starts with cl.'],
  ], text: [
    ['Read: "The ship sat by the sea." Which word starts with sh?', 'ship', ['sat', 'SH_S'], ['sea', 'SH_S'], 'Ship starts with sh.'],
    ['Read: "Shiru sat on a chair in the shop." Which word starts with ch?', 'chair', ['Shiru', 'CH_SH'], ['shop', 'CH_SH'], 'Chair starts with ch.'],
    ['Read: "Put the coat on the cot." Which word has the long o sound?', 'coat', ['cot', 'OA_SHORT_O'], ['on', 'OA_SHORT_O'], 'Coat has the long o sound.'],
    ['Read: "The clown and the crab have a crown." Which word starts with cl?', 'clown', ['crab', 'CL_CR'], ['crown', 'CL_CR'], 'Clown starts with cl.'],
    ['Read: "Tom got a hot pot from home." Which word has the long o sound?', 'home', ['hot', 'OA_SHORT_O'], ['pot', 'OA_SHORT_O'], 'Home has the long o sound.'],
  ] }),

  ...S('s-l-fl-ay', 'S_L_FL_AY', { h: ['Say the word slowly. Listen to the sounds.', 'The long a says its name, as in day. L and r, s and sh, fl and fr sound close.'], ask: [
    ['Which word has the long a sound, like train?', 'late', ['let', 'AY_SHORT_E'], ['bed', 'AY_SHORT_E'], 'Late has the long a sound.'],
    ['Which word has the same vowel sound as "play"?', 'day', ['den', 'AY_SHORT_E'], ['pet', 'AY_SHORT_E'], 'Play and day have the long a sound.'],
    ['Which word starts with fl, like fly?', 'flag', ['frog', 'FL_FR'], ['fry', 'FL_FR'], 'Flag starts with fl.'],
    ['Which word starts with l, like lorry?', 'leg', ['red', 'L_R'], ['rope', 'L_R'], 'Leg starts with l.'],
    ['Which word starts with the same sound as "lamp"?', 'lion', ['rain', 'L_R'], ['run', 'L_R'], 'Lamp and lion start with l.'],
    ['Which word starts with s, like seat?', 'sun', ['sheet', 'S_SH'], ['shoe', 'S_SH'], 'Sun starts with s.'],
  ], text: [
    ['Read: "We met at the gate." Which word has the long a sound?', 'gate', ['met', 'AY_SHORT_E'], ['We', 'AY_SHORT_E'], 'Gate has the long a sound.'],
    ['Read: "A fly and a frog sat on a fruit." Which word starts with fl?', 'fly', ['frog', 'FL_FR'], ['fruit', 'FL_FR'], 'Fly starts with fl.'],
    ['Read: "Rose rode in a lorry." Which word starts with l?', 'lorry', ['Rose', 'L_R'], ['rode', 'L_R'], 'Lorry starts with l.'],
    ['Read: "Shiku has a sheet and a sock." Which word starts with s, not sh?', 'sock', ['Shiku', 'S_SH'], ['sheet', 'S_SH'], 'Sock starts with s.'],
    ['Read: "Ken fed the hen hay." Which word has the long a sound?', 'hay', ['fed', 'AY_SHORT_E'], ['hen', 'AY_SHORT_E'], 'Hay has the long a sound.'],
  ] }),

  ...S('ng-ee-st-gl', 'NG_EE_ST_GL', { h: ['Say the word slowly. Listen to the sounds.', 'The long e is in sheep. Ng has no hard g at the end.'], ask: [
    ['Which word has the long e sound, like sheep?', 'week', ['ship', 'EE_SHORT_I'], ['sit', 'EE_SHORT_I'], 'Week has the long e sound.'],
    ['Which word has the same vowel as "feet"?', 'seed', ['sit', 'EE_SHORT_I'], ['pin', 'EE_SHORT_I'], 'Feet and seed have the long e sound.'],
    ['Which word starts with gl, like glad?', 'glass', ['grass', 'GL_GR'], ['green', 'GL_GR'], 'Glass starts with gl.'],
    ['In "sing", do you hear a g after the ng?', 'no', ['yes', 'NG_HARD_G'], ['yes, a hard g', 'NG_HARD_G'], 'Sing ends with ng. There is no hard g.'],
    beats('star', 'ST_TWO_BEATS', 'Star has one beat: s and t go together.'),
    beats('stop', 'ST_TWO_BEATS', 'Stop has one beat: s and t go together.'),
  ], text: [
    ['Read: "The sheep is on the ship." Which word has the long e sound?', 'sheep', ['ship', 'EE_SHORT_I'], ['is', 'EE_SHORT_I'], 'Sheep has the long e sound.'],
    ['Read: "Grace drank from a glass on the grass." Which word starts with gl?', 'glass', ['Grace', 'GL_GR'], ['grass', 'GL_GR'], 'Glass starts with gl.'],
    ['Read: "Kim sang to the dog." Which word ends with ng?', 'sang', ['dog', 'NG_HARD_G'], ['Kim', 'NG_HARD_G'], 'Sang ends with ng. Dog ends with a hard g.'],
    ['Read: "A star is in the sky." How many beats in "star"?', '1', ['2', 'ST_TWO_BEATS'], ['3', 'ST_TWO_BEATS'], 'Star has one beat.'],
    ['Read: "Tim hid the bean in his tin." Which word has the long e sound?', 'bean', ['Tim', 'EE_SHORT_I'], ['tin', 'EE_SHORT_I'], 'Bean has the long e sound.'],
  ] }),

  ...S('nt-sl-ar-nd-nk', 'NT_SL_AR_ND_NK', { h: ['Say the word slowly. Listen to the sounds.', 'Ar says ah, as in car. Nt ends with t, nd with d, nk with k.'], ask: [
    ['Which word has the same vowel as "car"?', 'star', ['cat', 'AR_SHORT_A'], ['cap', 'AR_SHORT_A'], 'Car and star have the ar sound.'],
    ['Which word has the same vowel as "market"?', 'garden', ['gas', 'AR_SHORT_A'], ['bag', 'AR_SHORT_A'], 'Market and garden have the ar sound.'],
    ['Which word ends with nt, like plant?', 'tent', ['bend', 'NT_ND'], ['send', 'NT_ND'], 'Tent ends with nt.'],
    ['Which word ends with nd, like sand?', 'hand', ['ant', 'NT_ND'], ['hunt', 'NT_ND'], 'Hand ends with nd.'],
    ['Which word ends with nk, like bank?', 'pink', ['king', 'NK_NG'], ['ring', 'NK_NG'], 'Pink ends with nk.'],
    ['Which word starts with sl, like slow?', 'slip', ['sip', 'SL_S'], ['sit', 'SL_S'], 'Slip starts with s and l.'],
  ], text: [
    ['Read: "The cat sat in the car." Which word has the ar sound?', 'car', ['cat', 'AR_SHORT_A'], ['sat', 'AR_SHORT_A'], 'Car has the ar sound.'],
    ['Read: "The king sang by the bank." Which word ends with nk?', 'bank', ['king', 'NK_NG'], ['sang', 'NK_NG'], 'Bank ends with nk.'],
    ['Read: "Sam slept in the sun." Which word starts with sl?', 'slept', ['Sam', 'SL_S'], ['sun', 'SL_S'], 'Slept starts with sl.'],
    ['Read: "We plant and water beans in the sand." Which word ends with nt?', 'plant', ['and', 'NT_ND'], ['sand', 'NT_ND'], 'Plant ends with nt.'],
    ['Read: "The ant went into the sand." Which word ends with nd?', 'sand', ['ant', 'NT_ND'], ['went', 'NT_ND'], 'Sand ends with nd.'],
  ] }),

  ...S('ear-th-wh-tw', 'EAR_TH_WH_TW', { h: ['Say the word slowly. Listen to the first sound.', 'Th puts the tongue between the teeth. Wh says w.'], ask: [
    ['Which word starts with th, like thin?', 'thorn', ['torn', 'TH_T'], ['tin', 'TH_T'], 'Thorn starts with th.'],
    ['Which word starts with the same sound as "three"?', 'thumb', ['tub', 'TH_T'], ['tummy', 'TH_T'], 'Three and thumb start with th.'],
    ['Which word starts with the same sound as "this"?', 'there', ['dare', 'THV_D'], ['day', 'THV_D'], 'This and there start with th.'],
    ['Which word starts with the same sound as "wet"?', 'wheel', ['heel', 'WH_H'], ['hill', 'WH_H'], 'Wh says w, so wheel starts like wet.'],
    beats('deer', 'EAR_TWO_BEATS', 'Deer has one beat.'),
    beats('near', 'EAR_TWO_BEATS', 'Near has one beat.'),
  ], text: [
    ['Read: "The thorn tore my top." Which word starts with th?', 'thorn', ['tore', 'TH_T'], ['top', 'TH_T'], 'Thorn starts with th.'],
    ['Read: "They dig every day." Which word starts with th?', 'They', ['dig', 'THV_D'], ['day', 'THV_D'], 'They starts with th.'],
    ['Read: "Hassan held the wheel." Which word starts with the w sound?', 'wheel', ['Hassan', 'WH_H'], ['held', 'WH_H'], 'Wheel starts with the w sound.'],
    ['Read: "A deer came near." How many beats in "deer"?', '1', ['2', 'EAR_TWO_BEATS'], ['3', 'EAR_TWO_BEATS'], 'Deer has one beat.'],
    ['Read: "Tina has a thin tin." Which word starts with th?', 'thin', ['Tina', 'TH_T'], ['tin', 'TH_T'], 'Thin starts with th.'],
  ] }),

  ...S('nd-nk-long', 'ND_NK_AY_OA_IE', { h: ['Say the word slowly. Is the vowel long or short?', 'A long vowel says its name: cake, nose, bike.'], ask: [
    ['Which word has the long i sound, like bike?', 'kite', ['kit', 'IE_SHORT_I'], ['sit', 'IE_SHORT_I'], 'Kite has the long i sound.'],
    ['Which word has the same vowel as "knife"?', 'time', ['tin', 'IE_SHORT_I'], ['tip', 'IE_SHORT_I'], 'Knife and time have the long i sound.'],
    ['Which word has the long o sound, like nose?', 'hope', ['hop', 'OE_SHORT_O'], ['hot', 'OE_SHORT_O'], 'Hope has the long o sound.'],
    ['Which word has the same vowel as "home"?', 'rope', ['rock', 'OE_SHORT_O'], ['rod', 'OE_SHORT_O'], 'Home and rope have the long o sound.'],
    ['Which word has the long a sound, like cake?', 'pain', ['pan', 'AY_SHORT_A'], ['pat', 'AY_SHORT_A'], 'Pain has the long a sound.'],
    ['Which word ends with nd, like hand?', 'band', ['ban', 'ND_DROP'], ['bun', 'ND_DROP'], 'Band ends with nd.'],
  ], text: [
    ['Read: "Kim hit her bike on a pin." Which word has the long i sound?', 'bike', ['Kim', 'IE_SHORT_I'], ['pin', 'IE_SHORT_I'], 'Bike has the long i sound.'],
    ['Read: "Tom hurt his nose on a rock." Which word has the long o sound?', 'nose', ['Tom', 'OE_SHORT_O'], ['rock', 'OE_SHORT_O'], 'Nose has the long o sound.'],
    ['Read: "Dan cut his hand on a can." Which word ends with nd?', 'hand', ['Dan', 'ND_DROP'], ['can', 'ND_DROP'], 'Hand ends with nd.'],
    ['Read: "Sam has a pain in his back." Which word has the long a sound?', 'pain', ['Sam', 'AY_SHORT_A'], ['back', 'AY_SHORT_A'], 'Pain has the long a sound.'],
    ['Read: "Bill and Jim flew a kite." Which word has the long i sound?', 'kite', ['Bill', 'IE_SHORT_I'], ['Jim', 'IE_SHORT_I'], 'Kite has the long i sound.'],
  ] }),

  ...S('br-weak-vowels', 'BR_SCHWA_EE_AY_OA', { h: ['Say the word slowly. Listen to each part.', 'Some letters make the same sound: ee and ea, oa and ow. Some parts of a word are weak and quick.'], ask: [
    ['Which word starts with br, like brush?', 'bread', ['blue', 'BR_BL'], ['black', 'BR_BL'], 'Bread starts with br.'],
    ['Which word starts with the same sound as "brown"?', 'bring', ['blink', 'BR_BL'], ['block', 'BR_BL'], 'Brown and bring start with br.'],
    ['In "teacher", which part is weak and quick?', 'er', ['teach', 'SCHWA_FULL'], ['t', 'SCHWA_FULL'], 'The er at the end is weak: teach-uh.'],
    ['In "about", which part is weak and quick?', 'a', ['bout', 'SCHWA_FULL'], ['out', 'SCHWA_FULL'], 'The a at the start is weak: uh-bout.'],
    ['Do "seat" and "feet" have the same vowel sound?', 'yes', ['no', 'EE_EA_DIFFERENT'], ['no, ea is different', 'EE_EA_DIFFERENT'], 'Ea and ee can make the same long e sound.'],
    ['Do "boat" and "snow" have the same vowel sound?', 'yes', ['no', 'OA_OW_DIFFERENT'], ['no, oa is different', 'OA_OW_DIFFERENT'], 'Oa and ow can make the same long o sound.'],
  ], text: [
    ['Read: "Blessing has a black brush." Which word starts with br?', 'brush', ['Blessing', 'BR_BL'], ['black', 'BR_BL'], 'Brush starts with br.'],
    ['Read: "The teacher reads a book." Which word ends with the weak er sound?', 'teacher', ['reads', 'SCHWA_FULL'], ['book', 'SCHWA_FULL'], 'Teacher ends with a weak uh.'],
    ['Read: "Pat had a green hat." Which word has the same vowel as "sea"?', 'green', ['Pat', 'EE_EA_DIFFERENT'], ['hat', 'EE_EA_DIFFERENT'], 'Green and sea have the long e sound.'],
    ['Read: "Tom put the boat in the pot." Which word has the same vowel as "snow"?', 'boat', ['Tom', 'OA_OW_DIFFERENT'], ['pot', 'OA_OW_DIFFERENT'], 'Boat and snow have the long o sound.'],
    ['Read: "Blaise broke the black table." Which word starts with br?', 'broke', ['Blaise', 'BR_BL'], ['black', 'BR_BL'], 'Broke starts with br.'],
  ] }),

  ...S('cr-er-y-ar', 'CR_ER_Y_AR', { h: ['Say the word slowly. Listen to the sounds.', 'Er says ur, as in her. Y at the end of happy says ee.'], ask: [
    ['Which word has the same vowel as "bird"?', 'her', ['bad', 'ER_A'], ['bag', 'ER_A'], 'Bird and her have the ur sound.'],
    ['Which word has the same vowel as "her"?', 'nurse', ['nap', 'ER_A'], ['hat', 'ER_A'], 'Her and nurse have the ur sound.'],
    ['Which word ends with the same sound as "puppy"?', 'funny', ['sky', 'Y_LONG_I'], ['cry', 'Y_LONG_I'], 'Puppy and funny end with ee.'],
    ['Which word ends with the same sound as "sky"?', 'fly', ['puppy', 'Y_LONG_I'], ['happy', 'Y_LONG_I'], 'Sky and fly end with the long i sound.'],
    ['Does "happy" end with the sound in "yes"?', 'no, it ends with ee', ['yes', 'Y_CONSONANT'], ['yes, a y sound', 'Y_CONSONANT'], 'Happy ends with an ee sound.'],
    ['Which word starts with cr, like crop?', 'crash', ['clash', 'CR_CL'], ['class', 'CR_CL'], 'Crash starts with cr.'],
  ], text: [
    ['Read: "The bird sat on a bag." Which word has the same vowel as "her"?', 'bird', ['bag', 'ER_A'], ['sat', 'ER_A'], 'Bird has the ur sound.'],
    ['Read: "The baby saw a fly in the sky." Which word ends with the ee sound?', 'baby', ['fly', 'Y_LONG_I'], ['sky', 'Y_LONG_I'], 'Baby ends with ee.'],
    ['Read: "Clara cleaned the crops." Which word starts with cr?', 'crops', ['Clara', 'CR_CL'], ['cleaned', 'CR_CL'], 'Crops starts with cr.'],
    ['Read: "Yusuf has a happy puppy." Which word starts with the y sound of "yes"?', 'Yusuf', ['happy', 'Y_CONSONANT'], ['puppy', 'Y_CONSONANT'], 'Yusuf starts with y. Happy and puppy end with ee.'],
    ['Read: "The girl had a cat." Which word has the same vowel as "her"?', 'girl', ['had', 'ER_A'], ['cat', 'ER_A'], 'Girl has the ur sound.'],
  ] }),

  ...S('ear-er-dr-oi', 'EAR_ER_DR_OI_IE', { h: ['Say the word slowly. Listen to the sounds.', 'Oi says oy, as in boy. Dr starts with d and r. Ear says eer.'], ask: [
    ['Which word has the oi sound, like boy?', 'coin', ['cone', 'OI_O'], ['cot', 'OI_O'], 'Coin has the oi sound.'],
    ['Which word has the same sound as "point"?', 'join', ['joke', 'OI_O'], ['pot', 'OI_O'], 'Point and join have the oi sound.'],
    ['Which word starts with dr, like drum?', 'drive', ['jar', 'DR_J'], ['jug', 'DR_J'], 'Drive starts with dr.'],
    ['Which word starts with the same sound as "dress"?', 'dry', ['jam', 'DR_J'], ['joy', 'DR_J'], 'Dress and dry start with dr.'],
    ['Which word has the same vowel as "turn"?', 'burn', ['ten', 'ER_E'], ['bed', 'ER_E'], 'Turn and burn have the ur sound.'],
    ['Which word has the same sound as "hear"?', 'near', ['hair', 'EAR_AIR'], ['chair', 'EAR_AIR'], 'Hear and near have the eer sound.'],
  ], text: [
    ['Read: "Tom found a coin and a cone." Which word has the oi sound?', 'coin', ['Tom', 'OI_O'], ['cone', 'OI_O'], 'Coin has the oi sound.'],
    ['Read: "Jane drove a jeep." Which word starts with dr?', 'drove', ['Jane', 'DR_J'], ['jeep', 'DR_J'], 'Drove starts with dr.'],
    ['Read: "Turn left at the ten shops." Which word has the same vowel as "her"?', 'Turn', ['ten', 'ER_E'], ['left', 'ER_E'], 'Turn has the ur sound.'],
    ['Read: "I hear the bear by the chair." Which word has the same sound as "near"?', 'hear', ['bear', 'EAR_AIR'], ['chair', 'EAR_AIR'], 'Hear has the eer sound.'],
    ['Read: "The noise woke the dog." Which word has the oi sound?', 'noise', ['woke', 'OI_O'], ['dog', 'OI_O'], 'Noise has the oi sound.'],
  ] }),

  ...S('fr-ow-or', 'FR_OW_OR_SCHWA', { h: ['Say the word slowly. Listen to the sounds.', 'Ow says ow, as in cow. Or says aw, as in fort.'], ask: [
    ['Which word has the ow sound, like cow?', 'town', ['tone', 'OW_O'], ['top', 'OW_O'], 'Town has the ow sound.'],
    ['Which word has the same sound as "flower"?', 'shower', ['show', 'OW_O'], ['shop', 'OW_O'], 'Flower and shower have the ow sound.'],
    ['Which word has the or sound, like fort?', 'port', ['pot', 'OR_SHORT_O'], ['pop', 'OR_SHORT_O'], 'Port has the or sound.'],
    ['Which word has the same sound as "warm"?', 'storm', ['stop', 'OR_SHORT_O'], ['sock', 'OR_SHORT_O'], 'Warm and storm have the or sound.'],
    ['Which word starts with fr, like fruit?', 'free', ['flee', 'FR_FL'], ['flag', 'FR_FL'], 'Free starts with fr.'],
    ['Which part of "water" is weak and quick?', 'ter', ['wa', 'ER_END_FULL'], ['w', 'ER_END_FULL'], 'The end of water is weak: wa-tuh.'],
  ], text: [
    ['Read: "Tom\'s cow is slow." Which word has the ow sound, as in "now"?', 'cow', ['slow', 'OW_O'], ["Tom's", 'OW_O'], 'Cow has the ow sound.'],
    ['Read: "Frank found a flower." Which word starts with fr?', 'Frank', ['flower', 'FR_FL'], ['found', 'FR_FL'], 'Frank starts with fr.'],
    ['Read: "Dot put the pot by the fort." Which word has the or sound?', 'fort', ['pot', 'OR_SHORT_O'], ['Dot', 'OR_SHORT_O'], 'Fort has the or sound.'],
    ['Read: "Mama gave the plant water." Which word ends with a weak uh sound?', 'water', ['plant', 'ER_END_FULL'], ['gave', 'ER_END_FULL'], 'Water ends with a weak uh.'],
    ['Read: "Flora ate fresh fish." Which word starts with fr?', 'fresh', ['Flora', 'FR_FL'], ['fish', 'FR_FL'], 'Fresh starts with fr.'],
  ] }),

  ...S('gr-pr-oi-oo', 'GR_PR_OI_OO_U', { h: ['Say the word slowly. Listen to the sounds.', 'The long oo is in food. The short oo is in book.'], ask: [
    ['Which word has the long oo sound, like food?', 'pool', ['pull', 'OO_SHORT_LONG'], ['put', 'OO_SHORT_LONG'], 'Pool has the long oo sound.'],
    ['Which word has the short oo sound, like book?', 'look', ['moon', 'OO_SHORT_LONG'], ['spoon', 'OO_SHORT_LONG'], 'Look has the short oo sound.'],
    ['Which word starts with gr, like grow?', 'green', ['cream', 'GR_KR'], ['crow', 'GR_KR'], 'Green starts with gr.'],
    ['Which word starts with pr, like press?', 'pray', ['play', 'PR_PL'], ['plate', 'PR_PL'], 'Pray starts with pr.'],
    ['Which word starts with the same sound as "price"?', 'print', ['plant', 'PR_PL'], ['plum', 'PR_PL'], 'Price and print start with pr.'],
    ['Which word has the same sound as "toy"?', 'boy', ['tie', 'OY_IE'], ['buy', 'OY_IE'], 'Toy and boy have the oi sound.'],
  ], text: [
    ['Read: "Put the spoon in the pool." Which word has the short oo sound?', 'Put', ['spoon', 'OO_SHORT_LONG'], ['pool', 'OO_SHORT_LONG'], 'Put has the short oo sound.'],
    ['Read: "The crab and the crow ate grain." Which word starts with gr?', 'grain', ['crab', 'GR_KR'], ['crow', 'GR_KR'], 'Grain starts with gr.'],
    ['Read: "Please play, then pray." Which word starts with pr?', 'pray', ['Please', 'PR_PL'], ['play', 'PR_PL'], 'Pray starts with pr.'],
    ['Read: "Ivy and Mike have a toy." Which word has the oi sound?', 'toy', ['Ivy', 'OY_IE'], ['Mike', 'OY_IE'], 'Toy has the oi sound.'],
    ['Read: "Look, a book about the moon." Which word has the long oo sound?', 'moon', ['Look', 'OO_SHORT_LONG'], ['book', 'OO_SHORT_LONG'], 'Moon has the long oo sound.'],
  ] }),

  ...S('tr-sm-ch-ow', 'TR_SM_CH_OW_U', { h: ['Say the word slowly. Listen to the sounds.', 'Tr starts with t and r. The u in music says you.'], ask: [
    ['Which word starts with tr, like train?', 'tree', ['chair', 'TR_CH'], ['cheese', 'TR_CH'], 'Tree starts with tr.'],
    ['Which word starts with the same sound as "truck"?', 'trip', ['chip', 'TR_CH'], ['chop', 'TR_CH'], 'Truck and trip start with tr.'],
    ['Which word starts with sm, like smile?', 'small', ['snail', 'SM_SN'], ['snake', 'SM_SN'], 'Small starts with sm.'],
    ['Which word has the sound in "you"?', 'cube', ['cub', 'U_YOU'], ['cool', 'U_YOU'], 'Cube has the you sound.'],
    ['Which word has the same sound as "music"?', 'tune', ['tub', 'U_YOU'], ['ton', 'U_YOU'], 'Music and tune have the you sound.'],
    ['Which word has the ow sound, like crowd?', 'cow', ['crow', 'OU_OA'], ['snow', 'OU_OA'], 'Cow has the ow sound of crowd.'],
  ], text: [
    ['Read: "The chair and the chain are on the train." Which word starts with tr?', 'train', ['chair', 'TR_CH'], ['chain', 'TR_CH'], 'Train starts with tr.'],
    ['Read: "A small snake and a snail." Which word starts with sm?', 'small', ['snake', 'SM_SN'], ['snail', 'SM_SN'], 'Small starts with sm.'],
    ['Read: "The cub hummed a tune." Which word has the sound in "you"?', 'tune', ['cub', 'U_YOU'], ['hummed', 'U_YOU'], 'Tune has the you sound.'],
    ['Read: "A crowd saw the crow and the show." Which word has the ow sound, as in "how"?', 'crowd', ['crow', 'OU_OA'], ['show', 'OU_OA'], 'Crowd has the ow sound.'],
    ['Read: "Chege chased a truck." Which word starts with tr?', 'truck', ['Chege', 'TR_CH'], ['chased', 'TR_CH'], 'Truck starts with tr.'],
  ] }),

  ...S('k-sn-sp-u', 'K_SN_SP_U', { h: ['Say the word slowly. Listen to the sounds.', 'C and k can make the same sound. Sp has an s and a p.'], ask: [
    ['Do "cook" and "kitchen" start with the same sound?', 'yes', ['no', 'C_K_DIFFERENT'], ['no, c and k differ', 'C_K_DIFFERENT'], 'C and k both say k here.'],
    ['Which word starts with sn, like snack?', 'snake', ['small', 'SN_SM'], ['smile', 'SN_SM'], 'Snake starts with sn.'],
    ['Which word starts with sp, like spoon?', 'spot', ['sock', 'SP_S'], ['sun', 'SP_S'], 'Spot starts with sp.'],
    ['Which word starts with the same sound as "spade"?', 'spill', ['sill', 'SP_S'], ['sit', 'SP_S'], 'Spade and spill start with sp.'],
    ['Which word has the u sound, like cup?', 'run', ['ran', 'U_A'], ['rat', 'U_A'], 'Run has the u sound.'],
    ['Which word has the same vowel as "bus"?', 'sun', ['sat', 'U_A'], ['bag', 'U_A'], 'Bus and sun have the u sound.'],
  ], text: [
    ['Read: "Kip cut a cake." How many words start with the k sound?', '3', ['1', 'C_K_DIFFERENT'], ['2', 'C_K_DIFFERENT'], 'Kip, cut and cake all start with the k sound.'],
    ['Read: "Smith smelt a snack." Which word starts with sn?', 'snack', ['Smith', 'SN_SM'], ['smelt', 'SN_SM'], 'Snack starts with sn.'],
    ['Read: "Sam spilt the soup." Which word starts with sp?', 'spilt', ['Sam', 'SP_S'], ['soup', 'SP_S'], 'Spilt starts with sp.'],
    ['Read: "The cat ran to the cup." Which word has the u sound?', 'cup', ['cat', 'U_A'], ['ran', 'U_A'], 'Cup has the u sound.'],
    ['Read: "Pam has a cap and a cup." Which word has the same vowel as "sun"?', 'cup', ['Pam', 'U_A'], ['cap', 'U_A'], 'Cup has the u sound.'],
  ] }),

  ...S('scr-spr-str', 'SCR_SPR_STR_SW_ST', { h: ['Say the word slowly. Listen to the first sounds.', 'Scr, spr and str are three sounds said together, in one beat.'], ask: [
    ['Which word starts with scr, like scrub?', 'screen', ['street', 'SCR_STR'], ['stream', 'SCR_STR'], 'Screen starts with scr.'],
    ['Which word starts with spr, like spray?', 'spring', ['string', 'STR_SPR'], ['strong', 'STR_SPR'], 'Spring starts with spr.'],
    ['Which word starts with str, like strong?', 'street', ['spray', 'STR_SPR'], ['spread', 'STR_SPR'], 'Street starts with str.'],
    beats('strong', 'STR_THREE_BEATS', 'Strong has one beat: s, t and r go together.'),
    beats('sweep', 'SW_TWO_BEATS', 'Sweep has one beat: s and w go together.'),
    beats('swing', 'SW_TWO_BEATS', 'Swing has one beat: s and w go together.'),
  ], text: [
    ['Read: "Scrub the strap on the street." Which word starts with scr?', 'Scrub', ['strap', 'SCR_STR'], ['street', 'SCR_STR'], 'Scrub starts with scr.'],
    ['Read: "Spray the strong string." Which word starts with spr?', 'Spray', ['strong', 'STR_SPR'], ['string', 'STR_SPR'], 'Spray starts with spr.'],
    ['Read: "Stella swept the step." How many beats in "swept"?', '1', ['2', 'SW_TWO_BEATS'], ['3', 'SW_TWO_BEATS'], 'Swept has one beat.'],
    ['Read: "A strong man helped." How many beats in "strong"?', '1', ['2', 'STR_THREE_BEATS'], ['3', 'STR_THREE_BEATS'], 'Strong has one beat.'],
    ['Read: "Spring water sprays the street." Which word starts with str?', 'street', ['Spring', 'STR_SPR'], ['sprays', 'STR_SPR'], 'Street starts with str.'],
  ] }),
];
