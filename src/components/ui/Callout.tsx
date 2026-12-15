import type { ReactNode } from 'react'

export default function Callout({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <aside className="fg-callout">
      {title && <p className="fg-callout-title">{title}</p>}
      <div>{children}</div>
    </aside>
  )
}
