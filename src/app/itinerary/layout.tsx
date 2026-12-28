import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// Personal trips are private, so they stay out of search results.
export const metadata: Metadata = {
  title: 'Your trip',
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
