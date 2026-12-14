import type { Metadata } from 'next'
import Link from 'next/link'
import BreadcrumbJsonLd from '@/components/json-ld/BreadcrumbJsonLd'
import Section from '@/components/ui/Section'
import Em from '@/components/ui/Em'
import ButtonLink from '@/components/ui/ButtonLink'
import CountdownChip from '@/components/ui/CountdownChip'
import DaysLeft, { formatDate } from '@/components/ui/DaysLeft'
import WhatWeDo from '@/components/ui/WhatWeDo'
import FourDates from '@/components/hub/FourDates'
import CoverageMap from '@/components/hub/CoverageMap'
import ReadingPath from '@/components/hub/ReadingPath'
import { AREAS, CHECKLIST } from '@/components/hub/baseline'
import ChecklistForm from '@/components/campaign/ChecklistForm'
import { BASELINE } from '@/lib/site'
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/config'
import styles from './page.module.css'

// The days figure is computed on the server; refresh it hourly.
export const revalidate = 3600

const TITLE = 'CBN Baseline Standards for Automated AML: Dates and Checklist'
const DESCRIPTION = 'The CBN Baseline Standards for automated AML: the four dates, the eight capability areas, who owns each, and a 10-question checklist.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/baseline-standards` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE], title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/baseline-standards` },
}

