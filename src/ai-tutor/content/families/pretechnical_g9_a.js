// ============================================================================
// PRE-TECHNICAL STUDIES GRADE 9, A (9 skills): raised platforms, hazardous substances, talents, oblique projection, visual programming, wood,
// waste. Written offline from the KICD design through the curriculum map. Every wrong answer names the library misconception it reveals. All
// stay reviewed:false until a CBC Pre-Technical teacher signs them off. Working at height and handling substances are done only with a
// teacher; questions ask for names, reasons and order.
// ============================================================================
import { T } from './pretechnical_g9_lib.js';

const M = (...s) => s.map(x => `M_PT9_${x}`);
const RP = 'FOUNDA.SAFETY_ON_RAISED_PLATFOR.', HZ = 'FOUNDA.HANDLING_HAZARDOUS_SUBST.', SE = 'FOUNDA.SELF_EXPLORATION_AND_CAR.';
const OB = 'COMMUN.OBLIQUE_PROJECTION.', VP = 'COMMUN.VISUAL_PROGRAMMING.', WD = 'MATERI.WOOD.', WS = 'MATERI.HANDLING_WASTE_MATERIALS.';

export const FAMILIES = [
  ...T('rp', 'FOUNDA.SAFETY_ON_RAISED_PLATFOR.RAISED_PLATFORMS', M('RP_SAFE', 'RP_RISK', 'RP_TYPE'),
    ['Work at height needs a trained adult and a helper.', 'The main risk at height is falling.'], [
      ['Who should work on a raised platform?', 'A trained adult with a helper', 'A learner working alone|0', 'Anyone who is not afraid of heights|0', 'Anyone in a hurry|0', 'Work at height needs a trained adult with a helper.'],
      ['Which is a risk of working at height?', 'Falling', 'Getting tired|1', 'Getting sunburnt|1', 'Getting thirsty|1', 'Falling is the main risk at height.'],
      ['Which is a raised platform?', 'A scaffold', 'A floor mat|2', 'A workbench|2', 'A wheelbarrow|2', 'A scaffold is a raised platform.'],
      ['Which is a raised platform?', 'A step ladder', 'A rug|2', 'A doormat|2', 'A low stool on the ground|2', 'A step ladder is a raised platform.'],
      ['What can fall and hurt people below a platform?', 'Tools and materials', 'Only the worker can be hurt|1', 'Nothing, tools are tied to the worker|1', 'Only paint drips|1', 'Tools and materials can fall and hurt people below.'],
    ], [
      ['A painter climbs a ladder to paint a high wall. Who should be at the bottom?', 'A helper holding the ladder', 'Nobody at all|0', 'A child playing nearby|0', 'Someone with no task|0', 'A helper should hold the ladder.'],
      ['A learner wants to climb a scaffold alone to see the view. What should the teacher say?', 'No, only trained adults work at height', 'Yes, it is quite safe|0', 'Yes, for five minutes|0', 'Yes, if the climb is quick|0', 'No, only trained adults work at height.'],
      ['A worker drops a hammer from a platform. What is the danger?', 'It can hurt people below', 'It only makes noise|1', 'It only dents the ground|1', 'There is no danger|1', 'A dropped hammer can hurt people below.'],
      ['A ladder rests on soft, uneven ground. What may happen?', 'It may slip and cause a fall', 'It will be extra safe|1', 'Soft ground holds it better|1', 'Nothing may happen|1', 'A ladder on soft, uneven ground may slip.'],
      ['Which of these is used to reach a high place at work?', 'A ladder', 'A rug|2', 'A pillow|2', 'A basket on the ground|2', 'A ladder reaches a high place.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Working at height is risky.', 'Step 2: A fall can cause serious harm.', 'Step 3: So a learner may climb alone.', 'Only a trained adult with a helper works at height.', 2],
      ['Which step is the mistake?', 'Step 1: Platforms are raised above the ground.', 'Step 2: People can fall from them.', 'Step 3: So the main risk is catching a cold.', 'The main risk is falling.', 2],
      ['Which step is the mistake?', 'Step 1: A scaffold holds workers up.', 'Step 2: It is a raised platform.', 'Step 3: So a flat floor is a raised platform.', 'A flat floor is not a raised platform.', 2],
      ['Which step is the mistake?', 'Step 1: Tools can fall from heights.', 'Step 2: People below may be hurt.', 'Step 3: So nobody needs to watch below.', 'People below must be kept clear.', 2],
      ['Which step is the mistake?', 'Step 1: A ladder needs firm ground.', 'Step 2: A helper holds it.', 'Step 3: So any ground will do.', 'Firm, level ground is needed.', 2],
    ], [null, 'a', 'b']),
  ...T('hc', 'FOUNDA.HANDLING_HAZARDOUS_SUBST.HAZARD_CLASSIFY', M('HC_FLAMMABLE', 'HC_CORROSIVE', 'HC_PETROL'),
    ['Flammable catches fire; corrosive eats away; toxic poisons.', 'Petrol is flammable.'], [
      ['Which word means catches fire easily?', 'Flammable', 'Corrosive|1', 'Toxic|0', 'Harmless|0', 'Flammable means catches fire easily.'],
      ['Which word means eats away skin and metal?', 'Corrosive', 'Toxic|0', 'Flammable|0', 'Harmless|1', 'Corrosive means eats away skin and metal.'],
      ['How is petrol classified?', 'Flammable', 'Corrosive|1', 'Harmless|0', 'Safe if kept cold|2', 'Petrol is flammable.'],
      ['Which word means poisonous?', 'Toxic', 'Flammable|0', 'Corrosive|1', 'Harmless|0', 'Toxic means poisonous.'],
      ['Which is a hazardous substance?', 'Pesticide', 'Clean water|0', 'Maize flour|0', 'Cooking salt|0', 'Pesticide is hazardous.'],
    ], [
      ['A bottle shows a flame symbol. What is it warning about?', 'It catches fire easily', 'It eats skin|1', 'It is poisonous|0', 'It is harmless|0', 'A flame symbol warns it catches fire easily.'],
      ['A bottle of strong acid eats through cloth. What kind of hazard is it?', 'Corrosive', 'Flammable|0', 'Harmless|1', 'Toxic only|0', 'Acid that eats cloth is corrosive.'],
      ['A can of paraffin sits near a stove. Why is this unsafe?', 'It is flammable', 'It is heavy|2', 'It is corrosive|1', 'It is only dangerous if drunk|2', 'Paraffin is flammable.'],
      ['A pesticide can harm a person who swallows it. What kind of hazard is it?', 'Toxic', 'Flammable|0', 'Corrosive|1', 'Harmless|0', 'A poison that harms if swallowed is toxic.'],
      ['A label shows a skull and crossbones. What does it warn about?', 'Poison', 'Fire|0', 'Corrosive|1', 'Harmless|0', 'A skull and crossbones means poison.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Petrol burns easily.', 'Step 2: A flammable substance catches fire.', 'Step 3: So petrol is a safe substance.', 'Petrol is flammable.', 2],
      ['Which step is the mistake?', 'Step 1: Strong acid damages skin.', 'Step 2: It also damages metal.', 'Step 3: So it is flammable.', 'It is corrosive.', 2],
      ['Which step is the mistake?', 'Step 1: Flammable means catches fire.', 'Step 2: Matches start fires.', 'Step 3: So flammable means eats away metal.', 'Flammable means catches fire.', 2],
      ['Which step is the mistake?', 'Step 1: Pesticides kill pests.', 'Step 2: They can harm people too.', 'Step 3: So pesticides are harmless to people.', 'They are toxic.', 2],
      ['Which step is the mistake?', 'Step 1: Labels show the hazard.', 'Step 2: Each symbol has a meaning.', 'Step 3: So labels need not be read.', 'Labels must be read.', 2],
    ], [null, 'a', 'b']),
  ...T('hh', 'FOUNDA.HANDLING_HAZARDOUS_SUBST.HAZARD_HANDLING', M('HH_LABEL', 'HH_MIX', 'HH_STORE'),
    ['Read the label, never mix cleaners, store in labelled containers out of reach.', 'Ask a teacher or adult for anything dangerous.'], [
      ['What should you do before using a substance?', 'Read the label', 'Open it at once|0', 'Smell it closely|0', 'Taste a little|0', 'Read the label before using a substance.'],
      ['What should you do with two cleaners?', 'Never mix them', 'Mix them to be stronger|1', 'Mix them in a bottle|1', 'Mix a little to test|1', 'Never mix cleaners.'],
      ['How should paraffin be stored?', 'In a labelled container out of reach', 'In a drink bottle|2', 'In a cup near the stove|2', 'In an open bowl|2', 'Store paraffin in a labelled container out of reach.'],
      ['What should you wear to handle a harmful cleaner?', 'Gloves', 'Nothing at all|0', 'A wet cloth|0', 'Bare hands, then wash|0', 'Wear gloves to handle a harmful cleaner.'],
      ['Where should you use a strong cleaner?', 'In a place with fresh air', 'In a closed small room|0', 'Near a fire|0', 'Near food|0', 'Use a strong cleaner with fresh air.'],
    ], [
      ['Wekesa finds a bottle with no label. What should he do?', 'Leave it and tell a teacher', 'Smell it|0', 'Taste a drop|0', 'Mix it with water|1', 'Leave it and tell a teacher.'],
      ['Njeri wants to clean the sink with two cleaners together. What should she do?', 'Use one at a time as the label says', 'Mix both for more power|1', 'Add a third|1', 'Pour both into one bottle|1', 'Use one at a time as the label says.'],
      ['A family keeps pesticide in an old juice bottle. What is wrong?', 'A child may drink it by mistake', 'Nothing is wrong|2', 'It keeps it fresh|2', 'It keeps it cool|2', 'A child may drink it by mistake.'],
      ['A teacher keeps a harmful chemical locked up. Why?', 'To keep it out of reach of children', 'To hide it from the sun only|2', 'To dry it|2', 'To save space|2', 'Locked away keeps it out of children\'s reach.'],
      ['A cook eats lunch while using a strong cleaner. What is wrong?', 'Never eat or drink near hazardous substances', 'Nothing is wrong|0', 'It is fine if the cleaner is closed|0', 'It is fine with gloves on|0', 'Never eat or drink near hazardous substances.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Labels give instructions.', 'Step 2: They warn about hazards.', 'Step 3: So we use the substance without reading.', 'We read the label first.', 2],
      ['Which step is the mistake?', 'Step 1: Cleaners react with each other.', 'Step 2: Some mixtures give off poisonous gas.', 'Step 3: So we mix them to be stronger.', 'We never mix cleaners.', 2],
      ['Which step is the mistake?', 'Step 1: Paraffin is flammable.', 'Step 2: It needs a safe container.', 'Step 3: So we store it in a drink bottle.', 'We store it in a labelled container out of reach.', 2],
      ['Which step is the mistake?', 'Step 1: Gloves protect the skin.', 'Step 2: Fresh air helps.', 'Step 3: So we handle chemicals without gloves in a closed room.', 'We wear gloves and use fresh air.', 2],
      ['Which step is the mistake?', 'Step 1: Young children may swallow things.', 'Step 2: Chemicals must be out of reach.', 'Step 3: So we leave them on a low shelf.', 'We keep them out of reach.', 2],
    ], [null, 'c', 'c']),
  ...T('ta', 'FOUNDA.SELF_EXPLORATION_AND_CAR.TALENTS', M('TA_GROW', 'TA_ETHIC', 'TA_CAREER'),
    ['Talents grow by practice and guidance.', 'Fair play is ethical; cheating is not.'], [
      ['How do talents grow?', 'By practice and guidance', 'Without effort|0', 'They are fixed at birth|0', 'By hiding them|0', 'Talents grow by practice and guidance.'],
      ['Which is an ethical use of a talent?', 'Playing fairly', 'Cheating to win|1', 'Harming a rival|1', 'Lying about it|1', 'Playing fairly is an ethical use of a talent.'],
      ['Which career links to a talent for drawing?', 'Designer', 'Driver|2', 'Cashier|2', 'Guard|2', 'A talent for drawing links to design careers.'],
      ['Which career links to a talent for caring for the sick?', 'Nurse', 'Mechanic|2', 'Painter|2', 'Pilot|2', 'Caring for the sick links to nursing.'],
      ['Which career links to a talent for running fast?', 'Athlete', 'Banker|2', 'Cashier|2', 'Librarian|2', 'Running fast links to athletics.'],
    ], [
      ['Achieng loves singing and practises daily with her teacher. What does this show?', 'Talents grow by practice and guidance', 'Talents need no effort|0', 'Talents should be hidden|0', 'Talents are fixed|0', 'Practice with guidance grows talent.'],
      ['A footballer is offered money to lose on purpose. What is the ethical choice?', 'Refuse and play fairly', 'Accept the money|1', 'Hide the offer|1', 'Lose a little on purpose|1', 'Refuse and play fairly.'],
      ['Wekesa draws well and wants a career. Which suits his talent?', 'Architect', 'Driver|2', 'Guard|2', 'Cashier|2', 'Architect suits drawing.'],
      ['A girl with a gift for caring wants a career. Which suits her talent?', 'Nurse', 'Mechanic|2', 'Painter|2', 'Pilot|2', 'Nurse suits caring.'],
      ['A learner uses her computer skill to cheat in an exam. What is this?', 'Unethical use of a talent', 'Ethical use|1', 'A good career|1', 'A fair practice|1', 'Cheating in an exam is unethical use of a talent.'],
    ], [
      ['Which step is the mistake?', 'Step 1: A talent is a natural gift.', 'Step 2: It can be developed.', 'Step 3: So it needs no practice.', 'Talents grow by practice.', 2],
      ['Which step is the mistake?', 'Step 1: Sport has rules.', 'Step 2: Fair play is ethical.', 'Step 3: So cheating is ethical.', 'Cheating is unethical.', 2],
      ['Which step is the mistake?', 'Step 1: Drawing is a talent.', 'Step 2: Designers draw plans.', 'Step 3: So drawing links to driving.', 'Drawing links to design.', 2],
      ['Which step is the mistake?', 'Step 1: Kind people care for others.', 'Step 2: Nurses care for the sick.', 'Step 3: So caring links to being a pilot.', 'Caring links to nursing.', 2],
      ['Which step is the mistake?', 'Step 1: Talents can help others.', 'Step 2: They can also harm others.', 'Step 3: So using talents to harm is ethical.', 'Using talents to harm is unethical.', 2],
    ], ['a', 'b', 'c']),
  ...T('ob', 'COMMUN.OBLIQUE_PROJECTION.OBLIQUE', M('OB_FRONT', 'OB_ANGLE', 'OB_CABINET'),
    ['The front face is true shape; depth lines slope at 45 degrees.', 'In cabinet the depth is half size.'], [
      ['In oblique drawing the front face is drawn...', 'True shape', 'At an angle and distorted|0', 'Smaller than the back|0', 'At 45 degrees|1', 'The front face is drawn true shape.'],
      ['At what angle are depth lines usually drawn?', '45 degrees', '90 degrees|1', '30 degrees|1', '180 degrees|1', 'Depth lines are usually at 45 degrees.'],
      ['In cabinet projection the depth is...', 'Half size', 'Full size|2', 'Double size|2', 'Left out|2', 'In cabinet projection the depth is half size.'],
      ['In cavalier projection the depth is...', 'Full size', 'Half size|2', 'Left out|2', 'Double size|2', 'In cavalier projection the depth is full size.'],
      ['What do the sloping lines show?', 'The depth of the object', 'The front only|0', 'The height|1', 'The width|1', 'Sloping lines show depth.'],
    ], [
      ['A learner draws the front of a box as a true square. Which drawing is this?', 'Oblique drawing', 'Isometric drawing|0', 'A plan|0', 'A freehand sketch|0', 'A true-shape front is oblique drawing.'],
      ['A box is 8 cm deep. In cabinet projection the depth line is...', '4 cm', '8 cm|2', '16 cm|2', '2 cm|2', 'Cabinet depth is half: 4 cm.'],
      ['A box is 8 cm deep. In cavalier projection the depth line is...', '8 cm', '4 cm|2', '16 cm|2', '2 cm|2', 'Cavalier depth is full: 8 cm.'],
      ['A learner draws depth lines at a steep 90 degrees. What is wrong?', 'They should usually be at 45 degrees', 'Nothing is wrong|1', 'They should be at 180 degrees|1', 'They should be left out|1', 'Depth lines should usually be at 45 degrees.'],
      ['Why do engineers use oblique drawings?', 'To show an object in 3D simply', 'To show only colours|0', 'To show only the front|0', 'To hide the shape|0', 'Oblique drawing shows an object in 3D simply.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Oblique drawing shows 3D shapes.', 'Step 2: The front face is drawn flat.', 'Step 3: So the front face is distorted.', 'The front face is true shape.', 2],
      ['Which step is the mistake?', 'Step 1: Depth lines slope.', 'Step 2: The usual angle is 45 degrees.', 'Step 3: So the usual angle is 90 degrees.', 'The usual angle is 45 degrees.', 2],
      ['Which step is the mistake?', 'Step 1: Cabinet projection shortens depth.', 'Step 2: It looks more natural.', 'Step 3: So depth is drawn full size.', 'Depth is half size.', 2],
      ['Which step is the mistake?', 'Step 1: Cavalier projection keeps depth.', 'Step 2: It looks long.', 'Step 3: So depth is drawn half size.', 'Depth is full size.', 2],
      ['Which step is the mistake?', 'Step 1: Oblique drawing helps makers.', 'Step 2: It shows depth.', 'Step 3: So it shows only colour.', 'It shows shape and depth.', 2],
    ], [null, 'a', 'a']),
  ...T('va', 'COMMUN.VISUAL_PROGRAMMING.VISUAL_APPS', M('VA_USE', 'VA_BLOCK', 'VA_SOLVE'),
    ['Visual programming makes games, animations and simple apps from blocks.', 'It solves problems step by step.'], [
      ['Which can be made with visual programming?', 'A simple game', 'Only a poster|0', 'Only a typed letter|0', 'Only a spreadsheet|0', 'Visual programming can make a simple game.'],
      ['How is a program built in visual programming?', 'By joining blocks', 'By typing every line|1', 'By drawing on paper|1', 'By recording your voice|1', 'Programs are built by joining blocks.'],
      ['What can a visual program do?', 'Solve a problem step by step', 'Nothing useful|2', 'Only draws circles|2', 'Only prints a page|2', 'A visual program solves a problem step by step.'],
      ['Which tool is used for visual programming?', 'Scratch', 'A spreadsheet|0', 'A web browser|0', 'A word processor|0', 'Scratch is a visual programming tool.'],
      ['Which is a use of a phone app made with blocks?', 'A quiz for revision', 'Building a wall|0', 'Boiling water|0', 'Cutting wood|0', 'A revision quiz app can be made with blocks.'],
    ], [
      ['A class builds a quiz app with blocks. What kind of tool is this?', 'Visual programming', 'Typing text code|1', 'A drawing board|1', 'A calculator|1', 'Building with blocks is visual programming.'],
      ['A learner joins blocks to make a character walk. What is this?', 'An animation', 'A spreadsheet|0', 'A letter|0', 'A table|0', 'Blocks that make a character walk make an animation.'],
      ['A farmer\'s son makes an app with blocks to remind him when to water crops. What does it do?', 'Solves a daily problem', 'Does nothing|2', 'Only plays music|2', 'Only shows pictures|2', 'The app solves a daily problem.'],
      ['A learner says visual programming is only for games. What can you tell her?', 'It is also used for apps and for controlling devices', 'She is right|0', 'Only in banks|0', 'Only for drawing|0', 'It is also used for apps and controlling devices.'],
      ['A learner snaps a loop block to repeat a step. What does this save?', 'Repeating the same blocks many times', 'Electric power|1', 'Paper|1', 'Battery|1', 'A loop saves repeating the same blocks.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Visual programming uses blocks.', 'Step 2: Blocks are joined into programs.', 'Step 3: So it can make a brick wall.', 'It makes programs such as games and apps.', 2],
      ['Which step is the mistake?', 'Step 1: Blocks are snapped together.', 'Step 2: This avoids typing code.', 'Step 3: So every line must be typed.', 'Blocks are joined.', 2],
      ['Which step is the mistake?', 'Step 1: A problem can be broken into steps.', 'Step 2: Blocks follow those steps.', 'Step 3: So a visual program solves nothing.', 'It solves problems step by step.', 2],
      ['Which step is the mistake?', 'Step 1: Scratch is a tool.', 'Step 2: App Inventor is a tool.', 'Step 3: So a hammer is a visual programming tool.', 'A hammer is not.', 2],
      ['Which step is the mistake?', 'Step 1: A phone app can be made with blocks.', 'Step 2: It can help with revision.', 'Step 3: So apps cannot be useful.', 'Apps can be useful.', 2],
    ], [null, 'a', 'a']),
  ...T('wd', 'MATERI.WOOD.WOOD_TYPES', M('WT_HARD', 'WT_SOFT', 'WT_BOARD'),
    ['Mahogany and mvule are hardwoods; pine and cypress are softwoods.', 'Plywood is made of glued layers.'], [
      ['Which is a hardwood?', 'Mahogany', 'Pine|1', 'Cypress|1', 'Plywood|2', 'Mahogany is a hardwood.'],
      ['Which is a softwood?', 'Pine', 'Mvule|0', 'Mahogany|0', 'Teak|0', 'Pine is a softwood.'],
      ['What is plywood?', 'A board of glued wood layers', 'One solid plank|2', 'Wood chips pressed with glue|2', 'A kind of metal|2', 'Plywood is glued wood layers.'],
      ['Which wood is often used for good furniture?', 'Hardwood such as mahogany', 'Softwood that warps easily|1', 'Cardboard|2', 'Green unseasoned pine|1', 'Hardwood such as mahogany makes good furniture.'],
      ['Which is a manufactured board?', 'Chipboard', 'Mvule|0', 'Pine|1', 'Teak|0', 'Chipboard is a manufactured board.'],
    ], [
      ['A carpenter makes a durable table from mahogany. What type of wood is it?', 'Hardwood', 'Softwood|1', 'Plywood|2', 'Chipboard|2', 'Mahogany is a hardwood.'],
      ['A builder uses pine for roof beams. What type of wood is it?', 'Softwood', 'Hardwood|0', 'Plywood|2', 'Chipboard|2', 'Pine is a softwood.'],
      ['A board is made of thin wood layers glued crosswise. What is it?', 'Plywood', 'A solid plank|2', 'Chipboard|2', 'Hardboard|2', 'Thin layers glued crosswise make plywood.'],
      ['A school desk top is made of chipboard. How is chipboard made?', 'From wood chips pressed with glue', 'Solid logs|2', 'Thin layers glued crosswise|2', 'Paper only|2', 'Chipboard is wood chips pressed with glue.'],
      ['Which wood grows faster and is cheaper?', 'Softwood', 'Hardwood|0', 'Teak|0', 'Mahogany|0', 'Softwood grows faster and is cheaper.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Hardwoods come from broad-leaved trees.', 'Step 2: Mahogany is one.', 'Step 3: So pine is a hardwood.', 'Pine is a softwood.', 2],
      ['Which step is the mistake?', 'Step 1: Softwoods come from cone-bearing trees.', 'Step 2: Pine is one.', 'Step 3: So mvule is a softwood.', 'Mvule is a hardwood.', 2],
      ['Which step is the mistake?', 'Step 1: Plywood has layers.', 'Step 2: The layers are glued.', 'Step 3: So plywood is one solid plank.', 'Plywood is made of glued layers.', 2],
      ['Which step is the mistake?', 'Step 1: Softwoods grow faster.', 'Step 2: So they are cheaper.', 'Step 3: So softwoods are always harder.', 'Hardwoods are usually harder.', 2],
      ['Which step is the mistake?', 'Step 1: Furniture needs strong wood.', 'Step 2: Hardwoods are strong.', 'Step 3: So furniture uses only sponge.', 'Furniture uses hardwood or boards.', 2],
    ], [null, 'a', 'c']),
  ...T('wp', 'MATERI.WOOD.WOOD_PREP', M('WP_SEASON', 'WP_ORDER', 'WP_TREAT'),
    ['Sawing, seasoning, planing, then treating.', 'Seasoning dries timber so it does not warp.'], [
      ['Why is timber seasoned?', 'To dry it so it does not warp', 'To make it wet|0', 'To make it heavy|0', 'To kill insects only|2', 'Seasoning dries timber so it does not warp.'],
      ['Which comes first in preparing wood?', 'Sawing the log into planks', 'Varnishing|1', 'Planing|1', 'Polishing|1', 'Sawing the log into planks comes first.'],
      ['Why is wood treated with a preservative?', 'To protect it from rot and insects', 'To make it soft|2', 'To make it bend|2', 'To dry it|0', 'Preservatives protect wood from rot and insects.'],
      ['What does planing do?', 'Makes the wood smooth', 'Dries the wood|0', 'Cuts the log|1', 'Treats the wood|2', 'Planing makes wood smooth.'],
      ['What can happen to wood that is not seasoned?', 'It can warp and crack', 'It lasts for ever|0', 'It gets stronger|0', 'It shines|0', 'Unseasoned wood can warp and crack.'],
    ], [
      ['A carpenter stacks planks in a shed to dry them for months. What is this?', 'Seasoning', 'Planing|0', 'Sawing|1', 'Treating|2', 'Drying planks for months is seasoning.'],
      ['A log is cut into planks with a saw. What is this stage?', 'Conversion by sawing', 'Seasoning|0', 'Varnishing|1', 'Planing|1', 'Cutting a log into planks is conversion by sawing.'],
      ['A carpenter paints a preservative on fence posts. Why?', 'To protect them from rot and insects', 'To make them rot|2', 'To make them soft|2', 'To dry them|0', 'Preservative protects posts from rot and insects.'],
      ['A carpenter smooths a rough board with a plane. What does this do?', 'Makes the surface smooth', 'Dries the wood|0', 'Cuts the log|1', 'Treats the wood|2', 'Planing makes the surface smooth.'],
      ['A table made from green wood twists after a month. What was missed?', 'Seasoning', 'Preservative|2', 'Sawing|1', 'Planing|0', 'Seasoning was missed.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Fresh timber contains water.', 'Step 2: Seasoning dries it.', 'Step 3: So seasoning makes it wet.', 'Seasoning dries timber.', 2],
      ['Which step is the mistake?', 'Step 1: Logs are large.', 'Step 2: They must be cut first.', 'Step 3: So varnishing comes first.', 'Sawing comes first.', 2],
      ['Which step is the mistake?', 'Step 1: Insects eat wood.', 'Step 2: Preservatives protect it.', 'Step 3: So preservatives make wood rot.', 'Preservatives protect wood.', 2],
      ['Which step is the mistake?', 'Step 1: Planing smooths wood.', 'Step 2: It follows seasoning.', 'Step 3: So planing dries the wood.', 'Seasoning dries the wood.', 2],
      ['Which step is the mistake?', 'Step 1: Warped wood is hard to use.', 'Step 2: Seasoning reduces warping.', 'Step 3: So seasoning is not needed.', 'Seasoning is needed.', 2],
    ], [null, 'b', 'b']),
  ...T('ws', 'MATERI.HANDLING_WASTE_MATERIALS.WASTE', M('WS_BURN', 'WS_ORGANIC', 'WS_SHARP'),
    ['Sort waste, reduce, reuse and recycle; never burn plastic.', 'Organic waste makes compost.'], [
      ['What should be done with plastic waste?', 'Sort and recycle it', 'Burn it|0', 'Bury it near a river|0', 'Throw it in the road|0', 'Sort and recycle plastic; never burn it.'],
      ['What can be done with kitchen peelings?', 'Make compost', 'Burn them|0', 'Throw them in a river|1', 'Put them in the plastic bin|1', 'Peelings make compost.'],
      ['How should broken glass be handled?', 'Wrapped and disposed of safely', 'Leave it on the path|2', 'Put it in the compost|2', 'Pick it up barehanded|2', 'Wrap broken glass and dispose of it safely.'],
      ['Which is organic waste?', 'Vegetable peelings', 'Plastic bottles|1', 'Tins|1', 'Glass|1', 'Vegetable peelings are organic waste.'],
      ['What does recycling do?', 'Turns waste into new items', 'Makes more waste|0', 'Burns waste|0', 'Hides waste|0', 'Recycling turns waste into new items.'],
    ], [
      ['A school sorts bottles, paper and peelings into three bins. What is this?', 'Sorting waste', 'Wasting time|0', 'Burning|0', 'Polluting the school|0', 'Three bins is sorting waste.'],
      ['A family burns plastic in the compound. What is wrong?', 'It gives off harmful smoke', 'It makes compost|1', 'It saves money|0', 'Nothing is wrong|0', 'Burning plastic gives off harmful smoke.'],
      ['A farmer puts peelings and leaves in a pit to rot. What does this make?', 'Compost for the garden', 'Plastic|1', 'Glass|1', 'Metal|1', 'Peelings in a pit make compost.'],
      ['A learner sees a broken bottle on the path. What should she do?', 'Tell a teacher so it is cleared safely', 'Kick it away|2', 'Pick it up barehanded|2', 'Leave it for others|2', 'Tell a teacher so it is cleared safely.'],
      ['A shop reuses crates instead of throwing them away. What is this?', 'Reuse', 'Dumping|0', 'Burning|0', 'Littering|0', 'Using crates again is reuse.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Plastic does not rot.', 'Step 2: Recycling gives it a new use.', 'Step 3: So burning plastic is the best way.', 'Do not burn plastic.', 2],
      ['Which step is the mistake?', 'Step 1: Peelings rot.', 'Step 2: They make compost.', 'Step 3: So we burn them.', 'We make compost.', 2],
      ['Which step is the mistake?', 'Step 1: Broken glass is sharp.', 'Step 2: It can cut people.', 'Step 3: So we leave it on the path.', 'We dispose of it safely.', 2],
      ['Which step is the mistake?', 'Step 1: Waste has types.', 'Step 2: Sorting helps recycling.', 'Step 3: So we mix all waste together.', 'We sort waste.', 2],
      ['Which step is the mistake?', 'Step 1: Reducing waste helps.', 'Step 2: Reusing helps too.', 'Step 3: So we should buy and throw away more.', 'We should reduce and reuse.', 2],
    ], ['a', 'b', 'c']),
];
