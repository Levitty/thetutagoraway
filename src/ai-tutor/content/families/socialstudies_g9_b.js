// ============================================================================
// SOCIAL STUDIES GRADE 9, B (9 skills): topographical maps, internal land-forming processes, multi-purpose river projects, environmental
// degradation, world heritage sites, making Kenya's Constitution, civic engagement, the Bill of Rights, cultural globalisation. Written offline.
// Every wrong answer names the library misconception it reveals. All stay reviewed:false until a Social Studies teacher signs them off.
// ============================================================================
import { T } from './socialstudies_g9_lib.js';

const M = (...s) => s.map(x => `M_SS9_${x}`);
const TM = 'NATURA.TOPOGRAPHICAL_MAPS.', LF = 'NATURA.INTERNAL_LAND_FORMING_PR.', RP = 'NATURA.MULTI_PURPOSE_RIVER_PROJ.', EM = 'NATURA.MANAGEMENT_AND_CONSERVAT.', WH = 'NATURA.WORLD_HERITAGE_SITES_IN_.';
const CK = 'POLITI.THE_CONSTITUTION_OF_KENY.', CE = 'POLITI.CIVIC_ENGAGEMENT_IN_GOVE.', BR = 'POLITI.KENYA_S_BILL_OF_RIGHTS.', CG = 'POLITI.CULTURAL_GLOBALISATION.';

