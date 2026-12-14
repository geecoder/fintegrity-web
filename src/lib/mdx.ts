/**
 * MDX blog posts: content/blog/<slug>.mdx with YAML front matter.
 * Server only (reads the file system at build and on revalidation).
 *
 * The publishing gate (brief 6.7): a post with contentType "regulatory" and
 * any reviewStatus other than "approved" is visible on preview and local
 * builds with an "Awaiting compliance review" ribbon and noindex. When
 * VERCEL_ENV is "production" it is not listed, not in the sitemap, and its
 * route returns 404. Publish by changing one line to `reviewStatus: approved`.
 */
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import matter from 'gray-matter'
import type { BlogCategory } from './blog-types'
import type { ProductKey } from './site'

const CONTENT_DIR = join(process.cwd(), 'content', 'blog')

export type ContentType = 'regulatory' | 'product' | 'engineering'
export type ReviewStatus = 'pending' | 'approved'
export type CtaType = 'checklist' | 'product' | 'walkthrough'
export type Tone = 'navy' | 'light'

export interface MdxFrontMatter {
  title: string
  /** Shorter page title for search (under 60 characters); defaults to title. */
  seoTitle?: string
  description: string
  slug: string
  series?: 'baseline-ready'
  episode?: number
  question?: string
  emphasis?: string
  category: BlogCategory
  author: string
  reviewedBy?: string
  publishedAt: string
  updatedAt?: string
  contentType: ContentType
  reviewStatus: ReviewStatus
  cta: CtaType
  product?: ProductKey
  tone: Tone
  figures: string[]
  related: string[]
}

export interface Heading {
  id: string
  label: string
}

export interface MdxPost extends MdxFrontMatter {
  body: string
  readMinutes: number
  headings: Heading[]
}

const CATEGORIES: BlogCategory[] = ['Compliance', 'Product', 'Regulation', 'Engineering']
const PRODUCTS: ProductKey[] = ['transaction-monitoring', 'aml-screening', 'verification', 'customer-lifecycle']

function fail(file: string, msg: string): never {
  throw new Error(`content/blog/${file}: ${msg}`)
}

function str(data: Record<string, unknown>, key: string, file: string, required = true): string | undefined {
  const v = data[key]
  if (v === undefined || v === null || v === '') {
    if (required) fail(file, `front matter "${key}" is required`)
    return undefined
  }
  if (v instanceof Date) return v.toISOString().slice(0, 10)
  if (typeof v !== 'string' && typeof v !== 'number') fail(file, `front matter "${key}" must be text`)
  return String(v)
}

function oneOf<T extends string>(value: string | undefined, allowed: readonly T[], key: string, file: string): T {
  if (!value || !allowed.includes(value as T)) fail(file, `front matter "${key}" must be one of ${allowed.join(', ')}`)
  return value as T
}

function list(data: Record<string, unknown>, key: string): string[] {
  const v = data[key]
  return Array.isArray(v) ? v.map(String) : []
}

/** Same rules as rehype-slug (github-slugger) for the plain headings we use. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .replace(/\s/g, '-')
}

function plainText(md: string): string {
  return md
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`#|>-]/g, ' ')
}

function parse(file: string): MdxPost {
  const raw = readFileSync(join(CONTENT_DIR, file), 'utf8')
  const { data, content } = matter(raw)
  const slug = str(data, 'slug', file)!
  if (`${slug}.mdx` !== file) fail(file, `slug "${slug}" must match the file name`)

  const episodeRaw = data.episode
  const episode = typeof episodeRaw === 'number' ? episodeRaw : undefined

  const headings: Heading[] = []
  let inCode = false
  for (const line of content.split('\n')) {
    if (line.startsWith('```')) inCode = !inCode
    const m = !inCode && line.match(/^## (.+)$/)
    if (m) headings.push({ id: slugify(m[1].trim()), label: m[1].trim() })
  }

  const words = plainText(content).split(/\s+/).filter(Boolean).length

  return {
    title: str(data, 'title', file)!,
    seoTitle: str(data, 'seoTitle', file, false),
    description: str(data, 'description', file)!,
    slug,
    series: data.series === 'baseline-ready' ? 'baseline-ready' : undefined,
    episode,
    question: str(data, 'question', file, false),
    emphasis: str(data, 'emphasis', file, false),
    category: oneOf(str(data, 'category', file), CATEGORIES, 'category', file),
    author: str(data, 'author', file)!,
    reviewedBy: str(data, 'reviewedBy', file, false),
    publishedAt: str(data, 'publishedAt', file)!,
    updatedAt: str(data, 'updatedAt', file, false),
    contentType: oneOf(str(data, 'contentType', file), ['regulatory', 'product', 'engineering'] as const, 'contentType', file),
    reviewStatus: oneOf(str(data, 'reviewStatus', file), ['pending', 'approved'] as const, 'reviewStatus', file),
    cta: oneOf(str(data, 'cta', file), ['checklist', 'product', 'walkthrough'] as const, 'cta', file),
    product: data.product ? oneOf(str(data, 'product', file), PRODUCTS, 'product', file) : undefined,
    tone: oneOf(str(data, 'tone', file), ['navy', 'light'] as const, 'tone', file),
    figures: list(data, 'figures'),
    related: list(data, 'related'),
    body: content,
    readMinutes: Math.max(1, Math.ceil(words / 230)),
    headings,
  }
}

let cache: MdxPost[] | null = null

/** Every MDX post, gate ignored. Series posts in episode order, then newest first. */
export function getAllMdxPostsUnfiltered(): MdxPost[] {
  if (cache && process.env.NODE_ENV === 'production') return cache
  let files: string[] = []
  try {
    files = readdirSync(CONTENT_DIR).filter((f) => f.endsWith('.mdx'))
  } catch {
    files = []
  }
  cache = files.map(parse).sort((a, b) => {
    if (a.series && b.series && a.series === b.series) return (a.episode ?? 0) - (b.episode ?? 0)
    return a.publishedAt < b.publishedAt ? 1 : -1
  })
  return cache
}

export function isProductionDeploy(): boolean {
  return process.env.VERCEL_ENV === 'production'
}

/** Regulatory content that compliance has not yet approved. */
export function isAwaitingReview(p: Pick<MdxFrontMatter, 'contentType' | 'reviewStatus'>): boolean {
  return p.contentType === 'regulatory' && p.reviewStatus !== 'approved'
}

/** Whether this deployment may serve the post at all. */
export function isServable(p: Pick<MdxFrontMatter, 'contentType' | 'reviewStatus'>): boolean {
  return !(isProductionDeploy() && isAwaitingReview(p))
}

/** MDX posts this deployment serves. */
export function getMdxPosts(): MdxPost[] {
  return getAllMdxPostsUnfiltered().filter(isServable)
}

export function getMdxPost(slug: string): MdxPost | undefined {
  return getMdxPosts().find((p) => p.slug === slug)
}
