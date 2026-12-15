'use client'

import { useEffect, useState } from 'react'
import { daysUntilLocal, msToLocalMidnight } from './days'

/**
 * A day count that stays right on its own, in the visitor's own time zone. The server
 * renders the Lagos figure; in the browser it is recalculated from the device's local date
 * on load, when the tab comes back into view, and at the visitor's local midnight, so a
 * page left open or served from cache never shows yesterday's number.
 */
export default function LiveDays({ to, initial, unit = false }: { to: string; initial: number; unit?: boolean }) {
  const [n, setN] = useState(initial)
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const tick = () => {
      setN(daysUntilLocal(to))
      clearTimeout(timer)
      timer = setTimeout(tick, msToLocalMidnight() + 1000)
    }
    tick()
    const onVisible = () => { if (document.visibilityState === 'visible') tick() }
    document.addEventListener('visibilitychange', onVisible)
    return () => { clearTimeout(timer); document.removeEventListener('visibilitychange', onVisible) }
  }, [to])
  return (
    <span className="fg-num" data-days-left={to} suppressHydrationWarning>
      {n.toLocaleString('en-GB')}
      {unit ? (n === 1 ? ' day' : ' days') : ''}
    </span>
  )
}