export const FAMILIES = [
  ...T('tm', 'NATURA.TOPOGRAPHICAL_MAPS.TOPO_MAPS', M('TM_CONTOUR', 'TM_SECTION', 'TM_HUMAN'),
    ['Contour lines show the height of the land.', 'A cross-section shows the shape of the land along a line.'], [
      ['What do contour lines show?', 'The height of the land', 'The roads of a town|0', 'The names of farms|0', 'The rainfall of a place|0', 'Contour lines join places of the same height.'],
      ['What does a cross-section show?', 'The shape of the land along a line', 'The map\'s title|1', 'The height of one point only|1', 'The colours of the soil|1', 'A cross-section shows the shape of the land along a line.'],
      ['Which is a human feature shown on a map?', 'A railway', 'A river|2', 'A hill|2', 'A lake|2', 'A railway is built by people, so it is a human feature.'],
      ['Which is a human feature shown on a map?', 'A settlement', 'A valley|2', 'A waterfall|2', 'A swamp|2', 'A settlement is a human feature.'],
      ['Which is a physical feature shown on a map?', 'A river', 'A road|2', 'A school|2', 'A market|2', 'A river is a physical feature.'],
    ], [
      ['Lines close together on a topographical map show what kind of slope?', 'A steep slope', 'A gentle slope|0', 'Flat land|0', 'A lake|0', 'Contours close together show a steep slope.'],
      ['A learner draws the shape of the land along a line on a map. What is this?', 'A cross-section', 'A plan|1', 'A title|1', 'A scale|1', 'The shape of the land along a line is a cross-section.'],
      ['A map shows a road, a railway and a market. What do these show?', 'Human activities', 'Physical features|2', 'Weather|2', 'Rock types|2', 'Roads, railways and markets show human activities.'],
      ['A learner makes a map twice as big as the original. What is this called?', 'Enlargement', 'Reduction|1', 'A cross-section|1', 'A contour|1', 'Making a map bigger is enlargement.'],
      ['A learner copies a map to half its size. What is this called?', 'Reduction', 'Enlargement|1', 'A cross-section|1', 'A contour|1', 'Making a map smaller is reduction.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Contours join places of equal height.', 'Step 2: They show relief.', 'Step 3: So contour lines show roads.', 'Contour lines show height.', 2],
      ['Which step is the mistake?', 'Step 1: A cross-section is drawn along a line.', 'Step 2: It shows the shape of the land.', 'Step 3: So it shows the map\'s title.', 'It shows the shape of the land.', 2],
      ['Which step is the mistake?', 'Step 1: People build railways.', 'Step 2: Railways are human features.', 'Step 3: So a railway is a physical feature.', 'A railway is a human feature.', 2],
      ['Which step is the mistake?', 'Step 1: Close contours show steep land.', 'Step 2: Wide contours show gentle land.', 'Step 3: So close contours show flat land.', 'Close contours show a steep slope.', 2],
      ['Which step is the mistake?', 'Step 1: To enlarge a map we change its scale.', 'Step 2: The new map is bigger.', 'Step 3: So enlarging makes it smaller.', 'Enlarging makes it bigger.', 2],
    ], [null, 'a', 'c']),
  ...T('lf', 'NATURA.INTERNAL_LAND_FORMING_PR.LAND_FORMING', M('LF_TENSION', 'LF_RIFT', 'LF_EFFECT'),
    ['Tensional forces pull apart; compressional forces push together.', 'Faulting makes rift valleys and brings earthquakes.'], [
      ['Which force pulls the crust apart?', 'Tensional force', 'Compressional force|0', 'Wind force|0', 'Water force|0', 'Tensional forces pull the crust apart.'],
      ['Which feature is made by faulting?', 'A rift valley', 'A fold mountain|1', 'A delta|1', 'A sand dune|1', 'Faulting makes rift valleys.'],
      ['Which can faulting bring?', 'Earthquakes and hot springs', 'Fold mountains only|2', 'Sand dunes|2', 'Deltas|2', 'Faulting can bring earthquakes and hot springs.'],
      ['Which force pushes the crust together?', 'Compressional force', 'Tensional force|0', 'Wind force|0', 'Water force|0', 'Compressional forces push the crust together.'],
      ['Where does the Great Rift Valley run in Kenya?', 'From north to south across the country', 'East to west along the equator|1', 'Only along the coast|1', 'Only around Lake Victoria|1', 'The Great Rift Valley runs north to south across Kenya.'],
    ], [
      ['A crack opens as two blocks of the crust move apart. Which force acts?', 'Tensional force', 'Compressional force|0', 'Wind force|0', 'Water force|0', 'Blocks moving apart show tensional force.'],
      ['A block between two faults sinks and forms a long valley. What is it?', 'A rift valley', 'A fold mountain|1', 'A delta|1', 'A lagoon|1', 'A block sinking between faults forms a rift valley.'],
      ['A region near a fault has frequent earthquakes and hot springs. What causes this?', 'Faulting', 'Folding|2', 'Heavy rainfall|2', 'Wind|2', 'Faulting brings earthquakes and hot springs.'],
      ['Crust is pushed together and folds. Which force acts?', 'Compressional force', 'Tensional force|0', 'Wind force|0', 'Water force|0', 'Pushing together that folds the crust is compressional force.'],
      ['Which lake in Kenya lies in the Great Rift Valley?', 'Lake Nakuru', 'Lake Victoria|1', 'Lake Turkana\'s delta in Ethiopia|1', 'Lake Albert|1', 'Lake Nakuru lies in the Rift Valley.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Forces move the crust.', 'Step 2: Tensional forces pull it apart.', 'Step 3: So tensional forces push it together.', 'Compressional forces push it together.', 2],
      ['Which step is the mistake?', 'Step 1: Faulting breaks the crust.', 'Step 2: Blocks move up or down.', 'Step 3: So faulting makes deltas.', 'Faulting makes rift valleys.', 2],
      ['Which step is the mistake?', 'Step 1: Faulting moves large blocks.', 'Step 2: It can cause earthquakes.', 'Step 3: So faulting has no effects.', 'Faulting has effects such as earthquakes.', 2],
      ['Which step is the mistake?', 'Step 1: Compressional forces squeeze rock.', 'Step 2: Rocks fold or fault.', 'Step 3: So they pull rock apart.', 'They push rock together.', 2],
      ['Which step is the mistake?', 'Step 1: The Great Rift Valley crosses Kenya.', 'Step 2: It formed by faulting.', 'Step 3: So it formed by river deposits.', 'It formed by faulting.', 2],
    ], ['a', 'd', 'c']),
  ...T('rv', 'NATURA.MULTI_PURPOSE_RIVER_PROJ.RIVER_PROJECTS', M('RV_RIVER', 'RV_USE', 'RV_CHALLENGE'),
    ['Aswan High Dam is on the Nile; Kariba is on the Zambezi.', 'Dams give electricity, water and flood control.'], [
      ['On which river is the Aswan High Dam?', 'The Nile', 'The Zambezi|0', 'The Congo|0', 'The Niger|0', 'The Aswan High Dam is on the Nile in Egypt.'],
      ['Which is a use of a multi-purpose dam?', 'Producing electricity', 'Causing drought|1', 'Making the river dirty|1', 'Drying the farms|1', 'A multi-purpose dam produces electricity and also stores water.'],
      ['Which is a challenge of a big dam?', 'Displacing people', 'Cheap power|2', 'Water for irrigation|2', 'Flood control|2', 'Building a big dam can displace people from their land.'],
      ['On which river is the Kariba Dam?', 'The Zambezi', 'The Nile|0', 'The Tana|0', 'The Volta|0', 'The Kariba Dam is on the Zambezi.'],
      ['On which river are the Seven Forks dams in Kenya?', 'The Tana', 'The Nile|0', 'The Zambezi|0', 'The Athi|0', 'The Seven Forks dams are on the Tana.'],
    ], [
      ['A dam on the Nile in Egypt gives electricity and water for irrigation. Which dam is it?', 'The Aswan High Dam', 'The Kariba Dam|0', 'The Akosombo Dam|0', 'The Seven Forks|0', 'The dam on the Nile in Egypt is the Aswan High Dam.'],
      ['A dam controls floods and also waters farms. What do we call such a project?', 'A multi-purpose project', 'A one-use project|1', 'An irrigation scheme only|1', 'A power project only|1', 'A dam with several uses is a multi-purpose project.'],
      ['Villages are flooded and families must move when a dam is built. What is this?', 'A challenge of dams', 'A benefit of dams|2', 'A kind of irrigation|2', 'Flood control|2', 'Moving families from flooded land is a challenge of dams.'],
      ['Fishing on a new dam lake gives families food and income. What is this?', 'An economic benefit', 'A challenge|1', 'A cost|1', 'Silting|1', 'Fishing income on the dam lake is an economic benefit.'],
      ['Soil washed down the river fills the dam over time. What is this problem?', 'Silting', 'Irrigation|2', 'Displacement|2', 'Flooding|2', 'Soil filling the dam over time is silting.'],
    ], [
      ['Which step is the mistake?', 'Step 1: The Nile flows through Egypt.', 'Step 2: A big dam is built on it.', 'Step 3: So the Aswan High Dam is on the Zambezi.', 'The Aswan High Dam is on the Nile.', 2],
      ['Which step is the mistake?', 'Step 1: A dam holds water.', 'Step 2: It can drive turbines.', 'Step 3: So a dam causes drought and no electricity.', 'A dam gives electricity.', 2],
      ['Which step is the mistake?', 'Step 1: Dams are costly.', 'Step 2: People may lose their homes.', 'Step 3: So dams have no challenges.', 'Dams have challenges.', 2],
      ['Which step is the mistake?', 'Step 1: Kariba is a big dam.', 'Step 2: It is on a great river.', 'Step 3: So Kariba is on the Nile.', 'Kariba is on the Zambezi.', 2],
      ['Which step is the mistake?', 'Step 1: Dams store water.', 'Step 2: Stored water is used for irrigation.', 'Step 3: So dams cannot help farming.', 'Dams help farming.', 2],
    ], ['a', 'd', 'c']),
  ...T('ed', 'NATURA.MANAGEMENT_AND_CONSERVAT.ENV_DEGRADATION', M('ED_CAUSE', 'ED_EFFECT', 'ED_ANSWER'),
    ['Deforestation and pollution degrade the environment.', 'Planting trees and terracing conserve it.'], [
      ['Which causes environmental degradation?', 'Deforestation', 'Planting trees|0', 'Terracing the land|0', 'Recycling waste|0', 'Cutting forests (deforestation) degrades the environment.'],
      ['Which is an effect of environmental degradation?', 'Soil erosion', 'Better soil|1', 'More clean water|1', 'More wildlife|1', 'Degradation leaves bare land that is washed away: soil erosion.'],
      ['Which helps to conserve the environment?', 'Terracing and afforestation', 'Clearing bushes for farms|2', 'Grazing more cattle|2', 'Ploughing up and down the slope|2', 'Terraces and new trees hold the soil.'],
      ['Which is a cause of land degradation?', 'Overgrazing', 'Planting grass|0', 'Mulching|0', 'Contour farming|0', 'Too many animals strip the grass: overgrazing.'],
      ['Which is a way of managing waste?', 'Recycling', 'Burning plastic|2', 'Dumping in rivers|2', 'Throwing it by the roadside|2', 'Recycling turns waste into new things.'],
    ], [
      ['A hillside has lost its trees and soil is washed away. What caused the problem?', 'Deforestation', 'Afforestation|0', 'Terracing|0', 'Heavy rain alone|0', 'Losing the trees left the soil bare: deforestation.'],
      ['A river is brown with soil after heavy rain on bare land. What is this an effect of?', 'Soil erosion', 'Good farming|1', 'Fertile soil|1', 'Afforestation|1', 'Brown water after rain on bare land shows soil erosion.'],
      ['A village plants trees and builds terraces. What is this?', 'Conserving the environment', 'Degrading the environment|2', 'Wasting land|2', 'Overgrazing|2', 'Planting trees and terracing conserve the environment.'],
      ['Too many cattle graze on a small field until it is bare. What is this called?', 'Overgrazing', 'Afforestation|0', 'Terracing|0', 'Rotational grazing|0', 'Too many cattle on a small field is overgrazing.'],
      ['A school sorts plastic and sends it for recycling. What does this do?', 'Reduces pollution', 'Causes pollution|2', 'Wastes plastic|2', 'Harms the soil|2', 'Recycling plastic reduces pollution.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Trees hold soil.', 'Step 2: Cutting them exposes soil.', 'Step 3: So deforestation protects the environment.', 'Deforestation degrades the environment.', 2],
      ['Which step is the mistake?', 'Step 1: Bare land is washed by rain.', 'Step 2: Soil is carried away.', 'Step 3: So erosion improves the soil.', 'Erosion harms the soil.', 2],
      ['Which step is the mistake?', 'Step 1: Terraces slow water.', 'Step 2: Trees hold soil.', 'Step 3: So burning forests conserves land.', 'Planting trees and terracing conserve land.', 2],
      ['Which step is the mistake?', 'Step 1: Grass protects the soil.', 'Step 2: Too many animals eat all the grass.', 'Step 3: So overgrazing protects the land.', 'Overgrazing degrades land.', 2],
      ['Which step is the mistake?', 'Step 1: Plastic does not rot.', 'Step 2: Recycling reuses it.', 'Step 3: So burning plastic is the best way.', 'Recycling is better.', 2],
    ], ['a', 'b', 'c']),
  ...T('wh', 'NATURA.WORLD_HERITAGE_SITES_IN_.HERITAGE_SITES', M('HS_LAMU', 'HS_PYRAMIDS', 'HS_WHY'),
    ['Lamu Old Town and Fort Jesus are in Kenya; the Pyramids of Giza are in Egypt.', 'Heritage sites keep culture and history.'], [
      ['In which country is Lamu Old Town?', 'Kenya', 'Tanzania|0', 'Egypt|0', 'Oman|0', 'Lamu Old Town is on the Kenyan coast.'],
      ['In which country are the Pyramids of Giza?', 'Egypt', 'Kenya|1', 'Sudan|1', 'Ethiopia|1', 'The Pyramids of Giza are in Egypt.'],
      ['Why are heritage sites kept?', 'For culture, history and tourism', 'Only to make money|2', 'Only for the government|2', 'Only for foreigners|2', 'Heritage sites keep culture and history and draw tourists.'],
      ['In which country is the Serengeti?', 'Tanzania', 'Kenya|2', 'Uganda|2', 'Rwanda|2', 'The Serengeti is in Tanzania.'],
      ['In which country is Great Zimbabwe?', 'Zimbabwe', 'Kenya|2', 'Zambia|2', 'South Africa|2', 'Great Zimbabwe is in Zimbabwe.'],
    ], [
      ['Tourists walk the old streets of Lamu Old Town. Which country are they in?', 'Kenya', 'Tanzania|0', 'Egypt|0', 'Oman|0', 'Lamu Old Town is in Kenya.'],
      ['Visitors admire the Great Pyramids. Which country are they in?', 'Egypt', 'Sudan|1', 'Ethiopia|1', 'Kenya|1', 'The Great Pyramids are in Egypt.'],
      ['A guide says the fort teaches about the past. Why is it kept?', 'To preserve history and culture', 'To earn money only|2', 'To house soldiers|2', 'Because it is new|2', 'The fort is kept to preserve history and culture.'],
      ['Fort Jesus in Mombasa is a World Heritage site. In which country is it?', 'Kenya', 'Tanzania|0', 'Oman|0', 'Portugal|0', 'Fort Jesus in Mombasa is in Kenya.'],
      ['A World Heritage site brings visitors who spend money. What does this show?', 'Heritage sites support tourism', 'Heritage sites have no value|2', 'Tourism harms all sites|2', 'Only foreigners benefit|2', 'Visitors who spend money show heritage supports tourism.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Lamu Old Town is an old Swahili town.', 'Step 2: It is on the Kenyan coast.', 'Step 3: So it is in Tanzania.', 'It is in Kenya.', 2],
      ['Which step is the mistake?', 'Step 1: The Pyramids are very old.', 'Step 2: They are near Cairo.', 'Step 3: So they are in Kenya.', 'They are in Egypt.', 2],
      ['Which step is the mistake?', 'Step 1: Heritage sites keep the past.', 'Step 2: They draw tourists.', 'Step 3: So they have no value.', 'They keep culture and history.', 2],
      ['Which step is the mistake?', 'Step 1: The Serengeti has migrating animals.', 'Step 2: It is a World Heritage site.', 'Step 3: So it is in Egypt.', 'It is in Tanzania.', 2],
      ['Which step is the mistake?', 'Step 1: Heritage sites need care.', 'Step 2: Communities can protect them.', 'Step 3: So nobody should protect them.', 'We should conserve them.', 2],
    ], [null, 'a', 'b']),
  ...T('ck', 'POLITI.THE_CONSTITUTION_OF_KENY.CONSTITUTION_MAKING', M('CM_ORDER', 'CM_PARLIAMENT', 'CM_YEAR'),
    ['Views were collected first, and the Constitution was promulgated in 2010.', 'Parliament debates and approves the draft.'], [
      ['Which stage comes first in making the Constitution?', 'Collecting views', 'The referendum|0', 'The promulgation|0', 'Debating the draft|0', 'Collecting citizens\' views comes first.'],
      ['What does Parliament do with the draft?', 'Debates and approves it', 'Writes the first views|1', 'Signs it into law|1', 'Votes on it in a referendum|1', 'Parliament debates the draft and approves it.'],
      ['In which year was Kenya\'s current Constitution promulgated?', '2010', '2002|2', '1963|2', '2013|2', 'Kenya\'s current Constitution was promulgated in 2010.'],
      ['What is a referendum?', 'A vote by citizens on a proposal', 'A meeting of ministers|0', 'A court case|0', 'A general election|0', 'A referendum is a vote by citizens on a proposal.'],
      ['What is promulgation?', 'Officially putting a law into force', 'Drafting a law|1', 'Collecting views|1', 'Debating the draft|1', 'Promulgation officially puts the Constitution into force.'],
    ], [
      ['Teams travel the country to hear what citizens want in the new Constitution. What stage is this?', 'Collecting views', 'Referendum|0', 'Promulgation|0', 'Drafting|0', 'Hearing citizens\' wishes is collecting views.'],
      ['MPs discuss the draft and vote on it. What are they doing?', 'Debating and approving it', 'Collecting views|1', 'Promulgating it|1', 'Holding a referendum|1', 'MPs debate and approve the draft.'],
      ['Citizens vote yes or no on the draft in 2010. What is this?', 'A referendum', 'A general election|2', 'A census|2', 'A by-election|2', 'Citizens voting on the draft is a referendum.'],
      ['The President signs the new Constitution at a public ceremony in 2010. What is this?', 'Promulgation', 'Collecting views|2', 'A referendum|2', 'A debate|2', 'Signing it into force in public is promulgation.'],
      ['Which role can a citizen play in making a Constitution?', 'Give views and vote in the referendum', 'Only MPs can take part|0', 'Only lawyers can take part|0', 'Only the President decides|0', 'Citizens give views and vote in the referendum.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Citizens gave their views.', 'Step 2: A draft was written.', 'Step 3: So the referendum came before the views.', 'Views were collected first.', 2],
      ['Which step is the mistake?', 'Step 1: Parliament reviews the draft.', 'Step 2: It debates it.', 'Step 3: So Parliament ignores the draft.', 'Parliament debates and approves it.', 2],
      ['Which step is the mistake?', 'Step 1: The people voted in a referendum.', 'Step 2: The Constitution was then promulgated.', 'Step 3: So it was promulgated in 2002.', 'It was promulgated in 2010.', 2],
      ['Which step is the mistake?', 'Step 1: A referendum is a vote.', 'Step 2: Citizens say yes or no.', 'Step 3: So a referendum is a court case.', 'A referendum is a vote.', 2],
      ['Which step is the mistake?', 'Step 1: Citizens have a role.', 'Step 2: They give views.', 'Step 3: So citizens have no role.', 'Citizens give views and vote.', 2],
    ], ['a', 'b', 'c']),
  ...T('ce', 'POLITI.CIVIC_ENGAGEMENT_IN_GOVE.CIVIC_ENGAGEMENT', M('CE_ACT', 'CE_PARTY', 'CE_POST'),
    ['Voting and attending public forums are civic activities.', 'Governor, Senator and Member of the National Assembly are elected posts.'], [
      ['Which is a civic activity?', 'Voting', 'Skipping school|0', 'Breaking rules|0', 'Littering|0', 'Voting is a civic activity.'],
      ['What do political parties do?', 'Field candidates in elections', 'Count the votes|1', 'Pass laws on their own|1', 'Run the courts|1', 'Political parties field candidates in elections.'],
      ['Which post is vied for in a general election?', 'Governor', 'Head teacher|2', 'Chief|2', 'County commissioner|2', 'A governor is elected in a general election.'],
      ['Which is a civic duty?', 'Paying taxes', 'Dodging taxes|0', 'Cheating at exams|0', 'Ignoring the law|0', 'Paying taxes is a civic duty.'],
      ['Which post is vied for in a general election?', 'Member of the National Assembly', 'School prefect|2', 'Chief|2', 'Cabinet Secretary|2', 'Members of the National Assembly are elected in a general election.'],
    ], [
      ['Wanjiru attends a public forum on a county budget. What is she doing?', 'Civic engagement', 'Skipping her duty|0', 'Breaking the law|0', 'Wasting time|0', 'Attending a public budget forum is civic engagement.'],
      ['A group of people with shared goals fields candidates in an election. What is it?', 'A political party', 'A school club|1', 'A bank|1', 'The electoral commission|1', 'A group with shared goals that fields candidates is a political party.'],
      ['A person stands to lead a county in a general election. Which post is this?', 'Governor', 'Senator|2', 'Chief|2', 'County commissioner|2', 'The leader of a county is the governor.'],
      ['A citizen casts a vote on election day. What is this?', 'A civic activity', 'A crime|0', 'A punishment|0', 'A holiday|0', 'Casting a vote is a civic activity.'],
      ['A person stands to represent a county in the Senate. Which post is this?', 'Senator', 'Governor|2', 'Chief|2', 'Member of County Assembly|2', 'A senator represents a county in the Senate.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Citizens take part in governance.', 'Step 2: Voting is one way.', 'Step 3: So skipping school is civic engagement.', 'Voting is civic engagement.', 2],
      ['Which step is the mistake?', 'Step 1: Parties have members and leaders.', 'Step 2: They field candidates.', 'Step 3: So parties close schools.', 'Parties field candidates.', 2],
      ['Which step is the mistake?', 'Step 1: A general election fills posts.', 'Step 2: Governor is one of them.', 'Step 3: So head teacher is one of them.', 'Governor is an elected post.', 2],
      ['Which step is the mistake?', 'Step 1: Taxes fund services.', 'Step 2: Citizens pay them.', 'Step 3: So dodging taxes is civic engagement.', 'Paying taxes is a civic duty.', 2],
      ['Which step is the mistake?', 'Step 1: Parties give citizens a voice.', 'Step 2: Citizens may join them.', 'Step 3: So citizens may not join a party.', 'Citizens may join a party.', 2],
    ], ['c', 'a', 'b']),
  ...T('br', 'POLITI.KENYA_S_BILL_OF_RIGHTS.BILL_OF_RIGHTS', M('BR_CHAPTER', 'BR_RIGHT', 'BR_SPECIAL'),
    ['The Bill of Rights is in Chapter 4 of the 2010 Constitution.', 'Special groups include children, persons with disabilities and older persons.'], [
      ['In which chapter is the Bill of Rights?', 'Chapter 4', 'Chapter 1|0', 'Chapter 8|0', 'Chapter 12|0', 'The Bill of Rights is Chapter 4 of the Constitution.'],
      ['Which is a right in the Bill of Rights?', 'The right to life', 'The right to cheat|1', 'The right to steal|1', 'The right to harm others|1', 'The right to life is in the Bill of Rights.'],
      ['Which is a special group protected by the Constitution?', 'Persons with disabilities', 'Only adults with jobs|2', 'Only the rich|2', 'Only city people|2', 'Persons with disabilities are a special group the Constitution protects.'],
      ['Which is a right of every child?', 'The right to education', 'The right to hit others|1', 'The right to cheat|1', 'The right to litter|1', 'Every child has the right to education.'],
      ['What does the right to equality mean?', 'Everyone is treated fairly', 'Only some are treated well|1', 'Rules apply only to the poor|1', 'Only adults count|1', 'Equality means everyone is treated fairly before the law.'],
    ], [
      ['A student looks for the rights of citizens in the Constitution. Where does she find them?', 'Chapter 4', 'Chapter 1|0', 'Chapter 8|0', 'Chapter 12|0', 'Citizens\' rights are in Chapter 4.'],
      ['A person is not killed without lawful reason. Which right protects this?', 'The right to life', 'The right to cheat|1', 'The right to steal|1', 'The right to trade|1', 'The right to life protects a person from being killed unlawfully.'],
      ['A ramp is built so a learner in a wheelchair can enter school. Whom does this protect?', 'Persons with disabilities', 'Only adults with jobs|2', 'Only the rich|2', 'Only city people|2', 'A ramp protects persons with disabilities.'],
      ['A girl is allowed to go to school like a boy. Which right is shown?', 'Equality and education', 'The right to cheat|1', 'The right to steal|1', 'The right to litter|1', 'Girls and boys going to school shows equality and education.'],
      ['A learner stands up for a classmate who is bullied. Which value does she show?', 'Respect for human rights', 'Selfishness|1', 'Cruelty|1', 'Pride|1', 'Standing up for a bullied classmate shows respect for human rights.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Rights are in the Constitution.', 'Step 2: The Bill of Rights is Chapter 4.', 'Step 3: So it is Chapter 1.', 'It is in Chapter 4.', 2],
      ['Which step is the mistake?', 'Step 1: Rights protect people.', 'Step 2: The right to life is one.', 'Step 3: So the right to cheat is one.', 'The right to life is a right.', 2],
      ['Which step is the mistake?', 'Step 1: Special groups may face barriers.', 'Step 2: The Constitution protects them.', 'Step 3: So persons with disabilities are not protected.', 'They are protected.', 2],
      ['Which step is the mistake?', 'Step 1: Children have rights.', 'Step 2: Education is one.', 'Step 3: So children have no rights.', 'Children have rights.', 2],
      ['Which step is the mistake?', 'Step 1: Equality means fair treatment.', 'Step 2: It applies to all.', 'Step 3: So it applies only to some.', 'It applies to all.', 2],
    ], [null, 'a', 'b']),
  ...T('gc', 'POLITI.CULTURAL_GLOBALISATION.GLOBAL_CULTURE', M('GC_ELEMENT', 'GC_KISWAHILI', 'GC_HUMANITY'),
    ['Language, music, dance, dress, food and sport are elements of culture.', 'Respect and dialogue promote a common humanity.'], [
      ['Which is an element of culture?', 'Language and music', 'The price of petrol|0', 'The speed of a car|0', 'The height of a hill|0', 'Language and music are elements of culture.'],
      ['Which Kenyan language has global recognition?', 'Kiswahili', 'None of them|1', 'Only English|1', 'Sheng|1', 'Kiswahili is spoken across Africa and taught in the world.'],
      ['What promotes a common humanity?', 'Respect and dialogue', 'Mocking other cultures|2', 'Ignoring other people|2', 'Keeping only to our own group|2', 'Respect and dialogue promote a common humanity.'],
      ['Which is a cultural practice?', 'A traditional dance', 'A traffic jam|0', 'A power cut|0', 'A bus timetable|0', 'A traditional dance is a cultural practice.'],
      ['Which sport has made Kenya known across the world?', 'Long-distance running', 'Ice hockey|0', 'Skiing|0', 'Baseball|0', 'Kenya is known for long-distance running.'],
    ], [
      ['A Kenyan dance group is admired abroad. What does this show?', 'Culture can gain global recognition', 'Culture has no value today|0', 'Culture should be kept hidden|0', 'Only foreign culture is admired|0', 'A dance group admired abroad shows culture gaining world recognition.'],
      ['Visitors learn greetings in Kiswahili. What is this?', 'Sharing a language of the world', 'A waste of time|1', 'A cultural conflict|1', 'A mistake by the visitors|1', 'Visitors learning Kiswahili greetings share a world language.'],
      ['Two groups with different customs listen and respect each other. What does this promote?', 'A common humanity', 'Conflict|2', 'Mistrust|2', 'Separation|2', 'Listening and respect promote a common humanity.'],
      ['A community teaches children its songs so they are not lost. What is this?', 'Preserving culture', 'Losing culture|0', 'Selling culture|0', 'Hiding culture|0', 'Teaching songs to children preserves culture.'],
      ['Ubuntu means "I am because we are". What value does it teach?', 'Common humanity and sharing', 'Selfishness|2', 'Pride in being better than others|2', 'Division between people|2', 'Ubuntu teaches common humanity and sharing.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Culture has many elements.', 'Step 2: Language and music are two.', 'Step 3: So the price of petrol is an element.', 'Language and music are elements.', 2],
      ['Which step is the mistake?', 'Step 1: Kiswahili is spoken in many countries.', 'Step 2: It is recognised worldwide.', 'Step 3: So no Kenyan language is recognised.', 'Kiswahili is recognised.', 2],
      ['Which step is the mistake?', 'Step 1: People differ in culture.', 'Step 2: Respect builds common humanity.', 'Step 3: So mocking other cultures builds it.', 'Respect and dialogue build it.', 2],
      ['Which step is the mistake?', 'Step 1: Culture can be lost.', 'Step 2: Teaching the young preserves it.', 'Step 3: So we should hide it.', 'We should preserve it.', 2],
      ['Which step is the mistake?', 'Step 1: Sport is part of culture.', 'Step 2: Kenyan runners are famous.', 'Step 3: So sport is not part of culture.', 'Sport is part of culture.', 2],
    ], ['a', 'b', 'c']),
];
