// ============================================================================
// CREATIVE ARTS AND SPORTS GRADE 7, A (10 skills): categories, elements of a story, components of fitness, note values, treble pitches,
// balance, colour temperature, rhythm factors, javelin, melody qualities. Written offline from the KICD design through the curriculum map.
// Every wrong answer names the library misconception it reveals. All stay reviewed:false until a teacher signs them off. Only knowledge is
// asked; making, performing and throwing are marked by the teacher.
// ============================================================================
import { T } from './creativearts_g7_lib.js';

const M = (...s) => s.map(x => `M_CA7_${x}`);
const IN = 'FOUNDA.INTRODUCTION_TO_CREATIVE.', CO = 'FOUNDA.COMPONENTS_OF_CREATIVE_A.', DP = 'CREATI.DRAWING_AND_PAINTING.', RH = 'CREATI.RHYTHM.', JS = 'CREATI.JAVELIN_AND_SCULPTURE.', ME = 'CREATI.MELODY.';

export const FAMILIES = [
  ...T('cc', 'FOUNDA.INTRODUCTION_TO_CREATIVE.CA_CATEGORIES', M('CC_ONE_ONLY', 'CC_SPORT', 'CC_ARTS'),
    ['The categories work together.', 'Art and craft, music, sports and performing arts.'], [
      ['How do music and dance relate?', 'They often work together', 'They never go together|0', 'Dance needs no music|1', 'They are the same thing|2', 'Music and dance often work together, as in a cultural dance.'],
      ['Which is a category of Creative Arts and Sports?', 'Physical education and sports', 'Mathematics|0', 'Science|1', 'Languages|2', 'Physical education and sports is one category; the others are art and craft, music and performing arts.'],
      ['Which is art and craft?', 'Making a collage', 'Playing football|0', 'Singing a hymn|1', 'Acting a play|2', 'A collage is art and craft.'],
      ['Which is music?', 'Singing a song together', 'Acting a play|0', 'Throwing a javelin|1', 'Painting a picture|2', 'Singing a song is music.'],
      ['Which is physical education and sports?', 'Playing handball', 'Dancing|0', 'Carving a stool|1', 'Acting a play|2', 'Handball is physical education and sports.'],
    ], [
      ['A school show has a song, a dance and a short play together. What does this show?', 'The categories work together', 'The categories never mix|0', 'Only one category is allowed at a time|1', 'Each must be on a different day|2', 'A show with song, dance and drama shows the categories working together.'],
      ['Wanjiru makes a collage for the school hall. Which category is this?', 'Art and craft', 'Music|0', 'Sports|1', 'Performing arts|2', 'A collage is art and craft.'],
      ['Kamau plays handball on the field. Which category is this?', 'Physical education and sports', 'Performing arts|0', 'Music|1', 'Art and craft|2', 'Handball is physical education and sports.'],
      ['A choir sings at the assembly. Which category is this?', 'Music', 'Performing arts only|0', 'Sports|1', 'Art and craft|2', 'A choir is music.'],
      ['A class acts a story with costumes. Which category is this?', 'Performing arts', 'Music only|0', 'Sports|1', 'Art and craft|2', 'Acting a story with costumes is performing arts.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Music has rhythm.', 'Step 2: Dance also has rhythm.', 'Step 3: So music and dance can never be used together.', 'They often work together.', 2],
      ['Which step is the mistake?', 'Step 1: Creative Arts includes drawing.', 'Step 2: It also includes music.', 'Step 3: So sports is not part of it.', 'Physical education and sports is a category.', 2],
      ['Which step is the mistake?', 'Step 1: A collage is made by gluing pieces.', 'Step 2: It is a work of art.', 'Step 3: So it belongs to sports.', 'A collage is art and craft.', 2],
      ['Which step is the mistake?', 'Step 1: A play uses acting.', 'Step 2: It may use songs too.', 'Step 3: So songs cannot be in a play.', 'Songs can be in a play.', 2],
      ['Which step is the mistake?', 'Step 1: The categories are linked.', 'Step 2: Each helps the others.', 'Step 3: So they must be kept apart.', 'They work together.', 2],
    ], [null, 'a', 'b']),
  ...T('se', 'FOUNDA.COMPONENTS_OF_CREATIVE_A.STORY_ELEMENTS', M('SE_SETTING', 'SE_CHARACTER', 'SE_PLOT'),
    ['Setting is where and when; characters are who.', 'Plot is the order of events.'], [
      ['What is the setting of a story?', 'Where and when it happens', 'The people in it|1', 'The order of events|2', 'The title of the story|0', 'The setting is where and when the story happens.'],
      ['Who are the characters?', 'The people or animals in the story', 'The place of the story|0', 'The order of events|2', 'The writer|1', 'Characters are the people or animals in the story.'],
      ['What is the plot?', 'The order of events', 'The place where it happens|0', 'The people in the story|1', 'The lesson learnt|2', 'The plot is the order of events.'],
      ['Which is an element of a story?', 'Characters', 'The cover|0', 'The page numbers|1', 'The price|2', 'Characters are an element of a story.'],
      ['In "A village at night", which is the setting?', 'A village at night', 'The villagers|1', 'What happens in the village|2', 'Night only, not the village|0', 'A village at night is the setting: the place and the time.'],
    ], [
      ['A story is set in a market in the morning. What is this?', 'The setting', 'The plot|2', 'The characters|1', 'The title|0', 'A market in the morning is the setting.'],
      ['Achieng and a hare are in the story. What are they?', 'Characters', 'Settings|0', 'Plots|2', 'Narrators only|1', 'Achieng and the hare are characters.'],
      ['A story tells first a problem, then a search, then a solution. What is this order?', 'The plot', 'The setting|0', 'The characters|1', 'The theme|2', 'Problem, search, solution: the plot.'],
      ['Which element tells where a story happens?', 'Setting', 'Plot|2', 'Character|1', 'Theme|0', 'The setting tells where a story happens.'],
      ['Which element tells who is in a story?', 'Characters', 'Setting|0', 'Plot|2', 'Narrator|1', 'Characters tell who is in a story.'],
    ], [
      ['Which step is the mistake?', 'Step 1: A story has elements.', 'Step 2: Setting is one of them.', 'Step 3: So setting is the people in the story.', 'Setting is where and when it happens.', 2],
      ['Which step is the mistake?', 'Step 1: Characters take part in a story.', 'Step 2: They may be people or animals.', 'Step 3: So characters are the place.', 'Characters are the people or animals.', 2],
      ['Which step is the mistake?', 'Step 1: A plot has a beginning.', 'Step 2: It has a middle and end.', 'Step 3: So the plot is the title.', 'The plot is the order of events.', 2],
      ['Which step is the mistake?', 'Step 1: Theme is the main idea.', 'Step 2: A story can teach a lesson.', 'Step 3: So theme is the setting.', 'Theme is the main idea.', 2],
      ['Which step is the mistake?', 'Step 1: The setting includes time.', 'Step 2: It includes place.', 'Step 3: So setting is only a person.', 'Setting is place and time.', 2],
    ], [null, 'a', 'a']),
  ...T('fc', 'FOUNDA.COMPONENTS_OF_CREATIVE_A.FITNESS_COMPONENTS', M('FC_AGILITY', 'FC_FLEX', 'FC_ENDURANCE'),
    ['Match each word with what it means.', 'Agility is changing direction quickly.'], [
      ['Which is the ability to change direction quickly?', 'Agility', 'Flexibility|1', 'Endurance|2', 'Speed|0', 'Agility is changing direction quickly.'],
      ['Which is the range of movement at a joint?', 'Flexibility', 'Strength|1', 'Agility|0', 'Endurance|2', 'Flexibility is the range of movement at a joint.'],
      ['Which is lasting a long time without tiring?', 'Endurance', 'Speed|0', 'Power|1', 'Agility|2', 'Endurance is lasting a long time without tiring.'],
      ['Which is a health-related component of fitness?', 'Flexibility', 'Reaction time|0', 'Agility|1', 'Coordination|2', 'Flexibility is a health-related component.'],
      ['Which is a skill-related component of fitness?', 'Balance', 'Body composition|0', 'Flexibility|1', 'Muscular endurance|2', 'Balance is a skill-related component.'],
    ], [
      ['A footballer changes direction fast to avoid a tackle. Which component is this?', 'Agility', 'Flexibility|1', 'Endurance|2', 'Speed|0', 'Changing direction fast is agility.'],
      ['A gymnast bends and stretches far. Which component is this?', 'Flexibility', 'Strength|1', 'Balance|0', 'Endurance|2', 'Bending and stretching far is flexibility.'],
      ['A runner keeps going for a long time. Which component is this?', 'Endurance', 'Speed|0', 'Power|1', 'Agility|2', 'Keeping going a long time is endurance.'],
      ['A learner lifts a heavy bucket. Which component is this?', 'Muscular strength', 'Flexibility|1', 'Balance|0', 'Endurance|2', 'Lifting a heavy bucket is muscular strength.'],
      ['A girl stands on one leg for a long time. Which component is this?', 'Balance', 'Endurance|2', 'Strength|1', 'Agility|0', 'Standing on one leg is balance.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Agility helps in football.', 'Step 2: It is changing direction quickly.', 'Step 3: So agility is the range of movement at a joint.', 'Flexibility is the range of movement.', 2],
      ['Which step is the mistake?', 'Step 1: Flexibility is stretching.', 'Step 2: It is the range of movement.', 'Step 3: So flexibility is strength.', 'Flexibility is not strength.', 2],
      ['Which step is the mistake?', 'Step 1: Endurance is lasting long.', 'Step 2: A long-distance runner needs it.', 'Step 3: So endurance is speed.', 'Endurance is not speed.', 2],
      ['Which step is the mistake?', 'Step 1: Strength lifts weight.', 'Step 2: It is a health-related component.', 'Step 3: So strength is changing direction quickly.', 'That is agility.', 2],
      ['Which step is the mistake?', 'Step 1: Balance keeps the body steady.', 'Step 2: It is a skill-related component.', 'Step 3: So balance is a health-related component only.', 'Balance is skill-related.', 2],
    ], [null, 'b', 'b']),
  ...T('nv', 'FOUNDA.COMPONENTS_OF_CREATIVE_A.NOTE_VALUES', M('NV_MINIM', 'NV_SEMIBREVE', 'NV_BAR'),
    ['Semibreve 4, minim 2, crotchet 1, quaver half a beat.', 'A bar in 2 time holds 2 crotchet beats.'], [
      ['How many beats is a minim?', '2', '1|0', '4|1', '3|2', 'A minim is 2 beats.'],
      ['How many beats is a semibreve?', '4', '2|0', '1|1', '3|2', 'A semibreve is 4 beats.'],
      ['In 2 time, a bar holds how many crotchet beats?', '2', '4|2', '1|1', '3|0', 'In 2 time a bar holds 2 crotchet beats.'],
      ['How many beats is a crotchet?', '1', '2|0', '4|1', 'Half a beat|2', 'A crotchet is 1 beat; a minim is 2.'],
      ['How many beats is a quaver?', 'Half a beat', 'One beat|0', 'Two beats|1', 'A quarter of a beat|2', 'A quaver is half a beat.'],
    ], [
      ['A bar in 2 time has a minim. Is the bar full?', 'Yes, a minim is 2 beats', 'No, a minim is 1 beat|0', 'No, it needs a semibreve|1', 'No, it needs 4 beats|2', 'A minim is 2 beats, so the bar is full.'],
      ['A bar in 2 time has two crotchets. What is the total?', '2 beats', '4 beats|2', '1 beat|0', '3 beats|1', 'Two crotchets are 1 + 1 = 2 beats.'],
      ['Which note lasts the longest?', 'Semibreve', 'Minim|0', 'Crotchet|1', 'Quaver|2', 'A semibreve (4 beats) lasts longest.'],
      ['A bar in 2 time has one crotchet and two quavers. What is the total?', '2 beats', '3 beats|0', '1 beat|1', '4 beats|2', '1 + half + half = 2 beats.'],
      ['Which note is worth 2 beats?', 'Minim', 'Crotchet|0', 'Semibreve|1', 'Quaver|2', 'A minim is worth 2 beats.'],
    ], [
      ['Which step is the mistake?', 'Step 1: A crotchet is 1 beat.', 'Step 2: Two crotchets are 2 beats.', 'Step 3: So a minim is 1 beat.', 'A minim is 2 beats.', 2],
      ['Which step is the mistake?', 'Step 1: A minim is 2 beats.', 'Step 2: A semibreve is longer.', 'Step 3: So a semibreve is 2 beats.', 'A semibreve is 4 beats.', 2],
      ['Which step is the mistake?', 'Step 1: 2 time has two beats in a bar.', 'Step 2: Each beat is a crotchet.', 'Step 3: So a bar holds 4 crotchets.', 'A bar holds 2 crotchets.', 2],
      ['Which step is the mistake?', 'Step 1: A quaver is short.', 'Step 2: Two quavers make one crotchet.', 'Step 3: So a quaver is one beat.', 'A quaver is half a beat.', 2],
      ['Which step is the mistake?', 'Step 1: Notes in a bar add up.', 'Step 2: The total fits the time signature.', 'Step 3: So any total is fine.', 'The total must fit the time signature.', 2],
    ], [null, 'c', 'e']),
  ...T('tp', 'FOUNDA.COMPONENTS_OF_CREATIVE_A.TREBLE_PITCHES', M('TP_LINES', 'TP_SPACES', 'TP_FIRST'),
    ['Lines: E G B D F. Spaces: F A C E.', 'The bottom line is E.'], [
      ['What are the lines of the treble staff from the bottom?', 'E G B D F', 'F A C E|1', 'E F G A B|0', 'G B D F A|2', 'The lines from the bottom are E G B D F.'],
      ['What are the spaces of the treble staff from the bottom?', 'F A C E', 'E G B D F|0', 'E C A F|1', 'G B D F|2', 'The spaces from the bottom are F A C E.'],
      ['Which note is on the bottom line of the treble staff?', 'E', 'F|1', 'G|0', 'C|2', 'The bottom line is E.'],
      ['Which note is in the first space of the treble staff?', 'F', 'E|2', 'G|0', 'A|1', 'The first space is F.'],
      ['Which note is on the top line of the treble staff?', 'F', 'E|2', 'G|1', 'D|0', 'The top line is F.'],
    ], [
      ['A note sits on the second line of the treble staff. Which note is it?', 'G', 'F|1', 'A|1', 'E|2', 'The second line is G (E G B D F).'],
      ['A note sits in the third space of the treble staff. Which note is it?', 'C', 'E|1', 'A|1', 'B|0', 'The third space is C (F A C E).'],
      ['A note sits in the top space of the treble staff. Which note is it?', 'E', 'F|1', 'G|0', 'C|1', 'The top space is E (F A C E).'],
      ['A note sits on the middle line of the treble staff. Which note is it?', 'B', 'G|0', 'D|0', 'C|1', 'The middle line is B (E G B D F).'],
      ['A note sits on the fourth line of the treble staff. Which note is it?', 'D', 'B|0', 'F|0', 'E|1', 'The fourth line is D (E G B D F).'],
    ], [
      ['Which step is the mistake?', 'Step 1: The treble staff has five lines.', 'Step 2: Lines are named from the bottom.', 'Step 3: So the lines are F A C E.', 'The lines are E G B D F.', 2],
      ['Which step is the mistake?', 'Step 1: The treble staff has four spaces.', 'Step 2: They are named from the bottom.', 'Step 3: So the spaces are E G B D F.', 'The spaces are F A C E.', 2],
      ['Which step is the mistake?', 'Step 1: Notes are named by place.', 'Step 2: The bottom line is the first line.', 'Step 3: So the bottom line is F.', 'The bottom line is E.', 2],
      ['Which step is the mistake?', 'Step 1: Spaces come between lines.', 'Step 2: The first space is above the bottom line.', 'Step 3: So the first space is E.', 'The first space is F.', 2],
      ['Which step is the mistake?', 'Step 1: There are five lines.', 'Step 2: The top line is the fifth.', 'Step 3: So the top line is E.', 'The top line is F.', 2],
    ], [null, 'd', 'd']),
  ...T('bl', 'CREATI.DRAWING_AND_PAINTING.BALANCE', M('BL_SYM', 'BL_MEANING', 'BL_RADIAL'),
    ['Balance is the even spread of visual weight.', 'Symmetrical means both sides alike.'], [
      ['What is symmetrical balance?', 'Both sides are alike', 'Both sides are different but equal|1', 'Items spread from the centre|2', 'Only one side is used|1', 'Symmetrical balance has both sides alike.'],
      ['What is balance in a picture?', 'Spreading visual weight evenly', 'Making all colours the same|1', 'Making both sides exactly alike|0', 'Filling every space|1', 'Balance is the even spread of visual weight.'],
      ['What is radial balance?', 'Items spread from the centre', 'Both sides alike|0', 'Different sides with equal weight|1', 'Items only on one side|2', 'Radial balance spreads from the centre.'],
      ['What is asymmetrical balance?', 'Different sides with equal weight', 'Both sides exactly alike|0', 'Items spread from a centre|2', 'Everything on one side|1', 'Asymmetrical balance: different sides with equal weight.'],
      ['Which picture shows symmetrical balance?', 'A butterfly with matching wings', 'A big tree on one side and small houses on the other|1', 'Petals spreading from a centre|2', 'A single dot in a corner|1', 'A butterfly with matching wings is symmetrical.'],
    ], [
      ['A drawing of a butterfly has matching wings. Which balance is this?', 'Symmetrical', 'Asymmetrical|1', 'Radial|2', 'None|1', 'Matching wings: symmetrical.'],
      ['A flower has petals spreading from the centre. Which balance is this?', 'Radial', 'Symmetrical|0', 'Asymmetrical|1', 'None|2', 'Petals from the centre: radial.'],
      ['A picture has a big tree on the left and three small houses on the right. Which balance is this?', 'Asymmetrical', 'Symmetrical|0', 'Radial|2', 'None|1', 'Big on one side, small things on the other: asymmetrical.'],
      ['A picture has all its objects on one side. What is wrong?', 'It is not balanced', 'It is balanced|1', 'It is symmetrical|0', 'It is radial|2', 'Everything on one side is not balanced.'],
      ['Why do artists balance a picture?', 'So it looks steady and pleasing', 'So it looks busy|1', 'So every space is full|1', 'So both sides are the same|0', 'Balance makes a picture look steady and pleasing.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Balance is about weight in a picture.', 'Step 2: Symmetrical balance has equal sides.', 'Step 3: So both sides are different.', 'Symmetrical means both sides alike.', 2],
      ['Which step is the mistake?', 'Step 1: Balance spreads visual weight.', 'Step 2: It makes a picture steady.', 'Step 3: So balance means one colour.', 'Balance is spreading weight evenly.', 2],
      ['Which step is the mistake?', 'Step 1: Radial balance starts at the centre.', 'Step 2: Parts spread outward.', 'Step 3: So radial balance is a straight line.', 'Radial spreads from the centre.', 2],
      ['Which step is the mistake?', 'Step 1: Asymmetrical balance has different sides.', 'Step 2: The sides have equal weight.', 'Step 3: So the sides are exactly alike.', 'The sides are different.', 2],
      ['Which step is the mistake?', 'Step 1: A balanced picture looks steady.', 'Step 2: An unbalanced one looks lopsided.', 'Step 3: So lopsided is better.', 'Balanced is steadier.', 2],
    ], [null, 'a', 'a']),
  ...T('ct', 'CREATI.DRAWING_AND_PAINTING.COLOUR_TEMP', M('CT_WARM', 'CT_COOL', 'CT_FEEL'),
    ['Warm: red, orange, yellow. Cool: blue, green, violet.', 'Warm colours remind us of sun and fire.'], [
      ['Which is a warm colour?', 'Orange', 'Blue|1', 'Green|1', 'Violet|1', 'Orange is warm.'],
      ['Which is a cool colour?', 'Blue', 'Red|0', 'Orange|0', 'Yellow|0', 'Blue is cool.'],
      ['Which colours remind us of the sun and fire?', 'Warm colours', 'Cool colours|1', 'Neutral colours|2', 'Blue and green|1', 'Warm colours remind us of sun and fire.'],
      ['Which colours remind us of water and sky?', 'Cool colours', 'Warm colours|0', 'Red and orange|0', 'Neutral colours|2', 'Cool colours remind us of water and sky.'],
      ['Which group has only warm colours?', 'Red, orange, yellow', 'Blue, green, violet|1', 'Blue, red, green|0', 'Green, yellow, blue|0', 'Red, orange and yellow are warm.'],
    ], [
      ['A painter paints a sunset in red and orange. Which temperature is this?', 'Warm colours', 'Cool colours|1', 'Neutral colours|2', 'Mixed warm and cool|1', 'Red and orange are warm.'],
      ['A painter paints a lake in blue and green. Which temperature is this?', 'Cool colours', 'Warm colours|0', 'Neutral colours|2', 'Hot colours|0', 'Blue and green are cool.'],
      ['Which colour would you use for a hot desert sun?', 'Yellow', 'Blue|1', 'Violet|1', 'Green|1', 'Yellow suits a hot sun.'],
      ['Which colour would you use for a cold river?', 'Blue', 'Red|0', 'Orange|0', 'Yellow|0', 'Blue suits a cold river.'],
      ['A scenery of fire and sunshine needs which colours?', 'Warm colours', 'Cool colours|1', 'Blue and green|1', 'Grey only|2', 'Fire and sunshine need warm colours.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Red, orange and yellow are warm.', 'Step 2: Blue is a cool colour.', 'Step 3: So blue is a warm colour.', 'Blue is cool.', 2],
      ['Which step is the mistake?', 'Step 1: Cool colours include blue.', 'Step 2: They include green and violet.', 'Step 3: So red is cool.', 'Red is warm.', 2],
      ['Which step is the mistake?', 'Step 1: Warm colours look like fire.', 'Step 2: Cool colours look like water.', 'Step 3: So warm colours look like water.', 'Warm colours look like fire.', 2],
      ['Which step is the mistake?', 'Step 1: A sunset is warm.', 'Step 2: We paint it in red and orange.', 'Step 3: So we paint it in blue only.', 'We use warm colours.', 2],
      ['Which step is the mistake?', 'Step 1: A lake looks cool.', 'Step 2: We paint it in blue.', 'Step 3: So we paint it in red.', 'We use cool colours.', 2],
    ], [null, 'c', 'c']),
  ...T('rf', 'CREATI.RHYTHM.RHYTHM_FACTORS', M('RF_BEATS', 'RF_FACTOR', 'RF_BARS'),
    ['The notes in each bar add up to the time signature.', 'Time signature, bars and note values.'], [
      ['In 2 time, the notes in a bar must add up to...', 'Two crotchet beats', 'Any number of beats|0', 'Four beats|0', 'Two notes of any length|1', 'In 2 time, the notes in a bar add up to two crotchet beats.'],
      ['Which is a factor in making a rhythm?', 'The time signature', 'The title|1', 'The number of bars only|2', 'The composer\'s name|1', 'The time signature decides the beats in each bar.'],
      ['How many bars are in a four-bar pattern?', 'Four', 'Two|2', 'Eight|2', 'Four beats in total|0', 'A four-bar pattern has four bars.'],
      ['Which sign shows how many beats are in a bar?', 'The time signature', 'The clef|1', 'The key signature|1', 'The tempo|1', 'The time signature shows the beats in a bar.'],
      ['What must a composer check in each bar?', 'That the beats add up', 'That all notes are quavers|0', 'That all notes are long|0', 'That there are no rests|0', 'Check that the beats in each bar add up.'],
    ], [
      ['Wanjiru writes 2 time with a minim and a crotchet in one bar. What is wrong?', 'The bar has three beats, too many', 'The bar is correct|0', 'The bar has one beat|0', 'The bar needs a semibreve|1', 'Minim + crotchet = 3 beats, one too many for 2 time.'],
      ['A rhythm pattern has four bars of 2 time. How many crotchet beats in all?', 'Eight', 'Four|2', 'Two|0', 'Six|0', 'Four bars of 2 beats = 8 beats.'],
      ['A composer wants a pattern in 2 time. What does the 2 stand for?', 'Two beats in a bar', 'Two bars|2', 'Two rests|1', 'Two notes only|0', 'The 2 means two beats in a bar.'],
      ['Which helps to build a rhythm pattern?', 'Using different note values', 'Using only crotchets|0', 'Using only rests|0', 'Changing the time signature in every bar|1', 'Different note values build a rhythm pattern.'],
      ['A bar of 2 time needs one more beat after a crotchet. What can be added?', 'Another crotchet', 'A semibreve|0', 'A minim|0', 'Two minims|0', 'One more beat after a crotchet: another crotchet.'],
    ], [
      ['Which step is the mistake?', 'Step 1: A bar in 2 time has two beats.', 'Step 2: The notes must fill them.', 'Step 3: So any total is fine.', 'The beats must add up.', 2],
      ['Which step is the mistake?', 'Step 1: A rhythm uses note values.', 'Step 2: It uses a time signature.', 'Step 3: So the colour of paper decides it.', 'Paper colour is no factor.', 2],
      ['Which step is the mistake?', 'Step 1: A pattern has bars.', 'Step 2: A four-bar pattern has four.', 'Step 3: So it has two bars.', 'It has four bars.', 2],
      ['Which step is the mistake?', 'Step 1: The time signature is at the start.', 'Step 2: It shows beats per bar.', 'Step 3: So it shows the title.', 'It shows beats per bar.', 2],
      ['Which step is the mistake?', 'Step 1: Rests are silences.', 'Step 2: They count as beats.', 'Step 3: So rests are not counted.', 'Rests are counted.', 2],
    ], [null, 'a', 'a']),
  ...T('jv', 'CREATI.JAVELIN_AND_SCULPTURE.JAVELIN', M('JV_MATERIAL', 'JV_PHASE', 'JV_SAFETY'),
    ['Soft wood is carved; throws are in a cleared field with a teacher.', 'Grip and carry, approach, cross-step, delivery, recovery.'], [
      ['Which material suits carving a javelin?', 'Soft wood', 'Iron|0', 'Glass|0', 'Hard stone|0', 'Soft wood or bamboo is carved for a practice javelin.'],
      ['Which phase comes first in a javelin throw?', 'Grip and carry', 'Delivery|1', 'Recovery|1', 'Cross-step|1', 'Grip and carry come first.'],
      ['Where is a javelin thrown?', 'In a cleared field with a teacher', 'Towards other learners|2', 'In a classroom|2', 'Anywhere, if you shout first|2', 'A javelin is thrown only in a cleared field with a teacher.'],
      ['Which phase comes last in a javelin throw?', 'Recovery', 'Grip and carry|1', 'Approach run|1', 'Cross-step|1', 'Recovery comes last.'],
      ['Which phase is the release of the javelin?', 'Delivery', 'Grip|1', 'Approach run|1', 'Recovery|1', 'Delivery is the release.'],
    ], [
      ['A class wants to carve a javelin. Which material do they choose?', 'Soft wood or bamboo', 'Iron|0', 'Glass|0', 'Cement|0', 'Soft wood or bamboo.'],
      ['Before the approach run the thrower holds the javelin above the shoulder. What is this?', 'Grip and carry', 'Delivery|1', 'Recovery|1', 'Cross-step|1', 'Holding above the shoulder is grip and carry.'],
      ['The javelin leaves the hand. Which phase is this?', 'Delivery', 'Grip and carry|1', 'Approach run|1', 'Recovery|1', 'Releasing the javelin is delivery.'],
      ['After the throw the thrower stops safely. Which phase is this?', 'Recovery', 'Delivery|1', 'Grip|1', 'Approach run|1', 'Stopping safely after the throw is recovery.'],
      ['A learner wants to throw in a crowded corridor. What should the teacher say?', 'No, throw only in a cleared field', 'Yes, it is fine|2', 'Yes, if it is quick|2', 'Yes, with a friend watching|2', 'No, throw only in a cleared field.'],
    ], [
      ['Which step is the mistake?', 'Step 1: A javelin is carved from wood.', 'Step 2: Soft wood is easy to carve.', 'Step 3: So iron is best to carve.', 'Soft wood or bamboo is carved.', 2],
      ['Which step is the mistake?', 'Step 1: A throw has phases.', 'Step 2: The grip comes before the run.', 'Step 3: So delivery comes first.', 'Grip and carry come first.', 2],
      ['Which step is the mistake?', 'Step 1: Javelins are sharp.', 'Step 2: They are dangerous in a crowd.', 'Step 3: So throw among people.', 'Throw only in a cleared field with a teacher.', 2],
      ['Which step is the mistake?', 'Step 1: Delivery is the release.', 'Step 2: It follows the cross-step.', 'Step 3: So it comes before the grip.', 'Delivery comes after the run.', 2],
      ['Which step is the mistake?', 'Step 1: Recovery is the last phase.', 'Step 2: The thrower stays balanced.', 'Step 3: So recovery is the first phase.', 'Recovery is last.', 2],
    ], [null, 'a', 'd']),
  ...T('mq', 'CREATI.MELODY.MELODY_QUALITIES', M('MQ_HOME', 'MQ_SHAPE', 'MQ_REPEAT'),
    ['A melody in C major ends on C.', 'A good melody has a clear shape and repeated phrases.'], [
      ['On which note does a melody in C major usually end?', 'C', 'G|0', 'F|0', 'A|0', 'A melody in C major usually ends on C, the home note.'],
      ['Which is a quality of a good melody?', 'A clear shape with steps and leaps', 'No pattern at all|1', 'One note repeated throughout|2', 'Random notes|1', 'A good melody has a clear shape with steps and leaps.'],
      ['Why repeat a phrase in a melody?', 'To make it easy to remember', 'To make it harder to sing|2', 'To make it longer|2', 'To hide the tune|1', 'Repeated phrases make a melody easy to remember.'],
      ['Which melody is easiest to sing?', 'One with steps and a clear shape', 'Huge random leaps|1', 'No ending|1', 'No rhythm|1', 'Steps and a clear shape are easiest to sing.'],
      ['Which scale has no sharps or flats?', 'C major', 'G major|0', 'F major|0', 'D major|0', 'C major has no sharps or flats.'],
    ], [
      ['A learner composes a tune in C major. Which note should it end on?', 'C', 'D|0', 'F|0', 'B|0', 'A tune in C major ends on C.'],
      ['A tune goes up by steps, then down, and repeats. What quality is this?', 'A clear shape', 'No pattern|1', 'Random notes|1', 'One note only|2', 'Steps up, down and repeated: a clear shape.'],
      ['A song repeats its first phrase at the end. Why?', 'It makes the song easy to remember', 'It makes it harder|2', 'It stops the song|2', 'It hides the tune|1', 'Repetition makes a song easy to remember.'],
      ['A teacher says a melody should be singable. What does this mean?', 'It should be easy for voices', 'Very high and hard|1', 'Full of big leaps|1', 'Only for instruments|1', 'Singable means easy for voices.'],
      ['Which of these is the home note of C major?', 'C', 'D|0', 'E|0', 'G|0', 'C is the home note of C major.'],
    ], [
      ['Which step is the mistake?', 'Step 1: A melody in C major has a home note.', 'Step 2: The home note is C.', 'Step 3: So the melody should end on G.', 'It should end on C.', 2],
      ['Which step is the mistake?', 'Step 1: A good melody has a shape.', 'Step 2: It moves by steps and leaps.', 'Step 3: So it should have no pattern.', 'It should have a clear pattern.', 2],
      ['Which step is the mistake?', 'Step 1: Repetition helps memory.', 'Step 2: A phrase can be repeated.', 'Step 3: So repetition makes it harder to sing.', 'Repetition makes it easy to remember.', 2],
      ['Which step is the mistake?', 'Step 1: C major has no sharps or flats.', 'Step 2: Its notes are C D E F G A B.', 'Step 3: So C major has one sharp.', 'C major has none.', 2],
      ['Which step is the mistake?', 'Step 1: A melody has pitch and rhythm.', 'Step 2: Both shape the tune.', 'Step 3: So rhythm is not part of a melody.', 'Rhythm is part of a melody.', 2],
    ], [null, 'a', 'a']),
];
