import Link from 'next/link'
import { AREAS } from './baseline'
import PlayWhenVisible from '@/components/motion/PlayWhenVisible'
import styles from './Hub.module.css'

/**
 * "Eight requirements. One platform." Ported from handoff/graphics-src/Info2.dc.html:
 * what the Standards ask for on the left, where it sits in Fintegrity on the right.
 * NEEDS COMPLIANCE REVIEW: the mapping is a technology map, not a statement of compliance.
 */
export default function CoverageMap() {
  return (
    <PlayWhenVisible className={styles.map}>
      <div className={styles.mapHead} aria-hidden="true">
        <span />
        <span>The Standards ask for</span>
        <span />
        <span>In Fintegrity</span>
      </div>
      <ol className={styles.mapList} aria-label="Coverage map: each capability area and the Fintegrity product that addresses it">
        {AREAS.map((a, i) => (
          <li key={a.n} className={styles.mapRow} style={{ ['--i' as string]: i }}>
            <span className={styles.mapN} aria-hidden="true">{a.n}</span>
            <span className={styles.mapArea}>{a.name}</span>
            <svg className={styles.mapArrow} aria-hidden="true" width="28" height="14" viewBox="0 0 28 14">
              <path d="M0 7H24M18 1l7 6-7 6" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span className={styles.mapProduct}>
              <span className="fg-visually-hidden">In Fintegrity: </span>
              {a.product && a.href ? (
                <Link href={a.href}>{a.product}</Link>
              ) : (
                <Link href="/demo?intent=walkthrough" className={styles.mapAsk}>Ask us</Link>
              )}
            </span>
          </li>
        ))}
      </ol>
      <div className={styles.mapFoot}>
        <span className={styles.mapFigure}>4</span>
        <span className={styles.mapFootText}>products,<br />one portal</span>
      </div>
    </PlayWhenVisible>
  )
}
