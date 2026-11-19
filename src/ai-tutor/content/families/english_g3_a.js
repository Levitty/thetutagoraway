// ============================================================================
// ENGLISH GRADE 3, A: LISTENING AND SPEAKING (letter-sound blends and endings, theme words). DRAFT families, written offline,
// no model call, original sentences with Kenyan names. A parent or the voice tutor reads each one aloud. Every wrong answer
// names the library misconception it reveals (curriculum/english/g3.json). Saying the sounds aloud is the teacher's to hear
// (docs/qa/english-g3-non-question-outcomes-2026-11-19.md); these ask the child to hear and pick out the words.
// All reviewed:false until a Kenyan English teacher signs them off.
// ============================================================================
import { S } from './english_g3_lib.js';

const beats = (w, code, why) => [`How many beats do you clap for "${w}"?`, '1', ['2', code], ['3', code], why];

export const FAMILIES = [
  ...S('bl-br-cl-ch', 'BLENDS_BL_BR_CL_CH', { h: ['Say the word slowly. Listen to the first two sounds.', 'Bl, br and cl are two sounds said together. Ch is one sound, like in chair.'], ask: [
    ['Which word starts with bl, like black?', 'blue', ['brown', 'BL_BR_SWAP'], ['bag', 'BL_FIRST_LETTER'], 'Blue starts with b and l said together: bl.'],
    ['Which word starts with br, like bread?', 'brush', ['block', 'BL_BR_SWAP'], ['bus', 'BL_FIRST_LETTER'], 'Brush starts with b and r said together: br.'],
    ['Which word starts with the sound in chair?', 'chin', ['shop', 'CH_SH'], ['cat', 'BL_FIRST_LETTER'], 'Chin starts with ch, like chair. Shop starts with sh.'],
    ['Which word starts with ch, like chalk?', 'chapati', ['shoe', 'CH_SH'], ['cup', 'BL_FIRST_LETTER'], 'Chapati starts with ch.'],
    ['Which word starts with cl, like clap?', 'clock', ['cup', 'BL_FIRST_LETTER'], ['crow', 'BL_BR_SWAP'], 'Clock starts with c and l said together: cl.'],
    beats('clap', 'CL_TWO_BEATS', 'Clap has one beat: c and l are said together.'),
    beats('black', 'CL_TWO_BEATS', 'Black has one beat: b and l are said together.'),
  ], text: [
    ['Read: "Bahati has a black bag and a brown cup." Which word starts with bl?', 'black', ['brown', 'BL_BR_SWAP'], ['bag', 'BL_FIRST_LETTER'], 'Black starts with bl. Brown starts with br.'],
    ['Read: "Mama cleans the chair with a brush." Which word starts with ch?', 'chair', ['cleans', 'BL_FIRST_LETTER'], ['brush', 'CH_SH'], 'Chair starts with ch. Brush ends with sh.'],
    ['Read: "The brown hen sat on the blue box." Which word starts with br?', 'brown', ['blue', 'BL_BR_SWAP'], ['box', 'BL_FIRST_LETTER'], 'Brown starts with b and r: br.'],
    ['Read: "Shiru found a brush under the chair." Which word starts with the sound in chin?', 'chair', ['Shiru', 'CH_SH'], ['brush', 'CH_SH'], 'Chair starts with ch, like chin. Shiru starts with sh.'],
    ['Read: "Blessing broke a big pot." Which word starts with bl?', 'Blessing', ['broke', 'BL_BR_SWAP'], ['big', 'BL_FIRST_LETTER'], 'Blessing starts with bl. Broke starts with br.'],
    ['Read: "Our class has a clean floor." How many beats in "class"?', '1', ['2', 'CL_TWO_BEATS'], ['3', 'CL_TWO_BEATS'], 'Class has one beat: c and l are said together.'],
  ] }),

  ...S('theme-words', 'THEME_WORDS', { h: ['Think about what the sentence is about.', 'Some words look or sound alike. Choose the one that means what the sentence needs.'], typed: true, topic: 'about home and school', ask: [
    ['A person who cooks food in a hotel is a ...', 'cook', ['cooker', 'TW_COOKER'], ['waiter', 'TW_SAME_GROUP'], 'A cook is a person. A cooker is the thing we cook on.'],
    ['Which animal gives us wool?', 'sheep', ['goat', 'TW_SAME_GROUP'], ['sheet', 'TW_SOUND_ALIKE'], 'Wool comes from sheep.'],
    ['We wear it on our head when we ride a bicycle. What is it?', 'helmet', ['hammer', 'TW_SOUND_ALIKE'], ['shoe', 'TW_SAME_GROUP'], 'A helmet keeps the head safe.'],
    ['A girl holds a broom to clean the floor. What is she holding?', 'broom', ['floor', 'TW_PICTURE_NEAR'], ['bloom', 'TW_SOUND_ALIKE'], 'She holds the broom. The floor is what she cleans.'],
    ['A baby cow is a ...', 'calf', ['kid', 'TW_SAME_GROUP'], ['cough', 'TW_SOUND_ALIKE'], 'A baby cow is a calf. A kid is a baby goat.'],
    ['A person who cares for sick people in hospital is a ...', 'nurse', ['bed', 'TW_PICTURE_NEAR'], ['farmer', 'TW_SAME_GROUP'], 'A nurse cares for sick people.'],
    ['A person who drives a bus is a ...', 'driver', ['drive', 'TW_COOKER'], ['road', 'TW_PICTURE_NEAR'], 'A driver is the person. To drive is what the driver does.'],
  ], gap: [
    ['We ___ our elders in the morning.', 'greet', ['great', 'TW_SOUND_ALIKE'], ['sweep', 'TW_SAME_GROUP'], 'To greet is to say good morning or hello.'],
    ['I ___ the floor with a broom.', 'sweep', ['sleep', 'TW_SOUND_ALIKE'], ['cook', 'TW_SAME_GROUP'], 'We sweep with a broom.'],
    ['I ___ coins in a tin to buy a ball.', 'save', ['safe', 'TW_SOUND_ALIKE'], ['spend', 'TW_SAME_GROUP'], 'To save is to keep money for later.'],
    ['Put the ___ in the bin to keep the school clean.', 'litter', ['letter', 'TW_SOUND_ALIKE'], ['broom', 'TW_PICTURE_NEAR'], 'Litter is rubbish. It goes in the bin.'],
    ['Wash your hands with soap to kill ___.', 'germs', ['gems', 'TW_SOUND_ALIKE'], ['water', 'TW_PICTURE_NEAR'], 'Germs make us sick. Soap kills them.'],
    ['Otieno beats the ___ at the festival.', 'drum', ['flute', 'TW_SAME_GROUP'], ['stick', 'TW_PICTURE_NEAR'], 'We beat a drum. The stick is what we beat it with.'],
    ['Mama talks to Grandma on the ___.', 'phone', ['foam', 'TW_SOUND_ALIKE'], ['radio', 'TW_SAME_GROUP'], 'We talk to people far away on a phone.'],
  ] }),

  ...S('dr-fl-fr-gl', 'BLENDS_DR_FL_FR_GL', { h: ['Say the word slowly. Listen to the first two sounds.', 'Fl has an l, fr has an r. Gl starts with g, cl starts with k.'], ask: [
    ['Which word starts with the same sound as "fly"?', 'flag', ['frog', 'FL_FR_SWAP'], ['fan', 'FR_F_ONLY'], 'Fly and flag start with fl.'],
    ['Which word starts with the same sound as "frog"?', 'fruit', ['flower', 'FL_FR_SWAP'], ['fish', 'FR_F_ONLY'], 'Frog and fruit start with fr.'],
    ['Which word starts with fr?', 'friend', ['fan', 'FR_F_ONLY'], ['flat', 'FL_FR_SWAP'], 'Friend starts with f and r said together.'],
    ['Which word starts with dr, like drum?', 'drip', ['dip', 'DR_DROP_R'], ['dog', 'DR_DROP_R'], 'Drip starts with d and r. Dip has no r.'],
    ['Which word starts with gl, like glass?', 'glue', ['clue', 'GL_CL_VOICE'], ['class', 'GL_CL_VOICE'], 'Glue starts with gl. Clue and class start with cl.'],
    ['Which word starts with dr?', 'dress', ['desk', 'DR_DROP_R'], ['door', 'DR_DROP_R'], 'Dress starts with d and r said together.'],
  ], text: [
    ['Read: "Faith drew a frog and a flag." Which word starts with fl?', 'flag', ['frog', 'FL_FR_SWAP'], ['Faith', 'FR_F_ONLY'], 'Flag starts with fl. Frog starts with fr.'],
    ['Read: "The class cleaned the glass jar." Which word starts with gl?', 'glass', ['class', 'GL_CL_VOICE'], ['cleaned', 'GL_CL_VOICE'], 'Glass starts with gl. Class and cleaned start with cl.'],
    ['Read: "Dina dropped the dish." Which word starts with dr?', 'dropped', ['Dina', 'DR_DROP_R'], ['dish', 'DR_DROP_R'], 'Dropped starts with d and r: dr.'],
    ['Read: "Faraji fed the fish fresh food." Which word starts with fr?', 'fresh', ['fed', 'FR_F_ONLY'], ['fish', 'FR_F_ONLY'], 'Fresh starts with f and r. Fed and fish start with f only.'],
    ['Read: "A fly flew over the fruit." Which word starts with fr?', 'fruit', ['fly', 'FL_FR_SWAP'], ['flew', 'FL_FR_SWAP'], 'Fruit starts with fr. Fly and flew start with fl.'],
  ] }),

  ...S('cr-pl-st-sn', 'BLENDS_CR_PL_ST_SN', { h: ['Say the word slowly. Listen to the first two sounds.', 'Pl and bl, cr and cl, sn and sm sound close. Listen carefully.'], ask: [
    ['Which word starts with pl, like play?', 'plate', ['blade', 'PL_BL_VOICE'], ['black', 'PL_BL_VOICE'], 'Plate starts with pl. Blade and black start with bl.'],
    ['Which word starts with cr, like crab?', 'crown', ['clown', 'CR_CL_SWAP'], ['clap', 'CR_CL_SWAP'], 'Crown starts with cr. Clown starts with cl.'],
    ['Which word starts with sn, like snake?', 'snail', ['smell', 'SN_SM'], ['small', 'SN_SM'], 'Snail starts with sn. Smell starts with sm.'],
    ['Which word starts with the same sound as "plant"?', 'please', ['bless', 'PL_BL_VOICE'], ['blue', 'PL_BL_VOICE'], 'Plant and please start with pl.'],
    ['Which word starts with the same sound as "cry"?', 'crow', ['clock', 'CR_CL_SWAP'], ['cloth', 'CR_CL_SWAP'], 'Cry and crow start with cr.'],
    beats('stone', 'ST_TWO_BEATS', 'Stone has one beat: s and t are said together.'),
    beats('stand', 'ST_TWO_BEATS', 'Stand has one beat: s and t are said together.'),
  ], text: [
    ['Read: "Bella put a plate on the blanket." Which word starts with pl?', 'plate', ['blanket', 'PL_BL_VOICE'], ['Bella', 'PL_BL_VOICE'], 'Plate starts with pl. Blanket starts with bl.'],
    ['Read: "The clown in class wore a crown." Which word starts with cr?', 'crown', ['clown', 'CR_CL_SWAP'], ['class', 'CR_CL_SWAP'], 'Crown starts with cr. Clown and class start with cl.'],
    ['Read: "A small snail sat on a smooth stone." Which word starts with sn?', 'snail', ['small', 'SN_SM'], ['smooth', 'SN_SM'], 'Snail starts with sn.'],
    ['Read: "Smith smelt a snake." Which word starts with sn?', 'snake', ['Smith', 'SN_SM'], ['smelt', 'SN_SM'], 'Snake starts with sn. Smith and smelt start with sm.'],
    ['Read: "Crispus cleaned the clock." Which word starts with cr?', 'Crispus', ['cleaned', 'CR_CL_SWAP'], ['clock', 'CR_CL_SWAP'], 'Crispus starts with cr.'],
    ['Read: "We stood in a line." How many beats in "stood"?', '1', ['2', 'ST_TWO_BEATS'], ['3', 'ST_TWO_BEATS'], 'Stood has one beat: s and t are said together.'],
  ] }),

  ...S('wr-pr-sm-st', 'BLENDS_WR_PR_SM_ST', { h: ['Say the word slowly. Listen to the first sounds.', 'In wr the w is silent: write starts with an r sound.'], ask: [
    ['Which word starts with the same sound as "run"?', 'write', ['wet', 'WR_W_SOUND'], ['win', 'WR_W_SOUND'], 'In write the w is silent, so it starts with r, like run.'],
    ['Which word has a silent w at the start?', 'wrong', ['wing', 'WR_W_SOUND'], ['water', 'WR_W_SOUND'], 'In wrong the w is silent. We hear r.'],
    ['Which word starts with pr, like pray?', 'price', ['bride', 'PR_BR_VOICE'], ['bread', 'PR_BR_VOICE'], 'Price starts with pr. Bride and bread start with br.'],
    ['Which word starts with the same sound as "pray"?', 'prize', ['brush', 'PR_BR_VOICE'], ['brown', 'PR_BR_VOICE'], 'Pray and prize start with pr.'],
    ['Which word starts with sm, like smile?', 'small', ['snail', 'SM_SN'], ['snow', 'SM_SN'], 'Small starts with sm. Snail starts with sn.'],
    ['Which word starts with st, like stand?', 'stop', ['top', 'ST_DROP_S'], ['tap', 'ST_DROP_S'], 'Stop starts with s and t. Top has no s.'],
  ], text: [
    ['Read: "Wanza wrote with a wet pen." Which word starts with an r sound?', 'wrote', ['Wanza', 'WR_W_SOUND'], ['wet', 'WR_W_SOUND'], 'In wrote the w is silent, so we hear r.'],
    ['Read: "Brian brought a pretty pot." Which word starts with pr?', 'pretty', ['Brian', 'PR_BR_VOICE'], ['brought', 'PR_BR_VOICE'], 'Pretty starts with pr. Brian and brought start with br.'],
    ['Read: "A small snake and a snail played." Which word starts with sm?', 'small', ['snake', 'SM_SN'], ['snail', 'SM_SN'], 'Small starts with sm.'],
    ['Read: "Tom stood on top of the table." Which word starts with st?', 'stood', ['top', 'ST_DROP_S'], ['Tom', 'ST_DROP_S'], 'Stood starts with s and t.'],
    ['Read: "Sniffy the dog smelt a snack." Which word starts with sm?', 'smelt', ['Sniffy', 'SM_SN'], ['snack', 'SM_SN'], 'Smelt starts with sm. Snack starts with sn.'],
  ] }),

  ...S('sl-sw-sp-thr', 'BLENDS_SL_SW_SP_THR', { h: ['Say the word slowly. Listen to the first sounds.', 'Thr has th and r. Sl, sw and sp are two sounds said together.'], ask: [
    ['Which word starts with thr, like three?', 'throw', ['tree', 'THR_TR'], ['tray', 'THR_TR'], 'Throw starts with thr. Tree starts with tr.'],
    ['Which word starts with the same sound as "three"?', 'thread', ['train', 'THR_TR'], ['tray', 'THR_TR'], 'Three and thread start with thr.'],
    ['Which word starts with sp, like spoon?', 'spade', ['stick', 'SP_ST_S_ONLY'], ['sun', 'SP_ST_S_ONLY'], 'Spade starts with sp.'],
    ['Which word starts with sl, like sleep?', 'slow', ['sow', 'SL_DROP_L'], ['sea', 'SL_DROP_L'], 'Slow starts with s and l. Sow has no l.'],
    ['Which word starts with sw, like swim?', 'sweet', ['seat', 'SP_ST_S_ONLY'], ['stone', 'SP_ST_S_ONLY'], 'Sweet starts with s and w said together.'],
    beats('sweep', 'SW_TWO_BEATS', 'Sweep has one beat: s and w are said together.'),
  ], text: [
    ['Read: "Tom threw a stone at the tree." Which word starts with thr?', 'threw', ['tree', 'THR_TR'], ['Tom', 'THR_TR'], 'Threw starts with thr. Tree starts with tr.'],
    ['Read: "Sara sweeps the steps." Which word starts with sw?', 'sweeps', ['Sara', 'SP_ST_S_ONLY'], ['steps', 'SP_ST_S_ONLY'], 'Sweeps starts with sw.'],
    ['Read: "Simon has a spoon and a stick." Which word starts with sp?', 'spoon', ['stick', 'SP_ST_S_ONLY'], ['Simon', 'SP_ST_S_ONLY'], 'Spoon starts with sp. Stick starts with st.'],
    ['Read: "The slow snail sat in the sun." Which word starts with sl?', 'slow', ['sat', 'SL_DROP_L'], ['sun', 'SL_DROP_L'], 'Slow starts with sl.'],
    ['Read: "Salim swam in the sea." Which word starts with sw?', 'swam', ['Salim', 'SP_ST_S_ONLY'], ['sea', 'SP_ST_S_ONLY'], 'Swam starts with s and w.'],
    ['Read: "The children swing in the park." How many beats in "swing"?', '1', ['2', 'SW_TWO_BEATS'], ['3', 'SW_TWO_BEATS'], 'Swing has one beat: s and w are said together.'],
  ] }),

  ...S('dr-gr-shr', 'BLENDS_DR_GR_SHR', { h: ['Say the word slowly. Listen to the first sounds.', 'Dr and tr, gr and gl sound close. Shr has sh and r.'], ask: [
    ['Which word starts with shr, like shrub?', 'shrink', ['sink', 'SHR_S'], ['sun', 'SHR_S'], 'Shrink starts with shr. Sink starts with s only.'],
    ['Which word starts with gr, like grass?', 'green', ['glass', 'GR_GL'], ['glue', 'GR_GL'], 'Green starts with gr. Glass starts with gl.'],
    ['Which word starts with the same sound as "grass"?', 'grow', ['glow', 'GR_GL'], ['globe', 'GR_GL'], 'Grass and grow start with gr.'],
    ['Which word starts with dr, like drive?', 'drain', ['train', 'DR_TR_VOICE'], ['tree', 'DR_TR_VOICE'], 'Drain starts with dr. Train starts with tr.'],
    ['Which word starts with the same sound as "drum"?', 'dry', ['try', 'DR_TR_VOICE'], ['tray', 'DR_TR_VOICE'], 'Drum and dry start with dr.'],
    beats('grow', 'GR_TWO_BEATS', 'Grow has one beat: g and r are said together.'),
  ], text: [
    ['Read: "Gloria put a glass on the grass." Which word starts with gr?', 'grass', ['glass', 'GR_GL'], ['Gloria', 'GR_GL'], 'Grass starts with gr. Glass and Gloria start with gl.'],
    ['Read: "Trizah dried the tray." Which word starts with dr?', 'dried', ['Trizah', 'DR_TR_VOICE'], ['tray', 'DR_TR_VOICE'], 'Dried starts with dr. Tray starts with tr.'],
    ['Read: "Sam saw a shrub in the sand." Which word starts with shr?', 'shrub', ['Sam', 'SHR_S'], ['sand', 'SHR_S'], 'Shrub starts with shr.'],
    ['Read: "A wet shirt can shrink in the sun." Which word starts with shr?', 'shrink', ['shirt', 'SHR_S'], ['sun', 'SHR_S'], 'Shrink starts with sh and r.'],
    ['Read: "The maize grew tall." How many beats in "grew"?', '1', ['2', 'GR_TWO_BEATS'], ['3', 'GR_TWO_BEATS'], 'Grew has one beat: g and r are said together.'],
  ] }),

  ...S('dw-tw-nk-sq', 'BLENDS_DW_TW_NK_SQ', { h: ['Say the word slowly. Listen to the sounds.', 'Nk ends with a k sound. Squ says skw.'], ask: [
    ['Which word ends with nk, like bank?', 'sink', ['sing', 'NK_NG'], ['ring', 'NK_NG'], 'Sink ends with nk. Sing ends with ng.'],
    ['Which word ends with the same sound as "pink"?', 'drink', ['king', 'NK_NG'], ['song', 'NK_NG'], 'Pink and drink end with nk.'],
    ['Which word starts like "squeeze"?', 'square', ['school', 'SQ_SK'], ['skin', 'SQ_SK'], 'Squeeze and square start with skw.'],
    ['Which word starts with squ, like squash?', 'squirrel', ['skirt', 'SQ_SK'], ['scarf', 'SQ_SK'], 'Squirrel starts with squ.'],
    ['Which word starts with dw?', 'dwell', ['draw', 'DW_DR'], ['drop', 'DW_DR'], 'Dwell starts with d and w. Draw starts with dr.'],
    beats('twin', 'TW_TWO_BEATS', 'Twin has one beat: t and w are said together.'),
  ], text: [
    ['Read: "The young king drank tea." Which word ends with nk?', 'drank', ['young', 'NK_NG'], ['king', 'NK_NG'], 'Drank ends with nk. Young and king end with ng.'],
    ['Read: "At school, Scola drew a square." Which word starts with squ?', 'square', ['school', 'SQ_SK'], ['Scola', 'SQ_SK'], 'Square starts with skw. School starts with sk.'],
    ['Read: "The twins are twelve." How many beats in "twins"?', '1', ['2', 'TW_TWO_BEATS'], ['3', 'TW_TWO_BEATS'], 'Twins has one beat: t and w are said together.'],
    ['Read: "Dan drew a dwarf." Which word starts with dw?', 'dwarf', ['drew', 'DW_DR'], ['Dan', 'DW_DR'], 'Dwarf starts with dw. Drew starts with dr.'],
    ['Read: "The king sang by the sink." Which word ends with nk?', 'sink', ['king', 'NK_NG'], ['sang', 'NK_NG'], 'Sink ends with nk.'],
  ] }),

  ...S('ft-ct-lt-rd', 'ENDS_FT_CT_LT_RD', { h: ['Say the word slowly. Listen to the last sounds.', 'Belt ends with l and t. Card ends with r and d.'], ask: [
    ['Which word ends with lt, like belt?', 'salt', ['bell', 'LT_DROP_T'], ['ball', 'LT_DROP_T'], 'Salt ends with l and t. Bell has no t.'],
    ['Which word ends with the same sound as "belt"?', 'melt', ['well', 'LT_DROP_T'], ['tell', 'LT_DROP_T'], 'Belt and melt end with lt.'],
    ['Which word ends like "fact"?', 'act', ['back', 'CT_RHYME_K'], ['sack', 'CT_RHYME_K'], 'Fact and act end with ct.'],
    ['Which word ends with rd, like bird?', 'card', ['cart', 'RD_D_T'], ['part', 'RD_D_T'], 'Card ends with rd. Cart ends with rt.'],
    ['Which word ends with the same sound as "hard"?', 'word', ['cart', 'RD_D_T'], ['heart', 'RD_D_T'], 'Hard and word end with rd.'],
    beats('gift', 'FT_END_VOWEL', 'Gift has one beat. There is no sound after the t.'),
  ], text: [
    ['Read: "The bell fell on my belt." Which word ends with lt?', 'belt', ['bell', 'LT_DROP_T'], ['fell', 'LT_DROP_T'], 'Belt ends with lt.'],
    ['Read: "A bird sat on the cart." Which word ends with rd?', 'bird', ['cart', 'RD_D_T'], ['sat', 'RD_D_T'], 'Bird ends with rd. Cart ends with t.'],
    ['Read: "The insect sat on a black sack." Which word ends with ct?', 'insect', ['black', 'CT_RHYME_K'], ['sack', 'CT_RHYME_K'], 'Insect ends with ct. Black and sack end with ck.'],
    ['Read: "Grandma has a soft shawl." How many beats in "soft"?', '1', ['2', 'FT_END_VOWEL'], ['3', 'FT_END_VOWEL'], 'Soft has one beat. There is no sound after the t.'],
    ['Read: "The goat and the cat sat on a board." Which word ends with rd?', 'board', ['goat', 'RD_D_T'], ['cat', 'RD_D_T'], 'Board ends with rd. Goat and cat end with t.'],
  ] }),

  ...S('lk-lf-lm-mp', 'ENDS_LK_LF_LM_MP', { h: ['Say the word slowly. Listen to the last sounds.', 'In milk we hear the l. In walk the l is silent.'], ask: [
    ['In which word do you hear the l?', 'milk', ['walk', 'LK_SILENT_L'], ['talk', 'LK_SILENT_L'], 'We hear the l in milk. In walk and talk the l is silent.'],
    ['Which word has an l you can hear?', 'silk', ['chalk', 'LK_SILENT_L'], ['walk', 'LK_SILENT_L'], 'We hear the l in silk.'],
    ['Which word ends with lf, like shelf?', 'self', ['shell', 'LF_DROP_F'], ['sell', 'LF_DROP_F'], 'Self ends with l and f. Shell has no f.'],
    ['Which word ends with mp, like lamp?', 'camp', ['lamb', 'MP_MB'], ['comb', 'MP_MB'], 'Camp ends with mp. Lamb ends with a silent b.'],
    ['Which word ends with the same sound as "jump"?', 'bump', ['thumb', 'MP_MB'], ['climb', 'MP_MB'], 'Jump and bump end with mp.'],
    beats('film', 'LM_EXTRA_VOWEL', 'Film has one beat. There is no sound between l and m.'),
  ], text: [
    ['Read: "The lamb found a comb by the lamp." Which word ends with mp?', 'lamp', ['lamb', 'MP_MB'], ['comb', 'MP_MB'], 'Lamp ends with mp.'],
    ['Read: "Sell the shell on the shelf." Which word ends with lf?', 'shelf', ['sell', 'LF_DROP_F'], ['shell', 'LF_DROP_F'], 'Shelf ends with lf.'],
    ['Read: "We walk and talk as we buy milk." Which word has an l you can hear?', 'milk', ['walk', 'LK_SILENT_L'], ['talk', 'LK_SILENT_L'], 'We hear the l in milk.'],
    ['Read: "We saw a film about lions." How many beats in "film"?', '1', ['2', 'LM_EXTRA_VOWEL'], ['3', 'LM_EXTRA_VOWEL'], 'Film has one beat.'],
    ['Read: "Kim had a bump on her thumb." Which word ends with mp?', 'bump', ['thumb', 'MP_MB'], ['Kim', 'MP_MB'], 'Bump ends with mp.'],
  ] }),

  ...S('mb-nt-nd-nch', 'ENDS_MB_NT_ND_NCH', { h: ['Say the word slowly. Listen to the last sounds.', 'In thumb the b is silent. Nt ends with t, nd ends with d.'], ask: [
    ['In which word is the b at the end silent?', 'thumb', ['tub', 'MB_B_SOUNDED'], ['crab', 'MB_B_SOUNDED'], 'In thumb we do not say the b.'],
    ['Which word ends with nt, like tent?', 'bent', ['bend', 'NT_ND_VOICE'], ['send', 'NT_ND_VOICE'], 'Bent ends with nt. Bend ends with nd.'],
    ['Which word ends with the sound in "lunch"?', 'bench', ['bush', 'NCH_NSH'], ['push', 'NCH_NSH'], 'Lunch and bench end with nch.'],
    ['Which word ends with nch?', 'punch', ['wash', 'NCH_NSH'], ['push', 'NCH_NSH'], 'Punch ends with nch. Wash ends with sh.'],
    ['Which word ends with nd, like hand?', 'band', ['ban', 'ND_DROP_D'], ['pan', 'ND_DROP_D'], 'Band ends with n and d. Ban has no d.'],
    ['Which word ends with nd?', 'sand', ['sent', 'NT_ND_VOICE'], ['sun', 'ND_DROP_D'], 'Sand ends with nd.'],
  ], text: [
    ['Read: "The crab and the cub sat on my thumb." Which word ends with a silent b?', 'thumb', ['crab', 'MB_B_SOUNDED'], ['cub', 'MB_B_SOUNDED'], 'In thumb the b is silent. We say the b in crab and cub.'],
    ['Read: "The tent went on the sand." Which word ends with nd?', 'sand', ['tent', 'NT_ND_VOICE'], ['went', 'NT_ND_VOICE'], 'Sand ends with nd. Tent ends with nt.'],
    ['Read: "The plant and the pond are green." Which word ends with nt?', 'plant', ['pond', 'NT_ND_VOICE'], ['and', 'NT_ND_VOICE'], 'Plant ends with nt.'],
    ['Read: "Hand the can to the man." Which word ends with nd?', 'Hand', ['can', 'ND_DROP_D'], ['man', 'ND_DROP_D'], 'Hand ends with nd.'],
    ['Read: "Mum put the lunch in a dish by the bush." Which word ends with nch?', 'lunch', ['dish', 'NCH_NSH'], ['bush', 'NCH_NSH'], 'Lunch ends with nch. Dish and bush end with sh.'],
  ] }),

  ...S('nkl-pt-nth-nd', 'BLENDS_NKL_PT_NTH_ND', { h: ['Say the word slowly. Listen to each sound.', 'Kept ends with p and t. Tenth ends with th.'], ask: [
    ['Which word has nkl in it, like ankle?', 'twinkle', ['angle', 'NKL_NGL'], ['jungle', 'NKL_NGL'], 'Twinkle has nkl, like ankle.'],
    ['Which word ends with pt?', 'kept', ['keep', 'PT_DROP_T'], ['cap', 'PT_DROP_T'], 'Kept ends with p and t.'],
    ['Which word ends with the same sound as "slept"?', 'swept', ['sweep', 'PT_DROP_T'], ['step', 'PT_DROP_T'], 'Slept and swept end with pt.'],
    ['Which word ends with nth, like tenth?', 'month', ['tent', 'NTH_NT'], ['mint', 'NTH_NT'], 'Month ends with nth. Tent ends with nt.'],
    ['Which word ends with the same sound as "tenth"?', 'seventh', ['ten', 'NTH_NT'], ['tent', 'NTH_NT'], 'Tenth and seventh end with nth.'],
    ['Which word ends with nd, like pond?', 'sand', ['sang', 'ND_NG'], ['song', 'ND_NG'], 'Sand ends with nd. Sang ends with ng.'],
  ], text: [
    ['Read: "In the jungle, a single star will twinkle." Which word has nkl?', 'twinkle', ['jungle', 'NKL_NGL'], ['single', 'NKL_NGL'], 'Twinkle has nkl. Jungle and single have ngl.'],
    ['Read: "We keep the map that Dad kept." Which word ends with pt?', 'kept', ['keep', 'PT_DROP_T'], ['map', 'PT_DROP_T'], 'Kept ends with pt.'],
    ['Read: "Ann came tenth and went to the tent." Which word ends with nth?', 'tenth', ['went', 'NTH_NT'], ['tent', 'NTH_NT'], 'Tenth ends with nth.'],
    ['Read: "We sang a song by the pond." Which word ends with nd?', 'pond', ['sang', 'ND_NG'], ['song', 'ND_NG'], 'Pond ends with nd.'],
    ['Read: "Mwangi swept the step with a mop." Which word ends with pt?', 'swept', ['step', 'PT_DROP_T'], ['mop', 'PT_DROP_T'], 'Swept ends with pt.'],
  ] }),

  ...S('gr-pr-ew', 'BLENDS_GR_PR_EW', { h: ['Say the word slowly. Listen to the sounds.', 'Ew says oo or yoo, as in new and grew.'], ask: [
    ['Which word has the same ending sound as "new"?', 'few', ['net', 'EW_E_SOUND'], ['hen', 'EW_E_SOUND'], 'New and few end with the ew sound.'],
    ['Which word has the oo sound, like "new"?', 'grew', ['grow', 'EW_OW'], ['crow', 'EW_OW'], 'Grew has the ew sound. Grow and crow have the ow sound.'],
    ['Which word starts with gr, like grain?', 'grow', ['crow', 'GR_CR_VOICE'], ['cry', 'GR_CR_VOICE'], 'Grow starts with gr. Crow starts with cr.'],
    ['Which word starts with the same sound as "green"?', 'grapes', ['crab', 'GR_CR_VOICE'], ['cream', 'GR_CR_VOICE'], 'Green and grapes start with gr.'],
    ['Which word starts with pr, like price?', 'pray', ['play', 'PR_PL'], ['plate', 'PR_PL'], 'Pray starts with pr. Play starts with pl.'],
    ['Which word starts with the same sound as "pray"?', 'prize', ['plum', 'PR_PL'], ['plant', 'PR_PL'], 'Pray and prize start with pr.'],
  ], text: [
    ['Read: "The crow and the crab grew fat." Which word starts with gr?', 'grew', ['crow', 'GR_CR_VOICE'], ['crab', 'GR_CR_VOICE'], 'Grew starts with gr.'],
    ['Read: "Mama paid a good price for the plates and plums." Which word starts with pr?', 'price', ['plates', 'PR_PL'], ['plums', 'PR_PL'], 'Price starts with pr.'],
    ['Read: "A few men met at the new shop." Which word has the same ending sound as "new"?', 'few', ['men', 'EW_E_SOUND'], ['met', 'EW_E_SOUND'], 'Few ends with the ew sound, like new.'],
    ['Read: "Brown grass grew near the cow." Which word has the oo sound?', 'grew', ['brown', 'EW_OW'], ['cow', 'EW_OW'], 'Grew has the ew sound.'],
    ['Read: "Grace and Chris cried." Which word starts with gr?', 'Grace', ['Chris', 'GR_CR_VOICE'], ['cried', 'GR_CR_VOICE'], 'Grace starts with gr.'],
  ] }),

  ...S('lf-rf-spl', 'BLENDS_LF_RF_SPL', { h: ['Say the word slowly. Listen to each sound.', 'Spl has s, p and l said together. In half and calf the l is silent.'], ask: [
    ['Which word starts with spl, like splash?', 'split', ['spring', 'SPL_SPR'], ['spray', 'SPL_SPR'], 'Split starts with spl. Spring starts with spr.'],
    ['Which word starts with the same sound as "split"?', 'splash', ['spread', 'SPL_SPR'], ['spray', 'SPL_SPR'], 'Split and splash start with spl.'],
    ['Which word ends with rf, like scarf?', 'surf', ['self', 'LF_RF_SWAP'], ['shelf', 'LF_RF_SWAP'], 'Surf ends with rf. Self ends with lf.'],
    ['Which word ends with lf, like self?', 'golf', ['scarf', 'LF_RF_SWAP'], ['surf', 'LF_RF_SWAP'], 'Golf ends with lf.'],
    ['In which word do you hear the l?', 'shelf', ['half', 'LF_SILENT_L'], ['calf', 'LF_SILENT_L'], 'We hear the l in shelf. In half and calf the l is silent.'],
    beats('splash', 'SPL_EXTRA_VOWELS', 'Splash has one beat: s, p and l are said together.'),
  ], text: [
    ['Read: "I put my scarf on the shelf myself." Which word ends with rf?', 'scarf', ['shelf', 'LF_RF_SWAP'], ['myself', 'LF_RF_SWAP'], 'Scarf ends with rf.'],
    ['Read: "Half the calf sat on the shelf." In which word do you hear the l?', 'shelf', ['Half', 'LF_SILENT_L'], ['calf', 'LF_SILENT_L'], 'We hear the l in shelf.'],
    ['Read: "Spring rain sprays and splashes." Which word starts with spl?', 'splashes', ['Spring', 'SPL_SPR'], ['sprays', 'SPL_SPR'], 'Splashes starts with spl.'],
    ['Read: "We split the bread." How many beats in "split"?', '1', ['2', 'SPL_EXTRA_VOWELS'], ['3', 'SPL_EXTRA_VOWELS'], 'Split has one beat.'],
    ['Read: "The sprout grew and the water splashed." Which word starts with spl?', 'splashed', ['sprout', 'SPL_SPR'], ['grew', 'SPL_SPR'], 'Splashed starts with spl.'],
  ] }),

  ...S('spr-str', 'BLENDS_SPR_STR', { h: ['Say the word slowly. Listen to the first three sounds.', 'Spr has s, p and r. Str has s, t and r. All three are said together.'], ask: [
    ['Which word starts with spr, like spring?', 'spray', ['splash', 'SPR_SPL'], ['string', 'STR_SPR_SWAP'], 'Spray starts with spr.'],
    ['Which word starts with str, like string?', 'strong', ['spring', 'STR_SPR_SWAP'], ['stay', 'STR_DROP_R'], 'Strong starts with str.'],
    ['Which word starts with the same sound as "stray"?', 'straw', ['stay', 'STR_DROP_R'], ['spray', 'STR_SPR_SWAP'], 'Stray and straw start with str.'],
    ['Which word starts with the same sound as "sprout"?', 'spread', ['split', 'SPR_SPL'], ['street', 'STR_SPR_SWAP'], 'Sprout and spread start with spr.'],
    ['Which word starts with str?', 'stripe', ['stop', 'STR_DROP_R'], ['spring', 'STR_SPR_SWAP'], 'Stripe starts with str. Stop has no r.'],
    beats('street', 'STR_EXTRA_VOWELS', 'Street has one beat: s, t and r are said together.'),
  ], text: [
    ['Read: "In spring, a strong wind sprays the rain." Which word starts with str?', 'strong', ['spring', 'STR_SPR_SWAP'], ['sprays', 'STR_SPR_SWAP'], 'Strong starts with str.'],
    ['Read: "Stella splashed and sprayed the plants." Which word starts with spr?', 'sprayed', ['Stella', 'STR_SPR_SWAP'], ['splashed', 'SPR_SPL'], 'Sprayed starts with spr.'],
    ['Read: "The stray dog stayed by the stall." Which word starts with str?', 'stray', ['stayed', 'STR_DROP_R'], ['stall', 'STR_DROP_R'], 'Stray starts with str. Stayed has no r.'],
    ['Read: "Tie the string." How many beats in "string"?', '1', ['2', 'STR_EXTRA_VOWELS'], ['3', 'STR_EXTRA_VOWELS'], 'String has one beat.'],
    ['Read: "A spring splashed on the stones." Which word starts with spr?', 'spring', ['splashed', 'SPR_SPL'], ['stones', 'STR_SPR_SWAP'], 'Spring starts with spr.'],
  ] }),

  ...S('scr-qu', 'BLENDS_SCR_QUE', { h: ['Say the word slowly. Listen to the first sounds.', 'Qu says kw, as in queen. Scr has s, c and r said together.'], ask: [
    ['Which word starts with qu, like queen?', 'quick', ['kick', 'QU_K_ONLY'], ['keen', 'QU_K_ONLY'], 'Quick starts with kw. Kick starts with k only.'],
    ['Which word starts with the same sound as "question"?', 'quiet', ['cat', 'QU_K_ONLY'], ['kite', 'QU_K_ONLY'], 'Question and quiet start with kw.'],
    ['Which word starts with scr, like scrub?', 'scrap', ['strap', 'SCR_STR'], ['straw', 'SCR_STR'], 'Scrap starts with scr. Strap starts with str.'],
    ['Which word starts with the same sound as "screen"?', 'scream', ['stream', 'SCR_STR'], ['street', 'SCR_STR'], 'Screen and scream start with scr.'],
    ['Which word rhymes with "queue"?', 'few', ['quick', 'QUEUE_RHYME'], ['quiet', 'QUEUE_RHYME'], 'Queue sounds like kyoo, so it rhymes with few.'],
    beats('scrub', 'SCR_EXTRA_VOWELS', 'Scrub has one beat: s, c and r are said together.'),
  ], text: [
    ['Read: "The queen gave Kevin a key." Which word starts with qu?', 'queen', ['Kevin', 'QU_K_ONLY'], ['key', 'QU_K_ONLY'], 'Queen starts with kw.'],
    ['Read: "Scrub the strap and the straw mat." Which word starts with scr?', 'Scrub', ['strap', 'SCR_STR'], ['straw', 'SCR_STR'], 'Scrub starts with scr.'],
    ['Read: "Quinter and a few friends quickly stood in the queue." Which word rhymes with "queue"?', 'few', ['Quinter', 'QUEUE_RHYME'], ['quickly', 'QUEUE_RHYME'], 'Queue sounds like kyoo. It rhymes with few.'],
    ['Read: "The screen has a scratch." How many beats in "screen"?', '1', ['2', 'SCR_EXTRA_VOWELS'], ['3', 'SCR_EXTRA_VOWELS'], 'Screen has one beat.'],
    ['Read: "Kim and Kate asked a question." Which word starts with the kw sound?', 'question', ['Kim', 'QU_K_ONLY'], ['Kate', 'QU_K_ONLY'], 'Question starts with kw.'],
  ] }),
];
