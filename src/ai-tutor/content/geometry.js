// ============================================================================
// GEOMETRY CONTENT (numeric) — angle facts, polygon angles, Pythagoras, basic
// trig. Visual/constructive geometry (loci, transformations, bearings) needs a
// graphical answer mode and is intentionally left to that work.
// ============================================================================

import { accepts, hintLadder, randInt, pick, coin, withWorkedExample } from './schema.js';

const r1 = (x) => Math.round(x * 10) / 10;

// ---- missing angle in a triangle (sum = 180) ----
export function buildTriangleAngle() {
  let a, b, value;
  do {
    a = randInt(30, 80); b = randInt(30, 80); value = 180 - a - b;
  } while (value === a || value === b);   // the answer must not equal a given angle
  return {
    type: 'triangle-angle', instruction: 'Find the missing angle.',
    question: `Two angles of a triangle are ${a}° and ${b}°. Find the third angle.`,
    answer: `${value}`, accepts: accepts(`${value}`, `${value}°`),
    hints: hintLadder('The angles in a triangle add up to 180°.', `180 − ${a} − ${b}.`),
    solution: { steps: [{ text: 'Angles in a triangle sum to 180°.', expr: `180 − ${a} − ${b} = ${value}°` }], answer: `${value}` },
    misconceptions: [{ when: `${360 - a - b}`, feedback: 'Triangle angles sum to 180°, not 360°.' }],
    verify: { kind: 'fraction', value },
  };
}

// ---- angles on a straight line / at a point ----
export function buildAnglesLine() {
  const atPoint = coin();
  const total = atPoint ? 360 : 180;
  const known = atPoint ? [randInt(60, 120), randInt(60, 120)] : [randInt(40, 130)];
  const value = total - known.reduce((s, x) => s + x, 0);
  if (value < 10) return buildAnglesLine();
  return {
    type: 'angles-line', instruction: 'Find the missing angle.',
    question: atPoint
      ? `Angles at a point: ${known.join('°, ')}° and x° together make a full turn. Find x.`
      : `Angles on a straight line: ${known[0]}° and x° together. Find x.`,
    answer: `${value}`, accepts: accepts(`${value}`, `${value}°`),
    hints: hintLadder(atPoint ? 'Angles at a point add up to 360°.' : 'Angles on a straight line add up to 180°.',
      `${total} − ${known.join(' − ')}.`),
    solution: { steps: [{ text: `They sum to ${total}°.`, expr: `${total} − ${known.join(' − ')} = ${value}°` }], answer: `${value}` },
    misconceptions: [], verify: { kind: 'fraction', value },
  };
}

// ---- polygon interior angle sum / each interior angle ----
export function buildPolygonAngles() {
  const askEach = coin();
  // for the sum question, n = 3 gives 180° — the same 180° printed in the formula hint
  // Each angle is only asked where it is a whole number of degrees: a regular
  // 7-gon gives 128.571428…°, and its key rejected 128.57 and 128.6 (F16).
  const n = askEach ? pick([3, 4, 5, 6, 8, 9, 10, 12]) : randInt(4, 10);
  const total = (n - 2) * 180;
  const value = askEach ? total / n : total;
  return {
    type: 'polygon-angles',
    instruction: askEach ? 'Find each interior angle of the regular polygon.' : 'Find the sum of the interior angles.',
    question: askEach
      ? `Find each interior angle of a regular ${n}-sided polygon.`
      : `Find the sum of the interior angles of a ${n}-sided polygon.`,
    answer: `${value}`, accepts: accepts(`${value}`, `${value}°`),
    hints: hintLadder('Interior angle sum = (n − 2) × 180°.',
      askEach ? `n = ${n}, so the sum is ${total}°.` : `n = ${n} — substitute into (n − 2) × 180°.`,
      askEach ? `Divide the sum by ${n} (regular polygon).` : 'Work the formula out step by step.'),
    solution: { steps: [
      { text: 'Sum = (n − 2) × 180°.', expr: `(${n} − 2) × 180 = ${total}°` },
      ...(askEach ? [{ text: `Each angle = sum ÷ ${n}.`, expr: `${total} ÷ ${n} = ${value}°` }] : [])], answer: `${value}` },
    misconceptions: [], verify: { kind: 'fraction', value },
  };
}

// ---- Pythagoras (uses triples for clean answers) ----
const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [20, 21, 29]];
export function buildPythagoras() {
  const [a, b, c] = pick(TRIPLES);
  const findHyp = coin();
  const value = findHyp ? c : b;
  return {
    type: 'pythagoras', instruction: 'Find the missing side.',
    question: findHyp
      ? `A right-angled triangle has the two shorter sides ${a} and ${b}. Find the hypotenuse.`
      : `A right-angled triangle has hypotenuse ${c} and one shorter side ${a}. Find the other side.`,
    answer: `${value}`, accepts: accepts(`${value}`),
    hints: hintLadder('Pythagoras: a² + b² = c² (c is the hypotenuse).',
      findHyp ? `${a}² + ${b}² = c².` : `${a}² + b² = ${c}², so b² = ${c}² − ${a}².`),
    solution: { steps: [
      { text: 'Apply a² + b² = c².', expr: findHyp ? `${a}² + ${b}² = ${a * a + b * b}` : `b² = ${c * c} − ${a * a} = ${value * value}` },
      { text: 'Square-root.', expr: `${value}` }], answer: `${value}` },
    misconceptions: [{ when: findHyp ? `${a + b}` : `${c - a}`, feedback: 'You can’t just add/subtract the sides — square them, then square-root.' }],
    verify: { kind: 'fraction', value },
  };
}

// ---- basic trigonometry (find a side, to 1 d.p.) ----
export function buildTrigRatio() {
  const angle = pick([30, 40, 50, 60]);
  const hyp = randInt(6, 20);
  const findOpp = coin();
  const value = r1(findOpp ? hyp * Math.sin(angle * Math.PI / 180) : hyp * Math.cos(angle * Math.PI / 180));
  return {
    type: 'trig-ratio', instruction: 'Find the side (to 1 d.p.).',
    question: `In a right-angled triangle the hypotenuse is ${hyp} and one angle is ${angle}°. Find the ${findOpp ? 'opposite' : 'adjacent'} side. (1 d.p.)`,
    answer: `${value}`, accepts: accepts(`${value}`),
    hints: hintLadder('SOH-CAH-TOA.',
      findOpp ? 'sin = opposite ÷ hypotenuse, so opposite = hyp × sin(angle).' : 'cos = adjacent ÷ hypotenuse, so adjacent = hyp × cos(angle).',
      `${hyp} × ${findOpp ? 'sin' : 'cos'}(${angle}°).`),
    solution: { steps: [
      { text: findOpp ? 'opposite = hyp × sin(angle).' : 'adjacent = hyp × cos(angle).', expr: `${hyp} × ${findOpp ? 'sin' : 'cos'}(${angle}°)` },
      { text: 'Evaluate (1 d.p.).', expr: `${value}` }], answer: `${value}` },
    misconceptions: [], verify: { kind: 'fraction', value: findOpp ? hyp * Math.sin(angle * Math.PI / 180) : hyp * Math.cos(angle * Math.PI / 180), tol: 0.1 },
  };
}


// ============================================================================
// CAMBRIDGE GAP FILL — Stage 8-9 geometry: parallel-line angles, congruence
// tests, similar figures, construction facts, bearings.
// ============================================================================

// ---- G8: angles with parallel lines ----
export function buildParallelAngles() {
  const a = randInt(35, 145);
  const rel = pick(['alternate', 'corresponding', 'co-interior', 'vertically opposite']);
  const equal = rel !== 'co-interior';
  const value = equal ? a : 180 - a;
  const other = equal ? 180 - a : a;
  const NICK = {
    alternate: 'alternate angles (the Z shape)',
    corresponding: 'corresponding angles (the F shape)',
    'co-interior': 'co-interior angles (the C shape)',
    'vertically opposite': 'vertically opposite angles (the X shape)',
  }[rel];
  return {
    type: 'parallel-angles', instruction: 'Name the relationship, then use its rule.',
    question: `Two parallel lines are crossed by a straight line. One angle is ${a}°. Find the ${rel} angle.`,
    answer: `${value}`, accepts: accepts(`${value}`, `${value}°`),
    hints: hintLadder(`Picture the letter: ${NICK}.`,
      equal ? 'Do the two angles look the same size, or do they make a straight line together?' : 'Co-interior angles ADD UP TO 180°.',
      equal ? `${rel[0].toUpperCase() + rel.slice(1)} angles are EQUAL.` : `180 − ${a}.`),
    solution: { steps: [
      { text: `Identify the pair: ${NICK}.`, expr: rel },
      { text: equal ? 'These are equal.' : 'These are supplementary (sum 180°).', expr: equal ? `${value}°` : `180 − ${a} = ${value}°` }], answer: `${value}` },
    misconceptions: other !== value ? [{ when: `${other}`, feedback: equal
      ? `You supplemented — but ${rel} angles are EQUAL. Only co-interior (C-shape) angles add to 180°.`
      : 'Co-interior (C-shape) angles are NOT equal — they add up to 180°.' }] : [],
    verify: { kind: 'fraction', value },
  };
}

