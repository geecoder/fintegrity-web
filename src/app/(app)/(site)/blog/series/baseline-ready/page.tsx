import type { Metadata } from 'next'
import Link from 'next/link'
import { getSeriesEpisodes } from '@/lib/blog-posts'
import { BASELINE_READY, episodeLabel } from '@/lib/blog-series'
import { BASELINE } from '@/lib/site'
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/config'
import BreadcrumbJsonLd from '@/components/json-ld/BreadcrumbJsonLd'
import DaysLeft, { formatDate } from '@/components/ui/DaysLeft'
import Em from '@/components/ui/Em'
import { SectionIndex } from '@/components/ui/Section'
import styles from './page.module.css'

// The countdown is live.
export const revalidate = 3600

const PAGE_URL = `${SITE_URL}${BASELINE_READY.href}`

export const metadata: Metadata = {
  title: 'Baseline Ready: 10 questions before the AML deadline',
  description:
    'A ten-part series on the CBN Baseline Standards for automated AML: one question an examiner could ask, a plain answer and a self-test.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: 'Baseline Ready: 10 questions before the AML deadline',
    description: '10 weeks, 10 questions your AML system must answer before the deadline.',
    url: PAGE_URL,
  },
}

export default function BaselineReadyHubPage() {
  const episodes = getSeriesEpisodes()
  const published = episodes.filter((p) => p.servable && !p.awaitingReview).length
  const inReview = episodes.filter((p) => p.awaitingReview).length

  const statusOf = (p: (typeof episodes)[number]) =>
    !p.awaitingReview ? 'Published' : p.servable ? 'Awaiting compliance review' : 'Coming soon'

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Blog', href: '/blog' },
          { name: BASELINE_READY.name, href: BASELINE_READY.href },
        ]}
      />

      <section className={`fg-surface-navy fg-texture-dots fg-regmarks ${styles.hero}`}>
        <div className={`fg-container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <nav aria-label="Breadcrumb" className={styles.crumbs}>
              <Link href="/blog">Blog</Link>
              <span aria-hidden="true">/</span>
              <span>The series</span>
            </nav>
            <p className={styles.seriesName}>{BASELINE_READY.name}</p>
            <h1 className="fg-h1">
              10 weeks, 10 questions your AML system must answer <Em>before the deadline.</Em>
            </h1>
            <p className="fg-body">
              Each episode takes one question a CBN examiner or sponsor bank could ask about your AML system, answers it
              plainly, and ends with a self-test.
            </p>
          </div>
          <div className={styles.countdown}>
            {/* NEEDS COMPLIANCE REVIEW: deadlines 10 March 2028 and 10 September 2027 */}
            <p className={styles.days}>
              <span className={styles.daysFigure}>
                <DaysLeft to={BASELINE.othersDeadline} />
              </span>
              <span className={styles.daysUnit}>days</span>
            </p>
            <div className={styles.bar} aria-hidden="true" />
            <p className={styles.daysTo}>to {formatDate(BASELINE.othersDeadline)}, for non-bank institutions</p>
            <p className={styles.banks}>
              Banks: <DaysLeft to={BASELINE.banksDeadline} unit /> to {formatDate(BASELINE.banksDeadline)}
            </p>
          </div>
        </div>
      </section>

      <section className="fg-surface-ledger fg-section" aria-labelledby="episodes-heading">
        <div className="fg-container">
          <SectionIndex index="01" label="The ten questions" />
          <div className={styles.progressHead}>
            <h2 id="episodes-heading" className="fg-h2">
              One question <Em>a week</Em>
            </h2>
            <p className={styles.progressText}>
              <span className="fg-num">{published}</span> of 10 published
              {inReview > 0 && (
                <>
                  {' · '}
                  <span className="fg-num">{inReview}</span> awaiting compliance review
                </>
              )}
            </p>
          </div>
          <div className={styles.progress} role="img" aria-label={`${published} of 10 episodes published`}>
            {episodes.map((p) => (
              <span
                key={p.slug}
                className={!p.awaitingReview ? styles.segDone : p.servable ? styles.segReview : styles.seg}
              />
            ))}
          </div>

          <ol className={styles.rows}>
            {episodes.map((p) => {
              const status = statusOf(p)
              const inner = (
                <>
                  <span className={`${styles.num} fg-num`}>{String(p.episode).padStart(2, '0')}</span>
                  <span className={styles.main}>
                    <span className={styles.question}>{p.question}</span>
                    {p.servable && <span className={styles.title}>{p.title}</span>}
                  </span>
                  <span className={status === 'Published' ? styles.statusDone : styles.status}>{status}</span>
                </>
              )
              return (
                <li key={p.slug}>
                  {p.servable ? (
                    <Link href={p.href} className={styles.row} aria-label={`${episodeLabel(p.episode!)}: ${p.question} (${status})`}>
                      {inner}
                    </Link>
                  ) : (
                    <div className={styles.row}>{inner}</div>
                  )}
                </li>
              )
            })}
          </ol>
        </div>
      </section>

    </>
  )
}
