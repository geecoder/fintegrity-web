import styles from './Campaign.module.css'

/**
 * The check-confirm animation (motion kit), rebuilt in SVG and CSS: a ring
 * draws, then the tick. Runs once on mount; under reduced motion the final
 * state shows at once.
 */
export default function CheckConfirm({ size = 64 }: { size?: number }) {
  return (
    <svg className={styles.check} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <circle className={styles.checkRing} cx="32" cy="32" r="29" fill="none" strokeWidth="2.5" />
      <path className={styles.checkTick} d="M19 33.5L28 42.5L46 23" fill="none" strokeWidth="4" strokeLinecap="square" />
    </svg>
  )
}
