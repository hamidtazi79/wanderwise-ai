'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Check,
  DollarSign,
  ExternalLink,
  Info,
  Loader2,
  Lock,
  MapPin,
  Moon,
  Pencil,
  Plus,
  RefreshCw,
  Sparkles,
  Sun,
  Sunrise,
  Trash2,
} from 'lucide-react';

import type { SwapResult } from '@/app/itinerary/swap-actions';
import ActivityDialog from '@/components/activity-dialog';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { ToastAction } from '@/components/ui/toast';
import { useToast } from '@/hooks/use-toast';
import {
  addActivity,
  changeActivity,
  PERIODS,
  removeActivity,
  restoreActivity,
  swapActivity,
  TripEditError,
  type Activity,
  type ActivityDetails,
  type Period,
  type Position,
  type Slot,
  type Trip,
} from '@/lib/edit-trip';
import { TRIP_PASS } from '@/lib/premium';

type TripDaysProps = {
  destination: string;
  trip: Trip | null;
  /** Applies one edit to the newest saved copy of the trip, then saves it. */
  onEdit: (edit: (trip: Trip) => void) => Promise<void>;
  /** Asks the AI for a different stop, and saves it. */
  onSwap: (position: Position, activity: Activity) => Promise<SwapResult>;
  /** What this person can swap. Left out until their plan is known. */
  swaps?: 'unlimited' | 'one' | 'none';
};

type OpenDialog = { slot: Slot } | { slot: Position; activity: Activity };

const PERIOD_ICONS: Record<Period, typeof Sun> = {
  morning: Sunrise,
  afternoon: Sun,
  evening: Moon,
};

