import type { Metadata } from 'next'
import Link from 'next/link'
import BreadcrumbJsonLd from '@/components/json-ld/BreadcrumbJsonLd'
import Section from '@/components/ui/Section'
import Em from '@/components/ui/Em'
import ButtonLink from '@/components/ui/ButtonLink'
import DaysLeft, { formatDate } from '@/components/ui/DaysLeft'
import LeadForm, { type LeadField } from '@/components/forms/LeadForm'
import CheckConfirm from '@/components/campaign/CheckConfirm'
import { PlatformStack, SeatsBoard, TradeLedger, NinetyDays } from '@/components/campaign/FoundingPartners'
import { BASELINE, FOUNDING_PARTNERS } from '@/lib/site'
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/config'
import styles from './page.module.css'
import PlayWhenVisible from '@/components/motion/PlayWhenVisible'

export const revalidate = 3600

// Programme dates as written in handoff/content/founding-partners-campaign.md.
// Proposals until Genesis and Daniel confirm them (docs/rebuild/questions-pages.md).
const CLOSES = '2027-02-26'
const STARTS = '2027-03-15'

const TITLE = 'Founding Partners: five seats, ninety days'
const DESCRIPTION = 'Five CBN-regulated institutions get Baseline Ready on Fintegrity over ninety days, with our founders working alongside their team.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/founding-partners` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE], title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/founding-partners` },
}

// NEEDS COMPLIANCE REVIEW: licence categories offered in the form.
const LICENCES = [
  'Payment service provider (PSP / PSSP)',
  'Mobile money operator',
  'International money transfer operator (IMTO)',
  'Microfinance bank',
  'Switching and processing',
  'Payment solution service provider',
  'Digital lender',
  'Commercial or merchant bank',
  'Other, or not yet licensed',
]

const FIELDS: LeadField[] = [
  { name: 'firstName', label: 'First name', autoComplete: 'given-name', required: true, half: true },
  { name: 'lastName', label: 'Last name', autoComplete: 'family-name', required: true, half: true },
  { name: 'email', label: 'Work email', type: 'email', autoComplete: 'email', required: true },
  { name: 'company', label: 'Institution', autoComplete: 'organization', required: true },
  { name: 'role', label: 'Role', autoComplete: 'organization-title', required: true },
  { name: 'licence', label: 'Licence type', type: 'select', options: LICENCES, required: true },
  { name: 'stage', label: 'How monitoring runs today', type: 'select', options: ['Manual review', 'Overnight or batch', 'Real time', 'Not in place yet'] },
  { name: 'notes', label: 'The one thing you most want fixed', type: 'textarea' },
]

