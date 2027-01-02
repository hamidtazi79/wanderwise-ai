/** Asks the AI for one different stop in a trip. Server only. */
import { z } from 'genkit';

import { ActivitySchema } from '@/ai/activity-schema';
import { ai, FALLBACK_MODEL, PRIMARY_MODEL } from '@/ai/genkit';
import {
  LIMITS,
  PERIODS,
  type Activity,
  type Period,
  type Trip,
} from '@/lib/edit-trip';

const TIME_LIMIT_MS = 15_000;
/** A new stop further away than this does not fit the same day. */
const MAX_DISTANCE_KM = 60;

type SwapRequest = {
  destination: string;
  interests: string;
  budget: string;
  trip: Trip;
  day: number;
  period: Period;
  current: Activity;
};

const prompt = ai.definePrompt({
  name: 'suggestSwapPrompt',

  input: {
    schema: z.object({
      destination: z.string(),
      interests: z.string(),
      budget: z.string(),
      dayTitle: z.string(),
      period: z.string(),
      current: z.string(),
      sameDay: z.string(),
      alreadyPlanned: z.string(),
    }),
  },

  output: { schema: ActivitySchema },

  prompt: `
You are a careful local travel planner. Replace one stop in an existing trip.

Destination: {{destination}}
Traveler interests: {{interests}}
Budget level: {{budget}}
Theme of the day: {{dayTitle}}
Time of day: {{period}}
Stop to replace: {{current}}
Other stops on the same day: {{sameDay}}

Already in this trip, so do not suggest any of these, or the same place under
another name: {{alreadyPlanned}}

RULES

- Suggest exactly one activity that suits the {{period}}, the interests and
  the budget.
- Choose a real place in or near {{destination}} that you are confident
  exists and is open to visitors. When unsure, choose a well-known place.
- Choose somewhere close to the other stops on the same day.
- Make it clearly different from the stop being replaced.
- Write the description as one natural paragraph. Do not put labels such as
  "Address:" or "Cost:" in it, and do not mention the replaced stop.
- Give the realistic cost per person in USD, or 0 when it is free.
- Give approximate decimal latitude and longitude for the place.
`,
});

const normalise = (text: string) =>
  text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

function hasPin(activity: Partial<Activity>) {
  return (
    Number.isFinite(activity.latitude) && Number.isFinite(activity.longitude)
  );
}

function getDistanceKm(from: Activity, to: Activity) {
  const radians = (degrees: number) => (degrees * Math.PI) / 180;
  const a =
    Math.sin(radians(to.latitude - from.latitude) / 2) ** 2 +
    Math.cos(radians(from.latitude)) *
      Math.cos(radians(to.latitude)) *
      Math.sin(radians(to.longitude - from.longitude) / 2) ** 2;

  return 12742 * Math.asin(Math.min(1, Math.sqrt(a)));
}

function isUsable(next: Activity, all: Activity[], sameDay: Activity[]) {
  const name = normalise(next.activity);
  const isRepeat = all.some((item) => normalise(item.activity) === name);
  const pins = sameDay.filter(hasPin);
  const isOnEarth =
    hasPin(next) &&
    Math.abs(next.latitude) <= 90 &&
    Math.abs(next.longitude) <= 180;
  const isNear =
    !pins.length ||
    pins.some((pin) => getDistanceKm(pin, next) <= MAX_DISTANCE_KM);

  return (
    Boolean(name && next.location.trim()) && !isRepeat && isOnEarth && isNear
  );
}

/** Returns null when neither AI model gave a stop that fits the trip. */
export async function suggestSwap({
  destination,
  interests,
  budget,
  trip,
  day,
  period,
  current,
}: SwapRequest): Promise<Activity | null> {
  const listDay = (plan: Trip['days'][number]) =>
    PERIODS.flatMap(({ value }) => plan[value] ?? []);
  const plan = trip.days.find((item) => item.day === day);
  const sameDay = plan ? listDay(plan) : [];
  const all = trip.days.flatMap(listDay);
  const describe = (items: Activity[]) =>
    items
      .map(({ activity, location }) => `${activity} (${location})`)
      .join('; ')
      .slice(0, 6000) || 'none';

  const input = {
    destination: destination.slice(0, 120),
    interests: interests.slice(0, 300),
    budget,
    dayTitle: (plan?.title ?? '').slice(0, 150),
    period,
    current: describe([current]),
    sameDay: describe(
      sameDay.filter((item) => item.activity !== current.activity),
    ),
    alreadyPlanned: describe(all),
  };

  for (const model of [PRIMARY_MODEL, FALLBACK_MODEL]) {
    try {
      const { output } = await prompt(input, {
        model,
        abortSignal: AbortSignal.timeout(TIME_LIMIT_MS),
      });

      if (output && isUsable(output, all, sameDay)) {
        return {
          activity: output.activity.trim().slice(0, LIMITS.activity),
          description: output.description.trim().slice(0, LIMITS.description),
          location: output.location.trim().slice(0, LIMITS.location),
          latitude: output.latitude,
          longitude: output.longitude,
          cost: Math.min(Math.max(Number(output.cost) || 0, 0), LIMITS.cost),
        };
      }

      console.error(`[swap] ${model} gave a stop that does not fit the trip.`);
    } catch (error) {
      console.error(`[swap] ${model} failed:`, error);
    }
  }

  return null;
}
