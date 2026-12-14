import Link from 'next/link'
import { EPISODES, SERIES_HREF } from './baseline'
import styles from './Hub.module.css'

/** The ten Baseline Ready articles as an ordered reading path. */
export default function ReadingPath() {
  return (
    <div>
      <ol className={styles.path}>
        {EPISODES.map((e) => (
          <li key={e.slug} className={styles.pathRow}>
            <span className={styles.pathN} aria-hidden="true">{String(e.n).padStart(2, '0')}</span>
            <div className={styles.pathText}>
              <p className={styles.pathQ}>{e.question}</p>
              <Link href={`/blog/${e.slug}`} className={styles.pathLink}>
                <span className="fg-visually-hidden">Episode {e.n}: </span>{e.title}
              </Link>
            </div>
          </li>
        ))}
      </ol>
      <p className={styles.pathMore}>
        <Link href={SERIES_HREF} className="fg-arrow-link">The whole series, with your progress <span aria-hidden="true">→</span></Link>
      </p>
    </div>
  )
}
