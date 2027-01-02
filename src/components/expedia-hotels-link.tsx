import { ExternalLink } from 'lucide-react';

import { getExpediaHotelsUrl } from '@/lib/expedia';
import { cn } from '@/lib/utils';

/** Expedia's rules ask for this wording next to every link that pays us. */
export function CommissionNote({ className }: { className?: string }) {
  return (
    <p className={cn('text-xs leading-5 text-muted-foreground', className)}>
      Earns commissions. If you book, Expedia may pay us. It costs you nothing
      extra.
    </p>
  );
}

type ExpediaHotelsLinkProps = {
  destination: string;
  startDate?: string;
  days?: number;
  className?: string;
  noteClassName?: string;
};

export default function ExpediaHotelsLink({
  destination,
  startDate,
  days,
  className,
  noteClassName,
}: ExpediaHotelsLinkProps) {
  if (!destination?.trim()) return null;

  return (
    <div className={className}>
      <a
        href={getExpediaHotelsUrl({ destination, startDate, days })}
        target="_blank"
        rel="sponsored noopener"
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-sky-500 px-5 py-2.5 text-center text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
      >
        <span>
          See <span className="capitalize">{destination.split(',')[0]}</span>{' '}
          hotels on Expedia
        </span>
        <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
      </a>

      <CommissionNote className={cn('mt-2', noteClassName)} />
    </div>
  );
}
