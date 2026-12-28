/** Reads Stripe subscriptions. Runs on the server only. */
import type Stripe from 'stripe';

import type { PlanId } from '@/lib/plans';

export function getPriceIds(): Record<PlanId, string | undefined> {
  return {
    weekly: process.env.STRIPE_WEEKLY_PRICE_ID,
    monthly: process.env.STRIPE_MONTHLY_PRICE_ID,
    yearly: process.env.STRIPE_YEARLY_PRICE_ID,
  };
}

function getPlanForPrice(priceId?: string): PlanId | null {
  if (!priceId) return null;

  const match = Object.entries(getPriceIds()).find(([, id]) => id === priceId);

  return match ? (match[0] as PlanId) : null;
}

/** Finds which plan a subscription is for, from its Stripe price. */
export function getPlan(subscription: Stripe.Subscription) {
  return getPlanForPrice(subscription.items?.data[0]?.price?.id);
}

/** Newer Stripe versions keep the renewal date on the subscription item. */
export function getPeriodEnd(subscription: Stripe.Subscription) {
  const item = subscription.items?.data[0] as
    | { current_period_end?: number }
    | undefined;
  const seconds = subscription.current_period_end ?? item?.current_period_end;

  return seconds ? new Date(seconds * 1000).toISOString() : null;
}

/** Works out the saved plan status, or null to leave it unchanged. */
export function getSubscriptionStatus(subscription: Stripe.Subscription) {
  switch (subscription.status) {
    case 'active':
    case 'trialing':
      return getPlan(subscription);
    case 'past_due':
      return 'past_due';
    case 'canceled':
    case 'unpaid':
    case 'incomplete_expired':
      return 'free';
    default:
      return null;
  }
}

export function getScheduleId(subscription: Stripe.Subscription) {
  const { schedule } = subscription;

  return typeof schedule === 'string' ? schedule : (schedule?.id ?? null);
}

/** The plan that will start when the current one ends, if a change is waiting. */
export async function getNextPlan(
  stripe: Stripe,
  subscription: Stripe.Subscription
): Promise<PlanId | null> {
  const scheduleId = getScheduleId(subscription);

  if (!scheduleId || subscription.status === 'canceled') return null;

  const schedule = await stripe.subscriptionSchedules.retrieve(scheduleId);

  if (schedule.status !== 'active' && schedule.status !== 'not_started') {
    return null;
  }

  const now = Date.now() / 1000;
  const price = schedule.phases.find((phase) => phase.start_date > now)
    ?.items[0]?.price;
  const next = getPlanForPrice(typeof price === 'string' ? price : price?.id);

  return next === getPlan(subscription) ? null : next;
}

/** The subscription details kept in the user's profile. */
export async function getProfileFields(
  stripe: Stripe,
  subscription: Stripe.Subscription
) {
  const subscriptionStatus = getSubscriptionStatus(subscription);

  return {
    ...(subscriptionStatus && { subscriptionStatus }),
    subscriptionCancelAtPeriodEnd: subscription.cancel_at_period_end,
    subscriptionCurrentPeriodEnd: getPeriodEnd(subscription),
    subscriptionNextPlan: await getNextPlan(stripe, subscription),
    stripeSubscriptionId: subscription.id,
    updatedAt: new Date().toISOString(),
  };
}
