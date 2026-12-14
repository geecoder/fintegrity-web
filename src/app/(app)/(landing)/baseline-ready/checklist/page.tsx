import type { Metadata } from 'next'
import { Mark } from '@/components/brand/Logo'
import { formatDate } from '@/components/ui/DaysLeft'
import { CHECKLIST, AREAS } from '@/components/hub/baseline'
import { BASELINE, COMPANY } from '@/lib/site'
import { SITE_URL } from '@/lib/config'
import styles from './page.module.css'

/**
 * The Baseline Ready checklist as a print-styled page. scripts/build-checklist-pdf.mjs
 * prints this route to public/downloads/baseline-ready-checklist.pdf. Not for search.
 * The PDF is a static file, so it carries dates, not a live day count.
 */
export const metadata: Metadata = {
  title: 'Baseline Ready checklist (print)',
  robots: { index: false, follow: false },
  alternates: { canonical: `${SITE_URL}/baseline-ready` },
}

export default function ChecklistPrintPage() {
  return (
    <div className={styles.screen}>
      <article className={styles.sheet} aria-label="The Baseline Ready checklist">
        <header className={styles.top}>
          <span className={styles.series}>Baseline Ready</span>
          <span className={styles.brand}><Mark size={18} /> Fintegrity</span>
        </header>

        <h1 className={styles.title}>Are you <em>Baseline Ready?</em></h1>
        {/* NEEDS COMPLIANCE REVIEW: dates and the eight-area framing */}
        <p className={styles.intro}>
          Ten questions to test your automated AML controls against the CBN Baseline Standards. Deadline for banks:{' '}
          <strong>{formatDate(BASELINE.banksDeadline)}</strong>. For other financial institutions:{' '}
          <strong>{formatDate(BASELINE.othersDeadline)}</strong>. Score one point for every question you can answer
          “yes, and I can show it”.
        </p>

        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col" className={styles.colN}>#</th>
              <th scope="col">Question</th>
              <th scope="col" className={styles.colBox}>Yes, and I can show it</th>
              <th scope="col" className={styles.colEv}>Evidence or owner</th>
            </tr>
          </thead>
          <tbody>
            {CHECKLIST.map((c, i) => (
              <tr key={c.q}>
                <td className={styles.colN}>{String(i + 1).padStart(2, '0')}</td>
                <td>
                  <span className={styles.q}>{c.q}</span>
                  <span className={styles.ep}>Episode {c.ep}</span>
                </td>
                <td className={styles.colBox}><span className={styles.box} aria-hidden="true" /></td>
                <td className={styles.colEv}><span className={styles.line} aria-hidden="true" /></td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className={styles.score}>
          <p className={styles.scoreLabel}>Your score <span className={styles.scoreBox} aria-hidden="true" /> / 10</p>
          <div className={styles.bands}>
            <div><b>8 to 10</b><span>Baseline Ready. Use the time to test, not to build. Run the 24-hour evidence test quarterly.</span></div>
            <div><b>5 to 7</b><span>Gaps, with time to close them. Rank your “no” answers by how many transactions they touch. Close the top two this quarter.</span></div>
            <div><b>0 to 4</b><span>Start this quarter, with question 10. Without an owner and a budget, none of the others will move.</span></div>
          </div>
        </div>

        <div className={styles.lower}>
          <div>
            <p className={styles.h}>A 90-day plan</p>
            <ol className={styles.plan}>
              <li><b>Days 1 to 30.</b> Map your tools against the eight capability areas. Name an owner.</li>
              <li><b>Days 31 to 60.</b> Decide build or buy for each gap, and shortlist.</li>
              <li><b>Days 61 to 90.</b> Begin integration on the highest-volume gap, usually monitoring.</li>
            </ol>
          </div>
          <div>
            <p className={styles.h}>The eight capability areas</p>
            <ol className={styles.areas}>
              {AREAS.map((a) => <li key={a.n}>{a.name}</li>)}
            </ol>
          </div>
        </div>

        <footer className={styles.foot}>
          <p>Read the series and the dates: getfintegrity.com/baseline-standards</p>
          <p>
            {COMPANY.legalName}, RC {COMPANY.rcNumber}, {COMPANY.city}. Fintegrity provides technology, not legal or
            compliance advice. This checklist summarises public commentary on the Standards; refer to the official CBN
            publication for the full text and your obligations.
          </p>
        </footer>
      </article>
    </div>
  )
}
