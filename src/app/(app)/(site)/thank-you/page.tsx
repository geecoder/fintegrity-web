import type { Metadata } from 'next'
import Link from 'next/link'
import Em from '@/components/ui/Em'
import BookingLink from '@/components/analytics/BookingLink'
import CheckConfirm from '@/components/campaign/CheckConfirm'
import { CONTACT_EMAIL, API_DOCS_URL } from '@/lib/config'
import { isIntent, type DemoIntent } from '@/components/demo/intents'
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

const COPY: Record<DemoIntent, { pre: string; em: string; body: string; booking: 'primary' | 'optional' }> = {
  walkthrough: { pre: 'Request received. ', em: 'Now pick a time.', body: 'Choose a slot that suits you and the call is booked.', booking: 'primary' },
  quote: { pre: 'Request received. ', em: 'Now pick a time.', body: 'A 30-minute call lets us get your quote right. Choose a slot that suits you.', booking: 'primary' },
  security: { pre: 'Request received. ', em: 'Now pick a time.', body: 'Choose a slot for the review call; bring your security reviewer.', booking: 'primary' },
  partner: { pre: 'Application received. ', em: 'Now pick a time.', body: 'Choose a slot for your fit call. A founder reads every application.', booking: 'primary' },
  sandbox: { pre: 'Request received. ', em: 'Credentials come by email.', body: 'We will send sandbox credentials to your work email, with a link to the docs. Want to talk it through as well? Pick a time.', booking: 'optional' },
  coverage: { pre: 'Request received. ', em: 'We will write back.', body: 'We will reply with the checks available in each of your countries. Want to talk it through as well? Pick a time.', booking: 'optional' },
}

export default async function ThankYouPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams
  const intent: DemoIntent = isIntent(sp.intent) ? sp.intent : 'walkthrough'
  const c = COPY[intent]
  return (
    <section className={`fg-surface-ledger ${styles.page}`}>
      <div className={`fg-container fg-container-narrow ${styles.inner}`}>
        <CheckConfirm />
        <h1 className="fg-h1">{c.pre}<Em>{c.em}</Em></h1>
        <p className="fg-body">
          {c.body} If none of the times work, write to{' '}
          <a className="fg-link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we will find one.
        </p>
        <div className="fg-btn-row">
          {intent === 'sandbox' && <a href={API_DOCS_URL} className="fg-btn fg-btn-primary">Read the API docs <span aria-hidden="true">→</span></a>}
          <BookingLink source={`thank-you-${intent}`} className={`fg-btn ${c.booking === 'primary' ? 'fg-btn-primary' : 'fg-btn-secondary'}`}>
            Pick a time {c.booking === 'primary' && <span aria-hidden="true">→</span>}
          </BookingLink>
          {intent !== 'sandbox' && <Link href="/" className="fg-btn fg-btn-secondary">Back to home</Link>}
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
