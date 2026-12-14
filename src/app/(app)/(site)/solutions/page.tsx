import type { Metadata } from 'next'
import Link from 'next/link'
import BreadcrumbJsonLd from '@/components/json-ld/BreadcrumbJsonLd'
import Section from '@/components/ui/Section'
import Em from '@/components/ui/Em'
import CtaBand from '@/components/ui/CtaBand'
import { SEGMENTS } from '@/lib/site'
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/config'
import styles from '@/components/solutions/Solutions.module.css'

const TITLE = 'AML Solutions by Business Model'
const DESCRIPTION = 'Wallets, fintechs, PSPs, remittance, banks and crypto: the failure patterns each one faces and the rules Fintegrity runs before money moves.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/solutions` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE], title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/solutions` },
}

export default function SolutionsPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Solutions', href: '/solutions' }]} />

      <Section surface="ledger" className={styles.hero}>
        <div className={styles.heroText}>
          <p className="fg-label">Solutions</p>
          <h1 className="fg-h1">One decision layer. <Em>Six ways money goes wrong.</Em></h1>
          <p className="fg-lead">Pick your business model. See the three failure patterns we see most, and the rules that answer them.</p>
        </div>
      </Section>

      <Section surface="white" aria-label="Business models">
        <ol className={styles.index}>
          {SEGMENTS.map((s, i) => (
            <li key={s.key} className={styles.indexRow}>
              <Link href={s.href} className={styles.indexLink}>
                <span className={styles.indexN} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className={styles.indexName}>{s.name}</span>
                <span className={styles.indexLine}>{s.line}</span>
                <span className={styles.indexArrow} aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand
        title={<>Your model, your rules, <Em>configured with you.</Em></>}
        body="A 30-minute walkthrough against transaction shapes like yours."
        primary={{ href: '/demo?intent=walkthrough', label: 'Book a demo' }}
        secondary={{ href: '/baseline-standards', label: 'The CBN Baseline Standards' }}
        location="solutions-index-cta"
      />
    </>
  )
}
