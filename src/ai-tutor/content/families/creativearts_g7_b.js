// ============================================================================
// CREATIVE ARTS AND SPORTS GRADE 7, B (9 skills): handball, recorder factors, storytelling and flipbooks, football, folk songs, beadwork,
// swimming, rope games and the values of clean sport. Written offline. Every wrong answer names the library misconception it reveals.
// All stay reviewed:false until a teacher signs them off. Only knowledge is asked; performing is marked by the teacher; swimming and
// contact skills are shown by a teacher or lifeguard.
// ============================================================================
import { T } from './creativearts_g7_lib.js';

const M = (...s) => s.map(x => `M_CA7_${x}`);
const HB = 'CREATI.HANDBALL.', DR = 'CREATI.DESCANT_RECORDER.', SA = 'CREATI.STORYTELLING_AND_ANIMATI.', FB = 'CREATI.FOOTBALL.', FS = 'CREATI.KENYAN_FOLK_SONGS.', IC = 'CREATI.INDIGENOUS_KENYAN_CRAFT.', SW = 'CREATI.SWIMMING.', IG = 'CREATI.KENYAN_INDIGENOUS_GAMES.', AN = 'APPREC.ANALYSIS_OF_CREATIVE_ART.';

export const FAMILIES = [
  ...T('hb', 'CREATI.HANDBALL.HANDBALL', M('HB_PLAYERS', 'HB_HANDS', 'HB_STEPS'),
    ['Handball is played with the hands by seven players.', 'Three steps and three seconds with the ball.'], [
      ['How many players are in a handball team, with the goalkeeper?', 'Seven', 'Eleven|0', 'Five|0', 'Six|0', 'A handball team has seven players, with the goalkeeper.'],
      ['How is handball played?', 'With the hands', 'With the feet|1', 'With a stick|1', 'With the head only|1', 'Handball is played with the hands.'],
      ['How many steps may a player take with the ball?', 'Three', 'Ten|2', 'Seven|2', 'None at all|2', 'Three steps with the ball.'],
      ['What is a jump shot?', 'Throwing at the goal while in the air', 'Kicking the ball low|1', 'Passing to a team mate|1', 'Bouncing the ball once|1', 'A jump shot is a throw at goal while in the air.'],
      ['Which is dribbling in handball?', 'Bouncing the ball while moving', 'Throwing it into the net|1', 'Running with the ball held|2', 'Kicking it forward|1', 'Dribbling is bouncing the ball while moving.'],
    ], [
      ['Achieng bounces the ball as she runs. What is this?', 'Dribbling', 'Passing|1', 'A jump shot|1', 'Running with the ball|2', 'Bouncing while running is dribbling.'],
      ['Kamau jumps and throws at the goal. What is this?', 'A jump shot', 'Dribbling|1', 'A pass|1', 'A catch|1', 'Jumping and throwing at goal is a jump shot.'],
      ['A player takes seven steps holding the ball. What is wrong?', 'Only three steps are allowed', 'Nothing, it is allowed|2', 'Up to ten steps are allowed|2', 'No steps are allowed|2', 'Only three steps are allowed.'],
      ['A chest pass goes from one player to another. What is this?', 'Passing', 'Dribbling|1', 'A jump shot|1', 'A tackle|1', 'A chest pass is passing.'],
      ['A player kicks the ball in handball. What is wrong?', 'It is played with the hands', 'Nothing is wrong|1', 'Kicking is the main skill|1', 'Only the goalkeeper may use hands|0', 'Handball is played with the hands.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Handball has two teams.', 'Step 2: Each team has seven players.', 'Step 3: So a team has eleven players.', 'A team has seven players.', 2],
      ['Which step is the mistake?', 'Step 1: Handball uses a ball.', 'Step 2: Players throw and catch.', 'Step 3: So it is played with the feet.', 'It is played with the hands.', 2],
      ['Which step is the mistake?', 'Step 1: A player may move with the ball.', 'Step 2: Steps are limited.', 'Step 3: So ten steps are allowed.', 'Three steps are allowed.', 2],
      ['Which step is the mistake?', 'Step 1: A jump shot is a throw.', 'Step 2: The thrower jumps first.', 'Step 3: So the thrower stays on the ground.', 'The thrower is in the air.', 2],
      ['Which step is the mistake?', 'Step 1: Dribbling uses the ball.', 'Step 2: The player bounces it.', 'Step 3: So dribbling is kicking.', 'Dribbling is bouncing.', 2],
    ], [null, 'a', 'a']),
  ...T('rc', 'CREATI.DESCANT_RECORDER.RECORDER_FACTORS', M('RC_FACTOR', 'RC_REST', 'RC_TEMPO'),
    ['Check the time signature, key, note values, rests, dynamics and tempo.', 'A rest is a silence.'], [
      ['What should you check before playing a melody?', 'The time signature and key', 'The colour of the recorder|0', 'The title only|0', 'The tempo only|2', 'Check the time signature and key first.'],
      ['What does a rest mean?', 'Be silent for its length', 'Play louder|1', 'Hold the last note|1', 'Repeat the note|1', 'A rest means be silent for its length.'],
      ['Which tells how fast to play?', 'Tempo', 'Dynamics|2', 'Clef|0', 'Rest|1', 'Tempo tells how fast to play.'],
      ['Which tells how loud to play?', 'Dynamics', 'Tempo|2', 'Time signature|0', 'Key|0', 'Dynamics tell how loud to play.'],
      ['Which shows the number of beats in a bar?', 'Time signature', 'Clef|0', 'Tempo|2', 'Dynamics|2', 'The time signature shows beats in a bar.'],
    ], [
      ['Wanjiru sees a quiet sign in the music. What does she do?', 'Plays softly', 'Play louder|2', 'Stop|1', 'Play faster|2', 'A quiet sign means play softly.'],
      ['A rest appears for two beats. What should she do?', 'Stay silent for two beats', 'Hold the note for two beats|1', 'Repeat the note|1', 'Play faster|2', 'Stay silent for two beats.'],
      ['The music says fast. Which factor is this?', 'Tempo', 'Dynamics|2', 'Key|0', 'Clef|0', 'Fast is tempo.'],
      ['Before playing, a learner checks the 2 at the start. What does it show?', 'Beats in a bar', 'Loudness|2', 'Speed|2', 'Pitch|0', 'The 2 shows beats in a bar.'],
      ['The music has no sharps or flats in the key. Which key is likely?', 'C major', 'G major|0', 'D major|0', 'F major|0', 'No sharps or flats: C major.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Music has signs.', 'Step 2: The time signature shows beats.', 'Step 3: So the recorder colour matters most.', 'The signs matter, not the colour.', 2],
      ['Which step is the mistake?', 'Step 1: A rest is shown by a sign.', 'Step 2: It lasts for some beats.', 'Step 3: So we play louder at a rest.', 'We are silent at a rest.', 2],
      ['Which step is the mistake?', 'Step 1: Tempo is about speed.', 'Step 2: Dynamics are about loudness.', 'Step 3: So tempo tells loudness.', 'Dynamics tell loudness.', 2],
      ['Which step is the mistake?', 'Step 1: The clef tells where notes are.', 'Step 2: The time signature tells beats.', 'Step 3: So the clef tells the beats.', 'The time signature tells the beats.', 2],
      ['Which step is the mistake?', 'Step 1: The key shows the notes used.', 'Step 2: C major has no sharps or flats.', 'Step 3: So C major has sharps.', 'C major has none.', 2],
    ], [null, 'a', 'a']),
  ...T('st', 'CREATI.STORYTELLING_AND_ANIMATI.STORY_TECHNIQUES', M('ST_VOICE', 'ST_FLIP', 'ST_AUDIENCE'),
    ['Vary your voice and use gestures.', 'A flipbook has many pictures that change a little.'], [
      ['Which is a storytelling technique?', 'Varying the voice', 'Using one flat voice|0', 'Looking at the floor|2', 'Reading as fast as possible|0', 'Varying the voice is a storytelling technique.'],
      ['What does a good flipbook have?', 'Many pictures that change a little', 'One picture only|1', 'Pictures with no order|1', 'Very different pictures on each page|1', 'A flipbook has many pictures that change a little.'],
      ['How can a storyteller involve the audience?', 'Ask them to join in', 'Never let them speak|2', 'Tell them to stay silent|2', 'Turn away from them|2', 'Inviting the audience to join in involves them.'],
      ['Which helps a story sound lively?', 'Gestures and facial expressions', 'Standing very still|0', 'Reading very fast|0', 'Closing the eyes|0', 'Gestures and facial expressions make a story lively.'],
      ['In a flipbook, where should the drawing be on each page?', 'In about the same place', 'In a different corner each time|1', 'On every second page only|1', 'Bigger on each page with no pattern|1', 'The drawing stays in about the same place on each page.'],
    ], [
      ['A storyteller speaks in a deep voice for the lion and a thin voice for the hare. What is this?', 'Varying the voice', 'Using one voice|0', 'Asking the audience|2', 'A flipbook|1', 'Different voices for each character: varying the voice.'],
      ['A student draws a ball on 20 pages, each slightly higher. What is this?', 'A flipbook', 'A comic strip|1', 'A poster|1', 'A collage|1', 'A slightly changing ball on 20 pages is a flipbook.'],
      ['A storyteller asks the class to clap with the chorus. What is this?', 'Audience participation', 'Silence|2', 'Voice change|0', 'A break|2', 'Clapping with the chorus is audience participation.'],
      ['A storyteller pauses before the surprise. Why?', 'To build interest', 'To forget the story|0', 'To end the story|0', 'To let the audience leave|2', 'A pause builds interest.'],
      ['A flipbook picture jumps around the page. What is wrong?', 'Pictures should stay in the same place', 'Nothing is wrong|1', 'It makes it smoother|1', 'It is the best way|1', 'Pictures should stay in the same place.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Storytellers use their voices.', 'Step 2: They change tone and pitch.', 'Step 3: So a flat voice is best.', 'Varying the voice is best.', 2],
      ['Which step is the mistake?', 'Step 1: A flipbook is a book of drawings.', 'Step 2: Each drawing changes a little.', 'Step 3: So one picture is enough.', 'Many pictures are needed.', 2],
      ['Which step is the mistake?', 'Step 1: Listeners enjoy taking part.', 'Step 2: Storytellers invite them.', 'Step 3: So listeners must stay silent.', 'Listeners may join in.', 2],
      ['Which step is the mistake?', 'Step 1: Gestures add life.', 'Step 2: Facial expressions add feeling.', 'Step 3: So the storyteller should stay still.', 'Gestures help the story.', 2],
      ['Which step is the mistake?', 'Step 1: A flipbook moves when flipped.', 'Step 2: Pictures change slightly.', 'Step 3: So pictures should jump across the page.', 'Pictures should stay in place.', 2],
    ], [null, 'a', 'b']),
  ...T('fb', 'CREATI.FOOTBALL.FOOTBALL_SKILLS', M('FS_TRAP', 'FS_DRIBBLE', 'FS_ETCH'),
    ['Trapping stops the ball; dribbling keeps it close.', 'Crayon etching scratches a top layer.'], [
      ['What is trapping in football?', 'Stopping and controlling the ball', 'Kicking it hard at the goal|0', 'Running with the ball|1', 'Throwing it in from the side|0', 'Trapping is stopping and controlling the ball.'],
      ['What is dribbling?', 'Keeping the ball close while moving', 'Passing it far|1', 'Stopping the ball dead|0', 'Kicking it from a long way off|1', 'Dribbling keeps the ball close while moving.'],
      ['How is crayon etching made?', 'By scratching a dark top layer', 'Painting over a page of water|2', 'Cutting and gluing paper|2', 'Rubbing over a leaf|2', 'Crayon etching scratches a dark top layer to show colours.'],
      ['What is shooting?', 'Sending the ball at the goal', 'Stopping the ball|0', 'Keeping the ball close|1', 'Passing back|0', 'Shooting sends the ball at the goal.'],
      ['How many players are in a football team on the field?', 'Eleven', 'Seven|0', 'Nine|0', 'Fifteen|0', 'A football team has eleven players on the field.'],
    ], [
      ['Wekesa stops a pass with his foot. What is this skill?', 'Trapping', 'Shooting|0', 'Dribbling|1', 'Heading|0', 'Stopping a pass is trapping.'],
      ['Faith runs with the ball close to her feet. What is this skill?', 'Dribbling', 'Trapping|0', 'Shooting|0', 'Passing|1', 'Running with the ball close is dribbling.'],
      ['Otieno kicks the ball at the goal. What is this skill?', 'Shooting', 'Trapping|0', 'Dribbling|1', 'Passing|0', 'Kicking at the goal is shooting.'],
      ['A learner colours a page with crayons, covers it in black and scratches a picture. What is this?', 'Crayon etching', 'Painting|2', 'Collage|2', 'Rubbing|2', 'Scratching through black crayon is crayon etching.'],
      ['A football team has a goalkeeper. What does the goalkeeper do?', 'Protects the goal', 'Scores in the other goal only|0', 'Referees the match|0', 'Takes all the throw-ins|0', 'The goalkeeper protects the goal.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Trapping uses the foot or chest.', 'Step 2: It brings the ball under control.', 'Step 3: So trapping is kicking at the goal.', 'Trapping is stopping the ball.', 2],
      ['Which step is the mistake?', 'Step 1: Dribbling needs control.', 'Step 2: The ball stays close.', 'Step 3: So dribbling is passing.', 'Dribbling keeps the ball close.', 2],
      ['Which step is the mistake?', 'Step 1: Crayon etching has layers.', 'Step 2: A dark layer covers colours.', 'Step 3: So colours are painted over water.', 'The top layer is scratched.', 2],
      ['Which step is the mistake?', 'Step 1: Shooting aims at the goal.', 'Step 2: It is done with power.', 'Step 3: So shooting is stopping the ball.', 'Shooting is sending it at the goal.', 2],
      ['Which step is the mistake?', 'Step 1: A team plays together.', 'Step 2: It has eleven players.', 'Step 3: So it has seven players.', 'It has eleven players.', 2],
    ], ['c', 'a', 'b']),
  ...T('fo', 'CREATI.KENYAN_FOLK_SONGS.FOLK_SONGS', M('FO_LULLABY', 'FO_WORK', 'FO_FUNERAL'),
    ['A lullaby soothes a baby; a work song is sung at work.', 'A dirge is sung at a funeral.'], [
      ['What is a lullaby for?', 'Putting a baby to sleep', 'Going to war|0', 'Working in the field|1', 'Mourning|2', 'A lullaby puts a baby to sleep.'],
      ['When is a work song sung?', 'While working', 'At bedtime|0', 'At a funeral|2', 'At a wedding|1', 'A work song is sung while working.'],
      ['Which song is sung at a funeral?', 'A dirge', 'A wedding song|1', 'A lullaby|0', 'A work song|1', 'A dirge is sung at a funeral.'],
      ['Which song is sung at a wedding?', 'A wedding song', 'A dirge|2', 'A lullaby|0', 'A war song|1', 'A wedding song is sung at a wedding.'],
      ['Which song is sung to mark an initiation?', 'An initiation song', 'A lullaby|0', 'A dirge|2', 'A work song|1', 'An initiation song marks initiation.'],
    ], [
      ['A mother hums to her baby at night. What kind of song is this?', 'A lullaby', 'A work song|1', 'A war song|1', 'A dirge|2', 'Humming to a baby at night: a lullaby.'],
      ['Farmers sing while hoeing the shamba. What kind of song is this?', 'A work song', 'A lullaby|0', 'A wedding song|1', 'A dirge|2', 'Singing while hoeing: a work song.'],
      ['Mourners sing sadly at a burial. What kind of song is this?', 'A dirge', 'A wedding song|1', 'A lullaby|0', 'A work song|1', 'Sad songs at a burial: a dirge.'],
      ['A community sings joyful songs as a bride arrives. What kind of song is this?', 'A wedding song', 'A dirge|2', 'A lullaby|0', 'A work song|1', 'Joyful songs for a bride: a wedding song.'],
      ['Children sing as they play a game. What kind of song is this?', 'A children\'s play song', 'A dirge|2', 'A war song|1', 'A lullaby|0', 'Songs for a game are play songs.'],
    ], [
      ['Which step is the mistake?', 'Step 1: A lullaby is soft.', 'Step 2: It calms a baby.', 'Step 3: So it is a war song.', 'A lullaby puts a baby to sleep.', 2],
      ['Which step is the mistake?', 'Step 1: A work song has a strong beat.', 'Step 2: It keeps workers together.', 'Step 3: So it is sung at bedtime.', 'It is sung while working.', 2],
      ['Which step is the mistake?', 'Step 1: A dirge is sad.', 'Step 2: It is sung for the dead.', 'Step 3: So it is a wedding song.', 'A dirge is a funeral song.', 2],
      ['Which step is the mistake?', 'Step 1: A wedding song is joyful.', 'Step 2: It celebrates a marriage.', 'Step 3: So it is sung at funerals.', 'It is sung at weddings.', 2],
      ['Which step is the mistake?', 'Step 1: Folk songs belong to communities.', 'Step 2: They are passed on by mouth.', 'Step 3: So they are never sung.', 'They are sung.', 2],
    ], [null, 'a', 'a']),
  ...T('bw', 'CREATI.INDIGENOUS_KENYAN_CRAFT.BEADWORK', M('BW_MATERIAL', 'BW_FUNCTION', 'BW_TOOL'),
    ['Beadwork uses beads, thread and a needle.', 'Jewellery shows identity, status and ceremonies.'], [
      ['Which is a material for beadwork?', 'Thread and beads', 'Clay and water|0', 'Wood and nails|0', 'Paper and glue only|0', 'Beadwork uses beads and thread.'],
      ['What does jewellery show in Kenyan communities?', 'Identity, status and ceremonies', 'Only beauty|1', 'Only the price|1', 'Nothing at all|1', 'Jewellery shows identity, status and ceremonies.'],
      ['Which tool is used for beading?', 'A needle', 'A hammer|2', 'A chisel|2', 'A hoe|2', 'A needle is used for beading.'],
      ['Which material holds the beads together?', 'Thread', 'Glue|0', 'Water|0', 'Clay|0', 'Thread holds the beads together.'],
      ['Which is a bead that can be used?', 'A glass bead', 'A brick|0', 'A nail|0', 'A pebble too big to thread|0', 'A glass bead can be used.'],
    ], [
      ['A Maasai girl wears beaded jewellery at a ceremony. What does this show?', 'Her identity and the ceremony', 'Only that it is pretty|1', 'Her height|1', 'The weather|1', 'Her jewellery shows her identity and the ceremony.'],
      ['A learner threads beads with a needle. What is she making?', 'Beaded jewellery', 'A clay pot|0', 'A stool|0', 'A rope|0', 'Threading beads with a needle makes beaded jewellery.'],
      ['Which of these would you use to make a necklace?', 'Beads and thread', 'Bricks and cement|0', 'Paper only|0', 'Clay only|0', 'Beads and thread.'],
      ['Why do some people wear beads?', 'To show identity and for beauty', 'To make noise|1', 'Only to keep warm|1', 'To avoid work|1', 'Beads show identity and add beauty.'],
      ['A bracelet is made in the colours of Kenya. What does it show?', 'Patriotism', 'Sadness|1', 'Weather|1', 'Wealth|1', 'Kenya\'s colours show patriotism.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Beadwork uses small beads.', 'Step 2: Thread joins them.', 'Step 3: So cement is the main material.', 'Beads and thread are used.', 2],
      ['Which step is the mistake?', 'Step 1: Jewellery can mark a ceremony.', 'Step 2: It can show identity.', 'Step 3: So it shows nothing at all.', 'It shows identity and status.', 2],
      ['Which step is the mistake?', 'Step 1: Beads are small.', 'Step 2: A needle passes through them.', 'Step 3: So a hammer is used for beading.', 'A needle is used.', 2],
      ['Which step is the mistake?', 'Step 1: Beads can be glass or plastic.', 'Step 2: Local materials are also used.', 'Step 3: So iron nails are beads.', 'Nails are not beads.', 2],
      ['Which step is the mistake?', 'Step 1: Beadwork is an indigenous craft.', 'Step 2: It is passed on in communities.', 'Step 3: So it is not Kenyan.', 'It is a Kenyan craft.', 2],
    ], [null, 'a', 'b']),
  ...T('sm', 'CREATI.SWIMMING.SWIMMING', M('SM_PENCIL', 'SM_BACK', 'SM_SAFETY'),
    ['A pencil dive enters feet first with a straight body.', 'Swim only with a lifeguard or teacher.'], [
      ['In a pencil dive, how does the body enter the water?', 'Feet first, body straight', 'Head first with arms apart|0', 'Sideways on the belly|0', 'Backwards with arms wide|0', 'A pencil dive enters feet first, body straight.'],
      ['In backstroke the swimmer lies on...', 'The back', 'The front|1', 'The side|1', 'The knees|1', 'In backstroke the swimmer lies on the back.'],
      ['When should a learner swim?', 'With a lifeguard or teacher', 'Alone at any time|2', 'In deep water if you can float|2', 'With a friend of the same age|2', 'Swim only with a lifeguard or teacher.'],
      ['What kick is used in backstroke?', 'A flutter kick', 'A frog kick|1', 'No kick|1', 'A scissor kick|1', 'Backstroke uses a flutter kick.'],
      ['In a crouch dive, where does the diver start?', 'Crouched on the pool edge', 'Standing on a high board|0', 'Lying on the pool floor|0', 'Floating on the back|0', 'A crouch dive starts crouched on the pool edge.'],
    ], [
      ['A swimmer enters the water feet first with arms by her sides. What is this?', 'A pencil dive', 'A crouch dive|0', 'A belly flop|0', 'A backstroke|1', 'Feet first, arms by her sides: a pencil dive.'],
      ['A swimmer lies on his back with alternate arm strokes. What is this?', 'Backstroke', 'Front crawl|1', 'Breaststroke|1', 'Butterfly|1', 'On the back with alternate arms: backstroke.'],
      ['A class wants to swim at a river alone. What should the teacher say?', 'Swim only with a lifeguard at a safe pool', 'Go alone|2', 'Go if the water is shallow|2', 'Go with a friend|2', 'Swim only with a lifeguard at a safe pool.'],
      ['A swimmer crouches on the pool edge before a dive. What is this?', 'A crouch dive', 'A pencil dive|0', 'A backstroke|1', 'A float|0', 'Crouched on the edge: a crouch dive.'],
      ['Why are learners shown a dive by a teacher first?', 'For safety', 'For fun only|2', 'To save time|2', 'To win|2', 'For safety.'],
    ], [
      ['Which step is the mistake?', 'Step 1: A pencil dive is a water entry.', 'Step 2: The body is straight.', 'Step 3: So the head enters first with arms apart.', 'The feet enter first.', 2],
      ['Which step is the mistake?', 'Step 1: Backstroke is a stroke.', 'Step 2: The swimmer faces up.', 'Step 3: So the swimmer lies on the front.', 'The swimmer lies on the back.', 2],
      ['Which step is the mistake?', 'Step 1: Water can be dangerous.', 'Step 2: A lifeguard watches.', 'Step 3: So learners may swim alone anytime.', 'Swim only with a lifeguard or teacher.', 2],
      ['Which step is the mistake?', 'Step 1: A crouch dive starts low.', 'Step 2: The diver is on the pool edge.', 'Step 3: So the diver starts on a high board.', 'The diver starts crouched on the edge.', 2],
      ['Which step is the mistake?', 'Step 1: Backstroke uses the legs.', 'Step 2: The legs flutter.', 'Step 3: So the legs stay still.', 'The legs flutter.', 2],
    ], [null, 'a', 'd']),
  ...T('rg', 'CREATI.KENYAN_INDIGENOUS_GAMES.ROPE_GAMES', M('RG_NAME', 'RG_BENEFIT', 'RG_SKIP'),
    ['Rope games include skipping and tug of war.', 'They build fitness and coordination.'], [
      ['Which is a rope game?', 'Tug of war', 'Football|0', 'Swimming|0', 'Javelin|0', 'Tug of war is a rope game.'],
      ['What do rope games build?', 'Fitness and coordination', 'Only luck|1', 'Nothing|1', 'Only patience|1', 'Rope games build fitness and coordination.'],
      ['How is rope skipping done?', 'Jumping over the rope', 'Pulling the rope|2', 'Swinging it overhead only|2', 'Walking along the rope|2', 'Skipping is jumping over the rope.'],
      ['In tug of war, what do two teams do?', 'Pull a rope in opposite directions', 'Kick a ball|0', 'Race to the finish|0', 'Throw the rope far|0', 'Two teams pull a rope in opposite directions.'],
      ['Which helps skipping look good to music?', 'Jumping to the rhythm', 'Jumping with no beat|2', 'Standing still|2', 'Skipping as fast as possible|2', 'Jumping to the rhythm.'],
    ], [
      ['Two teams pull on the ends of a long rope. What game is this?', 'Tug of war', 'Skipping|0', 'Handball|0', 'Relay race|0', 'Two teams pulling a rope: tug of war.'],
      ['A girl jumps over a swinging rope. What game is this?', 'Rope skipping', 'Tug of war|0', 'Handball|0', 'Javelin|0', 'Jumping a swinging rope: skipping.'],
      ['A teacher says rope games help fitness. What does this mean?', 'They keep the body strong and healthy', 'They make people weak|1', 'They waste time|1', 'They only build friendships|1', 'They keep the body strong and healthy.'],
      ['A class skips to a drum beat. What does this build?', 'Rhythm and coordination', 'Only strength|1', 'Only speed|1', 'Only flexibility|1', 'Skipping to a beat builds rhythm and coordination.'],
      ['Which game needs teamwork most?', 'Tug of war', 'Skipping alone|2', 'Running alone|2', 'Swimming alone|2', 'Tug of war needs teamwork most.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Rope games use a rope.', 'Step 2: Tug of war is one.', 'Step 3: So football is a rope game.', 'Tug of war is a rope game.', 2],
      ['Which step is the mistake?', 'Step 1: Rope games need moving.', 'Step 2: They build fitness.', 'Step 3: So they weaken the body.', 'They strengthen the body.', 2],
      ['Which step is the mistake?', 'Step 1: Skipping uses a rope.', 'Step 2: The rope swings.', 'Step 3: So one sits down to skip.', 'One jumps over the rope.', 2],
      ['Which step is the mistake?', 'Step 1: Tug of war has two teams.', 'Step 2: They pull in opposite directions.', 'Step 3: So they push the rope together.', 'They pull.', 2],
      ['Which step is the mistake?', 'Step 1: Music has a beat.', 'Step 2: Skipping can match it.', 'Step 3: So skipping must be silent.', 'Skipping can match a rhythm.', 2],
    ], [null, 'a', 'd']),
  ...T('sv', 'APPREC.ANALYSIS_OF_CREATIVE_ART.SPORTS_VALUES', M('SV_CHEAT', 'SV_VALUE', 'SV_TEAM'),
    ['Fair play, honesty and respect are values of sport.', 'Cheating spoils sport.'], [
      ['Which spoils clean sport?', 'Cheating', 'Fair play|1', 'Teamwork|2', 'Respect|2', 'Cheating spoils clean sport.'],
      ['Which is a value of clean sport?', 'Fair play', 'Winning at any cost|0', 'Bullying|0', 'Lying|0', 'Fair play is a value of clean sport.'],
      ['What matters in a team game?', 'Teamwork and respect', 'Only winning|0', 'Only the best player|2', 'Playing alone|2', 'Teamwork and respect matter in a team game.'],
      ['Which shows respect in sport?', 'Shaking hands after a match', 'Insulting the referee|0', 'Refusing to play|2', 'Pushing a player|0', 'Shaking hands after a match shows respect.'],
      ['What should you do if you lose a game?', 'Accept it with respect', 'Blame the team|2', 'Walk away angrily|2', 'Cheat next time|0', 'Accept defeat with respect.'],
    ], [
      ['A player lies about a foul to win. What is this?', 'Cheating', 'Fair play|1', 'Teamwork|2', 'Respect|2', 'Lying about a foul is cheating.'],
      ['A team shakes hands after a hard match. Which value is this?', 'Respect', 'Cheating|0', 'Anger|2', 'Pride|2', 'Shaking hands is respect.'],
      ['A player helps up an opponent who fell. Which value is this?', 'Fair play', 'Cheating|0', 'Anger|2', 'Greed|0', 'Helping up an opponent is fair play.'],
      ['A team passes the ball to everyone. Which value is this?', 'Teamwork', 'Selfishness|2', 'Cheating|0', 'Pride|2', 'Passing to everyone is teamwork.'],
      ['A player takes a banned drug to win. What does this do to sport?', 'It spoils clean sport', 'It makes sport clean|0', 'It is allowed|0', 'It helps teamwork|0', 'A banned drug spoils clean sport.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Sport has rules.', 'Step 2: Players follow them.', 'Step 3: So cheating is part of sport.', 'Cheating spoils sport.', 2],
      ['Which step is the mistake?', 'Step 1: Clean sport has values.', 'Step 2: Fair play is one.', 'Step 3: So cheating is a value.', 'Cheating is not a value.', 2],
      ['Which step is the mistake?', 'Step 1: A team game needs many players.', 'Step 2: They work together.', 'Step 3: So only winning matters.', 'Teamwork and respect matter.', 2],
      ['Which step is the mistake?', 'Step 1: Sport teaches honesty.', 'Step 2: Honest players tell the truth.', 'Step 3: So lying is acceptable.', 'Lying is not acceptable.', 2],
      ['Which step is the mistake?', 'Step 1: Drugs harm players.', 'Step 2: They are banned in sport.', 'Step 3: So drugs help clean sport.', 'Drugs spoil clean sport.', 2],
    ], [null, 'a', 'a']),
];
