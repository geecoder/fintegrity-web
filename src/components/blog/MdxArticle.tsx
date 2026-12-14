import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import Link from 'next/link'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import rehypeSlug from 'rehype-slug'
import DaysLeft from '@/components/ui/DaysLeft'
import Callout from '@/components/ui/Callout'
import ConfirmPlaceholder from '@/components/ui/Confirm'
import { BASELINE } from '@/lib/site'
import type { MdxPost } from '@/lib/mdx'
import { getSeriesEpisodes } from '@/lib/blog-posts'
import Figure from './figures/Figure'
import FourDates from './figures/FourDates'
import EightRequirements from './figures/EightRequirements'
import FullHistory from './figures/FullHistory'
import SelfTest, { textOf } from './SelfTest'
import SeriesNav from './SeriesNav'
import { ChecklistCta, ProductCta, WalkthroughCta } from './ArticleCtas'

function MdxLink({ href = '', children, ...rest }: ComponentPropsWithoutRef<'a'>) {
  if (href.startsWith('/') || href.startsWith('#')) return <Link href={href} {...rest}>{children}</Link>
  return <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>
}

function MdxTable(props: ComponentPropsWithoutRef<'table'>) {
  return (
    <div className="fg-table-wrap">
      <table className="fg-table" {...props} />
    </div>
  )
}

/** The components an article may use, bound to the post (series navigation needs its episode). */
function componentsFor(post: MdxPost) {
  const links: Record<number, string> = {}
  for (const ep of getSeriesEpisodes()) if (ep.servable && ep.episode) links[ep.episode] = ep.href
  return {
    a: MdxLink,
    table: MdxTable,
    DaysLeft: ({ to }: { to?: string }) => <DaysLeft to={to ?? BASELINE.othersDeadline} />,
    Figure,
    FourDates,
    EightRequirements,
    FullHistory,
    Callout: ({ title, children }: { title?: string; children: ReactNode }) => <Callout title={title}>{children}</Callout>,
    SelfTest: ({ children, variant }: { children: ReactNode; variant?: 'checklist' | 'scorecard' }) => (
      <SelfTest variant={variant} links={links}>{children}</SelfTest>
    ),
    SeriesNav: () => (post.episode ? <SeriesNav episode={post.episode} /> : null),
    ChecklistCta,
    ProductCta,
    WalkthroughCta,
    Confirm: ({ children }: { children: ReactNode }) => <ConfirmPlaceholder>{textOf(children).trim()}</ConfirmPlaceholder>,
  }
}

/** Renders an MDX post body with GitHub-flavoured Markdown and heading ids. */
export default function MdxArticle({ post }: { post: MdxPost }) {
  return (
    <MDXRemote
      source={post.body}
      components={componentsFor(post)}
      options={{ mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] } }}
    />
  )
}
