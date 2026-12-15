import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getBlogPost } from '@/lib/blog'
import { getArticleContent } from '@/content/blog'
import { getMdxPost, isAwaitingReview, type MdxPost } from '@/lib/mdx'
import { getAllSlugs, getCrossLinks, getRelatedPosts } from '@/lib/blog-posts'
import { BASELINE_READY } from '@/lib/blog-series'
import { PRODUCTS } from '@/lib/site'
import { SITE_URL } from '@/lib/config'
import BreadcrumbJsonLd from '@/components/json-ld/BreadcrumbJsonLd'
import CtaBand from '@/components/ui/CtaBand'
import Em from '@/components/ui/Em'
import ArticleBody from '@/components/blog/ArticleBody'
import ArticleScrollUI from '@/components/blog/ArticleScrollUI'
import MdxArticle from '@/components/blog/MdxArticle'
import SeriesCover from '@/components/blog/SeriesCover'
import { SeriesList } from '@/components/blog/SeriesNav'
import Subscribe from '@/components/blog/Subscribe'
import { Byline, CrossLinks, PostJsonLd, RelatedPosts, ReviewRibbon, SaveTheCard } from '@/components/blog/ArticleParts'
import styles from './page.module.css'

// Series covers and articles show a live day count (<DaysLeft>).
export const revalidate = 3600
// Unknown slugs, and posts held back on production by the publishing gate, 404.
export const dynamicParams = false

interface Props {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const url = `${SITE_URL}/blog/${slug}`
  const mdx = getMdxPost(slug)
  if (mdx) {
    const noindex = isAwaitingReview(mdx)
    return {
      title: mdx.seoTitle ?? mdx.title,
      description: mdx.description,
      alternates: { canonical: url },
      robots: noindex ? { index: false, follow: false } : undefined,
      authors: [{ name: 'Genesis Enwenyeokwu' }],
      openGraph: {
        title: mdx.title,
        description: mdx.description,
        type: 'article',
        publishedTime: mdx.publishedAt,
        url,
      },
      twitter: { card: 'summary_large_image', title: mdx.title, description: mdx.description },
    }
  }
  const post = getBlogPost(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: { title: post.title, description: post.description, type: 'article', publishedTime: post.publishedAt, url },
    twitter: { card: 'summary_large_image', title: post.title, description: post.description },
  }
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params
  const mdx = getMdxPost(slug)
  if (mdx) return <MdxPostPage post={mdx} />
  return <LegacyPostPage slug={slug} />
}

/* ── New posts (MDX) ───────────────────────────────────────────────────── */

function ClosingCta({ post }: { post: MdxPost }) {
  const location = `blog-article-${post.slug}`
  if (post.cta === 'checklist') {
    return (
      <CtaBand
        surface="white"
        location={location}
        title={<>Get the Baseline Ready <Em>checklist</Em></>}
        body="All 10 questions on one page, to work through with your team."
        primary={{ href: '/baseline-standards#checklist', label: 'Get the checklist' }}
        secondary={{ href: BASELINE_READY.href, label: 'Read the series' }}
      />
    )
  }
  if (post.cta === 'product') {
    const p = PRODUCTS.find((x) => x.key === post.product) ?? PRODUCTS.find((x) => x.key === 'transaction-monitoring')!
    return (
      <CtaBand
        surface="white"
        location={location}
        title={<>See how Fintegrity <Em>handles it</Em></>}
        body={`${p.name}: ${p.line}`}
        primary={{ href: p.href, label: `See ${p.name.toLowerCase()}` }}
        secondary={{ href: '/demo?intent=walkthrough', label: 'Book a walkthrough' }}
      />
    )
  }
  return (
    <CtaBand
      surface="white"
      location={location}
      title={<>Book a <Em>walkthrough</Em></>}
      body="Verification, AML screening, transaction monitoring and customer lifecycle in one portal, shown with your own flows."
      primary={{ href: '/demo?intent=walkthrough', label: 'Book a walkthrough' }}
      secondary={{ href: BASELINE_READY.href, label: 'Read the series' }}
    />
  )
}

