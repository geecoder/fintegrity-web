import type { DecisionCode } from '@/lib/site'
import { DecisionPill, ReviewState, type AlertStateLabel } from './parts'
import s from './portal.module.css'

export interface AlertQueueRow {
  reference: string
  rule: string
  ruleCode: string
  decision: DecisionCode
  customer: string
  segment: string
  age: string
  state: AlertStateLabel
}

interface AlertQueueProps {
  rows: AlertQueueRow[]
  title?: string
  /** Filter chips; the first is shown as selected. */
  filters?: string[]
  /** Index of the row to highlight as selected. */
  active?: number
  environment?: string
}

/** The alert queue: what the compliance team works through, held items first. Illustrative. */
export default function AlertQueue({ rows, title = 'Alerts', filters = ['Held for review', 'Flagged', 'All open'], active, environment = 'Live' }: AlertQueueProps) {
  return (
    <div className={s.view}>
      <div className={s.top}>
        <div>
          <div className={s.crumb}>Transaction monitoring · {environment}</div>
          <div className={s.heading}>{title}</div>
        </div>
        <div className={s.chips}>
          {filters.map((f, i) => <span key={f} className={`${s.chip} ${i === 0 ? s.chipOn : ''}`}>{f}</span>)}
        </div>
      </div>
      <div className={s.scroll}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">Alert</th>
              <th scope="col" className={s.hideSm}>Rule</th>
              <th scope="col">Decision</th>
              <th scope="col" className={s.hideSm}>Segment</th>
              <th scope="col" className={s.hideSm}>Age</th>
              <th scope="col" className={s.hideSm}>State</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.reference} className={i === active ? s.rowActive : undefined}>
                <td><span className={`${s.mono} ${s.nowrap}`}>{r.reference}</span><br /><span className={s.muted}>{r.customer}</span><span className={s.showSm}>{r.rule}</span></td>
                <td className={s.hideSm}><span className={s.strong}>{r.rule}</span><br /><span className={`${s.mono} ${s.muted}`}>{r.ruleCode}</span></td>
                <td><DecisionPill decision={r.decision} /><span className={s.showSm}><ReviewState state={r.state} /></span></td>
                <td className={s.hideSm}>{r.segment}</td>
                <td className={`${s.hideSm} ${s.mono}`}>{r.age}</td>
                <td className={s.hideSm}><ReviewState state={r.state} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
