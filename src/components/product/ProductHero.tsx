import type { ReactNode } from 'react'
import PlayWhenVisible from '@/components/motion/PlayWhenVisible'
import ButtonLink from '@/components/ui/ButtonLink'
import styles from './product.module.css'

interface ProductHeroProps {
  surface: 'navy' | 'ledger'
  product: string
  title: ReactNode
  lead: ReactNode
  art: ReactNode
  primary: { href: string; label: string }
  secondary?: { href: string; label: string }
  /** A quiet line under the buttons, e.g. availability. */
  note?: ReactNode
  location: string
}

/** Product hero: plain promise, the product illustration, primary CTA, secondary to the portal views. */
export default function ProductHero({ surface, product, title, lead, art, primary, secondary, note, location }: ProductHeroProps) {
  return (
    <section className={`fg-surface-${surface} ${surface === 'navy' ? 'fg-texture-dots fg-regmarks' : ''} ${styles.hero}`}>
      <div className={`fg-container ${styles.heroGrid}`}>
        <div className={styles.heroCopy}>
          <p className="fg-eyebrow"><span className="fg-eyebrow-dot" aria-hidden="true" />{product}</p>
          <h1 className="fg-h1">{title}</h1>
          <p className="fg-lead">{lead}</p>
          <div className="fg-btn-row">
            <ButtonLink href={primary.href} location={location}>{primary.label}</ButtonLink>
            {secondary && <ButtonLink href={secondary.href} variant="secondary" location={location}>{secondary.label}</ButtonLink>}
          </div>
          {note && <p className={styles.heroNote}>{note}</p>}
        </div>
        <PlayWhenVisible className={styles.heroArt}>{art}</PlayWhenVisible>
      </div>
    </section>
  )
}
