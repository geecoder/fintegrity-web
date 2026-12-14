import Link from 'next/link'
import { BASELINE_READY, episodeLabel } from '@/lib/blog-series'
import { getNeighbours, getSeriesEpisodes } from '@/lib/blog-posts'
import styles from './SeriesNav.module.css'

/**
 * Replaces "Next week: …" at the foot of each episode: the next question,
 * linked when this deployment serves it. Episodes still awaiting review on a
 * production deployment are named but not linked.
 */
export default function SeriesNav({ episode }: { episode: number }) {
  const { next } = getNeighbours(episode)
  if (!next) {
    return (
      <nav className={styles.next} aria-label="Series navigation">
        <span className={styles.kicker}>{BASELINE_READY.name}</span>
        <Link href={BASELINE_READY.href} className={styles.nextLink}>
          All ten episodes <span aria-hidden="true">→</span>
        </Link>
      </nav>
    )
  }
  return (
    <nav className={styles.next} aria-label="Series navigation">
      <span className={styles.kicker}>
        Next in {BASELINE_READY.name}, {episodeLabel(next.episode!)}
      </span>
      {next.servable ? (
        <Link href={next.href} className={styles.nextLink}>
          {next.question} <span aria-hidden="true">→</span>
        </Link>
      ) : (
        <span className={styles.nextPending}>{next.question} <em>Coming soon</em></span>
      )}
    </nav>
  )
}

/** All ten episodes, current one marked. Shown after the article body. */
export function SeriesList({ current }: { current?: number }) {
  const eps = getSeriesEpisodes()
  return (
    <nav className={styles.list} aria-label={`${BASELINE_READY.name}: all episodes`}>
      <p className={styles.listHead}>
        <span className="fg-label">The series</span>
        <Link href={BASELINE_READY.href} className={styles.hubLink}>
          {BASELINE_READY.name} <span aria-hidden="true">→</span>
        </Link>
      </p>
      <ol className={styles.rows}>
        {eps.map((p) => {
          const isCurrent = p.episode === current
          return (
            <li key={p.slug} className={isCurrent ? styles.rowCurrent : styles.row}>
              <span className={`${styles.num} fg-num`}>{String(p.episode).padStart(2, '0')}</span>
              {p.servable && !isCurrent ? (
                <Link href={p.href} className={styles.q}>{p.question}</Link>
              ) : (
                <span className={styles.q} aria-current={isCurrent ? 'page' : undefined}>
                  {p.question}
                  {!p.servable && <em className={styles.soon}> Coming soon</em>}
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
