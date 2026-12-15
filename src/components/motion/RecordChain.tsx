'use client'

import { useLoopStep } from './useLoopStep'
import styles from './RecordChain.module.css'

const RECORDS = [
  { t: '14:02:11.204', event: 'payment.received', detail: 'TXN-48213 · ₦49,500', hash: '9f2c41', prev: '000000' },
  { t: '14:02:11.262', event: 'decision', detail: 'HELD_FOR_REVIEW · velocity.new_account_24h v14', hash: '4a7e0b', prev: '9f2c41' },
  { t: '14:03:40.018', event: 'review.assigned', detail: 'Analyst AO', hash: 'c1d093', prev: '4a7e0b' },
  { t: '14:09:52.771', event: 'review.released', detail: 'Note added · source of funds confirmed', hash: '7be3f6', prev: 'c1d093' },
  { t: '14:09:52.790', event: 'payment.released', detail: 'Money moves', hash: 'e58a2d', prev: '7be3f6' },
]
const LAST = RECORDS.length + 1 // one extra step for the seal

/**
 * Brief §4.6 "paper evidence": an append-only record chain. Entries arrive one
 * at a time, each carrying the hash of the one before; then the chain is sealed.
 * Server render and reduced motion show the sealed chain. Illustrative data.
 */
export default function RecordChain() {
  const [ref, step] = useLoopStep<HTMLDivElement>(LAST, (s) => (s === 0 ? 500 : s === LAST ? 3600 : 900))
  return (
    <figure className={styles.wrap}>
      <p className="fg-visually-hidden">
        Illustrative record chain: five entries for one held payment, from receipt to release, each linked to the one before it.
        Records are never edited; corrections are new entries.
      </p>
      <div ref={ref} className={styles.paper} aria-hidden="true">
        <div className={styles.head}>
          <span>Record chain · TXN-48213</span>
          <span className={styles.seal} data-on={step >= LAST || undefined}>Append-only · sealed</span>
        </div>
        <ol className={styles.list}>
          {RECORDS.map((r, n) => (
            <li key={r.hash} className={styles.rec} data-on={step > n || undefined}>
              <span className={styles.time}>{r.t}</span>
              <span className={styles.event}>{r.event}</span>
              <span className={styles.detail}>{r.detail}</span>
              <span className={styles.hashes}>
                <span className={styles.prev}>prev {r.prev}</span>
                <span className={styles.hash}>{r.hash}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className={styles.caption}>
        <span>Every change is a new entry</span>
        <span>Illustrative data</span>
      </figcaption>
    </figure>
  )
}
