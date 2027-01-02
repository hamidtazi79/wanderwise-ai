import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// Swapping a stop asks the AI, which can need more than the usual time.
export const maxDuration = 60;

// Personal trips are private, so they stay out of search results.
export const metadata: Metadata = {
  title: 'Your trip',
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
