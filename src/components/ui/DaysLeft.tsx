import { BASELINE } from '@/lib/site'
import LiveDays from './LiveDays'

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
 * The number of days to a deadline. Rendered on the server (routes revalidate hourly) and
 * kept current in the browser by LiveDays, in the visitor's own time zone and rolling over
 * at their local midnight.
 */
export default function DaysLeft({ to = BASELINE.othersDeadline, unit = false }: { to?: string; unit?: boolean }) {
  return <LiveDays to={to} initial={daysUntil(to)} unit={unit} />
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}
