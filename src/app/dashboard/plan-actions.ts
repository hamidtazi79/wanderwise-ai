'use server';

import Stripe from 'stripe';
import { headers } from 'next/headers';

import { getAdminDb, verifyUser } from '@/lib/firebase-admin';
import { isLongerPlan, isPlanId, PLANS, type PlanId } from '@/lib/plans';
import {
  getNextPlan,
  getPlan,
  getPriceIds,
  getProfileFields,
  getScheduleId,
} from '@/lib/stripe-subscriptions';

const SITE = 'https://www.wanderwise.uk';

const TRY_AGAIN =
  'We could not reach the payment service. Your plan has not changed. Please try again.';

type PlanChangeResult =
  | { ok: true; url: string }
  | { ok: false; message: string };

type ActionResult = { ok: true } | { ok: false; message: string };

function getStripe() {
  const secret = process.env.STRIPE_SECRET_KEY;

  if (!secret) {
    throw new Error('STRIPE_SECRET_KEY is not set.');
  }

  return new Stripe(secret, { apiVersion: '2024-06-20', typescript: true });
}

/**
 * Loads the signed-in user's own subscription. Its ID comes from the profile
 * field that only the server can write, so nobody can name someone else's.
 */
async function getOwnSubscription(idToken: string) {
  const { uid } = await verifyUser(idToken);
  const profileRef = getAdminDb().collection('users').doc(uid);
  const subscriptionId = (await profileRef.get()).data()?.stripeSubscriptionId;
  const stripe = getStripe();

  return {
    stripe,
    profileRef,
    subscription: subscriptionId
      ? await stripe.subscriptions.retrieve(String(subscriptionId))
      : null,
  };
}

/** The rules for Stripe's confirmation page. Made once, then used again. */
async function getPortalConfiguration(stripe: Stripe) {
  const priceIds = PLANS.map(({ id }) => {
    const priceId = getPriceIds()[id];

    if (!priceId) {
      throw new Error(`Missing Stripe price ID for the ${id} plan.`);
    }

    return priceId;
  });

  // New prices get new rules, because old ones would not offer them.
  const key = `plan-change-2:${priceIds.join(',')}`;
  const existing = await stripe.billingPortal.configurations.list({
    active: true,
    limit: 100,
  });
  const match = existing.data.find(
    ({ metadata }) => metadata?.wanderwise === key
  );

  if (match) return match.id;

  const products = new Map<string, string[]>();

  for (const priceId of priceIds) {
    const { product } = await stripe.prices.retrieve(priceId);
    const productId = typeof product === 'string' ? product : product.id;
    products.set(productId, [...(products.get(productId) ?? []), priceId]);
  }

  const created = await stripe.billingPortal.configurations.create({
    business_profile: {
      privacy_policy_url: `${SITE}/privacy`,
      terms_of_service_url: `${SITE}/terms`,
    },
    default_return_url: `${SITE}/dashboard?tab=subscription`,
    features: {
      payment_method_update: { enabled: true },
      invoice_history: { enabled: true },
      subscription_update: {
        enabled: true,
        default_allowed_updates: ['price'],
        products: [...products].map(([product, prices]) => ({
          product,
          prices,
        })),
        // Charged today, minus the time that was not used.
        proration_behavior: 'always_invoice',
      },
    },
    metadata: { wanderwise: key },
  });

  return created.id;
}

type Refusal = { ok: false; message: string };

/** Checks that this person can move to the plan now. */
async function preparePlanChange(idToken: string, plan: PlanId) {
  const refuse = (message: string): Refusal => ({ ok: false, message });
  const { stripe, profileRef, subscription } =
    await getOwnSubscription(idToken);

  if (!subscription || !['active', 'trialing'].includes(subscription.status)) {
    return refuse(
      'We could not find an active paid plan for this account. Please contact support if you think this is wrong.'
    );
  }

  if (subscription.cancel_at_period_end) {
    return refuse(
      'Your plan is set to cancel. You can choose a new plan when it ends.'
    );
  }

  const currentPlan = getPlan(subscription);

  if (!currentPlan) {
    throw new Error('The current Stripe price is not one of the three plans.');
  }

  if (currentPlan === plan) {
    return refuse('You are already on this plan.');
  }

  const scheduleId = getScheduleId(subscription);

  if (scheduleId) {
    if (await getNextPlan(stripe, subscription)) {
      return refuse(
        'A plan change is already waiting. Keep your current plan first, then choose again.'
      );
    }

    // Left over from a change that has already happened.
    await stripe.subscriptionSchedules.release(scheduleId);
  }

  return { ok: true as const, stripe, profileRef, subscription, currentPlan };
}

/**
 * Opens Stripe's page for moving to a longer plan. Nothing changes until the
 * person confirms there. Stripe shows the amount, takes the payment, and
 * handles refused cards and bank security checks.
 */
