import type { ReactNode } from 'react'
import styles from './BrowserFrame.module.css'

/** A plain browser frame for portal views. Always captioned "Illustrative data" when data is fictional. */
export default function BrowserFrame({
  url = 'portal.getfintegrity.com', children, illustrative = true, caption, className,
}: { url?: string; children: ReactNode; illustrative?: boolean; caption?: string; className?: string }) {
  return (
    <figure className={`${styles.figure} ${className ?? ''}`}>
      <div className={styles.frame}>
        <div className={styles.bar} aria-hidden="true">
          <span className={styles.dots}><i /><i /><i /></span>
          <span className={styles.url}>{url}</span>
        </div>
        <div className={styles.screen}>{children}</div>
      </div>
      {(illustrative || caption) && (
        <figcaption className={styles.caption}>
          {caption && <span>{caption}</span>}
          {illustrative && <span className="fg-illustrative">Illustrative data</span>}
        </figcaption>
      )}
    </figure>
  )
}
