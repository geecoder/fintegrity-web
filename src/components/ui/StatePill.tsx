import { DECISIONS, type DecisionCode } from '@/lib/site'

/** A decision state, always in words: "Held for review", never HELD_FOR_REVIEW. */
export default function StatePill({ state }: { state: DecisionCode; as?: 'code' | 'prose' }) {
  const d = DECISIONS.find((x) => x.code === state)!
  return <span className={`fg-state fg-state-${d.tone}`}>{d.label}</span>
}
