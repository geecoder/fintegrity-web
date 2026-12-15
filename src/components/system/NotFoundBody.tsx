import Link from 'next/link'
import Em from '@/components/ui/Em'

const PATHS = [
  { href: '/baseline-standards', label: 'CBN Baseline Standards: dates and requirements' },
  { href: '/products/transaction-monitoring', label: 'Transaction monitoring' },
  { href: '/blog/series/baseline-ready', label: 'The Baseline Ready series' },
  { href: '/demo', label: 'Book a demo' },
]

export default function NotFoundBody() {
  return (
    <section className="fg-surface-ledger fg-section">
      <div className="fg-container" style={{ display: 'grid', gap: 28, maxWidth: 860 }}>
        <p className="fg-label">404 / Page not found</p>
        <h1 className="fg-h1">This page was <Em>not checked in</Em>.</h1>
        <p className="fg-body">The link may be old, or the page may have moved. These are the places most people are looking for:</p>
        <ul className="fg-rows" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {PATHS.map((p) => (
            <li key={p.href} className="fg-row">
              <Link href={p.href} className="fg-h4">{p.label}</Link>
              <span aria-hidden="true">→</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
