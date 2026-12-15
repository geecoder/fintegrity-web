import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import BreadcrumbJsonLd from '@/components/json-ld/BreadcrumbJsonLd'
import Section from '@/components/ui/Section'
import Em from '@/components/ui/Em'
import CtaBand from '@/components/ui/CtaBand'
import ButtonLink from '@/components/ui/ButtonLink'
import CountdownChip from '@/components/ui/CountdownChip'
import PortalView from '@/components/solutions/PortalView'
import SegmentScene from '@/components/solutions/SegmentScene'
import { SEGMENT_COPY, getSegment } from '@/components/solutions/segments'
import { SEGMENTS } from '@/lib/site'
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/config'
import styles from '@/components/solutions/Solutions.module.css'

export const dynamicParams = false
export const revalidate = 3600

export function generateStaticParams() {
  return SEGMENTS.map((s) => ({ segment: s.key }))
}

type Params = { params: Promise<{ segment: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { segment } = await params
  const s = getSegment(segment)
  if (!s) return {}
  const url = `${SITE_URL}/solutions/${s.key}`
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: url },
    openGraph: {
    images: [DEFAULT_OG_IMAGE], title: s.metaTitle, description: s.metaDescription, url },
  }
}

export default async function SegmentPage({ params }: Params) {
  const { segment } = await params
  const s = getSegment(segment)
  const site = SEGMENTS.find((x) => x.key === segment)
  if (!s || !site) notFound()

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Solutions', href: '/solutions' }, { name: site.name, href: site.href }]} />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <Section surface="ledger" className={styles.hero}>
        <div className={styles.heroGrid}>
          <div className={styles.heroText}>
            <p className={styles.crumbs}><Link href="/solutions">Solutions</Link> <span aria-hidden="true">/</span> {site.name}</p>
            <h1 className="fg-h1">{s.headline}<Em>{s.headlineEm}</Em></h1>
            <p className="fg-lead">{s.lede}</p>
            <div className="fg-btn-row">
              <ButtonLink href="/demo?intent=walkthrough" location={`segment-${s.key}-hero`} eventProps={{ segment: s.key }}>Book a demo</ButtonLink>
              <ButtonLink href="#rules" variant="secondary" location={`segment-${s.key}-hero`}>See the rules</ButtonLink>
            </div>
            <div className={styles.heroFor}>
              <p className="fg-body-sm"><span className="fg-label">For</span> {s.audience}. {site.line}</p>
              <CountdownChip />
            </div>
          </div>
          <div className={styles.heroTicket}>
            <SegmentScene segment={s.key} />
          </div>
        </div>
      </Section>

      {/* ── 01 What goes wrong ───────────────────────────────────────── */}
      <Section surface="white" index="01" label="What goes wrong">
        <h2 className="fg-h2" style={{ maxWidth: '22ch', marginBottom: 40 }}>Three failure patterns <Em>we see most.</Em></h2>
        <ol className={styles.risks}>
          {s.risks.map((r, i) => (
            <li key={r} className={styles.risk}>
              <span className={styles.riskN} aria-hidden="true">{i + 1}</span>
              <h3 className={styles.riskTitle}>{r}</h3>
              <p className={styles.riskNote}>{s.riskNotes[i]}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ── 02 Rules that answer them ────────────────────────────────── */}
      <Section surface="ledger" index="02" label="The rules that answer them" id="rules">
        <div className={styles.rulesGrid}>
          <div className={styles.stack}>
            <h2 className="fg-h2">A rule for each pattern, <Em>run before money moves.</Em></h2>
            <p className="fg-body">
              Each payment is checked against the customer’s risk state and these rules, and comes back with one decision:
              Clear, Flagged, Held for review or Blocked. Thresholds are set with your compliance team and tuned against your
              own history before they go live.
            </p>
          </div>
          <ol className={styles.rules}>
            {s.rules.map((r, i) => (
              <li key={r.name} className={styles.rule}>
                <span className={styles.ruleAnswers} aria-label={`Answers pattern ${i + 1}`}>{i + 1}</span>
                <code className={styles.ruleName}>{r.name}</code>
                <span className={styles.ruleNote}>{r.note}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className={styles.portalWrap}>
          <PortalView segment={s} />
        </div>
      </Section>

      {/* ── 03 Related reading ───────────────────────────────────────── */}
      <Section surface="white" index="03" label="Related reading">
        <ul className={styles.reading}>
          {s.reading.map((r) => (
            <li key={r.href} className={styles.readingItem}>
              <span className="fg-label">{r.kind}</span>
              <Link href={r.href} className={styles.readingTitle}>{r.title}</Link>
            </li>
          ))}
        </ul>
        <nav aria-label="Other business models" className={styles.others}>
          {SEGMENT_COPY.filter((x) => x.key !== s.key).map((x) => (
            <Link key={x.key} href={`/solutions/${x.key}`}>{x.audience}</Link>
          ))}
        </nav>
      </Section>

      <CtaBand
        title={<>See these rules on <Em>transactions like yours.</Em></>}
        body="A 30-minute walkthrough with the team that builds Fintegrity."
        primary={{ href: '/demo?intent=walkthrough', label: 'Book a demo' }}
        location={`segment-${s.key}-cta`}
      />
    </>
  )
}
