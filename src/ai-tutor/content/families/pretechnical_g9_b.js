// ============================================================================
// PRE-TECHNICAL STUDIES GRADE 9, B (8 skills): holding tools, driving tools, project steps, financial institutions and services, government in
// business, taxes, business plans. Written offline. Every wrong answer names the library misconception it reveals. All stay reviewed:false
// until a CBC Pre-Technical teacher signs them off. Tools are used only with a teacher; tax and finance facts are to be confirmed.
// ============================================================================
import { T } from './pretechnical_g9_lib.js';

const M = (...s) => s.map(x => `M_PT9_${x}`);
const HT = 'TOOLS_.HOLDING_TOOLS.', DT = 'TOOLS_.DRIVING_TOOLS.', PJ = 'TOOLS_.PROJECT.', FS = 'ENTREP.FINANCIAL_SERVICES.', GB = 'ENTREP.GOVERNMENT_AND_BUSINESS.', BP = 'ENTREP.BUSINESS_PLAN.';

export const FAMILIES = [
  ...T('ht', 'TOOLS_.HOLDING_TOOLS.HOLDING_TOOLS', M('HT_VICE', 'HT_CLAMP', 'HT_CARE'),
    ['A vice and a clamp hold the work still.', 'Clean and oil tools after use.'], [
      ['What does a bench vice do?', 'Holds the work still', 'Drives nails|0', 'Cuts wood|0', 'Measures length|0', 'A bench vice holds the work still.'],
      ['Which is a holding tool?', 'G-clamp', 'Hammer|1', 'Saw|1', 'Tape measure|1', 'A G-clamp is a holding tool.'],
      ['How should holding tools be cared for?', 'Cleaned and oiled', 'Leave them dirty|2', 'Leave them in the rain|2', 'Oil them once a year only|2', 'Clean and oil holding tools.'],
      ['Which holding tool is used to hold hot metal?', 'Tongs', 'Bare hands with a cloth|0', 'A G-clamp|1', 'Pliers with plastic handles|0', 'Tongs hold hot metal.'],
      ['Why hold wood in a vice while sawing?', 'To keep it still and safe', 'To make it noisy|0', 'To make it bend|0', 'To make it cut faster by itself|0', 'A vice keeps wood still and safe while sawing.'],
    ], [
      ['A learner must cut a plank. Which tool should hold it still?', 'A bench vice', 'A hammer|0', 'A screwdriver|0', 'A spanner|0', 'A bench vice holds the plank.'],
      ['A teacher joins two pieces of wood while glue dries. Which tool holds them?', 'A G-clamp', 'A hammer|1', 'A saw|1', 'A plane|1', 'A G-clamp holds the glued pieces.'],
      ['A tool is left to rust in the rain. What was missed?', 'Cleaning and oiling it', 'Throwing it away|2', 'Painting it|2', 'Using it more|2', 'Cleaning and oiling were missed.'],
      ['A smith lifts a hot rod from the fire. Which tool does he use?', 'Tongs', 'A hammer|0', 'Bare hands|0', 'A G-clamp|1', 'Tongs lift a hot rod.'],
      ['A small piece of metal is held while filing. Which tool is used?', 'A hand vice', 'A hammer|0', 'A spanner|0', 'A plane|0', 'A hand vice holds small metal.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Work must not move while cutting.', 'Step 2: A vice holds it.', 'Step 3: So a vice drives nails.', 'A vice holds the work.', 2],
      ['Which step is the mistake?', 'Step 1: A G-clamp has a screw.', 'Step 2: It presses pieces together.', 'Step 3: So it is a driving tool.', 'It is a holding tool.', 2],
      ['Which step is the mistake?', 'Step 1: Steel tools can rust.', 'Step 2: Oil protects them.', 'Step 3: So we leave them dirty.', 'We clean and oil them.', 2],
      ['Which step is the mistake?', 'Step 1: Hot metal burns.', 'Step 2: Tongs keep hands away.', 'Step 3: So we hold hot metal with bare hands.', 'We use tongs.', 2],
      ['Which step is the mistake?', 'Step 1: Holding tools make work safe.', 'Step 2: Work stays still.', 'Step 3: So we need no holding tools.', 'Holding tools are useful.', 2],
    ], [null, 'a', 'b']),
  ...T('dt', 'TOOLS_.DRIVING_TOOLS.DRIVING_TOOLS', M('DT_HAMMER', 'DT_SCREWDRIVER', 'DT_SPANNER'),
    ['A hammer drives nails; a screwdriver drives screws; a spanner turns nuts and bolts.', 'Match the tool to the job.'], [
      ['What does a hammer drive?', 'Nails', 'Screws|1', 'Nuts|2', 'Bolts|2', 'A hammer drives nails.'],
      ['A cross-head screw needs...', 'A cross-head screwdriver', 'A flat screwdriver|1', 'A hammer|0', 'A spanner|2', 'A cross-head screw needs a cross-head screwdriver.'],
      ['What does a spanner turn?', 'Nuts and bolts', 'Nails|0', 'Screws|1', 'Pipes only|2', 'A spanner turns nuts and bolts.'],
      ['What does a mallet drive?', 'A chisel', 'A nut|2', 'A bolt|2', 'A screw|1', 'A mallet drives a chisel.'],
      ['Which tool drives a screw?', 'Screwdriver', 'Hammer|0', 'Spanner|2', 'Mallet|0', 'A screwdriver drives a screw.'],
    ], [
      ['A learner must fix a nail into a plank. Which tool does she use?', 'A hammer', 'A screwdriver|1', 'A spanner|2', 'A mallet|0', 'A hammer fixes a nail.'],
      ['A learner has a screw with a flat slot. Which tool fits?', 'A flat screwdriver', 'A cross-head screwdriver|1', 'A hammer|0', 'A spanner|2', 'A flat slot needs a flat screwdriver.'],
      ['A cyclist must tighten a nut on a wheel. Which tool does he use?', 'A spanner', 'A hammer|0', 'A screwdriver|1', 'Pliers only|2', 'A spanner tightens a nut.'],
      ['A carpenter taps a chisel gently. Which tool does she use?', 'A mallet', 'A steel hammer|0', 'A spanner|2', 'A screwdriver|1', 'A mallet taps a chisel.'],
      ['A hammer is left in the rain and gets rusty. How should tools be cared for?', 'Cleaned, dried and stored safely', 'Left outside|0', 'Oiled while wet|0', 'Stored in a damp bag|0', 'Clean, dry and store tools safely.'],
    ], [
      ['Which step is the mistake?', 'Step 1: A hammer has a heavy head.', 'Step 2: It drives nails.', 'Step 3: So it drives screws.', 'A hammer drives nails.', 2],
      ['Which step is the mistake?', 'Step 1: Screws have heads of different shapes.', 'Step 2: The driver must fit.', 'Step 3: So any screwdriver fits any screw.', 'Match the driver to the screw head.', 2],
      ['Which step is the mistake?', 'Step 1: A spanner grips a nut.', 'Step 2: It turns the nut.', 'Step 3: So a spanner drives nails.', 'A spanner turns nuts and bolts.', 2],
      ['Which step is the mistake?', 'Step 1: A mallet is soft-faced.', 'Step 2: It drives chisels.', 'Step 3: So a mallet cuts wood.', 'A mallet drives a chisel.', 2],
      ['Which step is the mistake?', 'Step 1: Tools wear out.', 'Step 2: Care makes them last.', 'Step 3: So we leave them in the rain.', 'We clean and store them.', 2],
    ], [null, 'a', 'b']),
  ...T('pj', 'TOOLS_.PROJECT.PROJECT_STEPS', M('PJ_FIRST', 'PJ_TEST', 'PJ_MATERIAL'),
    ['Identify a problem, select an item, plan, make, test, report.', 'Use locally available materials.'], [
      ['What is the first step of a project?', 'Identify a problem', 'Make the item|0', 'Buy materials|0', 'Test the item|1', 'Start by identifying a problem.'],
      ['What comes after making the item?', 'Testing it', 'Sell it at once|1', 'Report it untested|1', 'Choose the problem|0', 'After making, test the item.'],
      ['Which materials are best for a school project?', 'Locally available ones', 'Only costly imported ones|2', 'Only new ones from a shop|2', 'Any, whatever the cost|2', 'Locally available materials suit a school project.'],
      ['What comes just before making the item?', 'Planning', 'Testing|1', 'Reporting|1', 'Selling|1', 'Planning comes just before making.'],
      ['Why test an item?', 'To see if it solves the problem', 'To spoil it|1', 'To finish quickly|1', 'Only for marks|1', 'Testing shows if it solves the problem.'],
    ], [
      ['A class sees that litter fills their school compound. What is the first step in a project?', 'Identify the problem', 'Make a bin|0', 'Test the bin|1', 'Report the result|1', 'Identify the problem first.'],
      ['The class has made a rubbish bin. What should they do next?', 'Test it', 'Report it untested|1', 'Sell it|1', 'Find a new problem|0', 'Test it next.'],
      ['A class makes a chair from old crates and wood offcuts. What kind of materials are these?', 'Local, available materials', 'Imported materials|2', 'New materials|2', 'Costly materials|2', 'Crates and offcuts are local materials.'],
      ['The class decides to make a bin. What is this step?', 'Selecting an item', 'Testing|1', 'Reporting|1', 'Selling|1', 'Deciding what to make is selecting an item.'],
      ['The class writes what they learnt. Which step is this?', 'Reporting', 'Planning|0', 'Identifying the problem|0', 'Testing|1', 'Writing what they learnt is reporting.'],
    ], [
      ['Which step is the mistake?', 'Step 1: A project solves a problem.', 'Step 2: The problem is found first.', 'Step 3: So we start by making the item.', 'We start by identifying the problem.', 2],
      ['Which step is the mistake?', 'Step 1: The item is made.', 'Step 2: We check it works.', 'Step 3: So we skip testing.', 'We test the item.', 2],
      ['Which step is the mistake?', 'Step 1: Materials cost money.', 'Step 2: Local materials are easy to find.', 'Step 3: So only imported materials are allowed.', 'Local materials are best.', 2],
      ['Which step is the mistake?', 'Step 1: We plan before making.', 'Step 2: A plan lists steps and materials.', 'Step 3: So planning comes after making.', 'Planning comes before making.', 2],
      ['Which step is the mistake?', 'Step 1: A report shares what we learnt.', 'Step 2: It comes at the end.', 'Step 3: So it comes first.', 'It comes last.', 2],
    ], [null, 'a', 'b']),
  ...T('ft', 'ENTREP.FINANCIAL_SERVICES.FIN_TYPES', M('FT_NAME', 'FT_CENTRAL', 'FT_INSURE'),
    ['Banks, SACCOs, microfinance institutions and insurance companies are financial institutions.', 'The Central Bank supervises banks.'], [
      ['Which is a financial institution?', 'A SACCO', 'A butcher|0', 'A tailor|0', 'A kiosk|0', 'A SACCO is a financial institution.'],
      ['What does the Central Bank of Kenya do?', 'Supervises banks', 'Gives loans to traders|1', 'Keeps savings for families|1', 'Insures cars|2', 'The Central Bank of Kenya supervises banks.'],
      ['Which gives cover against loss?', 'An insurance company', 'A commercial bank|0', 'A SACCO|0', 'The Central Bank|1', 'An insurance company gives cover against loss.'],
      ['Which is a financial institution?', 'A microfinance institution', 'A bakery|0', 'A garage|0', 'A cinema|0', 'A microfinance institution is a financial institution.'],
      ['Which is a commercial bank?', 'A bank that takes savings and gives loans', 'Prints the money|1', 'Gives insurance cover only|2', 'Sells goods|0', 'A commercial bank takes savings and gives loans.'],
    ], [
      ['A group of workers save together and lend to each other. What is it?', 'A SACCO', 'A commercial bank|0', 'An insurance company|2', 'The Central Bank|1', 'Workers saving and lending together form a SACCO.'],
      ['Which body keeps an eye on all the banks in Kenya?', 'The Central Bank of Kenya', 'A SACCO|0', 'A commercial bank|0', 'An insurance company|2', 'The Central Bank of Kenya.'],
      ['A farmer insures his cows against disease. Which institution does he use?', 'An insurance company', 'A bank|0', 'A SACCO|0', 'The Central Bank|1', 'An insurance company.'],
      ['A small trader takes a small loan from a lender that serves the poor. What is it?', 'A microfinance institution', 'The Central Bank|1', 'An insurance company|2', 'A SACCO only for teachers|0', 'A microfinance institution.'],
      ['A person sends money by phone. Which provider does this?', 'A mobile money provider', 'An insurance company|2', 'The Central Bank|1', 'A SACCO|0', 'A mobile money provider.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Financial institutions handle money.', 'Step 2: A SACCO is one.', 'Step 3: So a butcher is one.', 'A butcher is not a financial institution.', 2],
      ['Which step is the mistake?', 'Step 1: The Central Bank is a regulator.', 'Step 2: It supervises banks.', 'Step 3: So it sells goods.', 'It supervises banks.', 2],
      ['Which step is the mistake?', 'Step 1: Insurance covers loss.', 'Step 2: A company provides it.', 'Step 3: So a bank provides insurance only.', 'An insurance company provides cover.', 2],
      ['Which step is the mistake?', 'Step 1: Microfinance serves small traders.', 'Step 2: It gives small loans.', 'Step 3: So it is a bakery.', 'It is a financial institution.', 2],
      ['Which step is the mistake?', 'Step 1: Mobile money moves cash.', 'Step 2: It uses phones.', 'Step 3: So it is not a financial service.', 'It is a financial service.', 2],
    ], [null, 'a', 'b']),
  ...T('fv', 'ENTREP.FINANCIAL_SERVICES.FIN_SERVICES', M('FV_LOAN', 'FV_SAVE', 'FV_SERVICE'),
    ['A loan is repaid with interest.', 'Savings are kept for planned needs.'], [
      ['What must be done with a loan?', 'Repay it with interest', 'Never repaid|0', 'Repaid without interest|0', 'Repaid only if you can|0', 'A loan is repaid with interest.'],
      ['What are savings for?', 'To keep for planned needs', 'To spend at once|1', 'Only for emergencies, never plans|1', 'To lend to friends|0', 'Savings are kept for planned needs.'],
      ['Which is a service of a bank?', 'Keeping savings', 'Selling cattle|2', 'Cooking food|2', 'Making shoes|2', 'Keeping savings is a bank service.'],
      ['What is interest on a loan?', 'An extra amount paid for borrowing', 'A gift from the bank|0', 'A tax|0', 'The amount borrowed|0', 'Interest is an extra amount paid for borrowing.'],
      ['Which is a service of an insurance company?', 'Giving cover against loss', 'Lends money|2', 'Keeps savings|2', 'Pays interest|0', 'Insurance gives cover against loss.'],
    ], [
      ['Achieng takes a loan to buy a sewing machine. What must she do?', 'Repay it with interest', 'Never repay it|0', 'Repay without interest|0', 'Forget it|0', 'Repay it with interest.'],
      ['Wekesa earns money and wants to buy a bicycle next year. What should he do?', 'Save for it', 'Spend it all now|1', 'Borrow and never repay|0', 'Lend it all to friends|1', 'Save for it.'],
      ['A trader keeps her shop money safely at a bank. Which service is this?', 'Savings', 'A loan|0', 'Insurance|2', 'Tax|0', 'Keeping money at a bank is savings.'],
      ['A farmer pays a small amount each month so a loss is covered. Which service is this?', 'Insurance', 'A loan|0', 'Savings|1', 'Tax|0', 'Monthly payments that cover a loss are insurance.'],
      ['A learner says a loan is free money. What can you tell her?', 'It must be repaid with interest', 'She is right|0', 'It is a gift|0', 'It is repaid without interest|0', 'A loan must be repaid with interest.'],
    ], [
      ['Which step is the mistake?', 'Step 1: A loan is borrowed money.', 'Step 2: It is repaid with interest.', 'Step 3: So a loan need not be repaid.', 'A loan must be repaid.', 2],
      ['Which step is the mistake?', 'Step 1: Savings build up over time.', 'Step 2: They help with planned needs.', 'Step 3: So savings should be spent at once.', 'Savings are for planned needs.', 2],
      ['Which step is the mistake?', 'Step 1: Banks offer services.', 'Step 2: Keeping savings is one.', 'Step 3: So selling cattle is a bank service.', 'Banks keep savings.', 2],
      ['Which step is the mistake?', 'Step 1: Interest is an extra amount.', 'Step 2: Borrowers pay it.', 'Step 3: So the bank pays it to the borrower.', 'The borrower pays interest.', 2],
      ['Which step is the mistake?', 'Step 1: Insurance covers loss.', 'Step 2: A premium is paid.', 'Step 3: So insurance is free for ever.', 'A premium is paid.', 2],
    ], [null, 'c', 'c']),
  ...T('gv', 'ENTREP.GOVERNMENT_AND_BUSINESS.GOV_BUSINESS', M('GV_PROTECT', 'GV_LICENCE', 'GV_HELP'),
    ['Government protects customers, collects tax and sets standards.', 'Businesses need a licence.'], [
      ['Why does government regulate business?', 'To protect customers', 'To harm business|0', 'To close shops|0', 'Only to give licences|1', 'Regulation protects customers.'],
      ['What do businesses need to operate legally?', 'A licence', 'No licence|1', 'Only a sign board|1', 'Only a bank account|1', 'A business needs a licence.'],
      ['How does government help business?', 'By providing roads and power', 'By closing roads|2', 'By banning trade|2', 'By running every shop|2', 'Government provides roads and power.'],
      ['Which is a reason for government involvement in business?', 'To collect taxes', 'To spoil goods|2', 'To raise prices|2', 'To own businesses|2', 'Government collects taxes for public services.'],
      ['Why does government set standards?', 'So goods are safe and good quality', 'To make goods costly|0', 'To hide goods|0', 'To slow trade|0', 'Standards keep goods safe and of good quality.'],
    ], [
      ['A shop sells expired food. How does government protect customers?', 'It inspects shops and punishes this', 'It ignores it|0', 'It praises the shop|0', 'It is only the buyer\'s problem|0', 'It inspects shops and punishes this.'],
      ['A trader opens a business without a licence. What is the problem?', 'He is breaking the law', 'Nothing is wrong|1', 'He is being clever|1', 'Only big shops need a licence|1', 'He is breaking the law.'],
      ['A new road makes it easy to bring goods to market. Who helped the business?', 'The government', 'Nobody|2', 'The traders alone|2', 'The weather only|2', 'The government built the road.'],
      ['A business pays tax every year. Why does government collect tax?', 'To pay for public services', 'To keep it in a vault|2', 'To pay only the President|2', 'To pay for parties|2', 'Tax pays for public services.'],
      ['A bakery meets the standard set by the bureau. What does this show?', 'The bread is safe and of good quality', 'Unsafe|0', 'More costly|0', 'Hidden|0', 'Meeting the standard shows the bread is safe and good.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Customers can be cheated.', 'Step 2: Government makes rules.', 'Step 3: So rules are meant to harm business.', 'Rules protect customers.', 2],
      ['Which step is the mistake?', 'Step 1: Businesses must register.', 'Step 2: They get a licence.', 'Step 3: So they need no licence.', 'They need a licence.', 2],
      ['Which step is the mistake?', 'Step 1: Roads help trade.', 'Step 2: Government builds roads.', 'Step 3: So government hinders business with roads.', 'Roads help business.', 2],
      ['Which step is the mistake?', 'Step 1: Government needs money.', 'Step 2: It collects taxes.', 'Step 3: So taxes are kept by officials.', 'Taxes pay for public services.', 2],
      ['Which step is the mistake?', 'Step 1: Standards protect users.', 'Step 2: Government sets them.', 'Step 3: So standards are optional for all.', 'Businesses must follow standards.', 2],
    ], [null, 'a', 'b']),
  ...T('tx', 'ENTREP.GOVERNMENT_AND_BUSINESS.TAXES', M('TX_VAT', 'TX_USE', 'TX_EGOV'),
    ['VAT is Value Added Tax; taxes pay for public services.', 'eCitizen is an e-Government service.'], [
      ['What does VAT stand for?', 'Value Added Tax', 'Very Added Tax|0', 'Valued Added Trade|0', 'Value And Trade|0', 'VAT is Value Added Tax.'],
      ['What are taxes used for?', 'Public services', 'Private spending|1', 'Only the government\'s salaries|1', 'Nothing useful|1', 'Taxes pay for public services.'],
      ['Which is an e-Government service?', 'eCitizen', 'M-Pesa|2', 'A kiosk|2', 'A bus stage|2', 'eCitizen is an e-Government service.'],
      ['Which is a tax on a worker\'s income?', 'PAYE', 'VAT|0', 'Customs duty|0', 'Excise duty|0', 'PAYE is tax on a worker\'s income.'],
      ['Which tax is paid on goods brought from another country?', 'Customs duty', 'PAYE|0', 'VAT only|0', 'Land rates|0', 'Customs duty is paid on imported goods.'],
    ], [
      ['A shop adds VAT to the price of goods. What does VAT mean?', 'Value Added Tax', 'Very Added Tax|0', 'Valued Added Trade|0', 'Value And Trade|0', 'VAT means Value Added Tax.'],
      ['Taxes build roads and schools. What does this show?', 'Taxes pay for public services', 'Taxes are wasted|1', 'Taxes are hidden|1', 'Taxes are only for the army|1', 'Taxes pay for public services.'],
      ['A trader registers her business online. Which service does she use?', 'eCitizen', 'M-Pesa|2', 'A bank app|2', 'A social media page|2', 'eCitizen registers businesses online.'],
      ['A worker has tax deducted from his salary each month. Which tax is it?', 'PAYE', 'VAT|0', 'Customs duty|0', 'Excise duty|0', 'Tax taken from a salary is PAYE.'],
      ['Goods are imported through the port and taxed. Which tax is this?', 'Customs duty', 'PAYE|0', 'VAT only|0', 'Land rates|0', 'Tax on imported goods is customs duty.'],
    ], [
      ['Which step is the mistake?', 'Step 1: VAT is added to goods.', 'Step 2: Its full name is Value Added Tax.', 'Step 3: So VAT means Very Added Tax.', 'VAT is Value Added Tax.', 2],
      ['Which step is the mistake?', 'Step 1: Government collects taxes.', 'Step 2: It spends them on services.', 'Step 3: So taxes are for private spending.', 'Taxes pay for public services.', 2],
      ['Which step is the mistake?', 'Step 1: e-Government uses the internet.', 'Step 2: eCitizen is an example.', 'Step 3: So a kiosk is an e-Government service.', 'eCitizen is an e-Government service.', 2],
      ['Which step is the mistake?', 'Step 1: PAYE is paid from salary.', 'Step 2: It is an income tax.', 'Step 3: So PAYE is a tax on goods from abroad.', 'Customs duty is on imports.', 2],
      ['Which step is the mistake?', 'Step 1: Businesses should follow tax rules.', 'Step 2: Paying tax is lawful.', 'Step 3: So hiding sales is acceptable.', 'Businesses must pay the right tax.', 2],
    ], [null, 'c', 'd']),
  ...T('bp', 'ENTREP.BUSINESS_PLAN.BUSINESS_PLAN', M('BPL_IMPORT', 'BPL_PART', 'BPL_MONEY'),
    ['A business plan guides the owner and helps get a loan.', 'The money plan shows costs and income.'], [
      ['Why write a business plan?', 'It guides the owner and helps get a loan', 'It is a waste of time|0', 'It is only for big companies|0', 'It replaces records|0', 'A business plan guides the owner and helps get a loan.'],
      ['Which is a component of a business plan?', 'The market', 'A football score|1', 'A weather report|1', 'A list of friends|1', 'The market is a component of a business plan.'],
      ['Which part shows costs and income?', 'The money plan', 'The title page|2', 'The market|1', 'The marketing plan|1', 'The money plan shows costs and income.'],
      ['Which part describes the customers?', 'The market', 'The money plan|2', 'The cover|1', 'The marketing plan|1', 'The market part describes the customers.'],
      ['Which part says how the goods will be promoted?', 'The marketing plan', 'The money plan|2', 'The market|1', 'The cover|1', 'The marketing plan says how goods are promoted.'],
    ], [
      ['A bank asks to see a business plan before giving a loan. Why?', 'It shows the business is well planned', 'It is a waste of time|0', 'Banks like long documents|0', 'It hides the business|0', 'The plan shows the business is well planned.'],
      ['A learner lists her customers and competitors in her plan. Which part is this?', 'The market', 'The money plan|2', 'The cover|1', 'The marketing plan|1', 'Customers and competitors are the market.'],
      ['A learner estimates start-up costs and expected sales. Which part is this?', 'The money plan', 'The title page|2', 'The market|1', 'The marketing plan|1', 'Costs and expected sales are the money plan.'],
      ['A learner plans posters and radio adverts. Which part is this?', 'The marketing plan', 'The money plan|2', 'The market|1', 'The cover|1', 'Posters and adverts are the marketing plan.'],
      ['A learner says a plan is a waste of time. What can you tell her?', 'It guides the owner and measures progress', 'She is right|0', 'It is only for banks|0', 'It replaces records|0', 'It guides the owner and measures progress.'],
    ], [
      ['Which step is the mistake?', 'Step 1: A plan guides the owner.', 'Step 2: It helps to get a loan.', 'Step 3: So a plan is a waste of time.', 'A plan is useful.', 2],
      ['Which step is the mistake?', 'Step 1: A plan has components.', 'Step 2: The market is one.', 'Step 3: So a football score is a component.', 'A football score is not a component.', 2],
      ['Which step is the mistake?', 'Step 1: The money plan shows costs.', 'Step 2: It shows expected income.', 'Step 3: So it is the title page.', 'It is a part of the plan.', 2],
      ['Which step is the mistake?', 'Step 1: A marketing plan promotes goods.', 'Step 2: It may use posters.', 'Step 3: So it has nothing to do with customers.', 'It targets customers.', 2],
      ['Which step is the mistake?', 'Step 1: Progress needs measuring.', 'Step 2: A plan sets goals.', 'Step 3: So a plan cannot measure progress.', 'A plan helps measure progress.', 2],
    ], [null, 'a', 'b']),
];
