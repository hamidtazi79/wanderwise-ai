import { addDays, getLocalToday, isTripDate } from '@/lib/trip-dates';

/** Wanderwise's own codes. Expedia uses them to credit a booking to us. */
const CAMREF = '1100l5Iqgj';
const CREATIVE_REF = '1011l87747';
const AD_REF = 'PZ44hlG2bw';

/** The longest stay Expedia searches for. */
const MAX_NIGHTS = 28;

type HotelSearch = {
  destination: string;
  /** "2027-03-14". Left out of the search when missing or in the past. */
  startDate?: string;
  /** Trip length. Three days means two nights. */
  days?: number;
};

const toQuery = (values: Record<string, string>) =>
  Object.entries(values)
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join('&');

/** Opens Expedia's hotels for one place, and counts the visit as ours. */
export function getExpediaHotelsUrl({
  destination,
  startDate,
  days,
}: HotelSearch) {
  const search: Record<string, string> = { destination: destination.trim() };

  if (isTripDate(startDate) && startDate >= getLocalToday()) {
    const nights = Math.min(Math.max((Number(days) || 2) - 1, 1), MAX_NIGHTS);
    const endDate = addDays(startDate, nights);

    Object.assign(search, { d1: startDate, startDate, d2: endDate, endDate });
  }

  return `https://expedia.com/affiliate?${toQuery({
    siteid: '1',
    landingPage: `https://www.expedia.co.uk/Hotel-Search?${toQuery(search)}`,
    camref: CAMREF,
    creativeref: CREATIVE_REF,
    adref: AD_REF,
  })}`;
}
