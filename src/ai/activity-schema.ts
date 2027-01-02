import { z } from 'genkit';

/** One stop in a trip, as the AI must return it. */
export const ActivitySchema = z.object({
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
