import Link from 'next/link';

import { Button } from '@/components/ui/button';

export default function SharedTripNotFound() {
  return (
    <div className="mx-auto w-full max-w-md px-4 py-24 text-center">
      <h1 className="text-2xl font-bold">This trip is not available</h1>
      <p className="mt-3 text-muted-foreground">
        The owner may have stopped sharing it, or the link may be incomplete.
        Ask them to send it again.
      </p>
      <Button asChild className="mt-6">
        <Link href="/itinerary-builder">Plan your own trip</Link>
      </Button>
    </div>
  );
}
