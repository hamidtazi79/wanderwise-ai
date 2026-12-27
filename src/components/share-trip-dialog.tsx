'use client';

import { useState } from 'react';
import type { User } from 'firebase/auth';
import { Check, Copy, Loader2, Share2 } from 'lucide-react';

import { startSharing, stopSharing } from '@/app/itinerary/[id]/actions';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

type ShareTripDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: User | null;
  itineraryId: string;
  destination: string;
  /** Set when the trip already has a public link. */
  shareId?: string;
};

export default function ShareTripDialog({
  open,
  onOpenChange,
  user,
  itineraryId,
  destination,
  shareId,
}: ShareTripDialogProps) {
  const { toast } = useToast();
  const [isWorking, setIsWorking] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  // undefined: go by the saved trip. A string or null is newer than it.
  const [latestId, setLatestId] = useState<string | null>();

  const currentId = latestId === undefined ? shareId : latestId;
  const url =
    currentId && typeof window !== 'undefined'
      ? `${window.location.origin}/trip/${currentId}`
      : '';

  const run = async (action: (idToken: string) => Promise<boolean>) => {
    if (!user) return;

    setIsWorking(true);

    try {
      if (!(await action(await user.getIdToken()))) {
        throw new Error('The request was refused.');
      }
    } catch (error) {
      console.error('Sharing failed:', error);
      toast({
        variant: 'destructive',
        title: 'Something went wrong',
        description: 'Please check your connection and try again.',
      });
    } finally {
      setIsWorking(false);
    }
  };

  const handleStart = () =>
    run(async (idToken) => {
      const result = await startSharing(idToken, itineraryId);
      if (result.ok) setLatestId(result.shareId);
      return result.ok;
    });

  const handleStop = () =>
    run(async (idToken) => {
      const result = await stopSharing(idToken, itineraryId);
      if (result.ok) {
        setLatestId(null);
        toast({
          title: 'Sharing is off',
          description: 'The old link no longer opens your trip.',
        });
      }
      return result.ok;
    });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch {
      toast({
        title: 'Could not copy',
        description: 'Please select the link and copy it.',
      });
    }
  };

  const handleSend = async () => {
    try {
      await navigator.share({ title: `${destination} trip plan`, url });
    } catch {
      // The visitor closed the share menu.
    }
  };

  const canSend = typeof navigator !== 'undefined' && 'share' in navigator;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[calc(100vw-2rem)] rounded-xl sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Share this trip</DialogTitle>
          <DialogDescription>
            {url
              ? 'Anyone with this link can see the trip plan. They cannot see your name, email, or other trips.'
              : 'Create a link so friends can see this trip without an account. Your name, email, and other trips stay private.'}
          </DialogDescription>
        </DialogHeader>

        {url ? (
          <div className="space-y-4">
            <Input
              readOnly
              value={url}
              aria-label="Link to this trip"
              onFocus={(event) => event.currentTarget.select()}
            />

            <div className="flex gap-2">
              <Button className="flex-1" onClick={handleCopy}>
                {isCopied ? (
                  <Check className="mr-2 h-4 w-4" />
                ) : (
                  <Copy className="mr-2 h-4 w-4" />
                )}
                {isCopied ? 'Copied' : 'Copy link'}
              </Button>

              {canSend && (
                <Button className="flex-1" variant="outline" onClick={handleSend}>
                  <Share2 className="mr-2 h-4 w-4" />
                  Send
                </Button>
              )}
            </div>

            <Button
              variant="ghost"
              className="w-full text-destructive hover:text-destructive"
              onClick={handleStop}
              disabled={isWorking}
            >
              {isWorking && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Stop sharing
            </Button>
          </div>
        ) : (
          <Button onClick={handleStart} disabled={isWorking || !user}>
            {isWorking && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Create link
          </Button>
        )}
      </DialogContent>
    </Dialog>
  );
}
