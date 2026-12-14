import type { Metadata } from 'next'
import { DEFAULT_OG_IMAGE } from '@/lib/config'
import Link from 'next/link'
import { getAllPosts, getSeriesEpisodes } from '@/lib/blog-posts'
import { BASELINE_READY } from '@/lib/blog-series'
import { BASELINE } from '@/lib/site'
import BreadcrumbJsonLd from '@/components/json-ld/BreadcrumbJsonLd'
import DaysLeft, { formatDate } from '@/components/ui/DaysLeft'
import Em from '@/components/ui/Em'
import BlogIndexFilter from '@/components/blog/BlogIndexFilter'
import SeriesCover from '@/components/blog/SeriesCover'
import Subscribe from '@/components/blog/Subscribe'
import styles from './page.module.css'

// Series cards carry the live day count.
export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Blog: AML compliance for Nigerian fintechs',
  description:
    'Regulatory breakdowns, technical guides and the Baseline Ready series from Fintegrity, written for compliance teams and fintech founders in Nigeria.',
  alternates: { canonical: 'https://www.getfintegrity.com/blog' },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: 'The Fintegrity blog',
    description: 'Regulatory breakdowns, technical guides and the Baseline Ready series, written for compliance teams in Nigeria.',
    url: 'https://www.getfintegrity.com/blog',
  },
}

export default function BlogIndexPage() {
  const posts = getAllPosts()
  const episodes = getSeriesEpisodes().filter((p) => p.servable)

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Blog', href: '/blog' }]} />

      <section className={`fg-surface-ledger ${styles.hero}`}>
        <div className={`fg-container ${styles.heroGrid}`}>
          <h1 className="fg-h1">
            Compliance intelligence for <Em>African fintechs</Em>
          </h1>
          <p className="fg-body">
            Technical guides, regulatory breakdowns and product thinking from the Fintegrity team. Written for
            compliance engineers and fintech founders building in Nigeria.
          </p>
        </div>
      </section>

      <section className={`fg-surface-navy fg-texture-dots fg-regmarks ${styles.series}`} aria-labelledby="series-heading">
        <div className="fg-container">
          <div className={styles.seriesHead}>
            <div className={styles.seriesCopy}>
              <p className="fg-label">The series · {BASELINE_READY.name}</p>
              <h2 id="series-heading" className="fg-h2">
                10 weeks, 10 questions your AML system must answer <Em>before the deadline.</Em>
              </h2>
            </div>
            <div className={styles.seriesSide}>
              <p className={styles.count}>
                <span className={styles.countFigure}>
                  <DaysLeft to={BASELINE.othersDeadline} />
                </span>
                <span className={styles.countText}>
                  days to {formatDate(BASELINE.othersDeadline)}, the deadline for non-bank institutions
                  {/* NEEDS COMPLIANCE REVIEW: deadline date */}
                </span>
              </p>
              <Link href={BASELINE_READY.href} className="fg-btn fg-btn-primary">
                See all ten <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {episodes.length > 0 && (
            <div className={styles.rail} role="region" aria-label="Baseline Ready episodes" tabIndex={0}>
              <ol className={styles.railList}>
                {episodes.map((p) => (
                  <li key={p.slug} className={styles.railItem}>
                    <Link href={p.href} className={styles.railLink}>
                      <SeriesCover
                        as="h3"
                        size="card"
                        episode={p.episode!}
                        title={p.title}
                        emphasis={p.emphasis}
                        tone={p.tone}
                      />
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </section>

      <section className={`fg-surface-ledger fg-section-sm`} aria-labelledby="all-posts">
        <div className="fg-container">
          <h2 id="all-posts" className={`fg-h3 ${styles.allHead}`}>All posts</h2>
          <BlogIndexFilter posts={posts} />
        </div>
      </section>

      <section className="fg-surface-white fg-section-sm">
        <div className="fg-container">
          <Subscribe location="blog-index" />
        </div>
      </section>
    </>
  )
}
