// ============================================================================
// GRADE 3 CREATIVE ACTIVITIES: the knowledge a tapped answer can honestly check (pushing and pulling, colour mixing, regular
// and irregular shapes, sound durations, random repeat prints, collage, paper weaving, toys by assemblage, string
// instruments, beads, the first stanza of the Kenya National Anthem and its occasions, water dangers and water safety).
// The doing (painting, singing, moving, making) is marked by the teacher with the KICD rubric. Skills left without
// families because they are movement or listening (skipping, galloping, rolls and balances, melody variation, performance
// directions, rounds) are listed in docs/qa/creativeactivities-g3-non-question-outcomes-2026-11-19.md. The anthem lines are
// in Kiswahili and are for a native speaker to check. Written offline on 19 Nov 2026; every family stays reviewed:false
// until a teacher signs it off (creativeactivities_g3_signed.js).
// ============================================================================
import { C, w, F } from './creativeactivities_g3_lib.js';

const pp = w('M_CAC3_PP_'), cm = w('M_CAC3_CM_'), sp = w('M_CAC3_SP_'), sd = w('M_CAC3_SD_'), rr = w('M_CAC3_RR_'), co = w('M_CAC3_CO_'), wv = w('M_CAC3_WV_');
const ta = w('M_CAC3_TA_'), si = w('M_CAC3_SI_'), bd = w('M_CAC3_BD_'), na = w('M_CAC3_NA_'), wd = w('M_CAC3_WD_'), ws = w('M_CAC3_WS_');

