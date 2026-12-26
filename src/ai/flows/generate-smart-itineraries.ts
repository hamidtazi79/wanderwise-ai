'use server';

/**
 * @fileOverview Generates destination-specific travel itineraries,
 * activity costs, hotel recommendations, and map coordinates.
 *
 * - generateSmartItinerary - Generates a personalized travel itinerary.
 * - GenerateSmartItineraryInput - Input type for itinerary generation.
 * - GenerateSmartItineraryOutput - Output type for itinerary generation.
 */

import { ai, FALLBACK_MODEL, PRIMARY_MODEL } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateSmartItineraryInputSchema = z.object({
  destination: z
    .string()
    .min(2)
    .describe('The city, region, or country for the itinerary.'),

  duration: z
    .number()
    .int()
    .min(1)
    .max(14)
    .describe('The duration of the trip in days.'),

  interests: z
    .string()
    .describe('A comma-separated list of traveler interests.'),

  budget: z
    .enum(['low', 'medium', 'high'])
    .describe('The traveler budget level.'),
});

export type GenerateSmartItineraryInput = z.infer<
  typeof GenerateSmartItineraryInputSchema
>;

const ActivitySchema = z.object({
  activity: z
    .string()
    .describe('A concise title for the activity.'),

  description: z
    .string()
    .describe(
      'A detailed, natural paragraph explaining the activity and why it suits the traveler.'
    ),

  location: z
    .string()
    .describe(
      'A specific landmark, neighborhood, district, attraction, or approximate area.'
    ),

  latitude: z
    .number()
    .describe(
      'The approximate latitude of the activity location as a decimal number.'
    ),

  longitude: z
    .number()
    .describe(
      'The approximate longitude of the activity location as a decimal number.'
    ),

  cost: z
    .number()
    .describe(
      'The estimated per-person cost of the activity in USD. Use 0 for free activities.'
    ),
});

const DayPlanSchema = z.object({
  day: z
    .number()
    .describe('The itinerary day number, beginning with 1.'),

  title: z
    .string()
    .describe("A short and engaging title for the day's theme."),

  morning: z
    .array(ActivitySchema)
    .describe('One or more morning activities.'),

  afternoon: z
    .array(ActivitySchema)
    .describe('One or more afternoon activities.'),

  evening: z
    .array(ActivitySchema)
    .describe('One or more evening activities.'),
});

const HotelRecommendationSchema = z.object({
  category: z
    .enum(['Budget', 'Mid-range', 'Premium'])
    .describe('The accommodation price category.'),

  area: z
    .string()
    .describe(
      'A real neighborhood, district, resort area, or suitable part of the destination.'
    ),

  description: z
    .string()
    .describe(
      'A concise explanation of why this area suits this category of traveler.'
    ),

  latitude: z
    .number()
    .describe(
      'The approximate latitude of the recommended accommodation area.'
    ),

  longitude: z
    .number()
    .describe(
      'The approximate longitude of the recommended accommodation area.'
    ),

  pricePerNight: z
    .number()
    .describe(
      'A realistic approximate starting nightly accommodation price in USD.'
    ),

  currency: z
    .string()
    .describe('The currency used for the nightly price.'),
});

const GenerateSmartItineraryOutputSchema = z.object({
  overview: z
    .string()
    .describe(
      'A brief and engaging paragraph summarizing the complete trip.'
    ),

  days: z
    .array(DayPlanSchema)
    .describe('The complete day-by-day itinerary.'),

  hotelRecommendations: z
    .array(HotelRecommendationSchema)
    .describe(
      'Exactly three destination-specific accommodation recommendations: Budget, Mid-range, and Premium.'
    ),
});

export type GenerateSmartItineraryOutput = z.infer<
  typeof GenerateSmartItineraryOutputSchema
>;

export type GenerateSmartItineraryErrorCode =
  | 'busy'
  | 'timeout'
  | 'configuration'
  | 'invalid_input'
  | 'failed';

/**
 * Errors are returned rather than thrown. In production, Next.js hides the
 * message of any error thrown by a server action, so the form could never
 * tell the visitor what had gone wrong.
 */
export type GenerateSmartItineraryResult =
  | { ok: true; itinerary: GenerateSmartItineraryOutput }
  | { ok: false; code: GenerateSmartItineraryErrorCode; message: string };

