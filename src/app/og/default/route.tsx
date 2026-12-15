import { brandOg } from '@/lib/og'

export const runtime = 'nodejs'
export const revalidate = 3600

/** Stable URL for the default share image, referenced from page metadata (DEFAULT_OG_IMAGE). */
export function GET() {
  return brandOg({
    kicker: 'Real-time AML for CBN-regulated fintechs',
    title: 'Prove every transaction was checked.',
    em: 'checked',
    sub: 'Verification, AML screening and transaction monitoring.',
  })
}
