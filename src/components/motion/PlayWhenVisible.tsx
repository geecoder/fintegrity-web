'use client'

import { useEffect, useRef, type ElementType, type ReactNode } from 'react'

/**
 * Wraps an infographic so its CSS can animate on view:
 * - sets `data-inview` once, just before it scrolls into view (entrance sequences
 *   key off `:global([data-inview])`; without JavaScript nothing is hidden);
 * - toggles `data-paused` when off-screen or the tab is hidden (loops pause).
 * Under reduced motion it marks in-view at once and the CSS shows final states.
 */
export default function PlayWhenVisible({ children, className, as: Tag = 'div', ...rest }: { children: ReactNode; className?: string; as?: ElementType; 'aria-label'?: string; role?: string }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.setAttribute('data-inview', ''); return }
    let onScreen = false
    const sync = () => {
      if (onScreen && document.visibilityState === 'visible') el.removeAttribute('data-paused')
      else el.setAttribute('data-paused', '')
    }
    const enter = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.setAttribute('data-inview', ''); enter.disconnect() }
    }, { rootMargin: '0px 0px -12% 0px' })
    const vis = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; sync() })
    enter.observe(el)
    vis.observe(el)
    document.addEventListener('visibilitychange', sync)
    return () => { enter.disconnect(); vis.disconnect(); document.removeEventListener('visibilitychange', sync) }
  }, [])
  return <Tag ref={ref} className={className} {...rest}>{children}</Tag>
}
