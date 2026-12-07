// ============================================================================
// FAIR KENYAN CONTEXTS for question families: names, believable prices, real
// places. A price comes from this table, so "a pencil costs 1422 shillings"
// cannot happen. Prices are rough 2026 shop prices, chosen to be believable
// rather than exact; a question that needs other numbers says so in its story.
// ============================================================================
import { pick, randInt } from '../schema.js';
import { commas } from './core.js';

const GIRLS = ['Wanjiru', 'Achieng', 'Amina', 'Nyambura', 'Halima', 'Chebet', 'Wambui', 'Akinyi', 'Njeri', 'Asha', 'Nyaboke', 'Zawadi', 'Muthoni', 'Naliaka', 'Cherono', 'Makena', 'Mwende', 'Nekesa', 'Fatuma'];
const BOYS = ['Juma', 'Kiprono', 'Otieno', 'Baraka', 'Mutua', 'Omondi', 'Kamau', 'Kioko', 'Mugambi', 'Wafula', 'Barasa', 'Kipchoge', 'Mwangi', 'Ochieng', 'Hassan', 'Karimi', 'Onyango', 'Musa'];
const asPerson = (name, girl) => ({ name, she: girl ? 'she' : 'he', her: girl ? 'her' : 'his', herObj: girl ? 'her' : 'him', She: girl ? 'She' : 'He', Her: girl ? 'Her' : 'His' });
export const person = () => (Math.random() < 0.5 ? asPerson(pick(GIRLS), true) : asPerson(pick(BOYS), false));
export const twoPeople = () => { const a = person(); let b = person(); while (b.name === a.name) b = person(); return [a, b]; };

// sh 1,250
export const sh = (n) => `sh ${commas(n)}`;

// The price table is shared with the authored builders (feedback F24).
export { PRICES, price } from '../prices.js';

// [town, town, road km], rounded.
export const ROUTES = [['Nairobi', 'Nakuru', 160], ['Nairobi', 'Mombasa', 480], ['Nairobi', 'Kisumu', 350], ['Nairobi', 'Eldoret', 310], ['Nairobi', 'Thika', 45], ['Nairobi', 'Nyeri', 150], ['Nairobi', 'Machakos', 60], ['Nakuru', 'Kisumu', 185], ['Nakuru', 'Eldoret', 155], ['Mombasa', 'Malindi', 120], ['Nairobi', 'Meru', 225], ['Kisumu', 'Kakamega', 50], ['Nairobi', 'Garissa', 370], ['Eldoret', 'Kitale', 70]];
export const route = () => pick(ROUTES);
export const TOWNS = ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret', 'Thika', 'Nyeri', 'Machakos', 'Kitale', 'Malindi', 'Garissa', 'Kakamega', 'Meru', 'Embu', 'Kericho'];

// Longitudes, rounded to whole degrees: positive east, negative west.
export const LONGITUDES = [['Nairobi', 37], ['Mombasa', 40], ['Kisumu', 35], ['Kampala', 33], ['Dar es Salaam', 39], ['Addis Ababa', 39], ['Kinshasa', 15], ['Lagos', 3], ['Dubai', 55], ['Delhi', 77], ['Beijing', 116], ['Tokyo', 140], ['London', 0], ['Accra', 0], ['New York', -74], ['Lima', -77]];
export const lonText = (l) => (l === 0 ? '0°' : l > 0 ? `${l}°E` : `${-l}°W`);

// Temperatures a Kenyan child can picture, in °C.
export const PLACES_TEMP = [['Lodwar', 28, 38], ['Mombasa', 24, 33], ['Nairobi', 12, 27], ['Eldoret', 10, 25], ['Nyeri', 9, 24], ['Kisumu', 18, 32], ['Garissa', 24, 38]];
