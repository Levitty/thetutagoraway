// ============================================================================
// "READ THE CLOCK." SHOWS A CLOCK, AND A CLOCK'S NUMBERS CAN BE READ
//
// Found by the simulated classroom on 2 Dec 2026: Grade 1-3 time served
// "Read the clock. The long hand points to 12 and the short hand points to 5."
// with no clock on the screen. The item now carries a clock face (picture kind
// 'time'), which every screen draws (QuestionMedia, the young lesson, the
// bridge lesson). The teaching clock (TeachingVisual 'clock') drew its numbers
// in pale grey on a white face, unreadable on the light card; it now takes its
// colours from figurePalette, as the number-line jump's zero does.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSync } from 'esbuild';
import { generateProblem } from '../src/ai-tutor/problemGenerators.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const dir = mkdtempSync(join(tmpdir(), 'horeb-clock-'));
const bundle = join(dir, 'clock.cjs');
buildSync({
  stdin: {
    contents: `export { renderToStaticMarkup } from 'react-dom/server';
      export { createElement } from 'react';
      export { YoungPicture } from './src/ai-tutor/YoungPicture.jsx';
      export { TeachingVisual } from './src/ai-tutor/TeachingVisual.jsx';`,
    resolveDir: root, loader: 'jsx',
  },
  bundle: true, platform: 'node', format: 'cjs', outfile: bundle, logLevel: 'silent',
  loader: { '.js': 'jsx' }, jsx: 'transform',
});
const { renderToStaticMarkup, createElement, YoungPicture, TeachingVisual } = createRequire(import.meta.url)(bundle);
rmSync(dir, { recursive: true, force: true });

const luminance = (hex) => {
  const h = hex.length === 4 ? '#' + [...hex.slice(1)].map(c => c + c).join('') : hex;
  const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)
    .map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const CARD = '#fdfcf8'; // TeachingVisual's card
const textFills = (html) => [...html.matchAll(/<text[^>]*fill="(#[0-9a-fA-F]{3,6})"/g)].map(m => m[1]);

test('every "Read the clock" item carries a clock showing its own time', () => {
  let seen = 0;
  for (const id of ['G1_TIME', 'G2_TIME', 'G3_TIME']) {
    for (let i = 0; i < 400; i++) {
      const p = generateProblem(id);
      if (!p || !/read the clock/i.test(`${p.instruction || ''} ${p.question || ''}`)) continue;
      seen++;
      assert.equal(p.picture?.kind, 'time', `${id}: ${p.question}`);
      assert.equal(`${p.picture.h} o'clock`, p.answer, `${id}: the clock shows the answer's hour`);
      assert.equal(p.picture.m, 0);
    }
  }
  assert.ok(seen > 0, 'the clock items were drawn');
});

test('the clock picture has all twelve numerals and points the hour hand at the hour', () => {
  const html = renderToStaticMarkup(createElement(YoungPicture, { picture: { kind: 'time', h: 3, m: 0 } }));
  const numerals = [...html.matchAll(/<text[^>]*>(\d+)<\/text>/g)].map(m => +m[1]);
  assert.deepEqual(numerals, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  assert.ok(html.includes('aria-label="a clock showing 3:00"'));
  const lines = [...html.matchAll(/<line x1="100" y1="100" x2="([\d.e-]+)" y2="([\d.e-]+)"/g)].map(m => [+m[1], +m[2]]);
  assert.equal(lines.length, 2, 'an hour hand and a minute hand');
  const [hour, minute] = lines;
  assert.ok(hour[0] > 140 && Math.abs(hour[1] - 100) < 1, 'the hour hand points to 3');
  assert.ok(Math.abs(minute[0] - 100) < 1 && minute[1] < 40, 'the minute hand points to 12');
});

test('the teaching clock and the number-line jump write their numbers readably on the card', () => {
  for (const model of [
    { type: 'clock', data: { h: 5, m: 30 } },
    { type: 'numberline-jump', data: { from: -3, delta: 7 } },
  ]) {
    const html = renderToStaticMarkup(createElement(TeachingVisual, { model }));
    const fills = textFills(html);
    assert.ok(fills.length > 0, model.type);
    for (const f of fills) assert.ok(contrast(f, CARD) >= 4.5, `${model.type}: text ${f} on ${CARD} is ${contrast(f, CARD).toFixed(2)}:1`);
  }
});
