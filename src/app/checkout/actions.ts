'use server';

import Stripe from 'stripe';
import { headers } from 'next/headers';

import { getAdminDb, verifyUser } from '@/lib/firebase-admin';
import { isPlanId, PLANS } from '@/lib/plans';
import { getPlanStatus, isPremiumProfile, TRIP_PASS } from '@/lib/premium';
import { getPriceIds } from '@/lib/stripe-subscriptions';
import { grantTripPass, isPaidTripPass } from '@/lib/trip-pass';

function getStripe() {
  const secret = process.env.STRIPE_SECRET_KEY;

  if (!secret) {
    throw new Error('STRIPE_SECRET_KEY is not set.');
  }

  return new Stripe(secret, {
    apiVersion: '2024-06-20',
    typescript: true,
  });
}

type CheckoutResult = { ok: true; url: string } | { ok: false; message: string };

/** Opens Stripe's payment page for a Trip Pass or a yearly plan. */
export async function createCheckoutSession(
  plan: string,
  idToken: string
): Promise<CheckoutResult> {
  try {
    const { uid } = await verifyUser(idToken);
    const isPass = plan === TRIP_PASS.id;
    const isSold = PLANS.some(({ id, isSold }) => isSold && id === plan);

    if (!isPass && !isSold) {
      return {
        ok: false,
        message:
          'This plan is no longer available. Please choose one from the pricing page.',
      };
    }

    const profile = (
      await getAdminDb().collection('users').doc(uid).get()
    ).data();

    if (isPremiumProfile(profile) && getPlanStatus(profile) !== TRIP_PASS.id) {
      return {
        ok: false,
        message:
          'You already have a Premium plan. You can manage it in your dashboard, under Billing.',
      };
    }

    const origin = (await headers()).get('origin') || 'https://www.wanderwise.uk';
    const shared = {
      payment_method_types: ['card'],
      // Shows an "Add promotion code" box.
      allow_promotion_codes: true,
      client_reference_id: uid,
      metadata: { plan, userId: uid },
      success_url: `${origin}/checkout-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/pricing`,
    } satisfies Stripe.Checkout.SessionCreateParams;

    const session = await getStripe().checkout.sessions.create(
      isPass
        ? {
            ...shared,
            mode: 'payment',
            // The price is set here, so Stripe needs no extra setup.
            line_items: [
              {
                quantity: 1,
                price_data: {
                  currency: 'usd',
                  unit_amount: TRIP_PASS.amount,
                  product_data: {
                    name: `Wanderwise Trip Pass (${TRIP_PASS.days} days)`,
                    description:
                      'All Premium features. One payment, no renewal.',
                  },
                },
              },
            ],
          }
        : {
            ...shared,
            mode: 'subscription',
            line_items: [{ price: getPriceId(plan), quantity: 1 }],
            // A card is only skipped when a code makes the plan free.
            payment_method_collection: 'if_required',
          }
    );

    if (!session.url) {
      throw new Error('Stripe session created but no URL was returned.');
    }

    return { ok: true, url: session.url };
  } catch (error) {
    console.error('[checkout] Payment page could not open:', error);

    return {
      ok: false,
      message:
        'We could not open the payment page. You have not been charged. Please try again.',
    };
  }
}

function getPriceId(plan: string) {
  const priceId = isPlanId(plan) ? getPriceIds()[plan] : undefined;

  if (!priceId?.startsWith('price_')) {
    throw new Error(`Missing or invalid Stripe price ID for the ${plan} plan.`);
  }

  return priceId;
}

/**
 * Turns on Premium after a real Stripe payment.
 *
 * This runs on the server so that a visitor's browser never needs permission
 * to change its own subscription status.
 */
export async function activateSubscription(
  sessionId: string,
  idToken: string
): Promise<{ success: boolean; message: string; passUntil?: string }> {
  try {
    const { uid } = await verifyUser(idToken);

    const session = await getStripe().checkout.sessions.retrieve(sessionId, {
      expand: ['subscription'],
    });

    if (session.client_reference_id !== uid) {
      return {
        success: false,
        message:
          'This payment belongs to a different account. Please log in with the account you used to pay.',
      };
    }

    if (isPaidTripPass(session)) {
      return {
        success: true,
        message: 'Your Trip Pass is active.',
        passUntil: await grantTripPass(session, uid),
      };
    }

    const subscription = session.subscription;

    // Checking the live status stops an old, cancelled payment link from
    // being reopened to get Premium back.
    if (
      session.status !== 'complete' ||
      !subscription ||
      typeof subscription === 'string' ||
      !['active', 'trialing'].includes(subscription.status)
    ) {
      return {
        success: false,
        message: 'We could not find an active subscription for this payment.',
      };
    }

    const plan = session.metadata?.plan;

    if (!isPlanId(plan)) {
      return {
        success: false,
        message: 'We could not find the plan for this payment.',
      };
    }

    await getAdminDb()
      .collection('users')
      .doc(uid)
      .set(
        {
          subscriptionStatus: plan,
          subscriptionStartDate: new Date(
            subscription.start_date * 1000
          ).toISOString(),
          subscriptionCancelAtPeriodEnd: subscription.cancel_at_period_end,
          subscriptionCurrentPeriodEnd: subscription.current_period_end
            ? new Date(subscription.current_period_end * 1000).toISOString()
            : null,
          stripeSubscriptionId: subscription.id,
          stripeCustomerId:
            typeof session.customer === 'string'
              ? session.customer
              : session.customer?.id ?? null,
          updatedAt: new Date().toISOString(),
        },
        { merge: true }
      );

    return { success: true, message: 'Premium is active.' };
  } catch (error) {
    console.error('[subscription] Activation failed:', error);

    return {
      success: false,
      message:
        'We could not update your account yet. Please refresh this page, or contact support if it continues.',
    };
  }
}
