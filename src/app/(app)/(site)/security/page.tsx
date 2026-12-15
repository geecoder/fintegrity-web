import type { Metadata } from 'next'
import Link from 'next/link'
import BreadcrumbJsonLd from '@/components/json-ld/BreadcrumbJsonLd'
import Section from '@/components/ui/Section'
import Em from '@/components/ui/Em'
import CtaBand from '@/components/ui/CtaBand'
import FactRows from '@/components/trust/FactRows'
import RecordChain from '@/components/motion/RecordChain'
import TrackedLink from '@/components/analytics/TrackedLink'
import { CONTACT_EMAIL, SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/config'
import styles from './page.module.css'

const TITLE = 'Security at Fintegrity'
const DESCRIPTION = 'Hosting, encryption, access control, audit trail, data protection, sub-processors and responsible disclosure: the specifics a security reviewer needs.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/security` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE], title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/security` },
}

// The privacy policy names this mailbox for data protection requests.
const DPO_EMAIL = CONTACT_EMAIL

export default function SecurityPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Security', href: '/security' }]} />

      <Section surface="ledger" className={styles.hero}>
        <div className={styles.heroGrid}>
          <div className={styles.heroText}>
            <p className="fg-label">Trust</p>
            <h1 className="fg-h1">The specifics <Em>a security reviewer asks for.</Em></h1>
            <p className="fg-body">
              This page answers the first questions in a vendor security review. The security pack goes further, and we walk
              your reviewer through it on a call.
            </p>
            <p className="fg-body-sm">
              We do not claim any security certification on this page. We are aligning our practices with ISO/IEC 27001
              controls; certification has not been achieved.
            </p>
          </div>
          <RecordChain />
        </div>
      </Section>

      <Section surface="white" index="01" label="Platform">
        <h2 className="fg-h2" style={{ marginBottom: 40, maxWidth: '20ch' }}>Where your data lives and <Em>who can reach it.</Em></h2>
        <FactRows
          label="Platform security"
          rows={[
            { k: 'Hosting', id: 'hosting', v: <p>Fintegrity runs on established cloud infrastructure. The provider and region are set out in the security pack.</p> },
            { k: 'Encryption', id: 'encryption', v: <><p>All traffic to and from the platform is encrypted in transit with TLS. Stored data is encrypted at rest using the hosting provider’s encryption.</p></> },
            { k: 'Access control', id: 'access', v: <><p>Access to production systems and customer data is restricted by role and limited to what each person needs. Multi-factor authentication is required for administrative access, and access to customer data is logged.</p></> },
            { k: 'Audit trail', id: 'audit', v: <p>Every decision and state change the platform produces is written to an append-only record: who or what decided, which rule version applied, and when. Records are never edited; corrections are new entries.</p> },
          ]}
        />
      </Section>

      <Section surface="ledger" index="02" label="Data protection">
        <div className={styles.twoCol}>
          <div className={styles.stack}>
            <h2 className="fg-h2">The Nigeria Data Protection Act, <Em>and what stays with you.</Em></h2>
            {/* NEEDS COMPLIANCE REVIEW: controller / processor position under the NDPA */}
            <p className="fg-body">
              For the customer data you send us, you decide why it is processed and Fintegrity processes it on your instructions.
              How we handle personal data is set out in our <Link className="fg-link" href="/privacy">privacy policy</Link>.
            </p>
          </div>
          <FactRows
            label="Data protection"
            rows={[
              { k: 'Data protection contact', v: <p><TrackedLink className="fg-link" href={`mailto:${DPO_EMAIL}`} event="Contact Link Clicked" eventProps={{ method: 'email', location: 'security-dpo' }}>{DPO_EMAIL}</TrackedLink></p> },
            ]}
          />
        </div>
      </Section>

      <Section surface="navy" texture index="03" label="Responsible disclosure" id="disclosure">
        <div className={styles.twoCol}>
          <h2 className="fg-h2">Found a vulnerability? <Em>Tell us first.</Em></h2>
          <div className={styles.stack}>
            <p className="fg-body">
              If you believe you have found a security issue in our platform or website, email{' '}
              <TrackedLink className="fg-link" href={`mailto:${CONTACT_EMAIL}?subject=Security%20report`} event="Contact Link Clicked" eventProps={{ method: 'email', location: 'security-disclosure' }}>{CONTACT_EMAIL}</TrackedLink>{' '}
              with what you found and how to reproduce it. Give us a reasonable window to investigate and fix it before any public
              disclosure. Please do not access, modify or take data that is not yours while testing.
            </p>
          </div>
        </div>
      </Section>

      <CtaBand
        title={<>Ask for <Em>the security pack.</Em></>}
        body="For your security reviewer: the detail behind this page, and a call to go through it."
        primary={{ href: '/demo?intent=walkthrough', label: 'Request security pack' }}
        secondary={{ href: '/contact', label: 'Other questions' }}
        location="security-cta"
        surface="white"
      />
    </>
  )
}
