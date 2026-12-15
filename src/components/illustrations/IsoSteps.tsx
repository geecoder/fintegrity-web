import PlayWhenVisible from '@/components/motion/PlayWhenVisible'
import styles from './IsoSteps.module.css'

export interface IsoStep {
  title: string
  body: string
  /** Optional mono tag under the title, e.g. an API field or state. */
  tag?: string
}

const W = 200
const HW = 64
const HH = +(HW * Math.tan(Math.PI / 6)).toFixed(1)
const T = 9
const CY = 78

function plate(cx: number) {
  const top = `${cx},${CY - HH} ${cx + HW},${CY} ${cx},${CY + HH} ${cx - HW},${CY}`
  const side = `${cx - HW},${CY} ${cx - HW},${CY + T} ${cx},${CY + HH + T} ${cx + HW},${CY + T} ${cx + HW},${CY}`
  return { top, side }
}

function cube(cx: number, size = 16) {
  const h = +(size * Math.tan(Math.PI / 6)).toFixed(1)
  const base = CY - 4
  const top = `${cx},${base - 2 * h - size} ${cx + size},${base - h - size} ${cx},${base - size} ${cx - size},${base - h - size}`
  const left = `${cx - size},${base - h - size} ${cx},${base - size} ${cx},${base} ${cx - size},${base - h}`
  const right = `${cx + size},${base - h - size} ${cx},${base - size} ${cx},${base} ${cx + size},${base - h}`
  return { top, left, right }
}

/**
 * "How it works" as a thin isometric line diagram: one plate per step, in
 * columns divided by hairlines, the last step in emerald. The diagram is
 * decorative; the ordered list carries the content.
 */
export default function IsoSteps({ steps, label }: { steps: IsoStep[]; label: string }) {
  const n = steps.length
  return (
    <PlayWhenVisible className={styles.wrap}>
      <div style={{ display: 'contents', ['--n' as string]: n }}>
      <svg className={styles.svg} viewBox={`0 0 ${n * W} 140`} width={n * W} height="140" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
        {steps.map((_, i) => {
          const cx = W / 2 + i * W
          const p = plate(cx)
          const c = cube(cx)
          const last = i === n - 1
          return (
            <g key={i} className={last ? styles.last : styles.step} style={{ ['--i' as string]: i }}>
              {i < n - 1 && <line x1={cx + HW + 8} y1={CY + 4} x2={cx + W - HW - 8} y2={CY + 4} className={styles.rail} />}
              <polygon points={p.side} className={styles.plateSide} />
              <polygon points={p.top} className={styles.plateTop} />
              <g className={styles.cube}>
                <polygon points={c.left} className={styles.cubeL} />
                <polygon points={c.right} className={styles.cubeR} />
                <polygon points={c.top} className={styles.cubeT} />
              </g>
            </g>
          )
        })}
      </svg>
      <ol className={styles.list} aria-label={label}>
        {steps.map((s, i) => (
          <li key={s.title} className={styles.item} style={{ ['--i' as string]: i }}>
            <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
            <h3 className={styles.title}>{s.title}</h3>
            {s.tag && <code className={styles.tag}>{s.tag}</code>}
            <p className={styles.body}>{s.body}</p>
          </li>
        ))}
      </ol>
      </div>
    </PlayWhenVisible>
  )
}
