import { SITE_URL, CONTACT_EMAIL, LINKEDIN_URL } from '@/lib/config'
import { COMPANY, FOUNDERS } from '@/lib/site'

const confirmed = (v: string) => !v.includes('{{' + 'CONFIRM')

// Organization.name must match the canonical legal name on the Certificate of Incorporation.
// Founders whose name or role is still a CONFIRM placeholder are left out until confirmed.
const founders = FOUNDERS.filter((f) => confirmed(f.name)).map((f) => ({
  '@type': 'Person',
  name: f.name,
  ...(confirmed(f.role) ? { jobTitle: f.role } : {}),
  worksFor: { '@id': `${SITE_URL}/#organization` },
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: COMPANY.legalName,
      legalName: COMPANY.legalName,
      alternateName: COMPANY.name,
      url: SITE_URL,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/brand/wordmark-color.svg`, width: 180, height: 36 },
      sameAs: [LINKEDIN_URL],
      description:
        'Fintegrity is the real-time AML decision and evidence layer for CBN-regulated fintechs: verification, AML screening, customer lifecycle and transaction monitoring, with one decision before money moves and a record an examiner can follow.',
      identifier: { '@type': 'PropertyValue', propertyID: 'CAC RC number', value: `RC ${COMPANY.rcNumber}` },
      founder: founders,
      areaServed: { '@type': 'Country', name: COMPANY.country },
      address: { '@type': 'PostalAddress', addressLocality: COMPANY.city, addressCountry: 'NG' },
      contactPoint: { '@type': 'ContactPoint', email: CONTACT_EMAIL, contactType: 'sales', areaServed: 'NG', availableLanguage: 'English' },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: COMPANY.name,
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
}

export default function OrganizationJsonLd() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}
