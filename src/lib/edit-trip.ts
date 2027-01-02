import type { GenerateSmartItineraryOutput } from '@/ai/flows/generate-smart-itineraries';

export type Trip = GenerateSmartItineraryOutput;
export type Activity = Trip['days'][number]['morning'][number];
export type Period = 'morning' | 'afternoon' | 'evening';

export type Slot = { day: number; period: Period };
export type Position = Slot & { index: number };

/** What a person can type for an activity. */
export type ActivityDetails = {
  activity: string;
  description: string;
  location: string;
  cost: number;
};

export const PERIODS: { value: Period; label: string }[] = [
  { value: 'morning', label: 'Morning' },
  { value: 'afternoon', label: 'Afternoon' },
  { value: 'evening', label: 'Evening' },
];

export const LIMITS = {
  activity: 120,
  description: 1000,
  location: 150,
  cost: 100000,
  perPeriod: 10,
};

/** An edit that cannot be made. The message is written for the visitor. */
export class TripEditError extends Error {}

function getList(trip: Trip, { day, period }: Slot) {
  const plan = trip.days.find((item) => item.day === day);

  if (!plan) {
    throw new TripEditError('That day is no longer in this trip.');
  }

  return (plan[period] ??= []);
}

/**
 * Finds the exact activity the person was looking at. If the trip was edited
 * somewhere else, the position alone could point at a different activity.
 */
function findIndex(list: Activity[], original: Activity, index: number) {
  const wanted = JSON.stringify(original);
  const matches = (item?: Activity) => JSON.stringify(item) === wanted;
  const found = matches(list[index]) ? index : list.findIndex(matches);

  if (found < 0) {
    throw new TripEditError(
      'This activity was changed somewhere else. Please check it and try again.'
    );
  }

  return found;
}

function insert(list: Activity[], activity: Activity, index = list.length) {
  if (list.length >= LIMITS.perPeriod) {
    throw new TripEditError(
      `You can plan up to ${LIMITS.perPeriod} activities for one part of the day.`
    );
  }

  list.splice(index, 0, activity);
}

function normalise(place?: string) {
  return (place ?? '').trim().toLowerCase();
}

function applyDetails(
  current: Partial<Activity>,
  details: ActivityDetails
): Activity {
  const { latitude, longitude, ...rest } = current;
  const next = { ...rest, ...details } as Activity;

  // A new place must not keep the map pin of the old one.
  if (
    latitude != null &&
    longitude != null &&
    normalise(current.location) === normalise(details.location)
  ) {
    next.latitude = latitude;
    next.longitude = longitude;
  }

  return next;
}

// Each edit below changes the trip it is given, which must be a fresh copy.

export function addActivity(trip: Trip, slot: Slot, details: ActivityDetails) {
  insert(getList(trip, slot), applyDetails({}, details));
}

export function changeActivity(
  trip: Trip,
  from: Position,
  original: Activity,
  to: Slot,
  details: ActivityDetails
) {
  const list = getList(trip, from);
  const index = findIndex(list, original, from.index);
  const next = applyDetails(list[index], details);

  if (from.day === to.day && from.period === to.period) {
    list[index] = next;
    return;
  }

  insert(getList(trip, to), next);
  list.splice(index, 1);
}

export function removeActivity(trip: Trip, from: Position, original: Activity) {
  const list = getList(trip, from);
  list.splice(findIndex(list, original, from.index), 1);
}

/** Puts a removed activity back where it was. */
export function restoreActivity(trip: Trip, at: Position, activity: Activity) {
  insert(getList(trip, at), activity, at.index);
}

/** Puts a different activity in the same place in the day. */
export function swapActivity(
  trip: Trip,
  at: Position,
  original: Activity,
  next: Activity
) {
  const list = getList(trip, at);
  list[findIndex(list, original, at.index)] = next;
}
