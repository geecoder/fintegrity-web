'use client'

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import styles from './ApiSteps.module.css'

export interface ApiStep {
  label: string
  tag: string
  title: ReactNode
  body: ReactNode
  panel: ReactNode
}

/**
 * The Decision API integration as four steps on one row of tabs. Text on the
 * left, the code or table for that step on the right. Arrow keys move between
 * steps; the panel cross-fades (not under reduced motion).
 */
export default function ApiSteps({ steps }: { steps: ApiStep[] }) {
  const [active, setActive] = useState(0)
  const uid = useId()
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  const go = (i: number) => {
    const n = (i + steps.length) % steps.length
    setActive(n)
    tabs.current[n]?.focus()
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); go(active + 1) }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); go(active - 1) }
    else if (e.key === 'Home') { e.preventDefault(); go(0) }
    else if (e.key === 'End') { e.preventDefault(); go(steps.length - 1) }
  }

  const s = steps[active]
  return (
    <div className={styles.wrap}>
      <div role="tablist" aria-label="Integration steps" className={styles.tabs} onKeyDown={onKey} style={{ ['--i' as string]: active, ['--n' as string]: steps.length }}>
        {steps.map((st, i) => (
          <button
            key={st.label}
            ref={(el) => { tabs.current[i] = el }}
            role="tab"
            type="button"
            id={`${uid}-t${i}`}
            aria-selected={i === active}
            aria-controls={`${uid}-p`}
            tabIndex={i === active ? 0 : -1}
            className={styles.tab}
            onClick={() => setActive(i)}
          >
            <span className={styles.n}>{String(i + 1).padStart(2, '0')}</span>
            <span className={styles.tabLabel}>{st.label}</span>
          </button>
        ))}
        <span className={styles.bar} aria-hidden="true" />
      </div>

      <div role="tabpanel" id={`${uid}-p`} aria-labelledby={`${uid}-t${active}`} className={styles.panel} key={active}>
        <div className={styles.text}>
          <code className={styles.tag}>{s.tag}</code>
          <h3 className={styles.title}>{s.title}</h3>
          <div className={styles.body}>{s.body}</div>
          {active < steps.length - 1 && (
            <button type="button" className={`fg-arrow-link ${styles.next}`} onClick={() => go(active + 1)}>
              Next: {steps[active + 1].label} <span aria-hidden="true">→</span>
            </button>
          )}
        </div>
        <div className={styles.art}>{s.panel}</div>
      </div>
    </div>
  )
}