// ---- G8: which congruence test? ----
export function buildCongruenceTest() {
  const cases = [
    { desc: 'all three sides of one triangle equal the three sides of the other', test: 'SSS', trap: null },
    { desc: 'two sides and the angle BETWEEN them match', test: 'SAS', trap: ['SSA', 'the angle must be INCLUDED — between the two sides — for this test'] },
    { desc: 'two angles and the side between them match', test: 'ASA', trap: null },
    { desc: 'both are right-angled, with equal hypotenuses and one other pair of equal sides', test: 'RHS', trap: ['SAS', 'with a right angle, hypotenuse and a side, the test has its own name'] },
  ];
  // Half the time the same four tests are given as two named triangles with
  // their measurements, so a sitting has many different questions (F14).
  const [A, B, C] = pick([['A', 'B', 'C'], ['D', 'E', 'F'], ['K', 'L', 'M'], ['X', 'Y', 'Z']]);
  const [P, Q, R] = pick([['P', 'Q', 'R'], ['L', 'M', 'N'], ['S', 'T', 'U']].filter(t => !t.includes(A) && !t.includes(B) && !t.includes(C)));
  const pair = (x, y, v, u) => `${x} = ${y} = ${v}${u}`;
  const measured = () => {
    const test = pick(['SSS', 'SAS', 'ASA', 'RHS']);
    const named = `In triangles ${A}${B}${C} and ${P}${Q}${R}`;
    if (test === 'SSS') {
      const a = randInt(4, 9); let b = randInt(4, 9); while (b === a) b = randInt(4, 9);
      let c = randInt(Math.abs(a - b) + 1, a + b - 1); while (c === a || c === b) c = randInt(Math.abs(a - b) + 1, a + b - 1);
      return { test, desc: `${named}, ${pair(A + B, P + Q, a, ' cm')}, ${pair(B + C, Q + R, b, ' cm')} and ${pair(C + A, R + P, c, ' cm')}`, trap: null };
    }
    if (test === 'SAS') {
      const a = randInt(4, 9), b = randInt(4, 9), t = pick([40, 50, 65, 70, 110, 120]);
      return { test, desc: `${named}, ${pair(A + B, P + Q, a, ' cm')}, angle ${B} = angle ${Q} = ${t}° and ${pair(B + C, Q + R, b, ' cm')}`, trap: ['SSA', 'the angle must be INCLUDED — between the two sides — for this test'] };
    }
    if (test === 'ASA') {
      const x = pick([35, 40, 50, 55, 60, 70]), y = pick([45, 65, 75, 80]), a = randInt(4, 9);
      return { test, desc: `${named}, angle ${A} = angle ${P} = ${x}°, ${pair(A + B, P + Q, a, ' cm')} and angle ${B} = angle ${Q} = ${y}°`, trap: null };
    }
    const h = randInt(10, 15), l = randInt(5, h - 2);
    return { test, desc: `${named}, angle ${C} = angle ${R} = 90°, the hypotenuses ${pair(A + B, P + Q, h, ' cm')} and ${pair(B + C, Q + R, l, ' cm')}`, trap: ['SAS', 'with a right angle, hypotenuse and a side, the test has its own name'] };
  };
  const c = Math.random() < 0.5 ? pick(cases) : measured();
  return {
    type: 'congruence-test', instruction: 'Answer with the test name (SSS, SAS, ASA or RHS).',
    question: c.desc.startsWith('In triangles') ? `${c.desc}. Which congruence test proves they are congruent?` : `Two triangles are such that ${c.desc}. Which congruence test proves they are congruent?`,
    answer: c.test, accepts: accepts(c.test),
    hints: hintLadder('The four tests are SSS, SAS, ASA and RHS.',
      'Match what is given — Sides and Angles, in the order they appear.',
      c.test === 'RHS' ? 'Right angle + Hypotenuse + Side has its own test.' : `Count the S\u2019s and A\u2019s in the description.`),
    solution: { steps: [
      { text: 'List what matches.', expr: c.desc },
      { text: 'Name the test.', expr: c.test }], answer: c.test },
    misconceptions: c.trap ? [{ when: c.trap[0], feedback: c.trap[1] }] : [],
    verify: { kind: 'exact', value: c.test },
  };
}

// ---- G8: similar figures — find the missing side ----
export function buildSimilarity() {
  const k = pick([2, 3, 1.5, 2.5]);
  const a = pick([4, 6, 8, 10]);
  let b = randInt(3, 9);
  const A = a * k;                      // matching pair reveals the scale factor
  // the asked side must differ from the given pair, and its answer must not
  // equal any length already printed in the question
  while (b === a || b * k === a || b * k === A) b = randInt(3, 9);
  const value = b * k;
  if (!Number.isInteger(A) || !Number.isInteger(value)) return buildSimilarity();
  const additive = b + (A - a);
  return {
    type: 'similarity', instruction: 'Find the scale factor first.',
    question: `Two triangles are similar. A ${a} cm side matches a ${A} cm side. What does a ${b} cm side of the small triangle match?`,
    answer: `${value}`, accepts: accepts(`${value}`, `${value}cm`),
    hints: hintLadder('Similar means one is an enlargement of the other — same shape, scaled.',
      `Scale factor = ${A} ÷ ${a} = ${k}.`,
      `Multiply: ${b} × ${k}.`),
    solution: { steps: [
      { text: 'Scale factor from the matching pair.', expr: `${A}/${a} = ${k}` },
      { text: 'Every length scales by the same factor.', expr: `${b} × ${k} = ${value} cm` }], answer: `${value}` },
    misconceptions: additive !== value ? [{ when: `${additive}`, feedback: `Enlargement MULTIPLIES lengths — it doesn't add the same amount to each side. Use the scale factor ${k}.` }] : [],
    verify: { kind: 'fraction', value },
  };
}

// ---- G9: construction facts (what the classical constructions produce) ----
export function buildConstructionFacts() {
  const cases = [
    { q: 'Constructing an equilateral triangle on a segment produces which angle (in degrees)?', a: '60', hint: 'All three angles of an equilateral triangle are equal, and they must total 180°.', wrong: ['90', 'That is a right angle — equilateral triangles have three EQUAL angles summing to 180°.'] },
    { q: 'A perpendicular bisector meets its segment at which angle (in degrees)?', a: '90', hint: '"Perpendicular" means at right angles.', wrong: null },
    { q: 'To construct a 30° angle, you first construct 60° and then do what to it? (one word)', a: 'bisect', hint: 'Half of 60° is 30°.', wrong: null },
    { q: 'To construct 45°, you bisect an angle of how many degrees?', a: '90', hint: 'Half of what gives 45?', wrong: null },
    { q: 'Every point on the perpendicular bisector of AB is the same distance from A and from which point?', a: 'B', hint: 'That equidistance is exactly what the bisector construction guarantees.', wrong: null },
    { q: 'An angle bisector splits a 74° angle into two angles of how many degrees each?', a: '37', hint: 'Bisect means cut exactly in half.', wrong: ['74', 'Bisecting HALVES the angle.'] },
  ];
  const c = pick(cases);
  return {
    type: 'construction-fact', instruction: 'Compass-and-ruler thinking.',
    question: c.q,
    answer: c.a, accepts: accepts(c.a, /^\d+$/.test(c.a) ? `${c.a}°` : null),
    hints: hintLadder('Think about what the construction guarantees, not how it looks.', c.hint),
    solution: { steps: [{ text: c.hint, expr: c.a }], answer: c.a },
    misconceptions: c.wrong ? [{ when: c.wrong[0], feedback: c.wrong[1] }] : [],
    verify: { kind: 'exact', value: c.a },
  };
}

// ---- G9: bearings — three figures, clockwise from North ----
export function buildBearings() {
  const kind = pick(['compass', 'back', 'compass']);
  if (kind === 'compass') {
    const cases = [
      { desc: 'due East', v: 90 }, { desc: 'due South', v: 180 }, { desc: 'due West', v: 270 },
      ...[randInt(10, 80)].map(x => ({ desc: `N ${x}° E`, v: x })),
      ...[randInt(10, 80)].map(x => ({ desc: `S ${x}° E`, v: 180 - x })),
      ...[randInt(10, 80)].map(x => ({ desc: `S ${x}° W`, v: 180 + x })),
      ...[randInt(10, 80)].map(x => ({ desc: `N ${x}° W`, v: 360 - x })),
    ];
    const c = pick(cases);
    const three = `${c.v}`.padStart(3, '0');
    return {
      type: 'bearing-compass', instruction: 'Bearings: three figures, measured CLOCKWISE from North.',
      question: `A ship sails ${c.desc}. Write this as a three-figure bearing.`,
      answer: three, accepts: accepts(three, `${c.v}`, `${c.v}°`, `${three}°`),
      hints: hintLadder('Start facing North and turn clockwise.',
        // The quarter/half/three-quarter table names 090, 180 and 270 — which
        // ARE the answers for due East/South/West, so it can only be shown
        // when the answer isn't one of them.
        [90, 180, 270].includes(c.v)
          ? 'Face North, then turn clockwise until you face that way. How much of a full turn was it?'
          : 'A quarter turn clockwise is 090°, a half turn is 180°, three quarters is 270°.',
        `Work out how far clockwise from North "${c.desc}" is, then write it with three figures.`),
      solution: { steps: [
        { text: 'Measure clockwise from North.', expr: c.desc },
        { text: 'Write with three figures.', expr: `${three}°` }], answer: three },
      misconceptions: [],
      verify: { kind: 'fraction', value: c.v },
    };
  }
  const theta = randInt(20, 160);
  const value = theta + 180;
  const wrong = 180 - theta;
  const three = (n) => `${n}`.padStart(3, '0');
  return {
    type: 'back-bearing', instruction: 'The return journey.',
    question: `The bearing of town B from town A is ${three(theta)}°. What is the bearing of A from B?`,
    answer: three(value), accepts: accepts(three(value), `${value}`, `${value}°`),
    hints: hintLadder('Coming back, you face the exact opposite direction.',
      'Opposite direction = half a turn = 180°.',
      `${theta} + 180.`),
    solution: { steps: [
      { text: 'The back-bearing is half a turn away.', expr: `${theta}° + 180°` },
      { text: 'Evaluate (subtract 360° if it passes a full turn).', expr: `${three(value)}°` }], answer: three(value) },
    misconceptions: wrong !== value ? [{ when: `${wrong}`, feedback: `Don't subtract from 180° — turning to face BACK is a 180° turn, so ADD 180 (mod 360).` }] : [],
    verify: { kind: 'fraction', value },
  };
}


