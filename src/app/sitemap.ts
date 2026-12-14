import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/config'
import { SEGMENTS } from '@/lib/site'
import { getSitemapEntries } from '@/lib/blog-posts'

// Real lastModified per page: change the date beside a page when its content
// changes. Never new Date() — that stamps every page on every build.
// Out of the sitemap on purpose (noindex): /case-studies, /partners, /thank-you,
// /cookie-settings, /styleguide, /baseline-ready/checklist, gated series posts.
const PAGES: { path: string; updated: string; priority: number; freq: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
  { path: '', updated: '2026-12-14', priority: 1, freq: 'weekly' },
  { path: '/baseline-standards', updated: '2026-12-14', priority: 0.95, freq: 'weekly' },
  { path: '/products/transaction-monitoring', updated: '2026-12-14', priority: 0.9, freq: 'monthly' },
  { path: '/products/transaction-monitoring/decision-api', updated: '2026-12-14', priority: 0.8, freq: 'monthly' },
  { path: '/products/aml-screening', updated: '2026-12-14', priority: 0.9, freq: 'monthly' },
  { path: '/products/verification', updated: '2026-12-14', priority: 0.9, freq: 'monthly' },
  { path: '/products/customer-lifecycle', updated: '2026-12-14', priority: 0.8, freq: 'monthly' },
  { path: '/solutions', updated: '2026-12-14', priority: 0.8, freq: 'monthly' },
  ...SEGMENTS.map((s) => ({ path: s.href, updated: '2026-12-14', priority: 0.75, freq: 'monthly' as const })),
  { path: '/baseline-ready', updated: '2026-12-14', priority: 0.85, freq: 'monthly' },
  { path: '/founding-partners', updated: '2026-12-14', priority: 0.8, freq: 'monthly' },
  { path: '/sandbox', updated: '2026-12-14', priority: 0.7, freq: 'monthly' },
  { path: '/about', updated: '2026-12-14', priority: 0.7, freq: 'monthly' },
  { path: '/security', updated: '2026-12-14', priority: 0.7, freq: 'monthly' },
  { path: '/pricing', updated: '2026-12-14', priority: 0.7, freq: 'monthly' },
  { path: '/demo', updated: '2026-12-14', priority: 0.8, freq: 'monthly' },
  { path: '/contact', updated: '2026-12-14', priority: 0.5, freq: 'yearly' },
  { path: '/privacy', updated: '2026-08-20', priority: 0.2, freq: 'yearly' },
  { path: '/terms', updated: '2026-08-20', priority: 0.2, freq: 'yearly' },
  { path: '/cookie-policy', updated: '2026-08-20', priority: 0.2, freq: 'yearly' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((p) => ({ url: `${SITE_URL}${p.path}`, lastModified: p.updated, changeFrequency: p.freq, priority: p.priority })),
    ...getSitemapEntries().map((e) => ({ url: e.url, lastModified: e.lastModified, changeFrequency: 'monthly' as const, priority: 0.7 })),
  ]
}
