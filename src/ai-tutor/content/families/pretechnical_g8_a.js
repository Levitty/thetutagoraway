// ============================================================================
// GRADE 8 PRE-TECHNICAL STUDIES, FOUNDATIONS AND COMMUNICATION (10 skills): Fire Safety, Data Safety, Plane Geometry, Dimensioning, Plain Scale
// Drawing and Visual Programming. Written offline from the KICD design through the curriculum map. Every wrong answer names the library
// misconception it reveals. All stay reviewed:false until a teacher signs them off: they reach no child. Fire, data-safety and drawing
// statements are to be confirmed by a teacher. Extinguishing a fire is practical and is never asked as an action for children to try.
// ============================================================================
import { T } from './pretechnical_g8_lib.js';

const M = (...s) => s.map(x => `M_PT8_${x}`);
const FS = 'FOUNDA.FIRE_SAFETY.', DS = 'FOUNDA.DATA_SAFETY.', PG = 'COMMUN.PLANE_GEOMETRY.', DM = 'COMMUN.DIMENSIONING.', PS = 'COMMUN.PLAIN_SCALE_DRAWING.', VP = 'COMMUN.VISUAL_PROGRAMMING.';

export const FAMILIES = [
  ...T('fc', 'FOUNDA.FIRE_SAFETY.FIRE_CAUSES', M('FC_NATURE_ONLY', 'FC_WIRING', 'FC_FUEL'),
    ['Think of the fires that start in homes and schools.', 'Most fires start from something people did or forgot to do.'], [
      ['Which is a common cause of fires in homes?', 'A candle or stove left burning unattended', 'Only lightning striking the house|0', 'A switched-off lamp that is still plugged in|1', 'Fires at home almost always start by themselves|0', 'Most home fires start from something left burning unattended.'],
      ['Which can cause an electrical fire?', 'Overloaded sockets or damaged wires', 'A clean switch with a plastic cover|1', 'A switched-off lamp in an empty room|1', 'A new bulb that is lit|1', 'Overloaded sockets and damaged wires get hot and can start a fire.'],
      ['Why must paraffin be kept away from a stove?', 'Its vapour can catch fire easily', 'It is heavy and may fall|2', 'It only catches fire if it is spilt on the flame|2', 'It only spoils the food|2', 'Paraffin vapour catches fire easily, so keep it away from heat.'],
      ['Which of these starts a fire through human carelessness?', 'A cigarette thrown away while still lit', 'A cloud passing over|0', 'A cold wind over dry leaves|0', 'Rain on a tin roof|0', 'A lit cigarette thrown away is human carelessness.'],
      ['Which is a natural cause of a bush fire?', 'Lightning striking dry grass', 'A child playing with matches|0', 'A faulty cooker left on|1', 'A rubbish heap left burning|0', 'Lightning striking dry grass is a natural cause.'],
    ], [
      ['Achieng plugs a heater, a kettle and an iron into one socket. What may happen?', 'The socket may overheat and start a fire', 'The socket will only make a noise|1', 'The appliances will work faster|1', 'Nothing, the plug is plastic|1', 'One socket with many appliances may overheat and start a fire.'],
      ['A shop keeps petrol in a bottle near the cooker. What is wrong?', 'The fuel can catch fire from the flame', 'The bottle is too small|2', 'Petrol only burns if it touches the flame directly|2', 'It only makes the shop smell|2', 'Petrol near a flame can catch fire.'],
      ['Juma lights a candle and goes to sleep. What may cause a fire?', 'The unattended candle may fall or burn down', 'The candle will go out by itself|0', 'Candles are safe if the door is shut|0', 'Only lightning starts bedroom fires|0', 'An unattended candle may fall or burn down and start a fire.'],
      ['A farmer burns rubbish and leaves while it still burns in dry weather. What is the danger?', 'Sparks can spread to dry grass and start a fire', 'The rubbish will turn to ash at once|0', 'Fires never spread in dry weather|0', 'Only lightning starts farm fires|0', 'Sparks from rubbish left burning can spread to dry grass.'],
      ['Why is a damaged wire a danger at school?', 'It can spark and start a fire', 'It only looks untidy|1', 'It only wastes a little power|1', 'It is safe when switched on|1', 'A damaged wire can spark and start a fire.'],
    ], [
      ['Which step is the mistake when Wekesa says all fires come from nature?', 'Step 1: A fire starts at a home.', 'Step 2: The cause is an unattended stove.', 'Step 3: Wekesa says fires start only from lightning and the sun.', 'Most fires are caused by people, such as stoves and candles left unattended.', 0],
      ['Which step is the mistake when Fatuma says a damaged wire is harmless?', 'Step 1: A wire has a cracked cover.', 'Step 2: The wire is plugged into a socket.', 'Step 3: Fatuma says it cannot start a fire.', 'A damaged wire can overheat or spark and start a fire.', 1],
      ['Which step is the mistake when Karanja says fuel near a stove is safe?', 'Step 1: Paraffin burns when lit.', 'Step 2: A stove has a flame.', 'Step 3: Karanja says paraffin can stand next to the stove safely.', 'Fuel stored near a flame can catch fire, so it is kept away from heat.', 2],
      ['Which step is the mistake when Rose says only lightning starts bush fires?', 'Step 1: Dry grass burns easily.', 'Step 2: A lit cigarette can fall into dry grass.', 'Step 3: Rose says people can never start a bush fire.', 'People can also start bush fires by carelessness.', 0],
      ['Which step is the mistake when Dan says many plugs in one socket is safe?', 'Step 1: Each appliance uses electricity.', 'Step 2: A socket can carry only so much current.', 'Step 3: Dan says any number of appliances can share it without danger.', 'An overloaded socket can overheat and start a fire.', 1],
    ], [null, 'a', null]),
  ...T('fp', 'FOUNDA.FIRE_SAFETY.FIRE_PREVENT', M('FP_MATCHES', 'FP_EXITS', 'FP_UNATTENDED'),
    ['Think about what keeps a fire from starting.', 'Safe habits stop fires before they begin.'], [
      ['Where should matches and lighters be kept?', 'Out of the reach of young children', 'On a low table near the cooker|0', 'In the open on the floor|0', 'In the child\'s school bag|0', 'Keep matches and lighters out of reach of young children.'],
      ['Which action helps people escape from a fire?', 'Keeping all exits clear and unlocked', 'Locking the doors to keep the smoke in|1', 'Piling boxes by the exit|1', 'Closing the windows and standing near them|1', 'Clear, unlocked exits help people escape.'],
      ['What should you do before leaving a room with a burning candle?', 'Put out the candle before you leave', 'Leave it burning till you return|2', 'Move it near the curtains|2', 'Ask a small child to watch it|2', 'Put out the candle before you leave.'],
      ['How should a gas cylinder be stored?', 'Upright in a ventilated place away from heat', 'Lying flat next to a lit jiko|2', 'In a closed hot cupboard|2', 'Under a bed in a closed room|2', 'Store a gas cylinder upright, ventilated and away from heat.'],
      ['What does a fire drill help people to do?', 'Leave the building quickly and safely', 'Start a small fire on purpose|1', 'Practise locking the doors|1', 'Hide under desks until the fire dies|1', 'A fire drill helps people leave quickly and safely.'],
    ], [
      ['A school keeps the door of the dormitory locked all night. What is wrong?', 'People cannot escape quickly if there is a fire', 'The keys damage the door|1', 'Nothing, a locked door protects from fire|1', 'It is only too quiet|1', 'A locked door stops people escaping.'],
      ['Mother is cooking and the phone rings in another room. What should she do?', 'Switch off the stove or ask someone to watch it', 'Go and talk while the food cooks|2', 'Turn the flame up so it cooks faster|2', 'Leave it and sleep|2', 'Switch off the stove or ask someone to watch it.'],
      ['A child finds a box of matches on the table. What is the safe action?', 'Give it to an adult to keep it out of reach', 'Play with them to see how they work|0', 'Hide them for later|0', 'Leave them on the table|0', 'Give the matches to an adult.'],
      ['A shopkeeper sees a cable with a cracked cover. What should he do?', 'Switch off and have it repaired by an electrician', 'Wrap it in a wet cloth|1', 'Leave it, it will mend itself|1', 'Hide it behind the shelves|1', 'Switch off and have an electrician repair it.'],
      ['How can a school prepare for a fire?', 'Hold fire drills and keep the exits clear', 'Lock the exits|1', 'Keep fuel by the doors|2', 'Never talk about fires|1', 'Fire drills and clear exits prepare a school.'],
    ], [
      ['Which step is the mistake when Owino keeps matches within a child\'s reach?', 'Step 1: Matches can start a fire.', 'Step 2: Small children are curious.', 'Step 3: Owino leaves the matches on a low shelf.', 'Matches are kept out of the reach of children.', 0],
      ['Which step is the mistake when Halima blocks the exit with boxes?', 'Step 1: A store has one door.', 'Step 2: Boxes are stacked outside it.', 'Step 3: Halima says the exit is still safe in a fire.', 'Exits must be kept clear so people can escape.', 1],
      ['Which step is the mistake when Peter goes out leaving the stove on?', 'Step 1: The stove is lit.', 'Step 2: Peter goes to the shop.', 'Step 3: He says the stove can burn alone until he returns.', 'A stove or candle must never be left burning unattended.', 2],
      ['Which step is the mistake when Mercy locks the school door during a drill?', 'Step 1: The fire bell rings.', 'Step 2: Learners walk to the door.', 'Step 3: Mercy locks the door so nobody can leave.', 'Exits stay unlocked so people can leave quickly.', 1],
      ['Which step is the mistake when Sam leaves his lighter on the bed?', 'Step 1: A lighter makes a flame.', 'Step 2: His little brother is playing in the room.', 'Step 3: Sam says the lighter can stay there.', 'Lighters are kept away from children.', 0],
    ], [null, 'b', null]),
  ...T('dt', 'FOUNDA.DATA_SAFETY.DATA_THREATS', M('DT_NOT_IMPORTANT', 'DT_VIRUS_ONLY', 'DT_THEFT'),
    ['Think about what would be lost if the phone or computer failed.', 'A device can be harmed in more ways than one.'], [
      ['Why is data on a device worth protecting?', 'It is hard to replace and may be private', 'It is not important|0', 'It can always be found again|0', 'It is only useful on the day it is saved|0', 'Data is hard to replace and may be private.'],
      ['How can a virus reach a computer?', 'Through the internet, flash disks and unknown files', 'Only through the internet|1', 'Only when the computer is off|1', 'Only from new computers|1', 'Viruses come through the internet, flash disks and unknown files.'],
      ['Which is a threat to the data on a phone?', 'The phone being stolen or lost', 'A clean screen|2', 'A new phone case|2', 'A charger in a drawer|2', 'A stolen or lost phone takes the data with it.'],
      ['Which of these can destroy data on a computer?', 'A power failure while a file is being saved', 'Shutting down with the correct steps|0', 'Saving on a flash disk|0', 'Cleaning the keyboard|0', 'A power failure while saving can destroy data.'],
      ['What does malware do?', 'Harms a device or steals or damages its data', 'Cleans the device|1', 'Charges the battery|1', 'Makes backups|1', 'Malware harms a device or steals or damages data.'],
    ], [
      ['Beatrice drops her phone in a river. What was at risk?', 'Her photos, messages and schoolwork', 'Nothing, data is not important|0', 'Only the phone cover|2', 'Only the sim number|0', 'Her photos, messages and schoolwork were at risk.'],
      ['A flash disk from a friend makes a computer slow and files vanish. What is likely?', 'A virus came from the flash disk', 'Viruses only come from the internet|1', 'The files were too big|0', 'Flash disks cannot carry viruses|1', 'A virus came from the flash disk.'],
      ['A thief takes a school laptop. What is the main danger to data?', 'The thief can read or lose the data on it', 'The data is safe with the thief|2', 'Only the laptop is lost, not the data|2', 'Only the charger is lost|2', 'The thief can read or lose the data.'],
      ['A student deletes a file by mistake and has no copy. What kind of threat is this?', 'Accidental deletion', 'Theft|2', 'A virus|1', 'A power failure|0', 'Deleting by mistake with no copy is accidental deletion.'],
      ['Why do schools worry about hackers?', 'They can enter a system and steal or change data', 'They only make computers look nice|1', 'They repair computers|1', 'They only visit when the power is off|1', 'Hackers can enter a system and steal or change data.'],
    ], [
      ['Which step is the mistake when Ian says data is not valuable?', 'Step 1: His phone holds his schoolwork.', 'Step 2: The phone gets lost.', 'Step 3: Ian says nothing important was lost.', 'Schoolwork and photos are hard to replace and may be private.', 0],
      ['Which step is the mistake when Ruth says viruses only come from the internet?', 'Step 1: A virus is harmful software.', 'Step 2: A flash disk can carry files.', 'Step 3: Ruth says a flash disk can never carry a virus.', 'A flash disk can carry a virus as well as the internet.', 1],
      ['Which step is the mistake when Tom says a stolen phone is no risk to data?', 'Step 1: A thief takes a phone.', 'Step 2: The phone holds photos and messages.', 'Step 3: Tom says the data is safe from the thief.', 'Theft or loss of a device is a threat to its data.', 2],
      ['Which step is the mistake when Zawadi says only hackers harm data?', 'Step 1: Hackers are a threat.', 'Step 2: A power cut can also harm a file being saved.', 'Step 3: Zawadi says there are no other threats.', 'Data is threatened by viruses, theft, power failure and accidents too.', 1],
      ['Which step is the mistake when Eric says a virus helps a computer?', 'Step 1: Viruses are malware.', 'Step 2: They spread in files.', 'Step 3: Eric says a virus keeps the computer healthy.', 'A virus harms a device and its data.', 1],
    ], [null, 'b', null]),
  ...T('dp', 'FOUNDA.DATA_SAFETY.DATA_PROTECT', M('DP_PASSWORD_SHARE', 'DP_BACKUP', 'DP_UNKNOWN_LINK'),
    ['Think about what keeps a second copy and a secret safe.', 'Protect the device, the password and the copies.'], [
      ['What should you do with your password?', 'Keep it secret and share it with nobody', 'Share it with a close friend|0', 'Write it on the device|0', 'Tell a classmate who asks|0', 'Keep your password secret and share it with nobody.'],
      ['Why make a backup copy of important files?', 'To keep a copy if the device is lost or fails', 'A second copy is never needed|1', 'To make the device faster|1', 'So the first copy can be deleted|1', 'A backup copy keeps your files if the device is lost or fails.'],
      ['What should you do with a link sent by a stranger?', 'Not open it and tell a trusted adult', 'Open it to see what is inside|2', 'Send it to your friends|2', 'Open it if it looks friendly|2', 'Do not open a stranger\'s link; tell a trusted adult.'],
      ['Which is a strong password?', 'A long mix of letters, numbers and symbols', 'Your first name|0', '1234|0', 'password|0', 'A long mix of letters, numbers and symbols is strong.'],
      ['What does antivirus software do?', 'Finds and removes harmful programs', 'Makes the keyboard clean|1', 'Charges the phone|1', 'Lets friends use your password safely|0', 'Antivirus finds and removes harmful programs.'],
    ], [
      ['Wanjiku shares her phone password with a friend. What can happen?', 'The friend may read or change her private data', 'The phone works faster|0', 'Nothing, friends can always be trusted|0', 'The password gets stronger|0', 'The friend may read or change her private data.'],
      ['A school keeps all its records on one computer with no copy. What is the risk?', 'All the records are lost if the computer fails', 'One computer is safer|1', 'No copy makes it faster|1', 'Computers never fail|1', 'With no copy, a failure loses all the records.'],
      ['A message says you won a prize and asks you to open a link. What should you do?', 'Not open it, as it may carry a virus or trick', 'Open it before the prize is gone|2', 'Forward it to the class|2', 'Reply with your password|0', 'Do not open it; it may carry a virus or trick.'],
      ['Which action protects the data on a lost school tablet?', 'A screen lock with a password', 'Writing the password on the cover|0', 'Leaving it open|0', 'Turning off the lock|0', 'A screen lock with a password protects it.'],
      ['How often should antivirus software be updated?', 'Regularly, to find new harmful programs', 'Never, the first version is enough|1', 'Only when the computer is sold|1', 'Only when it breaks|1', 'Update antivirus regularly to catch new threats.'],
    ], [
      ['Which step is the mistake when Kevin shares his password with his friend?', 'Step 1: A password protects the account.', 'Step 2: Anyone with it can enter the account.', 'Step 3: Kevin says sharing it is safe.', 'A password is kept secret and shared with nobody.', 0],
      ['Which step is the mistake when Mary keeps only one copy of her essay?', 'Step 1: The essay is stored on a flash disk.', 'Step 2: The flash disk can be lost.', 'Step 3: Mary says no second copy is needed.', 'A backup copy on another device keeps the essay safe.', 1],
      ['Which step is the mistake when Paul opens a link from a stranger?', 'Step 1: A message arrives from an unknown sender.', 'Step 2: It has a link.', 'Step 3: Paul says it is safe to open.', 'Unknown links can carry viruses, so they are not opened.', 2],
      ['Which step is the mistake when Sheila writes her password on a note beside her phone?', 'Step 1: A password protects the phone.', 'Step 2: Others can see the note.', 'Step 3: Sheila says the password is still secret.', 'A password must be kept secret, not left where others can read it.', 0],
      ['Which step is the mistake when Ben says antivirus is not needed?', 'Step 1: Viruses spread through files.', 'Step 2: Antivirus finds them.', 'Step 3: Ben says antivirus is of no use.', 'Antivirus software finds and removes harmful programs.', 1],
    ], [null, 'c', null]),
  ...T('di', 'COMMUN.PLANE_GEOMETRY.DRAW_INSTRUMENTS', M('DI_TOOL_MIX', 'DI_TSQUARE', 'DI_PROTRACTOR'),
    ['Match the instrument to its job.', 'Each drawing instrument has one main use.'], [
      ['Which instrument is used to draw circles and arcs?', 'A compass', 'A set square|0', 'A protractor|2', 'A T-square|1', 'A compass draws circles and arcs.'],
      ['What does a T-square draw?', 'Horizontal lines along the board', 'Angles of any size|2', 'Circles|0', 'Curves through points|0', 'A T-square draws horizontal lines.'],
      ['What does a protractor measure?', 'Angles', 'Lengths of lines|2', 'Areas|2', 'Horizontal lines|1', 'A protractor measures angles.'],
      ['Which instruments draw upright and slanting lines at set angles?', 'Set squares', 'A pair of compasses|0', 'A T-square alone|1', 'A protractor alone|2', 'Set squares draw upright and slanted lines at set angles.'],
      ['Which instrument measures the length of a line?', 'A ruler', 'A protractor|2', 'A T-square|1', 'A pair of compasses|0', 'A ruler measures length.'],
    ], [
      ['Achola wants to draw a circle of radius 3 cm. Which instrument does she use?', 'A compass', 'A set square|0', 'A protractor|2', 'A T-square|1', 'A compass draws a circle.'],
      ['Brian slides an instrument along the edge of the board to draw parallel lines. What is it?', 'A T-square', 'A protractor|2', 'A compass|0', 'A set square|0', 'Sliding along the board edge for parallel lines is a T-square.'],
      ['Cynthia must measure the angle at a corner of a drawing. What does she use?', 'A protractor', 'A ruler|2', 'A T-square|1', 'A set square|0', 'A protractor measures the angle.'],
      ['David must draw a line at 45 degrees. Which instrument helps him?', 'A 45 degree set square', 'A pair of compasses|0', 'A ruler|2', 'A T-square alone|1', 'A 45 degree set square.'],
      ['Esther needs to measure a line 12 cm long. Which instrument does she use?', 'A ruler', 'A compass|0', 'A protractor|2', 'A T-square|1', 'A ruler measures 12 cm.'],
    ], [
      ['Which step is the mistake when Gideon says the T-square measures angles?', 'Step 1: A T-square has a long blade.', 'Step 2: The head slides on the board edge.', 'Step 3: Gideon says it measures angles.', 'A T-square draws horizontal lines. A protractor measures angles.', 1],
      ['Which step is the mistake when Hilda says a set square draws circles?', 'Step 1: A set square is a triangle.', 'Step 2: It has a right angle.', 'Step 3: Hilda says it draws circles.', 'A compass draws circles. A set square draws upright and slanting lines.', 0],
      ['Which step is the mistake when Isaac says a protractor measures length?', 'Step 1: A protractor is half a circle.', 'Step 2: It has degrees marked on it.', 'Step 3: Isaac says it measures length.', 'A protractor measures angles. A ruler measures length.', 2],
      ['Which step is the mistake when Judy says a compass draws horizontal lines?', 'Step 1: A compass has a point and a pencil.', 'Step 2: It turns around the point.', 'Step 3: Judy says it draws horizontal lines.', 'A compass draws circles and arcs.', 0],
      ['Which step is the mistake when Kofi uses a ruler to measure an angle?', 'Step 1: A ruler has a scale.', 'Step 2: It measures length.', 'Step 3: Kofi says it measures angles.', 'A protractor measures angles.', 2],
    ], [null, 'a', null]),
  ...T('dl', 'COMMUN.PLANE_GEOMETRY.DRAW_LAYOUT', M('DL_TITLE_TOP', 'DL_NO_BORDER', 'DL_A4'),
    ['Picture a real drawing sheet.', 'A sheet has a border, a title block and a working area.'], [
      ['Where is the title block on a drawing sheet?', 'At the bottom right of the sheet', 'At the top left|0', 'In the middle|0', 'Along the top edge|0', 'The title block is at the bottom right.'],
      ['What is the border of a drawing sheet?', 'A frame drawn a little inside the edges', 'A line across the middle|1', 'The very edge of the paper|1', 'A line under the title block|0', 'The border is a frame a little inside the edges.'],
      ['What is the size of an A4 sheet?', '297 by 210 millimetres', '420 by 297 millimetres|2', '594 by 420 millimetres|2', '210 by 148 millimetres|2', 'A4 is 297 by 210 millimetres.'],
      ['Which information goes in the title block?', 'The name, title, scale, date and sheet number', 'Only the drawing|0', 'Only the border|1', 'Only a picture|0', 'The title block holds name, title, scale, date and sheet number.'],
      ['Why does a sheet have a border?', 'To frame the drawing and show where it ends', 'To use up the ink|1', 'To make the paper stronger|1', 'To show where the title block goes|0', 'The border frames the drawing.'],
    ], [
      ['Lilian looks for the scale of a drawing. Where does she look?', 'In the title block at the bottom right', 'Top left|0', 'Along the border|1', 'In the working area|0', 'The scale is in the title block, bottom right.'],
      ['Moses forgets to draw the frame on his sheet. What did he leave out?', 'The border', 'The title block|0', 'The working area|1', 'The paper size|2', 'The frame is the border.'],
      ['A teacher says the paper is 297 by 210 millimetres. Which size is it?', 'A4', 'A3|2', 'A2|2', 'A5|2', '297 by 210 mm is A4.'],
      ['Naomi must write her name and the date on the sheet. Where does she put them?', 'In the title block', 'In the working area|1', 'Outside the border|1', 'Along the top edge|0', 'Name and date go in the title block.'],
      ['What is the working area of a drawing sheet?', 'The space inside the border where the drawing is made', 'Outside the border|1', 'The title block|0', 'The cut edge|1', 'The working area is inside the border.'],
    ], [
      ['Which step is the mistake when Oscar puts the title block at the top?', 'Step 1: A sheet has a title block.', 'Step 2: It gives the title and scale.', 'Step 3: Oscar says it goes at the top left.', 'The title block is at the bottom right of the sheet.', 0],
      ['Which step is the mistake when Pendo leaves out the border?', 'Step 1: She pins the sheet to the board.', 'Step 2: She draws the title block.', 'Step 3: She says no border is needed.', 'A border frames the drawing a little inside the edges.', 1],
      ['Which step is the mistake when Quincy says A4 is 420 by 297 millimetres?', 'Step 1: Sizes are in millimetres.', 'Step 2: A3 is bigger than A4.', 'Step 3: Quincy says A4 is 420 by 297 millimetres.', 'A4 is 297 by 210 millimetres.', 2],
      ['Which step is the mistake when Rita draws outside the border?', 'Step 1: She draws the border.', 'Step 2: The border shows the working area.', 'Step 3: She draws the shapes outside it.', 'The drawing is made inside the border.', 1],
      ['Which step is the mistake when Simon puts the date in the working area?', 'Step 1: A sheet has a title block.', 'Step 2: It holds the date.', 'Step 3: Simon writes the date among the shapes.', 'The date goes in the title block.', 0],
    ], [null, 'b', null]),
  ...T('dm', 'COMMUN.DIMENSIONING.DIM_TYPES', M('DM_LINE_MIX', 'DM_UNITS', 'DM_OBJECT_LINE'),
    ['Think of a dimensioned drawing.', 'Dimension lines are thin and have arrowheads.'], [
      ['Which line has arrowheads and shows the size of a part?', 'The dimension line', 'The extension line|0', 'The object line|2', 'The centre line|0', 'The dimension line has arrowheads and shows the size.'],
      ['In which unit are sizes normally given on a drawing?', 'Millimetres', 'Metres|1', 'Kilometres|1', 'Centimetres only|1', 'Sizes are normally in millimetres.'],
      ['Which line is thick and shows the shape of the object?', 'The object line', 'The dimension line|2', 'The extension line|0', 'The leader line|0', 'The object line is thick and shows the shape.'],
      ['Which lines stretch out from the object to show where a dimension starts?', 'Extension lines', 'Object lines|2', 'Dimension lines|0', 'Border lines|0', 'Extension lines stretch out from the object.'],
      ['Where is the figure written on a dimension line?', 'Above the dimension line', 'Below the border line|0', 'Inside the object|2', 'Beside the title block|0', 'The figure is written above the dimension line.'],
    ], [
      ['Tabitha sees a thin line with arrowheads at both ends and a number above it. What is it?', 'A dimension line', 'An extension line|0', 'An object line|2', 'A border line|0', 'Thin with arrowheads and a number: a dimension line.'],
      ['A drawing of a small bolt shows 25. Which unit is it, unless stated otherwise?', 'Millimetres', 'Metres|1', 'Kilometres|1', 'Centimetres only|1', '25 means millimetres unless stated.'],
      ['Uzma traces the thick outline of a drawing. Which line is she tracing?', 'The object line', 'The dimension line|2', 'The extension line|0', 'The leader line|0', 'The thick outline is the object line.'],
      ['A thin line leaves a corner of the object and goes past the dimension line. What is it?', 'An extension line', 'An object line|2', 'A dimension line|0', 'A border line|0', 'A thin line from a corner past the dimension line is an extension line.'],
      ['A line with an arrow points to a note about the hole. What is it called?', 'A leader line', 'An object line|2', 'A dimension line|0', 'An extension line|0', 'A line with an arrow to a note is a leader line.'],
    ], [
      ['Which step is the mistake when Victor says dimension lines are thick?', 'Step 1: Lines on a drawing differ.', 'Step 2: Object lines are thick.', 'Step 3: Victor says dimension lines are thick too.', 'Dimension lines are thin. Object lines are thick.', 2],
      ['Which step is the mistake when Winnie says sizes are in metres?', 'Step 1: A drawing shows a small part.', 'Step 2: The size is a whole number.', 'Step 3: Winnie says the size is in metres.', 'Sizes on drawings are normally in millimetres.', 1],
      ['Which step is the mistake when Xavier calls the extension line a dimension line?', 'Step 1: Both are thin lines.', 'Step 2: One has arrowheads.', 'Step 3: Xavier says the line without arrowheads is the dimension line.', 'The dimension line has arrowheads. Extension lines stretch from the object.', 0],
      ['Which step is the mistake when Yusuf says the figure goes below the border?', 'Step 1: A dimension line shows a size.', 'Step 2: A figure gives the size.', 'Step 3: Yusuf puts the figure below the border.', 'The figure is written above the dimension line.', 0],
      ['Which step is the mistake when Zainabu uses the object line as the dimension line?', 'Step 1: The object line is thick.', 'Step 2: The dimension line is thin.', 'Step 3: Zainabu uses the thick line as the dimension line.', 'The dimension line is thin and has arrowheads.', 2],
    ], [null, 'a', null]),
  ...T('dr', 'COMMUN.DIMENSIONING.DIM_READ', M('DR_ADD', 'DR_DIAMETER', 'DR_UNIT'),
    ['Add the parts for the whole, and double the radius for the diameter.', 'A size always has a unit.'], [
      ['A part has two sections 30 mm and 45 mm long. What is the overall length?', '75 mm', '15 mm|0', '1 350 mm|0', '30 mm|0', 'Add the sections: 30 + 45 = 75 mm.'],
      ['The radius of a circle is 20 mm. What is its diameter?', '40 mm', '10 mm|1', '20 mm|1', '400 mm|1', 'Diameter = 2 x radius = 40 mm.'],
      ['What must be written with a dimension?', 'The number and the unit', 'Only the number|2', 'Only the unit|2', 'Only the object name|2', 'A dimension needs the number and the unit.'],
      ['A bar 120 mm long has a part of 45 mm. What is the length of the rest?', '75 mm', '165 mm|0', '45 mm|0', '120 mm|0', '120 - 45 = 75 mm.'],
      ['The diameter of a hole is 50 mm. What is its radius?', '25 mm', '100 mm|1', '50 mm|1', '5 mm|1', 'Radius = diameter / 2 = 25 mm.'],
    ], [
      ['A plank has sections of 60 mm, 40 mm and 25 mm. What is the overall length?', '125 mm', '25 mm|0', '100 mm|0', '60 mm|0', '60 + 40 + 25 = 125 mm.'],
      ['A pipe has radius 15 mm. A learner needs the diameter. What does he write?', '30 mm', '7.5 mm|1', '15 mm|1', '225 mm|1', 'Diameter = 2 x 15 = 30 mm.'],
      ['A drawing shows a length as 80. What is missing?', 'The unit, such as millimetres', 'The border|2', 'The title|2', 'The date|2', 'The unit is missing.'],
      ['A rod is 200 mm long. A part of 85 mm is cut. How long is the rest?', '115 mm', '285 mm|0', '85 mm|0', '125 mm|0', '200 - 85 = 115 mm.'],
      ['A wheel has diameter 90 mm. What is its radius?', '45 mm', '180 mm|1', '90 mm|1', '9 mm|1', 'Radius = 90 / 2 = 45 mm.'],
    ], [
      ['Which step is the mistake when Adam subtracts to find the overall length of 30 mm and 45 mm?', 'Step 1: The part has two sections.', 'Step 2: The overall length is the whole.', 'Step 3: Adam subtracts and gets 15 mm.', 'Add the sections: 30 plus 45 is 75 mm.', 0],
      ['Which step is the mistake when Beth says the diameter is half the radius?', 'Step 1: The radius is 20 mm.', 'Step 2: The diameter goes right across the circle.', 'Step 3: Beth says the diameter is 10 mm.', 'The diameter is twice the radius: 40 mm.', 1],
      ['Which step is the mistake when Chris writes only 75 as a dimension?', 'Step 1: He added the sections.', 'Step 2: The total is 75.', 'Step 3: He writes only 75 with no unit.', 'A dimension needs a unit, normally millimetres.', 2],
      ['Which step is the mistake when Diana adds to find a missing part of 120 mm with 45 mm known?', 'Step 1: The whole is 120 mm.', 'Step 2: One part is 45 mm.', 'Step 3: Diana adds and gets 165 mm.', 'Subtract the known part from the whole: 120 minus 45 is 75 mm.', 0],
      ['Which step is the mistake when Eli says the radius is double the diameter?', 'Step 1: The diameter is 50 mm.', 'Step 2: The radius is half of it.', 'Step 3: Eli says the radius is 100 mm.', 'The radius is half the diameter: 25 mm.', 1],
    ], [null, 'c', null]),
  ...T('sc', 'COMMUN.PLAIN_SCALE_DRAWING.PLAIN_SCALE', M('SC_INVERT', 'SC_CALC', 'SC_ENLARGE'),
    ['A scale compares the drawing with the real object.', 'To find the real length, multiply the drawing length by the scale number.'], [
      ['What does a scale of 1:50 mean?', 'One unit on the drawing stands for 50 on the object', 'The drawing is 50 times bigger|0', 'The object is 50 times smaller than the drawing|0', 'The drawing is 50 times the object\'s size|2', '1:50 means one unit on the drawing stands for 50 on the object.'],
      ['A line is 4 cm long on a drawing of scale 1:50. What is the real length?', '200 cm', '0.08 cm|1', '54 cm|1', '46 cm|1', 'Real length = 4 x 50 = 200 cm.'],
      ['What does a scale of 2:1 mean?', 'The drawing is twice as big as the object', 'Half as big|2', 'The same size|2', 'The object is twice as big|0', '2:1 makes the drawing twice as big as the object.'],
      ['What does a scale of 1:1 mean?', 'The drawing is the same size as the object', 'Twice the size|2', 'Half the size|2', 'Ten times the size|2', '1:1 is full size.'],
      ['A wall is 300 cm long. What length is drawn at scale 1:50?', '6 cm', '15 000 cm|1', '350 cm|1', '250 cm|1', 'Drawing length = 300 / 50 = 6 cm.'],
    ], [
      ['A room plan has scale 1:100. A wall measures 5 cm on the plan. What is the real length?', '500 cm', '0.05 cm|1', '105 cm|1', '95 cm|1', 'Real length = 5 x 100 = 500 cm.'],
      ['A drawing of a small screw is at scale 5:1. What does this mean?', 'The drawing is five times bigger than the screw', 'Five times smaller|0', 'The same size|2', 'The screw is five times bigger|0', '5:1 means the drawing is five times bigger.'],
      ['A table is 120 cm long. Its drawing is at scale 1:10. How long is the drawing?', '12 cm', '1 200 cm|1', '130 cm|1', '110 cm|1', 'Drawing length = 120 / 10 = 12 cm.'],
      ['A plan is at 1:20. A door is 10 cm wide on the plan. What is the real width?', '200 cm', '0.5 cm|1', '30 cm|1', '10 cm|1', 'Real width = 10 x 20 = 200 cm.'],
      ['An architect draws a big building on a small sheet. Which scale does she use?', 'A reduction such as 1:100', 'An enlargement such as 100:1|2', 'Full size, 1:1|2', 'An enlargement such as 2:1|2', 'A big building on a small sheet needs a reduction such as 1:100.'],
    ], [
      ['Which step is the mistake when Faraja says 1:50 makes the drawing bigger?', 'Step 1: A scale compares sizes.', 'Step 2: In 1:50 the first number is the drawing.', 'Step 3: Faraja says the drawing is 50 times bigger.', 'In 1:50 the object is 50 times bigger than the drawing.', 0],
      ['Which step is the mistake when George divides 4 cm by 50 to find the real length?', 'Step 1: The drawing length is 4 cm.', 'Step 2: The scale is 1:50.', 'Step 3: George divides 4 by 50.', 'Multiply the drawing length by 50: 200 cm.', 1],
      ['Which step is the mistake when Hawa says 2:1 is a reduction?', 'Step 1: A scale of 2:1 has the drawing first.', 'Step 2: The drawing number is bigger.', 'Step 3: Hawa says the drawing is smaller than the object.', 'A scale of 2:1 makes the drawing twice as big as the object.', 2],
      ['Which step is the mistake when Ivan multiplies a real length of 300 cm by 50 to find the drawing length?', 'Step 1: The real length is 300 cm.', 'Step 2: The scale is 1:50.', 'Step 3: Ivan multiplies 300 by 50.', 'Divide the real length by 50 to get the drawing length: 6 cm.', 1],
      ['Which step is the mistake when Joy says 1:1 is a small drawing?', 'Step 1: The scale is 1:1.', 'Step 2: The two numbers are equal.', 'Step 3: Joy says the drawing is much smaller.', 'A scale of 1:1 is full size.', 2],
    ], [null, 'b', null]),
  ...T('vp', 'COMMUN.VISUAL_PROGRAMMING.VISUAL_PROG', M('VP_TEXT', 'VP_TOOL', 'VP_LOOP'),
    ['Visual programming uses blocks.', 'A loop repeats steps.'], [
      ['How are programs made in visual programming?', 'By joining blocks together', 'Typing long lines of code|0', 'Drawing on paper only|0', 'Writing in a word processor|0', 'Visual programming joins blocks together.'],
      ['Which is a visual programming tool?', 'Scratch', 'A spreadsheet|1', 'A web browser|1', 'A word processor|1', 'Scratch is a visual programming tool.'],
      ['What does a loop do in a program?', 'Repeats instructions', 'Stops the program|2', 'Runs the instructions once|2', 'Saves the file|2', 'A loop repeats instructions.'],
      ['What is the stage in Scratch?', 'The area where sprites act', 'The colour palette|0', 'The script area|0', 'The file menu|0', 'The stage is where sprites act.'],
      ['Which block makes a program react when a key is pressed?', 'An event block', 'A loop block|2', 'A stop block|2', 'A looks block|2', 'An event block reacts to a key press.'],
    ], [
      ['Alice wants a sprite to take ten steps again and again. What does she use?', 'A loop block', 'A stop block|2', 'A say block|2', 'An event block alone|2', 'A loop block repeats the steps.'],
      ['A class builds a game by snapping coloured blocks together. What is this?', 'Visual programming', 'Typing text code|0', 'Drawing a flowchart by hand|0', 'Using a spreadsheet|0', 'Snapping blocks together is visual programming.'],
      ['Brian uses App Inventor to build a phone app. What kind of tool is this?', 'A visual programming tool', 'A calculator|1', 'A spreadsheet|1', 'A web browser|1', 'App Inventor is a visual programming tool.'],
      ['Cate wants a sprite to say hello when the green flag is clicked. Which block starts it?', 'An event block', 'A loop block|2', 'A looks block|2', 'A size block|2', 'An event block starts it when the flag is clicked.'],
      ['Where do the blocks go to make a script?', 'In the script area', 'On the stage|0', 'In the sprite list|0', 'In the block palette|0', 'Blocks go in the script area.'],
    ], [
      ['Which step is the mistake when Dan says visual programming means typing code?', 'Step 1: Scratch is a visual tool.', 'Step 2: Blocks are dragged.', 'Step 3: Dan says every line must be typed.', 'In visual programming, blocks snap together.', 0],
      ['Which step is the mistake when Eve says a calculator is a visual programming tool?', 'Step 1: Scratch is visual programming.', 'Step 2: App Inventor is too.', 'Step 3: Eve says a calculator is one.', 'Scratch and App Inventor are visual programming tools.', 1],
      ['Which step is the mistake when Fred says a loop stops a program?', 'Step 1: A sprite moves.', 'Step 2: A loop repeats steps.', 'Step 3: Fred says a loop ends the program.', 'A loop repeats instructions.', 2],
      ['Which step is the mistake when Gina says blocks cannot be joined?', 'Step 1: A block is a piece of code.', 'Step 2: Blocks snap together.', 'Step 3: Gina says each block must stay alone.', 'Blocks join to make a script.', 0],
      ['Which step is the mistake when Hank says an event block repeats steps?', 'Step 1: An event waits for something.', 'Step 2: A key press can be an event.', 'Step 3: Hank says an event repeats steps.', 'A loop repeats steps. An event starts a script.', 2],
    ], [null, 'b', null]),
];
