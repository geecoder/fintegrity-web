import type { Metadata } from 'next'
import Link from 'next/link'
import OrganizationJsonLd from '@/components/json-ld/OrganizationJsonLd'
import Section from '@/components/ui/Section'
import Em from '@/components/ui/Em'
import ButtonLink from '@/components/ui/ButtonLink'
import CountdownChip from '@/components/ui/CountdownChip'
import BrowserFrame from '@/components/ui/BrowserFrame'
import WhatWeDo from '@/components/ui/WhatWeDo'
import { WHAT_WE_DO_ROWS } from '@/components/product/what-we-do'
import { Fact } from '@/components/ui/Confirm'
import DecisionGate from '@/components/illustrations/DecisionGate'
import FourDates from '@/components/home/FourDates'
import GapDiagram from '@/components/home/GapDiagram'
import EightRequirements from '@/components/home/EightRequirements'
import ProductPlates from '@/components/home/ProductPlates'
import DecisionTheatre from '@/components/home/DecisionTheatre'
import AlertQueue from '@/components/portal/AlertQueue'
import CaseView from '@/components/portal/CaseView'
import EvidencePack from '@/components/portal/EvidencePack'
import { ALERT_ROWS, CASE, EVIDENCE } from '@/components/portal/fixtures'
import CodePair from '@/components/product/CodeSample'
import DocsLink from '@/components/product/DocsLink'
import IntegrateOnce from '@/components/motion/IntegrateOnce'
import { TX_REQUEST_CURL, TX_RESPONSE_HELD } from '@/components/product/api-samples'
import { COMPANY, FOUNDERS, FOUNDING_PARTNERS, SEGMENTS } from '@/lib/site'
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/config'
import styles from './page.module.css'

// The countdown and the "today" marker are computed on the server; refresh hourly.
export const revalidate = 3600

const TITLE = 'Real-time AML Monitoring for Nigerian Fintechs'
const DESCRIPTION =
  'Verification, AML screening and transaction monitoring for CBN-regulated fintechs. One decision before money moves, with the evidence to show for it.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: SITE_URL },
  openGraph: {
    images: [DEFAULT_OG_IMAGE], title: `${TITLE} | Fintegrity`, description: DESCRIPTION, url: SITE_URL },
}

