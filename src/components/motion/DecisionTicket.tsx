'use client'

import { useEffect, useRef, useState } from 'react'
import StatePill from '@/components/ui/StatePill'
import type { DecisionCode } from '@/lib/site'
import styles from './DecisionTicket.module.css'

export interface TicketRow {
  ref: string
  customer: string
  amount: string
  rule: string
  state: DecisionCode
}

const CHECKS = ['Identity', 'Screening', 'Monitoring', 'Customer risk']

const ACTION: Record<DecisionCode, string> = {
  CLEAR: 'Payment goes through.',
  FLAGGED: 'Payment goes through, flagged for a person to look at.',
  HELD_FOR_REVIEW: 'The money waits while a person reviews it.',
  BLOCKED: 'Stopped before the money moves.',
}

/** Phase timings in ms: request, checks, rule, decision, hold. */
const PHASES = [700, 1400, 700, 2900]

/**
 * A single payment, decided in the path (brief §4.7: show cause and effect).
 * Cycles through the segment's illustrative rows: the request arrives, the
 * checks run, a rule fires, and the decision lands with what happens to the
 * money. Server render and reduced motion show the first row fully decided.
 * The loop pauses when off-screen or when the tab is hidden.
 */
export default function DecisionTicket({ rows, label }: { rows: TicketRow[]; label: string }) {
  const [i, setI] = useState(0)
  const [phase, setPhase] = useState(PHASES.length - 1)
  const [running, setRunning] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  // Start and stop with visibility.
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let onScreen = false
    const sync = () => setRunning(onScreen && document.visibilityState === 'visible')
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; sync() }, { threshold: 0.25 })
    io.observe(el)
    document.addEventListener('visibilitychange', sync)
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', sync) }
  }, [])

  // Advance one phase at a time while running.
  useEffect(() => {
    if (!running) return
    const t = window.setTimeout(() => {
      if (phase >= PHASES.length - 1) {
        setI((n) => (n + 1) % rows.length)
        setPhase(0)
      } else {
        setPhase((p) => p + 1)
      }
    }, PHASES[phase])
    return () => window.clearTimeout(t)
  }, [running, phase, rows.length])

  const row = rows[i]
  return (
    <figure className={styles.wrap}>
      <p className="fg-visually-hidden">
        {label}: an illustrative payment request is checked before the money moves and comes back with one decision.
      </p>
      <div ref={ref} className={styles.ticket} data-phase={phase} data-running={running || undefined} aria-hidden="true">
        <div className={styles.head}>
          <span className={styles.kicker}>Payment request</span>
          <span className={styles.ref} key={`r${i}`}>{row.ref}</span>
        </div>

        <dl className={styles.fields} key={`f${i}`}>
          <div><dt>Customer</dt><dd>{row.customer}</dd></div>
          <div><dt>Amount</dt><dd className={styles.amount}>{row.amount}</dd></div>
        </dl>

        <ol className={styles.checks}>
          {CHECKS.map((c, n) => (
            <li key={c} style={{ ['--n' as string]: n }}>{c}</li>
          ))}
        </ol>

        <div className={styles.rule}>
          <span className={styles.ruleK}>Rule</span>
          <code>{row.rule}</code>
        </div>

        <div className={styles.decision}>
          <span className={styles.stamp}><StatePill state={row.state} /></span>
          <span className={styles.action}>{ACTION[row.state]}</span>
        </div>

        <div className={styles.rail}><span key={`b${i}`} /></div>
      </div>
      <figcaption className={styles.caption}>
        <span>{label}</span>
        <span>Illustrative data</span>
      </figcaption>
    </figure>
  )
}
