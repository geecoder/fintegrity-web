'use client'

import { useId, useRef, useState, type KeyboardEvent } from 'react'
import Link from 'next/link'
import styles from './EightRequirements.module.css'

interface Area {
  area: string
  /** What the Standards ask for, in plain words. */
  asks: string
  covered: string
  how: string
  href: string
  linkLabel: string
  askUs?: boolean
}

/*
 * The eight capability areas, ported from handoff/graphics-src/Info2.dc.html
 * and article 1. NEEDS COMPLIANCE REVIEW: every `area` and `asks` line below
 * (the Standards' areas and their wording), and the coverage claim on each row.
 */
const AREAS: Area[] = [
  { area: 'Customer identification and verification', asks: 'Know who the customer is, with checks that run as they onboard.', covered: 'Verification', how: 'NIN, BVN and CAC checks from the portal, one at a time or a whole file, with a history of every check.', href: '/products/verification', linkLabel: 'Verification' }, // NEEDS COMPLIANCE REVIEW
  { area: 'Risk assessment', asks: 'Rate customers by risk, and reflect those ratings in how the system is configured.', covered: 'Customer lifecycle', how: 'One risk rating per customer from a model your team controls, a policy for each level, and scheduled reviews.', href: '/products/customer-lifecycle', linkLabel: 'Customer lifecycle' }, // NEEDS COMPLIANCE REVIEW
  { area: 'Sanctions screening', asks: 'Screen against sanctions lists, politically exposed persons and adverse media.', covered: 'AML screening', how: 'Screen any person or business. Every possible match waits in one queue until a named person clears or escalates it.', href: '/products/aml-screening', linkLabel: 'AML screening' }, // NEEDS COMPLIANCE REVIEW
  { area: 'Transaction and fraud monitoring', asks: 'Watch transactions across every channel, in real time or near real time.', covered: 'Transaction monitoring', how: 'Every transaction checked against your rules before it settles, with one of four answers: Clear, Flagged, Held for review or Blocked.', href: '/products/transaction-monitoring', linkLabel: 'Transaction monitoring' }, // NEEDS COMPLIANCE REVIEW
  { area: 'Case management', asks: 'Create, assign, prioritise and track cases, with a record of each step.', covered: 'Alerts, reviews, approvals', how: 'Alerts land in one queue. Related alerts group into a case that moves from Created to Reported or Closed, and every move is recorded.', href: '/products/transaction-monitoring#portal', linkLabel: 'See the queue and a case' }, // NEEDS COMPLIANCE REVIEW
  { area: 'Reporting', asks: 'Produce suspicious transaction and currency transaction reports in the formats regulators require.', covered: 'NFIU reporting', how: 'A report starts from the case and the customer record. Filing needs a second person to approve it.', href: '/products/transaction-monitoring#portal', linkLabel: 'See a case' }, // NEEDS COMPLIANCE REVIEW
  { area: 'Audit and governance', asks: 'Keep a tamper-proof trail of system and user activity, under a documented governance framework.', covered: 'Approvals and history', how: 'Every screening, alert and case is recorded before the answer returns. Rule changes are versioned and promoted to production on purpose.', href: '/products/transaction-monitoring#evidence', linkLabel: 'See the evidence' }, // NEEDS COMPLIANCE REVIEW
  { area: 'Data protection', asks: 'Handle all of it in line with the Nigeria Data Protection Act.', covered: 'Ask us', how: 'Data protection is a shared duty. Ask us how Fintegrity handles personal data and what stays with you.', href: '/security', linkLabel: 'Security and data handling', askUs: true }, // NEEDS COMPLIANCE REVIEW
]

/**
 * "Eight requirements. One platform." An interactive map: the Standards'
 * areas on the left, what covers each in Fintegrity on the right. A vertical
 * tab list (arrow keys, Home, End); every mapping is visible without clicking.
 */
export default function EightRequirements() {
  const [active, setActive] = useState(0)
  const uid = useId()
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const a = AREAS[active]

  const go = (i: number) => {
    const n = (i + AREAS.length) % AREAS.length
    setActive(n)
    refs.current[n]?.focus()
  }
  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, () => void> = {
      ArrowDown: () => go(active + 1), ArrowRight: () => go(active + 1),
      ArrowUp: () => go(active - 1), ArrowLeft: () => go(active - 1),
      Home: () => go(0), End: () => go(AREAS.length - 1),
    }
    const fn = map[e.key]
    if (fn) { e.preventDefault(); fn() }
  }

  return (
    <div className={styles.map}>
      <div className={styles.cols} aria-hidden="true">
        <span className="fg-label">The Standards ask for</span>
        <span className="fg-label">In Fintegrity</span>
      </div>
      <div className={styles.body}>
        <div role="tablist" aria-orientation="vertical" aria-label="The eight areas" className={styles.list} onKeyDown={onKey}>
          {AREAS.map((r, i) => (
            <button
              key={r.area}
              ref={(el) => { refs.current[i] = el }}
              type="button"
              role="tab"
              id={`${uid}-t${i}`}
              aria-selected={i === active}
              aria-controls={`${uid}-panel`}
              tabIndex={i === active ? 0 : -1}
              className={styles.row}
              onClick={() => setActive(i)}
            >
              <span className={styles.n}>{i + 1}</span>
              <span className={styles.area}>{r.area}</span>
              <span className={styles.arrow} aria-hidden="true">→</span>
              <span className={`${styles.covered} ${r.askUs ? styles.askUs : ''}`}>{r.covered}</span>
            </button>
          ))}
        </div>
        <div role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-t${active}`} className={styles.panel} tabIndex={0}>
          <p className="fg-label">{String(active + 1).padStart(2, '0')} · The Standards ask</p>
          <p className={styles.asks}>{a.asks}</p>
          <p className="fg-label">In Fintegrity · {a.covered}</p>
          <p className={styles.how}>{a.how}</p>
          <Link href={a.href} className="fg-arrow-link">{a.linkLabel} <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </div>
  )
}
