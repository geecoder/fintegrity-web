const DAY = 24 * 60 * 60 * 1000
const LAGOS_OFFSET = 60 * 60 * 1000 // West Africa Time, UTC+1 all year

/** Whole days from today in Lagos to an ISO date (YYYY-MM-DD), never negative. */
export function daysUntilClient(isoDate: string, now = Date.now()): number {
  const lagos = new Date(now + LAGOS_OFFSET)
  const start = Date.UTC(lagos.getUTCFullYear(), lagos.getUTCMonth(), lagos.getUTCDate())
  const [y, m, d] = isoDate.split('-').map(Number)
  return Math.max(0, Math.round((Date.UTC(y, m - 1, d) - start) / DAY))
}

/** Milliseconds until the next midnight in Lagos. */
export function msToLagosMidnight(now = Date.now()): number {
  const lagos = now + LAGOS_OFFSET
  return DAY - (lagos % DAY)
}
