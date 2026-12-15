'use client'

import { useId, useState } from 'react'
import Link from 'next/link'
import styles from './SelfTest.module.css'

export interface ScorecardItem {
  text: string
  /** The episode that asked this question, when this deployment serves it. */
  href?: string
}

// Bands as the article states them in "Reading your score".
const BANDS = [
  { min: 8, max: 10, label: 'Baseline Ready', range: '8 to 10' },
  { min: 5, max: 7, label: 'Gaps, with time to close them', range: '5 to 7' },
  { min: 0, max: 4, label: 'Start this quarter', range: '0 to 4' },
]

/**
 * The episode 10 scorecard as an interactive self-test. One point for every
 * question answered "yes, and I can show it". Nothing is stored or sent.
 * Without JavaScript the questions still read as a checklist.
 */
export default function Scorecard({ items }: { items: ScorecardItem[] }) {
  const uid = useId()
  const [checked, setChecked] = useState<boolean[]>(() => items.map(() => false))
  const score = checked.filter(Boolean).length
  const band = BANDS.find((b) => score >= b.min && score <= b.max) ?? BANDS[2]

  return (
    <div className={styles.scorecard}>
      <p className={styles.label}>
        <span className={styles.box} aria-hidden="true" />
        Score yourself: tick each question you can answer &ldquo;yes, and I can show it&rdquo;
      </p>
      <ol className={styles.scoreList}>
        {items.map((item, i) => {
          const id = `${uid}-q${i + 1}`
          return (
            <li key={id} className={styles.scoreItem}>
              <input
                id={id}
                type="checkbox"
                className={styles.check}
                checked={checked[i]}
                onChange={(e) => setChecked((c) => c.map((v, j) => (j === i ? e.target.checked : v)))}
              />
              <label htmlFor={id} className={styles.scoreLabel}>
                <span className={`${styles.scoreNum} fg-num`}>{i + 1}</span>
                <span>{item.text}</span>
              </label>
              {item.href && (
                <Link href={item.href} className={styles.scoreLink}>
                  Episode {i + 1}<span className="fg-visually-hidden">: {item.text}</span>
                </Link>
              )}
            </li>
          )
        })}
      </ol>
      <div className={styles.result} aria-live="polite">
        <p className={styles.score}>
          <span className={`${styles.scoreFigure} fg-num`}>{score}</span>
          <span className={styles.scoreOf}>of {items.length}</span>
        </p>
        <ul className={styles.bands} aria-label="Score bands">
          {BANDS.slice().reverse().map((b) => (
            <li key={b.range} className={b === band ? styles.bandOn : styles.band} aria-current={b === band ? 'true' : undefined}>
              <span className={`${styles.bandRange} fg-num`}>{b.range}</span>
              <span className={styles.bandLabel}>{b.label}</span>
            </li>
          ))}
        </ul>
        <button type="button" className={styles.reset} onClick={() => setChecked(items.map(() => false))} disabled={score === 0}>
          Clear my answers
        </button>
      </div>
    </div>
  )
}
