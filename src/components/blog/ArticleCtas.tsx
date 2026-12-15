import type { ReactNode } from 'react'
import ButtonLink from '@/components/ui/ButtonLink'
import { PRODUCTS, type ProductKey } from '@/lib/site'
import styles from './ArticleCtas.module.css'

function Block({ children, href, label, location }: { children?: ReactNode; href: string; label: string; location: string }) {
  return (
    <div className={styles.block}>
      {children && <div className={styles.text}>{children}</div>}
      <ButtonLink href={href} location={location}>{label}</ButtonLink>
    </div>
  )
}

/** In-article call to action: the Baseline Ready checklist (episodes 1 to 4). */
export function ChecklistCta({ children }: { children?: ReactNode }) {
  return <Block href="/baseline-standards#checklist" label="Get the checklist" location="blog-article-checklist">{children}</Block>
}

/** In-article call to action: the matching product page (episodes 5 to 8). */
export function ProductCta({ product, children }: { product: ProductKey; children?: ReactNode }) {
  const p = PRODUCTS.find((x) => x.key === product)
  if (!p) throw new Error(`<ProductCta product="${product}">: unknown product`)
  return <Block href={p.href} label={p.name} location={`blog-article-product-${p.key}`}>{children}</Block>
}

/** In-article call to action: book a walkthrough (episodes 9 and 10). */
export function WalkthroughCta({ children }: { children?: ReactNode }) {
  return <Block href="/demo?intent=walkthrough" label="Book a walkthrough" location="blog-article-walkthrough">{children}</Block>
}
