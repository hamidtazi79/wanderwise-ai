'use client';

import { useState } from 'react';
import type { User } from 'firebase/auth';
import { format } from 'date-fns';
import { Loader2 } from 'lucide-react';

import {
  keepCurrentPlan,
  startPlanChange,
} from '@/app/dashboard/plan-actions';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { isLongerPlan, isPlanId, PLANS } from '@/lib/plans';

type ChangePlanProps = {
  user: User;
  currentPlan: string;
  nextPlan?: string | null;
  periodEnd?: string | null;
};

export default function ChangePlan({
  user,
  currentPlan,
  nextPlan,
  periodEnd,
}: ChangePlanProps) {
  const { toast } = useToast();
  const [working, setWorking] = useState<string | null>(null);

  if (!isPlanId(currentPlan)) return null;

  const endDate = periodEnd ? format(new Date(periodEnd), 'd MMMM yyyy') : null;
  const showProblem = (message: string) =>
    toast({
      variant: 'destructive',
      title: 'Plan not changed',
      description: message,
    });

  const handleChange = async (plan: string) => {
    setWorking(plan);

    try {
      const result = await startPlanChange(await user.getIdToken(), plan);

      if (result.ok) {
        window.location.assign(result.url);
        return;
      }

      showProblem(result.message);
    } catch (error) {
      console.error('Plan change failed:', error);
      showProblem('Please check your connection and try again.');
    }

    setWorking(null);
  };

  const handleKeep = async () => {
    setWorking('keep');

    try {
      const result = await keepCurrentPlan(await user.getIdToken());

      if (result.ok) {
        toast({
          title: 'You are keeping your current plan',
          description: 'The change has been cancelled.',
        });
      } else {
        showProblem(result.message);
      }
    } catch (error) {
      console.error('Keeping the plan failed:', error);
      showProblem('Please check your connection and try again.');
    }

    setWorking(null);
  };

  if (isPlanId(nextPlan)) {
    const next = PLANS.find(({ id }) => id === nextPlan);

    return (
      <section className="rounded-lg border border-sky-500/40 bg-sky-50 p-5">
        <h3 className="font-semibold text-slate-950">
          Changing to {next?.label}
        </h3>
        <p className="mt-1 text-sm leading-6 text-slate-700">
          Your {currentPlan} plan continues until{' '}
          {endDate ?? 'the end of the time you paid for'}. Then{' '}
          {next?.label.toLowerCase()} starts.
        </p>
        <Button
          variant="outline"
          className="mt-4 min-h-11"
          onClick={handleKeep}
          disabled={working !== null}
        >
          {working === 'keep' && <Loader2 className="h-4 w-4 animate-spin" />}
          Keep my {currentPlan} plan
        </Button>
      </section>
    );
  }

  return (
    <section>
      <h3 className="font-semibold">Change your plan</h3>
      <p className="mt-1 text-sm leading-6 text-muted-foreground">
        The next page is run by Stripe. It shows the exact amount, and nothing
        changes until you confirm there.
      </p>

      <ul className="mt-4 divide-y rounded-lg border">
        {PLANS.filter(({ id }) => id !== currentPlan).map((plan) => (
          <li
            key={plan.id}
            className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="font-semibold">
                {plan.label}{' '}
                <span className="font-normal text-muted-foreground">
                  {plan.price} {plan.period}
                </span>
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {isLongerPlan(currentPlan, plan.id)
                  ? 'Starts today. You pay the price minus the days you have not used.'
                  : `Starts ${endDate ? `on ${endDate}` : 'when your current plan ends'}. Nothing to pay today.`}
              </p>
            </div>

            <Button
              variant="outline"
              className="min-h-11 shrink-0"
              onClick={() => handleChange(plan.id)}
              disabled={working !== null}
            >
              {working === plan.id && (
                <Loader2 className="h-4 w-4 animate-spin" />
              )}
              Switch to {plan.label.toLowerCase()}
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}
