import { DECISIONS, type DecisionCode } from '@/lib/site'

/** A decision state. `as="code"` shows HELD_FOR_REVIEW; `as="prose"` shows "Held for review". */
export default function StatePill({ state, as = 'code' }: { state: DecisionCode; as?: 'code' | 'prose' }) {
  const d = DECISIONS.find((x) => x.code === state)!
  return <span className={`fg-state fg-state-${d.tone}`}>{as === 'code' ? d.code : d.label}</span>
}
