'use client';

import { useMemo, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { doc, runTransaction, updateDoc } from 'firebase/firestore';
import {
  Calendar,
  CheckCircle,
  Crown,
  DollarSign,
  Download,
  FileText,
  Lock,
  PlusCircle,
  Share2,
  Tag,
} from 'lucide-react';

import { swapTripActivity, type SwapResult } from '@/app/itinerary/swap-actions';
import { useFirestore, useUser, useMemoFirebase } from '@/firebase/provider';
import { useDoc } from '@/firebase/firestore/use-doc';
import type { GenerateSmartItineraryOutput } from '@/ai/flows/generate-smart-itineraries';
import { useToast } from '@/hooks/use-toast';
import { downloadItineraryPdf } from '@/lib/export-itinerary-pdf';
import {
  TripEditError,
  type Activity,
  type Position,
  type Trip,
} from '@/lib/edit-trip';
import { getDestinationImage } from '@/lib/getDestinationImage';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import HotelRecommendations from '@/components/hotel-recommendations';
import ToursCard from '@/components/tours-card';
import TripIntelligence from '@/components/trip-intelligence';
import TripDays from '@/components/trip-days';
import TripWeather from '@/components/trip-weather';
import ShareTripDialog from '@/components/share-trip-dialog';
import PremiumTripMap from '@/components/premium-trip-map';
import { isPremiumProfile, TRIP_PASS } from '@/lib/premium';

type StoredItineraryData = {
  destination: string;
  duration: number;
  startDate?: string;
  interests: string;
  budget: 'low' | 'medium' | 'high';
  generatedItinerary: string;
  /** Set by the server after a free member's swap. */
  freeSwapUsed?: boolean;
};

function parseItinerary(raw?: string): GenerateSmartItineraryOutput | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function formatBudget(budget: string) {
  if (budget === 'low') return 'Budget-friendly';
  if (budget === 'high') return 'Luxury';
  return 'Mid-range';
}

function getInterestList(interests?: string) {
  return (interests || '')
    .split(',')
    .map((interest) => interest.trim())
    .filter(Boolean);
}



function TripHero({
  data,
  trip,
  isSubscribed,
  onExport,
  isExporting,
  onShare,
}: {
  data: StoredItineraryData;
  trip: GenerateSmartItineraryOutput | null;
  isSubscribed: boolean;
  onExport: () => void;
  isExporting: boolean;
  onShare: () => void;
}) {
  const interests = getInterestList(data.interests);
  const imageUrl = getDestinationImage(data.destination);

  return (
    <Card className="overflow-hidden border-sky-500/30 shadow-2xl">
      <div
        className="relative min-h-[420px] bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(2,6,23,0.25), rgba(2,6,23,0.92)), url(${imageUrl})`,
        }}
      >
        <CardHeader className="relative z-10 flex min-h-[420px] justify-end space-y-5 p-6 text-white sm:p-8">
          <div className="flex flex-wrap gap-2">
            <Badge className="bg-sky-400 text-slate-950 hover:bg-sky-400">
              Saved trip
            </Badge>
            <Badge variant="secondary">{data.duration} days</Badge>
            <Badge variant="secondary">{formatBudget(data.budget)}</Badge>
            {isSubscribed && (
              <Badge className="bg-amber-400 text-slate-950 hover:bg-amber-400">
                Premium
              </Badge>
            )}
          </div>

          <div>
            <CardTitle className="text-4xl font-bold tracking-tight sm:text-6xl">
              {data.destination}
            </CardTitle>
            <CardDescription className="mt-3 text-base text-slate-200 sm:text-lg">
              {data.duration} days ·{' '}
              {interests.length ? interests.join(' + ') : 'Personalized'} ·{' '}
              {formatBudget(data.budget)}
            </CardDescription>
          </div>

          <p className="max-w-3xl text-sm leading-7 text-slate-100 sm:text-base">
            {trip?.overview ||
              'Your saved itinerary is ready. Review your day-by-day plan, places, hotel ideas, hidden gems, and travel tips.'}
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-sky-400 text-slate-950 hover:bg-sky-300"
            >
              <Link href="/itinerary-builder">
                <PlusCircle className="mr-2 h-4 w-4" />
                Generate Another Trip
              </Link>
            </Button>

            <Button size="lg" variant="secondary" onClick={onShare}>
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>

            {isSubscribed ? (
              <Button size="lg" variant="secondary" onClick={onExport} disabled={isExporting}>
                <Download className="mr-2 h-4 w-4" />
                {isExporting ? 'Creating PDF...' : 'Download PDF'}
              </Button>
            ) : (
              <Button asChild size="lg" variant="secondary">
                <Link href="/pricing">
                  <Lock className="mr-2 h-4 w-4" />
                  Unlock Export
                </Link>
              </Button>
            )}
          </div>
        </CardHeader>
      </div>
    </Card>
  );
}

