import { ChevronDown } from 'lucide-react';
import Link from 'next/link';

import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Frequently Asked Questions',
  description:
    'How Wanderwise AI makes an itinerary, what is free, how to save and edit trips, and how to change or cancel your plan.',
  path: '/faq',
});

const faqItems = [
  {
    question: 'What is Wanderwise AI?',
    answer:
      'Wanderwise AI is a travel planner that uses artificial intelligence to make a personalized day-by-day itinerary. It also has a travel chat for your questions. It does not make bookings for you.',
  },
  {
    question: 'How does the itinerary generation work?',
    answer:
      'You choose a destination, trip length, budget, and interests. The AI then suggests activities for each morning, afternoon, and evening, with estimated prices and hotel areas.',
  },
  {
    question: 'Is the Free Plan really free?',
    answer:
      'Yes, and you do not need a card. You can generate 2 itineraries, save up to 2 trips, and try the travel chat. Premium removes those limits and adds the trip map, weather, and PDF export.',
  },
  {
    question: 'Can I save my generated itineraries?',
    answer:
      'Yes. Create a free account to save up to 2 trips and open them on any device. Premium members can save as many as they like.',
  },
  {
    question: 'Can I change my itinerary?',
    answer:
      'Yes. Open a saved trip and choose Edit trip to add, change, move, or remove activities. This is free. You can also choose Swap this stop, and the AI suggests a different place nearby. Free members get 1 swap for each saved trip, and Premium members get up to 100 a day.',
  },
  {
    question: 'How accurate are the itineraries?',
    answer:
      'They are a helpful starting point, but AI can make mistakes, and opening hours and prices change. Always check important details before you travel.',
  },
  {
    question: 'Can I change or cancel my plan?',
    answer:
      'Yes. Open your dashboard and choose Billing. If you cancel a yearly plan, you keep Premium until the end of the time you have paid for. A Trip Pass ends by itself after 30 days, so there is nothing to cancel.',
  },
];

export default function FaqPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-12">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight">
          Frequently Asked Questions
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Can&apos;t find your answer?{' '}
          <Link href="/contact" className="text-primary underline">
            Contact us
          </Link>
          .
        </p>
      </div>

      {/* Closed answers stay in the page, so search engines can read them. */}
      <div className="mt-12 border-t">
        {faqItems.map((item) => (
          <details key={item.question} className="group border-b">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
              {item.question}
              <ChevronDown
                aria-hidden="true"
                className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180"
              />
            </summary>
            <p className="pb-5 leading-7 text-muted-foreground">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}
