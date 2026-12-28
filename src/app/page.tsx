import { pageMetadata } from '@/lib/site';

import HomeContent from './home-content';

const page = pageMetadata({
  title: 'AI Travel Planner & Free Itinerary Generator | Wanderwise AI',
  description:
    'Get a free day-by-day travel itinerary in seconds. Choose a destination, budget, and interests, and Wanderwise AI plans the places, food, and hotel areas.',
  path: '/',
});

export const metadata = {
  ...page,
  // The brand is already in this title, so it is not added again.
  title: { absolute: page.title as string },
};

export default function HomePage() {
  return <HomeContent />;
}
