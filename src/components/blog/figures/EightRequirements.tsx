import { PortedFigure, BoardHead, BoardFoot } from './Figure'
import styles from './Figures.module.css'

/* NEEDS COMPLIANCE REVIEW: the eight capability areas as named in the Standards */
const ROWS: [string, string | null][] = [
  ['Customer identification and verification', 'Verification'],
  ['Risk assessment', 'Customer lifecycle'],
  ['Sanctions screening', 'AML screening'],
  ['Transaction and fraud monitoring', 'Transaction monitoring'],
  ['Case management', 'Alerts, reviews, approvals'],
  ['Reporting', 'NFIU reporting'],
  ['Audit and governance', 'Approvals and history'],
  ['Data protection', null],
]

/** "Eight requirements. One platform." Ported from handoff/graphics-src/Info2.dc.html. */
export default function EightRequirements() {
  return (
    <PortedFigure
      name="eight-requirements"
      surface="ledger"
      label="The eight capability areas mapped to Fintegrity"
      caption="The eight capability areas in the Standards, and where each one lives in Fintegrity."
    >
      <BoardHead right="The map" />
      <p className={styles.boardTitle}>
        Eight requirements. <em className="fg-em">One platform.</em>
      </p>
      <table className={styles.mapTable}>
        <thead>
          <tr>
            <th scope="col"><span className="fg-visually-hidden">Number</span></th>
            <th scope="col">The Standards ask for</th>
            <th scope="col">In Fintegrity</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([req, where], i) => (
            <tr key={req}>
              <td className={styles.mapNum}>{i + 1}</td>
              <td className={styles.mapReq}>{req}</td>
              <td className={where ? styles.mapWhere : styles.mapAsk}>
                <svg aria-hidden="true" width="22" height="12" viewBox="0 0 28 14" className={styles.mapArrow}>
                  <path d="M0 7H24M18 1l7 6-7 6" fill="none" stroke="currentColor" strokeWidth="2.5" />
                </svg>
                {where ?? 'Ask us'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <BoardFoot figure="4">products, one portal</BoardFoot>
    </PortedFigure>
  )
}
