import NewsletterForm from './NewsletterForm'
import styles from './Subscribe.module.css'

/** The subscribe block: blog index and the foot of every article. */
export default function Subscribe({ location, compact = false }: { location: string; compact?: boolean }) {
  return (
    <div className={compact ? styles.compact : styles.wrap}>
      <div className={styles.copy}>
        <h2 className={compact ? 'fg-h3' : 'fg-h2'}>
          Compliance thinking, <em className="fg-em">not marketing email.</em>
        </h2>
        <p className="fg-body-sm">
          New regulatory breakdowns and technical guides as we publish them. No product announcements.
        </p>
      </div>
      <NewsletterForm location={location} />
    </div>
  )
}