// ---- G9: loci — the set of points satisfying a condition -------------------
// Was a single hard-coded question ("the locus equidistant from two points is
// a...?"), so a student saw the identical prompt every time. Loci is really
// four rules plus their intersections, taught through real situations — a goat
// tethered to a post, a path kept equidistant from two walls.
export function buildLoci() {
  const kind = pick(['rule', 'context', 'distance', 'intersect', 'region']);

  if (kind === 'rule') {
    const cases = [
      { q: 'What is the locus of points that are the same distance from two fixed points A and B?',
        a: 'perpendicular bisector',
        accepts: ['perpendicular bisector', 'the perpendicular bisector', 'perpendicular bisector of AB'],
        hint: 'Picture every point that is equally far from both — they form a straight cut across the middle of AB.',
        why: 'Every such point sits halfway across AB, at right angles to it.',
        wrong: ['circle', 'A circle is the locus of points a fixed distance from ONE point, not equidistant from two.'] },
      { q: 'What is the locus of points that are the same distance from two intersecting straight lines?',
        a: 'angle bisector',
        accepts: ['angle bisector', 'the angle bisector', 'angle bisectors'],
        hint: 'Equal distance from both arms of an angle — what line cuts that angle in half?',
        why: 'The bisector of the angle between the lines is equally far from each arm.',
        wrong: ['perpendicular bisector', 'That is for two POINTS. For two LINES, it is the angle bisector.'] },
      { q: 'What is the locus of points exactly 5 cm from a fixed point O?',
        a: 'circle',
        accepts: ['circle', 'a circle', 'circle of radius 5 cm', 'circle radius 5'],
        hint: 'Fixed distance from one point, in every direction.',
        why: 'A fixed distance from a single point traces a circle of that radius.',
        wrong: ['sphere', 'In two dimensions it is a circle — a sphere is the 3-D version.'] },
      { q: 'What is the locus of points exactly 3 cm from a long straight line?',
        a: 'two parallel lines',
        accepts: ['two parallel lines', 'a pair of parallel lines', 'two parallel lines 3 cm from it', 'pair of parallel lines'],
        hint: 'You can be 3 cm away on either side of the line.',
        why: 'One parallel line 3 cm above and one 3 cm below — both count.',
        wrong: ['one parallel line', 'Do not forget the other side — the locus is a PAIR of parallel lines.'] },
    ];
    const c = pick(cases);
    return {
      type: 'locus-rule', instruction: 'Name the locus.',
      question: c.q, answer: c.a, accepts: accepts(...c.accepts),
      hints: hintLadder('A locus is simply the set of ALL points obeying a rule — picture them appearing one by one.', c.hint),
      solution: { steps: [{ text: c.why, expr: c.a }], answer: c.a },
      misconceptions: [{ when: c.wrong[0], feedback: c.wrong[1] }],
      verify: { kind: 'text', value: c.a },
    };
  }

  if (kind === 'context') {
    const cases = [
      { q: 'A goat is tied to a post in an open field by a 4 m rope. What shape is the boundary of the ground it can reach?',
        a: 'circle', accepts: ['circle', 'a circle', 'circle of radius 4 m'],
        why: 'Every point it can reach is at most 4 m from the post, so the edge is a circle of radius 4 m.' },
      { q: 'A path is to be laid so that it is always the same distance from two straight boundary walls that meet at a corner. What line does the path follow?',
        a: 'angle bisector', accepts: ['angle bisector', 'the angle bisector'],
        why: 'Equal distance from both walls means the path bisects the angle between them.' },
      { q: 'Two boreholes stand in a field. A fence must be built so that every point on it is the same distance from both boreholes. What line does the fence follow?',
        a: 'perpendicular bisector', accepts: ['perpendicular bisector', 'the perpendicular bisector'],
        why: 'Equidistant from two points is exactly the perpendicular bisector of the line joining them.' },
      { q: 'A cow walks so that it is always exactly 2 m from a long straight fence. Describe its path.',
        a: 'two parallel lines', accepts: ['two parallel lines', 'a pair of parallel lines', 'parallel lines'],
        why: 'It can walk 2 m from the fence on either side — a parallel line on each side.' },
    ];
    const c = pick(cases);
    return {
      type: 'locus-context', instruction: 'Describe the locus in this situation.',
      question: c.q, answer: c.a, accepts: accepts(...c.accepts),
      // The hint must NOT recite the rule table — it lists every possible
      // answer, so whichever one is being asked for is handed over.
      hints: hintLadder('Ask: what is being held constant here — a distance from a point, or a distance from a line?',
        'Then ask how many fixed things it is measured from: one, or two? Those two questions pin the locus down.'),
      solution: { steps: [{ text: c.why, expr: c.a }], answer: c.a },
      misconceptions: [],
      verify: { kind: 'text', value: c.a },
    };
  }

  if (kind === 'distance') {
    // The radius/diameter of the region a tether traces.
    const r = randInt(3, 12);
    const askArea = coin();
    const value = askArea ? Math.round(Math.PI * r * r) : 2 * r;
    return {
      type: 'locus-measure', instruction: 'Work with the region a locus encloses.',
      question: askArea
        ? `A goat is tethered to a post by a rope ${r} m long in open ground. What area of grass can it reach? (Use π = 3.142, answer to the nearest m².)`
        : `A dog is tied to a post by a ${r} m lead in an open field. What is the greatest distance it can be from where it starts, walking round the post?`,
      answer: `${value}`, accepts: accepts(`${value}`, askArea ? `${value}m²` : `${value}m`),
      hints: hintLadder(
        askArea ? 'The reachable ground is a full circle whose radius is the rope.'
                : 'The two furthest-apart points on a circle are opposite ends of it.',
        askArea ? `Area of a circle = πr², with r = ${r}.`
                : `That distance is the diameter, and the rope is the radius (${r} m).`),
      solution: { steps: [
        { text: askArea ? 'The locus of the goat is a circle of radius equal to the rope.' : 'The locus is a circle of radius equal to the lead.',
          expr: `r = ${r} m` },
        { text: askArea ? 'Area = πr².' : 'Greatest separation = the diameter = 2r.',
          expr: askArea ? `3.142 × ${r}² ≈ ${value} m²` : `2 × ${r} = ${value} m` }], answer: `${value}` },
      misconceptions: askArea
        ? [{ when: `${Math.round(2 * Math.PI * r)}`, feedback: 'That is the circumference (2πr) — the question asks for the AREA it can graze, which is πr².' }]
        : [{ when: `${r}`, feedback: 'The rope is the RADIUS. The greatest distance across the circle is the diameter, which is twice the rope.' }],
      verify: { kind: 'fraction', value },
    };
  }

  if (kind === 'intersect') {
    const cases = [
      { q: 'A point must be equidistant from two fixed points A and B, AND exactly 6 cm from A. How many positions are possible (in general)?',
        a: '2', why: 'The perpendicular bisector of AB cuts the circle of radius 6 cm about A in two places.',
        wrong: ['1', 'A straight line crossing a circle meets it TWICE, not once — unless it only touches.'] },
      { q: 'A treasure is equidistant from two trees AND equidistant from two straight paths that cross. How many points satisfy both conditions (in general)?',
        a: '1', why: 'One perpendicular bisector and one angle bisector are two straight lines — two lines generally cross at a single point.',
        wrong: ['2', 'Two straight lines meet at ONE point unless they are parallel.'] },
      { q: 'A point is 5 cm from point P and also 5 cm from point Q, where PQ = 8 cm. How many such points are there?',
        a: '2', why: 'Two circles of radius 5 cm whose centres are 8 cm apart overlap, and overlapping circles cross at two points.',
        wrong: ['0', 'The circles do overlap: 5 + 5 = 10 cm is more than the 8 cm between the centres, so they cross twice.'] },
    ];
    const c = pick(cases);
    return {
      type: 'locus-intersect', instruction: 'Where do the two loci meet?',
      question: c.q, answer: c.a, accepts: accepts(c.a),
      hints: hintLadder('Draw each condition as its own locus first, then look at where they cross.',
        'A line crossing a circle meets it twice; two lines that are not parallel meet once; two overlapping circles cross twice.'),
      solution: { steps: [{ text: c.why, expr: c.a }], answer: c.a },
      misconceptions: [{ when: c.wrong[0], feedback: c.wrong[1] }],
      verify: { kind: 'fraction', value: +c.a },
    };
  }

  // region: inside / outside a boundary
  const cases = [
    { q: 'A sprinkler waters everything within 7 m of itself. Is a flower 9 m away watered? (yes/no)', a: 'no',
      why: '9 m is outside the circle of radius 7 m, so it falls beyond the watered region.' },
    { q: 'A watchman must stay within 20 m of a gate. Is a point 14 m from the gate allowed? (yes/no)', a: 'yes',
      why: '14 m is less than 20 m, so the point lies inside the permitted circle.' },
    { q: 'A goat tied by a 6 m rope wants to reach grass 6 m away from the post. Can it? (yes/no)', a: 'yes',
      why: 'The locus includes the boundary itself — at exactly 6 m the rope is straight but it just reaches.' },
  ];
  const c = pick(cases);
  return {
    type: 'locus-region', instruction: 'Inside or outside the locus?',
    question: c.q, answer: c.a, accepts: accepts(c.a),
    hints: hintLadder('The locus is the BOUNDARY; the region it encloses is everything nearer than that.',
      'Compare the distance given with the fixed distance in the rule.'),
    solution: { steps: [{ text: c.why, expr: c.a }], answer: c.a },
    misconceptions: [],
    verify: { kind: 'text', value: c.a },
  };
}


