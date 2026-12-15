'use client'

import { useEffect, useRef, type ReactNode, type ElementType, type CSSProperties } from 'react'

/**
 * Scroll reveal: opacity plus a 12px rise, once. Children marked with
 * `data-reveal` stagger by 60ms. Content is visible without JavaScript and
 * under prefers-reduced-motion (see .fg-reveal in globals.css).
 */
export default function Reveal({
  as: Tag = 'div', children, className, delay = 0, style,
}: { as?: ElementType; children: ReactNode; className?: string; delay?: number; style?: CSSProperties }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.05 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`fg-reveal ${className ?? ''}`.trim()} style={{ ...style, ['--fg-delay' as string]: `${delay}ms` }}>
      {children}
    </Tag>
  )
}
