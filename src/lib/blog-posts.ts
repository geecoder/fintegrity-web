/**
 * Every blog post, old and new, as one list. Server only.
 *
 * Old posts: src/lib/blog.ts + src/content/blog/*.ts (block renderer).
 * New posts: content/blog/*.mdx (src/lib/mdx.ts), behind the publishing gate.
 * Everything here already respects the gate: on a production deployment,
 * regulatory posts awaiting review never appear.
 */
import { BLOG_POSTS, type BlogPost } from './blog'
import type { PostSummary } from './blog-types'
import { BASELINE_READY } from './blog-series'
import { getAllMdxPostsUnfiltered, getMdxPosts, isAwaitingReview, isServable, type MdxPost } from './mdx'
import { SITE_URL } from './config'

function fromLegacy(p: BlogPost): PostSummary {
  return {
    slug: p.slug,
    href: `/blog/${p.slug}`,
    title: p.title,
    description: p.description,
    category: p.category,
    publishedAt: p.publishedAt,
    readMinutes: parseInt(p.readTime, 10) || 5,
    kind: 'legacy',
    awaitingReview: false,
  }
}

export function fromMdx(p: MdxPost): PostSummary {
  return {
    slug: p.slug,
    href: `/blog/${p.slug}`,
    title: p.title,
    description: p.description,
    category: p.category,
    publishedAt: p.publishedAt,
    readMinutes: p.readMinutes,
    kind: 'mdx',
    series: p.series,
    episode: p.episode,
    question: p.question,
    emphasis: p.emphasis,
    tone: p.tone,
    awaitingReview: isAwaitingReview(p),
  }
}

/** All servable posts, newest first; series episodes in order within a date. */
export function getAllPosts(): PostSummary[] {
  const all = [...getMdxPosts().map(fromMdx), ...BLOG_POSTS.map(fromLegacy)]
  return all.sort((a, b) => {
    if (a.publishedAt !== b.publishedAt) return a.publishedAt < b.publishedAt ? 1 : -1
    return (a.episode ?? 99) - (b.episode ?? 99)
  })
}

export function getPostSummary(slug: string): PostSummary | undefined {
  return getAllPosts().find((p) => p.slug === slug)
}

/** All slugs this deployment serves, for generateStaticParams. */
export function getAllSlugs(): string[] {
  return getAllPosts().map((p) => p.slug)
}

/**
 * The ten series episodes, including those this deployment hides, so the hub
 * can show every row. `servable` says whether a link may be shown.
 */
export function getSeriesEpisodes(): (PostSummary & { servable: boolean })[] {
  return getAllMdxPostsUnfiltered()
    .filter((p) => p.series === BASELINE_READY.slug)
    .map((p) => ({ ...fromMdx(p), servable: isServable(p) }))
}

/**
 * Posts linked from `slug`: the front-matter `related` list (new posts) or
 * the new posts that name this old post in theirs (cross-links, brief 6.8),
 * then neighbours in the series, then the latest posts. Hidden posts never
 * appear.
 */
export function getRelatedPosts(slug: string, count = 3): PostSummary[] {
  const all = getAllPosts()
  const bySlug = new Map(all.map((p) => [p.slug, p]))
  const self = getMdxPosts().find((p) => p.slug === slug)
  const picked: string[] = []
  const add = (s: string) => {
    if (s !== slug && bySlug.has(s) && !picked.includes(s)) picked.push(s)
  }

  if (self) {
    self.related.forEach(add)
    if (self.episode) {
      const series = all.filter((p) => p.series === self.series && p.episode)
      series.filter((p) => p.episode === self.episode! + 1 || p.episode === self.episode! - 1).forEach((p) => add(p.slug))
    }
  } else {
    getCrossLinks(slug).forEach((p) => add(p.slug))
  }
  for (const p of all) {
    if (picked.length >= count) break
    add(p.slug)
  }
  return picked.slice(0, count).map((s) => bySlug.get(s)!)
}

/** New posts that cover the same ground as an old post (brief 6.8). */
export function getCrossLinks(legacySlug: string): PostSummary[] {
  return getMdxPosts()
    .filter((p) => p.related.includes(legacySlug))
    .map(fromMdx)
}

export function getNeighbours(episode: number): { prev?: PostSummary & { servable: boolean }; next?: PostSummary & { servable: boolean } } {
  const eps = getSeriesEpisodes()
  return { prev: eps.find((p) => p.episode === episode - 1), next: eps.find((p) => p.episode === episode + 1) }
}

/**
 * Sitemap rows for the blog: the index, the series hub and every servable
 * post, old and new. On a production deployment, posts awaiting compliance
 * review are left out. lastModified comes from the post, not the build time.
 */
export function getSitemapEntries(): { url: string; lastModified: string }[] {
  // noindex pages (awaiting review on a preview) stay out of the sitemap too.
  const posts = getAllPosts().filter((p) => !p.awaitingReview)
  const latest = posts.reduce((d, p) => (p.publishedAt > d ? p.publishedAt : d), '2026-01-01')
  const series = getSeriesEpisodes().filter((p) => p.servable && !p.awaitingReview)
  const seriesLatest = series.reduce((d, p) => (p.publishedAt > d ? p.publishedAt : d), '2026-12-14')
  return [
    { url: `${SITE_URL}/blog`, lastModified: latest },
    { url: `${SITE_URL}${BASELINE_READY.href}`, lastModified: seriesLatest },
    ...posts.map((p) => ({ url: `${SITE_URL}${p.href}`, lastModified: p.publishedAt })),
  ]
}
