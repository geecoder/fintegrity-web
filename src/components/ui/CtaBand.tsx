import type { ReactNode } from 'react'
import ButtonLink from './ButtonLink'
import styles from './CtaBand.module.css'

interface CtaBandProps {
  title: ReactNode
  body?: ReactNode
  primary: { href: string; label: string }
  secondary?: { href: string; label: string }
  location: string
  surface?: 'navy' | 'white'
}

/** Full-width closing call to action. */
export default function CtaBand({ title, body, primary, secondary, location, surface = 'navy' }: CtaBandProps) {
  return (
    <section className={`fg-surface-${surface} ${surface === 'navy' ? 'fg-texture-dots fg-regmarks' : ''} ${styles.band}`}>
      <div className={`fg-container ${styles.inner}`}>
        <h2 className={`fg-h2 ${styles.title}`}>{title}</h2>
        <div className={styles.side}>
          {body && <p className="fg-body">{body}</p>}
          <div className="fg-btn-row">
            <ButtonLink href={primary.href} location={location}>{primary.label}</ButtonLink>
            {secondary && <ButtonLink href={secondary.href} variant="secondary" location={location}>{secondary.label}</ButtonLink>}
          </div>
        </div>
      </div>
    </section>
  )
}
