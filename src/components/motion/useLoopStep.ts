'use client'

import { useEffect, useRef, useState, type RefObject } from 'react'

/**
 * Steps 0..last on a timer while the element is on screen and the tab is
 * visible, then wraps. Starts at `last` so the server render, no-JS and
 * reduced motion all show the finished state.
 */
export function useLoopStep<T extends HTMLElement>(last: number, durations: (step: number) => number): [RefObject<T | null>, number, boolean] {
  const ref = useRef<T>(null)
  const [step, setStep] = useState(last)
  const [running, setRunning] = useState(false)
  const wait = durations(step)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let onScreen = false
    const sync = () => setRunning(onScreen && document.visibilityState === 'visible')
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; sync() }, { threshold: 0.25 })
    io.observe(el)
    document.addEventListener('visibilitychange', sync)
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', sync) }
  }, [])

  useEffect(() => {
    if (!running) return
    const t = window.setTimeout(() => setStep((s) => (s >= last ? 0 : s + 1)), wait)
    return () => window.clearTimeout(t)
  }, [running, step, last, wait])

  return [ref, step, running]
}
