// ============================================================================
// GRADE 1 CHRISTIAN RELIGIOUS EDUCATION, PART A: Creation (I am special, my family, plants and animals) and the Holy Bible
// (handling the Bible, its two parts, Joseph and his brothers, living well with siblings, Elijah and the chariot of fire).
// Written offline on 19 Nov 2026 from the curriculum map, from the Good News Bible passages the KICD design names (Genesis
// 1:27, Genesis 1:11, 24, Genesis 37, 2 Kings 2:1, 11-12). The Good News Bible calls Joseph's coat "a long robe with full
// sleeves"; the questions say "a special robe" and never ask its colours. Children are six: the shortest questions, three
// options, read aloud. Every family stays reviewed:false until a CRE teacher signs it off (cre_g1_signed.js).
// ============================================================================
import { C, w, F } from './cre_g1_lib.js';

const SA = 'CREATI.SELF_AWARENESS.';
const MF = 'CREATI.MY_FAMILY.';
const PA = 'CREATI.CREATION_OF_PLANTS_AND_A.';
const WG = 'THE_HO.THE_WORD_OF_GOD.';
const JO = 'THE_HO.BIBLE_STORY_JOSEPH_AND_H.';
const EL = 'THE_HO.BIBLE_STORY_THE_CHARIOT_.';
const un = w('M_C1_UNI_'), fa = w('M_C1_FAM_'), pa = w('M_C1_PA_'), hb = w('M_C1_HB_'), bp = w('M_C1_BP_'), jo = w('M_C1_JOS_'), sb = w('M_C1_SIB_'), el = w('M_C1_ELI_');

