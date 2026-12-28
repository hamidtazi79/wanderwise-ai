import Link from 'next/link';
import { Mail } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { pageMetadata } from '@/lib/site';

const EMAIL = 'contact@wanderwise.uk';

export const metadata = pageMetadata({
  title: 'Contact Us',
  description:
    'Questions, feedback, or a problem with your account? Contact the Wanderwise AI team by email.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <div className="container mx-auto max-w-2xl px-4 py-16 text-center">
      <h1 className="font-headline text-4xl font-bold tracking-tight">
        Contact Wanderwise AI
      </h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Have a question, some feedback, or a problem with your account? Send us
        an email.
      </p>

      <Button asChild size="lg" className="mt-8 min-h-11">
        <a href={`mailto:${EMAIL}?subject=Wanderwise%20AI`}>
          <Mail className="h-4 w-4" />
          Email us
        </a>
      </Button>
      <p className="mt-4 select-all font-medium">{EMAIL}</p>

      <p className="mt-10 text-muted-foreground">
        You may find your answer sooner in our{' '}
        <Link href="/faq" className="text-primary underline">
          frequently asked questions
        </Link>
        .
      </p>
    </div>
  );
}
