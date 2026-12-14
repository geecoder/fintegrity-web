import { Children, isValidElement, type ReactNode } from 'react'
import Scorecard, { type ScorecardItem } from './Scorecard'
import styles from './SelfTest.module.css'

interface SelfTestProps {
  children: ReactNode
  /** "scorecard": the numbered list becomes an interactive self-test (episode 10). */
  variant?: 'checklist' | 'scorecard'
  /** Links back to each episode, by question number (scorecard only). */
  links?: Record<number, string>
}

/** Plain text of a React tree, for turning an MDX list into scorecard items. */
export function textOf(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children)
  return ''
}

function listItems(node: ReactNode): string[] {
  const out: string[] = []
  Children.forEach(node, (child) => {
    if (!isValidElement<{ children?: ReactNode }>(child)) return
    if (child.type === 'li') out.push(textOf(child.props.children).trim())
    else out.push(...listItems(child.props.children))
  })
  return out
}

/**
 * "This week's self-test", styled as a checklist. Lists inside it get tick
 * boxes. With variant="scorecard" the list becomes an interactive score.
 */
export default function SelfTest({ children, variant = 'checklist', links = {} }: SelfTestProps) {
  if (variant === 'scorecard') {
    const items: ScorecardItem[] = listItems(children).map((text, i) => ({ text, href: links[i + 1] }))
    return <Scorecard items={items} />
  }
  return (
    <aside className={styles.selfTest} aria-label="Self-test">
      <p className={styles.label}>
        <span className={styles.box} aria-hidden="true" />
        Self-test
      </p>
      <div className={styles.body}>{children}</div>
    </aside>
  )
}
