import Link from 'next/link'
import styles from './product.module.css'

export interface Reading { href: string; title: string; kind: string }

/** Related Baseline Ready episodes plus the hub. A hairline list, not cards. */
export default function RelatedReading({ items }: { items: Reading[] }) {
  return (
    <>
    <h2 className="fg-visually-hidden">Related reading</h2>
    <ul className={styles.reading}>
      {items.map((r) => (
        <li key={r.href}>
          <Link href={r.href} className={styles.readingLink}>
            <span className="fg-label">{r.kind}</span>
            <span className={styles.readingTitle}>{r.title}</span>
            <span aria-hidden="true" className={styles.readingArrow}>→</span>
          </Link>
        </li>
      ))}
    </ul>
    </>
  )
}

export const READING = {
  realtime: { href: '/blog/real-time-vs-batch-transaction-monitoring', title: 'Real-time vs batch transaction monitoring: what “near real time” means in practice', kind: 'Episode 02' },
  kyc: { href: '/blog/kyc-collected-vs-kyc-enforced', title: 'KYC collected vs KYC enforced: wiring customer risk into every decision', kind: 'Episode 03' },
  alerts: { href: '/blog/alert-fatigue-control-failure', title: 'Alert fatigue is a control failure: how to measure and fix a noisy queue', kind: 'Episode 04' },
  failClosed: { href: '/blog/fail-open-or-fail-closed-aml', title: 'Fail open or fail closed: the AML design decision nobody writes down', kind: 'Episode 05' },
  rescreening: { href: '/blog/aml-rescreening-counterparties-decision-trail', title: 'Screening is not a one-time event: rescreening, counterparties and the decision trail', kind: 'Episode 06' },
  inside: { href: '/blog/inside-fintegrity-one-customer-onboarding-to-report', title: 'Inside Fintegrity: one customer, from onboarding to report', kind: 'Episode 09' },
  hub: { href: '/baseline-standards', title: 'The CBN Baseline Standards: dates, the eight areas and the checklist', kind: 'The hub' },
} satisfies Record<string, Reading>