function formatUsd(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

const isSamePosition = (first: Position | null, second: Position) =>
  first?.day === second.day &&
  first.period === second.period &&
  first.index === second.index;

export default function TripDays({
  destination,
  trip,
  onEdit,
  onSwap,
  swaps,
}: TripDaysProps) {
  const { toast } = useToast();
  const [openDay, setOpenDay] = useState(1);
  const [isEditing, setIsEditing] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const [dialog, setDialog] = useState<OpenDialog | null>(null);
  const [swapping, setSwapping] = useState<Position | null>(null);
  const [isUpgradeOpen, setIsUpgradeOpen] = useState(false);

  if (!trip?.days?.length) {
    return (
      <Alert>
        <Info className="h-4 w-4" />
        <AlertTitle>Itinerary details unavailable</AlertTitle>
        <AlertDescription>
          The day-by-day plan could not be displayed.
        </AlertDescription>
      </Alert>
    );
  }

  /** Returns a message when the edit could not be saved. */
  const save = async (edit: (trip: Trip) => void) => {
    try {
      await onEdit(edit);
      return null;
    } catch (error) {
      if (error instanceof TripEditError) return error.message;

      console.error('Trip edit not saved:', error);
      return 'The change was not saved. Please check your connection and try again.';
    }
  };

  const showProblem = (message: string) =>
    toast({
      variant: 'destructive',
      title: 'Not saved',
      description: message,
    });

  const handleRemove = async (position: Position, activity: Activity) => {
    setIsRemoving(true);
    const problem = await save((latest) =>
      removeActivity(latest, position, activity),
    );
    setIsRemoving(false);

    if (problem) {
      showProblem(problem);
      return;
    }

    // A double tap must not put the activity back twice.
    let isUndone = false;

    toast({
      title: 'Activity removed',
      description: activity.activity,
      duration: 10000,
      action: (
        <ToastAction
          altText="Put the activity back"
          onClick={async (event) => {
            // Without this, focus stays in the message area, and the next
            // message would never close by itself.
            event.currentTarget.blur();
            if (isUndone) return;
            isUndone = true;

            const undoProblem = await save((latest) =>
              restoreActivity(latest, position, activity),
            );
            if (undoProblem) showProblem(undoProblem);
          }}
        >
          Undo
        </ToastAction>
      ),
    });
  };

  const handleSwap = async (position: Position, original: Activity) => {
    setSwapping(position);
    const result = await onSwap(position, original);
    setSwapping(null);

    if (!result.ok) {
      if (result.reason === 'premium') {
        setIsUpgradeOpen(true);
      } else {
        toast({
          variant: 'destructive',
          title: 'Not swapped',
          description: result.message,
        });
      }
      return;
    }

    let isUndone = false;

    toast({
      title: 'Stop swapped',
      description: `New: ${result.activity.activity}. Check opening times before you go.`,
      duration: 15000,
      action: (
        <ToastAction
          altText="Put the first activity back"
          onClick={async (event) => {
            event.currentTarget.blur();
            if (isUndone) return;
            isUndone = true;

            const problem = await save((latest) =>
              swapActivity(latest, position, result.activity, original),
            );
            if (problem) showProblem(problem);
          }}
        >
          Undo
        </ToastAction>
      ),
    });
  };

  const handleSave = async (slot: Slot, details: ActivityDetails) => {
    if (!dialog) return null;

    const problem = await save((latest) =>
      'activity' in dialog
        ? changeActivity(latest, dialog.slot, dialog.activity, slot, details)
        : addActivity(latest, slot, details),
    );

    // Shows the activity in its new day after a move.
    if (!problem) setOpenDay(slot.day);
    return problem;
  };

  return (
    <section className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            Day-by-day itinerary
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {isEditing
              ? 'Change, move, remove, or add activities. Each change is saved right away.'
              : 'Open each day to review your morning, afternoon, and evening plan.'}
          </p>
          {swaps === 'one' && (
            <p className="mt-1 text-sm text-muted-foreground">
              Don&apos;t like a stop? You have 1 free swap for this trip.
            </p>
          )}
          {swaps === 'none' && (
            <button
              type="button"
              onClick={() => setIsUpgradeOpen(true)}
              className="mt-1 inline-flex items-center gap-2 py-1 text-left text-sm font-medium text-sky-700 underline underline-offset-4"
            >
              <Lock className="h-4 w-4 shrink-0" />
              Swap more stops with Premium
            </button>
          )}
        </div>

        <Button
          variant={isEditing ? 'default' : 'outline'}
          className="min-h-11 shrink-0"
          disabled={Boolean(swapping)}
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? (
            <Check className="mr-2 h-4 w-4" />
          ) : (
            <Pencil className="mr-2 h-4 w-4" />
          )}
          {isEditing ? 'Done' : 'Edit trip'}
        </Button>
      </div>

      {trip.days.map((day) => {
        const isOpen = openDay === day.day;
        const estimatedCost = PERIODS.flatMap(
          ({ value }) => day[value] ?? [],
        ).reduce((sum, activity) => sum + (Number(activity.cost) || 0), 0);

        return (
          <Card key={day.day} className="overflow-hidden">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenDay(isOpen ? 0 : day.day)}
              className="flex w-full items-center justify-between gap-4 p-5 text-left"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-sky-500">
                  Day {day.day}
                </p>
                <h3 className="mt-1 text-lg font-semibold">{day.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Estimated spend:{' '}
                  {estimatedCost > 0 ? formatUsd(estimatedCost) : 'Flexible'} ·
                  Travel intensity: Moderate
                </p>
              </div>

              <Badge variant={isOpen ? 'default' : 'secondary'}>
                {isOpen ? 'Open' : 'View'}
              </Badge>
            </button>

            {isOpen && (
              <CardContent className="space-y-5 border-t p-5">
                {PERIODS.map(({ value: period, label }) => {
                  const Icon = PERIOD_ICONS[period];
                  const activities = day[period] ?? [];

                  return (
                    <div key={period} className="space-y-3">
                      <h4 className="flex items-center gap-2 font-semibold text-primary">
                        <Icon className="h-5 w-5" />
                        {label}
                      </h4>

                      {activities.length === 0 && (
                        <p className="text-sm text-muted-foreground">
                          Nothing planned.
                        </p>
                      )}

                      {activities.map((activity, index) => {
                        const position = { day: day.day, period, index };

                        if (isSamePosition(swapping, position)) {
                          return (
                            <div
                              key="swapping"
                              role="status"
                              className="space-y-3 rounded-xl border bg-card p-4"
                            >
                              <p className="flex items-center gap-2 text-sm font-medium">
                                <Loader2 className="h-4 w-4 animate-spin text-sky-500" />
                                Finding a different stop nearby...
                              </p>
                              <Skeleton className="h-5 w-2/3" />
                              <Skeleton className="h-4 w-full" />
                              <Skeleton className="h-4 w-5/6" />
                            </div>
                          );
                        }

                        return (
                          <div
                            key={`${index}-${activity.activity}`}
                            className="rounded-xl border bg-card p-4"
                          >
                            <div className="flex items-start gap-3">
                              <Sparkles className="mt-1 h-4 w-4 shrink-0 text-sky-500" />
                              <div className="min-w-0 flex-1">
                                <p className="break-words font-semibold">
                                  {activity.activity}
                                </p>
                                {activity.description && (
                                  <p className="mt-1 whitespace-pre-line break-words text-sm leading-6 text-muted-foreground">
                                    {activity.description}
                                  </p>
                                )}

                                <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
                                  {activity.location && (
                                    <a
                                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                                        `${activity.location}, ${destination}`,
                                      )}`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      aria-label={`${activity.location}, open in Google Maps`}
                                    >
                                      <Badge variant="secondary">
                                        <MapPin className="mr-1 h-3 w-3 shrink-0" />
                                        {activity.location}
                                        <ExternalLink className="ml-1 h-3 w-3 shrink-0" />
                                      </Badge>
                                    </a>
                                  )}
                                  {activity.cost != null && (
                                    <Badge variant="secondary">
                                      <DollarSign className="mr-1 h-3 w-3" />
                                      {Number(activity.cost) > 0
                                        ? `Approx ${formatUsd(Number(activity.cost))}`
                                        : 'Free'}
                                    </Badge>
                                  )}
                                </div>

                                {swaps && swaps !== 'none' && !isEditing && (
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="mt-4 min-h-11"
                                    aria-label={`Swap ${activity.activity}`}
                                    disabled={Boolean(swapping)}
                                    onClick={() =>
                                      handleSwap(position, activity)
                                    }
                                  >
                                    <RefreshCw className="h-4 w-4" />
                                    Swap this stop
                                  </Button>
                                )}

                                {isEditing && (
                                  <div className="mt-4 flex flex-wrap gap-2">
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="min-h-11"
                                      aria-label={`Edit ${activity.activity}`}
                                      disabled={isRemoving}
                                      onClick={() =>
                                        setDialog({
                                          slot: { day: day.day, period, index },
                                          activity,
                                        })
                                      }
                                    >
                                      <Pencil className="h-4 w-4" />
                                      Edit or move
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="min-h-11 text-destructive"
                                      aria-label={`Remove ${activity.activity}`}
                                      disabled={isRemoving}
                                      onClick={() =>
                                        handleRemove(
                                          { day: day.day, period, index },
                                          activity,
                                        )
                                      }
                                    >
                                      <Trash2 className="h-4 w-4" />
                                      Remove
                                    </Button>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}

                      {isEditing && (
                        <Button
                          variant="outline"
                          className="min-h-11 w-full border-dashed"
                          onClick={() =>
                            setDialog({ slot: { day: day.day, period } })
                          }
                        >
                          <Plus className="mr-2 h-4 w-4" />
                          Add to {label.toLowerCase()}
                        </Button>
                      )}
                    </div>
                  );
                })}
              </CardContent>
            )}
          </Card>
        );
      })}

      <Dialog open={isUpgradeOpen} onOpenChange={setIsUpgradeOpen}>
        <DialogContent className="w-[calc(100%-2rem)] max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle>Want to swap more stops?</DialogTitle>
            <DialogDescription>
              You have used the free swap for this trip. With Premium you can
              swap any stop, and also get the trip map, weather and PDF. A Trip
              Pass is {TRIP_PASS.price} for {TRIP_PASS.days} days and never
              renews.
            </DialogDescription>
          </DialogHeader>

          <Button asChild className="min-h-11">
            <Link href="/pricing">See Premium</Link>
          </Button>
          <Button
            variant="ghost"
            className="min-h-11"
            onClick={() => setIsUpgradeOpen(false)}
          >
            Not now
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            You can still change any stop yourself with Edit trip. That is free.
          </p>
        </DialogContent>
      </Dialog>

      {dialog && (
        <ActivityDialog
          activity={'activity' in dialog ? dialog.activity : undefined}
          slot={dialog.slot}
          days={trip.days.map(({ day }) => day)}
          onClose={() => setDialog(null)}
          onSave={handleSave}
        />
      )}
    </section>
  );
}
