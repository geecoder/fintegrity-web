import { highlight } from './highlight'
import styles from './CodeSample.module.css'

interface CodeBlockProps {
  label: string
  meta?: string
  code: string
  /** Cap the height and scroll inside; the block stays keyboard reachable. */
  tall?: boolean
}

/** One code panel. Scrolls horizontally on small screens with a visible cue. */
export function CodeBlock({ label, meta, code, tall }: CodeBlockProps) {
  return (
    <div className={styles.block}>
      <div className={styles.head}>
        <span className={styles.label}>{label}</span>
        {meta && <span className={styles.meta}>{meta}</span>}
      </div>
      <pre className={`${styles.pre} ${tall ? styles.tall : ''}`} tabIndex={0} aria-label={`${label} code sample`}>
        <code>{highlight(code)}</code>
      </pre>
    </div>
  )
}

interface CodePairProps {
  method?: string
  path?: string
  request: string
  response: string
  status?: string
  /** "From the published API reference" style note under the pair. */
  source?: string
  stacked?: boolean
}

/** A request and its response, side by side on wide screens. */
export default function CodePair({ method, path, request, response, status = '200 OK', source, stacked }: CodePairProps) {
  return (
    <figure className={styles.figure}>
      <div className={`${styles.pair} ${stacked ? styles.stacked : ''}`}>
        <CodeBlock label="Request" meta={method && path ? `${method} ${path}` : undefined} code={request} tall />
        <CodeBlock label="Response" meta={status} code={response} tall />
      </div>
      {source && <figcaption className={styles.source}>{source}</figcaption>}
    </figure>
  )
}
