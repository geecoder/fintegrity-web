/** Shared blog types. Client-safe: no server imports here. */

export type BlogCategory = 'Compliance' | 'Product' | 'Regulation' | 'Engineering'

/** One row in any listing (index, related posts, series hub), old or new posts alike. */
export interface PostSummary {
  slug: string
  href: string
  title: string
  description: string
  category: BlogCategory
  publishedAt: string
  readMinutes: number
  kind: 'legacy' | 'mdx'
  series?: 'baseline-ready'
  episode?: number
  question?: string
  emphasis?: string
  tone?: 'navy' | 'light'
  /** Regulatory and not yet approved: shown on previews only, with a ribbon. */
  awaitingReview: boolean
}
