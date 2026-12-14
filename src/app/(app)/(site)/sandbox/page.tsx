import type { Metadata } from 'next'
import Link from 'next/link'
import BreadcrumbJsonLd from '@/components/json-ld/BreadcrumbJsonLd'
import Section from '@/components/ui/Section'
import Em from '@/components/ui/Em'
import Confirm from '@/components/ui/Confirm'
import LeadForm, { type LeadField } from '@/components/forms/LeadForm'
import CheckConfirm from '@/components/campaign/CheckConfirm'
import TrackedLink from '@/components/analytics/TrackedLink'
import { API_DOCS_URL, SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/config'
import styles from './page.module.css'

const TITLE = 'Request Sandbox Access to the Decision API'
const DESCRIPTION = 'Get sandbox credentials for the Fintegrity decision API and send your first test transaction. Three fields: work email, company, role.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/sandbox` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE], title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/sandbox` },
}

const FIELDS: LeadField[] = [
  { name: 'email', label: 'Work email', type: 'email', autoComplete: 'email', required: true },
  { name: 'company', label: 'Company', autoComplete: 'organization', required: true },
  {
    name: 'role', label: 'Role', type: 'select', required: true,
    options: ['Engineer', 'Engineering lead or CTO', 'Product', 'Compliance', 'Founder or executive', 'Other'],
  },
]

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
              <li><span className={styles.stepN}>03</span><span>Send a transaction to <code>POST /v1/transactions</code> and read back <code>CLEAR</code>, <code>FLAGGED</code>, <code>HELD_FOR_REVIEW</code> or <code>BLOCKED</code>.</span></li>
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
            <LeadForm
              form="sandbox"
              fields={FIELDS}
              submitLabel="Request sandbox access"
              event="Sandbox Request Submitted"
              location="sandbox"
              success={
                <div className={styles.success}>
                  <CheckConfirm />
                  <p className="fg-h3">Request received.</p>
                  <p className="fg-body">What happens next:</p>
                  <ol className={styles.next}>
                    <li>We review the request.</li>
                    <li>We send sandbox credentials to your work email, with a link to the docs.</li>
                    <li>You get a token and send your first test transaction.</li>
                  </ol>
                  <p className="fg-body-sm">Expected time to credentials: <Confirm>sandbox response time</Confirm></p>
                </div>
              }
            />
          </div>
        </div>
      </Section>
    </>
  )
}
