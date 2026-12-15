import { ReviewState } from './parts'
import { human } from '@/lib/human'
import s from './portal.module.css'

export interface WatchlistHitRow {
  name: string
  entity: 'Individual' | 'Business'
  listType: 'Sanctions' | 'PEP' | 'Adverse media'
  score: number
  match: 'MATCH' | 'POSSIBLE_MATCH'
  state: 'Waiting' | 'Cleared' | 'Escalated'
  age: string
}

/** The watch-list hits queue: every possible match waits here for a named person. Illustrative. */
export default function WatchlistHits({ rows, active }: { rows: WatchlistHitRow[]; active?: number }) {
  return (
    <div className={s.view}>
      <div className={s.top}>
        <div>
          <div className={s.crumb}>AML screening · Live</div>
          <div className={s.heading}>Watch-list hits</div>
        </div>
        <div className={s.chips}><span className={`${s.chip} ${s.chipOn}`}>Waiting</span><span className={s.chip}>Escalated</span><span className={s.chip}>Cleared</span></div>
      </div>
      <div className={s.scroll}>
        <table className={s.table}>
          <thead>
            <tr><th scope="col">Name</th><th scope="col">List</th><th scope="col">Score</th><th scope="col" className={s.hideSm}>Match</th><th scope="col" className={s.hideSm}>Age</th><th scope="col">State</th></tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.name} className={i === active ? s.rowActive : undefined}>
                <td><span className={s.strong}>{r.name}</span><br /><span className={s.muted}>{r.entity}</span></td>
                <td>{r.listType}</td>
                <td className={s.mono}>{r.score}</td>
                <td className={s.hideSm}>{human(r.match)}</td>
                <td className={`${s.hideSm} ${s.mono}`}>{r.age}</td>
                <td><ReviewState state={r.state} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
