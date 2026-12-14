import type { ReactNode } from 'react'
import TrackedCtaLink from '@/components/analytics/TrackedCtaLink'
import type { MarketingEventName, EventProperties } from '@/lib/analytics'

interface ButtonLinkProps {
  href: string
  variant?: 'primary' | 'secondary'
  children: ReactNode
  /** Analytics event, defaults to Primary/Secondary CTA Clicked by variant. */
  event?: MarketingEventName
  location: string
  eventProps?: EventProperties
  arrow?: boolean
  block?: boolean
  className?: string
}

/** A button-styled link that records which CTA was used. */
export default function ButtonLink({
  href, variant = 'primary', children, event, location, eventProps, arrow = variant === 'primary', block, className,
}: ButtonLinkProps) {
  const cls = `fg-btn fg-btn-${variant}${block ? ' fg-btn-block' : ''}${className ? ' ' + className : ''}`
  const ev = event ?? (variant === 'primary' ? 'Primary CTA Clicked' : 'Secondary CTA Clicked')
  return (
    <TrackedCtaLink href={href} className={cls} event={ev} eventProps={{ location, ...eventProps }}>
      {children}
      {arrow && <span aria-hidden="true">→</span>}
    </TrackedCtaLink>
  )
}
