import type { Metadata } from 'next'
import BreadcrumbJsonLd from '@/components/json-ld/BreadcrumbJsonLd'
import TrackOnMount from '@/components/analytics/TrackOnMount'
import Section from '@/components/ui/Section'
import Em from '@/components/ui/Em'
import ButtonLink from '@/components/ui/ButtonLink'
import CtaBand from '@/components/ui/CtaBand'
import { FOUNDERS } from '@/lib/site'
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/config'
import styles from './page.module.css'

const TITLE = 'Pricing: a quote built on your volume'
const DESCRIPTION = 'Fintegrity is priced to how you run: decision volume, the products you use, your team and implementation. Tell us about your business and we come back with a quote, line by line.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/pricing` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE], title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/pricing` },
}

/** Genesis runs the pricing conversation, as with demos (D7). */
const HOST = FOUNDERS[0]

/** D6, decided 15 December 2026: no published or sample prices; visitors ask for a quote. */
const STEPS = [
  { title: 'Tell us how you run', body: 'Your monthly transaction volume, the products you need, how many people work cases, and when you want to go live. Rough numbers are fine.' },
  { title: 'One conversation', body: `A 30-minute call with ${HOST.name}, our co-founder and CEO. We walk through your payment flows and where the checks need to sit.` },
  { title: 'A quote you can follow', body: 'A written quote built on what you told us, with every line explained, so your finance and compliance teams can check it.' },
]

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
              Every institution sends a different mix of transactions through a different mix of checks, so a price list would
              fit nobody. Tell us about your business and we come back with a quote built on it, and the reasoning behind every
              line.
            </p>
            <div className="fg-btn-row">
              <ButtonLink href="/demo?intent=walkthrough" location="pricing-hero">Request a quote</ButtonLink>
              <ButtonLink href="/demo?intent=sandbox" variant="secondary" location="pricing-hero">Try the sandbox first</ButtonLink>
            </div>
          </div>
          <div className={styles.quoted}>
            <p className="fg-label">Price</p>
            <p className={styles.quotedWord}>Quoted</p>
            <p className="fg-body-sm">No tiers to decode. Tell us how you run and we price that.</p>
          </div>
        </div>
      </Section>

      <Section surface="white" index="01" label="What shapes your quote">
        <h2 className="fg-h2" style={{ marginBottom: 40, maxWidth: '20ch' }}>Five things that <Em>shape your quote.</Em></h2>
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

      <Section surface="ledger" index="02" label="How to get a quote">
        <div className={styles.twoCol}>
          <div className={styles.stack}>
            <h2 className="fg-h2">Three steps to <Em>your number.</Em></h2>
            <p className="fg-body">
              One short form starts it. If your engineers want to look first, they can work in the sandbox while we talk.
            </p>
            <div className="fg-btn-row">
              <ButtonLink href="/demo?intent=walkthrough" location="pricing-steps">Request a quote</ButtonLink>
              <ButtonLink href="/demo?intent=sandbox" variant="secondary" location="pricing-steps">Get sandbox access</ButtonLink>
            </div>
          </div>
          <ol className={styles.steps}>
            {STEPS.map((st, i) => (
              <li key={st.title} className={styles.step}>
                <span className={styles.stepN}>{String(i + 1).padStart(2, '0')}</span>
                <h3 className={styles.stepTitle}>{st.title}</h3>
                <p className={styles.stepBody}>{st.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <CtaBand
        title={<>Get a number built on <Em>your business.</Em></>}
        body="Tell us your monthly volume and the products you need. We come back with a quote and the reasoning behind it."
        primary={{ href: '/demo?intent=walkthrough', label: 'Request a quote' }}
        secondary={{ href: '/founding-partners', label: 'Founding Partners' }}
        location="pricing-cta"
      />
    </>
  )
}
