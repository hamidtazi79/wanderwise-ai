import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { SITE_URL, pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Travel Guides & AI Trip Planning Tips',
  description:
    'City guides, sample itineraries, and practical trip planning tips for Paris, London, Rome, Kyoto, Lisbon, Cairo, Morocco, and more.',
  path: '/blog',
});

const blogPosts = [
  {
    id: 13,
    slug: '2-day-tangier-itinerary-medina-kasbah-and-coast',
    title: '2 Day Tangier Itinerary: Medina, Kasbah, and Coast',
    author: 'Wanderwise AI',
    date: 'December 28, 2026',
    imageId: 'blog-tangier',
    imageHint: 'tangier port',
    excerpt:
      'A 2 day Tangier itinerary with our own photos: the medina, the Kasbah, the cliff tombs and Cap Spartel, plus prices, ferries, trains and taxis.',
  },
  {
    id: 1,
    slug: 'top-10-hidden-gems-in-southeast-asia',
    title: '3 Hidden Gems in Southeast Asia',
    author: 'Wanderwise AI',
    date: 'June 1, 2024',
    imageId: 'blog-post-1',
    imageHint: 'tropical beach',
    excerpt:
      'Forget the crowded tourist traps. We’re taking you off the beaten path to discover the most breathtaking, undiscovered spots in Southeast Asia.',
  },
  {
    id: 2,
    slug: 'how-ai-is-revolutionizing-your-travel-planning',
    title: 'How AI is Revolutionizing Your Travel Planning',
    author: 'Wanderwise AI',
    date: 'May 25, 2024',
    imageId: 'blog-post-2',
    imageHint: 'travel planning',
    excerpt:
      'Curious about the magic behind your perfect itinerary? Dive into how Wanderwise AI uses cutting-edge technology to craft your dream vacation.',
  },
  {
    id: 3,
    slug: 'a-foodies-guide-to-street-food-in-mexico-city',
    title: "A Foodie's Guide to Street Food in Mexico City",
    author: 'Wanderwise AI',
    date: 'May 18, 2024',
    imageId: 'blog-post-3',
    imageHint: 'mexican food',
    excerpt:
      "From tacos al pastor to mouth-watering tamales, we've compiled the ultimate guide to eating your way through one of the world's great food capitals.",
  },
  {
    id: 4,
    slug: 'paris-france-the-ultimate-cultural-getaway',
    title: '3 Day Paris Itinerary: What to See, Book, and Skip',
    author: 'Wanderwise AI',
    date: 'June 15, 2024',
    updated: 'December 28, 2026',
    imageId: 'blog-post-4',
    imageHint: 'paris france',
    excerpt:
      'A 3 day Paris itinerary for first-time visitors: what to see each day, what to book, which museums close when, real costs and how to get around.',
  },
  {
    id: 5,
    slug: 'a-journey-through-time-in-rome-italy',
    title: 'First Time in Rome: What to See, Book, and Pay',
    author: 'Wanderwise AI',
    date: 'June 18, 2024',
    updated: 'December 28, 2026',
    imageId: 'blog-post-5',
    imageHint: 'rome italy',
    excerpt:
      'A first-time guide to Rome: the Colosseum, the Vatican, the Pantheon and the Trevi Fountain, with current ticket prices, closing days and booking tips.',
  },
  {
    id: 6,
    slug: 'kyoto-japan-a-serene-escape-into-tradition',
    title: 'First Time in Kyoto: Temples, Local Rules, and Costs',
    author: 'Wanderwise AI',
    date: 'June 21, 2024',
    updated: 'December 28, 2026',
    imageId: 'blog-post-6',
    imageHint: 'kyoto japan',
    excerpt:
      'A first-time guide to Kyoto: Fushimi Inari, Kinkaku-ji, Kiyomizu-dera and Gion, with ticket prices, new taxes and bus fares, and rules visitors should know.',
  },
  {
    id: 7,
    slug: 'lisbon-portugal-the-vibrant-coastal-capital',
    title: 'First Time in Lisbon: Sights, Trams, and What’s Closed',
    author: 'Wanderwise AI',
    date: 'June 24, 2024',
    updated: 'December 28, 2026',
    imageId: 'blog-post-7',
    imageHint: 'lisbon portugal',
    excerpt:
      'A first-time guide to Lisbon: Alfama, Belém, Tram 28 and Sintra, with current ticket prices, closing days and the lifts and funiculars that are not running.',
  },
  {
    id: 8,
    slug: 'cairo-egypt-gateway-to-ancient-wonders',
    title: 'First Time in Cairo: Pyramids, Museums, and Costs',
    author: 'Wanderwise AI',
    date: 'June 28, 2024',
    updated: 'December 28, 2026',
    imageId: 'blog-post-8',
    imageHint: 'cairo egypt',
    excerpt:
      'A first-time guide to Cairo: the new entrance to the Pyramids, the Grand Egyptian Museum, the royal mummies and old Cairo, with current ticket prices.',
  },
  {
    id: 9,
    slug: 'best-time-to-visit-morocco-weather-seasons-and-travel-tips',
    title: 'Best Time to Visit Morocco: Weather, Seasons, and Travel Tips',
    author: 'Wanderwise AI',
    date: 'April 4, 2026',
    imageId: 'blog-morocco',
    imageHint: 'morocco desert',
    excerpt:
      'Planning a trip to Morocco? Here is the best time to visit Morocco for cities, desert tours, beaches, and cultural travel, with practical seasonal tips.',
  },
  {
    id: 10,
    slug: '3-day-london-itinerary-what-to-see-eat-and-do',
    title: '3 Day London Itinerary: What to See, Eat, and Do',
    author: 'Wanderwise AI',
    date: 'April 4, 2026',
    updated: 'December 28, 2026',
    imageId: 'blog-london',
    imageHint: 'london city',
    excerpt:
      'A 3 day London itinerary for first-time visitors: what to see each day, what to book, real costs, how to get around and what to do if it rains.',
  },
  {
    id: 11,
    slug: 'how-to-plan-a-trip-with-ai-smarter-travel-planning-step-by-step',
    title: 'How to Plan a Trip with AI: Smarter Travel Planning Step by Step',
    author: 'Wanderwise AI',
    date: 'April 4, 2026',
    imageId: 'blog-post-2',
    imageHint: 'ai travel planning',
    excerpt:
      'Learn how to plan a trip with AI, from choosing a destination to building a personalized itinerary, saving research time, and refining your travel plan faster.',
  },
  {
    id: 12,
    slug: 'best-hotels-in-paris',
    title: 'Best Hotels in Paris: Where to Stay (Luxury, Budget & Central Areas)',
    author: 'Wanderwise AI',
    date: 'April 6, 2026',
    imageId: 'blog-post-4',
    imageHint: 'paris hotel',
    excerpt:
      'Discover the best hotels in Paris, from luxury stays near the Eiffel Tower to budget-friendly options in central neighborhoods.',
  },
];

