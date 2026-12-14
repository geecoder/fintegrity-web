import type { Metadata } from 'next'
import Link from 'next/link'
import Em from '@/components/ui/Em'
import Confirm from '@/components/ui/Confirm'
import BookingLink from '@/components/analytics/BookingLink'
import CheckConfirm from '@/components/campaign/CheckConfirm'
import { CONTACT_EMAIL } from '@/lib/config'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Request received',
  robots: { index: false, follow: false },
}

const NEXT = [
  { href: '/baseline-standards', label: 'The CBN Baseline Standards: dates and the eight areas' },
  { href: '/products/transaction-monitoring', label: 'How transaction monitoring decides before money moves' },
  { href: '/security', label: 'Security at Fintegrity' },
]

export default function ThankYouPage() {
  return (
    <section className={`fg-surface-ledger ${styles.page}`}>
      <div className={`fg-container fg-container-narrow ${styles.inner}`}>
        <CheckConfirm />
        <h1 className="fg-h1">Request received. <Em>Now pick a time.</Em></h1>
        <p className="fg-body">
          Choose a slot that suits you and the call is booked. If none of the times work, write to{' '}
          <a className="fg-link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we will find one. We reply to every request within <Confirm>response time (D7)</Confirm>.
        </p>
        <div className="fg-btn-row">
          <BookingLink source="thank-you-page" className="fg-btn fg-btn-primary">
            Pick a time <span aria-hidden="true">→</span>
          </BookingLink>
          <Link href="/" className="fg-btn fg-btn-secondary">Back to home</Link>
        </div>
        <p className="fg-caption">The calendar opens in a new tab.</p>

        <div className={styles.next}>
          <p className="fg-label">While you wait</p>
          <ul>
            {NEXT.map((n) => (
              <li key={n.href}><Link href={n.href} className="fg-arrow-link">{n.label} <span aria-hidden="true">→</span></Link></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
