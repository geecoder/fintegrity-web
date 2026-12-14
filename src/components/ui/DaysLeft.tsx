import { BASELINE } from '@/lib/site'

const DAY = 24 * 60 * 60 * 1000

/** Whole days from today (Lagos) to the date, never negative. */
export function daysUntil(isoDate: string, now: Date = new Date()): number {
  const lagosToday = new Date(now.toLocaleString('en-US', { timeZone: 'Africa/Lagos' }))
  const start = Date.UTC(lagosToday.getFullYear(), lagosToday.getMonth(), lagosToday.getDate())
  const [y, m, d] = isoDate.split('-').map(Number)
  const end = Date.UTC(y, m - 1, d)
  return Math.max(0, Math.round((end - start) / DAY))
}

/**
 * Server component: the live number of days to a deadline. Routes that use it
 * export `revalidate = 3600` so the figure never goes stale.
 */
export default function DaysLeft({ to = BASELINE.othersDeadline, unit = false }: { to?: string; unit?: boolean }) {
  const n = daysUntil(to)
  return (
    <span className="fg-num" data-days-left={to}>
      {n.toLocaleString('en-GB')}
      {unit ? (n === 1 ? ' day' : ' days') : ''}
    </span>
  )
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}
