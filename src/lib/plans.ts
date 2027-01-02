export type PlanId = 'weekly' | 'monthly' | 'yearly';

/**
 * From shortest to longest, with the prices set in Stripe. Weekly and monthly
 * are no longer sold, but people who already have them keep them.
 */
export const PLANS: {
  id: PlanId;
  label: string;
  price: string;
  period: string;
  isSold: boolean;
}[] = [
  { id: 'weekly', label: 'Weekly', price: '$3.99', period: '/ week', isSold: false },
  { id: 'monthly', label: 'Monthly', price: '$9.99', period: '/ month', isSold: false },
  { id: 'yearly', label: 'Yearly', price: '$47.99', period: '/ year', isSold: true },
];

export function isPlanId(value: unknown): value is PlanId {
  return PLANS.some(({ id }) => id === value);
}

/** A longer plan starts at once. A shorter one waits for the paid time to end. */
export function isLongerPlan(from: PlanId, to: PlanId) {
  const position = (plan: PlanId) => PLANS.findIndex(({ id }) => id === plan);

  return position(to) > position(from);
}
