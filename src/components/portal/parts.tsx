import { DECISIONS, type DecisionCode } from '@/lib/site'
import s from './portal.module.css'

/** Alert review states, as the API names them. */
export type AlertStateLabel = 'In Review' | 'Escalated' | 'Accepted' | 'Rejected'
/** Case states, as the API names them. */
export type CaseStateLabel = 'Created' | 'Investigating' | 'Escalated' | 'Reported' | 'Closed' | 'Reopened'

const TONE: Record<string, string> = { clear: s.clear, flagged: s.flagged, held: s.held, blocked: s.blocked }

/** A decision pill at portal scale. Shows the API value (HELD_FOR_REVIEW). */
export function DecisionPill({ decision }: { decision: DecisionCode }) {
  const d = DECISIONS.find((x) => x.code === decision)!
  return <span className={`${s.pill} ${TONE[d.tone]}`}>{d.code}</span>
}

const STATE_TONE: Record<string, string> = {
  'In Review': s.stOpen, Created: s.stOpen, Investigating: s.stOpen, Reopened: s.stOpen, Waiting: s.stOpen, Due: s.stEsc,
  Escalated: s.stEsc, Overdue: s.stBad, Accepted: s.stBad, Reported: s.stBad,
  Rejected: s.stDone, Closed: s.stDone, Cleared: s.stDone, 'On schedule': s.stDone,
}

/** A review state in words, with a small dot. */
export function ReviewState({ state }: { state: string }) {
  return <span className={`${s.st} ${STATE_TONE[state] ?? s.stOpen}`}>{state}</span>
}

/** Monogram avatar. Never a photograph. */
export function Monogram({ initials, large }: { initials: string; large?: boolean }) {
  return <span className={`${s.avatar} ${large ? s.avatarLg : ''}`} aria-hidden="true">{initials}</span>
}
