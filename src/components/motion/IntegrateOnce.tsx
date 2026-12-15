import { PRODUCTS } from '@/lib/site'
import styles from './IntegrateOnce.module.css'

/**
 * "Integrate once": your platform makes one connection; behind it, all four
 * products. A pulse travels the single line and each product lights in turn.
 * CSS only; static under reduced motion.
 */
export default function IntegrateOnce() {
  return (
    <figure className={styles.wrap} aria-label="One integration from your platform to the Fintegrity API, which reaches all four products">
      <div className={styles.you}>
        <span className={styles.k}>Your platform</span>
        <span className={styles.v}>One integration</span>
      </div>
      <div className={styles.line} aria-hidden="true"><span className={styles.pulse} /></div>
      <div className={styles.api}>
        <span className={styles.k}>Fintegrity API</span>
        <span className={styles.v}>One credential · one set of webhooks</span>
      </div>
      <ul className={styles.products}>
        {PRODUCTS.map((p, i) => (
          <li key={p.key} style={{ ['--i' as string]: i }}>{p.name}</li>
        ))}
      </ul>
    </figure>
  )
}
