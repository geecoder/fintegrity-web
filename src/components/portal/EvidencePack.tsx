import s from './portal.module.css'

export interface EvidencePackProps {
  title?: string
  reference: string
  subject: string
  lines: { label: string; value: string }[]
  /** The hash-chain strip: each entry links to the one before it. */
  chain: { label: string; hash: string }[]
  footer?: string
}

/**
 * The evidence pack as a paper document on ledger, with a hash-chain strip
 * (brief 4.6 #5). Illustrative: the layout of a record, not a real export.
 */
export default function EvidencePack({ title = 'Evidence pack', reference, subject, lines, chain, footer }: EvidencePackProps) {
  return (
    <div className={`${s.view} ${s.ledger}`}>
      <div className={s.sheetStack}>
        <div className={s.sheetBack} aria-hidden="true" />
        <article className={s.sheet} aria-label={`${title} ${reference}`}>
          <header className={s.sheetHead}>
            <span className={s.sheetTitle}>{title}</span>
            <span className={s.mono}>{reference}</span>
          </header>
          <div className={s.muted}>{subject}</div>
          <dl className={s.lines}>
            {lines.map((l) => (<div key={l.label}><dt>{l.label}</dt><dd>{l.value}</dd></div>))}
          </dl>
          <div>
            <div className={s.paneTitle} style={{ marginBottom: 8 }}>Record chain</div>
            <ol className={s.chain} aria-label="Each record carries the hash of the one before it">
              {chain.map((c, i) => (
                <li key={c.hash} className={`${s.link} ${i === chain.length - 1 ? s.linkLast : ''}`}>
                  <span className={s.linkLabel}>{c.label}</span>
                  <span className={s.linkHash}>{c.hash}</span>
                </li>
              ))}
            </ol>
          </div>
          {footer && <div className={s.sheetFoot}><span className={`${s.mono} ${s.muted}`}>{footer}</span></div>}
        </article>
      </div>
    </div>
  )
}
