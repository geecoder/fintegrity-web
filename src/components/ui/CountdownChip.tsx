import Link from 'next/link'
import { BASELINE } from '@/lib/site'
import DaysLeft from './DaysLeft'
import styles from './CountdownChip.module.css'

/** "CBN BASELINE STANDARDS · 452 DAYS LEFT", computed on the server. */
export default function CountdownChip({ href = '/baseline-standards' }: { href?: string }) {
  return (
    <Link href={href} className={styles.chip}>
      <span className={styles.dot} aria-hidden="true" />
      <span>CBN Baseline Standards</span>
      <span aria-hidden="true" className={styles.sep}>·</span>
      <span><DaysLeft to={BASELINE.othersDeadline} /> days left</span>
    </Link>
  )
}