// ---- G9: circle theorems (introduction) — CRITICAL -------------------------
// Was a legacy one-liner. Circle theorems are a small set of rules that must
// be NAMED and then applied; the naming is half the skill, because an exam
// asks "giving reasons".
export function buildCircleTheorems() {
  const kind = pick(['centre', 'semicircle', 'same-segment', 'cyclic', 'tangent', 'name']);

  if (kind === 'centre') {
    const circ = randInt(20, 75);
    const value = 2 * circ;
    return {
      type: 'circle-centre', instruction: 'Use the angle-at-the-centre theorem.',
      question: `An angle at the circumference of a circle is ${circ}°, standing on the same arc as an angle at the centre. Find the angle at the CENTRE.`,
      answer: `${value}`, accepts: accepts(`${value}`, `${value}°`),
      hints: hintLadder(
        'There is a fixed relationship between an angle at the centre and one at the circumference on the SAME arc.',
        'The angle at the centre is twice the angle at the circumference.',
        `So double ${circ}°.`),
      solution: { steps: [
        { text: 'Angle at the centre = 2 × angle at the circumference (same arc).', expr: `2 × ${circ}°` },
        { text: 'Evaluate.', expr: `${value}°` }], answer: `${value}` },
      misconceptions: [
        { when: `${Math.round(circ / 2)}`, feedback: 'You halved instead of doubling. The CENTRE angle is the bigger one — it is twice the circumference angle.' },
      ],
      verify: { kind: 'fraction', value },
    };
  }

  if (kind === 'semicircle') {
    const other = randInt(25, 65);
    const askRight = coin();
    const value = askRight ? 90 : 90 - other;
    return {
      type: 'circle-semicircle', instruction: 'Use the angle-in-a-semicircle theorem.',
      question: askRight
        ? 'A triangle is drawn in a circle with one side as the DIAMETER. What is the angle at the circumference, opposite the diameter?'
        : `A triangle is drawn in a circle with the diameter as one side. One of the other angles is ${other}°. Find the third angle.`,
      answer: `${value}`, accepts: accepts(`${value}`, `${value}°`),
      hints: hintLadder(
        'A triangle standing on the diameter always has one special angle.',
        'The angle in a semicircle is a right angle.',
        askRight ? 'That is the whole answer.' : `So the three angles are 90°, ${other}° and the one you want — and they total 180°.`),
      solution: { steps: [
        { text: 'The angle in a semicircle is 90°.', expr: '90°' },
        ...(askRight ? [] : [{ text: 'Angles in a triangle sum to 180°.', expr: `180 − 90 − ${other} = ${value}°` }])], answer: `${value}` },
      misconceptions: askRight ? [
        { when: '180', feedback: '180° is a straight line. The angle standing on the diameter is a RIGHT angle, 90°.' },
      ] : [
        { when: `${180 - other}`, feedback: 'You forgot the right angle. The diameter forces a 90° angle, so subtract BOTH 90° and the given angle from 180°.' },
      ],
      verify: { kind: 'fraction', value },
    };
  }

  if (kind === 'same-segment') {
    const a = randInt(22, 70);
    return {
      type: 'circle-same-segment', instruction: 'Use the same-segment theorem.',
      question: `Two angles at the circumference of a circle stand on the same arc. One of them is ${a}°. Find the other.`,
      answer: `${a}`, accepts: accepts(`${a}`, `${a}°`),
      hints: hintLadder(
        'Both angles look at the same arc from the edge of the circle.',
        'Angles in the same segment, standing on the same arc, are equal.'),
      solution: { steps: [
        { text: 'Angles in the same segment are equal.', expr: `${a}°` }], answer: `${a}` },
      misconceptions: [
        { when: `${2 * a}`, feedback: 'Doubling is for the angle at the CENTRE. Two angles at the circumference on the same arc are simply EQUAL.' },
        { when: `${180 - a}`, feedback: 'Supplementary is for OPPOSITE angles of a cyclic quadrilateral. Same segment means equal.' },
      ],
      verify: { kind: 'fraction', value: a },
    };
  }

  if (kind === 'cyclic') {
    const a = randInt(60, 130);
    const value = 180 - a;
    return {
      type: 'circle-cyclic', instruction: 'Use the cyclic-quadrilateral theorem.',
      question: `A quadrilateral has all four vertices on a circle. One angle is ${a}°. Find the angle OPPOSITE it.`,
      answer: `${value}`, accepts: accepts(`${value}`, `${value}°`),
      hints: hintLadder(
        'All four corners lie on the circle — that is a cyclic quadrilateral.',
        'Opposite angles of a cyclic quadrilateral add up to 180°.',
        `So 180 − ${a}.`),
      solution: { steps: [
        { text: 'Opposite angles of a cyclic quadrilateral are supplementary.', expr: `${a}° + x = 180°` },
        { text: 'Solve.', expr: `x = ${value}°` }], answer: `${value}` },
      misconceptions: [
        { when: `${a}`, feedback: 'Equal angles come from the SAME SEGMENT. In a cyclic quadrilateral, opposite angles ADD to 180°.' },
        { when: `${360 - a}`, feedback: 'Opposite angles sum to 180°, not 360°.' },
      ],
      verify: { kind: 'fraction', value },
    };
  }

  if (kind === 'tangent') {
    const r = randInt(20, 70);
    const askAngle = coin();
    const value = askAngle ? 90 : 90 - r;
    return {
      type: 'circle-tangent', instruction: 'Use the tangent–radius theorem.',
      question: askAngle
        ? 'A tangent touches a circle at point P, and the radius OP is drawn. What is the angle between the tangent and the radius?'
        : `A tangent touches a circle at P and the radius OP is drawn. A chord from P makes an angle of ${r}° with the radius. What angle does the chord make with the tangent?`,
      answer: `${value}`, accepts: accepts(`${value}`, `${value}°`),
      hints: hintLadder(
        'Think about how a tangent meets the circle — it touches at exactly one point.',
        'A tangent is perpendicular to the radius at the point of contact.',
        askAngle ? 'That is the answer.' : `The radius and tangent make 90°, and ${r}° of it is taken by the chord.`),
      solution: { steps: [
        { text: 'Tangent ⊥ radius at the point of contact.', expr: '90°' },
        ...(askAngle ? [] : [{ text: 'Subtract the part the chord already takes.', expr: `90 − ${r} = ${value}°` }])], answer: `${value}` },
      misconceptions: [],
      verify: { kind: 'fraction', value },
    };
  }

  // naming the theorem — exams ask for the REASON, not just the number
  const cases = [
    { q: 'Two angles at the circumference stand on the same arc. What can you say about them? (one word)', a: 'equal',
      why: 'Angles in the same segment, standing on the same arc, are equal.' },
    { q: 'What is the size, in degrees, of the angle in a semicircle?', a: '90',
      why: 'The angle subtended by a diameter at the circumference is always a right angle.' },
    { q: 'Opposite angles of a cyclic quadrilateral add up to how many degrees?', a: '180',
      why: 'Opposite angles of a cyclic quadrilateral are supplementary.' },
    { q: 'At the point where a tangent touches a circle, what angle does it make with the radius?', a: '90',
      why: 'A tangent is perpendicular to the radius at the point of contact.' },
    { q: 'The angle at the centre is how many times the angle at the circumference on the same arc?', a: '2',
      why: 'The angle at the centre is twice the angle at the circumference standing on the same arc.' },
  ];
  const c = pick(cases);
  return {
    type: 'circle-theorem-name', instruction: 'Recall the theorem.',
    question: c.q, answer: c.a, accepts: accepts(c.a, `${c.a}°`),
    hints: hintLadder('Picture the diagram this theorem belongs to and what stays fixed in it.',
      'These are the five circle theorems — each ties an angle to a specific feature: arc, diameter, tangent or centre.'),
    solution: { steps: [{ text: c.why, expr: c.a }], answer: c.a },
    misconceptions: [],
    verify: { kind: 'text', value: c.a },
  };
}

// ---- G9: trigonometry word problems ---------------------------------------
// Angle of elevation / depression — the applied half of SOH CAH TOA, and the
// place students actually lose marks: choosing the wrong ratio for the sides
// they were given.
export function buildTrigProblems() {
  const angle = pick([30, 45, 60]);
  const kind = pick(['elevation-height', 'depression-distance', 'ladder', 'find-angle']);
  const rad = angle * Math.PI / 180;
  const r1d = (x) => Math.round(x * 10) / 10;

  if (kind === 'elevation-height') {
    const d = randInt(10, 60);
    const value = r1d(d * Math.tan(rad));
    return {
      type: 'trig-elevation', instruction: 'Draw the right-angled triangle first.',
      question: `From a point ${d} m from the foot of a tower, the angle of elevation of the top is ${angle}°. Find the height of the tower. (1 d.p.)`,
      answer: `${value}`, accepts: accepts(`${value}`, `${value}m`),
      hints: hintLadder(
        'Sketch it: the tower is vertical, the ground is horizontal, and your line of sight is the slope.',
        `Relative to the ${angle}° angle, the ground (${d} m) is ADJACENT and the height is OPPOSITE.`,
        'Opposite and adjacent together means tangent: height = d × tan(angle).'),
      solution: { steps: [
        { text: 'Opposite (height) and adjacent (ground) → use tan.', expr: `tan ${angle}° = h / ${d}` },
        { text: 'Rearrange and evaluate.', expr: `h = ${d} × tan ${angle}° = ${value} m` }], answer: `${value}` },
      misconceptions: [
        { when: `${r1d(d * Math.sin(rad))}`, feedback: 'sin uses the HYPOTENUSE. Here you were given the adjacent side and want the opposite, so it is tan.' },
      ],
      verify: { kind: 'fraction', value: d * Math.tan(rad), tol: 0.11 },
    };
  }

  if (kind === 'depression-distance') {
    const h = randInt(15, 80);
    const value = r1d(h / Math.tan(rad));
    return {
      type: 'trig-depression', instruction: 'Angle of depression equals the angle of elevation from below.',
      question: `From the top of a cliff ${h} m high, the angle of depression of a boat at sea is ${angle}°. How far is the boat from the foot of the cliff? (1 d.p.)`,
      answer: `${value}`, accepts: accepts(`${value}`, `${value}m`),
      hints: hintLadder(
        'The angle of depression from the top equals the angle of elevation from the boat — alternate angles.',
        `In that triangle the cliff (${h} m) is OPPOSITE the ${angle}° angle and the sea distance is ADJACENT.`,
        'tan(angle) = opposite ÷ adjacent, so distance = height ÷ tan(angle).'),
      solution: { steps: [
        { text: 'Depression from the top = elevation from the boat.', expr: `${angle}°` },
        { text: 'Opposite over adjacent → tan.', expr: `tan ${angle}° = ${h} / d` },
        { text: 'Rearrange and evaluate.', expr: `d = ${h} ÷ tan ${angle}° = ${value} m` }], answer: `${value}` },
      misconceptions: [
        { when: `${r1d(h * Math.tan(rad))}`, feedback: 'You multiplied instead of dividing. The height is OPPOSITE the angle, so d = height ÷ tan(angle).' },
      ],
      verify: { kind: 'fraction', value: h / Math.tan(rad), tol: 0.11 },
    };
  }

  if (kind === 'ladder') {
    const L = randInt(4, 14);
    const askHeight = coin();
    const value = r1d(askHeight ? L * Math.sin(rad) : L * Math.cos(rad));
    return {
      type: 'trig-ladder', instruction: 'The ladder is the hypotenuse.',
      question: `A ladder ${L} m long leans against a wall, making an angle of ${angle}° with the ground. ${askHeight ? 'How high up the wall does it reach?' : 'How far is its foot from the wall?'} (1 d.p.)`,
      answer: `${value}`, accepts: accepts(`${value}`, `${value}m`),
      hints: hintLadder(
        'The ladder itself is the longest side — the hypotenuse.',
        askHeight ? 'The height up the wall is OPPOSITE the angle, and you know the hypotenuse.'
                  : 'The distance along the ground is ADJACENT to the angle, and you know the hypotenuse.',
        askHeight ? 'Opposite with hypotenuse → sin.' : 'Adjacent with hypotenuse → cos.'),
      solution: { steps: [
        { text: askHeight ? 'Opposite and hypotenuse → sin.' : 'Adjacent and hypotenuse → cos.',
          expr: `${askHeight ? 'sin' : 'cos'} ${angle}° = x / ${L}` },
        { text: 'Rearrange and evaluate.', expr: `x = ${L} × ${askHeight ? 'sin' : 'cos'} ${angle}° = ${value} m` }], answer: `${value}` },
      misconceptions: [
        { when: `${r1d(askHeight ? L * Math.cos(rad) : L * Math.sin(rad))}`,
          feedback: askHeight ? 'That is the distance along the GROUND. Height is opposite the angle, so use sin.' : 'That is the height up the WALL. The ground distance is adjacent, so use cos.' },
      ],
      verify: { kind: 'fraction', value: askHeight ? L * Math.sin(rad) : L * Math.cos(rad), tol: 0.11 },
    };
  }

  // find the angle from two sides (a 3-4-5 style triangle keeps it exact-ish)
  const [o, a] = pick([[3, 4], [6, 8], [5, 12], [8, 15]]);
  const value = Math.round(Math.atan(o / a) * 180 / Math.PI);
  return {
    type: 'trig-find-angle', instruction: 'Find the angle.',
    question: `A ramp rises ${o} m over a horizontal distance of ${a} m. Find the angle it makes with the ground, to the nearest degree.`,
    answer: `${value}`, accepts: accepts(`${value}`, `${value}°`),
    hints: hintLadder(
      'You have the rise (opposite) and the horizontal run (adjacent).',
      'Opposite over adjacent is tan, so tan(angle) = rise ÷ run.',
      `Work out ${o} ÷ ${a}, then use tan⁻¹ (inverse tan) on your calculator.`),
    solution: { steps: [
      { text: 'Opposite over adjacent → tan.', expr: `tan θ = ${o}/${a}` },
      { text: 'Take the inverse tangent.', expr: `θ = tan⁻¹(${(o / a).toFixed(3)}) ≈ ${value}°` }], answer: `${value}` },
    misconceptions: [
      { when: `${Math.round(Math.atan(a / o) * 180 / Math.PI)}`, feedback: 'You divided the wrong way round. tan = OPPOSITE ÷ ADJACENT — rise over run.' },
    ],
    verify: { kind: 'fraction', value, tol: 1.1 },
  };
}

