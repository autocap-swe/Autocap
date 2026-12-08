import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
import { withSentryConfig } from '@sentry/nextjs';
import { securityHeaders } from './src/lib/security/headers';

const isDevelopment = process.env.NODE_ENV === 'development';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  images: {
    // Vercel image optimisation is over its plan quota (402 on new variants). Serve originals until the plan is sorted.
    unoptimized: true,
    remotePatterns: [
      ...(isDevelopment
        ? [{ protocol: 'http' as const, hostname: 'localhost', port: '1337', pathname: '/uploads/**' }]
        : []),
      {
        protocol: 'https',
        hostname: 'autocap-strapi.fra1.digitaloceanspaces.com',
      },
      {
        protocol: 'https',
        hostname: 'autocap-strapi.fra1.cdn.digitaloceanspaces.com',
      },
      {
        protocol: 'https',
        hostname: 'cms.autocapgroup.se',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders({ development: isDevelopment, sentryDsn: process.env.NEXT_PUBLIC_SENTRY_DSN }),
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/investors/case',
        destination: '/investors/why',
        permanent: true,
      },
    ];
  },
};

export default withSentryConfig(withNextIntl(nextConfig), {
  // For all available options, see:
  // https://www.npmjs.com/package/@sentry/webpack-plugin#options

  org: 'autocap-group',

  project: 'autocap-web',

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,

  // Uncomment to route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
  // This can increase your server load as well as your hosting bill.
  // Note: Check that the configured route will not match with your Next.js middleware, otherwise reporting of client-
  // side errors will fail.
  // tunnelRoute: "/monitoring",

  webpack: {
    // Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
    // See the following for more information:
    // https://docs.sentry.io/product/crons/
    // https://vercel.com/docs/cron-jobs
    automaticVercelMonitors: true,

    // Tree-shaking options for reducing bundle size
    treeshake: {
      // Automatically tree-shake Sentry logger statements to reduce bundle size
      removeDebugLogging: true,
    },
  },
});
