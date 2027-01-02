/** Wanderwise's own code. GetYourGuide uses it to credit a booking to us. */
const PARTNER_ID = 'TN1TYYR';

type City = { path: string; countries: string[] };

const UK = ['united kingdom', 'uk', 'england', 'great britain'];
const MARRAKESH: City = { path: 'marrakesh-l208', countries: ['morocco'] };

/** GetYourGuide's own city pages. Every other place opens its search. */
const CITIES: Record<string, City> = {
  cairo: { path: 'cairo-l92', countries: ['egypt'] },
  dubai: {
    path: 'dubai-l173',
    countries: ['uae', 'united arab emirates'],
  },
  kyoto: { path: 'kyoto-l96826', countries: ['japan'] },
  lisbon: { path: 'lisbon-l42', countries: ['portugal'] },
  london: { path: 'london-l57', countries: UK },
  marrakech: MARRAKESH,
  marrakesh: MARRAKESH,
  paris: { path: 'paris-l16', countries: ['france'] },
  rome: { path: 'rome-l33', countries: ['italy'] },
  tangier: { path: 'tangier-l835', countries: ['morocco'] },
  tokyo: { path: 'tokyo-l193', countries: ['japan'] },
};

function findCity(destination: string) {
  const parts = destination
    .toLowerCase()
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);
  const city = Object.hasOwn(CITIES, parts[0] ?? '')
    ? CITIES[parts[0]]
    : undefined;
  const country = parts.length > 1 ? parts[parts.length - 1] : undefined;

  // "Paris, Texas" must not open Paris in France.
  return city && (!country || city.countries.includes(country))
    ? city
    : undefined;
}

/** Opens tours and tickets for one place, and counts the visit as ours. */
export function getToursUrl(destination: string) {
  const city = findCity(destination);
  const partner = `partner_id=${PARTNER_ID}&utm_medium=online_publisher`;

  return city
    ? `https://www.getyourguide.com/${city.path}/?${partner}`
    : `https://www.getyourguide.com/s/?q=${encodeURIComponent(destination.trim())}&${partner}`;
}
