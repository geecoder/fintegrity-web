import type { ReactNode } from 'react'
import ButtonLink from './ButtonLink'
import { FOUNDERS } from '@/lib/site'
import styles from './CtaBand.module.css'

interface CtaBandProps {
  title: ReactNode
  body?: ReactNode
  primary: { href: string; label: string }
  secondary?: { href: string; label: string }
  location: string
  surface?: 'navy' | 'white'
  /** Show who answers a demo request. Defaults to on when the primary action books a demo. */
  showContact?: boolean
}

/** Genesis runs demo calls (D7, confirmed 14 December 2026). */
const HOST = FOUNDERS[0]

/** Full-width closing call to action. */
export default function CtaBand({ title, body, primary, secondary, location, surface = 'navy', showContact }: CtaBandProps) {
  const contact = showContact ?? primary.href.startsWith('/demo')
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
          {contact && (
            <p className={styles.contact}>
              <span className={styles.monogram} aria-hidden="true">{HOST.initials}</span>
              <span>
                You speak with <strong>{HOST.name}</strong>, co-founder and CEO. We reply within 2 business days.
              </span>
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
