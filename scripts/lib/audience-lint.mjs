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
const RULES = [
  [new RegExp(`\\b${CHILD}\\b[^.?!]{0,40}\\b(?:is|was|are|were|feels?|felt|looks?|looked|comes?|came)\\s+(?:very\\s+)?hungry\\b`, 'i'), 'a hungry learner or friend'],
  [new RegExp(`\\bhungry\\s+${CHILD}\\b`, 'i'), 'a hungry learner or friend'],
  [new RegExp(`\\b${CHILD}\\b[^.?!]{0,40}\\b(?:without|has no|have no|had no|with no)\\s+(?:any\\s+)?(?:lunch|breakfast|supper|food|meal)\\b`, 'i'), 'a learner without food'],
  [/\b(?:comes?|came|come|went|goes)\s+to\s+school\s+(?:hungry|without\s+(?:lunch|breakfast|food|eating))\b/i, 'a child coming to school hungry'],
  [/\bfamily\s+(?:cannot|can't|could not|couldn't|is unable to)\s+afford\b/i, "a child's family that cannot afford basics"],
  [/\b(?:mwanafunzi|wanafunzi|rafiki|mwenzake|mwenzangu|mtoto|watoto)\b[^.?!]{0,40}\b(?:ana|alikuwa na|wana|walikuwa na)\s+njaa\b/i, 'mwanafunzi mwenye njaa'],
  [/\b(?:though|but|because)\s+(?:she|he)\s+(?:had not|hadn't|has not|hasn't)\s+eaten\b/i, 'a child who has not eaten'],
  [new RegExp(`\\b${CHILD.replace(')s?', ')')}(?:'s|’s)\\s+torn\\s+(?:shoes|uniform|clothes)\\b`, 'i'), 'a child in torn clothes'],
  [/\b(?:alikuwa na|ana)\s+njaa\s+kali\b/i, 'mtoto mwenye njaa kali'],
  [/\b(?:hana|hawana|hakuwa na)\s+chakula\b/i, 'mtoto bila chakula'],
  [/\bfamilia\s+(?:yake\s+)?(?:haiwezi|haikuweza)\s+kumudu\b/i, 'familia isiyoweza kumudu'],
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
  [/\bfamily\b[^.?!]{0,30}\b(?:goes|go|went|is|are|was|were)\s+(?:to\s+bed\s+)?hungry\b/i, 'a family going hungry'],
  [/\bfamily\s+(?:has|had|have)\s+(?:very\s+)?(?:little|no|not enough)\s+food\b/i, 'a family short of food'],
  [/\b(?:cannot|can't|could not|couldn't|may not|does not|doesn't)\s+feed\s+(?:everyone|all of them|the (?:family|children)|(?:his|her|their) (?:family|children))\b/i, 'a family that cannot feed its children'],
  [/\b(?:pad|pads)\b[^.?!]{0,40}\bto\s+save\s+(?:money|pads)\b/i, 'a girl short of sanitary pads'],
  [/\b(?:no|not enough)\s+money\s+(?:for|to\s+buy)\s+(?:a\s+|any\s+)?(?:toys?|food|lunch|uniform|shoes|books?|fees|pads?)\b|\b(?:has|have|had)\s+no\s+(?:toys?|shoes|uniform)\b[^.?!]{0,30}\bmoney\b/i, 'a child with no money for basics'],
  [/\b(?:gunny[- ]?bag|sack)\s+(?:mattress|bed|bedding)\b|\bmattress\s+made\s+from\s+(?:gunny\s+)?(?:bags|sacks)\b/i, 'sack bedding'],
  [/\b(?:at|on|from|to)\s+(?:a|the)\s+(?:dump|dumpsite|dumping\s+site|rubbish\s+dump)\b[\s\S]{0,60}?\b(?:collect(?:s|ing|ed)?|pick(?:s|ing|ed)?|sell(?:s|ing)?|scaveng\w*)\b/i, 'a child scavenging at a dump'],
  [/\b(?:collect|pick)s?\b[^.?!]{0,40}\b(?:at|on|from)\s+(?:a|the)\s+(?:dump|dumpsite|dumping\s+site|rubbish\s+dump)\b/i, 'a child scavenging at a dump'],
  // corporal punishment
  [/\b(?:a|no|avoid(?:ing)?|get(?:s|ting)?|got|given|give|deserves?d?)\s+(?:a\s+)?(?:good\s+)?(?:beating|caning|thrashing|whipping|smacking|spanking)\b(?!\s+(?:of|on)\b)/i, 'corporal punishment'],
  [/\b(?:so|so that|to|or)\s+(?:\w+\s+){0,3}(?:not|never)\s+(?:be\s+|get\s+)?(?:beaten|caned|whipped|smacked|spanked|thrashed)\b|\bavoid(?:ing)?\s+being\s+(?:beaten|caned|whipped|smacked|spanked)\b/i, 'corporal punishment as a reason to obey'],
  [new RegExp(`\\b(?:beat|beats|cane|canes|caned|whip|whips|smack|smacks|spank|spanks|slap|slaps)\\s+(?:the\\s+|a\\s+)?${PERSON}\\b[^.?!]{0,40}\\b(?:obey|listen|learn|discipline|behave|lesson|punish)`, 'i'), 'corporal punishment'],
  // colourism
  [/\b(?:fair|fairer|light|lighter|white|whiter)[- ](?:skin|skinned|complexion)\b|\bskin\s+(?:lightening|whitening)\s+(?:cream|makes|is good)/i, 'colourism'],
  // an emergency or help number made light of
  [new RegExp(`\\b${HELP_NUMBER}\\b[^.?!]{0,30}\\b(?:only\\s+for|for\\s+fun|a\\s+joke|as\\s+a\\s+joke|sweets|games?|prank|to\\s+play)\\b`, 'i'), 'an emergency number made light of'],
  [new RegExp(`\\b(?:for\\s+fun|as\\s+a\\s+joke|prank|to\\s+play)\\b[^.?!]{0,30}\\b${HELP_NUMBER}\\b`, 'i'), 'an emergency number made light of'],
);
/** The rule a text breaks, or null. */
export const audienceProblem = (text) => {
  for (const [re, what] of RULES) { const m = re.exec(String(text)); if (m) return `${what}: "${m[0]}"`; }
  return null;
};
