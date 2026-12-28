import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

import Header from '@/components/header';
import Footer from '@/components/footer';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseProvider } from '@/firebase/provider';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import ClientTrackingShell from './ClientTrackingShell';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

// Each public page sets its own address with pageMetadata(). A shared one here
// would tell Google that every page is a copy of the homepage.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'AI Travel Planner & Itinerary Generator | Wanderwise AI',
    template: '%s | Wanderwise AI',
  },
  description:
    'Wanderwise AI is an AI travel planner that creates a personalized day-by-day itinerary for your destination, budget, and interests.',
  applicationName: SITE_NAME,
  category: 'travel',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#020817',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Wanderwise AI',
    url: SITE_URL,
    description:
      'Wanderwise AI is an AI travel planner and itinerary generator that helps users build smarter trips with personalized recommendations.',
    inLanguage: 'en-GB',
  };

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Wanderwise AI',
    applicationCategory: 'TravelApplication',
    operatingSystem: 'Web',
    url: SITE_URL,
    description:
      'Wanderwise AI is an AI-powered travel planner that generates personalized itineraries, destination ideas, and smart travel recommendations.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="h-full font-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
        />

        <FirebaseProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex flex-1 flex-col">{children}</main>
            <Footer />
          </div>
          <Toaster />
        </FirebaseProvider>

        <ClientTrackingShell />
      </body>
    </html>
  );
}
