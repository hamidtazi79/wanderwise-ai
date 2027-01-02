
'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useUser } from '@/firebase/provider';
import { createCheckoutSession } from './actions';
import { AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

function CheckoutRedirecting() {
  return (
    <div className="container mx-auto flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center gap-4 py-12 text-center">
      <Loader2 className="h-12 w-12 animate-spin text-primary" />
      <h1 className="text-2xl font-semibold">Connecting to Secure Checkout</h1>
      <p className="max-w-md text-muted-foreground">
        Please wait while we transfer you to Stripe to complete your payment.
      </p>
    </div>
  );
}

function CheckoutError({ error }: { error: string }) {
  return (
    <div className="container mx-auto flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center gap-4 py-12 text-center">
      <AlertCircle className="h-12 w-12 text-destructive" />
      <h1 className="text-2xl font-semibold">Payment page not opened</h1>
      <p className="max-w-xl text-muted-foreground">{error}</p>
      <Button asChild variant="outline" className="mt-2">
        <Link href="/pricing">Return to Pricing</Link>
      </Button>
    </div>
  );
}


function CheckoutContent() {
  const { user, isUserLoading } = useUser();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    if (isUserLoading) return;

    if (!user) {
      router.replace('/signup?redirect=/pricing');
      return;
    }

    // A browser refresh of the sign-in must not open two payment pages.
    if (hasStarted.current) return;
    hasStarted.current = true;

    user
      .getIdToken()
      .then((token) =>
        createCheckoutSession(searchParams.get('plan') ?? '', token)
      )
      .then((result) => {
        if (result.ok) {
          window.location.assign(result.url);
        } else {
          setError(result.message);
        }
      })
      .catch((err) => {
        console.error('Checkout could not start:', err);
        setError('Please check your connection and try again.');
      });
  }, [user, isUserLoading, searchParams, router]);

  if (error) {
    return <CheckoutError error={error} />;
  }

  // If there's no error, we are in the 'redirecting' state.
  return <CheckoutRedirecting />;
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<CheckoutRedirecting />}>
      <CheckoutContent />
    </Suspense>
  );
}