export default function FoundingPartnersPage() {
  const open = FOUNDING_PARTNERS.seatsOpen
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Founding Partners', href: '/founding-partners' }]} />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <Section surface="navy" texture className={styles.hero}>
        <div className={styles.heroGrid}>
          <div className={styles.heroText}>
            <p className="fg-eyebrow"><span className="fg-eyebrow-dot" aria-hidden="true" />Founding Partners · 2027</p>
            <h1 className="fg-display">Five seats. <Em>Ninety days.</Em></h1>
            <p className="fg-lead">Get Baseline Ready on our platform, with our founders on call.</p>
            <div className="fg-btn-row">
              <ButtonLink href="#apply" location="founding-partners-hero">Apply for a seat</ButtonLink>
              <ButtonLink href="#exchange" variant="secondary" location="founding-partners-hero">See the exchange</ButtonLink>
            </div>
            <p className={styles.heroMeta}>
              <span className="fg-num"><b>{open}</b> of {FOUNDING_PARTNERS.seats} seats open</span>
              <span aria-hidden="true">·</span>
              <span>Applications close {formatDate(CLOSES)}</span>
              <span aria-hidden="true">·</span>
              <span>Cohort starts {formatDate(STARTS)}</span>
            </p>
          </div>
          <PlayWhenVisible className={styles.heroArt}><PlatformStack /></PlayWhenVisible>
        </div>
      </Section>

      {/* ── 01 Why now ───────────────────────────────────────────────── */}
      <Section surface="ledger" index="01" label="Why now">
        <div className={styles.twoCol}>
          <h2 className="fg-h2">A year sounds comfortable <Em>until you list what fits inside it.</Em></h2>
          <div className={styles.stack}>
            {/* NEEDS COMPLIANCE REVIEW: deadline for non-bank institutions */}
            <p className="fg-body">
              The CBN’s Baseline Standards for Automated AML Solutions give non-bank institutions until{' '}
              {formatDate(BASELINE.othersDeadline)}. Before then you have to choose a system, integrate it, tune the rules,
              train the team and run it long enough to trust it.
            </p>
            <p className={styles.daysRow}>
              <span className={styles.days}><DaysLeft /></span>
              <span className={styles.daysLabel}>days left today. Founding Partners do the work with us instead of alone.</span>
            </p>
          </div>
        </div>
      </Section>

      {/* ── 02 The exchange ──────────────────────────────────────────── */}
      <Section surface="navy" index="02" label="The exchange" id="exchange">
        <h2 className="fg-h2" style={{ marginBottom: 12 }}>A fair <Em>trade.</Em></h2>
        <p className="fg-lead" style={{ marginBottom: 40 }}>Set out the way a ledger would: what comes in, what goes out.</p>
        <TradeLedger />
      </Section>

      {/* ── 03 How the 90 days run ───────────────────────────────────── */}
      <Section surface="ledger" index="03" label="How the 90 days run">
        <h2 className="fg-h2" style={{ marginBottom: 40, maxWidth: '18ch' }}>How the <Em>ninety days</Em> run.</h2>
        <NinetyDays />
      </Section>

      {/* ── 04 Who it is for ─────────────────────────────────────────── */}
      <Section surface="white" index="04" label="Who it is for">
        <div className={styles.twoCol}>
          <div className={styles.stack}>
            <h2 className="fg-h2">Five seats. <Em>Is one yours?</Em></h2>
            <SeatsBoard />
          </div>
          <div className={styles.fit}>
            <dl className={styles.fitList}>
              <div><dt>Who</dt><dd>CBN-regulated wallets, PSPs, IMTOs, mobile money operators, microfinance banks and digital lenders.</dd></div>
              <div><dt>Fit</dt><dd>A compliance team of one to five, and monitoring that is manual or runs overnight.</dd></div>
              <div><dt>When</dt><dd>Ninety days, from {formatDate(STARTS)}. Applications close {formatDate(CLOSES)}.</dd></div>
              <div><dt>Later</dt><dd>Large banks with long procurement cycles are better suited to a later cohort. Talk to us about a walkthrough instead.</dd></div>
            </dl>
          </div>
        </div>
      </Section>

      {/* ── 05 Apply ─────────────────────────────────────────────────── */}
      <Section surface="ledger" index="05" label="Apply" id="apply">
        <div className={styles.applyGrid}>
          <div className={styles.stack}>
            <h2 className="fg-h2">Apply for <Em>a seat.</Em></h2>
            <p className="fg-body">
              Tell us about your institution and how monitoring runs today. After applications close we hold fit calls with
              shortlisted teams, then agree terms with the five who join.
            </p>
            <p className="fg-body-sm">Fintegrity provides technology, not legal or compliance advice.</p>
          </div>
          <div className={`fg-surface-white ${styles.formPanel}`}>
            <LeadForm
              form="founding-partners"
              fields={FIELDS}
              submitLabel="Send my application"
              event="Founding Partner Application Submitted"
              location="founding-partners-apply"
              consentNote={<>We use these details to assess your application and contact you about the programme. See our <Link href="/privacy">privacy policy</Link>.</>}
              success={
                <div className={styles.success}>
                  <CheckConfirm />
                  <p className="fg-h3">Application received.</p>
                  <p className="fg-body">
                    Thank you. A founder reads every application. Applications close on {formatDate(CLOSES)}; fit calls
                    follow in early March, and the cohort starts on {formatDate(STARTS)}.
                  </p>
                </div>
              }
            />
          </div>
        </div>
      </Section>
    </>
  )
}
