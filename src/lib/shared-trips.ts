import type { GenerateSmartItineraryOutput } from '@/ai/flows/generate-smart-itineraries';
import { getAdminDb } from '@/lib/firebase-admin';

export const SHARE_ID_PATTERN = /^[A-Za-z0-9_-]{16}$/;

/** Only what a visitor may see: never the owner's name, email, or ID. */
export type SharedTrip = {
  destination: string;
  duration: number;
  budget: string;
  itinerary: GenerateSmartItineraryOutput;
};

/**
 * Loads a trip its owner chose to share. The link points at the saved trip,
 * so deleting the trip also ends the sharing.
 */
export async function getSharedTrip(shareId: string): Promise<SharedTrip | null> {
  if (!SHARE_ID_PATTERN.test(shareId)) return null;

  const db = getAdminDb();
  const link = (await db.collection('sharedTrips').doc(shareId).get()).data();

  if (!link?.ownerId || !link?.itineraryId) return null;

  const saved = (
    await db
      .collection('users')
      .doc(link.ownerId)
      .collection('itineraries')
      .doc(link.itineraryId)
      .get()
  ).data();

  if (!saved?.destination || !saved?.generatedItinerary) return null;

  try {
    const itinerary = JSON.parse(saved.generatedItinerary);

    if (!Array.isArray(itinerary?.days)) return null;

    return {
      destination: String(saved.destination),
      duration: Number(saved.duration) || itinerary.days.length,
      budget: String(saved.budget ?? ''),
      itinerary,
    };
  } catch {
    return null;
  }
}
