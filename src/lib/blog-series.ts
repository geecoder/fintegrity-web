/**
 * The Baseline Ready series: names, the promise and the social calendar the
 * episode cards were drawn for. Article text lives in content/blog/*.mdx.
 */

export const BASELINE_READY = {
  slug: 'baseline-ready',
  name: 'Baseline Ready',
  href: '/blog/series/baseline-ready',
  episodes: 10,
  promise: '10 weeks, 10 questions your AML system must answer before the deadline.',
} as const

export type SeriesSlug = typeof BASELINE_READY.slug

/**
 * The LinkedIn card for each episode (public/blog/baseline-ready/cards/epNN.png)
 * shows the day count for its scheduled social date, not today's figure.
 * From handoff/content/series-plan-and-ads.md, "Episode calendar".
 */
export const EPISODE_CARDS: Record<number, { socialDate: string; cardDays: number }> = {
  1: { socialDate: '2027-01-06', cardDays: 429 },
  2: { socialDate: '2027-01-13', cardDays: 422 },
  3: { socialDate: '2027-01-20', cardDays: 415 },
  4: { socialDate: '2027-01-27', cardDays: 408 },
  5: { socialDate: '2027-02-03', cardDays: 401 },
  6: { socialDate: '2027-02-10', cardDays: 394 },
  7: { socialDate: '2027-02-17', cardDays: 387 },
  8: { socialDate: '2027-02-24', cardDays: 380 },
  9: { socialDate: '2027-03-03', cardDays: 373 },
  10: { socialDate: '2027-03-10', cardDays: 366 },
}

export function episodeLabel(n: number): string {
  return `No. ${String(n).padStart(2, '0')}`
}
