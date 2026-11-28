// ============================================================================
// CRE GRADE 7, A (8 skills): the value of CRE, the two accounts of creation, stewardship of animals, plants and natural resources, the
// functions, divisions and translation of the Bible. Written offline from the KICD design through the curriculum map. Every wrong answer
// names the library misconception it reveals. All stay reviewed:false until a CRE teacher signs them off. Values and attitudes are not tapped.
// ============================================================================
import { T } from './cre_g7_lib.js';

const M = (...s) => s.map(x => `M_CR7_${x}`);
const OV = 'OVERVI.IMPORTANCE_OF_STUDYING_C.', AC = 'CREATI.ACCOUNTS_OF_CREATION.', ST = 'CREATI.STEWARDSHIP_OVER_CREATIO.', PL = 'CREATI.RESPONSIBILITY_OVER_PLAN.', NR = 'CREATI.USE_OF_NATURAL_RESOURCES.';
const FB = 'THE_BI.FUNCTIONS_OF_THE_BIBLE.', DB = 'THE_BI.DIVISIONS_OF_THE_BIBLE.', TR = 'THE_BI.BIBLE_TRANSLATION.';

export const FAMILIES = [
  ...T('cv', 'OVERVI.IMPORTANCE_OF_STUDYING_C.CRE_VALUE', M('CV_MARKS', 'CV_CHURCH_ONLY', 'CV_VALUE_MIX'),
    ['CRE helps us know God and live well.', 'Values are shown everywhere, not only in church.'], [
      ['Why do we learn Christian Religious Education?', 'To grow in good values and know God', 'Only to pass the exams|0', 'Only to please the teacher|0', 'Only to learn the history of Israel|0', 'CRE helps us know God and grow in good values, not only pass exams.'],
      ['Where should a learner show the values learnt in CRE?', 'At home, at school and in church', 'Only inside the church|1', 'Only in the CRE class|1', 'Only on Sundays|1', 'Values learnt in CRE are lived at home, at school and in church.'],
      ['Which is a value taught in CRE?', 'Honesty', 'Cheating|2', 'Stealing|2', 'Laziness|2', 'Honesty is a value; cheating, stealing and laziness are not.'],
      ['Which value helps us live well with others?', 'Respect', 'Pride|2', 'Getting even|2', 'Winning every argument|2', 'Respect helps us live well with others.'],
      ['How does CRE help a learner?', 'It helps the learner live responsibly', 'It only helps the learner pass exams|0', 'It is only for Sundays|0', 'It helps the learner judge others|0', 'CRE helps a learner live responsibly.'],
    ], [
      ['Achieng returns a lost phone to its owner. Which value does she show?', 'Honesty', 'Cheating|2', 'Kindness only to be praised|2', 'Pride|2', 'Returning a lost phone is honesty.'],
      ['Peter says CRE matters only in church. What can you tell him?', 'Values are lived at home and school too', 'He is right, it is for church only|1', 'He is right, it is for Sundays only|1', 'He is right, it is for adults only|1', 'Values are lived at home and school too.'],
      ['Wekesa says CRE is only for passing exams. What is a better view?', 'It helps us grow in values and know God', 'It is only for passing exams|0', 'It is only for marks in school|0', 'It is only for those who want to be pastors|0', 'CRE helps us grow in values and know God.'],
      ['A class listens to each other kindly. Which value is this?', 'Respect', 'Obedience to rules only|2', 'Pride|2', 'Patience only with friends|2', 'Listening kindly to each other is respect.'],
      ['Mary shares her umbrella with a friend on a rainy day. Which value is this?', 'Love and sharing', 'Greed|2', 'Showing off|2', 'Obedience|2', 'Sharing an umbrella shows love and sharing.'],
    ], [
      ['Which step is the mistake?', 'Step 1: CRE teaches values.', 'Step 2: Values are shown in daily life.', 'Step 3: So values are only for the church building.', 'Values are shown at home, school and church.', 1],
      ['Which step is the mistake?', 'Step 1: CRE helps us know God.', 'Step 2: It also helps us grow in values.', 'Step 3: So CRE is only for passing exams.', 'CRE helps us know God and grow in values.', 0],
      ['Which step is the mistake?', 'Step 1: Honesty is telling the truth.', 'Step 2: CRE teaches honesty.', 'Step 3: So cheating is also a value learnt in CRE.', 'Cheating is not a value; honesty is.', 2],
      ['Which step is the mistake?', 'Step 1: Respect is a value.', 'Step 2: It helps people live together.', 'Step 3: So we show it only to our friends.', 'We show respect to everyone.', 1],
      ['Which step is the mistake?', 'Step 1: Responsible living is a CRE aim.', 'Step 2: It means caring for self and others.', 'Step 3: So it means doing only what pleases me.', 'Responsible living means caring for self and others.', 2],
    ], [null, 'a', 'b']),
  ...T('ct', 'CREATI.ACCOUNTS_OF_CREATION.CREATION_TWO', M('CT_SEVEN', 'CT_DUST', 'CT_ATTRIBUTE'),
    ['Genesis 1: six days of work and a day of rest. Genesis 2: man formed from the dust.', 'The accounts show God as powerful and good.'], [
      ['In Genesis 1, how many days did God work before resting?', 'Six days', 'Seven days|0', 'Five days|0', 'Three days|0', 'In Genesis 1 God worked six days and rested on the seventh.'],
      ['In which account is the man formed from the dust?', 'The second account in Genesis 2', 'The first account in Genesis 1|1', 'Neither account|1', 'Both accounts say the same|1', 'The man formed from the dust is in the second account, Genesis 2.'],
      ['Which attribute of God do the creation accounts show?', 'God is powerful and creator', 'God needed help from others|2', 'God made only some things|2', 'God made the world by chance|2', 'The creation accounts show God as powerful and the creator of all.'],
      ['On which day did God rest in Genesis 1?', 'The seventh day', 'The first day|0', 'The third day|0', 'The sixth day|0', 'God rested on the seventh day.'],
      ['Who did God create last in the first account?', 'Human beings', 'Animals|0', 'Plants|0', 'Light|0', 'Human beings were created last, on the sixth day.'],
    ], [
      ['A teacher says God made light on the first day. Which account is this?', 'The first, in Genesis 1', 'The second, in Genesis 2|1', 'Both accounts|1', 'The account of Noah|1', 'Light on the first day is in the first account, Genesis 1.'],
      ['A learner says God breathed life into the man. Which account is this?', 'The second, in Genesis 2', 'The first, in Genesis 1|1', 'Both accounts|1', 'The account of Noah|1', 'God breathing life into the man is in the second account, Genesis 2.'],
      ['A class lists attributes of God from creation. Which is right?', 'Orderly and powerful', 'Hurried and careless|2', 'Needing help|2', 'Only powerful in heaven|2', 'Creation shows God is orderly and powerful.'],
      ['After six days of work, what did God do?', 'Rested on the seventh day', 'Created more on the seventh day|0', 'Started the second account|0', 'Made Eve|0', 'God rested on the seventh day.'],
      ['In Genesis 2, where did God place the man?', 'In the garden of Eden', 'In the desert|1', 'Outside the garden|1', 'On Mount Sinai|1', 'God placed the man in the garden of Eden.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Genesis 1 tells of creation in days.', 'Step 2: Genesis 1 has six days of work.', 'Step 3: So God worked seven days and did not rest.', 'God worked six days and rested on the seventh.', 0],
      ['Which step is the mistake?', 'Step 1: Genesis 2 tells of the man.', 'Step 2: God formed him from the dust.', 'Step 3: So the man from the dust is in Genesis 1.', 'The man formed from the dust is in Genesis 2.', 1],
      ['Which step is the mistake?', 'Step 1: God created all things.', 'Step 2: This shows His power.', 'Step 3: So God is weak.', 'The accounts show that God is powerful.', 2],
      ['Which step is the mistake?', 'Step 1: Human beings were made in God\'s image.', 'Step 2: This is in the first account.', 'Step 3: So humans were made first of all creatures.', 'Human beings were made last in the first account.', 2],
      ['Which step is the mistake?', 'Step 1: God rested on the seventh day.', 'Step 2: He blessed that day.', 'Step 3: So He created more things on the seventh day.', 'He rested and created no more.', 0],
    ], ['c', 'a', 'b']),
  ...T('sa', 'CREATI.STEWARDSHIP_OVER_CREATIO.STEWARD_ANIMALS', M('SA_RULE_HARM', 'SA_PROTECT', 'SA_NOT_MINE'),
    ['God asked people to care for animals, fish and birds.', 'Creation belongs to God.'], [
      ['What does "rule over the animals" mean?', 'To care for and look after them', 'To harm them as one likes|0', 'To sell them all at once|0', 'To use them only for food|0', 'To rule over means to care for the animals as God\'s creation.'],
      ['Which protects animals, fish and birds?', 'Keeping rivers and nests safe', 'Polluting the river|1', 'Burning the forest|1', 'Hunting without a licence|1', 'Keeping rivers and nests safe protects animals, fish and birds.'],
      ['To whom does creation belong?', 'To God, who gave us its care', 'To people, to use as they wish|2', 'To the strongest person|2', 'To nobody|2', 'Creation belongs to God, who gave us its care.'],
      ['Which action helps birds?', 'Leaving their nests alone', 'Throwing stones at nests|1', 'Cutting all the trees|1', 'Catching chicks for fun|1', 'Leaving nests alone protects birds.'],
      ['Which action helps fish?', 'Keeping the water clean', 'Pouring chemicals in the river|1', 'Using poison to catch them|1', 'Dumping rubbish in the lake|1', 'Keeping the water clean protects fish.'],
    ], [
      ['Akinyi sees a bird\'s nest in a tree. What should she do?', 'Leave it so the birds stay safe', 'Take it home to look after it|1', 'Take the eggs to keep them warm|1', 'Move it to a lower branch|1', 'Leaving the nest keeps the birds safe.'],
      ['A fisherman wants to use poison to catch fish. Is this good stewardship?', 'No, it harms the fish and the river', 'Yes, it saves him time|0', 'Yes, the fish are his to take|0', 'Yes, if he catches many|0', 'Poison harms the fish and the river.'],
      ['A boy says animals are his to harm. What can you tell him?', 'God asked us to care for them', 'He is right, they are his|2', 'He is right, animals are for fun|2', 'He is right, animals cannot feel pain|2', 'God asked us to care for animals, not to harm them.'],
      ['A class cleans a river bank. Why is this good?', 'It protects fish and water life', 'It only makes the place look nice|1', 'It chases the fish away|1', 'It is only the government\'s work|1', 'Cleaning a river bank protects fish and water life.'],
      ['A farmer gives his cow shelter and water. What is this?', 'Good care of an animal', 'Wasting money|0', 'Spoiling the cow|0', 'Only for animals that are sold|0', 'Shelter and water are good care of an animal.'],
    ], [
      ['Which step is the mistake?', 'Step 1: God gave people care of the animals.', 'Step 2: Ruling means caring for them.', 'Step 3: So we may harm them as we like.', 'Ruling means caring, not harming.', 1],
      ['Which step is the mistake?', 'Step 1: Rivers are home to fish.', 'Step 2: Pollution harms fish.', 'Step 3: So polluting the river protects fish.', 'Keeping rivers clean protects fish.', 2],
      ['Which step is the mistake?', 'Step 1: God created the animals.', 'Step 2: God cares for them.', 'Step 3: So animals belong only to people.', 'Creation belongs to God.', 2],
      ['Which step is the mistake?', 'Step 1: Birds build nests.', 'Step 2: Nests keep eggs safe.', 'Step 3: So we should destroy nests.', 'We should leave nests alone.', 2],
      ['Which step is the mistake?', 'Step 1: Animals need food and shelter.', 'Step 2: Owners can give them.', 'Step 3: So owners may leave animals hungry.', 'Owners should feed and shelter animals.', 0],
    ], [null, 'a', 'b']),
  ...T('sp', 'CREATI.RESPONSIBILITY_OVER_PLAN.STEWARD_PLANTS', M('SP_WASTE', 'SP_FOOD', 'SP_INCOME'),
    ['Plants are for food, and we are to care for the garden.', 'When we cut a tree we plant another.'], [
      ['What should we do after cutting a tree?', 'Plant another tree', 'Plant nothing|0', 'Leave the land to grow back by itself|0', 'Burn the stump|0', 'After cutting a tree, plant another.'],
      ['Why did God give plants?', 'For food and to be cared for', 'Only to look at|1', 'Only for firewood|1', 'Only for animals|1', 'God gave plants for food and asked us to care for them.'],
      ['How can caring for crops help a family?', 'It can give food and income', 'It cannot help at all|2', 'It only gives food, never money|2', 'It only brings pests|2', 'Caring for crops gives food and income.'],
      ['Which action protects the land?', 'Planting trees', 'Cutting all the trees|0', 'Burning the grass|0', 'Leaving soil bare|0', 'Planting trees protects the land.'],
      ['Where does the Bible say God put the man to care for plants?', 'In the garden of Eden', 'In the desert|1', 'On Mount Sinai|1', 'In the land of Egypt|1', 'God put the man in the garden of Eden to care for it.'],
    ], [
      ['Mutua cuts a tree for firewood. What should he do next?', 'Plant a new tree', 'Cut another tree|0', 'Leave the land bare|0', 'Burn the rest of the branches on the farm|0', 'He should plant a new tree to replace the one he cut.'],
      ['A farmer grows maize and sells some. What does this show?', 'Crops give food and income', 'Crops are only for food|2', 'Crops harm the family|2', 'Crops should not be sold|2', 'Growing and selling maize shows crops give food and income.'],
      ['A child says plants are only for looking at. What is a better answer?', 'They give food and care for the land', 'He is right|1', 'They give only shade|1', 'They are only for animals|1', 'Plants give food and protect the land.'],
      ['A school plants trees on its compound. Why is this good?', 'It cares for creation and helps the land', 'It wastes the compound|0', 'It is only for shade|0', 'It makes the land dry|0', 'Planting trees cares for creation and helps the land.'],
      ['A family grows vegetables in a garden. What does this show?', 'Responsible use of plants', 'Wasting time|1', 'Harming the soil|1', 'Ignoring God|1', 'Growing vegetables is responsible use of plants.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Trees give wood and shade.', 'Step 2: People cut trees for use.', 'Step 3: So there is no need to plant more.', 'We plant new trees when we cut old ones.', 2],
      ['Which step is the mistake?', 'Step 1: God gave plants for food.', 'Step 2: People are to care for them.', 'Step 3: So plants are only for decoration.', 'Plants are for food and care.', 2],
      ['Which step is the mistake?', 'Step 1: Crops need care.', 'Step 2: Good care gives a good harvest.', 'Step 3: So crops cannot give income.', 'A good harvest can give income.', 2],
      ['Which step is the mistake?', 'Step 1: Trees hold soil in place.', 'Step 2: Cutting them can cause erosion.', 'Step 3: So cutting more trees prevents erosion.', 'Planting trees prevents erosion.', 2],
      ['Which step is the mistake?', 'Step 1: People were put in the garden to take care of it.', 'Step 2: Care includes planting and watering.', 'Step 3: So care means leaving it alone to dry.', 'Care includes watering and planting.', 2],
    ], [null, 'a', 'c']),
  ...T('ru', 'CREATI.USE_OF_NATURAL_RESOURCES.RESOURCES_USE', M('RU_MISUSE', 'RU_EFFECT', 'RU_GOOD'),
    ['Careful use protects resources; misuse harms them.', 'Think of what happens to land and water.'], [
      ['Which is a misuse of water?', 'Pouring waste into the river', 'Washing hands|0', 'Watering crops|0', 'Drinking clean water|0', 'Pouring waste into a river misuses water.'],
      ['Which is an effect of cutting trees without replanting?', 'Soil erosion and drought', 'More rain|1', 'Better soil|1', 'More clean water|1', 'Cutting trees without replanting causes soil erosion and drought.'],
      ['Which is a good use of soil?', 'Planting crops and covering it', 'Leaving it bare|2', 'Burning it|2', 'Ploughing it up and down a slope|2', 'Planting crops and covering soil uses it well.'],
      ['Which is a good use of water?', 'Drinking and farming', 'Pouring oil in the river|0', 'Leaving a tap running|0', 'Washing a car in the river|0', 'Drinking and farming are good uses of water.'],
      ['What does the Bible teach about natural resources?', 'Use them carefully', 'Use them freely, there is plenty|2', 'Ignore them|2', 'Sell them all|2', 'The Bible teaches us to use natural resources carefully.'],
    ], [
      ['A factory pours waste into a river. What may happen?', 'People and fish fall sick', 'The river cleans itself at once|0', 'More fish appear|0', 'Only the factory is harmed|0', 'Waste in the river makes people and fish sick.'],
      ['A farmer plants trees on a slope. Why is this good?', 'It stops soil being washed away', 'It makes the soil bare|1', 'It dries the river|1', 'It removes the rain|1', 'Trees on a slope stop soil being washed away.'],
      ['A tap is left running all day. What is this?', 'Misuse of water', 'Good use of water|0', 'Saving water|0', 'Protecting water|0', 'A tap left running all day misuses water.'],
      ['Cutting trees with no replanting leads to what?', 'Drought and erosion', 'More rainfall|1', 'More fruit|1', 'Cooler weather|1', 'Cutting with no replanting leads to drought and erosion.'],
      ['A family uses river water to farm and keeps the river clean. What is this?', 'Good use of a resource', 'Misuse of a resource|2', 'Wasting a resource|2', 'Harming a resource|2', 'Farming with river water and keeping it clean is good use.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Rivers give people water.', 'Step 2: Pollution makes water unsafe.', 'Step 3: So pouring waste in the river is good use.', 'Polluting a river is misuse.', 2],
      ['Which step is the mistake?', 'Step 1: Trees hold the soil.', 'Step 2: Cutting trees without replanting causes erosion.', 'Step 3: So erosion is good for farms.', 'Erosion harms farms.', 2],
      ['Which step is the mistake?', 'Step 1: Soil grows crops.', 'Step 2: Covered soil stays fertile.', 'Step 3: So bare soil is best.', 'Covered soil stays fertile.', 2],
      ['Which step is the mistake?', 'Step 1: Water is limited.', 'Step 2: We should use it carefully.', 'Step 3: So wasting water is fine.', 'We should not waste water.', 2],
      ['Which step is the mistake?', 'Step 1: The Bible calls us to care for creation.', 'Step 2: Resources are God\'s gifts.', 'Step 3: So we may waste them.', 'We should use them carefully.', 2],
    ], ['c', 'a', 'b']),
  ...T('bf', 'THE_BI.FUNCTIONS_OF_THE_BIBLE.BIBLE_FUNCTIONS', M('BF_STORY_ONLY', 'BF_CHURCH_ONLY', 'BF_SERVICE'),
    ['The Bible teaches, guides and gives hope.', 'Everyone may read the Bible.'], [
      ['What does the Bible do for people?', 'Teaches, guides and gives hope', 'Only tells stories from long ago|0', 'Only lists rules to be obeyed|0', 'Only gives history of kings|0', 'The Bible teaches, guides and gives hope.'],
      ['Who may read the Bible?', 'Everyone who wishes to', 'Only church leaders|1', 'Only old people|1', 'Only teachers|1', 'Everyone who wishes may read the Bible.'],
      ['How do Christians use the Bible?', 'In worship, teaching and service', 'Only on Sundays in church|2', 'Only when they are in trouble|2', 'Only for weddings and funerals|2', 'Christians use the Bible in worship, teaching and service.'],
      ['Which is a use of the Bible in a church service?', 'Reading and teaching from it', 'Only the pastor may hold it|2', 'It is kept closed on the altar|2', 'Only songs are used, not the Bible|2', 'In a service the Bible is read and taught.'],
      ['How does the Bible help a person who is sad?', 'It comforts and gives hope', 'It only tells them to pray harder|0', 'It tells them to hide their sadness|0', 'It is only for happy times|0', 'The Bible comforts the sad and gives hope.'],
    ], [
      ['Wanjiru reads the Bible each morning for guidance. What does this show?', 'The Bible guides daily life', 'The Bible is only for church|0', 'The Bible is only a story book|0', 'The Bible is only for pastors|0', 'Reading for guidance shows the Bible guides daily life.'],
      ['A pastor teaches from the Bible every Sunday. What is the Bible used for?', 'Teaching Christians', 'Decoration|2', 'Only for the choir|2', 'Only for history|2', 'A pastor teaching from the Bible uses it to teach Christians.'],
      ['A friend says the Bible is only for priests. What can you say?', 'Everyone may read it', 'He is right|1', 'Only men may read it|1', 'Only adults may read it|1', 'Everyone may read the Bible.'],
      ['A person feels sad and reads Psalms. What does the Bible give?', 'Comfort and hope', 'Only rules to follow|0', 'Only history|0', 'Only songs for church|0', 'The Psalms comfort the sad and give hope.'],
      ['A youth group uses the Bible to plan a service to the poor. What is this?', 'Christian service', 'Wasting time|2', 'A business|2', 'A sport|2', 'Planning a service to others from the Bible is Christian service.'],
    ], [
      ['Which step is the mistake?', 'Step 1: The Bible teaches about God.', 'Step 2: It guides how to live.', 'Step 3: So it is only a book of old stories.', 'It also guides and gives hope.', 2],
      ['Which step is the mistake?', 'Step 1: The Bible is for all people.', 'Step 2: Anyone may read it.', 'Step 3: So only priests may read it.', 'Everyone may read it.', 2],
      ['Which step is the mistake?', 'Step 1: Christians use the Bible in worship.', 'Step 2: They also use it in teaching.', 'Step 3: So they never use it in service.', 'They also use it in service.', 2],
      ['Which step is the mistake?', 'Step 1: The Bible gives hope.', 'Step 2: It comforts those who are sad.', 'Step 3: So it should be kept away from the sad.', 'It comforts them.', 2],
      ['Which step is the mistake?', 'Step 1: God\'s Word inspires service.', 'Step 2: Christians help the needy.', 'Step 3: So service has nothing to do with the Bible.', 'The Bible inspires service.', 2],
    ], [null, 'a', 'b']),
  ...T('bd', 'THE_BI.DIVISIONS_OF_THE_BIBLE.BIBLE_DIVISIONS', M('BD_NUMBER', 'BD_SORT_OT', 'BD_SORT_NT'),
    ['The Bible has two divisions: the Old and the New Testament.', 'The Old Testament has 39 books, the New has 27.'], [
      ['How many divisions has the Bible?', 'Two: Old and New Testament', 'Three|0', 'Four|0', 'One|0', 'The Bible has two divisions: the Old and the New Testament.'],
      ['In which Testament is Genesis?', 'The Old Testament', 'The New Testament|1', 'The Gospels|1', 'Both|1', 'Genesis is the first book of the Old Testament.'],
      ['In which Testament is Matthew?', 'The New Testament', 'The Old Testament|2', 'The Law|2', 'Both|2', 'Matthew is the first book of the New Testament.'],
      ['How many books are in the Old Testament?', '39', '27|1', '66|1', '12|1', 'The Old Testament has 39 books.'],
      ['How many books are in the New Testament?', '27', '39|2', '66|2', '12|2', 'The New Testament has 27 books.'],
    ], [
      ['A learner opens Psalms. In which Testament is it?', 'The Old Testament', 'The New Testament|1', 'Neither|1', 'Both|1', 'Psalms is in the Old Testament.'],
      ['A learner opens Romans. In which Testament is it?', 'The New Testament', 'The Old Testament|2', 'Neither|2', 'Both|2', 'Romans is in the New Testament.'],
      ['A learner opens Exodus. In which Testament is it?', 'The Old Testament', 'The New Testament|1', 'Neither|1', 'Both|1', 'Exodus is in the Old Testament.'],
      ['A learner opens John. In which Testament is it?', 'The New Testament', 'The Old Testament|2', 'Neither|2', 'Both|2', 'John is in the New Testament.'],
      ['A teacher says the Bible has 66 books in all. How are they divided?', '39 in the Old and 27 in the New', '27 in the Old and 39 in the New|0', '33 in each Testament|0', '60 in the Old and 6 in the New|0', '66 books: 39 in the Old and 27 in the New.'],
    ], [
      ['Which step is the mistake?', 'Step 1: The Bible has two divisions.', 'Step 2: They are the Old and the New Testament.', 'Step 3: So the Bible has three divisions.', 'It has two divisions.', 2],
      ['Which step is the mistake?', 'Step 1: Genesis is the first book.', 'Step 2: It is about the beginning.', 'Step 3: So Genesis is in the New Testament.', 'Genesis is in the Old Testament.', 2],
      ['Which step is the mistake?', 'Step 1: Matthew tells of Jesus.', 'Step 2: Jesus came after the Old Testament times.', 'Step 3: So Matthew is in the Old Testament.', 'Matthew is in the New Testament.', 2],
      ['Which step is the mistake?', 'Step 1: The Old Testament has 39 books.', 'Step 2: The New Testament has 27.', 'Step 3: So the Bible has 70 books in all.', 'The Bible has 66 books.', 2],
      ['Which step is the mistake?', 'Step 1: Romans is a letter.', 'Step 2: It was written by Paul.', 'Step 3: So Romans is in the Old Testament.', 'Romans is in the New Testament.', 2],
    ], [null, 'a', 'b']),
  ...T('bt', 'THE_BI.BIBLE_TRANSLATION.BIBLE_TRANSLATION', M('BT_LANGUAGE', 'BT_WHY', 'BT_EFFECT'),
    ['The New Testament was first written in Greek.', 'Translation lets people read in their own language.'], [
      ['In which language was most of the New Testament first written?', 'Greek', 'Hebrew|0', 'Latin|0', 'Aramaic only|0', 'Most of the New Testament was first written in Greek.'],
      ['Why is the Bible translated?', 'So people can read it in their own language', 'To make it shorter|1', 'To change its message|1', 'So only scholars can read it|1', 'Translation lets people read the Bible in their own language.'],
      ['Which is an effect of translating the Bible into local languages?', 'More people learn to read and study', 'Fewer people read|2', 'People forget their language|2', 'Only pastors can read it|2', 'Translation helps more people learn to read and study.'],
      ['In which language was most of the Old Testament first written?', 'Hebrew', 'Greek|0', 'Latin|0', 'Aramaic only|0', 'Most of the Old Testament was first written in Hebrew.'],
      ['Which is a version of the Bible used today?', 'The Good News Bible', 'The Book of Common Prayer|1', 'The Hymn Book|1', 'The Atlas of Bible lands|1', 'The Good News Bible is a version used today.'],
    ], [
      ['A village receives the Bible in its mother tongue. What is the main benefit?', 'People can read and understand it', 'People stop learning English|1', 'People stop reading altogether|1', 'Only the elders can read it|1', 'A Bible in the mother tongue can be read and understood.'],
      ['A learner asks why there are many Bible versions. What is a good answer?', 'To help people understand in their language', 'Each church has its own message|1', 'To hide the message|1', 'To make the Bible cost more|1', 'Many versions help people understand in their own language.'],
      ['A teacher says the New Testament was first written in Greek. Is this true?', 'Yes', 'No, it was first in Hebrew|0', 'No, it was first in English|0', 'No, it was first in Latin|0', 'The New Testament was first written in Greek.'],
      ['A community learns to read through a translated Bible. What is this effect?', 'Social and educational benefit', 'Loss of language|2', 'Loss of faith|2', 'Loss of culture|2', 'Learning to read through a translated Bible is a social and educational benefit.'],
      ['Who translated the Bible into the local language?', 'Translators who knew both languages', 'People who knew only one language|1', 'Only travellers|1', 'Only chiefs|1', 'Translators who knew both languages did the work.'],
    ], [
      ['Which step is the mistake?', 'Step 1: The New Testament was written long ago.', 'Step 2: Most of it was written in Greek.', 'Step 3: So it was first written in English.', 'It was first written in Greek.', 2],
      ['Which step is the mistake?', 'Step 1: People speak many languages.', 'Step 2: Translation helps them read the Bible.', 'Step 3: So translation makes the Bible harder to read.', 'Translation makes it easier to read.', 2],
      ['Which step is the mistake?', 'Step 1: Translation helps reading.', 'Step 2: Reading builds education.', 'Step 3: So translation reduces learning.', 'Translation helps learning.', 2],
      ['Which step is the mistake?', 'Step 1: The Old Testament was written mostly in Hebrew.', 'Step 2: It was later translated.', 'Step 3: So it was first written in Greek.', 'Most of it was first in Hebrew.', 2],
      ['Which step is the mistake?', 'Step 1: A translation must keep the meaning.', 'Step 2: Translators study both languages.', 'Step 3: So any person may translate without study.', 'Translators study both languages.', 2],
    ], ['c', 'a', 'b']),
];
