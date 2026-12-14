'use client'

import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { CodeBlock } from '@/components/product/CodeSample'
import { SCREEN_REQUEST, SCREEN_RESPONSE, json } from '@/components/product/api-samples'
import { trackMarketingEvent } from '@/lib/analytics'
import styles from './ScreeningDemo.module.css'

interface Scenario {
  key: string
  tab: string
  status: 'NO_MATCH' | 'POSSIBLE_MATCH' | 'MATCH'
  score: number
  next: string
  request: string
  response: string
}

/*
 * Name screening in the shape of the published API (POST /v1/screenings).
 * The sanctions example is the docs' own; the business example uses the docs'
 * request with a no-match response. `decision` shows the docs' values
 * (ALLOW / REVIEW / BLOCK), raised as a question for Genesis.
 */
const SCENARIOS: Scenario[] = [
  {
    key: 'no-match',
    tab: 'A business, no match',
    status: 'NO_MATCH',
    score: 0,
    next: 'Nothing matched above the threshold. The screening is stored with the customer, so you can show it was done.',
    request: json({ name: 'Phantom Trading Co', entity_type: 'business', country: 'AE', threshold: 85 }),
    response: json({
      id: '7c0e2a91-3d5f-4b8a-9e14-6f2b8d0c3a57', reference: null, environment: 'QA', name: 'Phantom Trading Co', entity_type: 'business',
      date_of_birth: null, country: 'AE', nationality: null, threshold: 85, match_status: 'NO_MATCH', match_score: 0, decision: 'ALLOW',
      reasons: [], matches: [], created_at: '2026-12-01T10:16:40Z',
    }),
  },
  {
    key: 'match',
    tab: 'A person, sanctions match',
    status: 'MATCH',
    score: 96,
    next: 'A match goes to the watch-list hits queue in the portal, where it waits until someone on your team clears or escalates it.',
    request: SCREEN_REQUEST,
    response: SCREEN_RESPONSE,
  },
]

const BANDS = [
  { status: 'MATCH', range: '85 to 100' },
  { status: 'POSSIBLE_MATCH', range: '60 to 84' },
  { status: 'NO_MATCH', range: 'below the threshold' },
]

export default function ScreeningDemo({ location = 'aml-screening' }: { location?: string }) {
  const [index, setIndex] = useState(0)
  const uid = useId()
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const s = SCENARIOS[index]
  const choose = (i: number, focus = false) => {
    const n = (i + SCENARIOS.length) % SCENARIOS.length
    setIndex(n)
    if (focus) tabs.current[n]?.focus()
    trackMarketingEvent('Decision Demo Interacted', { location, scenario: SCENARIOS[n].key })
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); choose(index + 1, true) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); choose(index - 1, true) }
  }

  return (
    <div className={styles.demo}>
      <div role="tablist" aria-label="Choose a screening" className={styles.tabs} onKeyDown={onKey}>
        {SCENARIOS.map((t, i) => (
          <button key={t.key} ref={(el) => { tabs.current[i] = el }} type="button" role="tab" id={`${uid}-${t.key}`}
            aria-selected={i === index} aria-controls={`${uid}-panel`} tabIndex={i === index ? 0 : -1}
            className={styles.tab} onClick={() => choose(i)}>
            {t.tab}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-${s.key}`} className={styles.panel}>
        <div className={styles.summary}>
          <p className="fg-label">match_status</p>
          <p className={styles.status} data-status={s.status}>{s.status}</p>
          <p className={styles.score}><b className="fg-num">{s.score}</b> / 100 best match score</p>
          <p className={styles.next}>{s.next}</p>
          <dl className={styles.bands} aria-label="How scores are reported">
            {BANDS.map((b) => (<div key={b.status}><dt>{b.status}</dt><dd>{b.range}</dd></div>))}
          </dl>
        </div>
        <div className={styles.code}>
          <CodeBlock label="Request" meta="POST /v1/screenings" code={s.request} />
          <CodeBlock label="Response" meta="200 OK" code={s.response} tall />
        </div>
      </div>
      <p className={styles.caption}>In the shape of the published API reference. The default threshold is 60; the business example raises it to 85.</p>
    </div>
  )
}
