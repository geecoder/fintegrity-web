'use client'

import { useId, useRef, useState, type KeyboardEvent } from 'react'
import StatePill from '@/components/ui/StatePill'
import { CodeBlock } from '@/components/product/CodeSample'
import { TX_SCENARIOS, json } from '@/components/product/api-samples'
import { trackMarketingEvent } from '@/lib/analytics'
import styles from './DecisionTheatre.module.css'

/**
 * "See a decision happen." Four sandbox transactions, one per decision. The
 * request and response are field for field the published API
 * (POST /v1/transactions); see components/product/api-samples.ts.
 */
export default function DecisionTheatre({ location = 'home' }: { location?: string }) {
  const [index, setIndex] = useState(0)
  const uid = useId()
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const s = TX_SCENARIOS[index]
  const fired = s.response.alerts as { rule_code: string; rule_name: string; decision: string }[]
  const monitored = s.response.monitored as { rule_code: string; rule_name: string }[]

  const choose = (i: number, focus = false) => {
    const n = (i + TX_SCENARIOS.length) % TX_SCENARIOS.length
    setIndex(n)
    if (focus) tabs.current[n]?.focus()
    trackMarketingEvent('Decision Demo Interacted', { location, scenario: TX_SCENARIOS[n].key })
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); choose(index + 1, true) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); choose(index - 1, true) }
  }
  const tx = s.request.transaction as { tx_base_amount: number }

  return (
    <div className={styles.theatre}>
      <div role="tablist" aria-label="Choose a transaction" className={styles.tabs} onKeyDown={onKey}>
        {TX_SCENARIOS.map((t, i) => (
          <button
            key={t.key}
            ref={(el) => { tabs.current[i] = el }}
            type="button"
            role="tab"
            id={`${uid}-${t.key}`}
            aria-selected={i === index}
            aria-controls={`${uid}-panel`}
            tabIndex={i === index ? 0 : -1}
            className={styles.tab}
            onClick={() => choose(i)}
          >
            <span className={styles.tabN}>{String(i + 1).padStart(2, '0')}</span>
            {t.tab}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-${s.key}`} className={styles.panel}>
        <div className={styles.summary}>
          <p className="fg-label">Decision</p>
          <div className={styles.decision}><StatePill state={s.decision} /></div>
          <p className={styles.money}>{s.money}</p>
          <p className={styles.note}>{s.note}</p>
          <dl className={styles.facts}>
            <div><dt>Amount</dt><dd className="fg-num">NGN {tx.tx_base_amount.toLocaleString('en-GB')}</dd></div>
            <div><dt>system_action</dt><dd className={styles.code}>{String(s.response.system_action)}</dd></div>
            <div><dt>Rules that fired</dt><dd>{fired.length ? fired.map((a) => `${a.rule_code} · ${a.rule_name}`).join(', ') : 'None'}</dd></div>
            {monitored.length > 0 && <div><dt>Monitored only</dt><dd>{monitored.map((m) => `${m.rule_code} · ${m.rule_name}`).join(', ')}</dd></div>}
          </dl>
        </div>
        <div className={styles.code2}>
          <CodeBlock label="Request" meta="POST /v1/transactions" code={json(s.request)} tall />
          <CodeBlock label="Response" meta="200 OK" code={json(s.response)} tall />
        </div>
      </div>
      <p className={styles.caption}>Sandbox examples in the shape of the published API reference. Amounts are in naira.</p>
    </div>
  )
}
