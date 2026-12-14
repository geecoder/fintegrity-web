import styles from './IdentityCard.module.css'

export interface IdentityCheck { label: string; detail: string; result: string }

interface IdentityCardProps {
  name: string
  initials: string
  subtitle: string
  checks: IdentityCheck[]
  status: string
}

/**
 * The verified identity card (brief 4.6 #4): one customer's checks resolving
 * in sequence into one status. Monogram, fictional name, never a photograph.
 * Plays once; under reduced motion the resolved card is shown.
 */
export default function IdentityCard({ name, initials, subtitle, checks, status }: IdentityCardProps) {
  return (
    <figure className={styles.wrap}>
      <div className={styles.card} role="img" aria-label={`Identity card for ${name}: ${checks.map((c) => `${c.label} ${c.result}`).join(', ')}. Status: ${status}. Illustrative data.`}>
        <div className={styles.head} aria-hidden="true">
          <span className={styles.avatar}>{initials}</span>
          <span className={styles.who}>
            <span className={styles.name}>{name}</span>
            <span className={styles.sub}>{subtitle}</span>
          </span>
        </div>
        <ul className={styles.rows} aria-hidden="true">
          {checks.map((c, i) => (
            <li key={c.label} className={styles.row} style={{ ['--d' as string]: `${500 + i * 550}ms` }}>
              <span className={styles.label}>{c.label}</span>
              <span className={styles.detail}>{c.detail}</span>
              <span className={styles.result}>
                <span className={styles.pending}>Checking</span>
                <span className={styles.done}><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>{c.result}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className={styles.status} aria-hidden="true" style={{ ['--d' as string]: `${500 + checks.length * 550}ms` }}>
          <span className={styles.statusDot} />
          {status}
        </div>
      </div>
      <figcaption className="fg-illustrative">Illustrative data</figcaption>
    </figure>
  )
}
