import Link from 'next/link'
import { PRODUCTS } from '@/lib/site'
import PlayWhenVisible from '@/components/motion/PlayWhenVisible'
import styles from './ProductPlates.module.css'

const ORDER = ['verification', 'aml-screening', 'customer-lifecycle', 'transaction-monitoring'] as const

/** Plate i of a four-plate stack; the plate for this product is lit. */
function Stack({ lit }: { lit: number }) {
  return (
    <svg viewBox="0 0 120 92" width="120" height="92" aria-hidden="true" className={styles.svg}>
      {[3, 2, 1, 0].map((i) => {
        const y = 22 + i * 16
        return (
          <g key={i} className={i === lit ? styles.lit : styles.plate}>
            <polygon points={`60,${y - 18} 100,${y + 5} 60,${y + 28} 20,${y + 5}`} />
            <polyline points={`20,${y + 5} 20,${y + 9} 60,${y + 32} 100,${y + 9} 100,${y + 5}`} />
          </g>
        )
      })}
    </svg>
  )
}

/** The four products as plates, each linking to its page. */
export default function ProductPlates() {
  const items = ORDER.map((k) => PRODUCTS.find((p) => p.key === k)!)
  return (
    <PlayWhenVisible as="ul" className={styles.plates} aria-label="The four products">
      {items.map((p, i) => (
        <li key={p.key} style={{ ['--k' as string]: i }}>
          <Link href={p.href} className={styles.link}>
            <Stack lit={3 - i} />
            <span className={styles.name}>{p.name}</span>
            <span className={styles.line}>{p.line}</span>
            <span className="fg-arrow-link">See {p.name.toLowerCase()} <span aria-hidden="true">→</span></span>
          </Link>
        </li>
      ))}
    </PlayWhenVisible>
  )
}
