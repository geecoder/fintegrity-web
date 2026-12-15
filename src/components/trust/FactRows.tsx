import type { ReactNode } from 'react'
import styles from './Trust.module.css'

export interface FactRow { k: string; v: ReactNode; id?: string }

/** Hairline key/value rows for specifics a reviewer needs (security, company facts). */
export default function FactRows({ rows, label }: { rows: FactRow[]; label?: string }) {
  return (
    <dl className={styles.rows} aria-label={label}>
      {rows.map((r) => (
        <div key={r.k} id={r.id} className={styles.row}>
          <dt className={styles.rowK}>{r.k}</dt>
          <dd className={styles.rowV}>{r.v}</dd>
        </div>
      ))}
    </dl>
  )
}
