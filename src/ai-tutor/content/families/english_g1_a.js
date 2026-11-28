// ============================================================================
// ENGLISH GRADE 1, A: LISTENING AND SPEAKING (letters and their sounds, greetings, theme words). DRAFT families, written
// offline, no model call. Very short questions a parent or the voice tutor reads aloud to a six-year-old; three options each.
// Every wrong answer names the library misconception it reveals (curriculum/english/g1.json). Saying the sounds is the
// teacher's to hear (docs/qa/english-g1-non-question-outcomes-2026-11-19.md). All reviewed:false until a teacher signs them off.
// ============================================================================
import { S } from './english_g1_lib.js';

const beats = (w, code, why) => [`How many beats do you clap for "${w}"?`, '1', ['2', code], ['3', code], why];

export const FAMILIES = [
  ...S('letters-a-h', 'LETTERS_A_H', { h: ['Say the word slowly. Listen to the first sound.', 'A letter has a name and a sound. We listen for the sound.'], ask: [
    ['Which word starts with the letter c?', 'cup', ['sun', 'LH_C_S'], ['sock', 'LH_C_S'], 'Cup starts with c. Sun starts with s.'],
    ['Which word starts with the letter d?', 'dog', ['ball', 'LH_B_D'], ['bag', 'LH_B_D'], 'Dog starts with d.'],
    ['Which word starts with the letter b?', 'bed', ['dog', 'LH_B_D'], ['duck', 'LH_B_D'], 'Bed starts with b.'],
    ['Which word starts with the letter e?', 'egg', ['ink', 'LH_E_I'], ['it', 'LH_E_I'], 'Egg starts with e.'],
    ['What sound does b make?', 'b, as at the start of ball', ['bee, its name', 'LH_NAME_FOR_SOUND'], ['d, as in dog', 'LH_B_D'], 'B says the sound at the start of ball.'],
    ['What sound does c make in "cat"?', 'k, as at the start of cup', ['see, its name', 'LH_NAME_FOR_SOUND'], ['s, as in sun', 'LH_C_S'], 'In cat, c says k.'],
  ], text: [
    ['Read: "Bob and Dad dig." Which word starts with b?', 'Bob', ['Dad', 'LH_B_D'], ['dig', 'LH_B_D'], 'Bob starts with b.'],
    ['Read: "Sam has a cup." Which word starts with the letter c?', 'cup', ['Sam', 'LH_C_S'], ['has', 'LH_C_S'], 'Cup starts with c.'],
    ['Read: "Iris ate an egg." Which word starts with the letter e?', 'egg', ['Iris', 'LH_E_I'], ['an', 'LH_E_I'], 'Egg starts with e.'],
    ['Read: "Ben, Bill and a dog." Which word starts with d?', 'dog', ['Ben', 'LH_B_D'], ['Bill', 'LH_B_D'], 'Dog starts with d.'],
    ['Read: "Cindy has a cat." Which word starts with the k sound?', 'cat', ['Cindy', 'LH_C_S'], ['has', 'LH_C_S'], 'Cat starts with the k sound. In Cindy, c says s.'],
    ['Read: "A bee sat on a bed." Which sound comes first in "bed"?', 'b, as in ball', ['bee, the name of b', 'LH_NAME_FOR_SOUND'], ['d, as in dog', 'LH_B_D'], 'Bed starts with the sound b.'],
  ] }),

  ...S('greetings', 'GREETINGS', { h: ['What time of day is it?', 'Morning, afternoon or evening. Greet elders with good morning, not hi.'], ask: [
    ['You meet your teacher at four in the afternoon. What do you say?', 'Good afternoon.', ['Good morning.', 'GR_TIME'], ['Hi!', 'GR_ELDER_HI'], 'Four o\'clock is the afternoon.'],
    ['The teacher says, "Good morning, Amina." What does Amina say?', 'Good morning, teacher.', ['Fine.', 'GR_REPLY_FINE'], ['Good night.', 'GR_NIGHT'], 'We answer good morning with good morning.'],
    ['Your uncle visits at eight in the evening. What do you say?', 'Good evening.', ['Good night.', 'GR_NIGHT'], ['Good morning.', 'GR_TIME'], 'We greet with good evening. Good night is for bed time.'],
    ['You meet the head teacher. What do you say?', 'Good morning, madam.', ['Hi!', 'GR_ELDER_HI'], ['Fine.', 'GR_REPLY_FINE'], 'Greet an elder politely.'],
    ['Grandma asks, "How are you?" What do you say?', 'I am fine, thank you.', ['Good morning.', 'GR_REPLY_FINE'], ['Hi!', 'GR_ELDER_HI'], 'How are you is answered with I am fine, thank you.'],
    ['You wake up and see Mama. What do you say?', 'Good morning, Mama.', ['Good evening, Mama.', 'GR_TIME'], ['Good night, Mama.', 'GR_NIGHT'], 'When we wake up it is morning.'],
  ], gap: [
    ['It is morning. "Good ___, teacher."', 'morning', ['evening', 'GR_TIME'], ['night', 'GR_NIGHT'], 'In the morning we say good morning.'],
    ['It is four in the afternoon. "Good ___, Baba."', 'afternoon', ['morning', 'GR_TIME'], ['night', 'GR_NIGHT'], 'Four o\'clock is the afternoon.'],
    ['It is seven in the evening. A visitor comes. "Good ___."', 'evening', ['night', 'GR_NIGHT'], ['morning', 'GR_TIME'], 'We greet a visitor in the evening with good evening.'],
    ['"How are you?" "I am ___, thank you."', 'fine', ['morning', 'GR_REPLY_FINE'], ['hi', 'GR_ELDER_HI'], 'We answer: I am fine, thank you.'],
    ['You go to bed. "Good ___, Mama."', 'night', ['morning', 'GR_TIME'], ['afternoon', 'GR_TIME'], 'Good night is for bed time.'],
  ] }),

  ...S('sounds-i-p', 'SOUNDS_I_P', { h: ['Say the word slowly. Listen to the sound.', 'Sheep has a long ee. Sit has a short i.'], ask: [
    ['Which word has the long ee sound, like sheep?', 'tree', ['tin', 'IP_SHEEP_SHIP'], ['sit', 'IP_SHEEP_SHIP'], 'Tree has the long ee sound.'],
    ['Which word has the sound in "sit"?', 'pin', ['kite', 'IP_I_NAME'], ['pie', 'IP_I_NAME'], 'Pin has the short i of sit.'],
    ['Which word has the sound in "big"?', 'six', ['five', 'IP_I_NAME'], ['nine', 'IP_I_NAME'], 'Six has the short i of big.'],
    ['Which word starts with m, like mat?', 'man', ['nap', 'IP_M_N'], ['net', 'IP_M_N'], 'Man starts with m.'],
    ['Which word starts with n, like nest?', 'nut', ['mat', 'IP_M_N'], ['milk', 'IP_M_N'], 'Nut starts with n.'],
    ['Which word starts with p, like pen?', 'pot', ['bag', 'IP_P_B'], ['bed', 'IP_P_B'], 'Pot starts with p.'],
  ], text: [
    ['Read: "Tim and Bill saw a sheep." Which word has the long ee sound?', 'sheep', ['Tim', 'IP_SHEEP_SHIP'], ['Bill', 'IP_SHEEP_SHIP'], 'Sheep has the long ee sound.'],
    ['Read: "Mike and Ivy have a pin." Which word has the sound in "sit"?', 'pin', ['Mike', 'IP_I_NAME'], ['Ivy', 'IP_I_NAME'], 'Pin has the short i.'],
    ['Read: "Nancy and Nick sat on a mat." Which word starts with m?', 'mat', ['Nancy', 'IP_M_N'], ['Nick', 'IP_M_N'], 'Mat starts with m.'],
    ['Read: "Ben and Bob have a pen." Which word starts with p?', 'pen', ['Ben', 'IP_P_B'], ['Bob', 'IP_P_B'], 'Pen starts with p.'],
    ['Read: "Mum and Mary have a net." Which word starts with n?', 'net', ['Mum', 'IP_M_N'], ['Mary', 'IP_M_N'], 'Net starts with n.'],
  ] }),

  ...S('letters-q-z', 'LETTERS_Q_Z', { h: ['Say the word slowly. Listen for the sound.', 'A letter has a name and a sound. V is not b. R is not l.'], ask: [
    ['Which word starts with v, like van?', 'vest', ['bus', 'QZ_V_B'], ['bat', 'QZ_V_B'], 'Vest starts with v.'],
    ['Which word starts with r, like rat?', 'red', ['leg', 'QZ_R_L'], ['lamp', 'QZ_R_L'], 'Red starts with r.'],
    ['Where do you hear the x sound in "box"?', 'at the end', ['at the start', 'QZ_X_START'], ['in the middle', 'QZ_X_START'], 'Box ends with the x sound.'],
    ['Which word ends with the x sound?', 'six', ['sun', 'QZ_X_START'], ['yam', 'QZ_X_START'], 'Six ends with x.'],
    ['What sound does v make?', 'v, as at the start of van', ['vee, its name', 'QZ_NAME_FOR_SOUND'], ['b, as in bus', 'QZ_V_B'], 'V says the sound at the start of van.'],
    ['What sound does t make?', 't, as at the start of tap', ['tee, its name', 'QZ_NAME_FOR_SOUND'], ['d, as in dog', 'QZ_NAME_FOR_SOUND'], 'T says the sound at the start of tap.'],
  ], text: [
    ['Read: "Ben and Betty have a van." Which word starts with v?', 'van', ['Ben', 'QZ_V_B'], ['Betty', 'QZ_V_B'], 'Van starts with v.'],
    ['Read: "Lucy and Leo saw a rat." Which word starts with r?', 'rat', ['Lucy', 'QZ_R_L'], ['Leo', 'QZ_R_L'], 'Rat starts with r.'],
    ['Read: "The fox sat in a box." Where is the x sound in "fox"?', 'at the end', ['at the start', 'QZ_X_START'], ['in the middle', 'QZ_X_START'], 'Fox ends with the x sound.'],
    ['Read: "We have a red van." What sound does r make in "red"?', 'r, as at the start of rat', ['ar, its name', 'QZ_NAME_FOR_SOUND'], ['l, as in leg', 'QZ_R_L'], 'R says the sound at the start of rat.'],
    ['Read: "Look at the yam." What sound does y make in "yam"?', 'y, as at the start of yes', ['wye, its name', 'QZ_NAME_FOR_SOUND'], ['j, as in jam', 'QZ_NAME_FOR_SOUND'], 'Y says the sound at the start of yes.'],
  ] }),

  ...S('sounds-s-l-i-p', 'SOUNDS_S_L_I_P', { h: ['Say the word slowly. Listen to the sound.', 'S is a hiss, sh is a hush. L is not r. Pin is not pen.'], ask: [
    ['Which word starts with s, like sun?', 'sit', ['shoe', 'SL_S_SH'], ['ship', 'SL_S_SH'], 'Sit starts with s.'],
    ['Which word starts with l, like leg?', 'lion', ['red', 'SL_L_R'], ['run', 'SL_L_R'], 'Lion starts with l.'],
    ['Which word has the sound in "pin"?', 'tin', ['ten', 'SL_PIN_PEN'], ['pen', 'SL_PIN_PEN'], 'Tin has the short i of pin.'],
    ['Which word has the same vowel as "sit"?', 'lip', ['leg', 'SL_PIN_PEN'], ['let', 'SL_PIN_PEN'], 'Lip has the short i of sit.'],
    ['Which word starts with p, like pot?', 'pig', ['big', 'SL_P_B'], ['bus', 'SL_P_B'], 'Pig starts with p.'],
  ], text: [
    ['Read: "Shiru and Shem have a sock." Which word starts with s?', 'sock', ['Shiru', 'SL_S_SH'], ['Shem', 'SL_S_SH'], 'Sock starts with s.'],
    ['Read: "Rose and Ray hurt a leg." Which word starts with l?', 'leg', ['Rose', 'SL_L_R'], ['Ray', 'SL_L_R'], 'Leg starts with l.'],
    ['Read: "Ken put the pin in the pen." Which word has the sound in "sit"?', 'pin', ['Ken', 'SL_PIN_PEN'], ['pen', 'SL_PIN_PEN'], 'Pin has the short i.'],
    ['Read: "Bob and Bea have a pot." Which word starts with p?', 'pot', ['Bob', 'SL_P_B'], ['Bea', 'SL_P_B'], 'Pot starts with p.'],
    ['Read: "Sam and Shiku are on the ship." Which word starts with s, not sh?', 'Sam', ['Shiku', 'SL_S_SH'], ['ship', 'SL_S_SH'], 'Sam starts with s.'],
  ] }),

  ...S('sounds-f-n-h-o', 'SOUNDS_F_N_H_O', { h: ['Say the word slowly. Listen to the sound.', 'F is not p. N is not m. Dog has a short o; door has a long or.'], ask: [
    ['Which word starts with f, like fan?', 'fish', ['pan', 'FH_F_P'], ['pot', 'FH_F_P'], 'Fish starts with f.'],
    ['Which word starts with n, like nose?', 'nut', ['mat', 'FH_N_M'], ['man', 'FH_N_M'], 'Nut starts with n.'],
    ['Which word has the sound in "door"?', 'ball', ['dog', 'FH_POT_PORT'], ['dot', 'FH_POT_PORT'], 'Ball has the long or of door.'],
    ['Which word has the same vowel as "fork"?', 'horse', ['hot', 'FH_POT_PORT'], ['fox', 'FH_POT_PORT'], 'Fork and horse have the long or.'],
    ['Which word has the sound in "hot"?', 'dog', ['home', 'FH_O_NAME'], ['nose', 'FH_O_NAME'], 'Dog has the short o of hot.'],
    ['Which word has the same vowel as "pot"?', 'top', ['toe', 'FH_O_NAME'], ['go', 'FH_O_NAME'], 'Pot and top have the short o.'],
  ], text: [
    ['Read: "Pat and Peter have a fan." Which word starts with f?', 'fan', ['Pat', 'FH_F_P'], ['Peter', 'FH_F_P'], 'Fan starts with f.'],
    ['Read: "Mary and Max have a net." Which word starts with n?', 'net', ['Mary', 'FH_N_M'], ['Max', 'FH_N_M'], 'Net starts with n.'],
    ['Read: "The dog and the doll are by the door." Which word has the sound in "ball"?', 'door', ['dog', 'FH_POT_PORT'], ['doll', 'FH_POT_PORT'], 'Door has the long or.'],
    ['Read: "Joe got a cone." Which word has the sound in "dog"?', 'got', ['Joe', 'FH_O_NAME'], ['cone', 'FH_O_NAME'], 'Got has the short o.'],
    ['Read: "Paul and Pam saw a fish." Which word starts with f?', 'fish', ['Paul', 'FH_F_P'], ['Pam', 'FH_F_P'], 'Fish starts with f.'],
  ] }),

  ...S('sounds-b-r-u-g', 'SOUNDS_B_R_U_G', { h: ['Say the word slowly. Listen to the sound.', 'B is not d. R is not l. The u in cup is short.'], ask: [
    ['Which word starts with b, like bed?', 'bag', ['dog', 'BG_B_D'], ['dish', 'BG_B_D'], 'Bag starts with b.'],
    ['Which word starts with r, like rat?', 'rain', ['lamp', 'BG_R_L'], ['leg', 'BG_R_L'], 'Rain starts with r.'],
    ['Which word has the sound in "cup"?', 'sun', ['cute', 'BG_U_NAME'], ['use', 'BG_U_NAME'], 'Sun has the short u of cup.'],
    ['Which word has the same vowel as "bus"?', 'mud', ['mule', 'BG_U_NAME'], ['tube', 'BG_U_NAME'], 'Bus and mud have the short u.'],
    ['Which word starts with g, like goat?', 'girl', ['coat', 'BG_G_K'], ['cat', 'BG_G_K'], 'Girl starts with g.'],
  ], text: [
    ['Read: "Dan and Dora have a bag." Which word starts with b?', 'bag', ['Dan', 'BG_B_D'], ['Dora', 'BG_B_D'], 'Bag starts with b.'],
    ['Read: "Lily and Leo have a red cup." Which word starts with r?', 'red', ['Lily', 'BG_R_L'], ['Leo', 'BG_R_L'], 'Red starts with r.'],
    ['Read: "The cute cub and the mule ran." Which word has the sound in "cup"?', 'cub', ['cute', 'BG_U_NAME'], ['mule', 'BG_U_NAME'], 'Cub has the short u.'],
    ['Read: "Kate and Carl have a goat." Which word starts with g?', 'goat', ['Kate', 'BG_G_K'], ['Carl', 'BG_G_K'], 'Goat starts with g.'],
    ['Read: "Lucy saw a rat by the lamp." Which word starts with r?', 'rat', ['Lucy', 'BG_R_L'], ['lamp', 'BG_R_L'], 'Rat starts with r.'],
  ] }),

  ...S('sounds-k-d-w', 'SOUNDS_K_D_W', { h: ['Say the word slowly. Listen to the first sound.', 'C and k can make the same sound. D is not t. W is not v.'], ask: [
    ['Which word starts with the k sound, like cap?', 'cat', ['gap', 'KD_K_G'], ['goat', 'KD_K_G'], 'Cat starts with the k sound.'],
    ['Which word starts with the same sound as "kite"?', 'cup', ['gum', 'KD_K_G'], ['go', 'KD_K_G'], 'Kite and cup start with the k sound.'],
    ['Which word starts with d, like doll?', 'door', ['top', 'KD_D_T'], ['tin', 'KD_D_T'], 'Door starts with d.'],
    ['Which word starts with w, like wet?', 'water', ['van', 'KD_W_V'], ['vest', 'KD_W_V'], 'Water starts with w.'],
    ['Do "cat" and "kite" start with the same sound?', 'yes', ['no', 'KD_C_K_DIFFERENT'], ['no, c and k differ', 'KD_C_K_DIFFERENT'], 'C and k both say k here.'],
  ], text: [
    ['Read: "Gary and Grace have a cap." Which word starts with the k sound?', 'cap', ['Gary', 'KD_K_G'], ['Grace', 'KD_K_G'], 'Cap starts with the k sound.'],
    ['Read: "Tom and Tina have a doll." Which word starts with d?', 'doll', ['Tom', 'KD_D_T'], ['Tina', 'KD_D_T'], 'Doll starts with d.'],
    ['Read: "Victor and Vera saw a window." Which word starts with w?', 'window', ['Victor', 'KD_W_V'], ['Vera', 'KD_W_V'], 'Window starts with w.'],
    ['Read: "Kim and Cate kick." How many words start with the k sound?', '3', ['1', 'KD_C_K_DIFFERENT'], ['2', 'KD_C_K_DIFFERENT'], 'Kim, Cate and kick all start with k.'],
    ['Read: "Tim and Tom saw Dad." Which word starts with d?', 'Dad', ['Tim', 'KD_D_T'], ['Tom', 'KD_D_T'], 'Dad starts with d.'],
  ] }),

  ...S('theme-words', 'THEME_WORDS', { h: ['Think about what the sentence means.', 'Choose the English word. Some words sound alike but mean other things.'], ask: [
    ['We see with our ...', 'eyes', ['ears', 'TW_SAME_GROUP'], ['macho', 'TW_HOME_WORD'], 'We see with our eyes.'],
    ['We hear with our ...', 'ears', ['eyes', 'TW_SAME_GROUP'], ['masikio', 'TW_HOME_WORD'], 'We hear with our ears.'],
    ['The person who leads our location is the ...', 'chief', ['mzee', 'TW_HOME_WORD'], ['chef', 'TW_SOUND_ALIKE'], 'The chief leads the location.'],
    ['A girl is holding a phone. What is she holding?', 'a phone', ['a girl', 'TW_PICTURE_NEAR'], ['a foam', 'TW_SOUND_ALIKE'], 'She is holding a phone.'],
    ['We wash our hands at the ...', 'tap', ['top', 'TW_SOUND_ALIKE'], ['bomba', 'TW_HOME_WORD'], 'Water comes from the tap.'],
    ['One and one make ...', 'two', ['too', 'TW_SOUND_ALIKE'], ['three', 'TW_SAME_GROUP'], 'One and one make two.'],
  ], gap: [
    ['Juma is my best ___.', 'friend', ['rafiki', 'TW_HOME_WORD'], ['fried', 'TW_SOUND_ALIKE'], 'A friend is someone we like.'],
    ['We walk on the side of the ___.', 'road', ['rod', 'TW_SOUND_ALIKE'], ['barabara', 'TW_HOME_WORD'], 'We walk on the side of the road.'],
    ['I ___ my food with my sister. I give her half.', 'share', ['chair', 'TW_SOUND_ALIKE'], ['eat', 'TW_SAME_GROUP'], 'To share is to give some to others.'],
    ['I smell with my ___.', 'nose', ['mouth', 'TW_SAME_GROUP'], ['pua', 'TW_HOME_WORD'], 'We smell with our nose.'],
    ['I have ___ hands.', 'two', ['too', 'TW_SOUND_ALIKE'], ['three', 'TW_SAME_GROUP'], 'We have two hands.'],
    ['Mama calls Baba on the ___.', 'phone', ['simu', 'TW_HOME_WORD'], ['bone', 'TW_SOUND_ALIKE'], 'We call on a phone.'],
  ] }),

  ...S('sounds-k-y-l-s', 'SOUNDS_K_J_L_S', { h: ['Say the word slowly. Listen to the first sound.', 'Y in yes is not j. L is not r. S is not z.'], ask: [
    ['Which word starts with y, like yes?', 'yam', ['jam', 'KJ_Y_J'], ['jug', 'KJ_Y_J'], 'Yam starts with y.'],
    ['Which word starts with the same sound as "yellow"?', 'young', ['jelly', 'KJ_Y_J'], ['June', 'KJ_Y_J'], 'Yellow and young start with y.'],
    ['What sound does y make in "yes"?', 'y, as at the start of yellow', ['wye, its name', 'KJ_Y_NAME'], ['j, as in jam', 'KJ_Y_J'], 'Y says the sound at the start of yellow.'],
    ['Which word starts with l, like lamp?', 'lion', ['ramp', 'KJ_L_R'], ['rain', 'KJ_L_R'], 'Lion starts with l.'],
    ['Which word starts with s, like sip?', 'sun', ['zip', 'KJ_S_Z'], ['zoo', 'KJ_S_Z'], 'Sun starts with s.'],
  ], text: [
    ['Read: "Jane and John ate a yam." Which word starts with y?', 'yam', ['Jane', 'KJ_Y_J'], ['John', 'KJ_Y_J'], 'Yam starts with y.'],
    ['Read: "Rose and Ruth have a lamp." Which word starts with l?', 'lamp', ['Rose', 'KJ_L_R'], ['Ruth', 'KJ_L_R'], 'Lamp starts with l.'],
    ['Read: "Zara and Zak have a sock." Which word starts with s?', 'sock', ['Zara', 'KJ_S_Z'], ['Zak', 'KJ_S_Z'], 'Sock starts with s.'],
    ['Read: "Yes, said Yusuf." What sound does y make in "Yusuf"?', 'y, as at the start of yes', ['wye, its name', 'KJ_Y_NAME'], ['j, as in jug', 'KJ_Y_J'], 'Y says the sound at the start of yes.'],
    ['Read: "Juma and Jane saw a yak." Which word starts with y?', 'yak', ['Juma', 'KJ_Y_J'], ['Jane', 'KJ_Y_J'], 'Yak starts with y.'],
  ] }),

  ...S('vowel-sounds', 'VOWEL_SOUNDS', { h: ['Say the word slowly. Listen to the vowel in the middle.', 'Long sounds are longer: school, tree, day. Boy has oi.'], ask: [
    ['Which word has the long oo sound, like school?', 'food', ['foot', 'VS_POOL_PULL'], ['book', 'VS_POOL_PULL'], 'Food has the long oo of school.'],
    ['Which word has the long ee sound, like tree?', 'seat', ['sit', 'VS_EE_I'], ['lip', 'VS_EE_I'], 'Seat has the long ee.'],
    ['Which word has the same vowel as "chief"?', 'sheep', ['ship', 'VS_EE_I'], ['chip', 'VS_EE_I'], 'Chief and sheep have the long ee.'],
    ['Which word has the same vowel as "boy"?', 'toy', ['top', 'VS_OI_O'], ['too', 'VS_OI_O'], 'Boy and toy have oi.'],
    ['Which word has the same vowel as "day"?', 'play', ['pen', 'VS_AY_E'], ['pet', 'VS_AY_E'], 'Day and play have the long a.'],
  ], text: [
    ['Read: "Put the book by the pool." Which word has the long oo sound?', 'pool', ['Put', 'VS_POOL_PULL'], ['book', 'VS_POOL_PULL'], 'Pool has the long oo.'],
    ['Read: "Tim and Liz sat on a seat." Which word has the long ee sound?', 'seat', ['Tim', 'VS_EE_I'], ['Liz', 'VS_EE_I'], 'Seat has the long ee.'],
    ['Read: "Tom the boy has a pot." Which word has the oi sound?', 'boy', ['Tom', 'VS_OI_O'], ['pot', 'VS_OI_O'], 'Boy has oi.'],
    ['Read: "Ben and Meg play." Which word rhymes with "day"?', 'play', ['Ben', 'VS_AY_E'], ['Meg', 'VS_AY_E'], 'Play has the long a.'],
    ['Read: "A cook took food." Which word has the long oo sound, like school?', 'food', ['cook', 'VS_POOL_PULL'], ['took', 'VS_POOL_PULL'], 'Food has the long oo.'],
  ] }),

  ...S('sh-ch-th', 'SH_CH_TH', { h: ['Say the word slowly. Listen to the first sound.', 'Sh is a hush. Ch starts with a stop. Th puts the tongue between the teeth.'], ask: [
    ['Which word starts with sh, like share?', 'shop', ['sock', 'SC_SH_S'], ['sun', 'SC_SH_S'], 'Shop starts with sh.'],
    ['Which word starts with ch, like chair?', 'chin', ['shin', 'SC_CH_SH'], ['shoe', 'SC_CH_SH'], 'Chin starts with ch.'],
    ['Which word starts with the same sound as "cheese"?', 'chalk', ['shark', 'SC_CH_SH'], ['sheep', 'SC_CH_SH'], 'Cheese and chalk start with ch.'],
    ['Which word starts with th, like thin?', 'thank', ['tank', 'SC_TH_T'], ['tin', 'SC_TH_T'], 'Thank starts with th.'],
    ['Which word starts with the same sound as "this"?', 'that', ['dad', 'SC_THV_D'], ['dog', 'SC_THV_D'], 'This and that start with th.'],
  ], text: [
    ['Read: "Sam and Sue have a shoe." Which word starts with sh?', 'shoe', ['Sam', 'SC_SH_S'], ['Sue', 'SC_SH_S'], 'Shoe starts with sh.'],
    ['Read: "Shem and Sheila sat on a chair." Which word starts with ch?', 'chair', ['Shem', 'SC_CH_SH'], ['Sheila', 'SC_CH_SH'], 'Chair starts with ch.'],
    ['Read: "Tom and Tina said thank you." Which word starts with th?', 'thank', ['Tom', 'SC_TH_T'], ['Tina', 'SC_TH_T'], 'Thank starts with th.'],
    ['Read: "Dan and Dora like this book." Which word starts with th?', 'this', ['Dan', 'SC_THV_D'], ['Dora', 'SC_THV_D'], 'This starts with th.'],
    ['Read: "Tim and Ted are thin." Which word starts with th?', 'thin', ['Tim', 'SC_TH_T'], ['Ted', 'SC_TH_T'], 'Thin starts with th.'],
  ] }),

  ...S('e-ee-air', 'E_EE_AIR', { h: ['Say the word slowly. Listen to the vowel.', 'Bed has a short e, see has a long ee, chair has air.'], ask: [
    ['Which word has the short e sound, like bed?', 'pen', ['bead', 'EA_BED_BEAD'], ['seed', 'EA_BED_BEAD'], 'Pen has the short e of bed.'],
    ['Which word has the long ee sound, like sleep?', 'feet', ['fit', 'EA_SHIP_SHEEP'], ['slip', 'EA_SHIP_SHEEP'], 'Feet has the long ee.'],
    ['Which word has the same sound as "chair"?', 'hair', ['hear', 'EA_HAIR_HEAR'], ['here', 'EA_HAIR_HEAR'], 'Chair and hair have air.'],
    beats('chair', 'EA_TWO_BEATS', 'Chair has one beat.'),
    beats('hair', 'EA_TWO_BEATS', 'Hair has one beat.'),
  ], text: [
    ['Read: "Pete and Jean have a pen." Which word has the sound in "bed"?', 'pen', ['Pete', 'EA_BED_BEAD'], ['Jean', 'EA_BED_BEAD'], 'Pen has the short e.'],
    ['Read: "Tim will sleep." Which word has the long ee sound?', 'sleep', ['Tim', 'EA_SHIP_SHEEP'], ['will', 'EA_SHIP_SHEEP'], 'Sleep has the long ee.'],
    ['Read: "We hear a bear near." Which word has the same sound as "chair"?', 'bear', ['hear', 'EA_HAIR_HEAR'], ['near', 'EA_HAIR_HEAR'], 'Bear has the air sound.'],
    ['Read: "Mama sat on a chair." How many beats in "chair"?', '1', ['2', 'EA_TWO_BEATS'], ['3', 'EA_TWO_BEATS'], 'Chair has one beat.'],
    ['Read: "Lee met Pete." Which word has the sound in "bed"?', 'met', ['Lee', 'EA_BED_BEAD'], ['Pete', 'EA_BED_BEAD'], 'Met has the short e.'],
  ] }),

  ...S('oo-ay', 'OO_AY', { h: ['Say the word slowly. Listen to the vowel.', 'Book has a short oo. Game has a long a.'], ask: [
    ['Which word has the sound in "book"?', 'foot', ['food', 'OA_BOOK_BOOT'], ['boot', 'OA_BOOK_BOOT'], 'Foot has the short oo of book.'],
    ['Which word has the sound in "put"?', 'look', ['cut', 'OA_OO_U'], ['cup', 'OA_OO_U'], 'Look has the short oo of put.'],
    ['Which word has the long a sound, like game?', 'cake', ['cat', 'OA_AY_A'], ['cap', 'OA_AY_A'], 'Cake has the long a.'],
    ['Which word has the same vowel as "play"?', 'late', ['let', 'OA_AY_E'], ['leg', 'OA_AY_E'], 'Play and late have the long a.'],
    ['Which word has the same vowel as "take"?', 'name', ['nap', 'OA_AY_A'], ['net', 'OA_AY_E'], 'Take and name have the long a.'],
  ], text: [
    ['Read: "Bruce the cook ate food." Which word has the sound in "book"?', 'cook', ['Bruce', 'OA_BOOK_BOOT'], ['food', 'OA_BOOK_BOOT'], 'Cook has the short oo.'],
    ['Read: "Put the cup by the bus." Which word has the sound in "book"?', 'Put', ['cup', 'OA_OO_U'], ['bus', 'OA_OO_U'], 'Put has the short oo.'],
    ['Read: "Pam has a cake." Which word has the long a sound?', 'cake', ['Pam', 'OA_AY_A'], ['has', 'OA_AY_A'], 'Cake has the long a.'],
    ['Read: "Ted and Ben came." Which word has the long a sound?', 'came', ['Ted', 'OA_AY_E'], ['Ben', 'OA_AY_E'], 'Came has the long a.'],
    ['Read: "Look at the moon and the spoon." Which word has the sound in "book"?', 'Look', ['moon', 'OA_BOOK_BOOT'], ['spoon', 'OA_BOOK_BOOT'], 'Look has the short oo.'],
  ] }),

  ...S('j-s-ng', 'J_S_NG', { h: ['Say the word slowly. Listen to the sounds.', 'J is not y. Ng at the end has no hard g. S is not sh.'], ask: [
    ['Which word starts with j, like jug?', 'jam', ['yam', 'JS_J_Y'], ['yes', 'JS_J_Y'], 'Jam starts with j.'],
    ['Which word has the j sound, like orange?', 'jump', ['yellow', 'JS_J_Y'], ['young', 'JS_J_Y'], 'Jump has the j sound.'],
    ['Which word ends with ng, like sing?', 'ring', ['win', 'JS_NG_N'], ['pin', 'JS_NG_N'], 'Ring ends with ng.'],
    ['In "sing", do you hear a g at the end?', 'no', ['yes', 'JS_NG_G'], ['yes, a hard g', 'JS_NG_G'], 'Sing ends with ng. There is no hard g.'],
    ['Which word starts with s, like six?', 'sun', ['shoe', 'JS_S_SH'], ['shop', 'JS_S_SH'], 'Sun starts with s.'],
  ], text: [
    ['Read: "Yusuf and Yvonne have a jug." Which word starts with j?', 'jug', ['Yusuf', 'JS_J_Y'], ['Yvonne', 'JS_J_Y'], 'Jug starts with j.'],
    ['Read: "Ben can sing." Which word ends with ng?', 'sing', ['Ben', 'JS_NG_N'], ['can', 'JS_NG_N'], 'Sing ends with ng.'],
    ['Read: "Six shells and a fish." Which word starts with s?', 'Six', ['shells', 'JS_S_SH'], ['fish', 'JS_S_SH'], 'Six starts with s.'],
    ['Read: "Bring the bag to Ben." Which word ends with ng?', 'Bring', ['bag', 'JS_NG_G'], ['Ben', 'JS_NG_N'], 'Bring ends with ng.'],
    ['Read: "Yes, Yona can jump." Which word starts with j?', 'jump', ['Yes', 'JS_J_Y'], ['Yona', 'JS_J_Y'], 'Jump starts with j.'],
  ] }),

  ...S('l-s-r', 'L_S_R', { h: ['Say the word slowly. Listen to the first sound.', 'L and r sound close: light, right. S is not sh.'], ask: [
    ['Which word starts with l, like light?', 'lamp', ['right', 'LR_L_R'], ['rope', 'LR_L_R'], 'Lamp starts with l.'],
    ['Which word starts with r, like rain?', 'red', ['lane', 'LR_R_L'], ['leg', 'LR_R_L'], 'Red starts with r.'],
    ['Which word starts with s, like save?', 'sit', ['shave', 'LR_S_SH'], ['shoe', 'LR_S_SH'], 'Sit starts with s.'],
    beats('bus', 'LR_END_VOWEL', 'Bus has one beat. There is no sound after the s.'),
    beats('gas', 'LR_END_VOWEL', 'Gas has one beat. There is no sound after the s.'),
  ], text: [
    ['Read: "Rita and Ray saw a light." Which word starts with l?', 'light', ['Rita', 'LR_L_R'], ['Ray', 'LR_L_R'], 'Light starts with l.'],
    ['Read: "Lucy and Lily saw the rain." Which word starts with r?', 'rain', ['Lucy', 'LR_R_L'], ['Lily', 'LR_R_L'], 'Rain starts with r.'],
    ['Read: "Shiku and Shem save water." Which word starts with s?', 'save', ['Shiku', 'LR_S_SH'], ['Shem', 'LR_S_SH'], 'Save starts with s.'],
    ['Read: "We got on the bus." How many beats in "bus"?', '1', ['2', 'LR_END_VOWEL'], ['3', 'LR_END_VOWEL'], 'Bus has one beat.'],
    ['Read: "Ruth and Ron turn off the light." Which word starts with l?', 'light', ['Ruth', 'LR_L_R'], ['Ron', 'LR_L_R'], 'Light starts with l.'],
  ] }),
];
