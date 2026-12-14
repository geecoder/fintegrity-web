'use client'

import Link from 'next/link'

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="fg-surface-ledger fg-section">
      <div className="fg-container" style={{ display: 'grid', gap: 24, maxWidth: 760 }}>
        <p className="fg-label">Something went wrong</p>
        <h1 className="fg-h1">This page did not load.</h1>
        <p className="fg-body">Please try again. If it keeps happening, write to contact@getfintegrity.com.</p>
        <div className="fg-btn-row">
          <button type="button" className="fg-btn fg-btn-primary" onClick={reset}>Try again</button>
          <Link href="/" className="fg-btn fg-btn-secondary">Go to the home page</Link>
        </div>
      </div>
    </section>
  )
}