function MdxPostPage({ post }: { post: MdxPost }) {
  const awaiting = isAwaitingReview(post)
  const related = getRelatedPosts(post.slug, 3)
  const inSeries = post.series === BASELINE_READY.slug && post.episode
  const crumbs = inSeries
    ? [
        { name: 'Blog', href: '/blog' },
        { name: BASELINE_READY.name, href: BASELINE_READY.href },
        { name: post.title, href: `/blog/${post.slug}` },
      ]
    : [
        { name: 'Blog', href: '/blog' },
        { name: post.title, href: `/blog/${post.slug}` },
      ]

  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <PostJsonLd
        slug={post.slug}
        title={post.title}
        description={post.description}
        publishedAt={post.publishedAt}
        updatedAt={post.updatedAt}
        category={post.category}
        author={post.author}
        series={inSeries ? BASELINE_READY.name : undefined}
      />
      {awaiting && <ReviewRibbon />}

      <article>
        <header className={`${post.tone === 'navy' ? 'fg-surface-navy fg-texture-dots' : 'fg-surface-ledger'} ${styles.coverSection}`}>
          <div className="fg-container">
            <nav aria-label="Breadcrumb" className={styles.crumbs}>
              <Link href="/blog">Blog</Link>
              <span aria-hidden="true">/</span>
              {inSeries ? <Link href={BASELINE_READY.href}>{BASELINE_READY.name}</Link> : <span>{post.category}</span>}
            </nav>
            {inSeries ? (
              <SeriesCover
                as="h1"
                size="hero"
                episode={post.episode!}
                title={post.title}
                emphasis={post.emphasis}
                question={post.question}
                tone={post.tone}
              />
            ) : (
              <h1 className="fg-h1">{post.title}</h1>
            )}
          </div>
        </header>

        <div className={`fg-surface-ledger ${styles.bodySection}`}>
          <div className={`fg-container ${styles.layout}`}>
            <aside className={styles.tocAside} aria-label="Contents">
              <div className={styles.tocSticky}>
                <p className="fg-label">On this page</p>
                <ArticleScrollUI headings={post.headings} />
              </div>
            </aside>

            <div className={styles.bodyCol}>
              <div className={styles.meta}>
                <Byline author={post.author} reviewedBy={post.reviewedBy} publishedAt={post.publishedAt} readMinutes={post.readMinutes} />
                <p className={`fg-lead ${styles.dek}`}>{post.description}</p>
              </div>

              <div className={`fg-prose ${styles.prose}`}>
                <MdxArticle post={post} />
              </div>

              <div className={styles.after}>
                {inSeries && <SaveTheCard episode={post.episode!} />}
                {inSeries && <SeriesList current={post.episode} />}
                <Subscribe location={`blog-article-${post.slug}`} compact />
                <RelatedPosts posts={related} />
              </div>
            </div>
          </div>
        </div>
      </article>

      <ClosingCta post={post} />
    </>
  )
}

/* ── Posts written before the rebuild (block renderer) ─────────────────── */

const DEFAULT_CTA = {
  title: 'See the Decision API',
  body: 'Explore the four-state decision model in a live Fintegrity demo.',
}

function LegacyPostPage({ slug }: { slug: string }) {
  const post = getBlogPost(slug)
  const content = getArticleContent(slug)
  if (!post || !content) notFound()

  const headings = content.blocks
    .filter((b): b is { type: 'h2'; id: string; text: string } => b.type === 'h2')
    .map((b) => ({ id: b.id, label: b.text }))
  const cta = content.cta ?? DEFAULT_CTA
  const related = getRelatedPosts(slug, 3)
  const crossLinks = getCrossLinks(slug)

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Blog', href: '/blog' },
          { name: post.title, href: `/blog/${slug}` },
        ]}
      />
      <PostJsonLd
        slug={slug}
        title={post.title}
        description={post.description}
        publishedAt={post.publishedAt}
        category={post.category}
      />

      <article>
        <header className={`fg-surface-white ${styles.legacyHeader}`}>
          <div className="fg-container">
            <nav aria-label="Breadcrumb" className={styles.crumbs}>
              <Link href="/blog">Blog</Link>
              <span aria-hidden="true">/</span>
              <span>{post.category}</span>
            </nav>
            <h1 className={styles.legacyTitle}>{post.title}</h1>
            <p className={`fg-lead ${styles.legacyDek}`}>{post.description}</p>
            <Byline publishedAt={post.publishedAt} readMinutes={parseInt(post.readTime, 10) || 5} />
          </div>
        </header>

        <div className={`fg-surface-ledger ${styles.bodySection}`}>
          <div className={`fg-container ${styles.layout}`}>
            <aside className={styles.tocAside} aria-label="Contents">
              <div className={styles.tocSticky}>
                <p className="fg-label">On this page</p>
                <ArticleScrollUI headings={headings} />
              </div>
            </aside>

            <div className={styles.bodyCol}>
              <CrossLinks posts={crossLinks} />
              <ArticleBody blocks={content.blocks} />
              <div className={styles.after}>
                <Subscribe location={`blog-article-${slug}`} compact />
                <RelatedPosts posts={related} />
              </div>
            </div>
          </div>
        </div>
      </article>

      <CtaBand
        surface="white"
        location={`blog-article-${slug}`}
        title={cta.title}
        body={cta.body}
        primary={{ href: '/demo', label: 'Book a demo' }}
        secondary={{ href: '/products/transaction-monitoring#decision-api', label: 'API overview' }}
      />
    </>
  )
}
