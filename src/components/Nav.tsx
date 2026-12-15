'use client'

import { useCallback, useEffect, useId, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { API_DOCS_URL } from '@/lib/config'
import { PRODUCTS, SEGMENTS } from '@/lib/site'
import { trackMarketingEvent } from '@/lib/analytics'
import Logo from '@/components/brand/Logo'
import styles from './Nav.module.css'

type Menu = 'products' | 'solutions' | null

const SIMPLE_LINKS = [
  { href: '/baseline-standards', label: 'Baseline Standards' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
]

export default function Nav() {
  const pathname = usePathname() ?? ''
  const [menu, setMenu] = useState<Menu>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [lastPath, setLastPath] = useState(pathname)
  const headerRef = useRef<HTMLElement>(null)
  const drawerRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const productsId = useId()
  const solutionsId = useId()

  // Close menus when the route changes (state adjusted during render, not in an effect).
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setMenu(null)
    setMobileOpen(false)
  }

  const close = useCallback(() => setMenu(null), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setMenu(null)
      if (mobileOpen) { setMobileOpen(false); toggleRef.current?.focus() }
    }
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setMenu(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [mobileOpen])

  // Mobile drawer: lock scroll and keep focus inside.
  useEffect(() => {
    if (!mobileOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const drawer = drawerRef.current
    const focusables = () => Array.from(drawer?.querySelectorAll<HTMLElement>('a, button') ?? [])
    focusables()[0]?.focus()
    const trap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      const f = focusables()
      if (!f.length) return
      const first = f[0], last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', trap)
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', trap) }
  }, [mobileOpen])

  const active = (href: string) => pathname === href || pathname.startsWith(href + '/')

  return (
    <header ref={headerRef} className={styles.header} onMouseLeave={close}>
      <div className={`fg-container ${styles.bar}`}>
        <Link href="/" className={styles.brand} aria-label="Fintegrity home">
          <Logo />
        </Link>

        <nav className={styles.links} aria-label="Primary">
          <div className={styles.item} onMouseEnter={() => setMenu('products')}>
            <button
              type="button"
              className={`${styles.link} ${active('/products') ? styles.isActive : ''}`}
              aria-expanded={menu === 'products'}
              aria-controls={productsId}
              onClick={() => setMenu(menu === 'products' ? null : 'products')}
            >
              Products <Chevron />
            </button>
            <div id={productsId} className={styles.panel} hidden={menu !== 'products'}>
              <ul className={styles.panelList}>
                {PRODUCTS.map((p, i) => (
                  <li key={p.key}>
                    <Link href={p.href} className={styles.panelLink}>
                      <span className={styles.panelIndex}>0{i + 1}</span>
                      <span>
                        <span className={styles.panelName}>{p.name}</span>
                        <span className={styles.panelLine}>{p.line}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className={styles.panelFoot}>
                <Link href="/products/transaction-monitoring#decision-api" className="fg-arrow-link">Decision API for engineers <span aria-hidden="true">→</span></Link>
                <Link href="/demo?intent=sandbox" className="fg-arrow-link">Get sandbox access <span aria-hidden="true">→</span></Link>
              </div>
            </div>
          </div>

          <div className={styles.item} onMouseEnter={() => setMenu('solutions')}>
            <button
              type="button"
              className={`${styles.link} ${active('/solutions') ? styles.isActive : ''}`}
              aria-expanded={menu === 'solutions'}
              aria-controls={solutionsId}
              onClick={() => setMenu(menu === 'solutions' ? null : 'solutions')}
            >
              Solutions <Chevron />
            </button>
            <div id={solutionsId} className={`${styles.panel} ${styles.panelNarrow}`} hidden={menu !== 'solutions'}>
              <ul className={styles.panelList}>
                {SEGMENTS.map((s) => (
                  <li key={s.key}>
                    <Link href={s.href} className={styles.panelLinkPlain}>{s.name}</Link>
                  </li>
                ))}
              </ul>
              <div className={styles.panelFoot}>
                <Link href="/solutions" className="fg-arrow-link">All solutions <span aria-hidden="true">→</span></Link>
              </div>
            </div>
          </div>

          {SIMPLE_LINKS.map((l) => (
            <Link key={l.href} href={l.href} onMouseEnter={close} className={`${styles.link} ${active(l.href) ? styles.isActive : ''}`} aria-current={active(l.href) ? 'page' : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <a
            href={API_DOCS_URL}
            className={`${styles.link} ${styles.docs}`}
            onMouseEnter={close}
            onClick={() => trackMarketingEvent('Docs Link Clicked', { location: 'nav' })}
          >
            Docs
          </a>
          <Link
            href="/demo"
            className={`fg-btn fg-btn-primary ${styles.cta}`}
            onClick={() => trackMarketingEvent('Primary CTA Clicked', { location: 'nav' })}
          >
            Book a demo
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
          >
            <span className={`${styles.burger} ${mobileOpen ? styles.burgerOpen : ''}`} aria-hidden="true"><i /><i /></span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div ref={drawerRef} className={styles.drawer} role="dialog" aria-modal="true" aria-label="Menu">
          <div className="fg-container">
            <p className="fg-label">Products</p>
            <ul className={styles.drawerList}>
              {PRODUCTS.map((p) => <li key={p.key}><Link href={p.href}>{p.name}</Link></li>)}
              <li><Link href="/products/transaction-monitoring#decision-api">Decision API</Link></li>
            </ul>
            <p className="fg-label">Solutions</p>
            <ul className={styles.drawerList}>
              {SEGMENTS.map((s) => <li key={s.key}><Link href={s.href}>{s.name}</Link></li>)}
            </ul>
            <ul className={`${styles.drawerList} ${styles.drawerMain}`}>
              {SIMPLE_LINKS.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
              <li><a href={API_DOCS_URL}>Docs</a></li>
              <li><Link href="/sandbox">Sandbox access</Link></li>
            </ul>
            <Link href="/demo" className="fg-btn fg-btn-primary fg-btn-block">Book a demo <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      )}
    </header>
  )
}

function Chevron() {
  return (
    <svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={styles.chev}>
      <path d="M2.5 4.5 6 8l3.5-3.5" />
    </svg>
  )
}
