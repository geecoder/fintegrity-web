import BrowserFrame from '@/components/ui/BrowserFrame'
import StatePill from '@/components/ui/StatePill'
import type { SegmentCopy } from './segments'
import styles from './Solutions.module.css'

/** One illustrative portal screen for a segment: a decision queue with fictional rows. */
export default function PortalView({ segment }: { segment: SegmentCopy }) {
  const { portal } = segment
  return (
    <BrowserFrame caption={`${portal.title} · ${segment.audience}`}>
      <div className={styles.portal}>
        <div className={styles.portalHead}>
          <p className={styles.portalTitle}>{portal.title}</p>
          <p className={styles.portalFilter}>{portal.filter}</p>
        </div>
        <div className={styles.portalScroll}>
          <table className={styles.portalTable}>
            <caption className="fg-visually-hidden">{portal.title} with illustrative decisions</caption>
            <thead>
              <tr>
                <th scope="col">Ref</th>
                <th scope="col">Party</th>
                <th scope="col" className={styles.num}>Amount</th>
                <th scope="col">Rule</th>
                <th scope="col">Decision</th>
                <th scope="col" className={styles.num}>Age</th>
              </tr>
            </thead>
            <tbody>
              {portal.rows.map((r) => (
                <tr key={r.ref + r.rule}>
                  <td className={styles.mono}>{r.ref}</td>
                  <td>{r.customer}</td>
                  <td className={`${styles.num} fg-num`}>{r.amount}</td>
                  <td className={styles.mono}>{r.rule}</td>
                  <td><StatePill state={r.state} /></td>
                  <td className={`${styles.num} fg-num`}>{r.age}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </BrowserFrame>
  )
}
