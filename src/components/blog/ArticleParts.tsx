import Image from 'next/image'
import Link from 'next/link'
import { FOUNDERS } from '@/lib/site'
import { SITE_URL } from '@/lib/config'
import { formatDate } from '@/lib/blog'
import { EPISODE_CARDS, episodeLabel } from '@/lib/blog-series'
import { formatDate as formatLongDate } from '@/components/ui/DaysLeft'
import type { PostSummary } from '@/lib/blog-types'
import styles from './ArticleParts.module.css'

/** Shown on preview deployments above a regulatory article that compliance has not approved. */
export function ReviewRibbon() {
  return (
    <div className={styles.ribbon} role="note">
      <span className={styles.ribbonDot} aria-hidden="true" />
      <strong>Awaiting compliance review.</strong>
      <span>This article is visible on previews only and is hidden from search engines and from the live site until approved.</span>
    </div>
  )
}

export function getAuthor(slug: string) {
  return FOUNDERS.find((f) => f.slug === slug)
}

/** Named author, optional reviewer, date and reading time. */
export function Byline({
  author, reviewedBy, publishedAt, readMinutes,
}: { author?: string; reviewedBy?: string; publishedAt: string; readMinutes: number }) {
  const a = author ? getAuthor(author) : undefined
  const r = reviewedBy ? getAuthor(reviewedBy) : undefined
  return (
    <div className={styles.byline}>
      <span className={styles.monogram} aria-hidden="true">{a ? a.initials : 'F'}</span>
      <span className={styles.bylineText}>
        <span className={styles.name}>
          {a ? (
            <>
              {a.name}
              <span className={styles.role}>, {a.role}</span>
            </>
          ) : (
            'Fintegrity Team'
          )}
        </span>
        <span className={styles.meta}>
          <time dateTime={publishedAt} className="fg-num">{formatDate(publishedAt)}</time>
          <span aria-hidden="true"> · </span>
          <span>{readMinutes} min read</span>
          {r && (
            <>
              <span aria-hidden="true"> · </span>
              <span>Reviewed by {r.name}</span>
            </>
          )}
        </span>
      </span>
    </div>
  )
}

/** "Save the card": the 4:5 LinkedIn card for the episode. */
export function SaveTheCard({ episode }: { episode: number }) {
  const ep = `ep${String(episode).padStart(2, '0')}`
  const info = EPISODE_CARDS[episode]
  return (
    <section className={styles.card} aria-labelledby={`save-${ep}`}>
      <div className={styles.cardImage}>
        <Image
          src={`/blog/baseline-ready/cards/${ep}.webp`}
          alt={`The Baseline Ready ${episodeLabel(episode)} card, as posted on LinkedIn.`}
          width={1080}
          height={1350}
          sizes="200px"
          unoptimized
        />
      </div>
      <div className={styles.cardText}>
        <h2 id={`save-${ep}`} className="fg-h3">Save the card</h2>
        <p className="fg-body-sm">
          The question from this episode on one card, sized for LinkedIn (1080 by 1350). Share it with your team.
        </p>
        {info && (
          <p className="fg-caption">
            The card shows {info.cardDays} days, the count on its scheduled social date of {formatLongDate(info.socialDate)}.
            The figure on this page is today&rsquo;s.
          </p>
        )}
        <p className={styles.cardLinks}>
          <a href={`/blog/baseline-ready/cards/${ep}.png`} download className="fg-arrow-link">
            Download PNG <span aria-hidden="true">↓</span>
          </a>
          <a href={`/blog/baseline-ready/cards/${ep}.webp`} download className="fg-arrow-link">
            WebP <span aria-hidden="true">↓</span>
          </a>
        </p>
      </div>
    </section>
  )
}

/** Keep reading: hairline rows, not cards. */
export function RelatedPosts({ posts }: { posts: PostSummary[] }) {
  if (!posts.length) return null
  return (
    <section className={styles.related} aria-labelledby="related-heading">
      <h2 id="related-heading" className="fg-label">Keep reading</h2>
      <ul className={styles.relatedList}>
        {posts.map((p) => (
          <li key={p.slug}>
            <Link href={p.href} className={styles.relatedRow}>
              <span className={styles.relatedMeta}>
                {p.series && p.episode ? `Baseline Ready, ${episodeLabel(p.episode)}` : p.category}
              </span>
              <span className={styles.relatedTitle}>{p.title}</span>
              <span className={styles.relatedArrow} aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** "Also in Baseline Ready" on old posts that overlap a series episode (brief 6.8). */
export function CrossLinks({ posts }: { posts: PostSummary[] }) {
  if (!posts.length) return null
  return (
    <aside className={styles.cross} aria-label="Related Baseline Ready episodes">
      <p className="fg-label">Updated for the CBN Baseline Standards</p>
      {posts.map((p) => (
        <Link key={p.slug} href={p.href} className={styles.crossLink}>
          Baseline Ready, {episodeLabel(p.episode ?? 0)}: {p.title} <span aria-hidden="true">→</span>
        </Link>
      ))}
    </aside>
  )
}

interface JsonLdProps {
  slug: string
  title: string
  description: string
  publishedAt: string
  updatedAt?: string
  category: string
  author?: string
  image?: string
  series?: string
}

/** BlogPosting with a Person author for named authors (Organization for older team posts). */
export function PostJsonLd({ slug, title, description, publishedAt, updatedAt, category, author, image, series }: JsonLdProps) {
  const a = author ? getAuthor(author) : undefined
  const url = `${SITE_URL}/blog/${slug}`
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    mainEntityOfPage: url,
    url,
    headline: title,
    description,
    datePublished: publishedAt,
    dateModified: updatedAt ?? publishedAt,
    articleSection: category,
    ...(image ? { image } : {}),
    ...(series ? { isPartOf: { '@type': 'CreativeWorkSeries', name: series, url: `${SITE_URL}/blog/series/baseline-ready` } } : {}),
    author: a
      ? { '@type': 'Person', name: a.name, jobTitle: a.role, worksFor: { '@id': `${SITE_URL}/#organization` } }
      : { '@type': 'Organization', name: 'Fintegrity Team', '@id': `${SITE_URL}/#organization` },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Fintegrity Technologies Limited',
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/brand/wordmark-color.svg` },
    },
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}