const prompt = ai.definePrompt({
  name: 'generateSmartItineraryPrompt',

  input: {
    schema: GenerateSmartItineraryInputSchema,
  },

  output: {
    schema: GenerateSmartItineraryOutputSchema,
  },

  prompt: `
You are a world-class travel planner creating a professional,
destination-specific itinerary with map-ready location data.

USER REQUEST

Destination: {{destination}}
Duration: {{duration}} days
Interests: {{interests}}
Budget: {{budget}}

GENERAL REQUIREMENTS

- Generate practical recommendations specifically for {{destination}}.
- Adapt activities, accommodation areas, and prices to the destination.
- Adapt the itinerary to the user's selected budget.
- Use USD for every activity and accommodation price.
- Treat all prices as realistic planning estimates, not guaranteed live prices.
- Keep the itinerary geographically sensible.
- Group activities in nearby areas whenever practical.
- Avoid unnecessary travel across opposite sides of the destination on the same day.
- Avoid inventing exact street addresses when uncertain.
- Never reuse generic accommodation areas such as "outer central area",
  "city center area", or "luxury district" when a real local area can
  reasonably be recommended.
- Return only data matching the required output schema.

MAP COORDINATE REQUIREMENTS

Every activity and hotel recommendation must include:

- latitude
- longitude

Coordinate rules:

- Return latitude and longitude as decimal numbers.
- Do not return coordinates as strings.
- Latitude must be between -90 and 90.
- Longitude must be between -180 and 180.
- Coordinates should represent the named landmark, attraction,
  neighborhood, district, or approximate area.
- Use the center point of a neighborhood or district when the recommendation
  covers a broad area.
- Do not invent overly precise coordinates for an uncertain location.
- Use reasonable approximate coordinates that place the marker in the
  correct destination and local area.
- Confirm mentally that the coordinates belong to {{destination}} before
  returning them.
- Do not accidentally swap latitude and longitude.
- All activity coordinates must remain geographically close to the requested
  destination unless the itinerary explicitly includes a realistic day trip.

OVERVIEW

Create one engaging paragraph summarizing the complete trip.

DAILY ITINERARY

Create exactly {{duration}} day objects.

Each day must include:

- A sequential day number beginning with 1.
- A short and engaging title.
- At least one morning activity.
- At least one afternoon activity.
- At least one evening activity.

Every activity must include:

- A concise activity title.
- A useful and natural description.
- A realistic estimated per-person cost in USD.
- Use 0 when the activity is free.
- A specific location, neighborhood, landmark, attraction, or area.
- Approximate latitude.
- Approximate longitude.

Descriptions must be natural paragraphs.

Do not place labels such as "Address:", "Latitude:", "Longitude:",
"Price:", or "Cost:" inside activity descriptions.

Use the structured fields for location, coordinates, and cost.

HOTEL RECOMMENDATIONS

Create exactly three hotelRecommendations in this order:

1. Budget
2. Mid-range
3. Premium

For each recommendation:

- Recommend a real and suitable area within or near {{destination}}.
- Explain why the area suits that accommodation category.
- Provide the approximate center latitude of the recommended area.
- Provide the approximate center longitude of the recommended area.
- Provide a realistic approximate starting price per night.
- Use USD only.
- Set currency to "USD".
- Return the price as a number without a currency symbol.
- Do not recommend a specific hotel unless you are confident it exists.
- Prefer neighborhood or district recommendations over hotel names.
- Prices must reflect the local accommodation market.
- The Budget, Mid-range, and Premium areas may be different when appropriate.
- Make sure all three coordinates belong to their corresponding recommended
  areas.

For example, an affordable Moroccan or Tunisian city should normally have
lower accommodation estimates than central London, Paris, New York,
Dubai, Tokyo, or Switzerland.

FINAL VALIDATION

Before returning the result, verify:

- The number of day objects exactly equals {{duration}}.
- Day numbers are sequential.
- Every morning, afternoon, and evening array contains at least one activity.
- Every activity contains location, latitude, longitude, and cost.
- There are exactly three hotel recommendations.
- Hotel categories appear in this exact order:
  Budget, Mid-range, Premium.
- Every hotel recommendation contains latitude and longitude.
- All prices use USD.
- Coordinates are decimal numbers rather than text.
- Coordinates correspond approximately to the named places.
- The result matches the required output schema exactly.
`,
});

