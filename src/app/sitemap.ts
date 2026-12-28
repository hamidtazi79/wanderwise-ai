import type { MetadataRoute } from 'next';

import { blogPosts } from '@/app/blog/[slug]/page';
import { destinations } from '@/lib/destinations';
import { SITE_URL } from '@/lib/site';

const PAGES = [
  '/',
  '/itinerary-builder',
  '/ai-chat',
  '/pricing',
  '/blog',
  '/faq',
  '/about',
  '/contact',
];

/** The pages Google should know about. Dates are only given when they are real. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...Object.keys(destinations).map((slug) => ({
      url: `${SITE_URL}/destinations/${slug}`,
    })),
    ...blogPosts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.updated ?? post.date),
    })),
  ];
}
