/** Counts swaps. Server only, in a collection that browsers cannot reach. */
import { getAdminDb } from '@/lib/firebase-admin';

/** Keeps one account, or a stolen one, from running up the AI bill. */
const DAILY_LIMIT = { free: 5, premium: 100 };

type SwapClaim =
  | { ok: true; release: () => Promise<void> }
  | { ok: false; reason: 'premium' | 'daily' };

/**
 * Takes one swap before the AI is asked, so quick double taps cannot both
 * use the free one. Call release() when the swap did not happen.
 */
export async function claimSwap(
  uid: string,
  itineraryId: string,
  isPremium: boolean,
): Promise<SwapClaim> {
  const db = getAdminDb();
  const ref = db.collection('swapUsage').doc(uid);
  const today = new Date().toISOString().slice(0, 10);

  const read = (data?: FirebaseFirestore.DocumentData) => ({
    day: today,
    count: data?.day === today ? Number(data.count) || 0 : 0,
    freeTrips: (data?.freeTrips ?? []) as string[],
  });

  const reason = await db.runTransaction(async (transaction) => {
    const usage = read((await transaction.get(ref)).data());

    if (!isPremium && usage.freeTrips.includes(itineraryId)) return 'premium';
    if (usage.count >= DAILY_LIMIT[isPremium ? 'premium' : 'free']) {
      return 'daily';
    }

    transaction.set(ref, {
      ...usage,
      count: usage.count + 1,
      freeTrips: isPremium
        ? usage.freeTrips
        : [...usage.freeTrips, itineraryId],
    });
    return null;
  });

  if (reason) return { ok: false, reason };

  return {
    ok: true,
    release: () =>
      db.runTransaction(async (transaction) => {
        const usage = read((await transaction.get(ref)).data());

        transaction.set(ref, {
          ...usage,
          // The daily count stays, because the AI was still asked.
          freeTrips: isPremium
            ? usage.freeTrips
            : usage.freeTrips.filter((id) => id !== itineraryId),
        });
      }),
  };
}
