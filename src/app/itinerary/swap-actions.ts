'use server';

import { suggestSwap } from '@/ai/flows/suggest-swap';
import {
  PERIODS,
  swapActivity,
  TripEditError,
  type Activity,
  type Position,
  type Trip,
} from '@/lib/edit-trip';
import { getAdminDb, verifyUser } from '@/lib/firebase-admin';
import { isPremiumProfile } from '@/lib/premium';
import { claimSwap } from '@/lib/swap-usage';

export type SwapResult =
  | { ok: true; activity: Activity }
  | { ok: false; reason: 'premium' | 'failed'; message: string };

const failed = (message: string): SwapResult => ({
  ok: false,
  reason: 'failed',
  message,
});

const TRY_AGAIN =
  'We could not find a good replacement. Your trip is unchanged, and this did not use your swap. Please try again.';

/**
 * Replaces one stop in a saved trip with a new one from the AI. The plan and
 * the free swap are checked here, not in the browser.
 */
export async function swapTripActivity(
  idToken: string,
  itineraryId: string,
  position: Position,
  original: Activity,
): Promise<SwapResult> {
  let release: (() => Promise<void>) | undefined;

  try {
    const { uid } = await verifyUser(idToken);

    if (
      typeof itineraryId !== 'string' ||
      !/^[A-Za-z0-9_-]{1,128}$/.test(itineraryId) ||
      !PERIODS.some(({ value }) => value === position?.period)
    ) {
      return failed('This trip could not be found.');
    }

    const userRef = getAdminDb().collection('users').doc(uid);
    const tripRef = userRef.collection('itineraries').doc(itineraryId);
    const [profile, saved] = (
      await Promise.all([userRef.get(), tripRef.get()])
    ).map((snapshot) => snapshot.data());

    if (!saved?.generatedItinerary) {
      return failed('This trip could not be found.');
    }

    const trip: Trip = JSON.parse(saved.generatedItinerary);
    // Checks that the stop is still there before the AI is asked.
    swapActivity(structuredClone(trip), position, original, original);

    const isPremium = isPremiumProfile(profile);
    const claim = await claimSwap(uid, itineraryId, isPremium);

    if (!claim.ok) {
      return claim.reason === 'premium'
        ? {
            ok: false,
            reason: 'premium',
            message: 'You have used the free swap for this trip.',
          }
        : failed(
            'You have made many swaps today. Please come back tomorrow, or use Edit trip.',
          );
    }

    release = claim.release;

    const next = await suggestSwap({
      destination: String(saved.destination ?? ''),
      interests: String(saved.interests ?? ''),
      budget: String(saved.budget ?? 'medium'),
      trip,
      day: position.day,
      period: position.period,
      current: original,
    });

    if (!next) {
      await release();
      return failed(TRY_AGAIN);
    }

    // The newest copy is read again, so an edit made meanwhile is kept.
    await getAdminDb().runTransaction(async (transaction) => {
      const latest = (await transaction.get(tripRef)).data();

      if (!latest?.generatedItinerary) {
        throw new TripEditError('This trip could not be found.');
      }

      const newest: Trip = JSON.parse(latest.generatedItinerary);
      swapActivity(newest, position, original, next);
      transaction.update(tripRef, {
        generatedItinerary: JSON.stringify(newest),
        // Only tells the page to show a lock. The real limit is in claimSwap.
        ...(isPremium ? {} : { freeSwapUsed: true }),
      });
    });

    return { ok: true, activity: next };
  } catch (error) {
    await release?.().catch((releaseError) =>
      console.error('[swap] Free swap not given back:', releaseError),
    );

    if (error instanceof TripEditError) return failed(error.message);

    console.error('[swap] Not swapped:', error);
    return failed(TRY_AGAIN);
  }
}
