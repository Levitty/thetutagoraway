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
/** The rule a text breaks, or null. */
export const audienceProblem = (text) => {
  for (const [re, what] of RULES) { const m = re.exec(String(text)); if (m) return `${what}: "${m[0]}"`; }
  return null;
};
