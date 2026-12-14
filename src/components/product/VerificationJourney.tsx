'use client'

import { useId, useRef, useState, type KeyboardEvent } from 'react'
import BrowserFrame from '@/components/ui/BrowserFrame'
import CustomerRecord, { type CustomerRecordProps } from '@/components/portal/CustomerRecord'
import styles from './VerificationJourney.module.css'

interface JourneyStep { title: string; body: string; record: CustomerRecordProps }

const BASE = { name: 'Amaka Eze', initials: 'AE', customerId: 'Customer ending 3307' }
const FACTS = (risk: string, tier: string, review: string) => [
  { label: 'Type', value: 'Retail · sole trader' }, { label: 'Tier', value: tier }, { label: 'Risk level', value: risk }, { label: 'Next review', value: review },
]

/* Fictional customer, illustrative data. */
const STEPS: JourneyStep[] = [
  { title: 'New customer', body: 'The customer signs up and gives their details and consent.', record: { ...BASE, facts: FACTS('Not rated', 'Not set', 'Not scheduled'), checks: [{ label: 'NIN', result: 'Waiting' }, { label: 'BVN', result: 'Waiting' }, { label: 'Sanctions and PEP', result: 'Waiting' }] } },
  { title: 'Verify identity', body: 'NIN and BVN are checked at source and compared with what the customer gave you.', record: { ...BASE, facts: FACTS('Not rated', 'Not set', 'Not scheduled'), checks: [{ label: 'NIN', result: 'Cleared' }, { label: 'BVN', result: 'Cleared' }, { label: 'Sanctions and PEP', result: 'Waiting' }] } },
  { title: 'Screen', body: 'The name is screened. A possible match would wait in the hits queue for a person.', record: { ...BASE, facts: FACTS('Not rated', 'Not set', 'Not scheduled'), checks: [{ label: 'NIN', result: 'Cleared' }, { label: 'BVN', result: 'Cleared' }, { label: 'Sanctions and PEP', result: 'Cleared' }] } },
  { title: 'Risk-rate', body: 'A risk model your team controls sets the rating; a policy sets the tier and the review date.', record: { ...BASE, facts: FACTS('Medium', 'Tier 2', '14 Jan 2028'), checks: [{ label: 'NIN', result: 'Cleared' }, { label: 'BVN', result: 'Cleared' }, { label: 'Sanctions and PEP', result: 'Cleared' }] } },
  { title: 'Ready for decisions', body: 'Tier and risk level travel with every transaction, so monitoring acts on them.', record: { ...BASE, facts: FACTS('Medium', 'Tier 2', '14 Jan 2028'), checks: [{ label: 'NIN', result: 'Cleared' }, { label: 'BVN', result: 'Cleared' }, { label: 'Sanctions and PEP', result: 'Cleared' }], decisions: [{ tx: 'NIP transfer · NGN 250,000', when: 'Today 11:09', decision: 'CLEAR' }] } },
]

/** "How it works" on the Verification page: a vertical step list; choosing a step changes the portal view. */
export default function VerificationJourney() {
  const [active, setActive] = useState(0)
  const uid = useId()
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const go = (i: number) => { const n = (i + STEPS.length) % STEPS.length; setActive(n); refs.current[n]?.focus() }
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); go(active + 1) }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1) }
  }
  return (
    <div className={styles.journey}>
      <div role="tablist" aria-orientation="vertical" aria-label="From new customer to ready for decisions" className={styles.steps} onKeyDown={onKey}>
        {STEPS.map((s, i) => (
          <button key={s.title} ref={(el) => { refs.current[i] = el }} type="button" role="tab" id={`${uid}-${i}`}
            aria-selected={i === active} aria-controls={`${uid}-panel`} tabIndex={i === active ? 0 : -1}
            className={styles.step} onClick={() => setActive(i)}>
            <span className={styles.n}>{String(i + 1).padStart(2, '0')}</span>
            <span className={styles.title}>{s.title}</span>
            <span className={styles.body}>{s.body}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-${active}`} className={styles.panel}>
        <BrowserFrame caption={STEPS[active].title}>
          <CustomerRecord {...STEPS[active].record} title="Customer lifecycle · Live" />
        </BrowserFrame>
      </div>
    </div>
  )
}
