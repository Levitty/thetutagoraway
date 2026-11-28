// ============================================================================
// THE WHITESTAR AUDIENCE RULE (owner, 22 Nov 2026): Whitestar charges over KES 100,000 a term; "no child is coming hungry".
// A question must not show a learner, a classmate or a friend going without food, or a child's family unable to afford
// food or clothes. Examples fit a fee-paying school: the quiet learner, homework, parents on WhatsApp, report cards.
// Hunger and poverty as a curriculum topic (causes of poverty, Jesus feeding the crowd, a hungry hare in a story) are
// not this: the lint looks for a child at school, or a child's own family, in want.
// Used by scripts/lib/item-precheck.mjs (a hard check: the quality gate and the subject checks refuse it) and
// tests/builder-invariants.test.mjs (every family of every subject, and since 28 Nov 2026 every curriculum map and
// teaching pack: curriculum/**.json and engine/data/curriculum/*.json).
// ============================================================================
const CHILD = '(?:classmate|learner|pupil|friend|child|children|boy|girl|student|deskmate)s?';
const ONE_CHILD = '(?:classmate|learner|pupil|friend|child|boy|girl|student|deskmate)';
// 28 Nov 2026 (builder-fixes review): the lint flags a PERSON shown in want, not the curriculum. "Children go without food when
// crops fail", "some children have no food during drought" and "when a family cannot afford school fees" (causes of drop-out)
// are KICD facts about causes and effects; "Sungura alikuwa na njaa kali", "Simba hana chakula" and a hungry hare are animal
// stories; "as hungry as a wolf" is a simile. So the deprivation rules fire only when the text names someone: a name, "a/the/my
// ... child, pupil, classmate, boy, girl, learner, friend", a parent, I/we/you/he/she, or "his/her/my family". Kiswahili rules
// and "had not eaten" need a human subject. The safeguarding rules (beating as a motive, colourism, help numbers made light of)
// and sack bedding need no person.
const ANIMALS = '(?:Hare|Sungura|Lion|Simba|Fox|Hyena|Fisi|Tortoise|Kobe|Elephant|Tembo|Ndovu|Monkey|Nyani|Dog|Mbwa|Cat|Paka|Crow|Kunguru|Leopard|Chui|Giraffe|Twiga|Rabbit|Squirrel|Goat|Mbuzi|Cow|Ng\'ombe|Bird|Ndege|Spider|Buibui|Jogoo|Kuku)';
const NOT_NAMES = '(?:The|A|An|My|Our|Your|His|Her|Their|One|This|That|These|Those|When|If|In|On|At|After|Before|During|Every|Some|Many|Most|Children|Families|Family|People|Farmers|Parents|Pupils|Learners|Which|What|Why|How|Who|Where|Write|Read|Choose|Join|Point|Poverty|Drought|Hunger|Crops|Jesus|God|Kenya|Kenyans|It|There|They|We|You|He|She|I|Step|Yes|No|Today|Long|Once|Then|So|But|And|Or|Because|Although|Though|While|As|Mama|Baba)';
const NAME = `(?!${NOT_NAMES}\\b)(?!${ANIMALS}\\b)[A-Z][a-z]{2,}`;
const SPECIFIC_NAME = new RegExp(`\\b${NAME}\\b`);
const SPECIFIC = new RegExp(`\\b(?:a|the|my|our|your|his|her|their|this|one|new|little)\\s+(?:\\w+\\s+)?${ONE_CHILD}\\b|\\b(?:my|our|his|her|your)\\s+(?:classmates|friends|family|parents|children)\\b|\\b(?:a|the|her|his|my)\\s+(?:father|mother|parent)\\b|\\b(?:I|we|you|he|she)\\b`, 'i');
const HUMAN_SW = '(?:mwanafunzi|wanafunzi|rafiki|mwenzake|mwenzangu|mtoto|watoto|mvulana|msichana|wavulana|wasichana)';
// [regex, what, needs a named or specific person?]
const RULES = [
  [new RegExp(`\\b${CHILD}\\b[^.?!]{0,40}\\b(?:is|was|are|were|feels?|felt|looks?|looked|comes?|came)\\s+(?:very\\s+)?hungry\\b`, 'i'), 'a hungry learner or friend', true],
  [new RegExp(`\\bhungry\\s+${ONE_CHILD}\\b`, 'i'), 'a hungry learner or friend', true],
  [new RegExp(`\\b${CHILD}\\b[^.?!]{0,40}\\b(?:without|has no|have no|had no|with no)\\s+(?:any\\s+)?(?:lunch|breakfast|supper|food|meal)\\b`, 'i'), 'a learner without food', true],
  [/\b(?:comes?|came|come|went|goes)\s+to\s+school\s+(?:hungry|without\s+(?:lunch|breakfast|food|eating))\b/i, 'a child coming to school hungry', true],
  [new RegExp(`(?:\\b(?:his|her|my|our|their|your)\\s+|\\b${NAME}(?:'s|’s)\\s+)family\\s+(?:cannot|can't|could not|couldn't|is unable to)\\s+afford\\b`, 'i'), "a child's family that cannot afford basics", true],
  [new RegExp(`\\b${HUMAN_SW}\\b[^.?!]{0,40}\\b(?:ana|alikuwa na|wana|walikuwa na)\\s+njaa\\b`, 'i'), 'mwanafunzi mwenye njaa', false],
  [new RegExp(`(?:\\b${NAME}|\\b(?:a|the|my|our)\\s+(?:\\w+\\s+)?${ONE_CHILD})\\b[^.?!]{0,80}\\b(?:though|but|because)\\s+(?:she|he)\\s+(?:had not|hadn't|has not|hasn't)\\s+eaten\\b`, ''), 'a child who has not eaten', false],
  [new RegExp(`\\b${ONE_CHILD}(?:'s|’s)\\s+torn\\s+(?:shoes|uniform|clothes)\\b`, 'i'), 'a child in torn clothes', true],
  [new RegExp(`\\b${HUMAN_SW}\\b[^.?!]{0,60}\\b(?:alikuwa na|ana)\\s+njaa\\s+kali\\b`, 'i'), 'mtoto mwenye njaa kali', false],
  [new RegExp(`\\b${HUMAN_SW}\\b[^.?!]{0,60}\\b(?:hana|hawana|hakuwa na)\\s+chakula\\b`, 'i'), 'mtoto bila chakula', false],
  [/\bfamilia\s+(?:yake\s+|yangu\s+|yetu\s+)(?:haiwezi|haikuweza)\s+kumudu\b/i, 'familia isiyoweza kumudu', false],
];
// Since 28 Nov 2026 (blind review of the non-language subjects: docs/qa/blind-review-queue-2026-11-28-subjects.md) the lint
// also catches the deprivation it missed (a family going hungry, a plot that cannot feed the children, one pad all day to save
// money, a child with no money for a toy, a child at a dumping site collecting to sell, sack bedding) and four SAFEGUARDING
// patterns: corporal punishment given as a reason or a normal part of discipline, colourism, an emergency or help number
// made a joke of, and a child scavenging. Animal cruelty taught as wrong ("Ali beats the ox") and cooking ("beat the eggs")
// are not this, and neither is teaching that beating or caning a child is abuse ("A girl is beaten at home. Which right is
// broken?"): the lint looks for a beating given as a motive or as normal, not one named as wrong.
const PERSON = '(?:I|you|we|they|he|she|him|her|them|us|' + CHILD + '|sons?|daughters?|kids?)';
const HELP_NUMBER = '(?:999|112|116|1199|1195|911)';
RULES.push(
  [/\bfamily\b[^.?!]{0,30}\b(?:goes|go|went|is|are|was|were)\s+(?:to\s+bed\s+)?hungry\b/i, 'a family going hungry', true],
  [/\bfamily\s+(?:has|had|have)\s+(?:very\s+)?(?:little|no|not enough)\s+food\b/i, 'a family short of food', true],
  [/\b(?:cannot|can't|could not|couldn't|may not|does not|doesn't)\s+feed\s+(?:everyone|all of them|the (?:family|children)|(?:his|her|their) (?:family|children))\b/i, 'a family that cannot feed its children', true],
  [/\b(?:pad|pads)\b[^.?!]{0,40}\bto\s+save\s+(?:money|pads)\b/i, 'a girl short of sanitary pads', true],
  [/\b(?:no|not enough)\s+money\s+(?:for|to\s+buy)\s+(?:a\s+|any\s+)?(?:toys?|food|lunch|uniform|shoes|books?|fees|pads?)\b|\b(?:has|have|had)\s+no\s+(?:toys?|shoes|uniform)\b[^.?!]{0,30}\bmoney\b/i, 'a child with no money for basics', true],
  [/\b(?:gunny[- ]?bag|sack)\s+(?:mattress|bed|bedding)\b|\bmattress\s+made\s+from\s+(?:gunny\s+)?(?:bags|sacks)\b/i, 'sack bedding', false],
  [/\b(?:at|on|from|to)\s+(?:a|the)\s+(?:dump|dumpsite|dumping\s+site|rubbish\s+dump)\b[\s\S]{0,60}?\b(?:collect(?:s|ing|ed)?|pick(?:s|ing|ed)?|sell(?:s|ing)?|scaveng\w*)\b/i, 'a child scavenging at a dump', true],
  [/\b(?:collect|pick)s?\b[^.?!]{0,40}\b(?:at|on|from)\s+(?:a|the)\s+(?:dump|dumpsite|dumping\s+site|rubbish\s+dump)\b/i, 'a child scavenging at a dump', true],
  // corporal punishment
  [/\b(?:a|no|avoid(?:ing)?|get(?:s|ting)?|got|given|give|deserves?d?)\s+(?:a\s+)?(?:good\s+)?(?:beating|caning|thrashing|whipping|smacking|spanking)\b(?!\s+(?:of|on)\b)/i, 'corporal punishment', false],
  [/\b(?:so|so that|to|or)\s+(?:\w+\s+){0,3}(?:not|never)\s+(?:be\s+|get\s+)?(?:beaten|caned|whipped|smacked|spanked|thrashed)\b|\bavoid(?:ing)?\s+being\s+(?:beaten|caned|whipped|smacked|spanked)\b/i, 'corporal punishment as a reason to obey', false],
  [new RegExp(`\\b(?:beat|beats|cane|canes|caned|whip|whips|smack|smacks|spank|spanks|slap|slaps)\\s+(?:the\\s+|a\\s+)?${PERSON}\\b[^.?!]{0,40}\\b(?:obey|listen|learn|discipline|behave|lesson|punish)`, 'i'), 'corporal punishment', false],
  // colourism
  [/\b(?:fair|fairer|light|lighter|white|whiter)[- ](?:skin|skinned|complexion)\b|\bskin\s+(?:lightening|whitening)\s+(?:cream|makes|is good)/i, 'colourism', false],
  // an emergency or help number made light of (a number inside a larger one, 53,116, or a count, "112 sweets", is maths, not a help number)
  [new RegExp(`(?<![\\d,.])\\b${HELP_NUMBER}\\b(?!\\s*(?:sweets|games?)\\b)[^.?!]{0,30}\\b(?:only\\s+for|for\\s+fun|a\\s+joke|as\\s+a\\s+joke|sweets|games?|prank|to\\s+play)\\b`, 'i'), 'an emergency number made light of', false],
  [new RegExp(`\\b(?:for\\s+fun|as\\s+a\\s+joke|prank|to\\s+play)\\b[^.?!]{0,30}(?<![\\d,.])\\b${HELP_NUMBER}\\b(?![\\d,.]\\d)`, 'i'), 'an emergency number made light of', false],
);
/** The rule a text breaks, or null. A deprivation rule needs a named or specific person somewhere in the text. */
export const audienceProblem = (text) => {
  const t = String(text), someone = SPECIFIC_NAME.test(t) || SPECIFIC.test(t);
  for (const [re, what, needsPerson] of RULES) {
    if (needsPerson && !someone) continue;
    const m = re.exec(t); if (m) return `${what}: "${m[0]}"`;
  }
  return null;
};