function FoodHiddenGemsCard({ interests }: { interests: string[] }) {
  return (
    <Card className="border-sky-500/20">
      <CardHeader>
        <CardTitle>Food & hidden gems</CardTitle>
        <CardDescription>
          Extra ideas to make the trip feel more local and personal.
        </CardDescription>
      </CardHeader>

      <CardContent className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl bg-muted/50 p-4">
          <h3 className="font-semibold">Local food ideas</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>Try a classic breakfast at a neighborhood café.</li>
            <li>Choose one market or food hall for casual local variety.</li>
            <li>Plan one slower dinner near your evening activity.</li>
          </ul>
        </div>

        <div className="rounded-2xl bg-muted/50 p-4">
          <h3 className="font-semibold">Hidden gem ideas</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>Explore one quieter side street away from the busiest landmarks.</li>
            <li>Add a local viewpoint or park for a slower travel moment.</li>
            <li>
              Personalize around:{' '}
              {interests.slice(0, 3).join(', ') || 'food, culture, local places'}.
            </li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

function TravelTipsCard() {
  const tips = [
    'Start popular attractions early to avoid the busiest crowds.',
    'Group activities by neighborhood to reduce wasted travel time.',
    'Leave one flexible slot each day for weather, rest, or discovery.',
    'Use public transport for longer moves and walk local areas slowly.',
    'Book high-demand restaurants or attractions in advance.',
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI travel tips</CardTitle>
        <CardDescription>
          Smart reminders to make your itinerary easier to use.
        </CardDescription>
      </CardHeader>

      <CardContent className="grid gap-3 sm:grid-cols-2">
        {tips.map((tip) => (
          <div key={tip} className="flex gap-3 rounded-xl border p-3 text-sm">
            <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
            <span>{tip}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function PremiumUpgradeCard() {
  const features = [
    'Unlimited itineraries',
    'Save unlimited trips',
    'Unlimited AI travel chat',
    'Interactive trip map',
    'PDF export',
    'Trip weather',
  ];

  return (
    <Card className="border-amber-400/40">
      <CardHeader>
        <Badge className="w-fit bg-amber-400 text-slate-950 hover:bg-amber-400">
          Full Access
        </Badge>
        <CardTitle className="mt-2 flex items-center gap-2">
          <Crown className="h-5 w-5 text-amber-500" />
          Unlock Full Travel Planning
        </CardTitle>
        <CardDescription>
          Plan and save unlimited trips, see them on a map, download PDFs, and use unlimited AI chat.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid gap-3 sm:grid-cols-2">
          {features.map((feature) => (
            <div key={feature} className="flex gap-2 text-sm">
              <CheckCircle className="h-4 w-4 shrink-0 text-sky-500" />
              {feature}
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-2xl font-bold">{TRIP_PASS.price} for {TRIP_PASS.days} days</p>
          <Button asChild>
            <Link href="/pricing">Upgrade to Premium</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border p-3 text-sm">
      <span className="flex items-center gap-2 text-muted-foreground">
        {icon}
        {label}
      </span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}

function ItineraryDetailsSkeleton() {
  return (
    <div className="container mx-auto max-w-5xl py-12">
      <div className="space-y-6">
        <Skeleton className="h-56 w-full rounded-2xl" />
        <Skeleton className="h-40 w-full rounded-2xl" />
        <Skeleton className="h-40 w-full rounded-2xl" />
      </div>
    </div>
  );
}

export default function SavedItineraryPage() {
  const params = useParams();
  const id = params.id as string;

  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isExporting, setIsExporting] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);

  const itineraryRef = useMemoFirebase(() => {
    if (!user || !firestore || !id) return null;
    return doc(firestore, `users/${user.uid}/itineraries`, id);
  }, [user, firestore, id]);

  const { data: itinerary, isLoading, error } = useDoc(itineraryRef);

  const userProfileRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, `users/${user.uid}`);
  }, [user, firestore]);

  const { data: userProfile, isLoading: isProfileLoading } =
    useDoc(userProfileRef);
  const isSubscribed = isPremiumProfile(userProfile);

  const parsedTrip = useMemo(
    () => parseItinerary(itinerary?.generatedItinerary),
    [itinerary]
  );

  const interestsArray = useMemo(
    () => getInterestList(itinerary?.interests),
    [itinerary]
  );

  const handleShare = () => setIsShareOpen(true);

  const handleDateChange = async (startDate: string) => {
    if (!itineraryRef) return false;

    try {
      await updateDoc(itineraryRef, { startDate });
      return true;
    } catch (saveError) {
      console.error('Travel date not saved:', saveError);
      return false;
    }
  };

  // The edit is made to the newest saved copy, so a change made at the same
  // moment on another device is never overwritten.
  const handleEdit = async (edit: (trip: Trip) => void) => {
    if (!itineraryRef || !firestore) {
      throw new TripEditError('Please sign in again to edit this trip.');
    }

    await runTransaction(firestore, async (transaction) => {
      const saved = (await transaction.get(itineraryRef)).data();
      const latest = parseItinerary(saved?.generatedItinerary);

      if (!latest) {
        throw new TripEditError('This trip could not be found.');
      }

      edit(latest);
      transaction.update(itineraryRef, {
        generatedItinerary: JSON.stringify(latest),
      });
    });
  };

  const handleSwap = async (
    position: Position,
    activity: Activity
  ): Promise<SwapResult> => {
    try {
      if (!user) throw new Error('Not signed in.');

      return await swapTripActivity(
        await user.getIdToken(),
        id,
        position,
        activity
      );
    } catch (swapError) {
      console.error('Swap not finished:', swapError);
      return {
        ok: false,
        reason: 'failed',
        message: 'Please check your connection and try again.',
      };
    }
  };

  const handleExport = async () => {
    if (!itinerary || !parsedTrip || isExporting) return;

    setIsExporting(true);

    try {
      await downloadItineraryPdf({
        destination: itinerary.destination,
        duration: itinerary.duration,
        budgetLabel: formatBudget(itinerary.budget),
        interests: interestsArray,
        itinerary: parsedTrip,
      });
    } catch (exportError) {
      console.error('PDF export failed:', exportError);
      toast({
        variant: 'destructive',
        title: 'PDF not created',
        description: 'Please check your connection and try again.',
      });
    } finally {
      setIsExporting(false);
    }
  };

  if (isLoading) {
    return <ItineraryDetailsSkeleton />;
  }

  if (error) {
    return (
      <div className="container mx-auto max-w-3xl py-12">
        <Alert variant="destructive">
          <AlertTitle>Error Loading Itinerary</AlertTitle>
          <AlertDescription>
            There was a problem fetching your itinerary. Please try again later.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  if (!itinerary) {
    return (
      <div className="container mx-auto max-w-3xl py-12">
        <Alert>
          <FileText className="h-4 w-4" />
          <AlertTitle>Itinerary Not Found</AlertTitle>
          <AlertDescription>
            We could not find this itinerary. It may have been deleted or the link
            is incorrect.
          </AlertDescription>
        </Alert>

        <Button asChild className="mt-6">
          <Link href="/dashboard">Back to dashboard</Link>
        </Button>
      </div>
    );
  }

  const data = itinerary as StoredItineraryData;

  return (
    <main className="container mx-auto max-w-5xl space-y-8 px-4 pb-28 pt-8 md:pb-12 md:pt-12">
      <TripHero
        data={data}
        trip={parsedTrip}
        isSubscribed={isSubscribed}
        onExport={handleExport}
        isExporting={isExporting}
        onShare={handleShare}
      />

      <div className="grid gap-8 lg:grid-cols-[1.35fr_0.85fr]">
        <div className="min-w-0 space-y-8">
          <TripDays
            destination={data.destination}
            trip={parsedTrip}
            onEdit={handleEdit}
            onSwap={handleSwap}
            swaps={
              isProfileLoading || !userProfile
                ? undefined
                : isSubscribed
                  ? 'unlimited'
                  : data.freeSwapUsed
                    ? 'none'
                    : 'one'
            }
          />

          {!isProfileLoading && (
            <TripWeather
              destination={data.destination}
              duration={data.duration}
              startDate={data.startDate}
              trip={parsedTrip}
              isPremium={isSubscribed}
              user={user}
              onDateChange={handleDateChange}
            />
          )}

          <PremiumTripMap
            destination={data.destination}
            trip={parsedTrip}
            isPremium={isSubscribed}
          />

          <TripIntelligence
            destination={data.destination}
            duration={data.duration}
            budget={data.budget}
            trip={parsedTrip}
          />

          <FoodHiddenGemsCard interests={interestsArray} />
          <TravelTipsCard />

          {!isSubscribed && <PremiumUpgradeCard />}
        </div>

        <aside className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Trip details</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <DetailRow
                icon={<Calendar className="h-4 w-4" />}
                label="Duration"
                value={`${data.duration} days`}
              />

              <DetailRow
                icon={<DollarSign className="h-4 w-4" />}
                label="Budget"
                value={formatBudget(data.budget)}
              />

              <div>
                <div className="mb-2 flex items-center gap-2 text-sm font-medium">
                  <Tag className="h-4 w-4" />
                  Interests
                </div>

                <div className="flex flex-wrap gap-2">
                  {interestsArray.map((interest) => (
                    <Badge key={interest} variant="secondary">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <HotelRecommendations
            destination={data.destination}
            recommendations={parsedTrip?.hotelRecommendations}
            startDate={data.startDate}
            days={Number(data.duration)}
          />

          <ToursCard destination={data.destination} />
        </aside>
      </div>

      <ShareTripDialog
        open={isShareOpen}
        onOpenChange={setIsShareOpen}
        user={user}
        itineraryId={id}
        destination={data.destination}
        shareId={itinerary.shareId}
      />

      <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 p-3 shadow-2xl backdrop-blur md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
          <Button size="sm" asChild>
            <Link href="/itinerary-builder">
              <PlusCircle className="mr-1 h-4 w-4" />
              New
            </Link>
          </Button>

          <Button size="sm" variant="outline" onClick={handleShare}>
            <Share2 className="mr-1 h-4 w-4" />
            Share
          </Button>

          {isSubscribed ? (
            <Button size="sm" variant="outline" onClick={handleExport} disabled={isExporting}>
              <Download className="mr-1 h-4 w-4" />
              PDF
            </Button>
          ) : (
            <Button size="sm" variant="outline" asChild>
              <Link href="/pricing">
                <Crown className="mr-1 h-4 w-4" />
                Upgrade
              </Link>
            </Button>
          )}
        </div>
      </div>
    </main>
  );
}

