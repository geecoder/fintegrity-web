import type { Metadata } from 'next'
import Em from '@/components/ui/Em'
import DaysLeft, { formatDate } from '@/components/ui/DaysLeft'
import ChecklistForm from '@/components/campaign/ChecklistForm'
import ChecklistPreview from '@/components/campaign/ChecklistPreview'
import { BASELINE } from '@/lib/site'
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/config'
import styles from './page.module.css'

export const revalidate = 3600

const TITLE = 'Baseline Ready: the 10-question AML checklist'
const DESCRIPTION = 'Ten questions to test your AML controls against the CBN Baseline Standards before 10 March 2028. A free one-page checklist.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/baseline-ready` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE], title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/baseline-ready` },
}

const BENEFITS = [
  { k: 'Ten questions', v: 'The ones an examiner or sponsor bank could ask, each answerable with a yes or a no.' },
  { k: 'One page', v: 'Print it, take it into your next compliance meeting and score where you stand.' },
  { k: 'A plan', v: 'How to read your score, and what to do in the next 90 days if you have gaps.' },
]

export default function BaselineReadyPage() {
  return (
    <div className={`fg-surface-ledger ${styles.page}`}>
      <div className={`fg-container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className="fg-eyebrow"><span className="fg-eyebrow-dot" aria-hidden="true" />The free checklist</p>
          <h1 className="fg-h1">Ten questions before the CBN AML <Em>deadline.</Em></h1>
          {/* NEEDS COMPLIANCE REVIEW: deadline for other financial institutions */}
          <p className={`fg-body ${styles.lede}`}>
            Automated AML is due by {formatDate(BASELINE.othersDeadline)} for non-bank institutions,{' '}
            <DaysLeft unit /> from today. Test where you stand.
          </p>
        </div>
        <div className={styles.benefitsCol}>
          <ul className={styles.benefits}>
            {BENEFITS.map((b) => (
              <li key={b.k}>
                <span className={styles.benefitKey}>{b.k}</span>
                <span className={styles.benefitVal}>{b.v}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.formCol}>
          <div className={`fg-surface-white ${styles.formPanel}`}>
            <h2 className="fg-h3">Get the Baseline Ready checklist</h2>
            <ChecklistForm location="baseline-ready-landing" />
          </div>
          <div className={styles.preview}><ChecklistPreview /></div>
        </div>
      </div>
    </div>
  )
}
