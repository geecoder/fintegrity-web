import type { Metadata } from 'next'
import BreadcrumbJsonLd from '@/components/json-ld/BreadcrumbJsonLd'
import Section from '@/components/ui/Section'
import Em from '@/components/ui/Em'
import CtaBand from '@/components/ui/CtaBand'
import Confirm, { Fact } from '@/components/ui/Confirm'
import Monogram from '@/components/trust/Monogram'
import FactRows from '@/components/trust/FactRows'
import { COMPANY, FOUNDERS } from '@/lib/site'
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/config'
import styles from './page.module.css'

const TITLE = 'About Fintegrity: founders and company'
const DESCRIPTION = 'Fintegrity Technologies Limited (RC 9642721), Lagos. The founders, the company facts and the principles behind the decision and evidence layer.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE], title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/about` },
}

const PRINCIPLES = [
  { title: 'Precision', body: 'Vague compliance is useless compliance. Every decision is reasoned, every evidence record is complete, and every rule is explicit. If it cannot be explained to an examiner, it should not exist.' },
  { title: 'Defensibility', body: 'The test of good compliance is not the policy document. It is whether you can defend every decision, with evidence, on demand. We build for that test.' },
  { title: 'Partnership', body: 'We build with a small group of Nigerian institutions who share a specific problem. Their product shapes ours. We do not build for hypothetical customers.' },
  { title: 'Transparency', body: 'No black boxes. Every rule that fires, every state that changes and every decision that is made is visible, auditable and attributable.' },
]

const NOT_ROWS = [
  { not: 'A payment processor', is: 'The decision layer your payment rails act on. We never hold or move money, only decisions about it.' },
  { not: 'Your MLRO', is: 'The tools your compliance team and MLRO use to do their job. The obligations stay with you.' },
  { not: 'A law firm or consultancy', is: 'A technology provider. We describe what the platform does, not what the law requires of you.' },
  { not: 'A bank', is: 'Infrastructure that sits above any rails, beside your core and your products.' },
]

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'About', href: '/about' }]} />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <Section surface="ledger" className={styles.hero}>
        <div className={styles.heroGrid}>
          <div className={styles.heroText}>
            <p className="fg-label">About Fintegrity</p>
            <h1 className="fg-h1">We do not sell checks. We sell <Em>decisions you can defend.</Em></h1>
          </div>
          <p className="fg-body">
            Fintegrity is the real-time decision and evidence layer for CBN-regulated institutions: verification, AML screening,
            transaction monitoring and customer lifecycle in one portal. It checks every transaction before money moves and
            leaves a record an examiner can follow.
          </p>
        </div>
      </Section>

      {/* ── 01 Founders ──────────────────────────────────────────────── */}
      <Section surface="white" index="01" label="The founders">
        <h2 className="fg-h2" style={{ marginBottom: 40, maxWidth: '20ch' }}>Two founders, <Em>in the room</Em> with every partner.</h2>
        <ul className={styles.founders}>
          {FOUNDERS.map((f) => (
            <li key={f.slug} className={styles.founder}>
              <Monogram initials={f.initials} />
              <div className={styles.founderText}>
                <h3 className="fg-h3"><Fact value={f.name} /></h3>
                <p className="fg-label"><Fact value={f.role} /></p>
                <p className="fg-body"><Confirm>{`short bio for ${f.initials === 'GE' ? 'Genesis' : 'Daniel'} (D4)`}</Confirm></p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* ── 02 Company ───────────────────────────────────────────────── */}
      <Section surface="ledger" index="02" label="The company">
        <div className={styles.twoCol}>
          <div className={styles.stack}>
            <h2 className="fg-h2">A Nigerian company, <Em>registered and on the record.</Em></h2>
            <p className="fg-body">
              We build in Lagos for institutions supervised by the Central Bank of Nigeria. Nigeria first; other markets later.
            </p>
          </div>
          <FactRows
            label="Company facts"
            rows={[
              { k: 'Legal name', v: COMPANY.legalName },
              { k: 'RC number', v: <span className="fg-num">{COMPANY.rcNumber}</span> },
              { k: 'Registered', v: `Corporate Affairs Commission, ${COMPANY.country}` },
              { k: 'Headquarters', v: `${COMPANY.city}, ${COMPANY.country}` },
            ]}
          />
        </div>
      </Section>

      {/* ── 03 Boundaries ────────────────────────────────────────────── */}
      <Section surface="navy" texture index="03" label="Boundaries">
        <h2 className="fg-h2" style={{ maxWidth: '20ch' }}>Clear about what <Em>Fintegrity is not.</Em></h2>
        <dl className={styles.notList}>
          {NOT_ROWS.map((r) => (
            <div key={r.not} className={styles.notRow}>
              <dt><span className={styles.notK}>Not</span> {r.not}</dt>
              <dd>{r.is}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* ── 04 Principles ────────────────────────────────────────────── */}
      <Section surface="white" index="04" label="Principles">
        <h2 className="fg-h2" style={{ marginBottom: 40, maxWidth: '22ch' }}>Four principles behind <Em>every product decision.</Em></h2>
        <ol className={styles.principles}>
          {PRINCIPLES.map((p, i) => (
            <li key={p.title} className={styles.principle}>
              <span className={styles.principleN}>{String(i + 1).padStart(2, '0')}</span>
              <h3 className={styles.principleTitle}>{p.title}</h3>
              <p className={styles.principleBody}>{p.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand
        title={<>Talk to <Em>a founder.</Em></>}
        body="Thirty minutes on your setup, the Baseline Standards and where Fintegrity fits, or does not."
        primary={{ href: '/demo?intent=walkthrough', label: 'Talk to a founder' }}
        secondary={{ href: '/founding-partners', label: 'Founding Partners' }}
        location="about-cta"
      />
    </>
  )
}
