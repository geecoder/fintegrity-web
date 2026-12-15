import styles from './WhatWeDo.module.css'

const DEFAULT_ROWS: [string, string][] = [
  ['Check every transaction against your rules before it settles, and return one decision.', 'Decide your risk appetite, approve the rules and own the outcome of every case.'],
  ['Verify identities and screen customers and counterparties, and queue every possible match for review.', 'Review possible matches and decide whether a hit is a true match.'],
  ['Keep a versioned, time-stamped record of every decision and who touched it.', 'Make filings to the NFIU and answer the examiner, using that record.'],
  ['Provide the technology, the portal and integration support.', 'Appoint the MLRO and keep your AML/CFT programme, policies and training.'],
]

/** "What we do / what stays with you." Fintegrity is a technology provider, not an MLRO. */
export default function WhatWeDo({ rows = DEFAULT_ROWS, title = 'What we do, and what stays with you' }: { rows?: [string, string][]; title?: string }) {
  return (
    <div className={styles.wrap}>
      {/* NEEDS COMPLIANCE REVIEW: division of responsibilities */}
      <h3 className="fg-h3">{title}</h3>
      <div className={styles.table} role="table" aria-label={title}>
        <div className={styles.head} role="row">
          <span role="columnheader" className="fg-label">Fintegrity</span>
          <span role="columnheader" className="fg-label">Your team</span>
        </div>
        {rows.map(([us, you], i) => (
          <div key={i} className={styles.row} role="row">
            <p role="cell">{us}</p>
            <p role="cell">{you}</p>
          </div>
        ))}
      </div>
      <p className="fg-caption">Fintegrity provides technology, not legal or compliance advice.</p>
    </div>
  )
}
