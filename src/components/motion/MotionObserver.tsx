'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Site-wide scroll reveal (brief §4.7): opacity plus a 12px rise, once,
 * staggered 60ms; the italic emerald phrase in a revealed headline sharpens
 * from a 6px blur. Lists, table rows and definition rows inside a revealed
 * block arrive one after another.
 *
 * Only content that starts below the fold is ever hidden, and only by this
 * script, so the first screen never flashes and works without JavaScript.
 * Nothing moves under prefers-reduced-motion. Blog article bodies are left
 * alone (long reading should not animate), as is anything in [data-no-reveal].
 */
const BLOCKS = 'main section > .fg-container > *'
const ITEMS = ':scope li, :scope tbody > tr, :scope dl > div'
const SKIP = 'article, [data-no-reveal], nav'
const STEP = 60
const MAX_ITEMS = 14

export default function MotionObserver() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return

    const fold = window.innerHeight
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          const el = e.target as HTMLElement
          el.dataset.rv = '1'
          el.querySelectorAll<HTMLElement>('[data-rv-item="0"]').forEach((i) => (i.dataset.rvItem = '1'))
          io.unobserve(el)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.04 },
    )

    const blocks = Array.from(document.querySelectorAll<HTMLElement>(BLOCKS)).filter(
      (el) => !el.closest(SKIP) && !el.dataset.rv && el.offsetHeight > 2 && el.getBoundingClientRect().top > fold,
    )

    // Stagger siblings that enter together.
    const siblingIndex = new Map<Element, number>()
    for (const el of blocks) {
      const parent = el.parentElement!
      const n = siblingIndex.get(parent) ?? 0
      siblingIndex.set(parent, n + 1)
      el.style.setProperty('--fg-delay', `${Math.min(n, 4) * STEP}ms`)
      el.dataset.rv = '0'

      let k = 0
      el.querySelectorAll<HTMLElement>(ITEMS).forEach((item) => {
        // Figures (portal frames, scenes) run their own entrance.
        if (k >= MAX_ITEMS || item.closest(SKIP) || item.closest('figure')) return
        // Only the outermost list level staggers; nested items ride with their parent.
        if (item.parentElement?.closest('li, tr, dl > div') && el.contains(item.parentElement.closest('li, tr, dl > div'))) return
        item.style.setProperty('--fg-item-delay', `${140 + k * STEP}ms`)
        item.dataset.rvItem = '0'
        k++
      })
      io.observe(el)
    }

    return () => io.disconnect()
  }, [pathname])

  return null
}
