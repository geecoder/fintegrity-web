import type { ReactNode } from 'react'
import Link from 'next/link'
import Logo from '@/components/brand/Logo'
import { COMPANY } from '@/lib/site'
import styles from './layout.module.css'

/**
 * Campaign landing pages: no site navigation, so the only way forward is the
 * form. The logo still links home and the legal links stay in reach.
 */
export default function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main-content" className="fg-skip-link fg-no-print">Skip to content</a>
      <header className={`fg-no-print ${styles.header}`}>
        <div className={`fg-container ${styles.headerInner}`}>
          <Link href="/" aria-label="Fintegrity home"><Logo /></Link>
        </div>
      </header>
      <main id="main-content">{children}</main>
      <footer className={`fg-no-print ${styles.footer}`}>
        <div className={`fg-container ${styles.footerInner}`}>
          <p>© {new Date().getFullYear()} {COMPANY.legalName} · RC {COMPANY.rcNumber} · {COMPANY.city}</p>
          <p>Fintegrity provides technology, not legal or compliance advice.</p>
          <nav aria-label="Legal" className={styles.legal}>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/cookie-settings">Cookie settings</Link>
          </nav>
        </div>
      </footer>
    </>
  )
}
