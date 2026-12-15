'use client'

import { useEffect, useState } from 'react'
import { daysUntilClient, msToLagosMidnight } from './days'

/**
 * A day count that stays right on its own. The server renders today's number; in the
 * browser it is checked again on load, when the tab comes back into view, and at
 * midnight Lagos time, so a page left open or served from cache never shows yesterday's.
 */
export default function LiveDays({ to, initial, unit = false }: { to: string; initial: number; unit?: boolean }) {
  const [n, setN] = useState(initial)
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const tick = () => {
      setN(daysUntilClient(to))
      clearTimeout(timer)
      timer = setTimeout(tick, msToLagosMidnight() + 1000)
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
