const DAY = 24 * 60 * 60 * 1000

/**
 * Whole days from the visitor's local today to an ISO date (YYYY-MM-DD), never negative.
 * "Local" is the time zone of the visitor's device, so someone in London, Nairobi or
 * Lagos each sees the count for their own calendar day.
 */
export function daysUntilLocal(isoDate: string, now: Date = new Date()): number {
  const start = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
  const [y, m, d] = isoDate.split('-').map(Number)
  return Math.max(0, Math.round((Date.UTC(y, m - 1, d) - start) / DAY))
}

/** Milliseconds until the next midnight in the visitor's own time zone. */
export function msToLocalMidnight(now: Date = new Date()): number {
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 0)
  return Math.max(1000, next.getTime() - now.getTime())
}