export const FAMILIES = [
  // ---------------------------------------------------------------- I AM SPECIAL
  F('unique.me', `${SA}UNIQUE_ME`, 'direct', 1, 'God made me special', ['God made each child special and knows each name.', 'God made people male and female (Genesis 1:27).'], [
    C('Are twins exactly the same person?', 'No, each one is special', 'God made each twin different.', un('Yes, the same', 'SAME'), un('Yes, one person', 'SAME')),
    C('Does God know your name?', 'Yes', 'God knows each child by name.', un('No, I am too small', 'GOD_FORGETS'), un('No, only big people', 'GOD_FORGETS')),
    C('Who made you?', 'God', 'God made every child.', un('The hospital', 'MADE_BY'), un('A shop', 'MADE_BY')),
    C('A girl wears trousers. Is she still a girl?', 'Yes', 'Clothes do not change who God made us.', un('No, she is a boy now', 'GENDER_CLOTHES'), un('No, trousers make boys', 'GENDER_CLOTHES')),
    C('How did God make people, says Genesis 1:27?', 'Male and female', 'God created them male and female.', un('All the same', 'SAME'), un('In a shop', 'MADE_BY')),
  ], 'a'),
  F('unique.story', `${SA}UNIQUE_ME`, 'word', 2, 'every child is special', ['Think about who made the child.', 'God knows and loves each one.'], [
    C('Wanjiru and Wambui look alike. Wanjiru loves singing and Wambui loves running. What does this show?', 'God made each one special', 'Even twins are different.', un('They are one person', 'SAME'), un('They are exactly the same', 'SAME')),
    C('Baby Amani is very small. Does God know his name?', 'Yes, God knows him', 'God knows every child by name.', un('No, he is too small', 'GOD_FORGETS'), un('No, God forgets babies', 'GOD_FORGETS')),
    C('Kip says his baby sister came from the hospital shop. Who made her?', 'God', 'God makes every baby.', un('The hospital', 'MADE_BY'), un('The doctor made her', 'MADE_BY')),
    C('Neema cut her hair short. A friend says she is a boy now. What is true?', 'She is a girl', 'Short hair does not change who God made.', un('She is a boy', 'GENDER_CLOTHES'), un('She can choose by her hair', 'GENDER_CLOTHES')),
    C('Juma is a boy. Who made him a boy?', 'God', 'God made people male and female.', un('His shorts', 'GENDER_CLOTHES'), un('The hospital', 'MADE_BY')),
  ], 'b'),

  // ---------------------------------------------------------------- MY FAMILY
  F('family.who', `${MF}FAMILY_G1`, 'direct', 1, 'family members and shared items', ['A family is the people who love and care for you.', 'We share food and chairs, not a toothbrush.'], [
    C('Who is in your family?', 'Mother, father, brothers and sisters', 'A family is people who care for us.', fa('The dog and the cat', 'PETS'), fa('Only Mum and Dad', 'TWO_ONLY')),
    C('Which item does a family share?', 'Food', 'Families share food.', fa('A toothbrush', 'TOOTHBRUSH'), fa('Nothing', 'SHARE_NONE')),
    C('Is a grandmother family?', 'Yes', 'Grandparents are family too.', fa('No, only Mum and Dad', 'TWO_ONLY'), fa('No, only pets', 'PETS')),
    C('Should a family share a toothbrush?', 'No, never', 'Each person has a toothbrush.', fa('Yes, it is kind', 'TOOTHBRUSH'), fa('Yes, families share all', 'TOOTHBRUSH')),
    C('Should you share your chair at home?', 'Yes, chairs are shared', 'Families share chairs.', fa('No, never share', 'SHARE_NONE'), fa('No, it is mine', 'SHARE_NONE')),
  ], 'a'),
  F('family.story', `${MF}FAMILY_G1`, 'word', 2, 'my family at home', ['Name the people, not the pets.', 'Share common things, keep personal ones.'], [
    C('Kamau lists his family: Mum, Dad and his dog. Who should he add instead of the dog?', 'His brother and sister', 'Family members are people.', fa('The cat', 'PETS'), fa('The cow', 'PETS')),
    C('Achieng lives with her grandmother. Does she have a family?', 'Yes, her grandmother', 'A guardian who cares for us is family.', fa('No, only Mum and Dad count', 'TWO_ONLY'), fa('No, she needs two parents', 'TWO_ONLY')),
    C('Otieno\'s brother wants to use his toothbrush. What should Otieno say?', 'No, use your own', 'Toothbrushes are never shared.', fa('Yes, we share', 'TOOTHBRUSH'), fa('Yes, he is my brother', 'TOOTHBRUSH')),
    C('Mama gives the children one plate of chapati. What should they do?', 'Share it', 'Families share food.', fa('Keep it for one child', 'SHARE_NONE'), fa('Share nothing', 'SHARE_NONE')),
    C('Zawadi wants to name five things her family shares. Which one fits?', 'The water', 'Families share water.', fa('Her toothbrush', 'TOOTHBRUSH'), fa('Her dog is a person', 'PETS')),
  ], 'c'),

  // ---------------------------------------------------------------- PLANTS AND ANIMALS
  F('creation.name', `${PA}PLANTS_ANIMALS_G1`, 'direct', 1, 'plant or animal', ['God made the plants and the animals.', 'Fish and birds are animals. Grass and flowers are plants.'], [
    C('Who made the plants and animals?', 'God', 'Genesis 1 says God made them.', pa('The farmer', 'FARMER_MADE'), pa('People', 'FARMER_MADE')),
    C('Is a tree a plant or an animal?', 'A plant', 'A tree is alive, and it is a plant.', pa('An animal', 'TREE_ANIMAL'), pa('An animal, it is alive', 'TREE_ANIMAL')),
    C('Is a fish an animal?', 'Yes', 'Fish are animals God made.', pa('No', 'FISH_NOT'), pa('No, it swims', 'FISH_NOT')),
    C('Is grass a plant?', 'Yes', 'Grass is a plant.', pa('No', 'FLOWER_NOT'), pa('No, it is too small', 'FLOWER_NOT')),
    C('Which one is an animal?', 'A bird', 'Birds are animals.', pa('A flower', 'FLOWER_NOT'), pa('A tree', 'TREE_ANIMAL')),
  ]),
  F('creation.story', `${PA}PLANTS_ANIMALS_G1`, 'word', 2, 'God\'s creation around us', ['Ask: is it a plant or an animal?', 'God made both.'], [
    C('Grandpa grows maize on his farm. Who first made the maize plant?', 'God', 'God made the plants.', pa('Grandpa', 'FARMER_MADE'), pa('The shop', 'FARMER_MADE')),
    C('Kioko says the mango tree is an animal because it grows. What is it?', 'A plant', 'Trees are plants.', pa('An animal', 'TREE_ANIMAL'), pa('Neither', 'TREE_ANIMAL')),
    C('Wanjiku sees birds and fish at the lake. Are they animals?', 'Yes, both', 'Birds and fish are animals.', pa('No, neither', 'FISH_NOT'), pa('Only the birds', 'FISH_NOT')),
    C('Mumbi picks flowers. Her friend says flowers are not plants. What is true?', 'Flowers are plants', 'Flowers are plants God made.', pa('Flowers are not plants', 'FLOWER_NOT'), pa('Only trees are plants', 'FLOWER_NOT')),
    C('Baraka sees cows and grass in the field. Which is the plant?', 'The grass', 'Grass is a plant. Cows are animals.', pa('The cows', 'TREE_ANIMAL'), pa('Neither', 'FLOWER_NOT')),
  ]),

  // ---------------------------------------------------------------- HANDLING THE BIBLE
  F('bible.handle', `${WG}HANDLE_BIBLE`, 'direct', 1, 'how we handle the Bible', ['Clean hands, gentle pages, a safe place.', 'Never throw, sit on or draw in the Bible.'], [
    C('How should your hands be when you hold the Bible?', 'Clean', 'We hold the Bible with clean hands.', hb('Dirty is fine', 'DIRTY_HANDS'), hb('Muddy is fine', 'DIRTY_HANDS')),
    C('Can you draw pictures in the Bible?', 'No', 'We do not write or draw in the Bible.', hb('Yes', 'DRAW'), hb('Yes, nice ones', 'DRAW')),
    C('Where should the Bible be kept?', 'In a clean, safe place', 'Keep the Bible safe and clean.', hb('On the floor', 'FLOOR'), hb('Under a chair as a seat', 'FLOOR')),
    C('A friend asks for your Bible. How do you give it?', 'Hand it gently', 'We never throw the Bible.', hb('Throw it to her', 'THROW'), hb('Toss it across', 'THROW')),
    C('Which is a good way to handle the Bible?', 'Open it gently', 'We open the Bible gently.', hb('Sit on it', 'FLOOR'), hb('Draw in it', 'DRAW')),
  ], 'a'),
  F('bible.handlestory', `${WG}HANDLE_BIBLE`, 'word', 2, 'respecting God\'s word', ['The Bible is God\'s word, so we handle it with care.', 'Think: clean, gentle, safe.'], [
    C('Juma comes from playing in mud and picks up the Bible. What should he do first?', 'Wash his hands', 'Clean hands for the Bible.', hb('Nothing', 'DIRTY_HANDS'), hb('Wipe mud on it', 'DIRTY_HANDS')),
    C('Akinyi wants to colour a picture in her Bible. What should she do?', 'Colour in a drawing book', 'We do not draw in the Bible.', hb('Colour in the Bible', 'DRAW'), hb('Write her name all over it', 'DRAW')),
    C('Kevin puts his Bible on the floor and sits on it. Is that right?', 'No, keep it on a table', 'The Bible is not a seat.', hb('Yes, it is a good seat', 'FLOOR'), hb('Yes, the floor is fine', 'FLOOR')),
    C('In Sunday school, Lisa throws her Bible to a friend. What should she do?', 'Hand it gently', 'We never throw the Bible.', hb('Throw it harder', 'THROW'), hb('Toss it, it is fun', 'THROW')),
    C('Mama covers the family Bible. Why?', 'To keep it clean and safe', 'Covering the Bible shows care.', hb('It does not matter', 'FLOOR'), hb('So she can draw on it', 'DRAW')),
  ], 'a'),

  // ---------------------------------------------------------------- THE TWO PARTS OF THE BIBLE
  F('bible.parts', `${WG}BIBLE_PARTS`, 'direct', 1, 'the two parts', ['The Old Testament and the New Testament.', 'Matthew and Mark come first in the New Testament.'], [
    C('How many parts does the Bible have?', 'Two', 'The Old Testament and the New Testament.', bp('Many, one for each story', 'THREE'), bp('Three', 'THREE')),
    C('What are the two parts called?', 'Old Testament and New Testament', 'These are the two divisions.', bp('The old book and the new book', 'NAMES'), bp('The red book and blue book', 'NAMES')),
    C('What is the first book of the New Testament?', 'Matthew', 'The New Testament begins with Matthew.', bp('Genesis', 'GENESIS'), bp('Mark', 'ORDER')),
    C('What is the second book of the New Testament?', 'Mark', 'Matthew first, then Mark.', bp('Matthew', 'ORDER'), bp('Genesis', 'GENESIS')),
    C('Which are the first two books of the New Testament?', 'Matthew and Mark', 'Matthew, then Mark.', bp('Mark and Matthew', 'ORDER'), bp('Genesis and Exodus', 'GENESIS')),
  ], 'b'),
  F('bible.partsstory', `${WG}BIBLE_PARTS`, 'word', 2, 'finding the New Testament', ['The Bible is one book with two parts.', 'The New Testament starts with Matthew.'], [
    C('Kip thinks the Old and New Testaments were bought at different shops. What are they?', 'Two parts of one Bible', 'The Bible has two parts.', bp('Two books bought apart', 'NAMES'), bp('An old book and a new book', 'NAMES')),
    C('Wanza opens to the New Testament. She sees Genesis first. Is she in the right part?', 'No, Matthew starts the New Testament', 'Genesis starts the Old Testament.', bp('Yes, Genesis is first', 'GENESIS'), bp('Yes, any book is first', 'GENESIS')),
    C('Ali says the Bible has a part for every story. How many parts are there?', 'Two', 'The Bible has only two parts.', bp('Many', 'THREE'), bp('One for each story', 'THREE')),
    C('Faith says Mark comes before Matthew. Which comes first?', 'Matthew', 'Matthew comes first, then Mark.', bp('Mark', 'ORDER'), bp('Luke', 'ORDER')),
    C('Moraa\'s Sunday school teacher points to the start of the New Testament. Moraa reads the first two names...', 'Matthew and Mark', 'Matthew and Mark come first.', bp('Genesis and Exodus', 'GENESIS'), bp('Mark and Matthew', 'ORDER')),
  ], 'c'),

  // ---------------------------------------------------------------- JOSEPH AND HIS BROTHERS
  F('joseph.facts', `${JO}JOSEPH`, 'direct', 1, 'what happened to Joseph', ['Genesis 37.', 'Jacob gave Joseph a special robe. The brothers were jealous.'], [
    C('Who got a special robe from Jacob?', 'Only Joseph', 'Jacob gave the robe to Joseph.', jo('All the brothers', 'GIFT_BROTHERS'), jo('Every son', 'GIFT_BROTHERS')),
    C('How did the brothers feel about Joseph\'s robe?', 'Jealous', 'They were jealous and hated him.', jo('Happy for him', 'HAPPY'), jo('Glad', 'HAPPY')),
    C('What did Joseph dream about?', 'Sheaves of wheat bowing to his', 'He dreamt his brothers\' sheaves bowed to his.', jo('His robe', 'DREAM'), jo('A new coat', 'DREAM')),
    C('What did the brothers do to Joseph?', 'Sold him to traders', 'They sold him to traders going to Egypt.', jo('Gave him a party', 'HAPPY'), jo('Gave him robes', 'GIFT_BROTHERS')),
    C('Did a wild animal really kill Joseph?', 'No, the brothers lied', 'They told their father a lie.', jo('Yes', 'KILLED'), jo('Yes, a lion did', 'KILLED')),
  ], 'a'),
  F('joseph.story', `${JO}JOSEPH`, 'word', 2, 'telling Joseph\'s story', ['Get the robe, the dream and the lie right.', 'Jealousy led to a wrong act.'], [
    C('In Kamau\'s play, all the brothers wear special robes. What should change?', 'Only Joseph wears one', 'Only Joseph got the robe.', jo('Nothing', 'GIFT_BROTHERS'), jo('Give everyone two', 'GIFT_BROTHERS')),
    C('Wanjiru says the brothers clapped for Joseph. What did they really feel?', 'Jealous', 'They were jealous of Joseph.', jo('Happy', 'HAPPY'), jo('Proud of him', 'HAPPY')),
    C('Otieno thinks Joseph dreamt about his robe. What was the dream?', 'Sheaves of wheat bowing', 'He dreamt of sheaves bowing to his.', jo('His robe', 'DREAM'), jo('A big house', 'DREAM')),
    C('Neema thinks a lion ate Joseph. What really happened?', 'He was sold to traders', 'The brothers lied about a wild animal.', jo('A lion ate him', 'KILLED'), jo('A bear ate him', 'KILLED')),
    C('What did the brothers tell their father?', 'A lie about a wild animal', 'They said a wild animal killed Joseph.', jo('The truth', 'KILLED'), jo('That they were happy', 'HAPPY')),
  ], 'a'),

  // ---------------------------------------------------------------- BROTHERS AND SISTERS
  F('siblings.how', `${JO}SIBLINGS`, 'direct', 1, 'treating siblings well', ['Share, help, play together and say sorry.', 'Love, sharing, forgiveness and respect help us live in peace.'], [
    C('Your brother takes your toy. What should you do?', 'Ask him kindly to give it back', 'Hitting is never right.', sb('Hit him', 'FIGHT'), sb('Kick him', 'FIGHT')),
    C('Which helps a family live in peace?', 'Love', 'Love helps families live in peace.', sb('Money', 'VALUE_MONEY'), sb('New toys', 'VALUE_MONEY')),
    C('Your sister gets new shoes. How should you feel?', 'Happy for her', 'Joseph\'s brothers were jealous. We should be happy for others.', sb('Angry and jealous', 'JEALOUS'), sb('Cross with her', 'JEALOUS')),
    C('Who should say sorry after a fight?', 'Whoever did wrong', 'Sorry is for anyone who did wrong, big or small.', sb('Only the youngest', 'SORRY'), sb('Only the little one', 'SORRY')),
    C('Which is a value for peace at home?', 'Forgiveness', 'Forgiveness helps us live in peace.', sb('Toys', 'VALUE_MONEY'), sb('Being jealous', 'JEALOUS')),
  ], 'b'),
  F('siblings.story', `${JO}SIBLINGS`, 'word', 2, 'living in peace', ['Do not be like Joseph\'s jealous brothers.', 'Share, forgive and say sorry.'], [
    C('Kioko\'s sister grabs his ball. He wants to hit her. What should he do?', 'Tell Mama and stay calm', 'Hitting is wrong.', sb('Hit her', 'FIGHT'), sb('Push her down', 'FIGHT')),
    C('Baby brother gets a new toy. Achieng feels jealous. What is better?', 'Be happy for him', 'Jealousy hurts the family.', sb('Stay angry', 'JEALOUS'), sb('Take the toy', 'JEALOUS')),
    C('Otieno, the big brother, broke Zuri\'s doll. Who should say sorry?', 'Otieno', 'Whoever does wrong says sorry.', sb('Zuri, she is younger', 'SORRY'), sb('Nobody', 'SORRY')),
    C('Wambui thinks a rich family never quarrels. What really keeps a family at peace?', 'Love and sharing', 'Love and sharing bring peace.', sb('Money', 'VALUE_MONEY'), sb('Toys', 'VALUE_MONEY')),
    C('Kip and his brother both want the last mandazi. What should they do?', 'Share it', 'Sharing brings peace.', sb('Fight for it', 'FIGHT'), sb('Be jealous', 'JEALOUS')),
  ], 'c'),

  // ---------------------------------------------------------------- ELIJAH AND THE CHARIOT OF FIRE
  F('elijah.facts', `${EL}ELIJAH_CHARIOT`, 'direct', 1, 'what happened to Elijah', ['2 Kings 2:11.', 'A chariot of fire came and Elijah went up in a whirlwind.'], [
    C('How did Elijah go to heaven?', 'In a whirlwind', 'Elijah was taken up by a whirlwind.', el('He died and was buried', 'DIED'), el('He walked there', 'DIED')),
    C('What is a chariot?', 'A cart pulled by horses', 'A chariot is pulled by horses.', el('A car', 'CAR'), el('A lorry', 'CAR')),
    C('Who was with Elijah?', 'Elisha', 'Elijah and Elisha walked together.', el('Nobody, he was alone', 'ALONE'), el('No one at all', 'ALONE')),
    C('How can a child have a good friendship with God?', 'Pray and obey', 'We pray, read the Bible and obey.', el('Ask God for toys only', 'GOOD_REL'), el('Only ask for things', 'GOOD_REL')),
    C('What came between Elijah and Elisha?', 'A chariot of fire', 'A chariot of fire with horses of fire.', el('A big lorry', 'CAR'), el('Nothing, Elijah was alone', 'ALONE')),
  ], 'a'),
  F('elijah.story', `${EL}ELIJAH_CHARIOT`, 'word', 2, 'Elijah and being close to God', ['Elijah was close to God.', 'We grow close to God by prayer and obedience.'], [
    C('Juma draws Elijah riding in a car. What should he draw?', 'Horses of fire and a chariot', 'A chariot is pulled by horses.', el('A fast red car', 'CAR'), el('A big matatu', 'CAR')),
    C('Wanjiru says Elijah died and was buried. What does the Bible say?', 'He went up in a whirlwind', 'Elijah was taken up to heaven.', el('He was buried', 'DIED'), el('He fell asleep', 'DIED')),
    C('Kip thinks Elijah was alone when it happened. Who saw it?', 'Elisha', 'Elisha saw it and cried out.', el('Nobody', 'ALONE'), el('He was alone', 'ALONE')),
    C('Neema says being God\'s friend means getting sweets from God. What is true?', 'Praying and obeying', 'We love God by praying and obeying.', el('Getting sweets', 'GOOD_REL'), el('Getting toys', 'GOOD_REL')),
    C('Which helps Amina be close to God?', 'Praying every day', 'Prayer and learning God\'s word help.', el('Only asking for gifts', 'GOOD_REL'), el('Riding in a car', 'CAR')),
  ], 'b'),
];