export async function startPlanChange(
  idToken: string,
  plan: string
): Promise<PlanChangeResult> {
  try {
    if (!isPlanId(plan)) {
      return { ok: false, message: 'Please choose a plan from the list.' };
    }

    const prepared = await preparePlanChange(idToken, plan);

    if (!prepared.ok) return prepared;

    const { stripe, subscription, currentPlan } = prepared;
    const item = subscription.items.data[0];
    const price = getPriceIds()[plan];

    // Stripe's page would charge for a shorter plan today.
    if (!isLongerPlan(currentPlan, plan)) {
      return {
        ok: false,
        message: 'Please refresh this page, then choose the plan again.',
      };
    }

    if (!price) {
      throw new Error(`Missing Stripe price ID for the ${plan} plan.`);
    }

    const origin = (await headers()).get('origin') || SITE;
    const session = await stripe.billingPortal.sessions.create({
      customer:
        typeof subscription.customer === 'string'
          ? subscription.customer
          : subscription.customer.id,
      configuration: await getPortalConfiguration(stripe),
      return_url: `${origin}/dashboard?tab=subscription`,
      flow_data: {
        type: 'subscription_update_confirm',
        subscription_update_confirm: {
          subscription: subscription.id,
          items: [{ id: item.id, price, quantity: 1 }],
        },
        after_completion: {
          type: 'redirect',
          redirect: {
            return_url: `${origin}/dashboard?tab=subscription&plan=changed`,
          },
        },
      },
    });

    return { ok: true, url: session.url };
  } catch (error) {
    console.error('[subscription] Plan change could not start:', error);
    return { ok: false, message: TRY_AGAIN };
  }
}

function getId(value: string | { id: string } | null | undefined) {
  return typeof value === 'string' ? value : value?.id;
}

/**
 * Books a shorter plan for the day the current one ends. Nothing is charged
 * today, and the person keeps all the time they paid for.
 */
export async function scheduleShorterPlan(
  idToken: string,
  plan: string
): Promise<ActionResult> {
  try {
    if (!isPlanId(plan)) {
      return { ok: false, message: 'Please choose a plan from the list.' };
    }

    const prepared = await preparePlanChange(idToken, plan);

    if (!prepared.ok) return prepared;

    const { stripe, profileRef, subscription, currentPlan } = prepared;
    const price = getPriceIds()[plan];

    if (isLongerPlan(currentPlan, plan)) {
      return {
        ok: false,
        message: 'Please refresh this page, then choose the plan again.',
      };
    }

    if (!price) {
      throw new Error(`Missing Stripe price ID for the ${plan} plan.`);
    }

    // Starts as an exact copy of the current plan and its end date.
    const schedule = await stripe.subscriptionSchedules.create({
      from_subscription: subscription.id,
    });

    try {
      const [current] = schedule.phases;
      const discounts = current.discounts?.map((item) =>
        item.discount
          ? { discount: getId(item.discount) }
          : item.coupon
            ? { coupon: getId(item.coupon) }
            : { promotion_code: getId(item.promotion_code) }
      );
      // A discount that is still running continues on the new plan.
      const keptDiscounts = discounts?.length ? { discounts } : {};

      await stripe.subscriptionSchedules.update(schedule.id, {
        end_behavior: 'release',
        proration_behavior: 'none',
        phases: [
          {
            start_date: current.start_date,
            end_date: current.end_date,
            items: current.items.map((item) => ({
              price: getId(item.price),
              quantity: item.quantity ?? 1,
            })),
            proration_behavior: 'none',
            ...keptDiscounts,
          },
          {
            items: [{ price, quantity: 1 }],
            iterations: 1,
            proration_behavior: 'none',
            ...keptDiscounts,
          },
        ],
      });
    } catch (error) {
      // Never leave a half-made change on someone's plan.
      await stripe.subscriptionSchedules.release(schedule.id);
      throw error;
    }

    await profileRef.set(
      { subscriptionNextPlan: plan, updatedAt: new Date().toISOString() },
      { merge: true }
    );

    return { ok: true };
  } catch (error) {
    console.error('[subscription] Shorter plan could not be booked:', error);
    return { ok: false, message: TRY_AGAIN };
  }
}

/** Cancels a change to a shorter plan before it starts. */
export async function keepCurrentPlan(idToken: string): Promise<ActionResult> {
  try {
    const { stripe, profileRef, subscription } =
      await getOwnSubscription(idToken);

    if (!subscription) {
      return { ok: false, message: 'We could not find your plan.' };
    }

    const scheduleId = getScheduleId(subscription);

    if (scheduleId) {
      await stripe.subscriptionSchedules.release(scheduleId);
    }

    await profileRef.set(
      { subscriptionNextPlan: null, updatedAt: new Date().toISOString() },
      { merge: true }
    );

    return { ok: true };
  } catch (error) {
    console.error('[subscription] Could not keep the current plan:', error);
    return { ok: false, message: TRY_AGAIN };
  }
}

/** Copies the newest plan details from Stripe to the user's profile. */
export async function refreshMySubscription(idToken: string): Promise<void> {
  try {
    const { stripe, profileRef, subscription } =
      await getOwnSubscription(idToken);

    if (subscription) {
      await profileRef.set(await getProfileFields(stripe, subscription), {
        merge: true,
      });
    }
  } catch (error) {
    // The saved details stay on screen, and Stripe's messages update them too.
    console.error('[subscription] Refresh failed:', error);
  }
}
