import type { ReactNode } from 'react'
import BlogImage from '../BlogImage'
import PlayWhenVisible from '@/components/motion/PlayWhenVisible'
import ProdVerification from '@/components/illustrations/ProdVerification'
import ProdAmlScreening from '@/components/illustrations/ProdAmlScreening'
import ProdTransactionMonitoring from '@/components/illustrations/ProdTransactionMonitoring'
import ProdCustomerLifecycle from '@/components/illustrations/ProdCustomerLifecycle'
import { DECISIONS } from '@/lib/site'
import StatePill from '@/components/ui/StatePill'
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

/** The product boards are drawn live (and animate); the PNGs stay as downloads. */
const LIVE: Record<string, (props: { label: string }) => ReactNode> = {
  'product-verification': ProdVerification,
  'product-aml-screening': ProdAmlScreening,
  'product-transaction-monitoring': ProdTransactionMonitoring,
  'product-customer-lifecycle': ProdCustomerLifecycle,
}

const MONEY: Record<string, string> = {
  CLEAR: 'The money moves.',
  FLAGGED: 'The money moves, and a review is queued.',
  HELD_FOR_REVIEW: 'The money waits for a person.',
  BLOCKED: 'The money stops.',
}

/** "Four answers. Every transaction." drawn in HTML; the decisions stamp in one by one. */
function FourAnswers({ caption }: { caption?: string }) {
  return (
    <PortedFigure name="four-answers" surface="ledger" label="Four answers for every transaction" caption={caption ?? 'Four answers, one decision before the money moves.'} download={false}>
      <BoardHead right="The decision" />
      <p className={styles.boardTitle}>Four answers. <em className="fg-em">Every transaction.</em></p>
      <ol className={styles.answers}>
        {DECISIONS.map((d) => (
          <li key={d.code} className={styles.answer}>
            <span className={styles.answerPill}><StatePill state={d.code} as="prose" /></span>
            <span className={styles.answerWhat}>{MONEY[d.code]}</span>
          </li>
        ))}
      </ol>
      <BoardFoot figure="1">decision before the money moves</BoardFoot>
    </PortedFigure>
  )
}

/** An in-article figure: drawn live where we have the drawing, otherwise WebP through next/image. */
export default function Figure({ src, alt, caption }: FigureProps) {
  if (src === 'four-answers') return <FourAnswers caption={caption} />
  const Live = LIVE[src]
  if (Live) {
    return (
      <PlayWhenVisible as="figure" className={`${styles.figure} ${styles.square} ${styles.live}`}>
        <div className={`fg-surface-ledger ${styles.liveBoard}`}><Live label={alt} /></div>
        {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
      </PlayWhenVisible>
    )
  }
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
  name, caption, surface, children, label, download = true,
}: { name: string; caption: string; surface: 'navy' | 'ledger'; children: ReactNode; label: string; download?: boolean }) {
  return (
    <PlayWhenVisible as="figure" className={styles.ported} aria-label={label}>
      <div className={`fg-surface-${surface} ${styles.board}`}>{children}</div>
      <figcaption className={styles.caption}>
        {caption}
        {download && (
          <>
            {' '}
            <a href={`${BASE}/${name}.png`} className={styles.download} download>
              Download the graphic (PNG)
            </a>
          </>
        )}
      </figcaption>
    </PlayWhenVisible>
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
