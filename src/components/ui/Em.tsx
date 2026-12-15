import type { ReactNode } from 'react'

/** The one italic emerald phrase in a headline. */
export default function Em({ children }: { children: ReactNode }) {
  return <em className="fg-em">{children}</em>
}
