// ============================================================================
// BELIEVABLE KENYAN PRICES, ONE TABLE FOR ALL CONTENT (feedback F24).
//
// "A trader buys a mango for 522 shillings" happened because the authored
// money builders drew a number first and pasted a fixed item round it. Every
// story that names a thing and its price takes the price from here, or picks a
// thing that fits the price it drew (itemsAt). The question families used this
// same table already (families/kenya.js re-exports it).
//
// item -> [lowest, highest, step] in shillings, per the unit named. Rough 2026
// shop prices: wide enough to give varied numbers, never so wide a parent
// would stop believing the story.
// ============================================================================
import { pick, randInt } from './schema.js';

export const PRICES = {
  pencil: [10, 30, 5], pen: [20, 50, 5], rubber: [10, 30, 5], ruler: [30, 80, 10], 'exercise book': [40, 120, 10], 'geometry set': [150, 350, 50], 'school bag': [800, 2500, 100],
  'story book': [150, 900, 10], 'box of chalk': [50, 300, 10], desk: [2500, 6000, 100], 'T-shirt': [300, 1200, 50], 'pair of sandals': [200, 800, 50], 'pair of shoes': [1200, 4000, 100], 'pineapple': [80, 200, 10],
  mango: [20, 60, 5], orange: [10, 30, 5], banana: [10, 25, 5], egg: [15, 25, 5], mandazi: [10, 20, 5], chapati: [20, 40, 5], 'loaf of bread': [55, 75, 5], 'bottle of soda': [50, 80, 10],
  'kg of sugar': [150, 200, 10], 'kg of rice': [130, 220, 10], 'kg of maize flour': [90, 140, 10], 'kg of tomatoes': [80, 140, 10], 'kg of beans': [150, 220, 10], 'litre of milk': [60, 90, 5], 'litre of cooking oil': [300, 400, 10], 'litre of petrol': [170, 200, 5],
  'bag of maize': [3500, 5500, 100], 'sack of potatoes': [2500, 4500, 100], goat: [5000, 12000, 500], hen: [600, 1200, 50], 'bag of cement': [650, 900, 10],
  radio: [1500, 5000, 100], 'mobile phone': [6000, 25000, 500], bicycle: [8000, 20000, 500], 'sewing machine': [12000, 30000, 500], television: [18000, 45000, 500], fridge: [30000, 70000, 1000], 'solar panel': [8000, 25000, 500], motorcycle: [120000, 220000, 5000],
};

/** A believable price for one of the item, on the item's step. */
export const price = (item) => { const [lo, hi, step] = PRICES[item]; return lo + step * randInt(0, Math.floor((hi - lo) / step)); };

/** Does n shillings fit one of the item? */
export const fitsPrice = (item, n) => { const r = PRICES[item]; return !!r && n >= r[0] && n <= r[1]; };

/** The items in pool (default: all) that one could believably buy for n shillings. */
export const itemsAt = (n, pool = Object.keys(PRICES)) => pool.filter(it => fitsPrice(it, n));

/** One item from pool that fits n shillings, or null. */
export const itemAt = (n, pool) => { const all = itemsAt(n, pool); return all.length ? pick(all) : null; };

const IRREGULAR = { mandazi: 'mandazi', chapati: 'chapati', 'loaf of bread': 'loaves of bread', 'box of chalk': 'boxes of chalk', 'pair of sandals': 'pairs of sandals', 'pair of shoes': 'pairs of shoes', 'bottle of soda': 'bottles of soda' };
/** "exercise books", "loaves of bread", "mandazi". */
export const plural = (item) => IRREGULAR[item] || (/^(kg|litre|bag|sack) of /.test(item) ? item.replace(/^(\w+)/, (w) => `${w}s`) : `${item}s`);
/** "a mango", "an orange". */
export const withArticle = (item) => `${/^[aeiou]/i.test(item) ? 'an' : 'a'} ${item}`;
