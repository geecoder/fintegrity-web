import Link from 'next/link'
import { API_DOCS_URL, CONTACT_EMAIL, LINKEDIN_URL } from '@/lib/config'
import { COMPANY, PRODUCTS, SEGMENTS } from '@/lib/site'
import styles from './Footer.module.css'

const COLUMNS: { title: string; links: { href: string; label: string; external?: boolean }[] }[] = [
  {
    title: 'Products',
    links: [
      ...PRODUCTS.map((p) => ({ href: p.href, label: p.name })),
      { href: '/products/transaction-monitoring#decision-api', label: 'Decision API' },
      { href: API_DOCS_URL, label: 'API docs', external: true },
    ],
  },
  { title: 'Solutions', links: SEGMENTS.map((s) => ({ href: s.href, label: s.name })) },
  {
    title: 'Baseline Standards',
    links: [
      { href: '/baseline-standards', label: 'Dates and requirements' },
      { href: '/blog/series/baseline-ready', label: 'Baseline Ready series' },
      { href: '/baseline-standards#checklist', label: 'The checklist' },
      { href: '/founding-partners', label: 'Founding Partners' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About' },
      { href: '/security', label: 'Security' },
      { href: '/pricing', label: 'Pricing' },
      { href: '/blog', label: 'Blog' },
      { href: '/contact', label: 'Contact' },
      { href: '/sandbox', label: 'Sandbox access' },
    ],
  },
]

const LEGAL = [
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: '/cookie-policy', label: 'Cookies' },
  { href: '/cookie-settings', label: 'Cookie settings' },
]

export default function Footer() {
  return (
    <footer className={`fg-surface-navy ${styles.footer}`}>
      <div className={`fg-container ${styles.top}`}>
        <div className={styles.intro}>
          <p className={styles.line}>
            The real-time decision and evidence layer for <em className="fg-em">CBN-regulated</em> fintechs.
          </p>
          <div className={styles.contact}>
            <a href={`mailto:${CONTACT_EMAIL}`} className="fg-link">{CONTACT_EMAIL}</a>
            <a href={LINKEDIN_URL} className="fg-link" rel="noopener noreferrer" target="_blank">LinkedIn</a>
          </div>
        </div>
        <nav className={styles.cols} aria-label="Footer">
          {COLUMNS.map((c) => (
            <div key={c.title}>
              <p className="fg-label">{c.title}</p>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    {l.external ? <a href={l.href}>{l.label}</a> : <Link href={l.href}>{l.label}</Link>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className={`fg-container ${styles.meta}`}>
        <p>
          {COMPANY.legalName} · RC {COMPANY.rcNumber} · {COMPANY.city}, {COMPANY.country}
        </p>
        <p>Fintegrity provides technology, not legal or compliance advice.</p>
        <ul className={styles.legal}>
          {LEGAL.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
        </ul>
      </div>

      <div className={styles.giant} aria-hidden="true">
        <svg viewBox="0 0 1000 190" preserveAspectRatio="xMinYMax meet" role="presentation" focusable="false">
          <text x="-6" y="214" className={styles.giantText}>Fintegrity</text>
        </svg>
      </div>
    </footer>
  )
}
