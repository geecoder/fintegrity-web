'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import type { BlogCategory, PostSummary } from '@/lib/blog-types'
import { BLOG_CATEGORIES, formatDate } from '@/lib/blog'
import styles from './BlogIndexFilter.module.css'

type Filter = 'all' | BlogCategory

/** All posts, old and new, with the category filter. */
export default function BlogIndexFilter({ posts }: { posts: PostSummary[] }) {
  const [filter, setFilter] = useState<Filter>('all')

  const counts = useMemo(() => {
    const out: Record<Filter, number> = { all: posts.length, Compliance: 0, Product: 0, Regulation: 0, Engineering: 0 }
    for (const p of posts) out[p.category] += 1
    return out
  }, [posts])

  const filtered = filter === 'all' ? posts : posts.filter((p) => p.category === filter)
  const countLabel = `${filtered.length} ${filtered.length === 1 ? 'post' : 'posts'}`

  return (
    <div>
      <div className={styles.filterRow}>
        <div className={styles.pills} role="group" aria-label="Filter posts by category">
          {(['all', ...BLOG_CATEGORIES] as Filter[]).map((f) => (
            <button
              key={f}
              type="button"
              className={filter === f ? styles.pillActive : styles.pill}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'All posts' : f}
              <span className={`${styles.pillCount} fg-num`}>{counts[f]}</span>
            </button>
          ))}
        </div>
        <span className={`${styles.countLabel} fg-num`} aria-live="polite">
          {countLabel}
        </span>
      </div>

      <ul className={styles.list}>
        {filtered.map((post) => (
          <li key={post.slug}>
            <Link href={post.href} className={styles.row}>
              <span className={`${styles.rowDate} fg-num`}>
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              </span>
              <span className={styles.rowCategory}>
                {post.series && post.episode ? `Baseline Ready ${String(post.episode).padStart(2, '0')}` : post.category}
              </span>
              <span className={styles.rowMain}>
                <span className={styles.rowTitle}>{post.title}</span>
                <span className={styles.rowDek}>{post.description}</span>
                {post.awaitingReview && <span className={styles.review}>Awaiting compliance review</span>}
              </span>
              <span className={styles.rowArrow} aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