export default function HomePage() {
  return (
    <>
      <OrganizationJsonLd />

      {/* 1 · Hero ─────────────────────────────────────────────────────── */}
      <section className={`fg-surface-navy fg-texture-dots fg-regmarks ${styles.hero}`}>
        <div className={`fg-container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <CountdownChip />
            <h1 className={`fg-display ${styles.h1}`}>
              Prove every transaction was <Em>checked</Em>.
            </h1>
            <p className={`fg-lead ${styles.lead}`}>
              Verification, AML screening and transaction monitoring for CBN-regulated fintechs. One decision before money moves, with the evidence to show for it.
            </p>
            <div className="fg-btn-row">
              <ButtonLink href="/demo" location="home-hero">Book a demo</ButtonLink>
            </div>
            <p className={styles.facts}>
              <span>Live in production</span>
              <span aria-hidden="true">·</span>
              <span>Four products, one customer record</span>
            </p>
          </div>
          <div className={styles.heroArt}>
            <DecisionGate />
          </div>
        </div>
      </section>

      {/* 2 · Why now ──────────────────────────────────────────────────── */}
      <Section surface="ledger" index="01" label="Why now">
        <div className={styles.head}>
          {/* NEEDS COMPLIANCE REVIEW: Baseline Standards dates and scope */}
          <h2 className="fg-h2">Four dates. <Em>One deadline.</Em></h2>
          <p className="fg-body">
            The CBN Baseline Standards for Automated AML Solutions make automated monitoring the minimum for regulated institutions. The dates are set; what remains is the work.
          </p>
        </div>
        <FourDates />
      </Section>

      {/* 3 · The gap ──────────────────────────────────────────────────── */}
      <Section surface="white" index="02" label="The gap">
        <div className={styles.split}>
          <div className={styles.head}>
            <h2 className="fg-h2">Money moves in seconds. Most monitoring looks <Em>the next morning</Em>.</h2>
            <p className="fg-body">
              A batch report can only tell you what already left. When the check sits in the payment path, it can let a payment through, flag it for review, hold it for a person, or stop it.
            </p>
            <Link href="/products/transaction-monitoring" className="fg-arrow-link">How transaction monitoring works <span aria-hidden="true">→</span></Link>
          </div>
          <GapDiagram />
        </div>
      </Section>

      {/* 4 · The platform ─────────────────────────────────────────────── */}
      <Section surface="navy" index="03" label="The platform" texture>
        <div className={styles.head}>
          <h2 className="fg-h2">Eight requirements. <Em>One platform.</Em></h2>
          <p className="fg-body">
            The Standards describe eight things an automated AML system must do. Choose one to see what covers it in Fintegrity.
          </p>
        </div>
        <EightRequirements />
        <ProductPlates />
      </Section>

      {/* 5 · See a decision ───────────────────────────────────────────── */}
      <Section surface="white" id="see-a-decision">
        <div className={styles.head}>
          <h2 className="fg-h2">See a decision <Em>happen</Em>.</h2>
          <p className="fg-body">Pick a transaction. See the request your system sends, the decision that comes back, and what your system does with the money.</p>
        </div>
        <DecisionTheatre location="home" />
      </Section>

      {/* 6 · For compliance teams ─────────────────────────────────────── */}
      <Section surface="ledger" id="for-compliance">
        <div className={styles.head}>
          <p className="fg-label">For compliance teams</p>
          <h2 className="fg-h2">Work the queue. Close the case. <Em>Hand over the evidence.</Em></h2>
        </div>
        <div className={styles.bento}>
          <div className={styles.bentoWide}>
            <BrowserFrame caption="Work the queue: held payments first, because the money is waiting.">
              <AlertQueue rows={ALERT_ROWS} active={0} />
            </BrowserFrame>
          </div>
          <BrowserFrame caption="Close the case: every step recorded, with who took it and when.">
            <CaseView {...CASE} />
          </BrowserFrame>
          <BrowserFrame caption="Hand over the evidence: the decision, the rule and the review, in order.">
            <EvidencePack {...EVIDENCE} />
          </BrowserFrame>
        </div>
      </Section>

      {/* 7 · For engineers ────────────────────────────────────────────── */}
      <Section surface="white" id="for-engineers">
        <div className={styles.engineers}>
          <div className={styles.head}>
            <p className="fg-label">For engineers</p>
            <h2 className="fg-h2">Integrate once. <Em>Use all four.</Em></h2>
            <p className="fg-body">
              One API, one credential and one set of signed webhooks cover verification, AML screening, transaction monitoring and
              customer lifecycle. Start with one product and switch on the rest later, with no second integration.
            </p>
            <p className="fg-body">
              In the payment path it is a single call: send the transaction with <code className={styles.inline}>POST /v1/transactions</code> before it settles, then act on <code className={styles.inline}>system_action</code>. Fintegrity decides and records; your system moves the money.
            </p>
            <IntegrateOnce />
            <div className={styles.links}>
              <ButtonLink href="/sandbox" location="home-engineers" event="Primary CTA Clicked">Get sandbox access</ButtonLink>
              <DocsLink location="home-engineers" />
            </div>
          </div>
          <CodePair method="POST" path="/v1/transactions" request={TX_REQUEST_CURL} response={TX_RESPONSE_HELD} stacked source="From the published API reference. Sandbox host, NGN stream, amounts in naira." />
        </div>
      </Section>

      {/* 8 · Segments ─────────────────────────────────────────────────── */}
      <Section surface="white" className="fg-same-surface">
        <div className={styles.segmentsWrap}>
          <div className={styles.head}>
            <h2 className="fg-h2">Built for how <Em>you</Em> move money.</h2>
            <p className="fg-body">Each business model fails in its own way. The rules start from yours.</p>
          </div>
          <ul className={styles.segments}>
            {SEGMENTS.map((s) => (
              <li key={s.key}>
                <Link href={s.href} className={styles.segment}>
                  <span className={styles.segmentName}>{s.name}</span>
                  <span className={styles.segmentLine}>{s.line}</span>
                  <span className={styles.segmentArrow} aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 9 · Who is behind it ─────────────────────────────────────────── */}
      <Section surface="ledger">
        <div className={styles.split}>
          <div className={styles.head}>
            <h2 className="fg-h2">Who is <Em>behind it</Em>.</h2>
            <p className="fg-body">
              {COMPANY.legalName} is a Nigerian company, registered with the Corporate Affairs Commission and based in {COMPANY.city}.
            </p>
            <dl className={styles.company}>
              <div><dt>Registered</dt><dd className="fg-num">RC {COMPANY.rcNumber}</dd></div>
              <div><dt>Based in</dt><dd>{COMPANY.city}, {COMPANY.country}</dd></div>
            </dl>
            <Link href="/about" className="fg-arrow-link">About the company <span aria-hidden="true">→</span></Link>
          </div>
          <ul className={styles.founders}>
            {FOUNDERS.map((f) => (
              <li key={f.slug} className={styles.founder}>
                <span className={styles.monogram} aria-hidden="true">{f.initials}</span>
                <span className={styles.founderName}><Fact value={f.name} /></span>
                <span className={styles.founderRole}><Fact value={f.role} /></span>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.whatWeDo}>
          <WhatWeDo rows={WHAT_WE_DO_ROWS} />
        </div>
      </Section>

      {/* 10 · Founding Partners ───────────────────────────────────────── */}
      <section className={`fg-surface-navy fg-texture-dots fg-regmarks ${styles.partners}`}>
        <div className={`fg-container ${styles.partnersGrid}`}>
          <div className={styles.partnersCopy}>
            <p className="fg-label">Founding Partners</p>
            <h2 className="fg-h2">Five seats. <Em>Ninety days.</Em></h2>
            <p className="fg-body">
              A small group of institutions work with us closely for {FOUNDING_PARTNERS.days} days to get ready for the Standards. Applications open {new Date(`${FOUNDING_PARTNERS.applicationsOpen}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}.
            </p>
            <ButtonLink href="/founding-partners" location="home-founding-partners">See the programme</ButtonLink>
          </div>
          <div className={styles.seats} aria-label={`${FOUNDING_PARTNERS.seatsOpen} of ${FOUNDING_PARTNERS.seats} seats open`} role="img">
            <span className={`fg-figure ${styles.seatsFigure}`}>{FOUNDING_PARTNERS.seatsOpen}</span>
            <span className={styles.seatsLabel}>of {FOUNDING_PARTNERS.seats} seats open</span>
            <span className={styles.seatRow} aria-hidden="true">
              {Array.from({ length: FOUNDING_PARTNERS.seats }, (_, i) => (
                <i key={i} className={i < FOUNDING_PARTNERS.seats - FOUNDING_PARTNERS.seatsOpen ? styles.seatTaken : undefined} />
              ))}
            </span>
          </div>
        </div>
      </section>
    </>
  )
}
