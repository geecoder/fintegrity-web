'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { DECISIONS, type DecisionCode } from '@/lib/site'
import { box, shiftX, type IsoView } from './iso'
import styles from './DecisionGate.module.css'

/*
 * The Decision Gate (brief 4.6 #1). Four plates, one per product, stacked over
 * a gate on a payment rail. A token travels the rail, pauses while the plates
 * light in turn, then resolves to one of the four decisions. SVG plus CSS;
 * this component only advances the cycle and pauses it off-screen, when the
 * tab is hidden, and entirely under prefers-reduced-motion (final state shown).
 */

const V: IsoView = { cx: 300, cy: 268, s: 34 }
const RAIL = box(V, -6.4, 6.4, -0.55, 0.55, 0, 0.16)
const POST_BACK = box(V, -0.12, 0.12, -1.5, -1.26, 0.16, 1.15)
const POST_FRONT = box(V, -0.12, 0.12, 1.26, 1.5, 0.16, 1.15)
const BEAM = box(V, -0.12, 0.12, -1.5, 1.5, 1.15, 1.32)
const PLATE_NAMES = ['Verification', 'AML screening', 'Customer lifecycle', 'Transaction monitoring']
const PLATES = PLATE_NAMES.map((name, i) => ({ name, ...box(V, -1.35, 1.35, -1.35, 1.35, 1.75 + i * 0.62, 1.93 + i * 0.62) }))
const TOKEN = box(V, -0.36, 0.36, -0.36, 0.36, 0.16, 0.88)
const START = shiftX(V, -5.4)
const END = shiftX(V, 4.6)

const SEQUENCE: DecisionCode[] = ['CLEAR', 'FLAGGED', 'CLEAR', 'HELD_FOR_REVIEW', 'CLEAR', 'BLOCKED']
const TONE: Record<DecisionCode, { top: string; left: string; right: string }> = {
  CLEAR: { top: '#45D9A4', left: '#0A6E4D', right: '#0C855C' },
  FLAGGED: { top: '#E7C46A', left: '#8A6A1E', right: '#B48A2E' },
  HELD_FOR_REVIEW: { top: '#FF9166', left: '#B8431A', right: '#D9632F' },
  BLOCKED: { top: '#F08A8A', left: '#8E2626', right: '#B83A3A' },
}
const MOVES: Record<DecisionCode, 'pass' | 'stop'> = { CLEAR: 'pass', FLAGGED: 'pass', HELD_FOR_REVIEW: 'stop', BLOCKED: 'stop' }

export default function DecisionGate() {
  const root = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(0)
  const [paused, setPaused] = useState(false)
  const [still, setStill] = useState(false)
  const decision = still ? 'CLEAR' : SEQUENCE[step % SEQUENCE.length]

  useEffect(() => {
    const el = root.current
    if (!el) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = () => setStill(mq.matches)
    syncMotion()
    mq.addEventListener('change', syncMotion)
    let onScreen = true
    const sync = () => setPaused(!onScreen || document.visibilityState === 'hidden')
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; sync() }, { threshold: 0.1 })
    io.observe(el)
    document.addEventListener('visibilitychange', sync)
    return () => {
      mq.removeEventListener('change', syncMotion)
      io.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  const tone = TONE[decision]
  const vars = {
    '--sx': `${START.x}px`, '--sy': `${START.y}px`,
    '--ex': `${END.x}px`, '--ey': `${END.y}px`,
    '--t-top': tone.top, '--t-left': tone.left, '--t-right': tone.right,
  } as CSSProperties

  return (
    <div ref={root} className={styles.root} data-paused={paused || undefined} data-still={still || undefined}>
      <div className={styles.field} aria-hidden="true" />
      <svg
        className={styles.svg}
        viewBox="0 0 600 440"
        width="600"
        height="440"
        role="img"
        aria-label="A payment travels a rail to a gate under four stacked plates: verification, AML screening, customer lifecycle and transaction monitoring. It leaves as Clear, Flagged, Held for review or Blocked."
      >
        <g>
          <polygon points={RAIL.left} fill="#081a3b" />
          <polygon points={RAIL.right} fill="#0b2350" />
          <polygon points={RAIL.top} fill="#16306A" />
        </g>
        <g className={styles.post}>
          <polygon points={POST_BACK.left} fill="#0A6E4D" />
          <polygon points={POST_BACK.right} fill="#0C855C" />
          <polygon points={POST_BACK.top} fill="#45D9A4" />
        </g>

        <g key={step} style={vars} className={styles.run} data-move={MOVES[decision]}>
          <g
            className={styles.token}
            onAnimationEnd={(e) => { if (e.target === e.currentTarget) setStep((s) => s + 1) }}
          >
            <polygon className={styles.tLeft} points={TOKEN.left} />
            <polygon className={styles.tRight} points={TOKEN.right} />
            <polygon className={styles.tTop} points={TOKEN.top} />
          </g>
        </g>

        <g className={styles.post}>
          <polygon points={POST_FRONT.left} fill="#0A6E4D" />
          <polygon points={POST_FRONT.right} fill="#0C855C" />
          <polygon points={POST_FRONT.top} fill="#45D9A4" />
          <polygon points={BEAM.left} fill="#0A6E4D" />
          <polygon points={BEAM.right} fill="#0C855C" />
          <polygon points={BEAM.top} fill="#45D9A4" />
        </g>

        <g key={`p${step}`}>
          {PLATES.map((p, i) => (
            <g key={p.name} className={styles.plate} style={{ '--i': i } as CSSProperties}>
              <polygon points={p.left} fill="#0B2350" stroke="rgba(169,184,211,0.28)" strokeWidth="1" />
              <polygon points={p.right} fill="#0F2A55" stroke="rgba(169,184,211,0.28)" strokeWidth="1" />
              <polygon points={p.top} fill="#16306A" stroke="rgba(169,184,211,0.42)" strokeWidth="1" />
              <polygon className={styles.lit} points={p.top} fill="#45D9A4" />
            </g>
          ))}
        </g>
      </svg>

      <ul className={styles.legend} aria-label="The four decisions">
        {DECISIONS.map((d) => (
          <li key={d.code} className={styles.item} data-on={d.code === decision || undefined} data-tone={d.tone}>
            <span className={styles.dot} aria-hidden="true" />
            {d.label}
          </li>
        ))}
      </ul>
    </div>
  )
}