export const FAMILIES = [
  // ---------------------------------------------------------------- PUSHING AND PULLING
  F('push.sort', 'CREATI.PUSHING_AND_PULLING.PUSH_PULL', 'direct', 1, 'push or pull', ['A push moves a thing away from you.', 'A pull brings a thing towards you.'], [
    C('Bringing a bucket up from a well is a...', 'Pull', 'The bucket comes towards you, so it is a pull.', pp('Push', 'TOWARDS_PUSH'), pp('Neither', 'TOWARDS_PUSH')),
    C('Moving a wheelbarrow along in front of you is a...', 'Push', 'The wheelbarrow moves away from your body.', pp('Pull, it goes forward', 'WHEELBARROW'), pp('Neither', 'WHEELBARROW')),
    C('Is tug of war a pushing or a pulling game?', 'Pulling', 'Each team pulls the rope towards itself.', pp('Pushing', 'TUG_PUSH'), pp('Both, mostly pushing', 'TUG_PUSH')),
    C('What is the safe way to win a pulling game?', 'Pull steadily, without jerking', 'A sudden jerk can make players fall.', pp('Jerk the rope suddenly', 'JERK_SAFE'), pp('Let go at once', 'JERK_SAFE')),
    C('Opening a door away from you is a...', 'Push', 'The door moves away from you.', pp('Pull', 'TOWARDS_PUSH'), pp('Pull, because it moves', 'WHEELBARROW')),
  ]),
  F('push.game', 'CREATI.PUSHING_AND_PULLING.PUSH_PULL', 'word', 2, 'pushing and pulling in games', ['Ask: does it move towards you or away from you?', 'Keep your space and move smoothly.'], [
    C('Grade 3 plays tug of war on sports day. Kamau calls it a pushing game. What is it?', 'A pulling game', 'The teams pull the rope.', pp('A pushing game', 'TUG_PUSH'), pp('A running game', 'TUG_PUSH')),
    C('Wanjiru fetches water and draws the rope up from the well. Is she pushing?', 'No, she is pulling', 'The rope comes towards her.', pp('Yes, pushing', 'TOWARDS_PUSH'), pp('Yes, it goes up', 'TOWARDS_PUSH')),
    C('Otieno moves the wheelbarrow of manure to the garden. He says he pulls it. What does he do?', 'He pushes it', 'It moves away from him.', pp('He pulls it', 'WHEELBARROW'), pp('He lifts it', 'WHEELBARROW')),
    C('In a rope game, Achieng wants to jerk the rope hard to make the others fall. What should she do?', 'Pull steadily', 'Jerking can hurt players.', pp('Jerk hard', 'JERK_SAFE'), pp('Jerk, then let go', 'JERK_SAFE')),
    C('Kip and Musa sit back to back and press against each other. What are they doing?', 'Pushing', 'They press away from themselves.', pp('Pulling', 'TOWARDS_PUSH'), pp('Pulling the rope', 'TUG_PUSH')),
  ]),

  // ---------------------------------------------------------------- COLOUR MIXING
  F('colour.mix', 'CREATI.DRAWING_AND_PAINTING.COLOUR_MIXING', 'direct', 1, 'which colour do two make', ['Red and yellow make orange. Blue and yellow make green.', 'Red and blue make purple.'], [
    C('Blue and yellow make...', 'Green', 'Blue and yellow mix to green.', cm('Brown', 'BLUE_YELLOW'), cm('Purple', 'BLUE_YELLOW')),
    C('Red and yellow make...', 'Orange', 'Red and yellow mix to orange.', cm('Pink', 'RED_YELLOW_PINK'), cm('Brown', 'MORE_COLOURS')),
    C('Red and blue make...', 'Purple', 'Red and blue mix to purple.', cm('Green', 'BLUE_YELLOW'), cm('Orange', 'RED_YELLOW_PINK')),
    C('What happens if you mix many colours together?', 'It turns muddy and dark', 'Many colours mixed make a dull, dark colour.', cm('It gets brighter', 'MORE_COLOURS'), cm('It turns pink', 'RED_YELLOW_PINK')),
    C('For blow painting, what kind of paint works best?', 'A drop of thin, runny paint', 'Thin paint runs when you blow through a straw.', cm('A thick lump of paint', 'BLOW_HARD'), cm('Dry paint', 'BLOW_HARD')),
  ], 'a'),
  F('colour.story', 'CREATI.DRAWING_AND_PAINTING.COLOUR_MIXING', 'word', 2, 'mixing colours to paint', ['Name the two colours, then the colour they make.', 'Thin paint for blowing and spraying.'], [
    C('Neema wants green leaves but has only blue and yellow paint. What can she do?', 'Mix blue and yellow', 'Blue and yellow make green.', cm('Mix blue and red', 'BLUE_YELLOW'), cm('She cannot make green', 'BLUE_YELLOW')),
    C('Juma mixes red and yellow and expects pink. What will he get?', 'Orange', 'Red and yellow make orange.', cm('Pink', 'RED_YELLOW_PINK'), cm('Purple', 'BLUE_YELLOW')),
    C('Kevin mixes every colour in his tray to get a bright sky. What will happen?', 'It will look muddy', 'Mixing many colours makes a dark, dull colour.', cm('It will be bright', 'MORE_COLOURS'), cm('It will be blue', 'MORE_COLOURS')),
    C('Mumbi puts a thick blob of paint on the paper and blows with a straw. Nothing moves. Why?', 'The paint is too thick', 'Blowing works with a drop of thin paint.', cm('She blew too softly', 'BLOW_HARD'), cm('Straws do not work', 'BLOW_HARD')),
    C('Kip wants a purple flower. Which two colours should he mix?', 'Red and blue', 'Red and blue make purple.', cm('Red and yellow', 'RED_YELLOW_PINK'), cm('Blue and yellow', 'BLUE_YELLOW')),
  ], 'a'),

  // ---------------------------------------------------------------- REGULAR AND IRREGULAR SHAPES
  F('shapes.kind', 'CREATI.DRAWING_AND_PAINTING.SHAPES_PICTURE', 'direct', 1, 'regular or irregular', ['Regular shapes: circle, square, triangle, rectangle.', 'Irregular shapes have no fixed form: a leaf, a cloud, a stone.'], [
    C('Is a leaf a regular or an irregular shape?', 'Irregular', 'A leaf has no fixed form.', sp('Regular, it has a name', 'LEAF_REGULAR'), sp('A circle', 'CLOUD_CIRCLE')),
    C('A square stands on one corner. Is it still a square?', 'Yes', 'Turning a square does not change it.', sp('No, it is a new shape', 'TILTED_SQUARE'), sp('No, it is a triangle', 'TILTED_SQUARE')),
    C('A shape has four sides: two long and two short. What is it?', 'A rectangle', 'A square has four equal sides.', sp('A square', 'RECT_SQUARE'), sp('Any four sides is a square', 'RECT_SQUARE')),
    C('How should a cloud be drawn?', 'As an irregular shape', 'Clouds have no fixed shape.', sp('As a perfect circle', 'CLOUD_CIRCLE'), sp('As a square', 'LEAF_REGULAR')),
    C('Which is a regular shape?', 'A triangle', 'A triangle is a regular shape.', sp('A stone', 'LEAF_REGULAR'), sp('A puddle', 'CLOUD_CIRCLE')),
  ], 'c'),
  F('shapes.picture', 'CREATI.DRAWING_AND_PAINTING.SHAPES_PICTURE', 'word', 2, 'shapes in a picture', ['Look for shapes with a fixed form.', 'Nature is full of irregular shapes.'], [
    C('Wambui draws a house: a square wall, a triangle roof and a tree. Which part is irregular?', 'The tree', 'Trees have no fixed shape.', sp('The square wall', 'LEAF_REGULAR'), sp('The triangle roof', 'LEAF_REGULAR')),
    C('Ali turns his square paper so a corner points up. He says it is not a square now. Is he right?', 'No, it is still a square', 'A turned square is a square.', sp('Yes', 'TILTED_SQUARE'), sp('Yes, it is a diamond only', 'TILTED_SQUARE')),
    C('Faith calls her long door shape a square. What is it?', 'A rectangle', 'Two long sides and two short sides make a rectangle.', sp('A square', 'RECT_SQUARE'), sp('A circle', 'RECT_SQUARE')),
    C('Kioko draws every stone as a circle. What should he do?', 'Draw stones in irregular shapes', 'Stones have many irregular shapes.', sp('Keep using circles', 'CLOUD_CIRCLE'), sp('Use squares', 'CLOUD_CIRCLE')),
    C('Moraa says a mango leaf is regular because it has a name. What is true?', 'It is irregular', 'Having a name does not make a shape regular.', sp('It is regular', 'LEAF_REGULAR'), sp('It is a triangle', 'LEAF_REGULAR')),
  ], 'c'),

  // ---------------------------------------------------------------- SOUND DURATION (FRENCH RHYTHM NAMES)
  F('duration.names', 'CREATI.RHYTHM_AND_PATTERN_MAKIN.SOUND_DURATION', 'direct', 1, 'how long each sound lasts', ['Taa is one beat. Taa-aa is two beats. Taa-aa-aa-aa is four beats.', 'Ta-te is two short sounds in one beat.'], [
    C('How many beats does taa-aa last?', 'Two', 'Taa-aa is held for two beats.', sd('One', 'TATE_LONG'), sd('Four', 'TAAAA_TWO')),
    C('How many beats does taa-aa-aa-aa last?', 'Four', 'Taa-aa-aa-aa is held for four beats.', sd('Two', 'TAAAA_TWO'), sd('Three', 'TAAAA_TWO')),
    C('Ta-te has two short sounds. How long is it altogether?', 'One beat', 'Ta-te fits two short sounds in one beat.', sd('Two beats', 'TATE_LONG'), sd('Longer than taa', 'TATE_LONG')),
    C('Is a loud sound always a long sound?', 'No', 'Loud is about volume, long is about time.', sd('Yes, loud is long', 'LOUD_LONG'), sd('Yes, always', 'LOUD_LONG')),
    C('How many claps for the word "Ke-nya"?', 'Two claps', 'One clap for each part of the word.', sd('One clap', 'WORD_RHYTHM'), sd('Five claps', 'WORD_RHYTHM')),
  ], 'a'),
  F('duration.song', 'CREATI.RHYTHM_AND_PATTERN_MAKIN.SOUND_DURATION', 'word', 2, 'long and short sounds in a song', ['Count the beats a sound is held.', 'Clap each part (syllable) of a word.'], [
    C('Juma says ta-te is longer than taa because it has two parts. What is true?', 'Both last one beat', 'Ta-te is two short sounds inside one beat.', sd('Ta-te is longer', 'TATE_LONG'), sd('Taa has two beats', 'TATE_LONG')),
    C('The class holds the word "sun" for four beats. Which rhythm name fits?', 'Taa-aa-aa-aa', 'Four beats is taa-aa-aa-aa.', sd('Taa-aa', 'TAAAA_TWO'), sd('Ta-te', 'TATE_LONG')),
    C('Wekesa shouts one note. He says it is long because it is loud. What is true?', 'Loud is not the same as long', 'How long a sound lasts is not how loud it is.', sd('Loud means long', 'LOUD_LONG'), sd('It is long', 'LOUD_LONG')),
    C('Achieng claps once for "Ma-li-ndi". How many claps should she give?', 'Three', 'Ma-li-ndi has three parts.', sd('One, it is one word', 'WORD_RHYTHM'), sd('Seven, one per letter', 'WORD_RHYTHM')),
    C('A song holds a note for two beats. What is its rhythm name?', 'Taa-aa', 'Two beats is taa-aa.', sd('Taa-aa-aa-aa', 'TAAAA_TWO'), sd('Ta-te', 'TATE_LONG')),
  ], 'a'),

  // ---------------------------------------------------------------- RANDOM REPEAT PATTERN
  F('repeat.what', 'CREATI.RHYTHM_AND_PATTERN_MAKIN.RANDOM_REPEAT', 'direct', 1, 'what a random repeat pattern is', ['The same print, many times, placed anywhere.', 'Found objects like leaves and bottle tops make good prints.'], [
    C('In a random repeat pattern, where do the prints go?', 'Anywhere on the paper', 'Random means not in straight rows.', rr('Only in straight rows', 'ROWS'), rr('Only in one corner', 'ROWS')),
    C('What makes it a repeat pattern?', 'The same print again and again', 'A repeat uses the same object many times.', rr('A new object for each print', 'DIFFERENT'), rr('No print at all', 'DIFFERENT')),
    C('What must you do before pressing a leaf on paper?', 'Put paint on it', 'A dry object leaves no print.', rr('Press it dry', 'DRY_PRINT'), rr('Wash it and press wet with water', 'DRY_PRINT')),
    C('Which can be used for printing?', 'A bottle top', 'Found objects make good prints.', rr('Only bought stamps', 'FOUND'), rr('Only shop blocks', 'FOUND')),
    C('Which is a random repeat pattern?', 'One leaf printed all over the paper', 'The same leaf, placed anywhere.', rr('Different objects in a row', 'DIFFERENT'), rr('Leaves in neat rows only', 'ROWS')),
  ], 'd'),
  F('repeat.story', 'CREATI.RHYTHM_AND_PATTERN_MAKIN.RANDOM_REPEAT', 'word', 2, 'printing a pattern', ['Same object, paint on it, placed anywhere.', 'Look around for things to print with.'], [
    C('Wanjiru prints her potato in neat rows. Her teacher asked for a random repeat. What should she change?', 'Place the prints anywhere', 'Random prints are not in rows.', rr('Keep the rows', 'ROWS'), rr('Use a ruler', 'ROWS')),
    C('Otieno prints a leaf, then a stone, then a stick, all different. Is it a repeat pattern?', 'No, a repeat uses the same print', 'A repeat pattern repeats one object.', rr('Yes', 'DIFFERENT'), rr('Yes, any prints count', 'DIFFERENT')),
    C('Kip presses a dry bottle top on paper and nothing shows. What did he forget?', 'Paint on the bottle top', 'A dry object leaves no print.', rr('To press harder', 'DRY_PRINT'), rr('Nothing', 'DRY_PRINT')),
    C('Neema says she cannot print because she has no shop stamps. What can she use?', 'A leaf or a cut potato', 'Found objects make good prints.', rr('Nothing', 'FOUND'), rr('Only bought stamps', 'FOUND')),
    C('Musa prints one star shape many times all over his card. What has he made?', 'A random repeat pattern', 'The same print placed anywhere.', rr('Not a pattern, no rows', 'ROWS'), rr('A collage', 'DIFFERENT')),
  ], 'd'),

  // ---------------------------------------------------------------- COLLAGE
  F('collage.what', 'CREATI.COLLAGE.COLLAGE', 'direct', 1, 'what a collage is', ['A collage is pieces of different materials pasted on a surface.', 'Clean and dry the materials first.'], [
    C('What is a collage?', 'A picture made by pasting pieces', 'A collage pastes materials onto a surface.', co('A coloured drawing', 'DRAWING'), co('A painting', 'DRAWING')),
    C('How many kinds of material can a collage use?', 'Many kinds', 'Paper, cloth, seeds and leaves can all go together.', co('Only one kind', 'ONE_MATERIAL'), co('Only paper', 'ONE_MATERIAL')),
    C('What should you do with leaves before pasting them?', 'Clean and dry them', 'Wet, dirty leaves rot and spoil the collage.', co('Paste them wet from the ground', 'WET_LEAVES'), co('Paste them muddy', 'WET_LEAVES')),
    C('What can you use to stick pieces if there is no shop glue?', 'Flour or cassava paste', 'Paste from flour or cassava works.', co('Nothing, you need glue', 'GLUE_ONLY'), co('Water only', 'GLUE_ONLY')),
    C('Which is a collage material?', 'Feathers', 'Feathers, seeds and cloth make collages.', co('Only crayons', 'DRAWING'), co('Only one colour of paper', 'ONE_MATERIAL')),
  ], 'a'),
  F('collage.story', 'CREATI.COLLAGE.COLLAGE', 'word', 2, 'preparing a collage', ['Collect, clean, dry, cut, sort, then paste.', 'Mix materials for a rich collage.'], [
    C('Achieng colours a picture with crayons and calls it a collage. What is it?', 'A drawing', 'A collage is made by pasting pieces.', co('A collage', 'DRAWING'), co('A mosaic', 'ONE_MATERIAL')),
    C('Baraka picks wet leaves from the ground and pastes them at once. What should he have done?', 'Cleaned and dried them', 'Prepare leaves before pasting.', co('Nothing', 'WET_LEAVES'), co('Added more water', 'WET_LEAVES')),
    C('Wanza has no glue. Her grandmother cooks a little flour and water. Can Wanza use it?', 'Yes, as paste', 'Flour paste sticks paper and cloth.', co('No, only shop glue works', 'GLUE_ONLY'), co('No, it will not stick', 'GLUE_ONLY')),
    C('Kip uses only blue paper. His friend uses seeds, cloth and paper. Which can be a collage?', 'Both, but mixing is usual', 'A collage often uses many materials.', co('Only one material is allowed', 'ONE_MATERIAL'), co('Neither, collages are drawn', 'DRAWING')),
    C('Lisa sorts her paper pieces by colour before pasting. Why?', 'To find colours easily', 'Sorting helps plan the picture.', co('Collages use one colour', 'ONE_MATERIAL'), co('To draw on them', 'DRAWING')),
  ], 'b'),

  // ---------------------------------------------------------------- PAPER WEAVING
  F('weave.how', 'CREATI.WEAVING.PAPER_WEAVE', 'direct', 1, 'how a plain weave is made', ['Over one, under one.', 'Start each new row the opposite way.'], [
    C('In a plain weave, how does the strip go?', 'Over one, under one', 'A plain weave goes over one and under one.', wv('Over two, under one', 'OVER_TWO'), wv('Over all of them', 'OVER_TWO')),
    C('How should each new row start?', 'The opposite way to the last row', 'This makes the chequered pattern.', wv('The same way every time', 'SAME_START'), wv('Always over first', 'SAME_START')),
    C('How far should you cut the slits in the base paper?', 'Not to the edge', 'Leave a border so the base holds together.', wv('Right to the edge', 'CUT_EDGE'), wv('Cut it in two', 'CUT_EDGE')),
    C('Why use two colours of paper?', 'So the pattern shows', 'Two colours make the chequered pattern clear.', wv('Colours do not matter', 'ONE_COLOUR'), wv('One colour is best', 'ONE_COLOUR')),
    C('What pattern does a plain paper weave make?', 'A chequered pattern', 'Over-under rows make squares like a board game.', wv('Stripes only', 'SAME_START'), wv('No pattern', 'ONE_COLOUR')),
  ], 'a'),
  F('weave.story', 'CREATI.WEAVING.PAPER_WEAVE', 'word', 2, 'fixing a paper mat', ['Check each row: over one, under one, and the opposite start.', 'Leave a border on the base.'], [
    C('Mutua starts every row by going over. His strips slide out. What should he do?', 'Start each row the other way', 'Changing the start locks the strips.', wv('Keep starting every row over', 'SAME_START'), wv('Glue the strips down instead', 'SAME_START')),
    C('Wairimu goes over two strips and under one. Is it a plain weave?', 'No, plain is over one, under one', 'Plain weave goes over one and under one.', wv('Yes, that is a plain weave', 'OVER_TWO'), wv('Yes, any over and under is plain', 'OVER_TWO')),
    C('Ouma cuts the slits right to the edge and his base falls apart. What went wrong?', 'He cut through the edge', 'Leave an uncut border.', wv('He cut too few slits', 'CUT_EDGE'), wv('Nothing', 'CUT_EDGE')),
    C('Zuri weaves white strips into white paper. She cannot see the pattern. Why?', 'Both are the same colour', 'Two colours make the pattern show.', wv('Colour does not matter', 'ONE_COLOUR'), wv('She wove too fast', 'ONE_COLOUR')),
    C('Kamau finishes a paper mat with squares like a draughts board. What did he do right?', 'Over one, under one, rows swapped', 'That is a plain weave.', wv('Went over two strips each time', 'OVER_TWO'), wv('Started every row the same way', 'SAME_START')),
  ], 'a'),

  // ---------------------------------------------------------------- TOYS BY ASSEMBLAGE
  F('toys.what', 'PERFOR.SCULPTURE_TOY_ASSEMBLAGE.ASSEMBLAGE', 'direct', 1, 'toys from found objects', ['Assemblage joins found and recycled objects.', 'Cover sharp edges and wash cans first.'], [
    C('What is a toy made by assemblage?', 'A toy made of found objects', 'Boxes, bottle tops and wire can be joined.', ta('A toy drawn on paper', 'DRAWN'), ta('A toy bought from a shop', 'BOUGHT')),
    C('Must toys be bought from a shop?', 'No, we can make them', 'Toys can be made from found objects.', ta('Yes', 'BOUGHT'), ta('Yes, always', 'BOUGHT')),
    C('What should you do with an opened tin before using it?', 'Cover its sharp edges', 'Sharp edges cut fingers.', ta('Use it as it is', 'SHARP'), ta('Make the edges sharper', 'SHARP')),
    C('How can you join the parts of a wire car?', 'With wire or string', 'Many joins work, not only glue.', ta('Only with shop glue', 'ONE_JOIN'), ta('Parts cannot be joined', 'ONE_JOIN')),
    C('Which is a toy made by assemblage?', 'A bottle-top lorry', 'It is put together from found objects.', ta('A drawing of a car', 'DRAWN'), ta('A plastic doll from a shop', 'BOUGHT')),
  ]),
  F('toys.story', 'PERFOR.SCULPTURE_TOY_ASSEMBLAGE.ASSEMBLAGE', 'word', 2, 'making a toy safely', ['Collect, clean, make safe, then join.', 'Think of many ways to join parts.'], [
    C('Juma wants a toy lorry for a game this afternoon. What can he do?', 'Make one from old boxes', 'Toys can be made from found objects.', ta('Wait until someone buys one', 'BOUGHT'), ta('Only draw one on paper', 'DRAWN')),
    C('Achieng draws a lorry and calls it assemblage. What is assemblage?', 'Joining real objects', 'Assemblage uses real found objects.', ta('Drawing a toy on paper', 'DRAWN'), ta('Buying a toy at a shop', 'BOUGHT')),
    C('Kevin wants to use a tin with a jagged lid edge. What first?', 'Cover the sharp edge', 'Make edges safe before building.', ta('Use it straight away', 'SHARP'), ta('Hold it very tightly', 'SHARP')),
    C('Lina has no glue for her box robot. How else can she join the boxes?', 'Tie them with string', 'String, wire and rubber bands also join parts.', ta('She cannot join them', 'ONE_JOIN'), ta('Only glue works', 'ONE_JOIN')),
    C('Kip finds old bottles, sticks and wire. What can he make?', 'A toy by assemblage', 'Found objects can become toys.', ta('Nothing, toys are bought', 'BOUGHT'), ta('Only a drawing', 'DRAWN')),
  ]),

  // ---------------------------------------------------------------- STRING INSTRUMENTS
  F('strings.name', 'PERFOR.STRING_MUSICAL_INSTRUMEN.STRING_INSTR', 'direct', 1, 'Kenyan string instruments', ['The sound comes from a string that vibrates.', 'Bowing a fiddle, striking a ground bow, plucking a mouth bow.'], [
    C('What kind of instrument is the orutu?', 'A string instrument', 'The orutu is a fiddle with a string.', si('A drum', 'ORUTU_DRUM'), si('A wind instrument', 'WIND')),
    C('How is the orutu fiddle played?', 'With a bow', 'A fiddle is played by bowing.', si('By plucking with fingers', 'BOW_PLUCK'), si('By beating like a drum', 'ORUTU_DRUM')),
    C('Is the mouth bow a wind instrument?', 'No, it is a string instrument', 'Its string makes the sound. The mouth helps the sound.', si('Yes, it is held to the mouth', 'WIND'), si('Yes, you blow it', 'WIND')),
    C('Which string makes a clearer sound?', 'A tight string', 'A tight string vibrates clearly.', si('A loose string', 'STRING_TIGHT'), si('A broken string', 'STRING_TIGHT')),
    C('Where does the sound of a string instrument come from?', 'A vibrating string', 'The string vibrates to make the sound.', si('A drum skin', 'ORUTU_DRUM'), si('Blowing air', 'WIND')),
  ], 'a'),
  F('strings.story', 'PERFOR.STRING_MUSICAL_INSTRUMEN.STRING_INSTR', 'word', 2, 'playing string instruments', ['Name the instrument and how it is played.', 'Tight strings ring clearly.'], [
    C('At the music festival, Otieno sees an orutu with a skin on it. He calls it a drum. What is it?', 'A fiddle, a string instrument', 'The orutu has a string played with a bow.', si('A drum', 'ORUTU_DRUM'), si('A flute', 'WIND')),
    C('Wanjiru plucks the orutu string with her fingers. How is it really played?', 'With a bow', 'A fiddle is bowed.', si('By plucking', 'BOW_PLUCK'), si('By hitting', 'ORUTU_DRUM')),
    C('Grandpa holds a mouth bow to his lips. Kip says it is a wind instrument. What is true?', 'It is a string instrument', 'The string is plucked to make the sound.', si('It is wind', 'WIND'), si('It is a drum', 'ORUTU_DRUM')),
    C('Neema makes a tin guitar with a loose string. It sounds dull. What should she do?', 'Tighten the string', 'Tight strings make clear sounds.', si('Loosen it more', 'STRING_TIGHT'), si('Blow into it', 'WIND')),
    C('Baraka hits a ground bow string with a stick. Which way of playing is that?', 'Striking', 'The ground bow is struck.', si('Bowing', 'BOW_PLUCK'), si('Blowing', 'WIND')),
  ], 'a'),

  // ---------------------------------------------------------------- BEADS BY THE PELLET METHOD
  F('beads.steps', 'PERFOR.MODELLING_AND_ORNAMENT_M.BEADS', 'direct', 1, 'making beads in order', ['Roll a ball, pierce a hole while soft, dry, paint, thread.', 'A pellet is a small ball.'], [
    C('What is a pellet?', 'A small ball of clay', 'Roll a small lump into a ball.', bd('A long coil', 'PELLET_COIL'), bd('A flat sheet', 'PELLET_COIL')),
    C('When should you make the hole in a bead?', 'While it is still soft', 'A dry bead cracks if you push a stick through.', bd('After it is dry', 'HOLE_DRY'), bd('After painting', 'HOLE_DRY')),
    C('When should you paint the beads?', 'After they are dry', 'Paint does not stay on wet clay.', bd('While still wet', 'PAINT_WET'), bd('Before rolling them', 'PAINT_WET')),
    C('Where should beads dry?', 'In the shade', 'Hot sun can crack them.', bd('In hot sun to dry fast', 'SUN_DRY'), bd('On the jiko', 'SUN_DRY')),
    C('What comes last in making a necklace?', 'Threading the beads', 'Threading comes after drying and painting.', bd('Rolling the pellets', 'PELLET_COIL'), bd('Piercing the holes', 'HOLE_DRY')),
  ], 'a'),
  F('beads.story', 'PERFOR.MODELLING_AND_ORNAMENT_M.BEADS', 'word', 2, 'fixing bead mistakes', ['Think about the order of the steps.', 'Soft for the hole, dry for the paint.'], [
    C('Amina\'s beads are dry and hard. Now she tries to push a stick through. What happens?', 'They may crack', 'Make holes while the clay is soft.', bd('It is the best time', 'HOLE_DRY'), bd('Nothing goes wrong', 'HOLE_DRY')),
    C('Wekesa rolls long snakes of clay for his beads. What should he make?', 'Small balls', 'Pellets are small balls.', bd('Long coils', 'PELLET_COIL'), bd('Flat squares', 'PELLET_COIL')),
    C('Moraa paints her beads straight after making them. The paint runs. Why?', 'The clay was still wet', 'Paint dry beads.', bd('Wet clay holds paint best', 'PAINT_WET'), bd('Paint never stays', 'PAINT_WET')),
    C('Kip leaves his beads in the hot afternoon sun. They crack. What should he do next time?', 'Dry them in the shade', 'Slow drying stops cracks.', bd('Use even hotter sun', 'SUN_DRY'), bd('Put them near the fire', 'SUN_DRY')),
    C('Chebet has painted, dry beads. What is her next step?', 'Thread them into a bracelet', 'Threading comes last.', bd('Pierce holes now', 'HOLE_DRY'), bd('Paint them while wet', 'PAINT_WET')),
  ], 'a'),

  // ---------------------------------------------------------------- THE KENYA NATIONAL ANTHEM, FIRST STANZA (Kiswahili: native-speaker check)
  F('anthem.text', 'APPREC.THE_KENYA_NATIONAL_ANTHE.ANTHEM_TEXT', 'direct', 1, 'the first stanza', ['The first stanza begins "Ee Mungu nguvu yetu".', 'It is a prayer to God.'], [
    C('How does the first stanza of the Kenya National Anthem begin?', '"Ee Mungu nguvu yetu"', 'The anthem begins as a prayer to God.', na('"Amani na uhuru"', 'FIRST_LINE'), na('"Raha tupate na ustawi"', 'FIRST_LINE')),
    C('What is the first stanza of the anthem?', 'A prayer to God', 'It asks God for blessings, justice, peace and plenty.', na('A song about a war', 'MESSAGE_WAR'), na('A call to fight', 'MESSAGE_WAR')),
    C('In the anthem, what does "baraka" mean?', 'Blessings', '"Ilete baraka kwetu" asks God to bring us blessings.', na('Strength', 'BARAKA'), na('War', 'MESSAGE_WAR')),
    C('"Natukae na undugu." Who should live together as brothers and sisters?', 'All the people of Kenya', 'Undugu means living as one family of Kenyans.', na('Only my own family', 'UNDUGU'), na('Only my village', 'UNDUGU')),
    C('Which line comes after "Ee Mungu nguvu yetu"?', '"Ilete baraka kwetu"', 'The second line asks for blessings.', na('"Amani na uhuru"', 'FIRST_LINE'), na('"Natukae na undugu"', 'FIRST_LINE')),
  ], 'a'),
  F('anthem.message', 'APPREC.THE_KENYA_NATIONAL_ANTHE.ANTHEM_TEXT', 'word', 2, 'the message of the anthem', ['Think of what the anthem asks God for.', 'Peace, justice, unity and plenty.'], [
    C('Kamau says the anthem is about soldiers fighting. What is its message?', 'A prayer for peace and unity', 'The anthem asks God for peace and unity.', na('Fighting a war', 'MESSAGE_WAR'), na('Winning battles', 'MESSAGE_WAR')),
    C('At assembly, Wanjiru starts the anthem with "Amani na uhuru". Which line should come first?', '"Ee Mungu nguvu yetu"', 'The stanza begins "Ee Mungu nguvu yetu".', na('"Amani na uhuru"', 'FIRST_LINE'), na('"Haki iwe ngao na mlinzi"', 'FIRST_LINE')),
    C('Otieno thinks "baraka" means strength. What does the anthem ask God to bring?', 'Blessings', '"Baraka" means blessings.', na('Strength', 'BARAKA'), na('Soldiers', 'MESSAGE_WAR')),
    C('Achieng says "undugu" means only her brothers. Who does the anthem mean?', 'All Kenyans as one family', 'Undugu is brotherhood of all Kenyans.', na('Only her brothers', 'UNDUGU'), na('Only her tribe', 'UNDUGU')),
    C('The anthem asks for "amani na uhuru". What are they?', 'Peace and freedom', 'Amani is peace and uhuru is freedom.', na('Strength and war', 'MESSAGE_WAR'), na('Blessings for my family only', 'UNDUGU')),
  ], 'b'),

  // ---------------------------------------------------------------- WHEN THE FLAG IS RAISED AND ANTHEM ETIQUETTE
  F('anthem.occasions', 'APPREC.THE_KENYA_NATIONAL_ANTHE.ANTHEM_OCCASIONS', 'direct', 1, 'occasions and etiquette', ['National holidays, school assemblies, visits of the head of state.', 'Stand still, face the flag, hats off, no talking.'], [
    C('On which day is the Kenya flag raised for the nation?', 'Jamhuri Day', 'Jamhuri Day is a national holiday.', na('A birthday party', 'MADARAKA_BIRTHDAY'), na('Only at school', 'ONLY_SCHOOL')),
    C('What should you do while the anthem is sung?', 'Stand still and upright', 'We stand still for the anthem.', na('Sit down', 'SIT'), na('Keep walking', 'SIT')),
    C('What do you do with your cap during the anthem?', 'Take it off', 'Hats and caps come off.', na('Keep it on', 'HAT_ON'), na('Turn it around', 'HAT_ON')),
    C('Besides school assemblies, the flag is raised...', 'on national days too', 'The flag is raised on many national occasions.', na('nowhere else', 'ONLY_SCHOOL'), na('only on Mondays at school', 'ONLY_SCHOOL')),
    C('Which is a national occasion?', 'Madaraka Day', 'Madaraka Day is a national holiday.', na('My birthday', 'MADARAKA_BIRTHDAY'), na('A friend\'s party', 'MADARAKA_BIRTHDAY')),
  ], 'c'),
  F('anthem.etiquette', 'APPREC.THE_KENYA_NATIONAL_ANTHE.ANTHEM_OCCASIONS', 'word', 2, 'respect for the anthem', ['Respect the anthem wherever it is sung.', 'Stand, face the flag, hats off.'], [
    C('Kip is resting on the grass at sports day when the band begins the anthem. Kip should...', 'stand up straight', 'We stand for the anthem.', na('stay sitting', 'SIT'), na('walk to class', 'SIT')),
    C('Wambui wears a sun hat at the Mashujaa Day parade. The anthem begins. What should she do?', 'Take her hat off', 'Hats come off for the anthem.', na('Keep it on', 'HAT_ON'), na('Pull it down', 'HAT_ON')),
    C('Musa thinks the flag goes up only at school. When else is it raised?', 'On national days like Jamhuri Day', 'Many national occasions raise the flag.', na('Never', 'ONLY_SCHOOL'), na('Only at school', 'ONLY_SCHOOL')),
    C('Neema wants to raise the national flag at her birthday party. Is that a national occasion?', 'No, it is a family party', 'National occasions are days for the whole country.', na('Yes', 'MADARAKA_BIRTHDAY'), na('Yes, birthdays are national', 'MADARAKA_BIRTHDAY')),
    C('During the anthem at assembly, Ali chats with a friend. What should he do?', 'Stand still and keep quiet', 'No talking during the anthem.', na('Keep chatting softly', 'SIT'), na('Sit and chat', 'SIT')),
  ], 'c'),

  // ---------------------------------------------------------------- WATER DANGERS
  F('water.dangers', 'APPREC.WATER_SAFETY_AWARENESS.WATER_DANGERS', 'direct', 1, 'water points and their dangers', ['Rivers, dams, ponds, wells and tanks are all water points.', 'Even shallow water can drown a child.'], [
    C('Can shallow water be dangerous?', 'Yes, a child can drown', 'Even shallow water can drown a small child.', wd('No, it is too low', 'SHALLOW_SAFE'), wd('No, never', 'SHALLOW_SAFE')),
    C('Is a well at home a water point?', 'Yes', 'Wells and tanks at home are water points.', wd('No, only rivers', 'TANK_NOT'), wd('No, only lakes', 'TANK_NOT')),
    C('Is clear river water always safe to drink?', 'No, it may have germs', 'Clear water can still carry germs.', wd('Yes, it is clear', 'CLEAR_CLEAN'), wd('Yes, rivers are clean', 'CLEAR_CLEAN')),
    C('The rain has just stopped. Is the river safe to cross?', 'No, it may still be rising', 'Rivers rise quickly after rain.', wd('Yes, the rain stopped', 'RAIN_RIVER'), wd('Yes, if it looks calm', 'RAIN_RIVER')),
    C('What is a danger of an open well?', 'Falling in', 'Children can fall into open wells.', wd('None, it is at home', 'TANK_NOT'), wd('None, the water is low', 'SHALLOW_SAFE')),
  ], 'b'),
  F('water.dangerstory', 'APPREC.WATER_SAFETY_AWARENESS.WATER_DANGERS', 'word', 2, 'spotting water dangers', ['Name the water point and its danger.', 'Water can be deep, fast or dirty.'], [
    C('Kioko\'s friends play in a shallow pond. They say it cannot hurt anyone. What is true?', 'Even shallow water can drown', 'Shallow water is still dangerous.', wd('It is safe, it is shallow', 'SHALLOW_SAFE'), wd('Only deep water drowns', 'SHALLOW_SAFE')),
    C('Wanjiru says her home has no water points. She has a water tank. What is true?', 'The tank is a water point', 'Tanks are water points.', wd('Tanks do not count', 'TANK_NOT'), wd('Only rivers count', 'TANK_NOT')),
    C('Otieno is thirsty and sees clear river water. What should he do?', 'Drink only boiled water', 'Clear water can carry germs.', wd('Drink, it is clear', 'CLEAR_CLEAN'), wd('Drink, rivers are clean', 'CLEAR_CLEAN')),
    C('After a heavy storm, Amina wants to cross the river home. What should she do?', 'Wait and ask an adult', 'Rivers rise fast after rain.', wd('Cross, the rain stopped', 'RAIN_RIVER'), wd('Run across quickly', 'RAIN_RIVER')),
    C('Grade 3 lists water points near school: a dam, a borehole and a pond. What else could be one?', 'A school water tank', 'Tanks are water points.', wd('Nothing else', 'TANK_NOT'), wd('Only the dam is dangerous', 'SHALLOW_SAFE')),
  ], 'b'),

  // ---------------------------------------------------------------- WATER SAFETY
  F('water.safety', 'APPREC.WATER_SAFETY_AWARENESS.WATER_SAFETY', 'direct', 1, 'keeping safe near water', ['Never go near water without an adult.', 'If someone falls in, shout for an adult and throw something that floats.'], [
    C('A friend falls into a dam. What should you do?', 'Shout and throw a floating thing', 'Do not jump in. Get help.', ws('Jump in and save her', 'JUMP_IN'), ws('Jump in and pull her out', 'JUMP_IN')),
    C('Can a child who swims well swim alone in a river?', 'No, always with an adult', 'Rivers are dangerous even for good swimmers.', ws('Yes, if they swim well', 'ALONE_SWIM'), ws('Yes, in shallow parts', 'ALONE_SWIM')),
    C('Is pushing friends near water a game?', 'No, it is dangerous', 'Pushing near water can cause drowning.', ws('Yes, it is fun', 'PUSH_GAME'), ws('Yes, if they can swim', 'PUSH_GAME')),
    C('After drawing water from a well, what should you do?', 'Cover the well', 'Covered wells keep children safe.', ws('Leave it open', 'OPEN_WELL'), ws('Leave the cover off', 'OPEN_WELL')),
    C('Which is a water safety rule?', 'Go near water only with an adult', 'An adult keeps children safe.', ws('Swim alone if you can', 'ALONE_SWIM'), ws('Push friends for fun', 'PUSH_GAME')),
  ], 'c'),
  F('water.safestory', 'APPREC.WATER_SAFETY_AWARENESS.WATER_SAFETY', 'word', 2, 'what to do near water', ['Stay safe yourself and call an adult.', 'Never push, never swim alone.'], [
    C('Juma\'s brother slips into the pond. Juma cannot swim. What should Juma do?', 'Shout and throw a jerrycan', 'An empty jerrycan floats. Do not jump in.', ws('Jump in and grab him', 'JUMP_IN'), ws('Jump in after him', 'JUMP_IN')),
    C('Kevin swims well. He wants to swim in the river alone after school. Should he?', 'No, never alone', 'Swim only where an adult watches.', ws('Yes, he swims well', 'ALONE_SWIM'), ws('Yes, near the bank', 'ALONE_SWIM')),
    C('Some pupils push each other near the school tank for fun. What should Faith do?', 'Tell a teacher', 'Pushing near water is dangerous.', ws('Join the game', 'PUSH_GAME'), ws('Laugh along', 'PUSH_GAME')),
    C('Mama sends Atieno to draw water from the well. What must she do after?', 'Put the cover back', 'An open well is dangerous.', ws('Leave it open', 'OPEN_WELL'), ws('Leave it for Mama', 'OPEN_WELL')),
    C('A younger child walks towards the river alone. What should Ouma do?', 'Call an adult at once', 'Children should not go near water alone.', ws('Let him swim', 'ALONE_SWIM'), ws('Push him in for fun', 'PUSH_GAME')),
  ], 'c'),
];
