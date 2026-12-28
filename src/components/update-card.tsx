'use client';

import { useState } from 'react';
import type { User } from 'firebase/auth';
import { CreditCard, Loader2 } from 'lucide-react';

import { startCardUpdate } from '@/app/dashboard/plan-actions';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

type UpdateCardProps = {
  user: User;
  /** The last payment failed, so a new card also pays what is owed. */
  isPaymentDue: boolean;
};

export default function UpdateCard({ user, isPaymentDue }: UpdateCardProps) {
  const { toast } = useToast();
  const [isOpening, setIsOpening] = useState(false);

  const handleClick = async () => {
    setIsOpening(true);

    let message = 'Please check your connection and try again.';

    try {
      const result = await startCardUpdate(await user.getIdToken());

      if (result.ok) {
        window.location.assign(result.url);
        return;
      }

      message = result.message;
    } catch (error) {
      console.error('Card page failed to open:', error);
    }

    toast({
      variant: 'destructive',
      title: 'Card not changed',
      description: message,
    });
    setIsOpening(false);
  };

  return (
    <section
      className={
        isPaymentDue
          ? 'rounded-lg border border-red-300 bg-red-50 p-5 text-slate-950'
          : undefined
      }
    >
      <h3 className="font-semibold">
        {isPaymentDue ? 'Your last payment did not go through' : 'Payment card'}
      </h3>
      <p
        className={`mt-1 text-sm leading-6 ${
          isPaymentDue ? 'text-slate-700' : 'text-muted-foreground'
        }`}
      >
        {isPaymentDue
          ? 'Update your card to keep Premium. We will take the missed payment again as soon as you save it.'
          : 'Your new card will be used for future payments. Stripe keeps the card number, and we never see it.'}
      </p>

      <Button
        variant={isPaymentDue ? 'default' : 'outline'}
        className="mt-4 min-h-11"
        onClick={handleClick}
        disabled={isOpening}
      >
        {isOpening ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <CreditCard className="h-4 w-4" />
        )}
        Update card
      </Button>
    </section>
  );
}
