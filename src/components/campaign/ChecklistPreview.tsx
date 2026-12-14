import { CHECKLIST } from '@/components/hub/baseline'
import styles from './Campaign.module.css'

/** A glimpse of the checklist, after the checklist ad: five of the ten lines, two ticked. */
export default function ChecklistPreview({ count = 5 }: { count?: number }) {
  const items = CHECKLIST.slice(1, 1 + count)
  return (
    <figure className={styles.preview} aria-label="Preview of the Baseline Ready checklist">
      <p className={styles.previewTitle}>Are you <em>Baseline Ready?</em></p>
      <ul className={styles.previewList}>
        {items.map((c, i) => (
          <li key={c.short} className={styles.previewItem}>
            <span className={`${styles.box} ${i < 2 ? styles.boxOn : ''}`} aria-hidden="true" />
            <span>{c.short}</span>
          </li>
        ))}
      </ul>
      <figcaption className={styles.previewMore}>and {CHECKLIST.length - count} more</figcaption>
    </figure>
  )
}
