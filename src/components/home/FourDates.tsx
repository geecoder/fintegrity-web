import Link from 'next/link'
import { BASELINE } from '@/lib/site'
import { daysUntil, formatDate } from '@/components/ui/DaysLeft'
import PlayWhenVisible from '@/components/motion/PlayWhenVisible'
import styles from './FourDates.module.css'

const DAY = 86_400_000
const toUtc = (iso: string) => { const [y, m, d] = iso.split('-').map(Number); return Date.UTC(y, m - 1, d) }

/* NEEDS COMPLIANCE REVIEW: the four dates and what each one means, against the CBN text. */
const DATES = [
  { iso: BASELINE.issued, what: 'The Standards are issued', below: false, end: false },
  { iso: BASELINE.roadmapsDue, what: 'Implementation roadmaps due', below: true, end: false },
  { iso: BASELINE.banksDeadline, what: 'Deadline for banks', below: false, end: true },
  { iso: BASELINE.othersDeadline, what: 'Deadline for everyone else', below: true, end: true },
]

/**
 * The four dates on one proportional line, with a "today" marker computed on
 * the server. Routes that render it export `revalidate = 3600`.
 */
export default function FourDates() {
  const start = toUtc(BASELINE.issued)
  const span = toUtc(BASELINE.othersDeadline) - start
  const left = daysUntil(BASELINE.othersDeadline)
  const todayPos = Math.min(1, Math.max(0, (span - left * DAY) / span))
  const items = DATES.map((d) => ({ ...d, pos: (toUtc(d.iso) - start) / span, past: daysUntil(d.iso) === 0 }))
  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Lagos' })
  const ordered = [...items.filter((i) => i.pos <= todayPos), { today: true as const }, ...items.filter((i) => i.pos > todayPos)]

  return (
    <PlayWhenVisible className={styles.wrap}>
      <ol className={styles.track} aria-label="The four Baseline Standards dates and today">
        {ordered.map((item) =>
          'today' in item ? (
            <li key="today" className={styles.today} style={{ ['--pos' as string]: todayPos }}>
              <span className={styles.todayMark} aria-hidden="true" />
              <span className={styles.todayLabel}>
                <span className="fg-label">Today · {today}</span>
                <span className={styles.todayDays}><b className="fg-num">{left.toLocaleString('en-GB')}</b> days to {formatDate(BASELINE.othersDeadline)}</span>
              </span>
            </li>
          ) : (
            <li key={item.iso} className={[styles.date, item.past && styles.past, item.below && styles.below, item.end && styles.end].filter(Boolean).join(' ')} style={{ ['--pos' as string]: item.pos }}>
              <span className={styles.dot} aria-hidden="true" />
              <span className={styles.label}>
                <time dateTime={item.iso} className={styles.when}>{formatDate(item.iso)}</time>
                <span className={styles.what}>{item.what}</span>
              </span>
            </li>
          ),
        )}
      </ol>
      <p className={styles.after}>
        Fifteen months sit between the roadmap date and the first deadline. That is the window to choose, integrate, tune and test.{' '}
        <Link href="/baseline-standards" className="fg-link">The dates, the eight areas and the checklist</Link>
      </p>
    </PlayWhenVisible>
  )
}