// ============================================================================
// CBC GRADE 9 — GEOMETRY
//   4.1 Coordinates and Graphs (6 lessons)  — gradients of parallel and
//                                             perpendicular lines
//   4.2 Scale Drawing (14 lessons)          — angles of elevation and
//                                             depression
// ============================================================================

// Format a gradient that may be fractional, e.g. -1/3, 2, -5/2.
const gradStr = (num, den) => {
  if (den === 0) return 'undefined';
  const g = gcdOf(Math.abs(num), Math.abs(den));
  let n = num / g, d = den / g;
  if (d < 0) { n = -n; d = -d; }
  return d === 1 ? `${n}` : `${n}/${d}`;
};
const gcdOf = (a, b) => (b === 0 ? (a || 1) : gcdOf(b, a % b));

// ---- G9 4.1: gradients of parallel and perpendicular lines ----
export function buildParallelPerpendicular() {
  const kind = pick(['parallel', 'perpendicular', 'decide', 'through-point']);

  if (kind === 'parallel') {
    const m = pick([2, 3, -2, -3, 4, -4]);
    const c1 = pick([1, 2, 3, 5, -1, -4]);
    const value = `${m}`;
    return {
      type: 'grad-parallel', instruction: 'Give the gradient only.',
      question: `A line is parallel to  y = ${m}x + ${c1}.  What is its gradient?`,
      answer: value, accepts: accepts(value),
      hints: hintLadder(
        'Parallel lines never meet, so they must climb at exactly the same steepness.',
        'In y = mx + c, one of the two numbers controls the steepness.',
        'It is the number attached to x, not the one on its own.'),
      solution: { steps: [
        { text: 'Read the gradient of the given line.', expr: `the number multiplying x` },
        { text: 'Parallel means the same gradient.', expr: value }], answer: value },
      misconceptions: [
        { when: `${c1}`, feedback: 'That is where the line crosses the y-axis, not its steepness. The gradient is the number multiplying x.' },
        { when: `${-m}`, feedback: 'A parallel line has the SAME gradient — flipping the sign would tilt it the other way.' },
      ],
      verify: { kind: 'fraction', value: m },
    };
  }

  if (kind === 'perpendicular') {
    const num = pick([2, 3, 4, 5, -2, -3, -5]);
    const value = gradStr(-1, num);
    return {
      type: 'grad-perp', instruction: 'Give the gradient only.',
      question: `A line is perpendicular to a line of gradient ${num}. What is its gradient?`,
      answer: value,
      accepts: accepts(value, value.replace('/', ' / '), `${(-1 / num)}`),
      hints: hintLadder(
        'Perpendicular lines cross at a right angle, so one climbs as steeply as the other falls.',
        'Two things happen to the gradient: it turns upside down, and it changes sign.',
        'Multiply your answer by the original gradient — it should come to −1.'),
      solution: { steps: [
        { text: 'Turn the gradient upside down.', expr: `1/${num}` },
        { text: 'Change its sign.', expr: value },
        { text: 'Check.', expr: `${num} × (${value}) = −1` }], answer: value },
      misconceptions: [
        { when: `${-num}`, feedback: 'You changed the sign but did not turn it upside down. Both steps are needed.' },
        { when: gradStr(1, num), feedback: 'You turned it upside down but kept the sign. Perpendicular gradients multiply to −1, so one of them must be negative.' },
      ],
      verify: { kind: 'exact', value },
    };
  }

  if (kind === 'decide') {
    const m1 = pick([2, 3, 4, -2, -3]);
    const relation = pick(['parallel', 'perpendicular', 'neither']);
    let m2;
    if (relation === 'parallel') m2 = m1;
    else if (relation === 'perpendicular') m2 = -1 / m1;
    else { m2 = m1 + pick([1, 2, -1]); if (m2 === m1 || m2 === -1 / m1 || m2 === 0) m2 = m1 + 3; }
    const shown = Number.isInteger(m2) ? `${m2}` : gradStr(-1, m1);
    return {
      type: 'grad-decide', instruction: 'Answer parallel, perpendicular, or neither.',
      question: `Line A has gradient ${m1} and line B has gradient ${shown}. How are the two lines related?`,
      answer: relation, accepts: accepts(relation),
      hints: hintLadder(
        'There are only three answers, and two quick tests decide between them.',
        'Equal gradients point one way; gradients whose product is −1 point another.',
        'Try multiplying the two gradients together and see what you get.'),
      solution: { steps: [
        { text: 'Compare them.', expr: `${m1}  and  ${shown}` },
        { text: 'Test: equal? product −1?', expr: `${m1} × ${shown} = ${Number.isInteger(m2) ? m1 * m2 : -1}` },
        { text: 'Name the relationship.', expr: relation }], answer: relation },
      misconceptions: [
        { when: relation === 'neither' ? 'parallel' : 'neither', feedback: 'Run both tests before deciding: same gradient means parallel, and a product of −1 means perpendicular.' },
      ],
      verify: { kind: 'exact', value: relation },
    };
  }

  const m = pick([2, 3, -2, -3]);
  const x0 = pick([1, 2, 3, -1, -2]), y0 = pick([1, 2, 4, -3]);
  const c = y0 - m * x0;
  const value = `y = ${m}x ${c < 0 ? '− ' + Math.abs(c) : '+ ' + c}`;
  return {
    type: 'grad-through-point', instruction: 'Give the equation in the form y = mx + c.',
    question: `Find the equation of the line parallel to  y = ${m}x + ${pick([1, 5, 7])}  passing through the point (${x0}, ${y0}).`,
    answer: value,
    accepts: accepts(value, value.replace(/\s+/g, ''), `y=${m}x${c < 0 ? c : '+' + c}`),
    hints: hintLadder(
      'Parallel fixes one of the two numbers in y = mx + c straight away.',
      'The point tells you the other one — the line has to pass through it.',
      'Substitute the point’s x and y into your equation and solve for what is left.'),
    solution: { steps: [
      { text: 'Parallel lines share a gradient.', expr: `m = ${m}` },
      { text: 'Substitute the point.', expr: `${y0} = ${m}(${x0}) + c` },
      { text: 'Solve for c.', expr: `c = ${c}` },
      { text: 'Write the equation.', expr: value }], answer: value },
    misconceptions: [
      { when: `y = ${m}x + ${y0}`, feedback: 'The y-coordinate of the point is not the intercept — substitute BOTH coordinates and solve for c.' },
    ],
    verify: { kind: 'exact', value },
  };
}

