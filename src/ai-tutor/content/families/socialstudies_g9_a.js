// ============================================================================
// SOCIAL STUDIES GRADE 9, A (9 skills): pathways, pre-career support, community service steps, Stone Age practices, indigenous knowledge,
// poverty, population structure, peace, healthy relationships. Written offline from the KICD design through the curriculum map. Every
// wrong answer names the library misconception it reveals. All stay reviewed:false until a Social Studies teacher signs them off.
// ============================================================================
import { T } from './socialstudies_g9_lib.js';

const M = (...s) => s.map(x => `M_SS9_${x}`);
const PC = 'SOCIAL.PATHWAY_CHOICES.', PS = 'SOCIAL.PRE_CAREER_SUPPORT_SYSTE.', CS = 'COMMUN.COMMUNITY_SERVICE_LEARNI.';
const SA = 'PEOPLE.SOCIO_ECONOMIC_PRACTICES.', IK = 'PEOPLE.INDIGENOUS_KNOWLEDGE_SYS.', PO = 'PEOPLE.POVERTY_REDUCTION.', PP = 'PEOPLE.POPULATION_STRUCTURE.', PE = 'PEOPLE.PEACEFUL_CONFLICT_RESOLU.', HR = 'PEOPLE.HEALTHY_RELATIONSHIPS.';

