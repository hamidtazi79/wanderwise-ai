import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Keeps the test site and other preview copies out of search results.
  async headers() {
    if (process.env.VERCEL_ENV !== 'preview') {
      return [];
    }

    return [
      {
        source: '/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
    ];
  },
  // Sign-up only works on the real address, so send visitors on Vercel's own
  // addresses to it. Preview copies of other branches are left alone.
  async redirects() {
    // This page had the same subject as the guide it now leads to.
    const always = [
      {
        source: '/blog/best-hotels-paris',
        destination: '/blog/best-hotels-in-paris',
        permanent: true,
      },
    ];

    if (process.env.VERCEL_ENV !== 'production') {
      return always;
    }

    return [
      ...always,
      {
        source: '/:path*',
        has: [{ type: 'host', value: '.*\\.vercel\\.app' }],
        destination: 'https://www.wanderwise.uk/:path*',
        permanent: false,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
