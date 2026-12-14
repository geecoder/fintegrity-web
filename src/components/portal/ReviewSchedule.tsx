import { ReviewState } from './parts'
import s from './portal.module.css'

export interface ReviewRow {
  customer: string
  risk: 'Low' | 'Medium' | 'High'
  lastReview: string
  due: string
  state: 'On schedule' | 'Due' | 'Overdue'
}

/** Scheduled customer reviews, so a rating is revisited instead of left to age. Illustrative. */
export default function ReviewSchedule({ rows }: { rows: ReviewRow[] }) {
  return (
    <div className={s.view}>
      <div className={s.top}>
        <div>
          <div className={s.crumb}>Customer lifecycle · Live</div>
          <div className={s.heading}>Reviews</div>
        </div>
        <div className={s.chips}><span className={`${s.chip} ${s.chipOn}`}>Due this month</span><span className={s.chip}>High risk</span></div>
      </div>
      <div className={s.scroll}>
        <table className={s.table}>
          <thead><tr><th scope="col">Customer</th><th scope="col">Risk</th><th scope="col" className={s.hideSm}>Last review</th><th scope="col">Due</th><th scope="col">State</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.customer}>
                <td className={s.strong}>{r.customer}</td>
                <td>{r.risk}</td>
                <td className={`${s.hideSm} ${s.mono}`}>{r.lastReview}</td>
                <td className={s.mono}>{r.due.replace(" ", "\u00a0")}</td>
                <td><ReviewState state={r.state} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
