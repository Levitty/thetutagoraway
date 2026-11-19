// ============================================================================
// ENGLISH GRADE 1, C: READING AND WRITING (posture, capital and small letters, letters in words, building and spelling short
// words, b and d, capitals and full stops, question marks, predicting, answering on a short text, talking about a picture,
// filling gaps, new words, word order). DRAFT families, written offline, no model call. Texts are one short original sentence.
// Questions that name a picture describe it in words until HOREB has picture items. Every wrong answer names the library
// misconception it reveals (curriculum/english/g1.json). All reviewed:false until a Kenyan English teacher signs them off.
// ============================================================================
import { S } from './english_g1_lib.js';

export const FAMILIES = [
  ...S('reading-posture', 'READING_POSTURE', { h: ['Think of a child reading well at a desk.', 'Sit up, feet on the floor, the book the right way up, in good light.'], ask: [
    ['Which child is sitting well to read?', 'sitting up, feet on the floor', ['head down on the desk', 'RP_SLOUCH'], ['lying on the floor', 'RP_SLOUCH'], 'We sit up with our feet on the floor.'],
    ['How far from your eyes should the book be?', 'about elbow to hand', ['touching your nose', 'RP_TOO_CLOSE'], ['very close to your eyes', 'RP_TOO_CLOSE'], 'The book is about as far as from the elbow to the hand.'],
    ['Which book is the right way up?', 'the one with the people standing up', ['the one with the people upside down', 'RP_UPSIDE'], ['the one with the back cover in front', 'RP_UPSIDE'], 'People in the pictures stand up when the book is right.'],
    ['Where is the best place to read?', 'near the window, in good light', ['in the dark corner of the room', 'RP_DARK'], ['under the table in the dark', 'RP_DARK'], 'We read in good light.'],
    ['Where should the book be when you read at a desk?', 'on the desk in front of you', ['up against your nose', 'RP_TOO_CLOSE'], ['upside down on the desk', 'RP_UPSIDE'], 'The book sits on the desk in front of us.'],
  ], text: [
    ['Juma reads with his head on the desk. What is wrong?', 'He should sit up.', ['Nothing is wrong.', 'RP_SLOUCH'], ['He needs a darker room.', 'RP_DARK'], 'We sit up to read.'],
    ['Amina holds the book against her nose. What is wrong?', 'The book is too close.', ['Nothing is wrong.', 'RP_TOO_CLOSE'], ['She should lie down.', 'RP_SLOUCH'], 'The book should not touch the nose.'],
    ["Otieno's book has the pictures upside down. What is wrong?", 'The book is upside down.', ['Nothing is wrong.', 'RP_UPSIDE'], ['He needs more light.', 'RP_DARK'], 'He should turn the book the right way up.'],
    ['Neema reads in a dark corner. What is wrong?', 'She needs more light.', ['Nothing is wrong.', 'RP_DARK'], ['The book is too far.', 'RP_TOO_CLOSE'], 'We read in good light.'],
    ['Kip reads lying on his tummy on the floor. What should he do?', 'Sit up at a desk.', ['Stay on the floor.', 'RP_SLOUCH'], ['Hold the book closer.', 'RP_TOO_CLOSE'], 'We sit up at a desk to read.'],
  ] }),

  ...S('writing-posture', 'WRITING_POSTURE', { h: ['Think of a child writing well at a desk.', 'Sit up, hold the pencil with the thumb and two fingers, hold the book with the other hand.'], ask: [
    ['Which child is ready to write?', 'sitting up, feet on the floor', ['lying over the desk', 'WP_SLOUCH'], ['face on the book', 'WP_FACE_ON_BOOK'], 'We sit up with our feet on the floor.'],
    ['How do we hold a pencil?', 'with the thumb and two fingers', ['tight in a closed fist', 'WP_FIST'], ['with all five fingers round it', 'WP_FIST'], 'The pencil sits between the thumb and two fingers.'],
    ['What does your other hand do when you write?', 'holds the book still', ['stays on my lap', 'WP_NO_HOLD'], ['holds my head up', 'WP_SLOUCH'], 'The other hand holds the book still.'],
    ['How close should your eyes be to the book?', 'about a ruler away', ['touching the page', 'WP_FACE_ON_BOOK'], ['as close as I can', 'WP_FACE_ON_BOOK'], 'Our eyes stay about a ruler away.'],
    ['Where should the book be when you write?', 'straight in front of you', ['on your lap', 'WP_SLOUCH'], ['under your face', 'WP_FACE_ON_BOOK'], 'The book is straight in front of us.'],
  ], text: [
    ['Juma lies over the desk to write. What should he do?', 'Sit up.', ['Keep lying down.', 'WP_SLOUCH'], ['Hold the pencil in a fist.', 'WP_FIST'], 'We sit up to write.'],
    ['Amina holds her pencil in a fist. What should she do?', 'Use thumb and two fingers.', ['Keep the fist.', 'WP_FIST'], ['Put her face on the book.', 'WP_FACE_ON_BOOK'], 'The pencil sits between the thumb and two fingers.'],
    ["Otieno's book slides when he writes. What should he do?", 'Hold the book with his other hand.', ['Keep his other hand on his lap.', 'WP_NO_HOLD'], ['Write with his face on the book.', 'WP_FACE_ON_BOOK'], 'The other hand holds the book still.'],
    ['Neema writes with her nose on the page. What should she do?', 'Sit back a little.', ['Keep her nose on the page.', 'WP_FACE_ON_BOOK'], ['Lie over the desk.', 'WP_SLOUCH'], 'Our eyes stay about a ruler away.'],
    ['Kip writes with his book on his lap. What should he do?', 'Put the book on the desk.', ['Keep it on his lap.', 'WP_SLOUCH'], ['Hold the pencil in a fist.', 'WP_FIST'], 'The book goes on the desk in front of us.'],
  ] }),

  ...S('capital-small', 'CAPITAL_SMALL_LETTERS', { h: ['A capital letter and a small letter can be the same letter.', 'Look carefully at b and d, p and q.'], ask: [
    ['Which small letter goes with A?', 'a', ['b', 'CS_NOT_PAIRS'], ['d', 'CS_NOT_PAIRS'], 'A and a are the same letter.'],
    ['Which small letter goes with B?', 'b', ['d', 'CS_B_D'], ['p', 'CS_B_D'], 'B and b are the same letter.'],
    ['Which small letter goes with D?', 'd', ['b', 'CS_B_D'], ['p', 'CS_B_D'], 'D and d are the same letter.'],
    ['Which small letter goes with Q?', 'q', ['p', 'CS_P_Q'], ['g', 'CS_P_Q'], 'Q and q are the same letter.'],
    ['Which small letter goes with G?', 'g', ['q', 'CS_NOT_PAIRS'], ['j', 'CS_NOT_PAIRS'], 'G and g are the same letter.'],
    ['Which capital letter goes with p?', 'P', ['Q', 'CS_P_Q'], ['B', 'CS_B_D'], 'P and p are the same letter.'],
  ], text: [
    ['Look at the name "Ali". Which letter is a capital?', 'A', ['l', 'CS_BIG_SMALL'], ['i', 'CS_BIG_SMALL'], 'A is the capital. l is tall, but it is a small letter.'],
    ['Look at the name "Bob". Which two letters are the same letter?', 'B and b', ['B and o', 'CS_NOT_PAIRS'], ['o and b', 'CS_NOT_PAIRS'], 'B and b are the same letter.'],
    ['Look at the word "Dad". Which letter is the small letter of D?', 'd', ['a', 'CS_NOT_PAIRS'], ['b', 'CS_B_D'], 'd is the small letter of D.'],
    ['Look at the name "Pip". Which two letters are the same letter?', 'P and p', ['P and i', 'CS_NOT_PAIRS'], ['p and q', 'CS_P_Q'], 'P and p are the same letter.'],
    ['Look at the name "Emma". Which letter is a capital?', 'E', ['m', 'CS_BIG_SMALL'], ['a', 'CS_BIG_SMALL'], 'E is the capital.'],
  ] }),

  ...S('formed-letters', 'FORMED_LETTERS', { h: ['Look at the shape of the letter.', 'b and d face different ways. a and o are closed. Short letters stay short.'], ask: [
    ['Which is the letter b?', 'b', ['d', 'FL_B_D'], ['p', 'FL_B_D'], 'b has its tummy on the right.'],
    ['Which is the letter d?', 'd', ['b', 'FL_B_D'], ['q', 'FL_B_D'], 'd has its tummy on the left.'],
    ['An s is written facing the wrong way. Is it right?', 'No.', ['Yes.', 'FL_BACKWARDS'], ['Yes, if it is big.', 'FL_SIZE'], 'A letter must face the right way.'],
    ['How tall is a small a?', 'short, like o', ['as tall as l', 'FL_SIZE'], ['as tall as h', 'FL_SIZE'], 'a is a short letter.'],
    ['An a is written open at the top, like a u. Is it right?', 'No.', ['Yes.', 'FL_OPEN'], ['Yes, if it is neat.', 'FL_OPEN'], 'a is closed at the top.'],
    ['How is the letter o written?', 'closed all round', ['open at the top', 'FL_OPEN'], ['as tall as l', 'FL_SIZE'], 'o is a closed circle.'],
  ], text: [
    ['Juma wrote his name with a backwards J. What should he do?', 'turn the J the right way', ['leave it as it is', 'FL_BACKWARDS'], ['make it taller', 'FL_SIZE'], 'Letters must face the right way.'],
    ['Amina wrote "dad" as "bab". What is wrong?', 'she wrote b for d', ['nothing is wrong', 'FL_B_D'], ['the a is too tall', 'FL_SIZE'], 'Dad has d at the start and end.'],
    ['Otieno wrote an a as tall as an h. What is wrong?', 'the a is too tall', ['nothing is wrong', 'FL_SIZE'], ['the a is backwards', 'FL_BACKWARDS'], 'a is a short letter.'],
    ['Neema wrote her o open at the top. What should she do?', 'close the o', ['leave it open', 'FL_OPEN'], ['make it taller', 'FL_SIZE'], 'o is closed all round.'],
    ['Kip wrote "bed" as "deb". What is wrong?', 'b and d are swapped', ['nothing is wrong', 'FL_B_D'], ['the e is too tall', 'FL_SIZE'], 'Bed starts with b and ends with d.'],
  ] }),

  ...S('letter-in-word', 'LETTER_IN_WORD', { h: ['Look at every letter: the start, the middle and the end.', 'A capital is the same letter as its small letter.'], ask: [
    ['Does "ham" have an m?', 'yes, at the end', ['no', 'LW_FIRST'], ['yes, at the start', 'LW_FIRST'], 'Ham ends with m.'],
    ['Does "cat" have a t?', 'yes, at the end', ['no', 'LW_FIRST'], ['yes, at the start', 'LW_FIRST'], 'Cat ends with t.'],
    ['How many a\'s are in "Amina"?', '2', ['1', 'LW_CAPITAL'], ['3', 'LW_CAPITAL'], 'A at the start and a at the end: two.'],
    ['How many t\'s are in "Tito"?', '2', ['1', 'LW_CAPITAL'], ['3', 'LW_CAPITAL'], 'T at the start and t in the middle: two.'],
    ['In "man", where is the m?', 'at the start', ['at the end', 'LW_M_N'], ['in the middle', 'LW_M_N'], 'Man starts with m and ends with n.'],
    ['In "bed", where is the b?', 'at the start', ['at the end', 'LW_B_D'], ['in the middle', 'LW_B_D'], 'Bed starts with b and ends with d.'],
  ], text: [
    ['Which word has the letter m in it: ham, hen or nap?', 'ham', ['hen', 'LW_M_N'], ['nap', 'LW_M_N'], 'Ham has m at the end.'],
    ['Which word has the letter b in it: tub, mud or dog?', 'tub', ['mud', 'LW_B_D'], ['dog', 'LW_B_D'], 'Tub has b at the end.'],
    ['Which word has a t at the end: mat, tap or top?', 'mat', ['tap', 'LW_FIRST'], ['top', 'LW_FIRST'], 'Mat ends with t.'],
    ['Which name has the letter a in it: Ali, Tom or Ken?', 'Ali', ['Tom', 'LW_CAPITAL'], ['Ken', 'LW_CAPITAL'], 'Ali starts with a capital A.'],
    ['Which word has an n at the end: pen, net or ham?', 'pen', ['net', 'LW_FIRST'], ['ham', 'LW_M_N'], 'Pen ends with n.'],
  ] }),

  ...S('build-words', 'BUILD_WORDS', { h: ['Say the word slowly, one sound at a time.', 'Put one letter for each sound, in order.'], typed: true, ask: [
    ['Put the letters in order to make "mat": t, a, m', 'mat', ['tam', 'BW_ORDER'], ['met', 'BW_A_E'], 'm-a-t: mat.'],
    ['Which letter is missing? m _ t (a mat to sit on)', 'a', ['e', 'BW_A_E'], ['no letter', 'BW_NO_VOWEL'], 'm-a-t needs a.'],
    ['Which is the word "tea"?', 'tea', ['teaa', 'BW_EXTRA'], ['te', 'BW_NO_VOWEL'], 'Tea is t-e-a.'],
    ['Put the letters in order to make "cup": p, u, c', 'cup', ['puc', 'BW_ORDER'], ['cp', 'BW_NO_VOWEL'], 'c-u-p: cup.'],
    ['Which letter is missing? b _ d (we sleep on it)', 'e', ['a', 'BW_A_E'], ['no letter', 'BW_NO_VOWEL'], 'b-e-d needs e.'],
    ['Which is the word "hen"?', 'hen', ['henn', 'BW_EXTRA'], ['han', 'BW_A_E'], 'Hen is h-e-n.'],
  ], gap: [
    ['The cat sat on the ___. (m, a, t)', 'mat', ['tam', 'BW_ORDER'], ['mt', 'BW_NO_VOWEL'], 'm-a-t: mat.'],
    ['I drink ___. (t, e, a)', 'tea', ['tae', 'BW_ORDER'], ['teaa', 'BW_EXTRA'], 't-e-a: tea.'],
    ['A ___ lays eggs. (h, e, n)', 'hen', ['neh', 'BW_ORDER'], ['hn', 'BW_NO_VOWEL'], 'h-e-n: hen.'],
    ['I drink from a ___. (c, u, p)', 'cup', ['puc', 'BW_ORDER'], ['cp', 'BW_NO_VOWEL'], 'c-u-p: cup.'],
    ['The ___ is hot. (s, u, n)', 'sun', ['nus', 'BW_ORDER'], ['sn', 'BW_NO_VOWEL'], 's-u-n: sun.'],
    ['I have a red ___. (b, a, g)', 'bag', ['gab', 'BW_ORDER'], ['beg', 'BW_A_E'], 'b-a-g: bag.'],
  ] }),

  ...S('letter-sound', 'MATCH_LETTER_SOUND', { h: ['Say the word slowly. What is the first sound?', 'Match the sound, not the letter name.'], ask: [
    ['Which letter makes the first sound in "sun"?', 's', ['c', 'ML_NAME'], ['z', 'ML_NAME'], 'Sun starts with the s sound.'],
    ['Which letter makes the first sound in "it"?', 'i', ['e', 'ML_I_E'], ['y', 'ML_I_E'], 'It starts with the short i.'],
    ['Which letter makes the first sound in "egg"?', 'e', ['i', 'ML_I_E'], ['a', 'ML_I_E'], 'Egg starts with the short e.'],
    ['Which letter makes the first sound in "pot"?', 'p', ['b', 'ML_P_B'], ['d', 'ML_P_B'], 'Pot starts with p.'],
    ['Which letter makes the first sound in "pin"?', 'p', ['b', 'ML_P_B'], ['q', 'ML_P_B'], 'Pin starts with p.'],
    ['Which letter makes the first sound in "leg"?', 'l', ['r', 'ML_L_R'], ['w', 'ML_L_R'], 'Leg starts with l.'],
  ], text: [
    ['Read: "Lulu has a red pen." The word "red" starts with which letter?', 'r', ['l', 'ML_L_R'], ['d', 'ML_L_R'], 'Red starts with r.'],
    ['Read: "Ivy is in bed." The word "in" starts with which letter?', 'i', ['e', 'ML_I_E'], ['y', 'ML_I_E'], 'In starts with i.'],
    ['Read: "Ben has a pot." The word "pot" starts with which letter?', 'p', ['b', 'ML_P_B'], ['t', 'ML_P_B'], 'Pot starts with p.'],
    ['Read: "Cindy sat in the sun." The word "sun" starts with which letter?', 's', ['c', 'ML_NAME'], ['z', 'ML_NAME'], 'Sun starts with s.'],
    ['Read: "Rose has a lamp." The word "lamp" starts with which letter?', 'l', ['r', 'ML_L_R'], ['m', 'ML_L_R'], 'Lamp starts with l.'],
  ] }),

  ...S('spell-cvc', 'SPELL_CVC', { h: ['Say the word slowly. Write a letter for each sound.', 'Every short word has a vowel in the middle: a, e, i, o or u.'], typed: true, ask: [
    ['Which is the right spelling of the animal that barks?', 'dog', ['dogi', 'SV_END_VOWEL'], ['dg', 'SV_NO_VOWEL'], 'd-o-g: dog.'],
    ['Which is the right spelling of the thing we sleep on?', 'bed', ['bd', 'SV_NO_VOWEL'], ['bad', 'SV_A_E'], 'b-e-d: bed.'],
    ['Which is the right spelling of the word "you"?', 'you', ['u', 'SV_LETTER_NAME'], ['yu', 'SV_LETTER_NAME'], 'You is y-o-u.'],
    ['Which is the right spelling of a nut we eat?', 'nut', ['nt', 'SV_NO_VOWEL'], ['nuti', 'SV_END_VOWEL'], 'n-u-t: nut.'],
    ['Which is the right spelling of the mat by the door?', 'rug', ['rugi', 'SV_END_VOWEL'], ['reg', 'SV_A_E'], 'r-u-g: rug.'],
  ], gap: [
    ['I sleep in a ___.', 'bed', ['bd', 'SV_NO_VOWEL'], ['bad', 'SV_A_E'], 'Bed: b-e-d.'],
    ['I carry a ___ to school.', 'bag', ['beg', 'SV_A_E'], ['bg', 'SV_NO_VOWEL'], 'Bag: b-a-g.'],
    ['The ___ barks.', 'dog', ['dogi', 'SV_END_VOWEL'], ['dg', 'SV_NO_VOWEL'], 'Dog: d-o-g.'],
    ['Thank ___, Mama.', 'you', ['u', 'SV_LETTER_NAME'], ['yu', 'SV_LETTER_NAME'], 'You: y-o-u.'],
    ['A ___ cools the room.', 'fan', ['fen', 'SV_A_E'], ['fani', 'SV_END_VOWEL'], 'Fan: f-a-n.'],
    ['A ___ lays eggs.', 'hen', ['han', 'SV_A_E'], ['heni', 'SV_END_VOWEL'], 'Hen: h-e-n.'],
    ['I sit at my ___.', 'desk', ['dsk', 'SV_NO_VOWEL'], ['deski', 'SV_END_VOWEL'], 'Desk: d-e-s-k.'],
  ] }),

  ...S('b-d-letters', 'B_D_LETTERS', { h: ['Look at which way the letter faces.', 'b and d face different ways. p and q hang down. u is a cup, n is a hill.'], typed: true, ask: [
    ['The animal that barks is a ...', 'dog', ['bog', 'BD_B_D'], ['dob', 'BD_B_D'], 'Dog starts and ends with d and g.'],
    ['The thing we write with is a ...', 'pen', ['qen', 'BD_P_Q'], ['ben', 'BD_B_D'], 'Pen starts with p.'],
    ['The opposite of down is ...', 'up', ['np', 'BD_U_N'], ['uq', 'BD_P_Q'], 'Up starts with u.'],
    ['We sleep in a ...', 'bed', ['deb', 'BD_B_D'], ['ded', 'BD_B_D'], 'Bed starts with b and ends with d.'],
    ['An animal with a beard that eats grass is a ...', 'goat', ['qoat', 'BD_G_Q'], ['doat', 'BD_B_D'], 'Goat starts with g.'],
  ], gap: [
    ['The ___ barks.', 'dog', ['bog', 'BD_B_D'], ['dob', 'BD_B_D'], 'Dog starts with d.'],
    ['I write with a ___.', 'pen', ['qen', 'BD_P_Q'], ['ben', 'BD_B_D'], 'Pen starts with p.'],
    ['Look ___ at the sky.', 'up', ['np', 'BD_U_N'], ['uq', 'BD_P_Q'], 'Up starts with u.'],
    ['A ___ eats grass.', 'goat', ['qoat', 'BD_G_Q'], ['doat', 'BD_B_D'], 'Goat starts with g.'],
    ['I have a red ___.', 'bag', ['dag', 'BD_B_D'], ['baq', 'BD_G_Q'], 'Bag starts with b and ends with g.'],
    ['The fish is in the ___.', 'net', ['uet', 'BD_U_N'], ['ent', 'BD_U_N'], 'Net starts with n.'],
    ['The ___ is the wife of the king.', 'queen', ['pueen', 'BD_P_Q'], ['gueen', 'BD_G_Q'], 'Queen starts with q.'],
  ] }),

  ...S('capitals-stop', 'CAPITALS_FULL_STOP', { h: ['A sentence starts with a capital letter.', 'A sentence ends with a full stop.'], ask: [
    ['Which sentence about running is written right?', 'I can run.', ['I can run', 'CF_NO_STOP'], ['i can run.', 'CF_SMALL_START'], 'A capital at the start and a full stop at the end.'],
    ['Which sentence about my dog is written right?', 'My dog is big.', ['my dog is big.', 'CF_SMALL_START'], ['My Dog Is Big.', 'CF_CAPS_ALL'], 'Only the first word needs a capital.'],
    ['A sentence goes on to the next line. Where does the full stop go?', 'at the end of the sentence', ['at the end of each line', 'CF_LINE_END'], ['at the end of the first line', 'CF_LINE_END'], 'The full stop goes where the sentence ends.'],
    ['Which sentence about the cat is written right?', 'The cat is black.', ['The Cat Is Black.', 'CF_CAPS_ALL'], ['The cat is black', 'CF_NO_STOP'], 'One capital at the start and a full stop at the end.'],
    ['Which sentence about Mama is written right?', 'Mama is at home.', ['mama is at home.', 'CF_SMALL_START'], ['Mama is at home', 'CF_NO_STOP'], 'A capital at the start and a full stop at the end.'],
    ['What goes at the end of a sentence?', 'a full stop', ['a capital letter', 'CF_SMALL_START'], ['nothing', 'CF_NO_STOP'], 'A sentence ends with a full stop.'],
  ], text: [
    ['Which word in "we play ball." needs a capital letter?', 'we', ['play', 'CF_CAPS_ALL'], ['ball', 'CF_CAPS_ALL'], 'We starts the sentence.'],
    ['Which word in "the sun is hot." needs a capital letter?', 'the', ['sun', 'CF_CAPS_ALL'], ['hot', 'CF_CAPS_ALL'], 'The starts the sentence.'],
    ['Which word in "my friend is Ali." needs a capital letter?', 'my', ['friend', 'CF_CAPS_ALL'], ['is', 'CF_CAPS_ALL'], 'My starts the sentence.'],
    ['What is missing in "I like milk"?', 'a full stop', ['a capital letter', 'CF_SMALL_START'], ['nothing', 'CF_NO_STOP'], 'The sentence needs a full stop.'],
    ['What is missing in "my bag is red."?', 'a capital at the start', ['a full stop', 'CF_NO_STOP'], ['nothing', 'CF_SMALL_START'], 'My needs a capital M.'],
  ] }),

  ...S('question-mark', 'QUESTION_MARK', { h: ['Does the sentence ask something?', 'A question starts with a capital and ends with ?.'], ask: [
    ['Which mark goes at the end? "Can you swim"', '?', ['.', 'QM_FULL_STOP'], ['!', 'QM_FULL_STOP'], 'It asks something: ?'],
    ['Which mark goes at the end? "I can swim"', '.', ['?', 'QM_STATEMENT'], ['!', 'QM_STATEMENT'], 'It tells something: a full stop.'],
    ['Which mark goes at the end? "Where is Mama"', '?', ['.', 'QM_FULL_STOP'], ['!', 'QM_FULL_STOP'], 'It asks something: ?'],
    ['Which mark goes at the end? "My name is Ali"', '.', ['?', 'QM_STATEMENT'], ['!', 'QM_STATEMENT'], 'It tells something: a full stop.'],
    ['Which mark goes at the end? "Is it raining"', '?', ['.', 'QM_FULL_STOP'], ['!', 'QM_FULL_STOP'], 'It asks something: ?'],
  ], text: [
    ['Which question about going out is written right?', 'May I go out?', ['may I go out?', 'QM_NO_CAPITAL'], ['May I go out.', 'QM_FULL_STOP'], 'A capital at the start and ? at the end.'],
    ['Which question about the cat is written right?', 'Is the cat black?', ['is the cat black?', 'QM_NO_CAPITAL'], ['Is the cat black.', 'QM_FULL_STOP'], 'A capital at the start and ? at the end.'],
    ['Which sentence about my bag is written right?', 'My bag is red.', ['My bag is red?', 'QM_STATEMENT'], ['my bag is red?', 'QM_NO_CAPITAL'], 'It tells something, so it ends with a full stop.'],
    ['Which question about Juma is written right?', 'Where is Juma?', ['where is Juma?', 'QM_NO_CAPITAL'], ['Where is Juma.', 'QM_FULL_STOP'], 'A capital at the start and ? at the end.'],
    ['Which question about water is written right?', 'Can I have water?', ['can I have water?', 'QM_NO_CAPITAL'], ['Can I have water.', 'QM_FULL_STOP'], 'A capital at the start and ? at the end.'],
  ] }),

  ...S('predict', 'PREDICT', { h: ['Look at the title and the picture.', 'Guess what will happen next. A good guess uses a clue.'], ask: [
    ['The story is called "The Big Rain". The picture shows dark clouds. What will happen?', 'It will rain.', ['There are clouds.', 'PR_DESCRIBE'], ['A cow will dance.', 'PR_NO_CLUE'], 'Dark clouds bring rain.'],
    ['The story is called "My New Phone". What is it about?', 'a phone', ['a cow', 'PR_NO_CLUE'], ['a bus', 'PR_NO_CLUE'], 'The title says phone.'],
    ['The story is called "The Lost Ball". The picture shows a boy looking under a bed. What will happen?', 'He will find the ball.', ['There is a bed.', 'PR_DESCRIBE'], ['He will eat lunch.', 'PR_NO_CLUE'], 'He is looking for his ball.'],
    ['What do you think the story "Our Chief" is about?', 'a chief', ['I do not know.', 'PR_AFRAID'], ['a fish', 'PR_NO_CLUE'], 'The title says chief.'],
    ["What do you think the story \"Grandma's Hens\" is about?", 'hens', ['I do not know.', 'PR_AFRAID'], ['a car', 'PR_NO_CLUE'], 'The title says hens.'],
  ], text: [
    ['Read: "The boy dropped his cup." What will happen next?', 'The cup will break.', ['The boy dropped his cup.', 'PR_ALREADY'], ['The cup will fly.', 'PR_NO_CLUE'], 'A dropped cup can break.'],
    ['Read: "Mama lit the fire." What will happen next?', 'She will cook.', ['Mama lit the fire.', 'PR_ALREADY'], ['She will swim.', 'PR_NO_CLUE'], 'We light a fire to cook.'],
    ['Read: "The hen sat on her eggs." What will happen next?', 'Chicks will hatch.', ['The hen sat on her eggs.', 'PR_ALREADY'], ['I do not know.', 'PR_AFRAID'], 'Chicks come out of the eggs.'],
    ['Read: "Ali kicked the ball hard." What will happen next?', 'The ball will go far.', ['Ali kicked the ball.', 'PR_ALREADY'], ['I do not know.', 'PR_AFRAID'], 'A hard kick sends the ball far.'],
    ['Read: "Dark clouds came." What will happen next?', 'It will rain.', ['Dark clouds came.', 'PR_ALREADY'], ['A lion will sing.', 'PR_NO_CLUE'], 'Dark clouds bring rain.'],
  ] }),

  ...S('answer-questions', 'ANSWER_QUESTIONS', { h: ['Find the answer in the words.', 'Who asks for a person, what for a thing, where for a place. A feeling can be shown by what someone does.'], ask: [
    ['Baba smiled and clapped. How did Baba feel?', 'happy', ['It does not say.', 'AQ_NOT_SAID'], ['Yes.', 'AQ_YES'], 'Smiling and clapping show he was happy.'],
    ['The baby cried and cried. How did the baby feel?', 'sad', ['It does not say.', 'AQ_NOT_SAID'], ['Yes.', 'AQ_YES'], 'Crying shows the baby was sad.'],
    ['The dog is in the house. Where is the dog?', 'in the house', ['the dog', 'AQ_WRONG_WORD'], ['in our garden', 'AQ_OWN_LIFE'], 'Where asks for a place: in the house.'],
    ['Wanjiru has a blue cup. What does Wanjiru have?', 'a blue cup', ['Yes.', 'AQ_YES'], ['a red cup, like mine', 'AQ_OWN_LIFE'], 'She has a blue cup.'],
    ['Kip jumped up and down after he won. How did Kip feel?', 'happy', ['It does not say.', 'AQ_NOT_SAID'], ['Kip', 'AQ_WRONG_WORD'], 'Jumping after a win shows he was happy.'],
  ], text: [
    ['Read: "Tom has a red ball." What colour is the ball?', 'red', ['blue, like mine', 'AQ_OWN_LIFE'], ['Yes.', 'AQ_YES'], 'The text says red.'],
    ['Read: "The cat is under the bed." Where is the cat?', 'under the bed', ['the cat', 'AQ_WRONG_WORD'], ['Yes.', 'AQ_YES'], 'Where asks for a place: under the bed.'],
    ['Read: "Ali has a dog." What does Ali have?', 'a dog', ['Yes.', 'AQ_YES'], ['a cat, like me', 'AQ_OWN_LIFE'], 'The text says a dog.'],
    ['Read: "Amina cried." How did Amina feel?', 'sad', ['It does not say.', 'AQ_NOT_SAID'], ['Yes.', 'AQ_YES'], 'Crying shows she was sad.'],
    ['Read: "Juma laughed." How did Juma feel?', 'happy', ['It does not say.', 'AQ_NOT_SAID'], ['Yes.', 'AQ_YES'], 'Laughing shows he was happy.'],
    ['Read: "Mama is at the market." Who is at the market?', 'Mama', ['the market', 'AQ_WRONG_WORD'], ['Yes.', 'AQ_YES'], 'Who asks for a person: Mama.'],
  ] }),

  ...S('picture-talk', 'PICTURE_TALK', { h: ['Say what the whole picture shows.', 'Who is in it, and what are they doing?'], ask: [
    ['A picture shows a chief talking to people. What is it about?', 'The chief is talking to people.', ['The chief has a hat.', 'PT_ONE_THING'], ['We went to Mombasa by bus.', 'PT_OWN_STORY'], 'Say what is happening in the picture.'],
    ['A picture shows children sharing food. What is happening?', 'The children are sharing food.', ['There is a plate of food.', 'PT_ONE_THING'], ['My uncle has a big red car.', 'PT_OWN_STORY'], 'Say what the children are doing.'],
    ['A picture shows a girl laughing. What is she doing?', 'laughing', ['crying', 'PT_WRONG_ACTION'], ['sleeping', 'PT_WRONG_ACTION'], 'The girl is laughing.'],
    ['A picture shows a market. What place is it in English?', 'a market', ['soko', 'PT_HOME_WORD'], ['a school', 'PT_WRONG_ACTION'], 'In English it is a market.'],
    ['A picture shows a boy kicking a ball. What is he doing?', 'kicking a ball', ['a ball', 'PT_ONE_THING'], ['throwing a ball', 'PT_WRONG_ACTION'], 'He is kicking the ball.'],
    ['A picture shows a mother cooking. What is happening?', 'Mama is cooking.', ['a pot', 'PT_ONE_THING'], ['Mama is sleeping.', 'PT_WRONG_ACTION'], 'Mama is cooking.'],
  ], text: [
    ['Which sentence fits a drawing of a man reading under a tree?', 'A man is reading under a tree.', ['A man is sleeping under a tree.', 'PT_WRONG_ACTION'], ['There is a tree.', 'PT_ONE_THING'], 'He is reading.'],
    ['Which sentence fits a drawing of two girls skipping?', 'Two girls are skipping.', ['Two girls are crying.', 'PT_WRONG_ACTION'], ['I like to swim.', 'PT_OWN_STORY'], 'The girls are skipping.'],
    ['In a drawing there is a dog. What is its English name?', 'a dog', ['mbwa', 'PT_HOME_WORD'], ['a cat', 'PT_WRONG_ACTION'], 'In English it is a dog.'],
    ['Which sentence fits a drawing of a woman selling fruit?', 'A woman is selling fruit.', ['There are mangoes.', 'PT_ONE_THING'], ['We ate rice at home.', 'PT_OWN_STORY'], 'She is selling fruit.'],
    ['Which sentence fits a drawing of a boy washing his hands?', 'A boy is washing his hands.', ['A boy is eating his lunch.', 'PT_WRONG_ACTION'], ['There is soap.', 'PT_ONE_THING'], 'He is washing his hands.'],
  ] }),

  ...S('fill-gaps', 'FILL_GAPS', { h: ['Read the whole sentence first.', 'The word must make sense and fit: a cat, two cats.'], typed: true, ask: [
    ['Pick the one that makes sense: "I sleep on a ..." (bed, red, beds)', 'bed', ['red', 'FG_SOUND_ALIKE'], ['beds', 'FG_A_PLURAL'], 'We sleep on a bed.'],
    ['Pick the one that makes sense: "The ... sings." (bird, sing, word)', 'bird', ['sing', 'FG_WRONG_KIND'], ['word', 'FG_SOUND_ALIKE'], 'A bird sings.'],
    ['Pick the one that makes sense: "I eat with a ..." (spoon, run, spoons)', 'spoon', ['run', 'FG_WRONG_KIND'], ['spoons', 'FG_A_PLURAL'], 'We eat with a spoon.'],
    ['Pick the one that makes sense: "We ... in the river." (eat, swim, swing)', 'swim', ['eat', 'FG_FIRST'], ['swing', 'FG_SOUND_ALIKE'], 'We swim in a river.'],
    ['Pick the one that makes sense: "Juma has a ..." (pens, pen, pin)', 'pen', ['pens', 'FG_A_PLURAL'], ['pin', 'FG_SOUND_ALIKE'], 'After a, one pen.'],
  ], gap: [
    ['I drink tea from a ___.', 'cup', ['cap', 'FG_SOUND_ALIKE'], ['run', 'FG_WRONG_KIND'], 'We drink from a cup.'],
    ['The ___ is big.', 'dog', ['run', 'FG_WRONG_KIND'], ['dig', 'FG_SOUND_ALIKE'], 'A dog can be big.'],
    ['We ___ to school.', 'walk', ['eat', 'FG_FIRST'], ['wall', 'FG_SOUND_ALIKE'], 'We walk to school.'],
    ['I have a ___.', 'cat', ['cats', 'FG_A_PLURAL'], ['sit', 'FG_WRONG_KIND'], 'After a, one cat.'],
    ['We live in ___ together.', 'peace', ['piece', 'FG_SOUND_ALIKE'], ['jump', 'FG_WRONG_KIND'], 'We live in peace.'],
    ['I wear a ___ on my head.', 'hat', ['hats', 'FG_A_PLURAL'], ['hot', 'FG_SOUND_ALIKE'], 'We wear a hat on the head.'],
  ] }),

  ...S('word-context', 'WORD_FROM_CONTEXT', { h: ['Read the words around the new word.', 'Ask: what does it mean here?'], ask: [
    ['"The big cat roared." Which word could take the place of big?', 'large', ['bag', 'WC_LOOKS_LIKE'], ['I do not know.', 'WC_GIVE_UP'], 'Big means large.'],
    ['"Please shut the door." Which word could take the place of shut?', 'close', ['shout', 'WC_LOOKS_LIKE'], ['I do not know.', 'WC_GIVE_UP'], 'Shut means close.'],
    ['The picture shows a sleeping girl. The words say: "The girl is glad." What does glad mean?', 'happy', ['sleepy', 'WC_PICTURE_ONLY'], ['glass', 'WC_LOOKS_LIKE'], 'Glad means happy.'],
    ['"We swam in the sea." What is the sea?', 'a lot of salty water', ['to look', 'WC_USUAL_MEANING'], ['I do not know.', 'WC_GIVE_UP'], 'We swim in the sea: salty water.'],
    ['"The tiny ant is on the leaf." Which words could take the place of tiny?', 'very small', ['tidy', 'WC_LOOKS_LIKE'], ['I do not know.', 'WC_GIVE_UP'], 'Tiny means very small.'],
  ], text: [
    ['Read: "The baby is in the cot." What is a cot?', 'a small bed for a baby', ['a cat', 'WC_LOOKS_LIKE'], ['I do not know.', 'WC_GIVE_UP'], 'A baby sleeps in a cot.'],
    ['Read: "The hen sat on her nest." What is a nest?', "a bird's home", ['I do not know.', 'WC_GIVE_UP'], ['a net', 'WC_LOOKS_LIKE'], 'A hen sits on a nest.'],
    ['Read: "The boy turned the tap off." What does off mean here?', 'not running', ['water', 'WC_PICTURE_ONLY'], ['of', 'WC_LOOKS_LIKE'], 'The water stops: not running.'],
    ['Read: "The bat hung in the cave at night." What is a bat here?', 'an animal that flies', ['a stick to hit a ball', 'WC_USUAL_MEANING'], ['a bag', 'WC_LOOKS_LIKE'], 'A bat in a cave is an animal.'],
    ['Read: "Mama put the milk in a jug." What is a jug?', 'a pot for pouring', ['a bug', 'WC_LOOKS_LIKE'], ['I do not know.', 'WC_GIVE_UP'], 'We pour milk from a jug.'],
  ] }),

  ...S('word-order', 'WORD_ORDER', { h: ['Find the word with the capital letter. It comes first.', 'Who does it comes before what they do. Red comes before ball.'], ask: [
    ['Put the words in order: ball / I / a / have', 'I have a ball.', ['ball I a have', 'WO_AS_GIVEN'], ['Have I a ball.', 'WO_VERB_FIRST'], 'I has the capital, so it comes first.'],
    ['Put the words in order: a / tree / tall / see / I', 'I see a tall tree.', ['I see a tree tall.', 'WO_ADJ_AFTER'], ['a tree tall see I', 'WO_AS_GIVEN'], 'Tall comes before tree.'],
    ['Put the words in order: run / We / fast', 'We run fast.', ['run We fast', 'WO_CAPITAL'], ['Run we fast.', 'WO_VERB_FIRST'], 'We has the capital, so it comes first.'],
    ['Put the words in order: sings / Mama', 'Mama sings.', ['Sings Mama.', 'WO_VERB_FIRST'], ['sings Mama', 'WO_AS_GIVEN'], 'Mama does the singing.'],
    ['Put the words in order: dog / The / barks', 'The dog barks.', ['dog The barks', 'WO_CAPITAL'], ['Barks the dog.', 'WO_VERB_FIRST'], 'The has the capital.'],
    ['Put the words in order: red / a / has / Ali / cup', 'Ali has a red cup.', ['Ali has a cup red.', 'WO_ADJ_AFTER'], ['red a has Ali cup', 'WO_AS_GIVEN'], 'Red comes before cup.'],
  ], text: [
    ['Which word comes first? sleeps / The / baby', 'The', ['sleeps', 'WO_VERB_FIRST'], ['baby', 'WO_CAPITAL'], 'The has the capital letter.'],
    ['Which word comes first? jumps / Kip / high', 'Kip', ['jumps', 'WO_VERB_FIRST'], ['high', 'WO_AS_GIVEN'], 'Kip does the jumping.'],
    ['Which word comes first? like / I / milk', 'I', ['like', 'WO_VERB_FIRST'], ['milk', 'WO_AS_GIVEN'], 'I has the capital letter.'],
    ['Which word comes first? big / a / We / have / goat', 'We', ['big', 'WO_ADJ_AFTER'], ['have', 'WO_VERB_FIRST'], 'We has the capital letter.'],
    ['Which word comes first? eat / We / rice', 'We', ['eat', 'WO_VERB_FIRST'], ['rice', 'WO_AS_GIVEN'], 'We has the capital letter.'],
  ] }),
];
