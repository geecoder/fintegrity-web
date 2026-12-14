import type { ReactNode } from 'react'
import BlogImage from '../BlogImage'
import styles from './Figures.module.css'

const BASE = '/blog/baseline-ready'

/** Pixel size of each converted figure at 2160 px wide (aspect ratio is what matters). */
const SIZES: Record<string, [number, number]> = {
  'four-dates': [2160, 2700],
  'eight-requirements': [2160, 2700],
  'full-history': [2160, 2700],
  'four-answers': [2160, 2700],
  'product-verification': [2160, 2160],
  'product-aml-screening': [2160, 2160],
  'product-transaction-monitoring': [2160, 2160],
  'product-customer-lifecycle': [2160, 2160],
}

interface FigureProps {
  /** Name of a converted figure in public/blog/baseline-ready, e.g. "four-answers". */
  src: string
  alt: string
  caption?: string
}

/** An in-article figure served as WebP through next/image. */
export default function Figure({ src, alt, caption }: FigureProps) {
  const size = SIZES[src]
  if (!size) throw new Error(`<Figure src="${src}">: unknown figure. Add it to scripts/convert-figures.mjs and SIZES.`)
  const [w, h] = size
  const portrait = h > w
  return (
    <figure className={`${styles.figure} ${portrait ? styles.portrait : styles.square}`}>
      <BlogImage
        src={`${BASE}/${src}`}
        alt={alt}
        width={w}
        height={h}
        sizes={portrait ? '(max-width: 600px) 100vw, 520px' : '(max-width: 760px) 100vw, 600px'}
        className={styles.img}
      />
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  )
}

/** Frame for the figures ported from the campaign boards to HTML. */
export function PortedFigure({
  name, caption, surface, children, label,
}: { name: string; caption: string; surface: 'navy' | 'ledger'; children: ReactNode; label: string }) {
  return (
    <figure className={styles.ported} aria-label={label}>
      <div className={`fg-surface-${surface} ${styles.board}`}>{children}</div>
      <figcaption className={styles.caption}>
        {caption}{' '}
        <a href={`${BASE}/${name}.png`} className={styles.download} download>
          Download the graphic (PNG)
        </a>
      </figcaption>
    </figure>
  )
}

export function BoardHead({ right }: { right: string }) {
  return (
    <div className={styles.boardHead}>
      <span className={styles.boardSeries}>Baseline Ready</span>
      <span className={styles.boardRight}>{right}</span>
    </div>
  )
}

export function BoardFoot({ figure, children }: { figure: string; children: ReactNode }) {
  return (
    <div className={styles.boardFoot}>
      <span className={`${styles.footFigure} fg-num`}>{figure}</span>
      <span className={styles.footText}>{children}</span>
    </div>
  )
}