export default function BaselineStandardsPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'CBN Baseline Standards', href: '/baseline-standards' }]} />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <Section surface="ledger" className={styles.hero}>
        <div className={styles.heroGrid}>
          <div className={styles.heroText}>
            <CountdownChip href="#dates" />
            <h1 className="fg-h1">CBN Baseline Standards for automated AML: <Em>the dates and the checklist</Em></h1>
            {/* NEEDS COMPLIANCE REVIEW: issue date, scope and deadline */}
            <p className="fg-body">
              On {formatDate(BASELINE.issued)} the Central Bank of Nigeria issued its Baseline Standards for Automated
              Anti-Money Laundering Solutions. They set a floor: every institution the CBN regulates is expected to run an
              automated AML system, and the Standards describe what that system must be able to do.
            </p>
            <div className="fg-btn-row">
              <ButtonLink href="#checklist" location="hub-hero">Get the checklist</ButtonLink>
              <ButtonLink href="#areas" variant="secondary" location="hub-hero">See the eight areas</ButtonLink>
            </div>
          </div>
          <div className={styles.heroFigure}>
            <p className="fg-figure"><DaysLeft /></p>
            {/* NEEDS COMPLIANCE REVIEW: deadline for other financial institutions */}
            <p className={styles.figureLabel}>days until {formatDate(BASELINE.othersDeadline)}, the deadline for non-bank institutions</p>
            <p className={styles.figureSub}>
              Banks: <strong><DaysLeft to={BASELINE.banksDeadline} unit /></strong> to {formatDate(BASELINE.banksDeadline)}
            </p>
          </div>
        </div>
      </Section>

      {/* ── 01 Who is covered ────────────────────────────────────────── */}
      <Section surface="white" index="01" label="Who is covered">
        <div className={styles.twoCol}>
          <h2 className="fg-h2">Not only banks. <Em>Every institution</Em> the CBN supervises.</h2>
          <div className={styles.stack}>
            {/* NEEDS COMPLIANCE REVIEW: scope of the Standards */}
            <p className="fg-body">
              The Standards apply to banks and other financial institutions under the CBN’s supervision. That includes
              payment service providers, mobile money operators, international money transfer operators and microfinance
              banks, not only commercial banks.
            </p>
            {/* NEEDS COMPLIANCE REVIEW: proportionality */}
            <p className="fg-body">
              The expected depth scales with the institution. A payment company with a small team is not asked to run the
              system a tier-one bank runs. It is asked to run an automated one that fits its size, risk profile and
              transaction volume.
            </p>
          </div>
        </div>
      </Section>

      {/* ── 02 Four dates ────────────────────────────────────────────── */}
      <Section surface="navy" texture index="02" label="The timeline" id="dates">
        <div className={styles.twoCol}>
          <div className={styles.stack}>
            <h2 className="fg-h2">Four dates. <Em>One deadline</Em> that matters to you.</h2>
            {/* NEEDS COMPLIANCE REVIEW: what the deadlines require */}
            <p className="fg-body">
              The last two dates are for a working system: deployed, integrated and tested. Procurement, integration and
              rule tuning all have to finish before them, which is why the real decision point for most institutions is
              the first half of 2027.
            </p>
          </div>
          <FourDates />
        </div>
      </Section>

      {/* ── 03 Eight areas ───────────────────────────────────────────── */}
      <Section surface="ledger" index="03" label="Eight capability areas" id="areas">
        <div className={styles.headRow}>
          <h2 className="fg-h2">Eight things the system <Em>must do</Em>, and who usually owns each.</h2>
          <p className="fg-body">
            The Standards define an AML solution by its capabilities. In plain terms, with the team that typically owns each
            area inside a regulated institution. Your institution keeps the obligation in every area.
          </p>
        </div>
        {/* NEEDS COMPLIANCE REVIEW: the eight areas, their descriptions and typical owners */}
        <ol className={styles.areas}>
          {AREAS.map((a) => (
            <li key={a.n} className={styles.area}>
              <span className={styles.areaN} aria-hidden="true">{a.n}</span>
              <div>
                <h3 className={styles.areaName}>{a.name}</h3>
                <p className={styles.areaPlain}>{a.plain}</p>
              </div>
              <div className={styles.areaOwnerCell}>
                <span className="fg-label">Usually owned by</span>
                <p className={styles.areaOwner}>{a.owner}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className={`fg-caption ${styles.note}`}>
          A summary of public commentary on the Standards, not the CBN text. Refer to the official CBN publication for your
          obligations. Fintegrity provides technology, not legal or compliance advice.
        </p>
      </Section>

      {/* ── 04 Coverage map ──────────────────────────────────────────── */}
      <Section surface="white" index="04" label="The coverage map">
        <div className={styles.mapGrid}>
          <div className={styles.stack}>
            <h2 className="fg-h2">Eight requirements. <Em>One platform.</Em></h2>
            <p className="fg-body">
              Few institutions will buy all eight from one place. What matters is that the parts connect: a customer’s risk
              rating shapes how their transactions are monitored, and a monitoring alert opens a case that ends in a recorded
              decision.
            </p>
            <p className="fg-body">
              Fintegrity covers seven of the areas across four products in one portal. For data protection, ask us how we
              handle your data and what stays with your data protection officer.
            </p>
          </div>
          <CoverageMap />
        </div>
        <div className={styles.whatWeDo}>
          <WhatWeDo />
        </div>
      </Section>

      {/* ── 05 Reading path ──────────────────────────────────────────── */}
      <Section surface="ledger" index="05" label="Baseline Ready, the series">
        <div className={styles.mapGrid}>
          <div className={styles.stack}>
            <h2 className="fg-h2">Ten questions an examiner could ask. <Em>Read them in order.</Em></h2>
            <p className="fg-body">
              Baseline Ready is a ten-part series. Each episode takes one question, the gap behind it and what good looks
              like, and ends with a self-test you can run this week.
            </p>
          </div>
          <ReadingPath />
        </div>
      </Section>

      {/* ── 06 Checklist ─────────────────────────────────────────────── */}
      <Section surface="navy" texture index="06" label="The checklist" id="checklist">
        <div className={styles.formGrid}>
          <div className={styles.stack}>
            <h2 className="fg-h2">All ten questions <Em>on one page.</Em></h2>
            <p className="fg-body">
              Work through it with your team. Score one point for every question you can answer “yes, and I can show it”.
            </p>
            <ol className={styles.qList}>
              {CHECKLIST.map((c) => <li key={c.q}>{c.q}</li>)}
            </ol>
          </div>
          <div className={`fg-surface-white ${styles.formPanel}`}>
            <h3 className="fg-h3">Get the Baseline Ready checklist</h3>
            <p className="fg-body-sm">A one-page PDF. Four fields, then the download.</p>
            <ChecklistForm location="hub-checklist" />
          </div>
        </div>
      </Section>

      <Section surface="white" size="sm">
        <div className={styles.sources}>
          <p className="fg-label">Sources for review</p>
          <p className="fg-body-sm">
            Dates and capability areas are taken from public summaries of the Standards, including{' '}
            <a className="fg-link" href="https://kpmg.com/ng/en/insights/2026/10/cbn-automated-aml-solutions-baseline-standards.html" rel="noopener noreferrer" target="_blank">KPMG Nigeria</a>{' '}
            and{' '}
            <a className="fg-link" href="https://businessday.ng/news/legal-business/article/key-highlights-of-the-central-bank-of-nigerias-baseline-standards-for-automated-anti-money-laundering-solution/" rel="noopener noreferrer" target="_blank">BusinessDay</a>.
            Refer to the official CBN publication for the full text. Questions about where Fintegrity fits?{' '}
            <Link className="fg-link" href="/demo?intent=walkthrough">Book a walkthrough</Link>.
          </p>
        </div>
      </Section>
    </>
  )
}
