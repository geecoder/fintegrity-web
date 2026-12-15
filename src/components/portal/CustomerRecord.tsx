import type { ReactNode } from 'react'
import type { DecisionCode } from '@/lib/site'
import { DecisionPill, Monogram, ReviewState } from './parts'
import s from './portal.module.css'

export interface CustomerRecordProps {
  name: string
  initials: string
  customerId: string
  facts: { label: string; value: ReactNode }[]
  checks: { label: string; result: string }[]
  decisions?: { tx: string; when: string; decision: DecisionCode }[]
  title?: string
}

/** One customer record: identity checks, screening, risk and recent decisions in one place. Illustrative. */
export default function CustomerRecord({ name, initials, customerId, facts, checks, decisions, title = 'Customer' }: CustomerRecordProps) {
  return (
    <div className={s.view}>
      <div className={s.top}>
        <div className={s.who}>
          <Monogram initials={initials} large />
          <div>
            <span className={s.crumb}>{title}</span>
            <span className={s.heading}>{name}</span>
            <span className={`${s.mono} ${s.muted}`}>{customerId}</span>
          </div>
        </div>
      </div>
      <div className={s.split}>
        <div className={s.pane}>
          <div className={s.paneTitle}>Profile</div>
          <dl className={s.kv}>
            {facts.map((f) => (<FactRow key={f.label} label={f.label} value={f.value} />))}
          </dl>
        </div>
        <div className={s.pane}>
          <div className={s.paneTitle}>Checks</div>
          <ul className={s.checks}>
            {checks.map((c) => (<li key={c.label}><span>{c.label}</span><ReviewState state={c.result} /></li>))}
          </ul>
          {decisions && decisions.length > 0 && (
            <>
              <div className={s.paneTitle}>Recent decisions</div>
              <ul className={s.checks}>
                {decisions.map((d) => (
                  <li key={d.tx}><span><span className={s.mono}>{d.tx}</span><br /><span className={s.muted}>{d.when}</span></span><DecisionPill decision={d.decision} /></li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

function FactRow({ label, value }: { label: string; value: ReactNode }) {
  return (<><dt>{label}</dt><dd>{value}</dd></>)
}
