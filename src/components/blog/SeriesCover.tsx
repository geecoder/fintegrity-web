import type { ReactNode } from 'react'
import { BASELINE } from '@/lib/site'
import { BASELINE_READY, episodeLabel } from '@/lib/blog-series'
import { daysUntil, formatDate } from '@/components/ui/DaysLeft'
import styles from './SeriesCover.module.css'

interface SeriesCoverProps {
  episode: number
  title: string
  /** The phrase in the title set in italic emerald. */
  emphasis?: string
  question?: string
  tone?: 'navy' | 'light'
  /** h1 on the article page, h2/h3 in listings. */
  as?: 'h1' | 'h2' | 'h3'
  /** hero: the article header. card: index and hub tiles. */
  size?: 'hero' | 'card'
  /** Extra line under the figure block, e.g. the review ribbon. */
  children?: ReactNode
}

/** Splits the title around the emphasis phrase so it can be set in italic emerald. */
export function TitleWithEmphasis({ title, emphasis }: { title: string; emphasis?: string }) {
  const i = emphasis ? title.indexOf(emphasis) : -1
  if (!emphasis || i === -1) return <>{title}</>
  return (
    <>
      {title.slice(0, i)}
      <em className="fg-em">{emphasis}</em>
      {title.slice(i + emphasis.length)}
    </>
  )
}

/**
 * The Baseline Ready cover, ported from handoff/graphics-src/BlogHeader.dc.html:
 * series name and number, the title with one italic emerald phrase, the live
 * number of days to 10 March 2028 and the emerald bar. The ten-segment strip
 * fills to the episode number, as on the LinkedIn cards.
 */
export default function SeriesCover({
  episode, title, emphasis, question, tone = 'navy', as: Heading = 'h2', size = 'card', children,
}: SeriesCoverProps) {
  const days = daysUntil(BASELINE.othersDeadline)
  return (
    <div className={`${styles.cover} ${styles[size]} ${tone === 'navy' ? 'fg-surface-navy' : 'fg-surface-ledger'} ${styles[tone]}`}>
      <div className={styles.grid}>
        <div className={styles.left}>
          <p className={styles.series}>
            {BASELINE_READY.name}, {episodeLabel(episode)}
          </p>
          <div className={styles.titleBlock}>
            <Heading className={styles.title}>
              <TitleWithEmphasis title={title} emphasis={emphasis} />
            </Heading>
            {question && <p className={styles.question}>{question}</p>}
          </div>
        </div>
        <div className={styles.right}>
          <p className={styles.days}>
            <span className={`${styles.figure} fg-num`} data-days-left={BASELINE.othersDeadline}>
              {days.toLocaleString('en-GB')}
            </span>
            <span className={styles.unit}>{days === 1 ? 'day' : 'days'}</span>
          </p>
          <div className={styles.bar} aria-hidden="true" />
          <p className={styles.to}>to {formatDate(BASELINE.othersDeadline)}</p>
        </div>
      </div>
      <div className={styles.segments} aria-label={`Episode ${episode} of ${BASELINE_READY.episodes}`} role="img">
        {Array.from({ length: BASELINE_READY.episodes }, (_, i) => (
          <span key={i} className={i < episode ? styles.segOn : styles.seg} />
        ))}
      </div>
      {children}
    </div>
  )
}
