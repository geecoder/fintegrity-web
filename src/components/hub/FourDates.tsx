import { BASELINE } from '@/lib/site'
import { formatDate, daysUntil } from '@/components/ui/DaysLeft'
import PlayWhenVisible from '@/components/motion/PlayWhenVisible'
import styles from './Hub.module.css'

/** The four Baseline Standards dates as a vertical timeline. Server-rendered; past dates dim. */
export default function FourDates() {
  /* NEEDS COMPLIANCE REVIEW: all four dates and what each means (claims ledger 8.4) */
  const rows = [
    { date: BASELINE.issued, what: 'The Standards are issued', note: 'The CBN publishes the Baseline Standards for Automated AML Solutions.' },
    { date: BASELINE.roadmapsDue, what: 'Implementation roadmaps due', note: 'Institutions send the CBN their plan. This date has passed.' },
    { date: BASELINE.banksDeadline, what: 'Deadline for banks', note: 'Full compliance for deposit money banks, 18 months after issue.' },
    { date: BASELINE.othersDeadline, what: 'Deadline for everyone else', note: 'Full compliance for other financial institutions, 24 months after issue.' },
  ]
  return (
    <PlayWhenVisible as="ol" className={styles.dates}>
      {rows.map((r, i) => {
        const left = daysUntil(r.date)
        const past = left === 0
        const last = i === rows.length - 1
        return (
          <li key={r.date} className={`${styles.date} ${past ? styles.datePast : ''} ${last ? styles.dateFinal : ''}`} style={{ ['--i' as string]: i }}>
            <span className={styles.dateNode} aria-hidden="true" />
            <p className={styles.dateFigure}><time dateTime={r.date}>{formatDate(r.date)}</time></p>
            <p className={styles.dateWhat}>{r.what}</p>
            <p className={styles.dateNote}>
              {r.note}
              {!past && <> <span className="fg-num">{left.toLocaleString('en-GB')}</span> days from today.</>}
            </p>
          </li>
        )
      })}
    </PlayWhenVisible>
  )
}
