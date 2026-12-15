import type { Metadata } from 'next'
import Link from 'next/link'
import BreadcrumbJsonLd from '@/components/json-ld/BreadcrumbJsonLd'
import Section from '@/components/ui/Section'
import Em from '@/components/ui/Em'
import FactRows from '@/components/trust/FactRows'
import TrackedLink from '@/components/analytics/TrackedLink'
import { COMPANY } from '@/lib/site'
import { CONTACT_EMAIL, LINKEDIN_URL, SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/config'
import styles from './page.module.css'

const TITLE = 'Contact Fintegrity'
const DESCRIPTION = 'Book a demo, ask for a quote or the security pack, request sandbox access, apply as a Founding Partner, or write to us. Each route reaches the right person.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE], title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/contact` },
}

const ROUTES = [
  { need: 'See the platform', how: 'A 30-minute walkthrough on transactions like yours.', href: '/demo?intent=walkthrough', cta: 'Book a demo' },
  { need: 'Get a price', how: 'A quote built on your volume and the products you need.', href: '/demo?intent=quote', cta: 'Request a quote' },
  { need: 'Pass a security review', how: 'The security pack and a call with your reviewer.', href: '/demo?intent=security', cta: 'Request security pack' },
  { need: 'Try the API', how: 'Sandbox credentials for your engineers.', href: '/sandbox', cta: 'Request sandbox access' },
  { need: 'Join the first cohort', how: 'Five seats, ninety days, founders on call.', href: '/founding-partners', cta: 'Apply as a Founding Partner' },
  { need: 'Check where you stand', how: 'The ten-question Baseline Ready checklist.', href: '/baseline-standards#checklist', cta: 'Get the checklist' },
]

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Contact', href: '/contact' }]} />

      <Section surface="ledger" className={styles.hero}>
        <div className={styles.heroText}>
          <p className="fg-label">Contact</p>
          <h1 className="fg-h1">Tell us what you need. <Em>We route it from there.</Em></h1>
        </div>
      </Section>

      <Section surface="white" aria-label="Routes by need">
        <ul className={styles.routes}>
          {ROUTES.map((r) => (
            <li key={r.need} className={styles.route}>
              <h2 className={styles.need}>{r.need}</h2>
              <p className={styles.how}>{r.how}</p>
              <Link href={r.href} className="fg-arrow-link">{r.cta} <span aria-hidden="true">→</span></Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section surface="ledger" label="Everything else">
        <div className={styles.twoCol}>
          <FactRows
            label="Email routes"
            rows={[
              { k: 'General, partnerships and press', v: <TrackedLink className="fg-link" href={`mailto:${CONTACT_EMAIL}`} event="Contact Link Clicked" eventProps={{ method: 'email', location: 'contact-general' }}>{CONTACT_EMAIL}</TrackedLink> },
              { k: 'Personal data requests', v: <TrackedLink className="fg-link" href="mailto:privacy@getfintegrity.com" event="Contact Link Clicked" eventProps={{ method: 'email', location: 'contact-privacy' }}>privacy@getfintegrity.com</TrackedLink> },
              { k: 'Security issues', v: <Link className="fg-link" href="/security#disclosure">How to report a vulnerability</Link> },
              { k: 'LinkedIn', v: <TrackedLink className="fg-link" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" event="Outbound Link Clicked" eventProps={{ location: 'contact-linkedin' }}>Fintegrity on LinkedIn</TrackedLink> },
            ]}
          />
          <FactRows
            label="Company details"
            rows={[
              { k: 'Legal name', v: COMPANY.legalName },
              { k: 'RC number', v: <span className="fg-num">{COMPANY.rcNumber}</span> },
              { k: 'Headquarters', v: `${COMPANY.city}, ${COMPANY.country}` },
            ]}
          />
        </div>
      </Section>
    </>
  )
}
