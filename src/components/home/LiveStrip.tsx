import styles from './LiveStrip.module.css'

const BARS: { color: string; delayMs: number }[] = [
  { color: '#0E9F6E', delayMs: 0 },
  { color: '#0E9F6E', delayMs: 120 },
  { color: '#0E9F6E', delayMs: 240 },
  { color: '#3DDCA0', delayMs: 360 },
  { color: '#3DDCA0', delayMs: 480 },
  { color: '#7FE3C8', delayMs: 600 },
]

// Fixed site-wide per HERO-SPEC.md §5.2 — HELD's dot here is the brief's
// literal measured value (#B4472B), distinct from the token file's
// --fg-held-fg (#9A3A22, tuned for text/backgrounds elsewhere). Both are
// intentional; don't reconcile them into one value.
const LEGEND: { label: string; dot: string }[] = [
  { label: 'CLEAR', dot: '#0E9F6E' },
  { label: 'FLAGGED', dot: '#B48A2E' },
  { label: 'HELD_FOR_REVIEW', dot: '#B4472B' },
  { label: 'BLOCKED', dot: '#9B2C2C' },
]

export default function LiveStrip() {
  return (
    <div className={styles.strip}>
      <div className={styles.cell}>
        <div className={styles.staticLine}>Every decision, written to an append-only evidence trail.</div>
        <div className={styles.caption}>Four outcomes, one record</div>
      </div>

      <div className={styles.divider} />

      <div className={styles.cell}>
        <div className={styles.bars} role="img" aria-label="Latency distribution, P99 under 50 milliseconds">
          {BARS.map((bar, i) => (
            <span
              key={i}
              className={styles.bar}
              style={{ background: bar.color, height: '40%', animationDelay: `${bar.delayMs}ms` }}
            />
          ))}
        </div>
        <div className={styles.caption}>
          P99 under <span className={`${styles.captionFigure} fg-num`}>50 ms</span>
        </div>
      </div>

      <div className={styles.divider} />

      <ul className={styles.legend}>
        {LEGEND.map((item) => (
          <li key={item.label}>
            <span className={styles.legendDot} style={{ background: item.dot }} aria-hidden="true" />
            {item.label}
          </li>
        ))}
      </ul>
    </div>
  )
}
