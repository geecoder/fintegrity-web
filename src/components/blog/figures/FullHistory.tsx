import { PortedFigure, BoardHead, BoardFoot } from './Figure'
import styles from './Figures.module.css'

const ROWS: [string, string][] = [
  ['The identity checks run at onboarding', 'Verification'],
  ['Every screening and each match decision', 'AML screening'],
  ['The risk rating, and each time it changed', 'Customer lifecycle'],
  ['Their transactions', 'Transaction monitoring'],
  ['Every alert those transactions raised', 'Transaction monitoring'],
  ['Who reviewed each alert, and the outcome', 'Reviews'],
  ['Every approval, and who gave it', 'Approvals'],
]

/** "Seven things in a full history." Ported from handoff/graphics-src/Info4.dc.html. */
export default function FullHistory() {
  return (
    <PortedFigure
      name="full-history"
      surface="ledger"
      label="Seven things in a full customer history"
      caption="What a full customer history holds, and where each record sits in Fintegrity."
    >
      <BoardHead right="The evidence" />
      <p className={styles.boardTitle}>
        Seven things in a <em className="fg-em">full history.</em>
      </p>
      <ol className={styles.historyList}>
        {ROWS.map(([what, where], i) => (
          <li key={what} className={styles.historyRow}>
            <span className={styles.historyNum} aria-hidden="true">{i + 1}</span>
            <span className={styles.historyWhat}>{what}</span>
            <span className={styles.historyWhere}>{where}</span>
          </li>
        ))}
      </ol>
      <BoardFoot figure="24">hours to produce them</BoardFoot>
    </PortedFigure>
  )
}
