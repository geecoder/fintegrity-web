import type { Metadata } from 'next'
import Link from 'next/link'
import BreadcrumbJsonLd from '@/components/json-ld/BreadcrumbJsonLd'
import Section from '@/components/ui/Section'
import Em from '@/components/ui/Em'
import ButtonLink from '@/components/ui/ButtonLink'
import TrackedLink from '@/components/analytics/TrackedLink'
import { API_DOCS_URL, SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/config'
import styles from './page.module.css'

const TITLE = 'Request Sandbox Access to the Decision API'
const DESCRIPTION = 'Get sandbox credentials for the Fintegrity decision API and send your first test transaction. One short form, then credentials by email.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/sandbox` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE], title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/sandbox` },
}

export default function SandboxPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Sandbox access', href: '/sandbox' }]} />
      <Section surface="ledger" className={styles.page}>
        <div className={styles.grid}>
          <div className={styles.copy}>
            <p className="fg-label">Sandbox access</p>
            <h1 className="fg-h1">Send a test transaction <Em>before the sales call.</Em></h1>
            <p className="fg-body">
              The sandbox is the decision API with test data: get a token, send a transaction, read the decision and the
              rules that produced it. Nothing touches real money or real customers.
            </p>
            <ol className={styles.steps}>
              <li><span className={styles.stepN}>01</span><span>Request credentials with the form.</span></li>
              <li><span className={styles.stepN}>02</span><span>Get a token from <code>POST /oauth/token</code>.</span></li>
              <li><span className={styles.stepN}>03</span><span>Send a transaction and read back one of four decisions: Clear, Flagged, Held for review or Blocked.</span></li>
            </ol>
            <p className="fg-body-sm">
              Read the{' '}
              <TrackedLink href={API_DOCS_URL} className="fg-link" target="_blank" rel="noopener noreferrer" event="Docs Link Clicked" eventProps={{ location: 'sandbox' }}>
                API documentation
              </TrackedLink>{' '}
              while you wait. Prefer to talk first? <Link href="/demo?intent=walkthrough" className="fg-link">Book a demo</Link>.
            </p>
          </div>
          <div className={`fg-surface-white ${styles.formPanel}`}>
            <h2 className="fg-h3">Request access</h2>
            <p className="fg-body">One short form. What happens next:</p>
            <ol className={styles.next}>
              <li>We review the request.</li>
              <li>We send sandbox credentials to your work email, with a link to the docs.</li>
              <li>You get a token and send your first test transaction.</li>
            </ol>
            <div><ButtonLink href="/demo?intent=sandbox" location="sandbox">Request sandbox access</ButtonLink></div>
          </div>
        </div>
      </Section>
    </>
  )
}
