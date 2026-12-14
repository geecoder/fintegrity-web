import Link from 'next/link'
import { BASELINE } from '@/lib/site'
import { daysUntil } from './DaysLeft'
import styles from './CountdownChip.module.css'

/** "CBN BASELINE STANDARDS · 452 DAYS LEFT", computed on the server. */
export default function CountdownChip({ href = '/baseline-standards' }: { href?: string }) {
  const n = daysUntil(BASELINE.othersDeadline)
  return (
    <Link href={href} className={styles.chip}>
      <span className={styles.dot} aria-hidden="true" />
      <span>CBN Baseline Standards</span>
      <span aria-hidden="true" className={styles.sep}>·</span>
      <span className="fg-num">{n.toLocaleString('en-GB')} days left</span>
    </Link>
  )
}
