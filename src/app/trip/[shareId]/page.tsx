import { cache } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ExternalLink } from 'lucide-react';

import HotelRecommendations from '@/components/hotel-recommendations';
import ToursCard from '@/components/tours-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getDestinationImage } from '@/lib/getDestinationImage';
import { getSharedTrip } from '@/lib/shared-trips';

// Always check that the owner is still sharing the trip.
export const dynamic = 'force-dynamic';

type PageProps = { params: Promise<{ shareId: string }> };

const loadTrip = cache(getSharedTrip);

const BUDGET_LABELS: Record<string, string> = {
  low: 'Budget-friendly',
  medium: 'Mid-range',
  high: 'Luxury',
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const trip = await loadTrip((await params).shareId);
  const title = trip ? `${trip.destination} trip plan` : 'Trip not available';

  return {
    title,
    description: trip?.itinerary.overview,
    openGraph: trip
      ? {
          title,
          description: trip.itinerary.overview,
          images: [getDestinationImage(trip.destination)],
        }
      : undefined,
    // A shared trip is for friends, not for search engines.
    robots: { index: false, follow: false },
  };
}

export default async function SharedTripPage({ params }: PageProps) {
  const trip = await loadTrip((await params).shareId);

  if (!trip) notFound();

  const { destination, duration, budget, itinerary } = trip;

  return (
    <div className="mx-auto w-full max-w-3xl space-y-8 px-4 py-8 md:py-12">
      <section
        className="flex min-h-[320px] flex-col justify-end gap-4 rounded-2xl bg-slate-800 bg-cover bg-center p-6 text-white sm:p-8"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(2,6,23,0.25), rgba(2,6,23,0.92)), url(${getDestinationImage(destination)})`,
        }}
      >
        <div className="flex flex-wrap gap-2">
          <Badge className="bg-sky-400 text-slate-950 hover:bg-sky-400">
            Shared trip
          </Badge>
          <Badge variant="secondary">
            {duration} {duration === 1 ? 'day' : 'days'}
          </Badge>
          {BUDGET_LABELS[budget] && (
            <Badge variant="secondary">{BUDGET_LABELS[budget]}</Badge>
          )}
        </div>

        <h1 className="break-words text-4xl font-bold tracking-tight sm:text-5xl">
          {destination}
        </h1>
        <p className="text-sm leading-7 text-slate-100 sm:text-base">
          {itinerary.overview}
        </p>
      </section>

      {itinerary.days.map((day) => (
        <Card key={day.day}>
          <CardHeader>
            <p className="text-sm font-semibold text-sky-600">Day {day.day}</p>
            <CardTitle className="text-xl">{day.title}</CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            {(
              [
                ['Morning', day.morning],
                ['Afternoon', day.afternoon],
                ['Evening', day.evening],
              ] as const
            ).map(([label, activities]) =>
              activities?.length ? (
                <div key={label} className="space-y-4">
                  <h2 className="text-sm font-semibold text-muted-foreground">
                    {label}
                  </h2>

                  {activities.map((activity, index) => (
                    <div key={index} className="border-l-2 border-sky-500/40 pl-4">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-semibold">{activity.activity}</h3>
                        <span className="shrink-0 text-sm text-muted-foreground">
                          {Number(activity.cost) > 0
                            ? `About $${Math.round(Number(activity.cost))}`
                            : 'Free'}
                        </span>
                      </div>

                      <p className="mt-1 whitespace-pre-line text-sm leading-6 text-muted-foreground">
                        {activity.description}
                      </p>

                      {activity.location && (
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                            `${activity.location}, ${destination}`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-sky-700 hover:underline"
                        >
                          {activity.location}
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              ) : null
            )}
          </CardContent>
        </Card>
      ))}

      <HotelRecommendations
        destination={destination}
        recommendations={itinerary.hotelRecommendations}
      />

      <ToursCard destination={destination} />

      <section className="rounded-2xl bg-slate-950 p-6 text-center text-white sm:p-8">
        <h2 className="text-2xl font-bold">Plan your own trip</h2>
        <p className="mt-2 text-sm text-slate-300">
          Get a free day-by-day plan for any destination. No account needed.
        </p>
        <Button asChild className="mt-5 bg-sky-400 text-slate-950 hover:bg-sky-300">
          <Link href="/itinerary-builder">Start planning free</Link>
        </Button>
      </section>
    </div>
  );
}
