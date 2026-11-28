// ============================================================================
// GRADE 8 PRE-TECHNICAL STUDIES, MATERIALS, TOOLS AND ENTREPRENEURSHIP (8 skills): Composite Materials, Ceramic Materials, Cutting Tools,
// Computer Software, Bookkeeping, Income and Budgeting, Marketing of Goods and Services, and Distribution of Goods and Services. Written offline
// from the KICD design through the curriculum map. Every wrong answer names the library misconception it reveals. All stay reviewed:false until
// a teacher signs them off: they reach no child. Using a cutting tool and preparing statements are practical and are not asked here.
// ============================================================================
import { T, fam, choose, c } from './pretechnical_g8_lib.js';

const M = (...s) => s.map(x => `M_PT8_${x}`);
const CM = 'MATERI.COMPOSITE_MATERIALS.', CR = 'MATERI.CERAMIC_MATERIALS.', CT = 'TOOLS_.CUTTING_TOOLS.', SW = 'TOOLS_.COMPUTER_SOFTWARE.';
const BK = 'ENTREP.BOOKKEEPING.', IB = 'ENTREP.INCOME_AND_BUDGETING.', MK = 'ENTREP.OF_GOODS_AND_SERVICES.', DI = 'ENTREP.DISTRIBUTION_OF_GOODS_AN.';

