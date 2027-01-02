'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import Link from 'next/link';
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { activateSubscription } from '../checkout/actions';
import { useUser } from '@/firebase/provider';

function SuccessDisplay({ passUntil }: { passUntil: string | null }) {
  return (
    <Card className="w-full max-w-md text-center">
      <CardHeader>
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>
        <CardTitle className="flex items-center justify-center gap-2 text-2xl font-bold text-green-600">
          Payment Successful!
        </CardTitle>
        <CardDescription className="pt-2">
          {passUntil
            ? `Your Trip Pass is active until ${format(new Date(passUntil), 'd MMMM yyyy')}. It will not renew, so there is nothing to cancel.`
            : 'Welcome to Wanderwise Premium. You now have all Premium features.'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          You can now create unlimited itineraries, see your trips on a map,
          download them as PDFs, and use unlimited AI travel chat.
        </p>
      </CardContent>
      <CardContent>
        <Button asChild className="w-full">
          <Link href="/dashboard">Go to Your Dashboard</Link>
        </Button>
      </CardContent>
    </Card>
  );
}

function ErrorDisplay({ message }: { message: string }) {
  return (
    <Card className="w-full max-w-md text-center">
      <CardHeader>
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
          <AlertCircle className="h-10 w-10 text-destructive" />
        </div>
        <CardTitle className="flex items-center justify-center gap-2 text-2xl font-bold text-destructive">
          Update Failed
        </CardTitle>
        <CardDescription className="pt-2">{message}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          If this issue persists, please contact our support team.
        </p>
      </CardContent>
      <CardContent>
        <Button asChild className="w-full" variant="outline">
          <Link href="/dashboard">Go to Your Dashboard</Link>
        </Button>
      </CardContent>
    </Card>
  );
}

function ProcessingPayment() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 text-center">
      <Loader2 className="h-12 w-12 animate-spin text-primary" />
      <h1 className="text-2xl font-semibold">
        Confirming Your Payment...
      </h1>
      <p className="text-muted-foreground">
        Please wait while we confirm your payment and update your account.
      </p>
    </div>
  );
}

function CheckoutSuccessContent() {
  const { user } = useUser();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [status, setStatus] = useState<'loading' | 'success' | 'error'>(
    'loading'
  );
  const [errorMessage, setErrorMessage] = useState('');
  const [passUntil, setPassUntil] = useState<string | null>(null);

  useEffect(() => {
    const sessionId = searchParams.get('session_id');

    if (!sessionId) {
      router.replace('/');
      return;
    }

    if (!user) {
      return;
    }

    const updateSubscription = async () => {
      try {
        const result = await activateSubscription(
          sessionId,
          await user.getIdToken()
        );

        if (!result.success) {
          throw new Error(result.message);
        }

        setPassUntil(result.passUntil ?? null);
        setStatus('success');
      } catch (e: any) {
        console.error('Subscription update failed:', e);
        setErrorMessage(
          e?.message ||
            'We confirmed your payment, but failed to update your account. Please contact support.'
        );
        setStatus('error');
      }
    };

    updateSubscription();
  }, [user, searchParams, router]);

  if (status === 'loading') {
    return <ProcessingPayment />;
  }

  if (status === 'error') {
    return <ErrorDisplay message={errorMessage} />;
  }

  return <SuccessDisplay passUntil={passUntil} />;
}

export default function CheckoutSuccessPage() {
  return (
    <div className="container mx-auto flex min-h-[calc(100vh-8rem)] items-center justify-center py-12">
      <Suspense fallback={<ProcessingPayment />}>
        <CheckoutSuccessContent />
      </Suspense>
    </div>
  );
}
