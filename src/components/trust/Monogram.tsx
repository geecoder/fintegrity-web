import styles from './Trust.module.css'

/** A founder's initials in place of a photograph (D4: monograms, no stock photos). */
export default function Monogram({ initials, size = 96 }: { initials: string; size?: number }) {
  return (
    <span className={styles.monogram} style={{ width: size, height: size, fontSize: size * 0.38 }} aria-hidden="true">
      {initials}
    </span>
  )
}
