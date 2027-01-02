import type { ReactNode } from 'react';

import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Pricing: Free and Premium Plans',
  description:
    'Plan 2 trips free, with no card needed. Premium adds unlimited itineraries, a trip map, weather, and PDF export, for one trip or a whole year.',
  path: '/pricing',
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
