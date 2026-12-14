'use client'

import type { ReactNode } from 'react'
import { trackMarketingEvent } from '@/lib/analytics'

export const CHECKLIST_PDF = '/downloads/baseline-ready-checklist.pdf'

/** The checklist PDF download. Fires 'Checklist Downloaded' (consent-gated) on click. */
export default function DownloadLink({ location, className, children }: { location: string; className?: string; children: ReactNode }) {
  return (
    <a
      href={CHECKLIST_PDF}
      download
      className={className}
      onClick={() => trackMarketingEvent('Checklist Downloaded', { location })}
    >
      {children}
    </a>
  )
}
