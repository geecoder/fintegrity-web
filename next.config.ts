import type { NextConfig } from 'next'

const config: NextConfig = {
  trailingSlash: false,

  // PostHog's project key is set in Vercel as NEXT_POSTHOG_KEY. It is a public, browser-side key,
  // so it is inlined into the client bundle at build time.
  env: { NEXT_POSTHOG_KEY: process.env.NEXT_POSTHOG_KEY ?? process.env.NEXT_PUBLIC_POSTHOG_KEY ?? '' },

  // Inline CSS into the HTML so first paint is not blocked on stylesheet requests (mobile LCP).
  experimental: { inlineCss: true },

  // Blog routes read MDX and OG fonts from disk at request time; make sure
  // Vercel's file trace ships them.
  outputFileTracingRoot: __dirname,
  outputFileTracingIncludes: {
    '/blog/**': ['./content/blog/**/*', './src/components/blog/og-fonts/*'],
    '/**/opengraph-image': ['./src/components/blog/og-fonts/*'],
    '/opengraph-image': ['./src/components/blog/og-fonts/*'],
    '/og/**': ['./src/components/blog/og-fonts/*'],
  },

  // PostHog through our own domain (EU region), so ad blockers do not drop events.
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      { source: '/ingest/static/:path*', destination: 'https://eu-assets.i.posthog.com/static/:path*' },
      { source: '/ingest/array/:path*', destination: 'https://eu-assets.i.posthog.com/array/:path*' },
      { source: '/ingest/:path*', destination: 'https://eu.i.posthog.com/:path*' },
    ]
  },

  async redirects() {
    return [
      // skipTrailingSlashRedirect (for PostHog) turns off the built-in redirect; keep it for pages.
      { source: '/:path((?!ingest(?:/|$)).+)/', destination: '/:path', permanent: true },
      {
        source: '/:path*',
        has: [{ type: 'host', value: '^getfintegrity\\.com$' }],
        destination: 'https://www.getfintegrity.com/:path*',
        permanent: true,
      },

      // ── 2026 redesign — old IA to new IA ──────────────────────────────────
      // Transaction Monitoring's four capabilities move from top-level routes
      // to sections of a single product page (see CLAUDE-CODE-BRIEF.md §1, §6).
      { source: '/book-a-demo', destination: '/demo', permanent: true },
      { source: '/transaction-monitoring', destination: '/products/transaction-monitoring', permanent: true },
      { source: '/case-management', destination: '/products/transaction-monitoring#cases', permanent: true },
      { source: '/rules-engine', destination: '/products/transaction-monitoring#rules', permanent: true },
      { source: '/audit-trail-and-reporting', destination: '/products/transaction-monitoring#evidence', permanent: true },
      { source: '/compliance-decisioning-api', destination: '/products/transaction-monitoring#decision-api', permanent: true },
      // The Decision API now lives as a section of the transaction monitoring page.
      { source: '/products/transaction-monitoring/decision-api', destination: '/products/transaction-monitoring#decision-api', permanent: true },
      { source: '/transaction-screening', destination: '/products/aml-screening', permanent: true },
      { source: '/fraud-monitoring', destination: '/products/transaction-monitoring', permanent: true },
      { source: '/customer-risk-profiling', destination: '/products/customer-lifecycle', permanent: true },
      { source: '/developer-api', destination: 'https://api.dev.getfintegrity.com/docs', permanent: true },
      { source: '/resources', destination: '/blog', permanent: true },

      // Segment pages are real pages again; only retired slugs redirect.
      { source: '/solutions/embedded-finance', destination: '/solutions', permanent: true },
      { source: '/solutions/microfinance-banks', destination: '/solutions/banks', permanent: true },

      // 2027 rebuild
      { source: '/products/payment-screening', destination: '/products/aml-screening', permanent: true },
      { source: '/screening', destination: '/products/aml-screening', permanent: true },
      { source: '/kyc', destination: '/products/verification', permanent: true },
      // The Baseline Ready checklist (landing page, printable page and PDF) was removed in December 2026.
      { source: '/checklist', destination: '/baseline-standards', permanent: true },
      { source: '/baseline-ready', destination: '/baseline-standards', permanent: true },
      { source: '/baseline-ready/checklist', destination: '/baseline-standards', permanent: true },
      { source: '/downloads/baseline-ready-checklist.pdf', destination: '/baseline-standards', permanent: true },
      { source: '/baseline-ready-series', destination: '/blog/series/baseline-ready', permanent: true },
      { source: '/cbn-baseline-standards', destination: '/baseline-standards', permanent: true },
    ]
  },

  async headers() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: '.*\\.vercel\\.app' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ]
  },
}

export default config