export default function BlogPage() {
  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Wanderwise AI Blog',
    description:
      'Travel guides, destination inspiration, itinerary ideas, and AI trip planning tips from Wanderwise AI.',
    url: `${SITE_URL}/blog`,
    blogPost: blogPosts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: `${SITE_URL}/blog/${post.slug}`,
      datePublished: new Date(post.date).toISOString(),
      author: {
        '@type': 'Organization',
        name: post.author,
      },
      description: post.excerpt,
    })),
  };

  return (
    <div className="container mx-auto max-w-6xl py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />

      <div className="mx-auto max-w-3xl text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight">
          Travel Blog, Destination Guides & AI Trip Planning Tips
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Explore destination guides, travel inspiration, itinerary ideas, and
          practical trip planning advice from Wanderwise AI.
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-4xl space-y-4 text-sm leading-7 text-muted-foreground sm:text-base">
        <p>
          The Wanderwise AI blog is designed for travelers who want better ideas,
          smarter plans, and practical destination advice. Whether you are
          looking for city break inspiration, cultural travel guides, food
          recommendations, or help organizing a trip, our blog gives you a
          useful starting point.
        </p>
        <p>
          Alongside destination content, we also share insights into AI trip
          planning, itinerary building, and smarter ways to organize travel.
          You can use our articles for inspiration and then create your own plan
          with the{' '}
          <Link href="/itinerary-builder" className="font-medium hover:underline">
            AI itinerary builder
          </Link>{' '}
          or ask follow-up questions in the{' '}
          <Link href="/ai-chat" className="font-medium hover:underline">
            AI travel assistant
          </Link>
          .
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => {
          const postImage = PlaceHolderImages.find(
            (img) => img.id === post.imageId
          );

          return (
            <Card key={post.slug} className="flex flex-col">
              {postImage && (
                <Image
                  src={postImage.imageUrl}
                  alt={post.title}
                  data-ai-hint={post.imageHint}
                  width={600}
                  height={400}
                  className="rounded-t-lg object-cover"
                />
              )}

              <CardHeader>
                <CardTitle className="leading-snug">{post.title}</CardTitle>
                <CardDescription>{post.excerpt}</CardDescription>
              </CardHeader>

              <CardContent className="flex-1" />

              <CardFooter className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold">{post.author}</p>
                  <p className="text-sm text-muted-foreground">
                    {post.updated ? `Updated ${post.updated}` : post.date}
                  </p>
                </div>

                <Button asChild variant="link">
                  <Link href={`/blog/${post.slug}`}>Read More</Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      <div className="mt-16 rounded-2xl border p-8">
        <h2 className="text-2xl font-semibold">
          Ready to Build Your Own Trip Plan?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Use Wanderwise AI to generate a personalized itinerary, discover
          destinations, and organize your next trip faster.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/itinerary-builder"
            className="inline-flex items-center rounded-full bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            Open Itinerary Builder
          </Link>
          <Link
            href="/pricing"
            className="inline-flex items-center rounded-full border px-5 py-2.5 text-sm font-semibold transition hover:border-sky-500 hover:text-sky-500"
          >
            View Pricing
          </Link>
          <Link
            href="/"
            className="inline-flex items-center rounded-full border px-5 py-2.5 text-sm font-semibold transition hover:border-sky-500 hover:text-sky-500"
          >
            Back to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