// ---- G9 4.2: angles of elevation and depression ----
// The two are equal alternate angles, and the commonest error is choosing the
// wrong pair of sides — so the misconceptions carry the wrong-ratio answers.
export function buildElevationDepression() {
  const kind = pick(['elevation', 'depression', 'name-it', 'find-height']);

  if (kind === 'name-it') {
    const cases = [
      { desc: 'A learner on the ground looks UP at the top of a flagpost', ans: 'elevation' },
      { desc: 'A bird on a tall tree looks DOWN at a goat on the ground', ans: 'depression' },
      { desc: 'A surveyor at the foot of a hill sights the peak above her', ans: 'elevation' },
      { desc: 'A pilot looks DOWN from the cockpit at the airstrip', ans: 'depression' },
    ];
    const c = pick(cases);
    return {
      type: 'elev-name', instruction: 'Answer elevation or depression.',
      question: `${c.desc}. The angle between the line of sight and the horizontal is an angle of what?`,
      answer: c.ans, accepts: accepts(c.ans, `angle of ${c.ans}`),
      hints: hintLadder(
        'Both angles are measured from the HORIZONTAL, never from the vertical.',
        'The name depends on which way the line of sight travels from the observer.',
        'Ask yourself: is the observer raising their eyes or lowering them?'),
      solution: { steps: [
        { text: 'Start at the observer and follow the line of sight.', expr: c.desc },
        { text: 'Name the angle from the horizontal.', expr: `angle of ${c.ans}` }], answer: c.ans },
      misconceptions: [
        { when: c.ans === 'elevation' ? 'depression' : 'elevation', feedback: 'Read the direction of the LOOK — looking up gives one of these, looking down gives the other.' },
      ],
      verify: { kind: 'exact', value: c.ans },
    };
  }

  if (kind === 'find-height') {
    const dist = pick([20, 30, 40, 50, 60]);
    const ang = pick([30, 45, 60]);
    const tan = { 30: 0.5774, 45: 1, 60: 1.7321 }[ang];
    const value = r1(dist * tan);
    return {
      type: 'elev-height', instruction: 'Give your answer in metres to 1 decimal place.',
      question: `A learner stands ${dist} m from the foot of a tower on level ground. The angle of elevation of the top of the tower from her eyes is ${ang}°. How tall is the tower above eye level?`,
      answer: `${value}`, accepts: accepts(`${value}`, `${value}m`, `${value} m`),
      hints: hintLadder(
        'Sketch it: the ground, the tower and the line of sight make a right-angled triangle.',
        'The distance along the ground is next to the angle; the height is across from it.',
        'Choose the ratio that connects those two particular sides.'),
      solution: { steps: [
        { text: 'Label the triangle.', expr: `adjacent = ${dist} m, angle = ${ang}°, opposite = height` },
        { text: 'Opposite and adjacent means tangent.', expr: `tan ${ang}° = height ÷ ${dist}` },
        { text: 'Rearrange and work it out.', expr: `height = ${dist} × tan ${ang}° = ${value} m` }], answer: `${value}` },
      misconceptions: [
        { when: `${r1(dist / tan)}`, feedback: 'The ratio has been used upside down — the height is opposite the angle, so it is distance × tan, not distance ÷ tan.' },
        { when: `${r1(dist * Math.sin(ang * Math.PI / 180))}`, feedback: 'That uses the sloping line of sight. You were given the distance along the GROUND, which is the adjacent side.' },
      ],
      verify: { kind: 'fraction', value },
    };
  }

  if (kind === 'depression') {
    const h = pick([20, 30, 45, 60]);
    const ang = pick([30, 45, 60]);
    const tan = { 30: 0.5774, 45: 1, 60: 1.7321 }[ang];
    const value = r1(h / tan);
    return {
      type: 'elev-depression', instruction: 'Give your answer in metres to 1 decimal place.',
      question: `From the top of a cliff ${h} m high, the angle of depression of a boat at sea is ${ang}°. How far is the boat from the foot of the cliff?`,
      answer: `${value}`, accepts: accepts(`${value}`, `${value}m`, `${value} m`),
      hints: hintLadder(
        'The angle of depression is measured from the horizontal at the TOP — it is not inside the triangle where you need it.',
        'The angle at the boat, looking up, is equal to it (alternate angles between parallel horizontals).',
        'Now you have a right-angled triangle with the height opposite that angle and the distance next to it.'),
      solution: { steps: [
        { text: 'Move the angle down to the boat.', expr: `angle of elevation at the boat = ${ang}°` },
        { text: 'Height is opposite, distance is adjacent — use tangent.', expr: `tan ${ang}° = ${h} ÷ distance` },
        { text: 'Rearrange.', expr: `distance = ${h} ÷ tan ${ang}° = ${value} m` }], answer: `${value}` },
      misconceptions: [
        { when: `${r1(h * tan)}`, feedback: 'The ratio is upside down — the height is opposite the angle, so distance = height ÷ tan.' },
        { when: `${h}`, feedback: 'That is the height of the cliff. The question asks for the distance along the sea to the boat.' },
      ],
      verify: { kind: 'fraction', value },
    };
  }

  const h = pick([12, 15, 18, 24, 30]);
  const d = pick([12, 15, 18, 24, 30]);
  const value = r1(Math.atan(h / d) * 180 / Math.PI);
  return {
    type: 'elev-angle', instruction: 'Give the angle in degrees to 1 decimal place.',
    question: `A tree is ${h} m tall. A learner stands ${d} m from its foot on level ground. What is the angle of elevation of the top of the tree from the ground where she stands?`,
    answer: `${value}`, accepts: accepts(`${value}`, `${value}°`),
    hints: hintLadder(
      'You know both the height and the distance along the ground — that is two sides of a right-angled triangle.',
      'One is opposite the angle you want, the other is next to it.',
      'The ratio of those two gives the tangent of the angle; then work backwards to the angle itself.'),
    solution: { steps: [
      { text: 'Identify the sides.', expr: `opposite = ${h} m, adjacent = ${d} m` },
      { text: 'Form the ratio.', expr: `tan θ = ${h}/${d}` },
      { text: 'Invert the tangent.', expr: `θ = ${value}°` }], answer: `${value}` },
    misconceptions: [
      { when: `${r1(Math.atan(d / h) * 180 / Math.PI)}`, feedback: 'Opposite and adjacent have been swapped — the height is opposite the angle at the ground.' },
    ],
    verify: { kind: 'fraction', value },
  };
}

// ============================================================================
// CBC GRADE 7 4.2 GEOMETRICAL CONSTRUCTIONS (12 lessons)
// The design is explicit: bisect angles, construct 90°, 45°, 60°, 30° "and
// other angles that are multiples of 7.5°", and construct triangles and
// circles — all with ruler and compasses only. A typed-answer lesson cannot
// mark a drawing, so what is tested here is the reasoning that governs the
// construction: which angle a bisection yields, which angles are reachable,
// and how a target angle is built from the ones you can already make.
// ============================================================================
export function buildAngleConstruction() {
  const kind = pick(['bisect', 'bisect-twice', 'reachable', 'build-from', 'triangle-angle']);

  if (kind === 'bisect') {
    const a = pick([90, 60, 120, 45, 30, 150]);
    const value = a / 2;
    return {
      type: 'constr-bisect', instruction: 'Give the angle in degrees.',
      question: `An angle of ${a}° is bisected with a ruler and a pair of compasses. What is the size of EACH of the two new angles?`,
      answer: `${value}`, accepts: accepts(`${value}`, `${value}°`),
      hints: hintLadder(
        'To bisect is to cut into two equal parts.',
        'The two new angles are equal, and together they make up the original.',
        'So the original is shared equally between them.'),
      solution: { steps: [
        { text: 'Bisecting makes two equal angles.', expr: `${a}° in two` },
        { text: 'Share it equally.', expr: `${a} ÷ 2 = ${value}°` }], answer: `${value}` },
      misconceptions: [
        { when: `${a * 2}`, feedback: 'Bisecting makes each angle SMALLER than the original, not larger.' },
        { when: `${a}`, feedback: 'That is the original angle. Each of the two new ones is only part of it.' },
      ],
      verify: { kind: 'fraction', value },
    };
  }

  if (kind === 'bisect-twice') {
    const a = pick([120, 60, 90, 180]);
    const value = a / 4;
    return {
      type: 'constr-bisect2', instruction: 'Give the angle in degrees.',
      question: `An angle of ${a}° is bisected, and one of the halves is then bisected again. What is the size of the smallest angle produced?`,
      answer: `${value}`, accepts: accepts(`${value}`, `${value}°`),
      hints: hintLadder(
        'Work one bisection at a time rather than trying to see the whole thing at once.',
        'The first bisection gives you an angle to carry into the second.',
        'Each bisection halves whatever it is applied to.'),
      solution: { steps: [
        { text: 'First bisection.', expr: `${a} ÷ 2 = ${a / 2}°` },
        { text: 'Bisect that half again.', expr: `${a / 2} ÷ 2 = ${value}°` }], answer: `${value}` },
      misconceptions: [
        { when: `${a / 2}`, feedback: 'That is the result of the FIRST bisection only — it is halved once more.' },
        { when: `${a - a / 4}`, feedback: 'The question asks for the small angle produced, not what is left over.' },
      ],
      verify: { kind: 'fraction', value },
    };
  }

  if (kind === 'reachable') {
    // Multiples of 7.5° are exactly what ruler-and-compass work reaches here.
    const yes = coin();
    const ang = yes ? pick([7.5, 15, 22.5, 37.5, 52.5, 67.5, 82.5, 105]) : pick([10, 20, 25, 40, 50, 70, 80, 100]);
    const value = yes ? 'yes' : 'no';
    return {
      type: 'constr-reachable', instruction: 'Answer yes or no.',
      question: `Using only a ruler and a pair of compasses, and working from 90° and 60° by bisecting, can an angle of ${ang}° be constructed?`,
      answer: value, accepts: accepts(value, yes ? 'y' : 'n'),
      hints: hintLadder(
        'Start from what compasses give you directly: a right angle and an equilateral triangle’s angle.',
        'Bisecting those repeatedly, and adding or subtracting the results, reaches a fixed family of angles.',
        'Every angle in that family is a multiple of the same small step — work out what that step is and test the angle against it.'),
      solution: { steps: [
        { text: 'Halving 90° and 60° repeatedly reaches 45°, 30°, 22.5°, 15°, 7.5°.', expr: 'the smallest step is 7.5°' },
        { text: 'Test the angle against that step.', expr: Number.isInteger(ang / 7.5) ? `${ang} ÷ 7.5 = ${ang / 7.5}` : `${ang} ÷ 7.5 = ${Math.floor(ang / 7.5)} remainder ${ang - 7.5 * Math.floor(ang / 7.5)}` },
        { text: Number.isInteger(ang / 7.5) ? 'It is a whole number of steps.' : 'It is not a whole number of steps.', expr: value }], answer: value },
      misconceptions: [
        { when: yes ? 'no' : 'yes', feedback: 'Test the angle against the smallest step that repeated bisection reaches — anything that is a whole number of those steps can be built.' },
      ],
      verify: { kind: 'exact', value },
    };
  }

  if (kind === 'build-from') {
    const combos = [
      { target: 105, parts: '60 + 45' }, { target: 75, parts: '30 + 45' },
      { target: 135, parts: '90 + 45' }, { target: 150, parts: '90 + 60' },
      { target: 15, parts: '45 − 30' }, { target: 120, parts: '90 + 30' },
    ];
    const c = pick(combos);
    const value = c.parts;
    return {
      type: 'constr-build', instruction: 'Answer using two of 30, 45, 60, 90 — for example 60 + 30.',
      question: `You can already construct 30°, 45°, 60° and 90°. How would you construct ${c.target}° from two of them?`,
      answer: value,
      accepts: accepts(value, value.replace(/\s+/g, ''), value.replace('−', '-'), value.replace('−', '-').replace(/\s+/g, ''),
        ...(value.includes('+') ? [value.split(' + ').reverse().join(' + ')] : [])),
      hints: hintLadder(
        'Angles can be laid next to each other to add, or taken away to subtract.',
        `Ask which of 30, 45, 60 and 90 sit either side of ${c.target}.`,
        c.target > 90 ? 'The target is larger than any single one you have, so two must be combined.' : 'The target is smaller than one you have, so something must be taken off.'),
      solution: { steps: [
        { text: 'Choose two constructible angles.', expr: value },
        { text: 'Check the total.', expr: `= ${c.target}°` }], answer: value },
      misconceptions: [],
      verify: { kind: 'exact', value },
    };
  }

  const which = pick([
    { q: 'Constructing an equilateral triangle with compasses gives each of its angles as what?', a: '60' },
    { q: 'A perpendicular is constructed at a point on a line. What angle does it make with the line?', a: '90' },
    { q: 'The perpendicular bisector of a line segment cuts it at what angle?', a: '90' },
  ]);
  return {
    type: 'constr-fact', instruction: 'Give the angle in degrees.',
    question: which.q,
    answer: which.a, accepts: accepts(which.a, `${which.a}°`),
    hints: hintLadder(
      'Think about what the construction guarantees, not what it looks like.',
      which.a === '60' ? 'All three sides are made equal by the compasses — so all three angles must match too.' : 'The word perpendicular is itself the clue.',
      which.a === '60' ? 'Three equal angles must share the triangle’s total between them.' : 'Perpendicular lines meet in a square corner.'),
    solution: { steps: [
      { text: 'Name what the construction fixes.', expr: which.a === '60' ? 'three equal sides, so three equal angles' : 'a square corner' },
      { text: 'Give the angle.', expr: `${which.a}°` }], answer: which.a },
    misconceptions: [
      ...(which.a === '60' ? [{ when: '180', feedback: 'That is the total of all three angles. Each single angle is a share of it.' }] : []),
    ],
    verify: { kind: 'fraction', value: Number(which.a) },
  };
}

