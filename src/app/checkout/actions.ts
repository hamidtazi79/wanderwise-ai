'use server';

import Stripe from 'stripe';
import { headers } from 'next/headers';

import { getAdminDb, verifyUser } from '@/lib/firebase-admin';

type Plan = 'weekly' | 'monthly' | 'yearly';

const PRICE_IDS: Record<Plan, string | undefined> = {
  weekly: process.env.STRIPE_WEEKLY_PRICE_ID,
  monthly: process.env.STRIPE_MONTHLY_PRICE_ID,
  yearly: process.env.STRIPE_YEARLY_PRICE_ID,
};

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

export async function createSubscriptionCheckoutSession(
  plan: Plan,
  userId: string
): Promise<{ url: string }> {
  try {
    const h = await headers();
    const origin = h.get('origin') || 'https://www.wanderwise.uk';

    const priceId = PRICE_IDS[plan];
    if (!priceId) {
      throw new Error(
        `Missing PRICE ID for plan "${plan}". Check STRIPE_${plan.toUpperCase()}_PRICE_ID.`
      );
    }

    if (!priceId.startsWith('price_')) {
      throw new Error(
        `Invalid Price ID for "${plan}". Expected value starting with "price_".`
      );
    }

    const stripe = getStripe();

    const successUrl = `${origin}/checkout-success?session_id={CHECKOUT_SESSION_ID}`;
    const cancelUrl = `${origin}/pricing`;

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      // Shows an "Add promotion code" box. A card is only skipped when a
      // code makes the subscription completely free.
      allow_promotion_codes: true,
      payment_method_collection: 'if_required',
      client_reference_id: userId,
      metadata: {
        plan,
        userId,
      },
      success_url: successUrl,
      cancel_url: cancelUrl,
    });

    if (!session.url) {
      throw new Error('Stripe session created but no URL was returned.');
    }

    return { url: session.url };
  } catch (err: any) {
    console.error('Stripe create checkout session failed:', err);
    throw new Error(err?.message || 'Failed to create Stripe checkout session.');
  }
}

const PLANS: Plan[] = ['weekly', 'monthly', 'yearly'];

/**
 * Turns on Premium after a real Stripe payment.
 *
 * This runs on the server so that a visitor's browser never needs permission
 * to change its own subscription status.
 */
export async function activateSubscription(
  sessionId: string,
  idToken: string
): Promise<{ success: boolean; message: string }> {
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

    const plan = PLANS.find((item) => item === session.metadata?.plan);

    if (!plan) {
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
