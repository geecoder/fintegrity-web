import type { ReactNode } from 'react'
import styles from './CodeSample.module.css'

const TOKEN = /("(?:[^"\\]|\\.)*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?)/g
const DECISION_TONE: Record<string, string> = {
  '"CLEAR"': styles.tClear,
  '"COMPLETE"': styles.tClear,
  '"FLAGGED"': styles.tFlagged,
  '"HELD_FOR_REVIEW"': styles.tHeld,
  '"HOLD_UNTIL_CLEARED"': styles.tHeld,
  '"BLOCKED"': styles.tBlocked,
  '"REJECT"': styles.tBlocked,
}

/**
 * Tiny JSON/shell highlighter: keys, strings, numbers, literals. Decision and
 * system_action values take their state colour. Pure, so it runs on the
 * server or inside a client component.
 */
export function highlight(code: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  let i = 0
  for (const m of code.matchAll(TOKEN)) {
    const at = m.index ?? 0
    if (at > last) out.push(code.slice(last, at))
    const [whole, str, colon, lit, num] = m
    if (str && colon) {
      out.push(<span key={i++} className={styles.tKey}>{str}</span>, colon)
    } else if (str) {
      out.push(<span key={i++} className={DECISION_TONE[str] ?? styles.tStr}>{str}</span>)
    } else if (lit) {
      out.push(<span key={i++} className={styles.tLit}>{lit}</span>)
    } else if (num) {
      out.push(<span key={i++} className={styles.tNum}>{num}</span>)
    } else {
      out.push(whole)
    }
    last = at + whole.length
  }
  if (last < code.length) out.push(code.slice(last))
  return out
}
