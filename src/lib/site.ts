import type { Metadata } from 'next';

/** The one address Google should show. The shorter address redirects here. */
export const SITE_URL = 'https://www.wanderwise.uk';
export const SITE_NAME = 'Wanderwise AI';

const SHARE_IMAGE = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Wanderwise AI, the AI travel planner',
};

/**
 * Search and sharing details for one page. Every public page needs its own
 * path here: without it, Google can take the page for a copy of another one.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  article,
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
  article?: { publishedTime: string };
}): Metadata {
  const images = [image ?? SHARE_IMAGE];
  const shared = {
    title,
    description,
    url: path,
    siteName: SITE_NAME,
    locale: 'en_GB',
    images,
  };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: article
      ? { ...shared, type: 'article', publishedTime: article.publishedTime }
      : { ...shared, type: 'website' },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}
