import type { DecisionCode } from '@/lib/site'
import { DecisionPill, Monogram, ReviewState, type CaseStateLabel } from './parts'
import s from './portal.module.css'

export interface CaseViewProps {
  reference: string
  state: CaseStateLabel
  customer: { name: string; initials: string; id: string; risk: string; tier?: string }
  alerts: { reference: string; rule: string; decision: DecisionCode }[]
  timeline: { time: string; who: string; text: string }[]
  /** Buttons shown at the foot of the case (illustrative only, not interactive). */
  actions?: string[]
}

/** One case: the customer, the alerts grouped in it, and every step taken. Illustrative. */
export default function CaseView({ reference, state, customer, alerts, timeline, actions = ['Close: not suspicious', 'Escalate'] }: CaseViewProps) {
  return (
    <div className={s.view}>
      <div className={s.top}>
        <div>
          <div className={s.crumb}>Cases · {reference}</div>
          <div className={s.heading}>Investigation</div>
        </div>
        <ReviewState state={state} />
      </div>
      <div className={s.split}>
        <div className={s.pane}>
          <div className={s.who}>
            <Monogram initials={customer.initials} />
            <div>
              <span className={s.strong}>{customer.name}</span>
              <span className={`${s.mono} ${s.muted}`}>{customer.id}</span>
            </div>
          </div>
          <dl className={s.kv}>
            <dt>Risk level</dt><dd>{customer.risk}</dd>
            {customer.tier && (<><dt>Tier</dt><dd>{customer.tier}</dd></>)}
            <dt>Alerts in case</dt><dd>{alerts.length}</dd>
          </dl>
          <div className={s.paneTitle}>Alerts</div>
          <ul className={s.checks}>
            {alerts.map((a) => (
              <li key={a.reference}>
                <span><span className={s.mono}>{a.reference}</span><br /><span className={s.muted}>{a.rule}</span></span>
                <DecisionPill decision={a.decision} />
              </li>
            ))}
          </ul>
        </div>
        <div className={s.pane}>
          <div className={s.paneTitle}>Case history</div>
          <ol className={s.timeline}>
            {timeline.map((t, i) => (
              <li key={i}>
                <span className={s.time}>{t.time}</span>
                <span><span className={s.strong}>{t.who}</span> {t.text}</span>
              </li>
            ))}
          </ol>
          {actions.length > 0 && (
            <div className={s.actions} aria-hidden="true">
              {actions.map((a, i) => <span key={a} className={`${s.btn} ${i === 0 ? s.btnPrimary : ''}`}>{a}</span>)}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
