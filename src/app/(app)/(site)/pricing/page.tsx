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

const DRIVERS = [
  { title: 'Decision volume', body: 'The main driver. Pricing follows the number of transactions and checks the platform decides on, not the number of people who log in.' },
  { title: 'Products', body: 'Verification, AML screening, transaction monitoring and customer lifecycle. You pay for the ones you use; they share one portal and one customer record.' },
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
            <p className="fg-body">An example for a typical mid-sized payment company, line by line.</p>
          </div>
          <div className={styles.example}>
            <p><Confirm>worked example: volume, products, users and the resulting monthly figure (D6)</Confirm></p>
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
