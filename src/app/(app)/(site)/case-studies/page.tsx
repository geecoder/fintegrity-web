import type { Metadata } from 'next'
import Link from 'next/link'
import Section from '@/components/ui/Section'
import Em from '@/components/ui/Em'
import { SITE_URL } from '@/lib/config'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Illustrative examples',
  description: 'Illustrative examples of the compliance problems Fintegrity is built to solve. Typical institutions, not named customers.',
  alternates: { canonical: `${SITE_URL}/case-studies` },
  // Examples are illustrative, not customers: keep out of search and the sitemap.
  robots: { index: false, follow: true },
}

// Scenarios kept from the 2026 page. The figures on that page (latency, "same-day",
// counts) were illustrative numbers presented as outcomes, so they are removed;
// each example now states the problem and what changes, without invented results.
const EXAMPLES = [
  {
    kicker: 'Banking',
    title: 'A commercial bank running overnight monitoring',
    body: 'Transaction monitoring ran as an overnight batch job against a legacy core banking system. Suspicious activity was often identified two to three days after a transaction had settled, leaving the compliance team reconstructing intent after the fact instead of intervening in time.',
    changes: ['Each transaction is decided before it settles', 'The decision and the rules behind it are recorded at that moment', 'Reviews start from a case, not a spreadsheet'],
  },
  {
    kicker: 'Digital wallets',
    title: 'A consumer wallet with disconnected scripts',
    body: 'A fast-growing wallet was onboarding many new users a month, but its compliance stack was a set of disconnected scripts. There was no consistent tiering between BVN-verified and unverified users, and the team could not produce a clean audit trail when asked for one customer’s transaction history.',
    changes: ['KYC tiers enforced in the payment path', 'One customer record across onboarding and payments', 'A customer’s full history in one export'],
  },
  {
    kicker: 'Remittance',
    title: 'A remittance company keeping corridor risk in spreadsheets',
    body: 'The same transaction carried very different risk depending on the sending and receiving country. Corridor risk logic lived in spreadsheets that were updated by hand whenever a corridor’s profile changed, and updates lagged behind the change itself.',
    changes: ['Thresholds set per corridor, versioned', 'Sender and recipient screened together', 'One review queue across corridors'],
  },
]

export default function CaseStudiesPage() {
  return (
    <>
      <Section surface="ledger">
        <div className={styles.head}>
          <p className="fg-label">Illustrative examples</p>
          <h1 className="fg-h1">The problems we build for, <Em>illustrated.</Em></h1>
          <p className="fg-body">
            These describe typical institutions, not named customers. They are illustrative. When a Founding Partner agrees to a
            real story, it will replace them.
          </p>
        </div>
      </Section>
      <Section surface="white">
        <ol className={styles.list}>
          {EXAMPLES.map((e) => (
            <li key={e.title} className={styles.item}>
              <div>
                <p className={styles.kicker}>{e.kicker} · <span className="fg-illustrative" style={{ marginTop: 0 }}>Illustrative example</span></p>
                <h2 className={styles.title}>{e.title}</h2>
                <p className={styles.body}>{e.body}</p>
              </div>
              <div>
                <p className="fg-label">What changes</p>
                <ul className={styles.changes}>{e.changes.map((c) => <li key={c}>{c}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
        <p className={styles.foot}>
          Want to be the first real story? <Link className="fg-link" href="/demo?intent=partner">Apply for a Founding Partner seat</Link>.
        </p>
      </Section>
    </>
  )
}
