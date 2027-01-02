import { isPlanId } from '@/lib/plans';

/** One payment for 30 days of Premium. It never renews. */
export const TRIP_PASS = {
  id: 'trip',
  label: 'Trip Pass',
  price: '$7.99',
  /** The same price in cents, which is how Stripe counts it. */
  amount: 799,
  days: 30,
} as const;

type PlanProfile =
  | {
      subscriptionStatus?: string | null;
      subscriptionCurrentPeriodEnd?: string | null;
    }
  | null
  | undefined;

/** The plan a person has now. A Trip Pass counts as free once it has ended. */
export function getPlanStatus(profile: PlanProfile): string {
  const status = profile?.subscriptionStatus || 'free';

  if (status !== TRIP_PASS.id) return status;

  const end = Date.parse(profile?.subscriptionCurrentPeriodEnd ?? '');

  return end > Date.now() ? status : 'free';
}

export function isPremiumProfile(profile: PlanProfile) {
  return getPlanStatus(profile) !== 'free';
}

/** The name shown to people, such as "Trip Pass" or "Yearly". */
export function getPlanLabel(status: string) {
  if (status === TRIP_PASS.id) return TRIP_PASS.label;
  if (status === 'past_due') return 'Payment needed';

  return isPlanId(status) ? status[0].toUpperCase() + status.slice(1) : 'Free';
}
