// ============================================================================
// CRE GRADE 8, A (10 skills): the fall and redemption, Abraham's call, promises and covenant, kingship and Saul's failures, Bartimaeus, the
// storm and the paralytic. Written offline from the KICD design through the curriculum map. Every wrong answer names the library
// misconception it reveals. All stay reviewed:false until a CRE teacher signs them off. Facts are those of the named Bible passages.
// ============================================================================
import { T } from './cre_g8_lib.js';

const M = (...s) => s.map(x => `M_CR8_${x}`);
const OS = 'CREATI.ORIGIN_AND_CONSEQUENCES_.', RD = 'CREATI.GOD_S_PLAN_FOR_REDEMPTIO.', AB = 'THE_BI.FAITH_AND_GOD_S_PROMISES.', CV = 'THE_BI.ABRAHAMIC_COVENANT.', KS = 'THE_BI.LEADERSHIP_IN_ISRAEL_SAU.';
const BA = 'THE_LI.HEALING_OF_BLIND_BARTIMA.', ST = 'THE_LI.CALMING_THE_STORM.', PA = 'THE_LI.HEALING_OF_THE_PARALYTIC.';

export const FAMILIES = [
  ...T('so', 'CREATI.ORIGIN_AND_CONSEQUENCES_.SIN_ORIGIN', M('SO_FRUIT', 'SO_TEMPT', 'SO_RESULT'),
    ['They ate the forbidden fruit; the serpent tempted Eve.', 'They were sent out of the garden of Eden.'], [
      ['What did Adam and Eve eat that God had forbidden?', 'Fruit of the tree of knowledge', 'Fruit of the tree of life|0', 'Figs from the fig tree|0', 'Any fruit in the garden|0', 'They ate the fruit of the tree of the knowledge of good and evil.'],
      ['Who tempted Eve in the garden?', 'The serpent', 'God|1', 'Adam|1', 'An angel|1', 'The serpent tempted Eve.'],
      ['What was a result of the fall?', 'They were sent out of the garden', 'They stayed in the garden|2', 'They were forgiven and nothing changed|2', 'They were turned into animals|2', 'They were sent out of the garden of Eden.'],
      ['How did Adam and Eve feel after disobeying?', 'Ashamed and afraid', 'Proud and happy|2', 'Wise like God|2', 'Calm and brave|2', 'Disobeying made them ashamed and afraid.'],
      ['What is sin?', 'Disobeying God', 'Making a mistake by accident|0', 'Praying to God|0', 'Being tempted|0', 'Sin is disobeying God.'],
    ], [
      ['Eve sees the forbidden fruit and a serpent tells her to eat. Who tempted her?', 'The serpent', 'God|1', 'Adam|1', 'An angel|1', 'The serpent tempted Eve.'],
      ['After eating the fruit, Adam and Eve hid from God. Why?', 'They were ashamed and afraid', 'They were proud of what they did|2', 'They were playing|2', 'They wanted more fruit|2', 'They hid because they were ashamed and afraid.'],
      ['God sent Adam and Eve out of Eden. What does this show?', 'Sin has consequences', 'Sin has no result|2', 'God was unkind for no reason|2', 'Only Eve was punished|2', 'Being sent out of Eden shows sin has consequences.'],
      ['A learner says sin began when God made Adam. What is true?', 'Sin began when they disobeyed God', 'She is right, God made sin|0', 'The serpent made Adam sin first|0', 'Sin always existed in Eden|0', 'Sin began when they disobeyed God, not when God made Adam.'],
      ['After the fall, work became hard. What does Genesis 3 say about the ground?', 'It would bring thorns and thistles', 'It would give food without work|2', 'It would stay as it was in Eden|2', 'It would turn into desert at once|2', 'Genesis 3 says the ground would bring thorns and thistles.'],
    ], [
      ['Which step is the mistake?', 'Step 1: God forbade the fruit.', 'Step 2: Adam and Eve ate it.', 'Step 3: So they obeyed God.', 'They disobeyed God.', 2],
      ['Which step is the mistake?', 'Step 1: A serpent spoke to Eve.', 'Step 2: It tempted her.', 'Step 3: So God tempted Eve.', 'The serpent tempted Eve.', 2],
      ['Which step is the mistake?', 'Step 1: Adam and Eve sinned.', 'Step 2: Sin has consequences.', 'Step 3: So they stayed in the garden for ever.', 'They were sent out of the garden.', 2],
      ['Which step is the mistake?', 'Step 1: Sin broke the bond with God.', 'Step 2: They felt shame.', 'Step 3: So they felt proud.', 'They felt ashamed.', 2],
      ['Which step is the mistake?', 'Step 1: Sin harms people.', 'Step 2: It harms creation too.', 'Step 3: So sin has no effects.', 'Sin has effects.', 2],
    ], [null, 'a', 'b']),
  ...T('rd', 'CREATI.GOD_S_PLAN_FOR_REDEMPTIO.REDEMPTION', M('RD_CLOTHES', 'RD_JOHN', 'RD_WHY'),
    ['God made clothes for Adam and Eve and sent His Son.', 'Redemption restores people to God.'], [
      ['What did God do for Adam and Eve after the fall?', 'Made clothes for them', 'Left them without help|0', 'Sent them back to Eden|0', 'Forgot them|0', 'God made clothes of skin for them.'],
      ['What does John 3:16 say God gave?', 'His only Son', 'A new garden|1', 'The Law|1', 'A great army|1', 'John 3:16 says God gave His only Son.'],
      ['Why is redemption important?', 'It restores people to God', 'It is only for good people|2', 'It makes people rich|2', 'It ends all suffering at once|2', 'Redemption restores people to God.'],
      ['Who do Christians say fulfils God\'s plan of salvation?', 'Jesus Christ', 'Adam|2', 'Moses|2', 'Abraham|2', 'Christians say Jesus Christ fulfils God\'s plan of salvation.'],
      ['What does "redeem" mean?', 'To buy back or set free', 'To punish|2', 'To forget|2', 'To judge|2', 'To redeem means to buy back or set free.'],
    ], [
      ['Adam and Eve were ashamed and God gave them clothes. What does this show?', 'God cared for them even after the fall', 'God had abandoned them|0', 'God was angry for ever|0', 'God forgot them|0', 'The clothes show God cared for them even after the fall.'],
      ['A learner quotes "God so loved the world that He gave His only Son". Which verse is this?', 'John 3:16', 'Genesis 1:1|1', 'Psalm 23:1|1', 'Exodus 20:13|1', 'The verse is John 3:16.'],
      ['A pastor explains that Jesus came to save people. What is this called?', 'God\'s plan of salvation', 'The Law of Moses|2', 'The covenant with Noah|2', 'The Exodus|2', 'Jesus coming to save people is God\'s plan of salvation.'],
      ['A youth shares God\'s love with a friend in need. What is she doing?', 'Sharing the love of God', 'Hiding the love of God|2', 'Wasting time|2', 'Only the pastor\'s work|2', 'Sharing God\'s love with a friend applies redemption today.'],
      ['A learner says redemption does not matter. What can you say?', 'It restores people to God', 'She is right|2', 'It is only a story|2', 'It is only for the past|2', 'Redemption restores people to God.'],
    ], [
      ['Which step is the mistake?', 'Step 1: After the fall Adam and Eve were ashamed.', 'Step 2: God clothed them.', 'Step 3: So God abandoned them.', 'God cared for them.', 2],
      ['Which step is the mistake?', 'Step 1: John 3:16 speaks of God\'s love.', 'Step 2: God gave His Son.', 'Step 3: So God gave a new garden.', 'God gave His only Son.', 2],
      ['Which step is the mistake?', 'Step 1: Sin separated people from God.', 'Step 2: Redemption restores them.', 'Step 3: So redemption is not needed.', 'Redemption is needed.', 2],
      ['Which step is the mistake?', 'Step 1: Jesus is the Saviour.', 'Step 2: Christians trust Him.', 'Step 3: So Moses saves people from sin.', 'Christians say Jesus saves.', 2],
      ['Which step is the mistake?', 'Step 1: God loves people.', 'Step 2: He made a plan to save them.', 'Step 3: So He made no plan.', 'He made a plan.', 2],
    ], ['a', 'c', 'b']),
  ...T('af', 'THE_BI.FAITH_AND_GOD_S_PROMISES.ABRAHAM_FAITH', M('AF_CALL', 'AF_ISAAC', 'AF_FAITH'),
    ['God told Abram to leave his country; Abraham obeyed.', 'God provided a ram instead of Isaac.'], [
      ['What did God tell Abram to do?', 'Leave his country for a land God would show', 'Stay in his country|0', 'Build a tower|0', 'Go back to Ur|0', 'God told Abram to leave his country for a land God would show him.'],
      ['What did God provide instead of Isaac?', 'A ram', 'A lamb from the flock|1', 'Isaac was taken up to heaven|1', 'Abraham offered himself|1', 'God provided a ram caught in a thicket.'],
      ['How did Abraham respond to God\'s call?', 'He obeyed', 'He refused|2', 'He asked for a sign first|2', 'He sent Lot instead|2', 'Abraham obeyed God.'],
      ['Whom did Abram take with him when he left?', 'Sarai and Lot', 'Isaac and Ishmael|0', 'Hagar and Ishmael|0', 'Terah and Nahor|0', 'Abram took Sarai and Lot with him.'],
      ['Where was Abraham told to offer Isaac?', 'On a mountain God showed him', 'In his home|2', 'In the Temple at Jerusalem|2', 'By the river|2', 'Abraham was told to go to a mountain God would show him.'],
    ], [
      ['Abram was told to leave home without knowing where to go. What did he show?', 'Faith in God', 'Fear of God|2', 'Anger at God|2', 'Doubt in God|2', 'Leaving without knowing where to go showed faith in God.'],
      ['Abraham raised the knife and an angel stopped him. What did God provide?', 'A ram caught in a thicket', 'A lamb from the flock|1', 'Isaac was taken up to heaven|1', 'Abraham offered himself|1', 'God provided a ram caught in a thicket.'],
      ['A learner says Abraham refused God\'s call. What is true?', 'He obeyed God', 'She is right|2', 'He argued and then went|2', 'He sent someone else|2', 'Abraham obeyed God.'],
      ['Abram left Haran with Sarai and Lot. Whose call was he following?', 'God\'s call', 'A king\'s call|0', 'His father\'s call|0', 'A prophet\'s call|0', 'Abram followed God\'s call.'],
      ['Abraham trusted that God would provide a sacrifice. What is this called?', 'Faith', 'Doubt|2', 'Pride|2', 'Fear|2', 'Trusting God to provide is faith.'],
    ], [
      ['Which step is the mistake?', 'Step 1: God called Abram.', 'Step 2: He was told to leave his country.', 'Step 3: So he stayed at home.', 'He went as God told him.', 2],
      ['Which step is the mistake?', 'Step 1: Abraham was ready to obey.', 'Step 2: God stopped him.', 'Step 3: So God provided a lamb of Isaac\'s age.', 'God provided a ram.', 2],
      ['Which step is the mistake?', 'Step 1: Abraham trusted God.', 'Step 2: He obeyed.', 'Step 3: So he refused God\'s call.', 'He obeyed God\'s call.', 2],
      ['Which step is the mistake?', 'Step 1: Faith means trusting God.', 'Step 2: Abraham trusted Him.', 'Step 3: So Abraham doubted God completely.', 'Abraham trusted God.', 2],
      ['Which step is the mistake?', 'Step 1: Abram left Haran.', 'Step 2: He went to Canaan.', 'Step 3: So he went back to Ur at once.', 'He went to Canaan.', 2],
    ], [null, 'a', 'b']),
  ...T('ap', 'THE_BI.FAITH_AND_GOD_S_PROMISES.ABRAHAM_PROMISES', M('AP_LAND', 'AP_BLESS', 'AP_TRUST'),
    ['God promised land, descendants, a great name and blessing for all families.', 'Christians trust God to keep His promises.'], [
      ['Which was a promise to Abraham?', 'Many descendants', 'Great wealth in gold only|0', 'A palace in Egypt|0', 'A long life with no troubles|0', 'God promised Abraham many descendants.'],
      ['Who would be blessed through Abraham?', 'All families of the earth', 'Only his family|1', 'Only his servants|1', 'Only the Israelites|1', 'All families of the earth would be blessed through him.'],
      ['Why do Christians value God\'s promises?', 'They can trust God to keep them', 'They are only old stories|2', 'They were only for Abraham|2', 'They come true only for the rich|2', 'Christians value God\'s promises because God keeps them.'],
      ['Which land did God promise Abraham?', 'The land of Canaan', 'The land of Egypt|0', 'The land of Babylon|0', 'The land of Ur|0', 'God promised Abraham the land of Canaan.'],
      ['What did God promise about Abraham\'s name?', 'It would be great', 'It would be forgotten|1', 'It would be changed to Israel|1', 'It would be kept secret|1', 'God promised to make Abraham\'s name great.'],
    ], [
      ['Abram is old and has no children. God promises many descendants. What is this?', 'A promise of God', 'A threat from God|0', 'A test only|0', 'A dream only|0', 'God promised many descendants.'],
      ['Abraham\'s blessing would reach all nations. What does this show?', 'God\'s blessing is for all families', 'Only one family|1', 'Only Abraham\'s servants|1', 'It ended with Abraham|1', 'God\'s blessing reaches all families.'],
      ['A youth trusts God\'s promise to be with her. What is this?', 'Applying God\'s promises in daily life', 'Ignoring God\'s promises|2', 'Doubting God|2', 'Wasting time|2', 'Trusting God\'s promise is applying it in daily life.'],
      ['A learner says God\'s promises to Abraham are useless today. What can you say?', 'Christians still trust God to keep His promises', 'She is right|2', 'They are only old stories|2', 'They were only for Abraham|2', 'Christians still trust God to keep His promises.'],
      ['God told Abraham to look at the stars and count them. What was the promise?', 'Descendants as many as the stars', 'Gold as many as the stars|0', 'Cattle as many as the stars|0', 'Servants as many as the stars|0', 'Descendants as many as the stars.'],
    ], [
      ['Which step is the mistake?', 'Step 1: God promised Abraham descendants.', 'Step 2: He also promised land.', 'Step 3: So He promised only gold.', 'He promised land and descendants.', 2],
      ['Which step is the mistake?', 'Step 1: God blessed Abraham.', 'Step 2: Through him all families would be blessed.', 'Step 3: So only his family would be blessed.', 'All families would be blessed.', 2],
      ['Which step is the mistake?', 'Step 1: God keeps His promises.', 'Step 2: Christians trust Him.', 'Step 3: So promises are useless.', 'Promises are trusted.', 2],
      ['Which step is the mistake?', 'Step 1: God promised a land.', 'Step 2: The land was Canaan.', 'Step 3: So the land was Rome.', 'The land was Canaan.', 2],
      ['Which step is the mistake?', 'Step 1: God promised a great name.', 'Step 2: Abraham is honoured by many.', 'Step 3: So his name was forgotten.', 'His name is great.', 2],
    ], [null, 'd', 'e']),
  ...T('ca', 'THE_BI.ABRAHAMIC_COVENANT.COVENANT_ABRAHAM', M('CA_MEANING', 'CA_SIGN', 'CA_NAME'),
    ['A covenant is a binding agreement; circumcision was the sign.', 'Abram was renamed Abraham.'], [
      ['What is a covenant?', 'A binding agreement', 'A free gift|0', 'A promise only one side keeps|0', 'A secret|0', 'A covenant is a binding agreement.'],
      ['What was the sign of God\'s covenant with Abraham?', 'Circumcision', 'A rainbow|1', 'A pillar of fire|1', 'The Sabbath|1', 'Circumcision was the sign of the covenant with Abraham.'],
      ['What was Abram renamed?', 'Abraham', 'Isaac|2', 'Jacob|2', 'Israel|2', 'Abram was renamed Abraham.'],
      ['What was Sarai renamed?', 'Sarah', 'Rebecca|2', 'Rachel|2', 'Hagar|2', 'Sarai was renamed Sarah.'],
      ['Why is a covenant important?', 'It binds the parties to their promises', 'It can be broken at will|0', 'It binds only one side|0', 'It is only a custom|0', 'A covenant binds the parties to their promises.'],
    ], [
      ['Two friends sign an agreement to share a farm. What is this like?', 'A covenant', 'A game|0', 'A gift|0', 'A secret|0', 'A binding agreement is like a covenant.'],
      ['Every male in Abraham\'s house was marked as part of the covenant. What was the sign?', 'Circumcision', 'A rainbow, as with Noah|1', 'A pillar of fire|1', 'The Sabbath|1', 'Circumcision was the sign.'],
      ['God changed Abram\'s name to mean "father of many". What was the new name?', 'Abraham', 'Isaac|2', 'Jacob|2', 'Israel|2', 'Abraham means father of many.'],
      ['God promised land and descendants in a covenant with Abraham. What does this show?', 'God binds Himself to His promises', 'God forgets His promises|0', 'God changes His mind|0', 'God makes no promises|0', 'God binds Himself to His promises in a covenant.'],
      ['A learner says ungodly covenants can be trusted. What should she do?', 'Test them by God\'s word and ask a trusted adult', 'Accept every agreement|0', 'Ignore advice|0', 'Sign at once|0', 'Test any covenant by God\'s word and ask a trusted adult.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Covenants are agreements.', 'Step 2: They bind the parties.', 'Step 3: So a covenant is a free gift.', 'A covenant is a binding agreement.', 2],
      ['Which step is the mistake?', 'Step 1: God gave a sign to Abraham.', 'Step 2: The sign was circumcision.', 'Step 3: So the sign was a rainbow.', 'The rainbow was Noah\'s sign.', 2],
      ['Which step is the mistake?', 'Step 1: God renamed Abram.', 'Step 2: The new name means father of many.', 'Step 3: So he was renamed Isaac.', 'He was renamed Abraham.', 2],
      ['Which step is the mistake?', 'Step 1: God made a covenant.', 'Step 2: He keeps His covenant.', 'Step 3: So covenants mean nothing.', 'Covenants matter.', 2],
      ['Which step is the mistake?', 'Step 1: Some agreements are ungodly.', 'Step 2: They go against God\'s word.', 'Step 3: So we should accept all of them.', 'We should test them by God\'s word.', 2],
    ], ['c', 'b', 'd']),
  ...T('ki', 'THE_BI.LEADERSHIP_IN_ISRAEL_SAU.KINGSHIP_ISRAEL', M('KI_REASON', 'KI_WARNING', 'KI_NATIONS'),
    ['Samuel was old and his sons did not follow his ways.', 'Samuel warned a king would take their sons and land.'], [
      ['Why did Israel ask for a king?', 'Samuel was old and his sons did not follow his ways', 'Samuel was young|0', 'They had a king already|0', 'God told them to ask|0', 'Samuel was old and his sons did not follow his ways (1 Samuel 8).'],
      ['What did Samuel warn a king would do?', 'Take their sons and land', 'Give them gifts|1', 'Cancel all taxes|1', 'Fight all their wars for free|1', 'Samuel warned a king would take their sons and their land.'],
      ['Why did the people want to be like other nations?', 'They wanted a king to lead them', 'They wanted no king|2', 'They wanted Samuel\'s sons|2', 'They wanted a prophet|2', 'They wanted a king like the other nations.'],
      ['Who was the prophet at the time Israel asked for a king?', 'Samuel', 'Moses|0', 'Elijah|0', 'Nathan|0', 'Samuel was the prophet then.'],
      ['Who was chosen as the first king of Israel?', 'Saul', 'David|2', 'Solomon|2', 'Samuel|2', 'Saul was the first king of Israel.'],
    ], [
      ['The elders say to Samuel: "You are old, and your sons do not follow you." What do they ask for?', 'A king', 'A new prophet|0', 'A new temple|0', 'A new law|0', 'The elders asked for a king.'],
      ['Samuel warns the people a king will take their fields and sons. Is this for or against kingship?', 'Against kingship', 'For kingship|1', 'Neither|1', 'Both|1', 'Samuel\'s warning is against kingship.'],
      ['The people want to be like other nations. What do they want?', 'A king', 'A temple|2', 'A war|2', 'A prophet|2', 'Wanting to be like other nations meant wanting a king.'],
      ['God told Samuel to listen to the people. Who was the first king?', 'Saul', 'David|2', 'Solomon|2', 'Samuel|2', 'Saul was the first king.'],
      ['A learner says Samuel welcomed a king with joy. What is true?', 'He warned them of the costs', 'She is right|1', 'He chose a king at once without God|1', 'He refused to let them have one|1', 'Samuel warned them of the costs of a king.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Samuel was old.', 'Step 2: His sons did not follow his ways.', 'Step 3: So the people were happy with them.', 'The people asked for a king.', 2],
      ['Which step is the mistake?', 'Step 1: Samuel warned the people.', 'Step 2: A king would take their sons.', 'Step 3: So kings only give gifts.', 'A king would take from them.', 2],
      ['Which step is the mistake?', 'Step 1: The nations around had kings.', 'Step 2: Israel wanted one too.', 'Step 3: So Israel wanted no king.', 'Israel wanted a king.', 2],
      ['Which step is the mistake?', 'Step 1: God told Samuel to listen.', 'Step 2: Saul was anointed.', 'Step 3: So David was the first king.', 'Saul was the first king.', 2],
      ['Which step is the mistake?', 'Step 1: Israel asked for a king.', 'Step 2: Samuel prayed.', 'Step 3: So Samuel refused to pray.', 'Samuel prayed.', 2],
    ], [null, 'a', 'b']),
  ...T('sf', 'THE_BI.LEADERSHIP_IN_ISRAEL_SAU.SAUL_FAILURES', M('SF_SACRIFICE', 'SF_AMALEK', 'SF_RESULT'),
    ['Saul offered the sacrifice himself and spared the best flocks.', 'God rejected Saul as king.'], [
      ['What did Saul do at Gilgal when Samuel was late?', 'Offered the sacrifice himself', 'Waited quietly for Samuel|0', 'Went home|0', 'Asked a priest to offer it|0', 'Saul offered the sacrifice himself instead of waiting for Samuel.'],
      ['What did Saul do with the best Amalekite flocks?', 'Spared them', 'Destroyed them all|1', 'Gave them to Samuel|1', 'Sold them|1', 'Saul spared the best flocks.'],
      ['What was the result of Saul\'s disobedience?', 'God rejected him as king', 'God made him greater|2', 'God forgave him and nothing changed|2', 'God ignored it|2', 'God rejected Saul as king.'],
      ['Whom did God choose to replace Saul?', 'David', 'Jonathan|2', 'Solomon|2', 'Samuel|2', 'God chose David to replace Saul.'],
      ['What lesson can a leader learn from Saul?', 'Obey God fully', 'Do what is easy|2', 'Follow the crowd|2', 'Obey God only when it suits|2', 'A leader learns from Saul to obey God fully.'],
    ], [
      ['Samuel was late, so Saul offered the sacrifice. What was wrong?', 'It was not his role and he did not wait', 'Nothing was wrong|0', 'He was too early|0', 'He used the wrong animal|0', 'It was not Saul\'s role, and he did not wait.'],
      ['God said to destroy the Amalekites, but Saul kept the best sheep. What was this?', 'Disobedience', 'Obedience|1', 'Faith|1', 'Wisdom|1', 'Keeping what God said to destroy is disobedience.'],
      ['After these failures, Samuel told Saul that God had rejected him as king. What did this show?', 'Disobedience has consequences', 'Disobedience is rewarded|2', 'God does not care about leaders|2', 'Kings cannot be changed|2', 'Disobedience has consequences.'],
      ['A school leader wants to learn from Saul. What should she do?', 'Obey and be honest', 'Do what the crowd wants|2', 'Hide mistakes|2', 'Blame others|2', 'Obey and be honest.'],
      ['Saul was jealous of David. What did jealousy do?', 'It harmed Saul\'s leadership', 'It helped his leadership|2', 'It made him wise|2', 'It had no effect|2', 'Jealousy harmed Saul\'s leadership.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Samuel was late.', 'Step 2: Saul was impatient.', 'Step 3: So Saul did the right thing.', 'Saul disobeyed.', 2],
      ['Which step is the mistake?', 'Step 1: God told Saul to destroy the Amalekites.', 'Step 2: Saul kept the best flocks.', 'Step 3: So he obeyed fully.', 'He disobeyed.', 2],
      ['Which step is the mistake?', 'Step 1: Saul disobeyed.', 'Step 2: God rejected him as king.', 'Step 3: So disobedience has no effect.', 'Disobedience has consequences.', 2],
      ['Which step is the mistake?', 'Step 1: David was chosen.', 'Step 2: He was a shepherd.', 'Step 3: So Saul chose David himself.', 'God chose David.', 2],
      ['Which step is the mistake?', 'Step 1: Leaders are watched.', 'Step 2: They should obey God.', 'Step 3: So leaders may ignore God.', 'Leaders should obey God.', 2],
    ], [null, 'c', 'd']),
  ...T('ba', 'THE_LI.HEALING_OF_BLIND_BARTIMA.BARTIMAEUS', M('BT_PLACE', 'BT_CRY', 'BT_RESULT'),
    ['Bartimaeus was a blind beggar at Jericho who called "Son of David".', 'After he was healed he followed Jesus.'], [
      ['Where was Bartimaeus healed?', 'Jericho', 'Jerusalem|0', 'Nazareth|0', 'Capernaum|0', 'Bartimaeus was healed at Jericho.'],
      ['What did Bartimaeus call out?', 'Son of David, have mercy on me', 'Teacher, teach me|1', 'Lord, give me money|1', 'Master, heal my son|1', 'He called out, Son of David, have mercy on me.'],
      ['What did Bartimaeus do after he was healed?', 'Followed Jesus', 'Went home alone|2', 'Went to show the priests|2', 'Asked for money|2', 'He followed Jesus.'],
      ['What did Jesus ask Bartimaeus?', 'What do you want me to do for you', 'Why are you here|1', 'Who sent you|1', 'Do you believe I am the Messiah|1', 'Jesus asked, What do you want me to do for you?'],
      ['What did Jesus say healed him?', 'His faith', 'The crowd|2', 'Mud on his eyes|2', 'The pool of Siloam|2', 'Jesus said his faith had healed him.'],
    ], [
      ['A blind man sat by the roadside begging as Jesus left Jericho. Who was he?', 'Bartimaeus', 'Zacchaeus|0', 'Lazarus|0', 'Nicodemus|0', 'The blind beggar at Jericho was Bartimaeus.'],
      ['The crowd told Bartimaeus to be quiet but he shouted louder. What did this show?', 'His persistence and faith', 'His anger|1', 'His pride|1', 'His fear|1', 'Shouting louder showed persistence and faith.'],
      ['Jesus asked Bartimaeus what he wanted. What did he ask for?', 'To see', 'Money|1', 'Food|1', 'Forgiveness of sins|1', 'He asked to see.'],
      ['After being healed Bartimaeus followed Jesus on the road. What does this show?', 'Gratitude and faith', 'Pride|2', 'Fear|2', 'Anger|2', 'Following Jesus showed gratitude and faith.'],
      ['A learner says Bartimaeus was healed in Jerusalem. What is true?', 'He was healed at Jericho', 'She is right|0', 'He was healed in Nazareth|0', 'He was healed in Capernaum|0', 'He was healed at Jericho.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Jesus was leaving Jericho.', 'Step 2: A blind man called to Him.', 'Step 3: So the healing was in Jerusalem.', 'The healing was at Jericho.', 2],
      ['Which step is the mistake?', 'Step 1: Bartimaeus cried out.', 'Step 2: He called Jesus "Son of David".', 'Step 3: So he asked Jesus to teach him.', 'He asked for mercy.', 2],
      ['Which step is the mistake?', 'Step 1: Jesus healed him.', 'Step 2: He could see.', 'Step 3: So he went home alone.', 'He followed Jesus.', 2],
      ['Which step is the mistake?', 'Step 1: Jesus said his faith healed him.', 'Step 2: Faith matters.', 'Step 3: So faith has no role.', 'Faith has a role.', 2],
      ['Which step is the mistake?', 'Step 1: The crowd told him to be quiet.', 'Step 2: He did not give up.', 'Step 3: So he stopped shouting.', 'He shouted louder.', 2],
    ], [null, 'a', 'b']),
  ...T('cs', 'THE_LI.CALMING_THE_STORM.CALMING_STORM', M('CS_SLEEP', 'CS_WORDS', 'CS_FAITH'),
    ['Jesus was asleep in the boat and said "Be still".', 'He asked why they had so little faith.'], [
      ['What was Jesus doing in the storm?', 'Sleeping', 'Steering the boat|0', 'Fishing|0', 'Praying on the shore|0', 'Jesus was asleep in the boat.'],
      ['What did Jesus say to the storm?', 'Be still', 'Go away|1', 'Come closer|1', 'Blow harder|1', 'Jesus said, Be still.'],
      ['What did Jesus ask the disciples?', 'Why they had so little faith', 'Why they were so brave|2', 'Who sent them|2', 'Where the fish were|2', 'Jesus asked why they had so little faith.'],
      ['On which water did the storm happen?', 'The Sea of Galilee', 'The Red Sea|0', 'The Dead Sea|0', 'The River Jordan|0', 'It happened on the Sea of Galilee.'],
      ['How did the disciples feel in the storm?', 'Afraid', 'Calm|2', 'Bored|2', 'Sleepy|2', 'The disciples were afraid.'],
    ], [
      ['The waves filled the boat but Jesus slept on a cushion. What does this show?', 'He was at peace', 'He was afraid|0', 'He was ill|0', 'He did not care|0', 'Sleeping in the storm showed He was at peace.'],
      ['The disciples woke Jesus and He told the wind to be still. What happened?', 'It became calm', 'It got worse|1', 'It stopped slowly the next day|1', 'It moved the boat away|1', 'At His word the storm became calm.'],
      ['Jesus asked the disciples why they were afraid. What was He teaching?', 'To trust Him', 'To fear storms|2', 'To avoid boats|2', 'To give up|2', 'Jesus was teaching them to trust Him.'],
      ['A youth faces a hard exam and remembers the storm miracle. What can she do?', 'Trust God and keep calm', 'Give up|2', 'Panic|2', 'Blame others|2', 'Trust God and keep calm.'],
      ['Which lake did they cross?', 'The Sea of Galilee', 'The Dead Sea|0', 'The Red Sea|0', 'Lake Victoria|0', 'They crossed the Sea of Galilee.'],
    ], [
      ['Which step is the mistake?', 'Step 1: A storm rose on the lake.', 'Step 2: Jesus slept in the boat.', 'Step 3: So Jesus was steering.', 'Jesus was asleep.', 2],
      ['Which step is the mistake?', 'Step 1: The disciples woke Jesus.', 'Step 2: He spoke to the wind.', 'Step 3: So He said "Rise higher".', 'He said "Be still".', 2],
      ['Which step is the mistake?', 'Step 1: The disciples were afraid.', 'Step 2: Jesus asked about their faith.', 'Step 3: So He praised their great faith.', 'He asked why they had so little faith.', 2],
      ['Which step is the mistake?', 'Step 1: The storm was calmed.', 'Step 2: The disciples were amazed.', 'Step 3: So nothing changed.', 'The sea became calm.', 2],
      ['Which step is the mistake?', 'Step 1: Youths face challenges.', 'Step 2: Jesus can help.', 'Step 3: So they should never pray.', 'They should trust God and pray.', 2],
    ], [null, 'a', 'b']),
  ...T('pl', 'THE_LI.HEALING_OF_THE_PARALYTIC.PARALYTIC', M('PL_ROOF', 'PL_SINS', 'PL_OPPOSITION'),
    ['Four friends lowered him through the roof; Jesus forgave his sins first.', 'The teachers of the law objected.'], [
      ['How did the friends bring the man to Jesus?', 'Through the roof', 'Through the front door|0', 'Through a window|0', 'On a donkey|0', 'The friends lowered him through the roof.'],
      ['What did Jesus first say to the paralytic?', 'Your sins are forgiven', 'Take your mat|1', 'Go home at once|1', 'Wash in the pool|1', 'Jesus first said, Son, your sins are forgiven.'],
      ['Who objected to Jesus forgiving sins?', 'The teachers of the law', 'The disciples|2', 'The crowd|2', 'The man\'s friends|2', 'The teachers of the law objected.'],
      ['What did Jesus tell the man to do after healing?', 'Take up his mat and walk', 'Stay on his mat|1', 'Go to the priest|1', 'Wait in the crowd|1', 'Jesus told him to take up his mat and walk.'],
      ['How many friends carried the paralytic?', 'Four', 'Two|0', 'Twelve|0', 'One|0', 'Four friends carried him.'],
    ], [
      ['The house was packed and the door blocked. What did the friends do?', 'Lowered the man through the roof', 'Went home|0', 'Waited outside|0', 'Broke the door|0', 'They lowered the man through the roof.'],
      ['Jesus saw the friends\' faith. What did He first say to the man?', 'Your sins are forgiven', 'Take your mat|1', 'Go home at once|1', 'Wash in the pool|1', 'Jesus first said, Your sins are forgiven.'],
      ['The teachers of the law said "Only God can forgive sins." What were they doing?', 'Objecting to Jesus', 'Praising Jesus|2', 'Healing the man|2', 'Leaving quietly|2', 'Saying only God can forgive sins was objecting to Jesus.'],
      ['Jesus told the man to rise and walk. What did this show?', 'His power over sickness', 'His weakness|1', 'His anger|1', 'Only His kindness|1', 'Healing the man showed His power over sickness and His authority to forgive.'],
      ['A learner says the friends only watched. What is true?', 'They carried and lowered him', 'She is right|0', 'They went away|0', 'They only prayed|0', 'They carried and lowered him.'],
    ], [
      ['Which step is the mistake?', 'Step 1: The crowd blocked the door.', 'Step 2: The friends found another way.', 'Step 3: So they went through the front door.', 'They went through the roof.', 2],
      ['Which step is the mistake?', 'Step 1: Jesus saw their faith.', 'Step 2: He spoke to the man.', 'Step 3: So He first told him to walk.', 'He first forgave his sins.', 2],
      ['Which step is the mistake?', 'Step 1: Jesus forgave sins.', 'Step 2: Some thought this was wrong.', 'Step 3: So the disciples objected.', 'The teachers of the law objected.', 2],
      ['Which step is the mistake?', 'Step 1: Jesus healed the man.', 'Step 2: The man walked home.', 'Step 3: So Jesus has no power.', 'Jesus has power over sickness.', 2],
      ['Which step is the mistake?', 'Step 1: Four friends helped.', 'Step 2: Their faith mattered.', 'Step 3: So friends cannot help.', 'Friends can help.', 2],
    ], ['a', 'c', 'b']),
];
