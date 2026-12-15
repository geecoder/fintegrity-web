import type { ReactNode } from 'react'

export type Surface = 'ledger' | 'white' | 'navy'

interface SectionProps {
  surface?: Surface
  /** Mono section index, e.g. index="01" label="Why now" renders "01 / Why now". */
  index?: string
  label?: string
  id?: string
  size?: 'md' | 'sm'
  /** Dotted texture and registration marks; navy only. */
  texture?: boolean
  narrow?: boolean
  className?: string
  containerClassName?: string
  children: ReactNode
  'aria-label'?: string
}

/** A page section on one of the three surfaces. A surface change means a new argument. */
export default function Section({
  surface = 'ledger', index, label, id, size = 'md', texture, narrow, className, containerClassName, children, ...rest
}: SectionProps) {
  const cls = [
    `fg-surface-${surface}`,
    size === 'sm' ? 'fg-section-sm' : 'fg-section',
    texture && surface === 'navy' ? 'fg-texture-dots fg-regmarks' : '',
    className ?? '',
  ].join(' ').trim()
  return (
    <section id={id} className={cls} aria-label={rest['aria-label']}>
      <div className={`fg-container ${narrow ? 'fg-container-narrow' : ''} ${containerClassName ?? ''}`.trim()}>
        {(index || label) && <SectionIndex index={index} label={label} />}
        {children}
      </div>
    </section>
  )
}

export function SectionIndex({ index, label }: { index?: string; label?: string }) {
  return (
    <p className="fg-index">
      {index && <b>{index}</b>}
      {index && label && <span aria-hidden="true">/</span>}
      {label && <span>{label}</span>}
    </p>
  )
}