const HOTEL_CATEGORIES = ['Budget', 'Mid-range', 'Premium'] as const;

// The itinerary-builder page allows 60 seconds, so stop a little earlier.
const TOTAL_TIME_LIMIT_MS = 55_000;
const MIN_TIME_FOR_RETRY_MS = 12_000;

const ERROR_MESSAGES: Record<GenerateSmartItineraryErrorCode, string> = {
  busy: 'The AI service is currently busy. Please wait a moment and try again.',
  timeout:
    'Your itinerary took too long to generate. Please try again, or choose a shorter trip.',
  configuration:
    'The AI planner is temporarily unavailable. Please try again later.',
  invalid_input:
    'Please check your destination, interests, and trip length (1 to 14 days).',
  failed:
    'We could not complete your itinerary this time. Please try again.',
};

/**
 * Fixes small mistakes in the AI response instead of rejecting the whole trip.
 * Returns null when the response is too incomplete to show.
 */
function repairItinerary(
  output: GenerateSmartItineraryOutput,
  duration: number
): GenerateSmartItineraryOutput | null {
  const days = [...output.days]
    .sort((first, second) => first.day - second.day)
    .slice(0, duration)
    .map((day, index) => ({ ...day, day: index + 1 }));

  const isComplete =
    days.length === duration &&
    days.every(
      (day) => day.morning.length + day.afternoon.length + day.evening.length > 0
    );

  if (!isComplete) {
    return null;
  }

  const hotelRecommendations = HOTEL_CATEGORIES.flatMap((category) => {
    const hotel = output.hotelRecommendations.find(
      (recommendation) => recommendation.category === category
    );

    return hotel ? [{ ...hotel, currency: 'USD' }] : [];
  });

  return { ...output, days, hotelRecommendations };
}

function getErrorCode(error: unknown): GenerateSmartItineraryErrorCode {
  const text = (
    error instanceof Error ? `${error.name} ${error.message}` : String(error)
  ).toLowerCase();

  if (/abort|timeout|timed out|\[504/.test(text)) {
    return 'timeout';
  }

  if (/api[ _]key|\[401|\[403|\[404|permission_denied/.test(text)) {
    return 'configuration';
  }

  if (/\[429|\[503|\[500|overloaded|resource_exhausted|unavailable/.test(text)) {
    return 'busy';
  }

  return 'failed';
}

function failure(
  code: GenerateSmartItineraryErrorCode
): GenerateSmartItineraryResult {
  return { ok: false, code, message: ERROR_MESSAGES[code] };
}

export async function generateSmartItinerary(
  input: GenerateSmartItineraryInput
): Promise<GenerateSmartItineraryResult> {
  const parsedInput = GenerateSmartItineraryInputSchema.safeParse(input);

  if (!parsedInput.success) {
    return failure('invalid_input');
  }

  const { duration } = parsedInput.data;
  const deadline = Date.now() + TOTAL_TIME_LIMIT_MS;

  let bestPartialResult: GenerateSmartItineraryOutput | null = null;
  let lastErrorCode: GenerateSmartItineraryErrorCode = 'failed';

  for (const model of [PRIMARY_MODEL, FALLBACK_MODEL]) {
    const timeLeft = deadline - Date.now();

    if (timeLeft < MIN_TIME_FOR_RETRY_MS) {
      break;
    }

    try {
      const { output } = await prompt(parsedInput.data, {
        model,
        abortSignal: AbortSignal.timeout(timeLeft),
      });

      const itinerary = output ? repairItinerary(output, duration) : null;

      if (itinerary?.hotelRecommendations.length === HOTEL_CATEGORIES.length) {
        return { ok: true, itinerary };
      }

      bestPartialResult = itinerary ?? bestPartialResult;
      lastErrorCode = 'failed';

      console.error(
        `[itinerary] ${model} returned an incomplete itinerary for a ${duration}-day trip.`
      );
    } catch (error) {
      lastErrorCode = getErrorCode(error);

      // This line shows the real cause in Vercel > Logs.
      console.error(`[itinerary] ${model} failed (${lastErrorCode}):`, error);
    }
  }

  // A full day-by-day plan without every hotel area is still worth showing.
  if (bestPartialResult) {
    return { ok: true, itinerary: bestPartialResult };
  }

  return failure(lastErrorCode);
}
