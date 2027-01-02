/** Turns on a Trip Pass after Stripe confirms the payment. Server only. */
import type Stripe from 'stripe';

import { getAdminDb } from '@/lib/firebase-admin';
import { getPlanStatus, isPremiumProfile, TRIP_PASS } from '@/lib/premium';

const DAY = 24 * 60 * 60 * 1000;

export function isPaidTripPass(session: Stripe.Checkout.Session) {
  return (
    session.mode === 'payment' &&
    session.metadata?.plan === TRIP_PASS.id &&
    session.status === 'complete' &&
    // A promotion code can make the pass free.
    ['paid', 'no_payment_required'].includes(session.payment_status)
  );
}

/**
 * Adds 30 days once for each payment. Stripe's message and the thank-you page
 * both call this, and the saved payment stops the days being added twice.
 */
export async function grantTripPass(
  session: Stripe.Checkout.Session,
  uid: string
): Promise<string> {
  const db = getAdminDb();
  const userRef = db.collection('users').doc(uid);
  const paymentRef = db.collection('tripPasses').doc(session.id);

  return db.runTransaction(async (transaction) => {
    const payment = await transaction.get(paymentRef);
    const profile = (await transaction.get(userRef)).data();

    if (payment.exists) return String(payment.data()?.until);

    const now = Date.now();
    const status = getPlanStatus(profile);
    // A second pass starts when the first one ends.
    const start =
      status === TRIP_PASS.id
        ? Date.parse(String(profile?.subscriptionCurrentPeriodEnd))
        : now;
    const until = new Date(start + TRIP_PASS.days * DAY).toISOString();

    transaction.set(paymentRef, {
      userId: uid,
      until,
      createdAt: new Date(now).toISOString(),
    });

    if (isPremiumProfile(profile) && status !== TRIP_PASS.id) {
      // Checkout refuses this, so it needs two open payment pages to happen.
      console.error(
        `[trip-pass] ${uid} paid for a pass while subscribed. Refund ${session.id}.`
      );
      return until;
    }

    transaction.set(
      userRef,
      {
        subscriptionStatus: TRIP_PASS.id,
        subscriptionStartDate: new Date(now).toISOString(),
        subscriptionCurrentPeriodEnd: until,
        subscriptionCancelAtPeriodEnd: false,
        subscriptionNextPlan: null,
        // Late messages about an old subscription must not end the pass.
        stripeSubscriptionId: null,
        stripeCustomerId: null,
        updatedAt: new Date(now).toISOString(),
      },
      { merge: true }
    );

    return until;
  });
}