export const FAMILIES = [
  ...T('pw', 'SOCIAL.PATHWAY_CHOICES.PATHWAYS', M('PW_NUMBER', 'PW_FACTOR', 'PW_NAME'),
    ['There are three pathways: STEM, Social Sciences, and Arts and Sports Science.', 'Choose by interests, abilities and career goals.'], [
      ['How many senior school pathways are there?', 'Three', 'Two: sciences and arts|0', 'Four, one for each term|0', 'One for every subject|0', 'Senior school has three pathways: STEM, Social Sciences, and Arts and Sports Science.'],
      ['Which should guide a learner\'s choice of pathway?', 'Her interests, abilities and goals', 'Only where her friends are going|1', 'Only what her neighbour chose|1', 'Only the pathway with the most learners|1', 'A pathway is chosen by the learner\'s interests, abilities and career goals.'],
      ['Which pathway includes law, history and languages?', 'Social Sciences', 'STEM|2', 'Arts and Sports Science|2', 'Technical and Engineering|2', 'Law, history and languages are in the Social Sciences pathway.'],
      ['Which pathway includes sports and the arts?', 'Arts and Sports Science', 'STEM|2', 'Social Sciences|2', 'Humanities and Languages|2', 'Sports and the arts are in the Arts and Sports Science pathway.'],
      ['Which pathway covers science, technology, engineering and mathematics?', 'STEM', 'Social Sciences|2', 'Arts and Sports Science|2', 'Business Studies|2', 'Science, technology, engineering and mathematics make up STEM.'],
    ], [
      ['Achieng likes science and mathematics and wants to be an engineer. Which pathway suits her interest?', 'STEM', 'Arts and Sports Science|1', 'Social Sciences|1', 'Whichever her friends choose|1', 'Science, mathematics and engineering point to STEM.'],
      ['Wekesa loves football and music and wants a career in sport. Which pathway suits his interest?', 'Arts and Sports Science', 'STEM|1', 'Social Sciences|1', 'Whichever his friends choose|1', 'Football, music and a sports career point to Arts and Sports Science.'],
      ['Njeri enjoys history, languages and law. Which pathway suits her interest?', 'Social Sciences', 'STEM|1', 'Arts and Sports Science|1', 'Whichever her friends choose|1', 'History, languages and law are in Social Sciences.'],
      ['A learner says she will choose the pathway her friends choose. What is a better way?', 'Choose by her interests and abilities', 'Copy her friends completely|1', 'Choose the pathway with the shortest name|1', 'Choose the one her best friend\'s parents like|1', 'Her own interests and abilities, not her friends\', should guide the choice.'],
      ['Before choosing, a learner talks to a parent and a teacher. Why is this useful?', 'They help her weigh her interests and abilities', 'They can choose for her without asking|1', 'Only her friends\' advice matters|1', 'Teachers are not allowed to advise|1', 'A parent and a teacher who know her help her weigh her interests and abilities.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Senior school has pathways.', 'Step 2: There are three of them.', 'Step 3: So there are only two pathways.', 'There are three pathways.', 0],
      ['Which step is the mistake?', 'Step 1: A pathway shapes future subjects.', 'Step 2: Interests and abilities matter.', 'Step 3: So we choose the same pathway as our friends.', 'We choose by interests, abilities and goals.', 1],
      ['Which step is the mistake?', 'Step 1: Social Sciences is a pathway.', 'Step 2: STEM is a pathway.', 'Step 3: So Trade and market only is a pathway.', 'The three pathways are STEM, Social Sciences, and Arts and Sports Science.', 2],
      ['Which step is the mistake?', 'Step 1: Counsellors help learners choose.', 'Step 2: Parents also advise.', 'Step 3: So a learner should ask nobody.', 'A learner can consult parents, teachers and counsellors.', 2],
      ['Which step is the mistake?', 'Step 1: Career goals matter in choosing.', 'Step 2: Performance matters too.', 'Step 3: So interests do not matter at all.', 'Interests matter too.', 2],
    ], [null, 'a', 'b']),
  ...T('pc', 'SOCIAL.PRE_CAREER_SUPPORT_SYSTE.PRE_CAREER', M('PC_SUPPORT', 'PC_MAP', 'PC_ONLY'),
    ['Counsellors, teachers, parents and mentors support careers.', 'Mapping links interests and abilities to careers.'], [
      ['Which is a pre-career support system?', 'A school counsellor', 'A rumour about which jobs pay most|0', 'A friend\'s guess|0', 'An online advert|0', 'A school counsellor is a pre-career support system.'],
      ['What does pre-career mapping do?', 'Links interests and abilities to careers', 'Fixes one job for the whole of her life|1', 'Chooses her school for her|1', 'Shows only the best-paid jobs|1', 'Pre-career mapping links a learner\'s interests and abilities to careers.'],
      ['Who can advise a learner on careers?', 'Parents, teachers, counsellors and mentors', 'Only the parents of the learner|2', 'Only the class teacher|2', 'Only people with the same job|2', 'Parents, teachers, counsellors and mentors can all advise.'],
      ['Which is a pre-career activity at school?', 'A career talk by a visitor', 'A long holiday from classes|0', 'A football match|0', 'A clean-up day|0', 'A career talk by a visitor shows real jobs to learners.'],
      ['Why is pre-career mapping useful?', 'It helps a learner plan her growth', 'It fixes her career for ever|1', 'It chooses her friends|1', 'It replaces her school work|1', 'Mapping helps a learner plan how to grow towards a career.'],
    ], [
      ['A learner meets the school counsellor to talk about careers. What is the counsellor?', 'A support system', 'A barrier to careers|0', 'A rumour about careers|0', 'A cost of careers|0', 'A counsellor supports learners in choosing careers.'],
      ['A learner lists her interests and abilities and links them to jobs. What is this?', 'Pre-career mapping', 'Copying a friend\'s plan|1', 'Choosing by luck|1', 'Career guessing|1', 'Linking interests and abilities to jobs is pre-career mapping.'],
      ['A professional visits school to talk about her job. How does this help learners?', 'It shows real careers and how to reach them', 'It tells them to choose her job|0', 'It is only for the best learners|0', 'It shows that only one job is good|0', 'A visiting professional shows real careers and the path to them.'],
      ['A learner says only parents can advise on careers. What can you say?', 'Teachers, counsellors and mentors can also advise', 'She is right, only the parents can advise|2', 'Nobody at all can advise on careers|2', 'Only her friends can advise on careers|2', 'Teachers, counsellors and mentors can advise too, not only parents.'],
      ['A learner hopes to study medicine, which costs a lot. Which support might help pay for it?', 'A bursary or a scholarship', 'A school trip|0', 'A career talk only|0', 'A part-time hobby|0', 'A bursary or a scholarship helps pay for a course.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Counsellors give guidance.', 'Step 2: Teachers also guide.', 'Step 3: So a rumour is a pre-career support system.', 'A counsellor is a support system.', 0],
      ['Which step is the mistake?', 'Step 1: Mapping lists interests and abilities.', 'Step 2: It links them to careers.', 'Step 3: So it fixes a job for life.', 'It helps plan, but does not fix a job.', 2],
      ['Which step is the mistake?', 'Step 1: Many people can guide a learner.', 'Step 2: They include parents and teachers.', 'Step 3: So only parents can advise.', 'Many people can advise.', 2],
      ['Which step is the mistake?', 'Step 1: Career talks show real jobs.', 'Step 2: Learners ask questions.', 'Step 3: So career talks are not useful.', 'Career talks are useful.', 2],
      ['Which step is the mistake?', 'Step 1: Mapping supports growth.', 'Step 2: It looks ahead.', 'Step 3: So it ends learning.', 'It supports learning.', 2],
    ], [null, 'a', 'd']),
  ...T('cs', 'COMMUN.COMMUNITY_SERVICE_LEARNI.CSL_STEPS', M('CS_ORDER', 'CS_PLAN', 'CS_REPORT'),
    ['Identify, design, plan, implement, then report.', 'The report comes last.'], [
      ['What is the first step in a community service project?', 'Identify the problem', 'Write the report|0', 'Plan the budget|0', 'Carry out the work|0', 'A project begins by identifying the problem.'],
      ['What comes before implementing a project?', 'Planning', 'Writing the report|1', 'Holding a party|1', 'Identifying a new problem|1', 'Planning comes before implementing: who does what and when.'],
      ['What comes last in a community service project?', 'Writing the report', 'Identifying the problem|2', 'Planning|2', 'Designing the solution|2', 'The report comes last, after the work is done.'],
      ['How can a learner identify a community problem?', 'By observing and asking people', 'By guessing what it might be|0', 'By choosing any problem at random|0', 'By asking only the teacher|0', 'Observing and asking people shows what the problem is.'],
      ['What is designing a solution?', 'Thinking up a way to solve the problem', 'Writing the final report|1', 'Counting the money|1', 'Doing the work|1', 'Designing a solution is thinking up a way to solve the problem.'],
    ], [
      ['A class notices rubbish piling up near their school. What should they do first?', 'Identify it as the problem', 'Write the final report|0', 'Plan who will carry the rubbish|0', 'Write the report|0', 'Noticing the rubbish pile is identifying the problem.'],
      ['The class has a solution and now writes who will do what and when. What step is this?', 'Planning', 'Reporting|1', 'Implementing|1', 'Identifying the problem|1', 'Writing who does what and when is planning.'],
      ['After the clean-up, the class writes what they did. What step is this?', 'Reporting', 'Planning|2', 'Implementing|2', 'Designing|2', 'Writing what they did after the clean-up is reporting.'],
      ['The class decides to dig a pit and sort the rubbish. What step is this?', 'Designing a solution', 'Writing a report|1', 'Planning|1', 'Implementing|1', 'Choosing a pit and sorting is designing a solution.'],
      ['Which list is in the right order?', 'Identify, design, plan, implement, report', 'Report, plan, design, identify, implement|0', 'Plan, report, identify, design, implement|0', 'Implement, report, plan, design, identify|0', 'Identify, design, plan, implement, report is the order.'],
    ], [
      ['Which step is the mistake?', 'Step 1: A project starts with a problem.', 'Step 2: The class identifies it.', 'Step 3: So the first step is writing the report.', 'The first step is identifying the problem.', 2],
      ['Which step is the mistake?', 'Step 1: A solution is designed.', 'Step 2: A plan follows.', 'Step 3: So we implement before planning.', 'We plan before implementing.', 2],
      ['Which step is the mistake?', 'Step 1: The work is done.', 'Step 2: The class reflects.', 'Step 3: So the report is written first.', 'The report is written last.', 2],
      ['Which step is the mistake?', 'Step 1: Problems are found by observing.', 'Step 2: People can also be asked.', 'Step 3: So we do not need to look.', 'We observe and ask.', 2],
      ['Which step is the mistake?', 'Step 1: A solution should be realistic.', 'Step 2: It uses what the community has.', 'Step 3: So it should ignore the community.', 'It should involve the community.', 2],
    ], ['c', 'a', 'b']),
  ...T('sa', 'PEOPLE.SOCIO_ECONOMIC_PRACTICES.STONE_AGE', M('SA_FARM', 'SA_TOOL', 'SA_SITE'),
    ['Early humans hunted and gathered and made stone tools.', 'Olduvai Gorge and Olorgesailie are famous sites.'], [
      ['How did early Stone Age humans get food?', 'By hunting and gathering', 'By farming crops|0', 'By keeping cattle|0', 'By trading with farmers|0', 'Early Stone Age people hunted animals and gathered wild food.'],
      ['What were Stone Age tools made of?', 'Stone', 'Iron|1', 'Copper|1', 'Bronze|1', 'Stone Age tools were made of stone.'],
      ['Which is a Stone Age site in East Africa?', 'Olduvai Gorge', 'Fort Jesus|2', 'Great Zimbabwe|2', 'Lamu Old Town|2', 'Olduvai Gorge in Tanzania is a famous Stone Age site.'],
      ['Where did early humans often live?', 'In caves and rock shelters', 'In stone houses in towns|0', 'In mud-walled villages|0', 'In ships on the sea|0', 'Early humans sheltered in caves and rock shelters.'],
      ['Which tool was made by early humans?', 'A hand axe', 'An iron hoe|1', 'A metal spear|1', 'A copper knife|1', 'A hand axe was a Stone Age tool.'],
    ], [
      ['Early humans followed animals and picked wild fruit. What way of life was this?', 'Hunting and gathering', 'Farming|0', 'Herding|0', 'Trading|0', 'Following animals and picking wild fruit is hunting and gathering.'],
      ['An archaeologist finds a sharp chopper of stone. What age is it likely from?', 'The Stone Age', 'The Iron Age|1', 'The Bronze Age|1', 'The modern age|1', 'A stone chopper comes from the Stone Age.'],
      ['A scientist visits Olorgesailie in Kenya. What will she study there?', 'Stone Age tools', 'Iron Age smelting|2', 'Old coins|2', 'Ancient forts|2', 'Olorgesailie is a Stone Age site where many hand axes were found.'],
      ['A family of early humans shelters from rain in a cave. Why?', 'Caves gave protection from weather and animals', 'They had learnt to build houses|0', 'Caves were near their farms|0', 'Caves were holy places only|0', 'Caves protected early humans from weather and wild animals.'],
      ['Later Stone Age people used small stone tools called microliths. Why?', 'They were sharp and could be fixed to handles', 'They were heavy and blunt|1', 'They were made of iron|1', 'They were easier to farm with|1', 'Small sharp microliths could be fixed to handles to make arrows and spears.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Early humans lived long ago.', 'Step 2: They hunted animals and gathered fruit.', 'Step 3: So they grew crops on big farms.', 'They hunted and gathered.', 2],
      ['Which step is the mistake?', 'Step 1: The Stone Age is named after stone.', 'Step 2: Tools were of stone.', 'Step 3: So Stone Age tools were of iron.', 'Tools were of stone.', 2],
      ['Which step is the mistake?', 'Step 1: Olduvai Gorge is in Tanzania.', 'Step 2: It has early human remains.', 'Step 3: So it is a medieval fort.', 'It is a Stone Age site.', 2],
      ['Which step is the mistake?', 'Step 1: Early humans needed shelter.', 'Step 2: Caves gave shelter.', 'Step 3: So they built tall brick houses.', 'They used caves and rock shelters.', 2],
      ['Which step is the mistake?', 'Step 1: Early humans learned to use fire.', 'Step 2: Fire gave warmth and protection.', 'Step 3: So fire was never used.', 'Fire was used.', 2],
    ], [null, 'a', 'b']),
  ...T('ik', 'PEOPLE.INDIGENOUS_KNOWLEDGE_SYS.INDIGENOUS_KNOWLEDGE', M('IK_WRITTEN', 'IK_TYPE', 'IK_USE'),
    ['Indigenous knowledge was passed on by word of mouth.', 'It includes herbal medicine, proverbs and farming skills.'], [
      ['How was indigenous knowledge mainly passed on?', 'By word of mouth', 'By printed books|0', 'By letters|0', 'By school textbooks|0', 'Indigenous knowledge was passed on by word of mouth from elders.'],
      ['Which is an indigenous knowledge system?', 'Herbal medicine', 'A computer game|1', 'A mobile app|1', 'A hospital X-ray|1', 'Herbal medicine is an indigenous knowledge system.'],
      ['What was indigenous knowledge used for?', 'Sustaining life', 'Only for stories|2', 'Only for decoration|2', 'Only for play|2', 'Indigenous knowledge helped people sustain life: food, health and shelter.'],
      ['Which is an example of oral literature?', 'A proverb', 'A newspaper report|1', 'A printed map|1', 'A text message|1', 'A proverb is oral literature.'],
      ['Who often taught indigenous knowledge?', 'Elders', 'Schoolbooks|0', 'Newspapers|0', 'Strangers online|0', 'Elders often taught indigenous knowledge.'],
    ], [
      ['Grandmother tells stories and proverbs to the children at night. How is she passing on knowledge?', 'By word of mouth', 'By printed books|0', 'By writing letters|0', 'By the radio|0', 'Telling stories and proverbs aloud passes knowledge by word of mouth.'],
      ['A healer uses plants to treat fever. Which knowledge system is this?', 'Herbal medicine', 'Modern surgery|1', 'Weather forecasting|1', 'Mobile banking|1', 'Treating fever with plants is herbal medicine.'],
      ['Farmers read the clouds to know when it will rain. What is this knowledge used for?', 'Planning farm work and sustaining life', 'Only for telling stories|2', 'Only for decoration|2', 'Nothing useful|2', 'Reading the clouds helped farmers plan and sustain life.'],
      ['A learner says indigenous knowledge is useless today. What can you say?', 'It still helps us in many ways', 'She is right, books replaced it|2', 'Only old people use it|2', 'It is never used today|2', 'Indigenous knowledge still helps us, for example in farming and herbal medicine.'],
      ['A community uses a proverb to teach honesty. What is this?', 'Oral literature', 'A school rule|1', 'A text message|1', 'A newspaper story|1', 'A proverb that teaches honesty is oral literature.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Elders knew many things.', 'Step 2: They taught the young.', 'Step 3: So they used only printed books.', 'They taught by word of mouth.', 2],
      ['Which step is the mistake?', 'Step 1: Herbal medicine uses plants.', 'Step 2: It is passed down.', 'Step 3: So it is a computer game.', 'It is an indigenous knowledge system.', 2],
      ['Which step is the mistake?', 'Step 1: Indigenous knowledge helped people live.', 'Step 2: It guided farming and health.', 'Step 3: So it had no use.', 'It helped sustain life.', 2],
      ['Which step is the mistake?', 'Step 1: Proverbs carry advice.', 'Step 2: They are spoken.', 'Step 3: So proverbs are printed forms.', 'Proverbs are oral literature.', 2],
      ['Which step is the mistake?', 'Step 1: We can use old and new knowledge.', 'Step 2: Each helps decisions.', 'Step 3: So indigenous knowledge must be thrown away.', 'We can use both.', 2],
    ], [null, 'a', 'b']),
  ...T('po', 'PEOPLE.POVERTY_REDUCTION.POVERTY', M('PO_CAUSE', 'PO_OVER', 'PO_GOV'),
    ['Unemployment, corruption, drought and conflict cause poverty.', 'Overuse of resources can leave them empty.'], [
      ['Which is a cause of poverty?', 'Unemployment', 'High employment|0', 'Good harvests|0', 'Fair wages|0', 'Unemployment means no income, so it causes poverty.'],
      ['What can overexploiting resources lead to?', 'Empty resources and poverty', 'Endless wealth for everyone|1', 'Resources that grow back faster|1', 'More jobs for ever|1', 'Using resources faster than they renew empties them, and poverty follows.'],
      ['Which can lead to poverty?', 'Corruption', 'Good governance|2', 'Honest leaders|2', 'Fair laws|2', 'Corruption takes money from services, so poverty grows.'],
      ['Which is a cause of poverty in Africa?', 'Drought and famine', 'Plentiful rain|0', 'Peace|0', 'Cheap food for all|0', 'Drought and famine destroy food and income.'],
      ['Which is overexploitation of a resource?', 'Cutting trees faster than they grow', 'Planting a tree for each one cut|1', 'Using only what is needed|1', 'Saving water|1', 'Cutting trees faster than they grow overexploits the forest.'],
    ], [
      ['Many young people in a town cannot find work. What does this cause?', 'Poverty', 'Wealth|0', 'Cheaper food|0', 'Less crime|0', 'No work means no income, so poverty follows.'],
      ['A river is emptied of fish because of too much fishing. What is the result?', 'Fewer fish and less income', 'More fish next year|1', 'Cheaper fish for ever|1', 'More jobs for fishers|1', 'Overfishing empties the river, so fishers earn less.'],
      ['Officials steal money meant for schools. What may follow?', 'More poverty', 'Better schools|2', 'More money for all|2', 'No effect on learners|2', 'Stolen school money means poorer services and more poverty.'],
      ['Drought destroys a farmer\'s crops. What may follow?', 'Hunger and poverty', 'A big harvest|0', 'More money|0', 'Better soil at once|0', 'A failed harvest leaves the farmer with no food or income to sell.'],
      ['A conflict forces families to leave their homes. What may follow?', 'Loss of property and poverty', 'More wealth|0', 'Better schools|0', 'No change in their lives|0', 'Families who flee conflict lose property and income.'],
    ], [
      ['Which step is the mistake?', 'Step 1: People need jobs to earn.', 'Step 2: Unemployment means no earnings.', 'Step 3: So unemployment reduces poverty.', 'Unemployment causes poverty.', 2],
      ['Which step is the mistake?', 'Step 1: Resources are limited.', 'Step 2: Overuse empties them.', 'Step 3: So overuse brings endless wealth.', 'Overuse can bring poverty.', 2],
      ['Which step is the mistake?', 'Step 1: Public money is for services.', 'Step 2: Corruption steals it.', 'Step 3: So corruption helps reduce poverty.', 'Corruption increases poverty.', 2],
      ['Which step is the mistake?', 'Step 1: Drought kills crops.', 'Step 2: Farmers lose income.', 'Step 3: So drought makes people richer.', 'Drought can cause poverty.', 2],
      ['Which step is the mistake?', 'Step 1: Education helps people earn.', 'Step 2: Low education limits jobs.', 'Step 3: So low education reduces poverty.', 'Low education can cause poverty.', 2],
    ], [null, 'a', 'b']),
  ...T('pp', 'PEOPLE.POPULATION_STRUCTURE.POPULATION', M('PP_SOURCE', 'PP_BASE', 'PP_GERMANY'),
    ['The census counts the population.', 'A developing country has a wide base; a developed one has a narrower base.'], [
      ['Which is a source of population data?', 'The census', 'A rumour|0', 'A weather report|0', 'A bus timetable|0', 'A census counts everyone in the country.'],
      ['What shape has a developing country\'s pyramid, such as Kenya\'s?', 'A wide base', 'A narrow base|1', 'A wide top and a narrow base|1', 'Straight sides like a column|1', 'A developing country like Kenya has many children, so a wide base.'],
      ['What shape has a developed country\'s pyramid, such as Germany\'s?', 'A narrower base', 'A very wide base|2', 'A wide triangle like Kenya\'s|2', 'A wide top and no base|2', 'A developed country like Germany has fewer children, so a narrower base.'],
      ['What does a wide base on a pyramid show?', 'Many children', 'Many old people|1', 'Few children|1', 'Many adults of working age|1', 'A wide base shows many children.'],
      ['Which also records population facts?', 'Registration of births and deaths', 'A football score|0', 'A rain gauge|0', 'A price list|0', 'Registration of births and deaths also records population facts.'],
    ], [
      ['A government counts everyone in the country every ten years. What is this?', 'A census', 'A survey of one town|0', 'A rainfall record|0', 'A school register|0', 'Counting everyone every ten years is a census.'],
      ['A country has many children and few old people. What shape is its pyramid?', 'A wide base', 'A narrow base|1', 'A wide top|1', 'Straight sides like a column|1', 'Many children and few old people give a wide base.'],
      ['A country has many old people and fewer children. What is its pyramid like?', 'A narrower base', 'A very wide base|2', 'A narrow top and a wide base|2', 'A wide triangle|2', 'Many old people and fewer children give a narrower base.'],
      ['Why do governments need population data?', 'To plan schools, health and resources', 'To plan the weather|0', 'To count only voters|0', 'To plan sports only|0', 'Population data helps plan schools, health and resources.'],
      ['Which two countries are used to compare population structure?', 'Kenya and Germany', 'Kenya and Uganda only|1', 'Egypt and Ghana only|2', 'Chad and Niger only|2', 'Kenya (wide base) and Germany (narrower base) are compared.'],
    ], [
      ['Which step is the mistake?', 'Step 1: A census counts people.', 'Step 2: It gives population data.', 'Step 3: So a rumour is a good source.', 'The census is a source.', 2],
      ['Which step is the mistake?', 'Step 1: Kenya has many children.', 'Step 2: Many children make a wide base.', 'Step 3: So Kenya\'s pyramid has a narrow base.', 'Kenya\'s pyramid has a wide base.', 2],
      ['Which step is the mistake?', 'Step 1: Germany has fewer births.', 'Step 2: It has many older people.', 'Step 3: So its pyramid has a very wide base.', 'Its base is narrower.', 2],
      ['Which step is the mistake?', 'Step 1: A pyramid shows age and sex.', 'Step 2: Bars show how many people.', 'Step 3: So a pyramid shows rainfall.', 'A pyramid shows age and sex.', 2],
      ['Which step is the mistake?', 'Step 1: Births and deaths are registered.', 'Step 2: This gives population data.', 'Step 3: So it is not a source.', 'It is a source.', 2],
    ], [null, 'a', 'b']),
  ...T('pe', 'PEOPLE.PEACEFUL_CONFLICT_RESOLU.PEACE', M('PE_INNER', 'PE_BARRIER', 'PE_EQ'),
    ['Inner peace is calm within a person.', 'Prejudice and mistrust are barriers to resolving conflict.'], [
      ['What is inner peace?', 'Calmness within a person', 'Peace among nations|0', 'A treaty between parties|0', 'Peace in the community|0', 'Inner peace is calm within a person.'],
      ['Which is a barrier to conflict resolution?', 'Prejudice', 'Listening|1', 'Honesty|1', 'Respect|1', 'Prejudice stops people listening, so it is a barrier.'],
      ['What does emotional intelligence help with?', 'Managing emotions', 'Hiding all feelings|2', 'Winning arguments|2', 'Never feeling angry|2', 'Emotional intelligence helps a person manage emotions.'],
      ['Which is a type of peace?', 'Peace in the community', 'A war in the town|0', 'A long quarrel|0', 'Silence after a fight|0', 'Peace in the community is a type of peace.'],
      ['Which helps to resolve a quarrel?', 'Talking calmly and listening', 'Shouting loudly|2', 'Walking away in anger|2', 'Telling others about it|2', 'Talking calmly and listening resolve a quarrel.'],
    ], [
      ['A learner stays calm and thinks before she reacts. What is she showing?', 'Emotional intelligence', 'Anger|2', 'Prejudice|2', 'Mistrust|2', 'Staying calm and thinking first is emotional intelligence.'],
      ['Two groups refuse to listen to each other because of old suspicion. What is this?', 'A barrier to conflict resolution', 'A way to resolve conflict|1', 'A kind of peace|1', 'A friendship|1', 'Old suspicion that stops listening is a barrier.'],
      ['A person feels calm and content within herself. What kind of peace is this?', 'Inner peace', 'National peace|0', 'World peace|0', 'Community peace|0', 'Calm and content within herself is inner peace.'],
      ['Neighbours talk and agree on a boundary. What kind of peace is this?', 'Community peace', 'Inner peace|0', 'National peace|0', 'A truce only|0', 'Neighbours agreeing peacefully is community peace.'],
      ['A learner is very angry. What can she do to manage it?', 'Breathe, calm down and then talk', 'Shout to let it out|2', 'Keep it in and never speak|2', 'Get back at the person|2', 'Calming down first and then talking manages anger.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Inner peace is calm within.', 'Step 2: It is about the person.', 'Step 3: So inner peace is peace among nations.', 'Inner peace is calm within a person.', 2],
      ['Which step is the mistake?', 'Step 1: Prejudice judges before knowing.', 'Step 2: It blocks listening.', 'Step 3: So prejudice helps resolve conflict.', 'Prejudice is a barrier.', 2],
      ['Which step is the mistake?', 'Step 1: Emotional intelligence manages feelings.', 'Step 2: It helps with anger.', 'Step 3: So it fuels anger.', 'It helps manage anger.', 2],
      ['Which step is the mistake?', 'Step 1: Peace has types.', 'Step 2: One is community peace.', 'Step 3: So peace is only between countries.', 'Peace also exists in the community.', 2],
      ['Which step is the mistake?', 'Step 1: Listening helps resolve conflict.', 'Step 2: Calm talk helps.', 'Step 3: So shouting helps.', 'Calm talk helps.', 2],
    ], [null, 'a', 'b']),
  ...T('rl', 'PEOPLE.HEALTHY_RELATIONSHIPS.RELATIONSHIPS', M('RL_WAY', 'RL_BARRIER', 'RL_FORGIVE'),
    ['Respect, trust and forgiveness sustain relationships.', 'Jealousy and gossip are barriers.'], [
      ['Which sustains a healthy relationship?', 'Respect', 'Gossip|0', 'Jealousy|0', 'Insults|0', 'Respect sustains a healthy relationship.'],
      ['Which is a barrier to a healthy relationship?', 'Jealousy', 'Trust|1', 'Honesty|1', 'Kindness|1', 'Jealousy is a barrier to a healthy relationship.'],
      ['What does forgiveness do?', 'Heals the relationship', 'Ends the friendship|2', 'Means the wrong did not matter|2', 'Hides the truth|2', 'Forgiveness heals a relationship.'],
      ['Which helps friends understand each other?', 'Honest talk and listening', 'Secret rumours|0', 'Keeping silent|0', 'Agreeing to everything|0', 'Honest talk and listening help friends understand each other.'],
      ['Which is a barrier to harmony?', 'Gossip', 'Sharing|1', 'Listening|1', 'Kindness|1', 'Gossip is a barrier to harmony.'],
    ], [
      ['Two friends listen to each other and show respect. What are they doing?', 'Sustaining a healthy relationship', 'Breaking up the friendship|0', 'Gossiping|0', 'Avoiding each other|0', 'Listening and respect sustain a relationship.'],
      ['A girl is jealous of her friend\'s marks and avoids her. What is this?', 'A barrier to a healthy relationship', 'A way to sustain a friendship|1', 'A form of trust|1', 'A form of honest talk|1', 'Jealousy that makes her avoid her friend is a barrier.'],
      ['Wanjiru forgives her friend who said sorry. What is the effect?', 'The friendship is healed', 'The friendship ends|2', 'They forget it ever happened|2', 'The truth is hidden|2', 'Forgiveness heals the friendship.'],
      ['Someone spreads gossip about a classmate. What may happen?', 'Trust is damaged', 'Friendship grows|1', 'Harmony grows|1', 'Nothing at all|1', 'Gossip damages trust.'],
      ['A learner is pressured by peers to do wrong. What is a good response?', 'Say no politely and stay true to herself', 'Give in to keep the friends|0', 'Pressure other learners as well|0', 'Do it once and stop|0', 'Saying no politely keeps her true to herself.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Relationships need care.', 'Step 2: Respect sustains them.', 'Step 3: So gossip sustains them.', 'Respect sustains them.', 2],
      ['Which step is the mistake?', 'Step 1: Jealousy hurts friendships.', 'Step 2: It causes mistrust.', 'Step 3: So jealousy is a way to sustain a friendship.', 'Jealousy is a barrier.', 2],
      ['Which step is the mistake?', 'Step 1: People sometimes hurt each other.', 'Step 2: Forgiveness can heal.', 'Step 3: So forgiveness ends the friendship.', 'Forgiveness heals.', 2],
      ['Which step is the mistake?', 'Step 1: Honest talk builds trust.', 'Step 2: Listening shows respect.', 'Step 3: So we should never talk to friends.', 'We should talk and listen.', 2],
      ['Which step is the mistake?', 'Step 1: Peer pressure is a barrier.', 'Step 2: We can resist it.', 'Step 3: So we must always give in.', 'We can say no.', 2],
    ], [null, 'a', 'b']),
];
