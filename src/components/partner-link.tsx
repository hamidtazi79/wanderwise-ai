import { ExternalLink } from 'lucide-react';

import { getExpediaHotelsUrl } from '@/lib/expedia';
import { getToursUrl } from '@/lib/getyourguide';
import { cn } from '@/lib/utils';

type Partner = 'Expedia' | 'GetYourGuide';

/** Partner rules ask for this wording next to every link that pays us. */
export function CommissionNote({
  partner,
  className,
}: {
  partner: Partner;
  className?: string;
}) {
  return (
    <p className={cn('text-xs leading-5 text-muted-foreground', className)}>
      Earns commissions. If you book, {partner} may pay us. It costs you
      nothing extra.
    </p>
  );
}

type PlaceLinkProps = {
  destination: string;
  className?: string;
  noteClassName?: string;
};

type HotelsLinkProps = PlaceLinkProps & {
  startDate?: string;
  days?: number;
};

export function HotelsLink({ startDate, days, ...props }: HotelsLinkProps) {
  const { destination } = props;

  return (
    <PartnerLink
      {...props}
      partner="Expedia"
      subject="hotels"
      href={getExpediaHotelsUrl({ destination, startDate, days })}
    />
  );
}

export function ToursLink(props: PlaceLinkProps) {
  return (
    <PartnerLink
      {...props}
      partner="GetYourGuide"
      subject="tours"
      href={getToursUrl(props.destination)}
    />
  );
}

function PartnerLink({
  destination,
  partner,
  subject,
  href,
  className,
  noteClassName,
}: PlaceLinkProps & { partner: Partner; subject: string; href: string }) {
  if (!destination.trim()) return null;

  return (
    <div className={className}>
      <a
        href={href}
        target="_blank"
        rel="sponsored noopener"
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-sky-500 px-5 py-2.5 text-center text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
      >
        <span>
          See <span className="capitalize">{destination.split(',')[0]}</span>{' '}
          {subject} on {partner}
        </span>
        <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
      </a>

      <CommissionNote
        partner={partner}
        className={cn('mt-2', noteClassName)}
      />
    </div>
  );
}