// ============================================================================
// CBC GRADE 8 4.3 SCALE DRAWING (14 lessons)
// The outcomes are almost entirely about the two FORMS a scale is written in —
// statement form ("1 cm represents 5 m") and ratio form (1:500) — converting
// between them, and converting between actual and scale length.
// ============================================================================
export function buildScaleForms() {
  const kind = pick(['statement-to-ratio', 'ratio-to-statement', 'actual-from-drawing', 'drawing-from-actual', 'map-km']);

  if (kind === 'statement-to-ratio') {
    const m = pick([2, 5, 10, 20, 50, 100]);
    const value = `1:${m * 100}`;
    return {
      type: 'scale-to-ratio', instruction: 'Write the scale in ratio form, e.g. 1:500.',
      question: `A scale is given as "1 cm represents ${m} m". Write it in ratio form.`,
      answer: value, accepts: accepts(value, `1 : ${m * 100}`, `1/${m * 100}`),
      hints: hintLadder(
        'A ratio has no units, so both sides must first be measured in the SAME unit.',
        'Centimetres are the natural choice, since one side is already in centimetres.',
        `So convert ${m} m into centimetres before writing the ratio.`),
      solution: { steps: [
        { text: 'Put both sides in the same unit.', expr: `${m} m = ${m * 100} cm` },
        { text: 'Write as a ratio.', expr: value }], answer: value },
      misconceptions: [
        { when: `1:${m}`, feedback: 'The two sides are in different units — metres and centimetres. A ratio only works once both are the same.' },
        { when: `1:${m * 1000}`, feedback: 'That converts metres to millimetres. The drawing measurement is in centimetres, so match that.' },
      ],
      verify: { kind: 'exact', value },
    };
  }

  if (kind === 'ratio-to-statement') {
    const m = pick([2, 5, 10, 20, 50, 100, 500]);
    const value = `${m}`;
    return {
      type: 'scale-to-statement', instruction: 'Give the number of metres only.',
      question: `A map has a scale of 1:${m * 100}. Complete the statement form: 1 cm represents ___ m.`,
      answer: value, accepts: accepts(value, `${m}m`, `${m} m`),
      hints: hintLadder(
        'A ratio scale means 1 unit on the drawing stands for that many of the SAME units in reality.',
        'So the second number is a length in centimetres.',
        'The statement wants metres, so that centimetre figure needs converting.'),
      solution: { steps: [
        { text: 'Read the ratio in centimetres.', expr: `1 cm represents ${m * 100} cm` },
        { text: 'Convert to metres.', expr: `${m * 100} ÷ 100 = ${value} m` }], answer: value },
      misconceptions: [
        { when: `${m * 100}`, feedback: 'That figure is in centimetres. The statement asks for metres.' },
      ],
      verify: { kind: 'fraction', value: m },
    };
  }

  if (kind === 'actual-from-drawing') {
    const m = pick([2, 5, 10, 20]);
    const drawn = pick([3, 4, 6, 7, 8, 12]);
    const value = drawn * m;
    return {
      type: 'scale-actual', instruction: 'Give the actual length in metres.',
      question: `A plan is drawn to a scale of 1 cm to ${m} m. A wall measures ${drawn} cm on the plan. What is its ACTUAL length?`,
      answer: `${value}`, accepts: accepts(`${value}`, `${value}m`, `${value} m`),
      hints: hintLadder(
        'Every single centimetre on the plan stands for the same real distance.',
        'The wall is several centimetres long on the plan.',
        'Decide whether the real length should come out bigger or smaller than the drawing.'),
      solution: { steps: [
        { text: 'One centimetre stands for the scale.', expr: `${m} m` },
        { text: 'The wall is that many centimetres.', expr: `${drawn} × ${m} = ${value} m` }], answer: `${value}` },
      misconceptions: [
        { when: `${drawn / m}`, feedback: 'That makes the real wall smaller than the drawing. Going from plan to reality scales UP.' },
        { when: `${drawn}`, feedback: 'That is the measurement on the plan, not the real wall.' },
      ],
      verify: { kind: 'fraction', value },
    };
  }

  if (kind === 'drawing-from-actual') {
    const m = pick([2, 5, 10, 20]);
    const drawn = pick([3, 4, 6, 8, 9]);
    const actual = drawn * m;
    const value = drawn;
    return {
      type: 'scale-drawing-len', instruction: 'Give the length on the drawing in centimetres.',
      question: `A field is ${actual} m long. It is to be drawn to a scale of 1 cm to ${m} m. How long will it be on the drawing?`,
      answer: `${value}`, accepts: accepts(`${value}`, `${value}cm`, `${value} cm`),
      hints: hintLadder(
        'This is the reverse of reading a plan — reality is known, the drawing is wanted.',
        `Each centimetre of the drawing accounts for ${m} m of the field.`,
        'So ask how many of those the field is worth.'),
      solution: { steps: [
        { text: 'One centimetre covers the scale.', expr: `${m} m` },
        { text: 'Share the real length into those.', expr: `${actual} ÷ ${m} = ${value} cm` }], answer: `${value}` },
      misconceptions: [
        { when: `${actual * m}`, feedback: 'That makes the drawing bigger than the field. Going from reality to a plan scales DOWN.' },
      ],
      verify: { kind: 'fraction', value },
    };
  }

  const denom = pick([50000, 100000, 25000, 200000]);
  const cm = pick([2, 3, 4, 5, 6, 8]);
  const value = (cm * denom) / 100000;                 // cm → km
  return {
    type: 'scale-map-km', instruction: 'Give the actual distance in kilometres.',
    question: `On a map of scale 1:${denom.toLocaleString('en-KE')}, two towns are ${cm} cm apart. What is the actual distance between them, in kilometres?`,
    answer: `${value}`, accepts: accepts(`${value}`, `${value}km`, `${value} km`),
    hints: hintLadder(
      'Work in centimetres first — the ratio is in centimetres on both sides.',
      'Find the real distance in centimetres before worrying about kilometres.',
      'Then convert: there are 100 cm in a metre and 1000 m in a kilometre.'),
    solution: { steps: [
      { text: 'Real distance in centimetres.', expr: `${cm} × ${denom.toLocaleString('en-KE')} = ${(cm * denom).toLocaleString('en-KE')} cm` },
      { text: 'Convert to kilometres.', expr: `÷ 100 000 = ${value} km` }], answer: `${value}` },
    misconceptions: [
      { when: `${cm * denom / 100}`, feedback: 'That stops at metres. One more conversion is needed to reach kilometres.' },
      { when: `${cm}`, feedback: 'That is the distance on the map, not on the ground.' },
    ],
    verify: { kind: 'fraction', value },
  };
}

export const GEOMETRY_CONTENT = {
  G6_LINES:      withWorkedExample(buildLinesG6),
  G6_SYMMETRY:   withWorkedExample(buildSymmetryG6),
  // Cambridge gap fill
  G8_ANGLE_RELATIONSHIPS: withWorkedExample(buildParallelAngles),
  G8_CONGRUENCE:          withWorkedExample(buildCongruenceTest),
  // CBC Grade 9 Geometry 4.1 / 4.2
  // CBC Grade 7 4.2 Constructions and Grade 8 4.3 Scale Drawing
  G7_ANGLE_CONSTRUCTION:     withWorkedExample(buildAngleConstruction),
  G8_SCALE_FORMS:            withWorkedExample(buildScaleForms),
  G9_PARALLEL_PERPENDICULAR: withWorkedExample(buildParallelPerpendicular),
  G9_ELEVATION_DEPRESSION:   withWorkedExample(buildElevationDepression),
  G8_SIMILARITY:          withWorkedExample(buildSimilarity),
  G9_CONSTRUCTION:        withWorkedExample(buildConstructionFacts),
  G9_BEARINGS:            withWorkedExample(buildBearings),
  G6_TRIANGLE_PROPERTIES: withWorkedExample(buildTriangleAngle),
  G6_ANGLE_PROPERTIES:    withWorkedExample(buildAnglesLine),
  G8_POLYGON_ANGLES:      withWorkedExample(buildPolygonAngles),
  G7_PYTHAGORAS:          withWorkedExample(buildPythagoras),
  G9_TRIG_INTRO:          withWorkedExample(buildTrigRatio),
  G9_LOCI:                withWorkedExample(buildLoci),
  G9_CIRCLE_THEOREMS_INTRO: withWorkedExample(buildCircleTheorems),
  G9_TRIG_PROBLEMS:       withWorkedExample(buildTrigProblems),
};

