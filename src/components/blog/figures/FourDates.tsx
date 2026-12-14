import { BASELINE } from '@/lib/site'
import { formatDate } from '@/components/ui/DaysLeft'
import { PortedFigure, BoardHead, BoardFoot } from './Figure'
import styles from './Figures.module.css'

const DAY = 24 * 60 * 60 * 1000
const span = Math.round((Date.parse(BASELINE.othersDeadline) - Date.parse(BASELINE.issued)) / DAY)

/* NEEDS COMPLIANCE REVIEW: all four dates (BASELINE in src/lib/site.ts) */
const DATES = [
  { date: BASELINE.issued, what: 'The Standards are issued', tone: 'past' },
  { date: BASELINE.roadmapsDue, what: 'Implementation roadmaps due', tone: 'past' },
  { date: BASELINE.banksDeadline, what: 'Deadline for banks', tone: 'next' },
  { date: BASELINE.othersDeadline, what: 'Deadline for everyone else', tone: 'final' },
] as const

/** "Four dates. One deadline." Ported from handoff/graphics-src/Info1.dc.html. */
export default function FourDates() {
  return (
    <PortedFigure
      name="four-dates"
      surface="navy"
      label="The timeline of the CBN Baseline Standards"
      caption="The four dates in the Baseline Standards timeline."
    >
      <BoardHead right="The timeline" />
      <p className={styles.boardTitle}>
        Four dates. <em className="fg-em">One deadline.</em>
      </p>
      <ol className={styles.timeline}>
        {DATES.map((d, i) => (
          <li key={d.date} className={`${styles.tlItem} ${styles[`tl_${d.tone}`]}`}>
            <span className={styles.tlDot} aria-hidden="true" />
            <span className={`${styles.tlDate} fg-num`}>{formatDate(d.date)}</span>
            <span className={styles.tlWhat}>{d.what}</span>
            {i === 1 && (
              <span className={styles.tlNote}>
                Fifteen months sit between the roadmap date and the first deadline. That is the window to choose,
                integrate, tune and test.
              </span>
            )}
          </li>
        ))}
      </ol>
      <BoardFoot figure={String(span)}>days, from issue to final deadline</BoardFoot>
    </PortedFigure>
  )
}
