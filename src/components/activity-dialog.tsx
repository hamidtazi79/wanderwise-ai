'use client';

import { useState, type FormEvent } from 'react';
import { Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  LIMITS,
  PERIODS,
  type Activity,
  type ActivityDetails,
  type Period,
  type Slot,
} from '@/lib/edit-trip';

type ActivityDialogProps = {
  /** Left out when adding a new activity. */
  activity?: Activity;
  slot: Slot;
  days: number[];
  onClose: () => void;
  /** Resolves to a message when the change could not be saved. */
  onSave: (slot: Slot, details: ActivityDetails) => Promise<string | null>;
};

const SELECT_STYLE =
  'mt-2 h-11 w-full rounded-md border border-input bg-background px-3 text-base md:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

export default function ActivityDialog({
  activity,
  slot,
  days,
  onClose,
  onSave,
}: ActivityDialogProps) {
  const [name, setName] = useState(activity?.activity ?? '');
  const [description, setDescription] = useState(activity?.description ?? '');
  const [location, setLocation] = useState(activity?.location ?? '');
  const [cost, setCost] = useState(activity ? String(activity.cost ?? 0) : '');
  const [day, setDay] = useState(slot.day);
  const [period, setPeriod] = useState<Period>(slot.period);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    const price = cost.trim() === '' ? 0 : Number(cost);

    if (!name.trim()) {
      setMessage('Give the activity a name.');
      return;
    }

    if (!Number.isFinite(price) || price < 0 || price > LIMITS.cost) {
      setMessage('Enter a price from 0 to 100,000.');
      return;
    }

    setIsSaving(true);
    setMessage('');

    const problem = await onSave(
      { day, period },
      {
        activity: name.trim(),
        description: description.trim(),
        location: location.trim(),
        cost: Math.round(price * 100) / 100,
      }
    );

    setIsSaving(false);

    if (problem) setMessage(problem);
    else onClose();
  };

  return (
    <Dialog open onOpenChange={(open) => !open && !isSaving && onClose()}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {activity ? 'Edit activity' : 'Add an activity'}
          </DialogTitle>
          <DialogDescription>
            {activity
              ? 'Change the details, or move it to another day or time.'
              : 'Add something of your own to the plan.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <Label htmlFor="activity-name">Name</Label>
            <Input
              id="activity-name"
              className="mt-2 h-11"
              maxLength={LIMITS.activity}
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g., Lunch with friends"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="activity-day">Day</Label>
              <select
                id="activity-day"
                className={SELECT_STYLE}
                value={day}
                onChange={(event) => setDay(Number(event.target.value))}
              >
                {days.map((number) => (
                  <option key={number} value={number}>
                    Day {number}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <Label htmlFor="activity-period">Time</Label>
              <select
                id="activity-period"
                className={SELECT_STYLE}
                value={period}
                onChange={(event) => setPeriod(event.target.value as Period)}
              >
                {PERIODS.map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <Label htmlFor="activity-location">Place (optional)</Label>
            <Input
              id="activity-location"
              className="mt-2 h-11"
              maxLength={LIMITS.location}
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="e.g., Borough Market"
            />
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              A place you type gets a Google Maps link, but no pin on the trip
              map.
            </p>
          </div>

          <div>
            <Label htmlFor="activity-cost">Price per person in US dollars</Label>
            <Input
              id="activity-cost"
              className="mt-2 h-11"
              type="number"
              inputMode="decimal"
              min={0}
              max={LIMITS.cost}
              step="any"
              value={cost}
              onChange={(event) => setCost(event.target.value)}
              placeholder="0 if it is free"
            />
          </div>

          <div>
            <Label htmlFor="activity-description">Description (optional)</Label>
            <Textarea
              id="activity-description"
              className="mt-2"
              rows={4}
              maxLength={LIMITS.description}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </div>

          {message && (
            <p role="alert" className="text-sm text-destructive">
              {message}
            </p>
          )}

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              className="min-h-11"
              onClick={onClose}
              disabled={isSaving}
            >
              Cancel
            </Button>
            <Button type="submit" className="min-h-11" disabled={isSaving}>
              {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isSaving ? 'Saving...' : activity ? 'Save changes' : 'Add activity'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
