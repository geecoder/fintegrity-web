import PlayWhenVisible from '@/components/motion/PlayWhenVisible'
import styles from './GapDiagram.module.css'

/** Before/after: the money moves in seconds, the report runs the next morning (episode 2 board). */
export default function GapDiagram() {
  return (
    <PlayWhenVisible as="figure" className={styles.fig}>
      <div className={styles.line} role="img" aria-label="A payment moves in seconds. A batch report looks at it the next morning. The time between is the gap.">
        <span className={styles.gap} aria-hidden="true"><i />the gap<i /></span>
        <span className={styles.rail} aria-hidden="true">
          <span className={styles.progress} />
          <span className={styles.now}><span className={styles.coin}>₦</span></span>
          <span className={styles.later} />
        </span>
        <span className={styles.ends}>
          <span><b>Money moves</b><small>in seconds</small></span>
          <span className={styles.right}><b>The report runs</b><small>the next morning</small></span>
        </span>
      </div>
      <dl className={styles.rows}>
        <div className={styles.after}><dt>After</dt><dd>A report tells you what already left.</dd></div>
        <div className={styles.before}><dt>Before</dt><dd>A control can stop, hold or flag it.</dd></div>
      </dl>
    </PlayWhenVisible>
  )
}
