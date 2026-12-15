import type { Metadata } from 'next'
import BreadcrumbJsonLd from '@/components/json-ld/BreadcrumbJsonLd'
import TrackOnMount from '@/components/analytics/TrackOnMount'
import Section from '@/components/ui/Section'
import Em from '@/components/ui/Em'
import ButtonLink from '@/components/ui/ButtonLink'
import CtaBand from '@/components/ui/CtaBand'
import Confirm from '@/components/ui/Confirm'
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/config'
import styles from './page.module.css'

const TITLE = 'Pricing: quoted to your volume'
const DESCRIPTION = 'Fintegrity is quoted, not listed. What drives the cost: decision volume, which of the four products you use, users and implementation.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/pricing` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE], title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/pricing` },
}

/**
 * D6 worked example. A simple, illustrative sample requested by Genesis on 14 December 2026.
 * The unit rates are made up to show how a quote is built; they are not Fintegrity's prices.
 */
const naira = (n: number) => `₦${n.toLocaleString('en-NG')}`

const EXAMPLE_LINES = [
  { item: 'Transaction monitoring', detail: '500,000 transactions decided × ₦2', amount: 500_000 * 2 },
  { item: 'AML screening', detail: '25,000 screens (new customers and rescreening) × ₦30', amount: 25_000 * 30 },
  { item: 'Verification', detail: '20,000 identity checks × ₦50', amount: 20_000 * 50 },
  { item: 'Customer lifecycle', detail: 'Not used in this example', amount: 0 },
  { item: 'Users', detail: '6 analyst seats: 5 included, 1 extra × ₦25,000', amount: 25_000 },
  { item: 'Sandbox', detail: 'Included', amount: 0 },
]
const EXAMPLE_MONTHLY = EXAMPLE_LINES.reduce((sum, l) => sum + l.amount, 0)
const EXAMPLE_ONE_OFF = 1_500_000

const DRIVERS = [
  { title: 'Decision volume', body: 'The main driver. Pricing follows the number of transactions and checks the platform decides on, not the number of people who log in.' },
  { title: 'Products', body: 'Verification, AML screening, transaction monitoring and customer lifecycle. You pay for the ones you use. You integrate once, so adding a product later is a switch, not a project; all four share one portal and one customer record.' },
  { title: 'Environments', body: 'A sandbox for integration and testing, and production. Sandbox access is available before any commercial conversation.' },
  { title: 'Users', body: 'Compliance analysts, reviewers and approvers who work cases in the portal.' },
  { title: 'Implementation', body: 'Standard onboarding and rule configuration, plus anything bespoke: migration of historical data, custom rules, extra integration support.' },
]

export default function PricingPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Pricing', href: '/pricing' }]} />
      <TrackOnMount event="Pricing Viewed" props={{ location: 'pricing-page' }} />

      <Section surface="ledger" className={styles.hero}>
        <div className={styles.heroGrid}>
          <div className={styles.heroText}>
            <p className="fg-label">Pricing</p>
            <h1 className="fg-h1">Quoted to your volume, <Em>not to a tier.</Em></h1>
            <p className="fg-body">
              Every institution sends a different mix of transactions through a different mix of checks. We quote on what you
              actually run, and we explain every line of the quote.
            </p>
            <div className="fg-btn-row">
              <ButtonLink href="/demo?intent=quote" location="pricing-hero">Request a quote</ButtonLink>
              <ButtonLink href="/sandbox" variant="secondary" location="pricing-hero">Try the sandbox first</ButtonLink>
            </div>
          </div>
          <div className={styles.quoted}>
            <p className="fg-label">Price</p>
            <p className={styles.quotedWord}>Quoted</p>
            <p className="fg-body-sm">Currency: <Confirm>billing currency, naira or dollars (D6)</Confirm></p>
          </div>
        </div>
      </Section>

      <Section surface="white" index="01" label="What drives cost">
        <h2 className="fg-h2" style={{ marginBottom: 40, maxWidth: '20ch' }}>Five things that <Em>move the number.</Em></h2>
        <ol className={styles.drivers}>
          {DRIVERS.map((d, i) => (
            <li key={d.title} className={styles.driver}>
              <span className={styles.driverN}>{String(i + 1).padStart(2, '0')}</span>
              <h3 className={styles.driverTitle}>{d.title}</h3>
              <p className={styles.driverBody}>{d.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section surface="ledger" index="02" label="A worked example">
        <div className={styles.twoCol}>
          <div className={styles.stack}>
            <h2 className="fg-h2">What a quote <Em>looks like.</Em></h2>
            <p className="fg-body">
              A made-up mid-sized payment company: 500,000 transactions a month, 20,000 new customers a month, three of the
              four products and six analysts in the portal. Here is how its quote would be built, line by line.
            </p>
            <p className={styles.sampleNote}>
              <strong>This is a simple sample.</strong> The rates are illustrative, chosen to show how a quote is put together.
              They are not our prices, and your quote will depend on your own volume and mix.
            </p>
          </div>
          <div className={styles.example}>
            <p className={styles.exampleTag}>Sample quote · illustrative figures</p>
            <dl className={styles.lines}>
              {EXAMPLE_LINES.map((l) => (
                <div key={l.item} className={styles.line}>
                  <dt className={styles.lineItem}>{l.item}</dt>
                  <dd className={styles.lineDetail}>{l.detail}</dd>
                  <dd className={styles.lineAmount}>{naira(l.amount)}</dd>
                </div>
              ))}
              <div className={`${styles.line} ${styles.total}`}>
                <dt className={styles.lineItem}>Monthly total</dt>
                <dd className={styles.lineDetail}>Billed monthly</dd>
                <dd className={styles.lineAmount}>{naira(EXAMPLE_MONTHLY)}</dd>
              </div>
              <div className={styles.line}>
                <dt className={styles.lineItem}>Implementation</dt>
                <dd className={styles.lineDetail}>One-off: onboarding and rule configuration</dd>
                <dd className={styles.lineAmount}>{naira(EXAMPLE_ONE_OFF)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </Section>

      <CtaBand
        title={<>Get a number built on <Em>your business.</Em></>}
        body="Tell us your monthly volume and which products you need. We come back with a quote and the reasoning behind it."
        primary={{ href: '/demo?intent=quote', label: 'Request a quote' }}
        secondary={{ href: '/founding-partners', label: 'Founding Partners' }}
        location="pricing-cta"
      />
    </>
  )
}