export const GEOMETRY_SKILL_IDS = Object.keys(GEOMETRY_CONTENT);

// ---- Grade 6 lines (F13, 9 Dec 2026): the Grade 5 and Grade 6 banks moved here from
// problemGenerators.js, now served with an instruction, two hints and the steps.
export const LINES_G5 = [
  { q: 'Lines that never meet, however far they go, are called ___ lines.', a: 'parallel' },
  { q: 'Lines that meet at a right angle are called ___ lines.', a: 'perpendicular' },
  { q: 'Lines that cross each other are called ___ lines.', a: 'intersecting', acc: ['intersecting', 'crossing'] },
  { q: 'The two rails of a railway line are parallel or perpendicular?', a: 'parallel' },
  { q: 'At the corner of an exercise book page, the two edges meet at 90°. Are they parallel or perpendicular?', a: 'perpendicular' },
  { q: 'In the letter T, the two lines are parallel or perpendicular?', a: 'perpendicular' },
  { q: 'In the letter H, the two upright lines are parallel or perpendicular?', a: 'parallel' },
  { q: 'Two lines cross, but not at a right angle. Are they parallel, perpendicular or intersecting?', a: 'intersecting' },
  { q: 'A line that goes straight across, like the horizon, is horizontal or vertical?', a: 'horizontal' },
  { q: 'A line that goes straight up and down, like a flag pole, is horizontal or vertical?', a: 'vertical' },
  { q: 'Perpendicular lines meet at an angle of how many degrees?', a: '90', acc: ['90', '90°', 'right angle'] },
  { q: 'Where two perpendicular lines cross, how many right angles are made?', a: '4' },
  { q: 'The two long edges of a ruler are parallel or perpendicular?', a: 'parallel' },
  { q: 'The lines on a page of an exercise book are parallel or perpendicular?', a: 'parallel' },
  { q: 'A goal post and the ground it stands on meet at a right angle. Are they parallel or perpendicular?', a: 'perpendicular' },
  { q: 'The two edges of a straight road are parallel or perpendicular?', a: 'parallel' },
  { q: 'In a plus sign (+), the two lines are parallel or perpendicular?', a: 'perpendicular' },
  { q: 'In the letter X, the two lines cross but not at a right angle. Are they parallel, perpendicular or intersecting?', a: 'intersecting' },
  { q: 'In the letter L, the two lines are parallel or perpendicular?', a: 'perpendicular' },
  { q: 'In the equals sign (=), the two lines are parallel or perpendicular?', a: 'parallel' },
  { q: 'The edge of a table top and a table leg meet at a right angle. Are they parallel or perpendicular?', a: 'perpendicular' },
  { q: 'A wall and the floor of a classroom meet. Are they parallel or perpendicular?', a: 'perpendicular' },
  { q: 'The surface of still water in a basin is horizontal or vertical?', a: 'horizontal' },
  { q: 'A plumb line (a string with a weight hanging from it) is horizontal or vertical?', a: 'vertical' },
];
export const LINES_G6 = [
  { q: 'The opposite sides of a rectangle are parallel or perpendicular?', a: 'parallel' },
  { q: 'Two sides of a square that meet at a corner are parallel or perpendicular?', a: 'perpendicular' },
  { q: 'How many pairs of parallel sides does a rectangle have?', a: '2' },
  { q: 'How many pairs of parallel sides does a trapezium have?', a: '1' },
  { q: 'How many pairs of parallel sides does a parallelogram have?', a: '2' },
  { q: 'A horizontal line and a vertical line meet. Are they parallel or perpendicular?', a: 'perpendicular' },
  { q: 'How many pairs of parallel sides does a square have?', a: '2' },
  { q: 'How many pairs of parallel sides does a kite have?', a: '0', acc: ['0', 'none', 'zero'] },
  { q: 'How many pairs of parallel sides does a rhombus have?', a: '2' },
  { q: 'How many pairs of parallel sides does a regular hexagon have?', a: '3' },
  { q: 'How many pairs of parallel sides does a triangle have?', a: '0', acc: ['0', 'none', 'zero'] },
  { q: 'Which quadrilateral has exactly one pair of parallel sides: a trapezium or a parallelogram?', a: 'trapezium', acc: ['trapezium', 'a trapezium'] },
  { q: 'The diagonals of a square cross at a right angle. Are they perpendicular or parallel?', a: 'perpendicular' },
  { q: 'Two lines are both perpendicular to the same line. Are they parallel or perpendicular to each other?', a: 'parallel' },
];
const LINE_WORDS = {
  parallel: 'Parallel lines stay the same distance apart and never meet, like the two rails of a railway.',
  perpendicular: 'Perpendicular lines meet at a right angle (90°), like the two lines of a plus sign.',
  intersecting: 'Intersecting lines cross each other, but not at a right angle.',
  horizontal: 'A horizontal line lies flat, like the horizon or still water.',
  vertical: 'A vertical line stands straight up and down, like a flag pole or a plumb line.',
};
export function buildLinesG6() {
  const t = pick([...LINES_G5, ...LINES_G6]);
  const word = LINE_WORDS[t.a];
  const count = /^\d+$/.test(t.a);
  const type = /___/.test(t.q) ? 'lines-name' : count ? 'lines-count' : 'lines-choose';
  const instruction = type === 'lines-name' ? 'Write the missing word.' : count ? 'Give the number.' : 'Choose the right word.';
  const hints = count
    ? (/parallel sides/.test(t.q)
      ? ['A pair of parallel sides is two sides that face each other and never meet.', 'Picture the shape and check each pair of opposite sides.']
      : ['Picture the corner of an exercise book page, where two edges meet square.', 'A full turn is 360°, and that square corner is a quarter of a turn. Picture two lines crossing like a plus sign and count those corners.'])
    : ['Some lines never meet, however far they go; some meet at a square corner; some cross at a slant. Some lie flat and some stand straight up.', 'Picture the lines in the question: do they meet, and if they do, is the corner square?'];
  const steps = [
    { text: word || (count ? hints[0] : 'Think about how the lines meet.'), expr: '' },
    { text: `So the answer is ${t.a}.`, expr: '' },
  ];
  return { type, instruction, question: t.q, answer: t.a, accepts: t.acc ? accepts(...t.acc) : accepts(t.a),
    hints: hintLadder(...hints), solution: { steps, answer: t.a }, misconceptions: [], verify: { kind: 'text', value: t.a } };
}

// ---- Grade 6 symmetry (F13, 9 Dec 2026): lines of symmetry and order of
// rotational symmetry of shapes and capital letters, with the steps.
export function buildSymmetryG6() {
  const n = randInt(5, 12);
  const shapes = [{ s: 'square', l: 4, r: 4 }, { s: 'equilateral triangle', l: 3, r: 3 }, { s: 'rectangle', l: 2, r: 2 }, { s: 'isosceles triangle', l: 1, r: 1 },
    { s: 'scalene triangle', l: 0, r: 1 }, { s: 'rhombus', l: 2, r: 2 }, { s: 'kite', l: 1, r: 1 }, { s: 'parallelogram', l: 0, r: 2 }, { s: 'regular pentagon', l: 5, r: 5 },
    { s: 'regular hexagon', l: 6, r: 6 }, { s: 'regular octagon', l: 8, r: 8 }, { s: `regular polygon with ${n} sides`, l: n, r: n }];
  const letters = [['A', 1], ['H', 2], ['M', 1], ['T', 1], ['X', 2], ['E', 1], ['B', 1], ['F', 0], ['N', 0], ['Z', 0], ['W', 1], ['U', 1]];
  const none = ['0', 'none', 'zero', 'no lines'];
  const kind = pick(['lines', 'order', 'letter']);
  if (kind === 'lines') {
    const sh = pick(shapes);
    return { type: 'sym-lines', instruction: 'Count the lines of symmetry.', question: `How many lines of symmetry does a ${sh.s} have?`,
      answer: String(sh.l), accepts: sh.l === 0 ? accepts(...none) : accepts(String(sh.l)),
      hints: hintLadder('A line of symmetry folds the shape so one half lands exactly on the other.', 'Try every fold: corner to corner and side to side. Count the folds that work.'),
      solution: { steps: [{ text: sh.s.startsWith('regular') ? 'A regular shape has one line of symmetry for each side.' : `Fold the ${sh.s} every way that could work and keep the folds that match exactly.`, expr: '' }, { text: `A ${sh.s} has ${sh.l} line${sh.l === 1 ? '' : 's'} of symmetry.`, expr: '' }], answer: String(sh.l) },
      misconceptions: [], verify: { kind: 'number', value: sh.l } };
  }
  if (kind === 'order') {
    const sh = pick(shapes);
    return { type: 'sym-order', instruction: 'Give the order of rotational symmetry.', question: `What is the order of rotational symmetry of a ${sh.s}?`,
      answer: String(sh.r), accepts: accepts(String(sh.r)),
      hints: hintLadder('Turn the shape round one full turn about its centre.', 'Count how many times it looks exactly the same. The starting position counts once.'),
      solution: { steps: [{ text: 'Turn the shape once all the way round and count the matching positions.', expr: '' }, { text: `A ${sh.s} matches itself ${sh.r} time${sh.r === 1 ? '' : 's'}, so its order is ${sh.r}.`, expr: '' }], answer: String(sh.r) },
      misconceptions: [], verify: { kind: 'number', value: sh.r } };
  }
  const [L, k] = pick(letters);
  return { type: 'sym-letter', instruction: 'Count the lines of symmetry in the letter.', question: `How many lines of symmetry does the capital letter ${L} have?`,
    answer: String(k), accepts: k === 0 ? accepts(...none) : accepts(String(k)),
    hints: hintLadder('Imagine folding the letter down the middle, then across the middle.', 'A fold counts only if one half lands exactly on the other.'),
    solution: { steps: [{ text: `Try folding ${L} up and down, then across.`, expr: '' }, { text: `${L} has ${k} line${k === 1 ? '' : 's'} of symmetry.`, expr: '' }], answer: String(k) },
    misconceptions: [], verify: { kind: 'number', value: k } };
}
