import { SITE_URL } from '@/lib/config'

interface SoftwareAppJsonLdProps {
  name: string
  description: string
  /** Path of the product page, e.g. '/products/verification'. */
  path: string
  features: string[]
}

/**
 * SoftwareApplication JSON-LD for product pages. States only what the page
 * itself shows: no ratings, prices, latency or certification claims.
 */
export default function SoftwareAppJsonLd({ name, description, path, features }: SoftwareAppJsonLdProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name,
    applicationCategory: 'FinanceApplication',
    applicationSubCategory: 'Anti-money laundering compliance',
    operatingSystem: 'Web',
    url: `${SITE_URL}${path}`,
    description,
    featureList: features,
    areaServed: { '@type': 'Country', name: 'Nigeria' },
    provider: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Fintegrity Technologies Limited' },
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}