export const FAMILIES = [
  ...T('cm', 'MATERI.COMPOSITE_MATERIALS.COMPOSITE', M('CM_SINGLE', 'CM_PLYWOOD', 'CM_USE'),
    ['A composite joins two or more materials.', 'Think of what goes into the mixture.'], [
      ['What is concrete made of?', 'Cement, sand, ballast and water', 'One material taken from the ground|0', 'Thin layers of wood glued together|1', 'Cement and water only|0', 'Concrete is cement, sand, ballast and water.'],
      ['How is plywood made?', 'Thin layers of wood glued crosswise', 'One solid piece of wood|1', 'Layers glued with the grain all one way|1', 'Wood chips pressed with nothing else|1', 'Plywood is thin layers glued with the grain crosswise.'],
      ['What is reinforced concrete used for?', 'Buildings, bridges and slabs', 'Cups and plates|2', 'Clothes|2', 'Pens|2', 'Reinforced concrete is used for buildings, bridges and slabs.'],
      ['Which material is a composite?', 'Reinforced concrete with steel bars', 'A sheet of aluminium|0', 'A piece of granite|0', 'A pure copper wire|0', 'Reinforced concrete with steel bars is a composite.'],
      ['What is fibreglass made of?', 'Glass fibre in resin', 'Iron melted in a mould|0', 'Cement and sand|0', 'Paper sheets|0', 'Fibreglass is glass fibre in resin.'],
    ], [
      ['A builder mixes cement, sand, ballast and water for a floor. What is this called?', 'Concrete', 'Plywood|1', 'Fibreglass|0', 'Mortar only|0', 'Cement, sand, ballast and water make concrete.'],
      ['A carpenter glues thin sheets of wood with the grain crosswise. What does he make?', 'Plywood', 'Concrete|0', 'Fibreglass|0', 'Solid timber|1', 'Thin sheets glued crosswise make plywood.'],
      ['A builder pours concrete round steel bars for a bridge. Which material is this?', 'Reinforced concrete', 'Solid iron|0', 'Plain concrete|0', 'Fibreglass|0', 'Concrete round steel bars is reinforced concrete.'],
      ['Why is steel put inside concrete?', 'To make it stronger when pulled or bent', 'To make it lighter|2', 'To make it softer|2', 'To make it dry faster|2', 'Steel makes concrete stronger when pulled or bent.'],
      ['A farmer builds a wall of mud and straw. Why is straw added?', 'To join with the mud and hold it together', 'To make the wall heavier|0', 'To make it melt in rain|0', 'Only to give colour|0', 'Straw binds the mud together.'],
    ], [
      ['Which step is the mistake when Allan says concrete is a single material?', 'Step 1: Concrete is used for floors.', 'Step 2: A mixer holds cement and sand.', 'Step 3: Allan says concrete is one material only.', 'Concrete is a mixture of cement, sand, ballast and water.', 0],
      ['Which step is the mistake when Bella says plywood is a solid piece of wood?', 'Step 1: Plywood boards are flat.', 'Step 2: Their edges show layers.', 'Step 3: Bella says it is one solid piece.', 'Plywood is made of thin layers glued crosswise.', 1],
      ['Which step is the mistake when Carl says reinforced concrete is used for cups?', 'Step 1: Reinforced concrete is strong.', 'Step 2: It has steel bars in it.', 'Step 3: Carl says it is used to make cups.', 'Reinforced concrete is used in buildings, bridges and slabs.', 2],
      ['Which step is the mistake when Dora says a composite has only one material?', 'Step 1: A composite is made for better use.', 'Step 2: Concrete is an example.', 'Step 3: Dora says a composite has just one material.', 'A composite joins two or more materials.', 0],
      ['Which step is the mistake when Eddie says fibreglass is made of only cement?', 'Step 1: Fibreglass is used for tanks.', 'Step 2: It has strong fibres.', 'Step 3: Eddie says it is made of only cement.', 'Fibreglass is glass fibre in resin.', 0],
    ], [null, 'b', 'c']),
  ...T('cr', 'MATERI.CERAMIC_MATERIALS.CERAMIC', M('CR_BRITTLE', 'CR_CONDUCT', 'CR_METAL'),
    ['Ceramics are hard but break when hit.', 'Ceramics do not carry electricity.'], [
      ['What happens when a clay pot is dropped on a hard floor?', 'It breaks or cracks', 'It bends and keeps its shape|0', 'It stretches and returns|0', 'It dents like metal|2', 'Ceramics are brittle, so they break or crack.'],
      ['Why are ceramics used as electrical insulators?', 'They do not conduct electricity', 'They conduct electricity well|1', 'They are soft and easy to cut|0', 'They melt at a low temperature|1', 'Ceramics do not conduct electricity.'],
      ['Which is a ceramic material?', 'A clay brick', 'An iron nail|2', 'A copper wire|2', 'A steel spoon|2', 'A clay brick is ceramic.'],
      ['Why are floor tiles made of ceramic?', 'They are hard and last a long time', 'They bend easily|0', 'They conduct heat away fast|1', 'They are soft|0', 'Ceramic tiles are hard and last.'],
      ['Which is a property of ceramics?', 'They resist heat and corrosion', 'They bend easily|0', 'They carry electricity well|1', 'They rust in rain|2', 'Ceramics resist heat and corrosion.'],
    ], [
      ['A cup slips from Nina\'s hand onto the floor. What is likely?', 'The cup breaks', 'The cup bends|0', 'The cup stretches|0', 'The cup dents|2', 'The brittle cup breaks.'],
      ['An insulator on an electric pole is made of ceramic. Why?', 'Ceramic does not carry electricity', 'It carries electricity well|1', 'It bends in the wind|0', 'It is cheaper than any metal|1', 'Ceramic does not carry electricity.'],
      ['Which of these objects at home is made of ceramic?', 'A porcelain cup', 'A steel spoon|2', 'A plastic basin|2', 'A copper pan|2', 'A porcelain cup is ceramic.'],
      ['A bathroom wall is covered in tiles. Why?', 'Tiles are hard and resist water', 'Tiles bend with the wall|0', 'Tiles carry electricity safely|1', 'Tiles are soft|0', 'Tiles are hard and resist water.'],
      ['A potter fires clay in a hot kiln. What does this do?', 'It hardens the clay into ceramic', 'It turns the clay into iron|2', 'It makes the clay soft|0', 'It turns the clay into plastic|2', 'Firing hardens clay into ceramic.'],
    ], [
      ['Which step is the mistake when Omari says ceramics never break?', 'Step 1: Ceramics are hard.', 'Step 2: A cup can crack when dropped.', 'Step 3: Omari says ceramics never break.', 'Ceramics are hard but brittle, so they break when dropped.', 0],
      ['Which step is the mistake when Pam says ceramics conduct electricity?', 'Step 1: An insulator is on a pole.', 'Step 2: It is made of ceramic.', 'Step 3: Pam says ceramics conduct electricity well.', 'Ceramics do not conduct electricity, so they are used as insulators.', 1],
      ['Which step is the mistake when Raj says a brick is a metal?', 'Step 1: A brick is made from clay.', 'Step 2: It is baked in a kiln.', 'Step 3: Raj says it is a metal.', 'A clay brick is ceramic. Iron and copper are metals.', 2],
      ['Which step is the mistake when Sia says ceramics bend easily?', 'Step 1: Tiles are ceramic.', 'Step 2: They are hard.', 'Step 3: Sia says they bend like wire.', 'Ceramics are hard but brittle, so they crack rather than bend.', 0],
      ['Which step is the mistake when Tito says ceramics rust?', 'Step 1: Iron rusts in water.', 'Step 2: Ceramics resist corrosion.', 'Step 3: Tito says ceramic cups rust.', 'Ceramics resist corrosion, so they do not rust.', 2],
    ], [null, 'b', 'c']),
  ...T('ct', 'TOOLS_.CUTTING_TOOLS.CUT_TOOLS', M('CT_WOOD_METAL', 'CT_PLANE', 'CT_BLUNT'),
    ['Match the tool to the material it cuts.', 'Sharp, clean tools are safer.'], [
      ['Which saw is used to cut metal?', 'A hacksaw', 'A tenon saw|0', 'A coping saw for wood|0', 'A bow saw for logs|0', 'A hacksaw cuts metal.'],
      ['Which tool smooths the surface of a wooden board?', 'A plane', 'A chisel|1', 'A hacksaw|0', 'Tin snips|0', 'A plane smooths wood.'],
      ['Why should a cutting tool be kept sharp?', 'A sharp tool cuts easily and slips less', 'A blunt tool is safer|2', 'A sharp tool breaks the wood|2', 'A blunt tool needs less force|2', 'A sharp tool cuts easily and slips less.'],
      ['Which tool cuts curves in thin wood?', 'A coping saw', 'A hacksaw|0', 'A tenon saw|0', 'A plane|1', 'A coping saw cuts curves in thin wood.'],
      ['Which tool cuts thin sheet metal?', 'Tin snips', 'A tenon saw|0', 'A plane|1', 'A wood chisel|1', 'Tin snips cut thin sheet metal.'],
    ], [
      ['Mutua must cut an iron bar in the workshop. Which saw does he choose?', 'A hacksaw', 'A tenon saw|0', 'A coping saw|0', 'A plane|1', 'A hacksaw cuts iron.'],
      ['Nancy wants a smooth surface on a table top. Which tool does she use?', 'A plane', 'A chisel|1', 'A hacksaw|0', 'Tin snips|0', 'A plane gives a smooth surface.'],
      ['A teacher says to sharpen the chisel before use. Why?', 'A sharp tool cuts easily and is less likely to slip', 'A blunt tool is safer|2', 'A sharp tool wastes wood|2', 'A blunt tool is easier to hold|2', 'A sharp chisel cuts easily and slips less.'],
      ['After work, Ouma carries a saw with the points down and keeps a guard on it. Why?', 'To prevent injuries and protect the blade', 'To blunt the saw|2', 'To make it rust|2', 'Only to look tidy|2', 'Points down and a guard prevent injury and protect the blade.'],
      ['Pauline needs to cut a sheet of tin for a cover. Which tool does she use?', 'Tin snips', 'A tenon saw|0', 'A plane|1', 'A chisel|1', 'Tin snips cut tin.'],
    ], [
      ['Which step is the mistake when Lenny uses a tenon saw to cut iron?', 'Step 1: A tenon saw has fine teeth.', 'Step 2: It is used on wood.', 'Step 3: Lenny uses it to cut a steel bar.', 'A hacksaw cuts metal. A tenon saw cuts wood.', 0],
      ['Which step is the mistake when Mona says a chisel smooths a whole board?', 'Step 1: A chisel has a sharp edge.', 'Step 2: It is used for joints.', 'Step 3: Mona says it smooths a whole board.', 'A plane smooths wood. A chisel shapes joints.', 1],
      ['Which step is the mistake when Nate says a blunt tool is safer?', 'Step 1: A blunt tool needs more force.', 'Step 2: Force can make a tool slip.', 'Step 3: Nate says a blunt tool is safer.', 'A sharp tool cuts easily and slips less.', 2],
      ['Which step is the mistake when Olga stores a saw without a guard in a loose pile?', 'Step 1: Tools are put away after use.', 'Step 2: Sharp teeth can cut people.', 'Step 3: Olga says no care is needed.', 'Tools are stored with guards and kept clean and sharp.', 2],
      ['Which step is the mistake when Phil cuts thin sheet metal with a plane?', 'Step 1: A plane has a blade.', 'Step 2: It smooths wood.', 'Step 3: Phil cuts the sheet metal with it.', 'Tin snips cut thin sheet metal.', 1],
    ], [null, 'b', 'd']),
  ...T('sw', 'TOOLS_.COMPUTER_SOFTWARE.SOFTWARE', M('SW_TOUCH', 'SW_OS', 'SW_APP'),
    ['Software is the programs; hardware is the parts you can touch.', 'Think about the task each program does.'], [
      ['Which can you touch?', 'Hardware, such as a mouse', 'A word processor|0', 'An operating system|0', 'An app on a phone|0', 'Hardware, such as a mouse, can be touched.'],
      ['Which is an operating system?', 'Windows', 'A word processor|1', 'A spreadsheet|2', 'An antivirus program|1', 'Windows is an operating system.'],
      ['Which application is used for calculations in a table?', 'A spreadsheet', 'A word processor|2', 'A presentation program|2', 'A web browser|2', 'A spreadsheet does calculations in tables.'],
      ['Which application is used to write a letter?', 'A word processor', 'A spreadsheet|2', 'A database|2', 'An operating system|1', 'A word processor writes letters.'],
      ['What does utility software such as antivirus do?', 'Looks after and protects the computer', 'Plays videos|2', 'Draws pictures|2', 'Types letters|2', 'Utility software such as antivirus looks after the computer.'],
    ], [
      ['Quin wants to make slides for a talk. Which application does she use?', 'A presentation program', 'A spreadsheet|2', 'An operating system|1', 'An antivirus|1', 'Slides need a presentation program.'],
      ['Rhoda wants to total the monthly sales of a shop. Which application helps?', 'A spreadsheet', 'A word processor|2', 'A web browser|2', 'A presentation program|2', 'A spreadsheet totals sales.'],
      ['A computer needs software to start and run all other programs. What is it?', 'An operating system', 'A word processor|2', 'A spreadsheet|2', 'A browser|2', 'The operating system starts and runs other programs.'],
      ['Stan needs to look up a website. Which application does he use?', 'A web browser', 'A word processor|2', 'A spreadsheet|2', 'An operating system|1', 'A web browser opens websites.'],
      ['A school keeps records of all learners. Which application stores them?', 'A database', 'A presentation program|2', 'A word processor|2', 'An operating system|1', 'A database stores learner records.'],
    ], [
      ['Which step is the mistake when Uma says software can be touched?', 'Step 1: A mouse is hardware.', 'Step 2: A program is software.', 'Step 3: Uma says software can be held in the hand.', 'Hardware can be touched. Software is the programs.', 0],
      ['Which step is the mistake when Vic says a word processor is an operating system?', 'Step 1: Windows is an operating system.', 'Step 2: A word processor writes letters.', 'Step 3: Vic says a word processor is an operating system.', 'A word processor is an application. Windows and Android are operating systems.', 1],
      ['Which step is the mistake when Wendy says a word processor does calculations?', 'Step 1: A spreadsheet has cells.', 'Step 2: It adds numbers.', 'Step 3: Wendy says a word processor is best for calculations.', 'A spreadsheet is used for tables and calculations.', 2],
      ['Which step is the mistake when Xena says antivirus writes letters?', 'Step 1: Antivirus is utility software.', 'Step 2: It protects the computer.', 'Step 3: Xena says antivirus writes letters.', 'A word processor writes letters. Antivirus protects the computer.', 2],
      ['Which step is the mistake when Yan says a computer runs without an operating system?', 'Step 1: Applications need a base.', 'Step 2: The operating system manages the computer.', 'Step 3: Yan says no operating system is needed.', 'An operating system runs the computer and the applications.', 1],
    ], [null, 'b', null]),
  ...T('bk', 'ENTREP.BOOKKEEPING.BOOKKEEPING', M('BK_BIG_ONLY', 'BK_ASSET', 'BK_CASH'),
    ['Think about why a shop writes down what comes in and goes out.', 'Cash is paid now and credit is paid later.'], [
      ['Which businesses should keep records?', 'Every business, big or small', 'Only big businesses|0', 'Only businesses with many workers|0', 'Only businesses that pay tax|0', 'Every business, big or small, keeps records.'],
      ['A debt owed to a supplier is a...', 'Liability', 'Asset|1', 'Income|1', 'Capital|1', 'A debt to a supplier is a liability.'],
      ['A customer takes goods and will pay next week. What is this sale?', 'A credit sale', 'A cash sale|2', 'A gift|2', 'A bank loan|2', 'Goods taken now and paid later are a credit sale.'],
      ['Which is an asset of a business?', 'A delivery van that it owns', 'A bill it has not paid|1', 'A loan it has not repaid|1', 'A tax it owes|1', 'A van it owns is an asset.'],
      ['Why does a business keep records?', 'To know its income, spending and profit', 'To hide money|0', 'To make the shop look busy|0', 'Only for the tax office|0', 'Records show income, spending and profit.'],
    ], [
      ['Mama Joyce sells vegetables at the roadside. Should she keep records?', 'Yes, to know her income and profit', 'No, only big shops|0', 'No, small businesses never need them|0', 'Only after she pays tax|0', 'Yes, to know her income and profit.'],
      ['A shop owes KES 5 000 to a supplier. How does the shop list this?', 'As a liability', 'As an asset|1', 'As cash sales|2', 'As capital|1', 'Money owed is a liability.'],
      ['A buyer pays KES 300 at once for sugar. What kind of sale is this?', 'A cash sale', 'A credit sale|2', 'A loan|1', 'A gift|2', 'Paid at once: a cash sale.'],
      ['A shop owns a fridge. How does it list the fridge?', 'As an asset', 'A liability|1', 'An expense for the day|1', 'A debt owed|1', 'A fridge it owns is an asset.'],
      ['The owner puts KES 20 000 of her own money into the business. What is this called?', 'Capital', 'A liability to the bank|1', 'A credit sale|2', 'An expense|1', 'Money the owner puts in is capital.'],
    ], [
      ['Which step is the mistake when Zack says only big businesses keep records?', 'Step 1: A kiosk sells airtime.', 'Step 2: The owner wants to know her profit.', 'Step 3: Zack says she does not need records.', 'Every business keeps records to know its income, spending and profit.', 0],
      ['Which step is the mistake when Abby says a debt is an asset?', 'Step 1: A shop owes money to a supplier.', 'Step 2: It must pay it back.', 'Step 3: Abby says the debt is an asset.', 'What a business owes is a liability. What it owns is an asset.', 1],
      ['Which step is the mistake when Bob calls a credit sale a cash sale?', 'Step 1: A customer takes goods.', 'Step 2: He will pay next week.', 'Step 3: Bob says it is a cash sale.', 'A credit sale is paid later. A cash sale is paid now.', 2],
      ['Which step is the mistake when Cleo says expenditure is money coming in?', 'Step 1: Income is money coming in.', 'Step 2: Expenditure is spending.', 'Step 3: Cleo says expenditure is money coming in.', 'Expenditure is money spent. Income is money coming in.', 0],
      ['Which step is the mistake when Dino says the capital is money owed to a bank?', 'Step 1: The owner puts in her own money.', 'Step 2: That money starts the business.', 'Step 3: Dino says it is money owed to a bank.', 'Capital is what the owner puts in, not what the business owes.', 1],
    ], [null, 'b', null]),
  ...T('bu', 'ENTREP.INCOME_AND_BUDGETING.BUDGET', M('BU_INCOME', 'BU_NO_NEED', 'BU_UNETHICAL'),
    ['Think about what brings money in and how to plan spending.', 'An honest budget is open about money.'], [
      ['Which is a source of income?', 'A salary from a job', 'A bill for electricity|0', 'A fee to be paid|0', 'A loan to be repaid|0', 'A salary is income; a bill is spending.'],
      ['Why make a budget?', 'To plan income and spending and save some', 'Planning money is not needed|1', 'To spend all the money at once|1', 'To hide where the money goes|2', 'A budget plans income and spending and saves some.'],
      ['Which is unethical in budgeting?', 'Hiding spending from the family', 'Planning to save|2', 'Putting needs first|2', 'Writing down all income|2', 'Hiding spending is unethical.'],
      ['Which should come first in a budget?', 'Needs such as food and school fees', 'Wants such as sweets|1', 'Treats for friends|1', 'Unplanned shopping|1', 'Needs such as food and fees come first.'],
      ['What is money from selling farm produce called?', 'Income from sales', 'A liability|0', 'An expense|0', 'Capital|0', 'Money from selling produce is income from sales.'],
    ], [
      ['Wanjala earns money selling mangoes at the market. What is this money?', 'Income from his business', 'A bill he must pay|0', 'A loan|0', 'A tax|0', 'Money from selling mangoes is income.'],
      ['Pam gets KES 1 000 and plans how to use it. Why is a budget useful?', 'It helps her spend wisely and save', 'Spend everything at once|1', 'It doubles money|1', 'It is not useful|1', 'A budget helps her spend wisely and save.'],
      ['A man uses money meant for school fees to buy a radio, and hides it. Is this ethical?', 'No, it is dishonest use of money', 'Yes, the money was his|2', 'Yes, nobody saw|2', 'Yes, radios are needed|2', 'No, it is dishonest use of money.'],
      ['A family lists food and fees before buying new shoes. Why?', 'Needs come before wants', 'Wants come first|1', 'Shoes are always cheaper|1', 'Food can wait|1', 'Needs come before wants.'],
      ['Which is an honest budget practice?', 'Writing down all income and spending', 'Leaving out spending to look richer|2', 'Borrowing with no plan to repay|1', 'Hiding a purchase|2', 'Writing down all income and spending is honest.'],
    ], [
      ['Which step is the mistake when Abel says a bill is income?', 'Step 1: Income is money that comes in.', 'Step 2: A bill is money that must be paid.', 'Step 3: Abel says a bill is a source of income.', 'A bill is spending. A salary or sales is income.', 0],
      ['Which step is the mistake when Bea says a budget is not needed?', 'Step 1: Money can run out.', 'Step 2: A budget plans how it is used.', 'Step 3: Bea says planning is of no use.', 'A budget plans spending so that needs come first and some is saved.', 1],
      ['Which step is the mistake when Chege hides his spending from the family?', 'Step 1: He spends on a toy.', 'Step 2: He does not tell anyone.', 'Step 3: He says hiding spending is honest.', 'Hiding spending or using money meant for something else is unethical.', 2],
      ['Which step is the mistake when Dee puts wants before needs?', 'Step 1: She has KES 500.', 'Step 2: Food is a need.', 'Step 3: She buys sweets first and no food.', 'Needs come first in a budget.', 1],
      ['Which step is the mistake when Eli says gifts are not income?', 'Step 1: Money from gifts comes in.', 'Step 2: Income is money coming in.', 'Step 3: Eli says gifts are not income at all.', 'Gifts and pocket money are sources of income.', 0],
    ], [null, 'b', 'd']),
  ...T('mk', 'ENTREP.OF_GOODS_AND_SERVICES.MARKETING', M('MK_SELLING_ONLY', 'MK_INFO', 'MK_FACTOR', 'MK_TOOL'),
    ['Marketing helps a business find customers.', 'Think about what customers want and how they hear about goods.'], [
      ['What does marketing do for a business?', 'Finds customers and tells them about goods', 'Only takes the money|0', 'Only counts stock|0', 'Only sets the price|0', 'Marketing finds customers and tells them about goods.'],
      ['Which is a source of market information?', 'Asking customers or a survey', 'Guessing|1', 'Copying a friend\'s shop|1', 'Counting the shop\'s windows|1', 'Asking customers or a survey gives market information.'],
      ['Which is a factor in choosing a market?', 'Customer demand and location', 'The colour of the door|2', 'The shop\'s name|2', 'Only where rent is lowest|2', 'Customer demand and location guide the choice of a market.'],
      ['Which is a marketing tool?', 'A poster or a radio advert', 'A price list kept in a drawer|3', 'A closed notice|3', 'A stock book|3', 'A poster or radio advert is a marketing tool.'],
      ['Which helps a trader know what customers want?', 'Watching what competitors sell and asking buyers', 'Staying at home|1', 'Guessing|1', 'Changing the shop name daily|1', 'Watching competitors and asking buyers shows what customers want.'],
    ], [
      ['A new tailor wants customers to know about her shop. What should she do?', 'Make a poster and tell people', 'Wait for customers to find her|0', 'Close the shop for a week|0', 'Sell only to her family|2', 'Make a poster and tell people.'],
      ['A trader asks buyers what they would like to buy. What is this?', 'Collecting market information', 'Cleaning the shop|1', 'Counting stock|1', 'Closing early|1', 'Asking buyers is collecting market information.'],
      ['Where should a shop selling school bags open?', 'Near a school where buyers pass', 'Far from any road|2', 'Where rent is lowest, whoever passes|2', 'Where no school is near|2', 'Near a school where buyers pass.'],
      ['A shop gives free samples of a new juice. What is this?', 'A marketing tool', 'A wasted product|3', 'A debt|3', 'A tax payment|3', 'Free samples are a marketing tool.'],
      ['A baker watches what the next bakery sells and its price. Why?', 'To learn about competitors and the market', 'To copy the wall colour|1', 'To close the shop|1', 'To count shoes|1', 'Watching competitors teaches about the market.'],
    ], [
      ['Which step is the mistake when Fay says marketing is only taking money?', 'Step 1: A shop sells goods.', 'Step 2: Customers need to hear about the goods.', 'Step 3: Fay says marketing is only taking money at the till.', 'Marketing helps a business find customers and sell.', 0],
      ['Which step is the mistake when Gus says guessing is the best market information?', 'Step 1: Information helps a business.', 'Step 2: A survey asks customers.', 'Step 3: Gus says guessing is best.', 'Asking customers, surveys and watching competitors give market information.', 1],
      ['Which step is the mistake when Hope says the shop door colour decides the market?', 'Step 1: A trader chooses where to sell.', 'Step 2: Demand and location matter.', 'Step 3: Hope says the door colour matters most.', 'Demand, price, location and competition matter in choosing a market.', 2],
      ['Which step is the mistake when Ike says a broken door is a marketing tool?', 'Step 1: A poster promotes goods.', 'Step 2: A radio advert does too.', 'Step 3: Ike says a broken door promotes goods.', 'Posters, radio, social media and samples are marketing tools.', 3],
      ['Which step is the mistake when Jill says marketing is not needed for a new shop?', 'Step 1: A new shop has no customers yet.', 'Step 2: People must learn about it.', 'Step 3: Jill says marketing is not needed.', 'Marketing helps a business find customers.', 0],
    ], ['d', 'b', 'c']),
  fam('mk.why', `${MK}MARKETING`, 'word', 2, choose([
    c('Why does a new shop need marketing?', 'So that customers learn the shop exists', 'Marketing helps a business find customers and sell.', ['M_PT8_MK_SELLING_ONLY', 'So that the shop can close earlier each day', 'So that goods stay unsold on the shelves'], ['M_PT8_MK_INFO', 'So that the owner can guess what buyers want']),
    c('Which is the best reason for a shop to advertise?', 'To bring more customers to buy its goods', 'Marketing helps a business find customers and sell.', ['M_PT8_MK_SELLING_ONLY', 'To keep the till drawer from opening at all', 'To make customers forget the shop name'], ['M_PT8_MK_TOOL', 'To fill the shop with empty broken boxes']),
    c('What does marketing help a business to do?', 'Reach buyers and sell more goods', 'Marketing helps a business find customers and sell.', ['M_PT8_MK_SELLING_ONLY', 'Hide the goods from buyers in the store', 'Count its money and then stop trading'], ['M_PT8_MK_FACTOR', 'Choose a shop door colour']),
    c('A trader says marketing is only the work at the till. What is wrong with this?', 'Marketing also finds customers and tells them about goods', 'Marketing helps a business find customers and sell.', ['M_PT8_MK_SELLING_ONLY', 'Nothing, marketing is only taking the money', 'Marketing is only cleaning the shop each day'], ['M_PT8_MK_INFO', 'Marketing is only guessing what buyers need']),
    c('Why do businesses study the market before they sell?', 'To know what buyers want and will pay for', 'Marketing helps a business find customers and sell.', ['M_PT8_MK_INFO', 'To guess what buyers want without asking them', 'To avoid meeting any buyers at all'], ['M_PT8_MK_SELLING_ONLY', 'To count only the money at the till']),
  ], { h: ['Marketing helps a business find customers.', 'Think about what customers want and how they hear about goods.'], s1: 'Marketing helps a business find customers.' }), 'a'),
  ...T('ds', 'ENTREP.DISTRIBUTION_OF_GOODS_AN.DISTRIBUTION', M('DS_MIDDLEMAN_BAD', 'DS_CHANNEL', 'DS_ETHICS'),
    ['Follow goods from the producer to the buyer.', 'Fair and honest trade is ethical.'], [
      ['What does a wholesaler do?', 'Buys in bulk and sells to retailers', 'Does nothing useful|0', 'Sells to the final buyer only|0', 'Grows the goods|0', 'A wholesaler buys in bulk and sells to retailers.'],
      ['Which is the longest channel of distribution?', 'Producer, wholesaler, retailer, consumer', 'Producer to consumer|1', 'Producer, retailer, consumer|1', 'Retailer to retailer|1', 'The longest channel is producer, wholesaler, retailer, consumer.'],
      ['Which is ethical in distribution?', 'Giving honest weights and fair prices', 'Hiding goods to raise the price|2', 'Short weights|2', 'Delivering spoilt goods|2', 'Honest weights and fair prices are ethical.'],
      ['What does a retailer do?', 'Sells goods to the final buyer', 'Makes the goods|0', 'Buys from no one|0', 'Sells only to wholesalers|0', 'A retailer sells to the final buyer.'],
      ['What does an agent do?', 'Brings buyers and sellers together', 'Grows crops|0', 'Makes goods|0', 'Keeps the goods|0', 'An agent brings buyers and sellers together.'],
    ], [
      ['A farmer sells maize straight to a family at his gate. Which channel is this?', 'Producer to consumer', 'Producer, wholesaler, retailer|1', 'Wholesaler to retailer|1', 'Retailer to wholesaler|1', 'Selling straight to a family is producer to consumer.'],
      ['A shop buys a sack of sugar from a wholesaler and sells it by the kilogram. Who is the shopkeeper?', 'A retailer', 'A producer|0', 'An agent|0', 'A wholesaler|0', 'Selling by the kilogram to buyers: a retailer.'],
      ['A trader hides sacks of flour to sell at a higher price when it is scarce. Is this ethical?', 'No, hoarding is unfair to buyers', 'Yes, the flour is his|2', 'Yes, prices must go up|2', 'Yes, hiding is allowed|2', 'No, hoarding is unfair to buyers.'],
      ['A shopkeeper uses a scale that shows less than the real weight. Is this ethical?', 'No, it cheats the buyer', 'Yes, it saves money|2', 'Yes, customers never notice|2', 'Yes, scales can be wrong|2', 'No, it cheats the buyer.'],
      ['A person finds buyers for a farmer and takes a small fee. What is he?', 'An agent', 'A producer|0', 'A retailer|0', 'A wholesaler|0', 'Finding buyers for a fee: an agent.'],
    ], [
      ['Which step is the mistake when Kyle says wholesalers do nothing useful?', 'Step 1: A farmer grows maize.', 'Step 2: A wholesaler buys many sacks.', 'Step 3: Kyle says wholesalers do nothing useful.', 'Wholesalers buy in bulk and sell to retailers.', 0],
      ['Which step is the mistake when Lia says the longest channel has no middlemen?', 'Step 1: A channel is a path for goods.', 'Step 2: Some channels have more steps.', 'Step 3: Lia says the longest channel has no middlemen.', 'The longest channel has a wholesaler and a retailer between producer and consumer.', 1],
      ['Which step is the mistake when Max says hoarding is fair?', 'Step 1: Goods are scarce.', 'Step 2: A trader hides them.', 'Step 3: Max says this is fair trade.', 'Hoarding is unfair. Honest weights and fair prices are ethical.', 2],
      ['Which step is the mistake when Nia says a retailer makes the goods?', 'Step 1: A retailer has a shop.', 'Step 2: He buys from a wholesaler.', 'Step 3: Nia says he makes the goods.', 'A retailer sells goods to the final buyer.', 0],
      ['Which step is the mistake when Ona says cheating on weights is allowed?', 'Step 1: A buyer pays for a kilogram.', 'Step 2: The scale shows less.', 'Step 3: Ona says this is allowed.', 'Honest weights and measures are ethical. Cheating is not.', 2],
    ], [null, 'b', 'c']),
];
