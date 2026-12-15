import s from './portal.module.css'
import { human } from '@/lib/human'

export type VerificationStatus = 'VERIFIED' | 'NOT_VERIFIED' | 'NOT_FOUND' | 'PENDING' | 'FAILED'

export interface VerificationRow {
  reference: string
  type: string
  subject: string
  status: VerificationStatus
  match: string
  when: string
}

const TONE: Record<VerificationStatus, string> = { VERIFIED: s.stDone, NOT_VERIFIED: s.stBad, NOT_FOUND: s.stEsc, PENDING: s.stOpen, FAILED: s.stEsc }

/** The searchable history of identity checks. Status values are the API's. Illustrative. */
export default function VerificationHistory({ rows, title = 'Verification history' }: { rows: VerificationRow[]; title?: string }) {
  return (
    <div className={s.view}>
      <div className={s.top}>
        <div>
          <div className={s.crumb}>Verification · Live</div>
          <div className={s.heading}>{title}</div>
        </div>
        <div className={s.chips}><span className={`${s.chip} ${s.chipOn}`}>All checks</span><span className={s.chip}>Bulk uploads</span></div>
      </div>
      <div className={s.scroll}>
        <table className={s.table}>
          <thead><tr><th scope="col">Reference</th><th scope="col">Check</th><th scope="col" className={s.hideSm}>Details match</th><th scope="col">Status</th><th scope="col" className={s.hideSm}>When</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.reference}>
                <td><span className={s.mono}>{r.reference}</span><br /><span className={s.muted}>{r.subject}</span></td>
                <td className={s.mono}>{r.type}</td>
                <td className={s.hideSm}>{r.match}</td>
                <td><span className={`${s.st} ${TONE[r.status]}`}>{human(r.status)}</span></td>
                <td className={`${s.hideSm} ${s.mono}`}>{r.when}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
