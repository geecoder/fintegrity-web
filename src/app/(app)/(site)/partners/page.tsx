import type { Metadata } from 'next'
import Section from '@/components/ui/Section'
import Em from '@/components/ui/Em'
import ButtonLink from '@/components/ui/ButtonLink'
import { SITE_URL } from '@/lib/config'

// Not indexed until there is real partner content to publish (brief 5.1).
export const metadata: Metadata = {
  title: 'Partners',
  description: 'Fintegrity partner programme for payment infrastructure providers, compliance consultancies and fintech enablers.',
  alternates: { canonical: `${SITE_URL}/partners` },
  robots: { index: false, follow: true },
}

export default function PartnersPage() {
  return (
    <Section surface="ledger" narrow>
      <div style={{ display: 'grid', gap: 22, justifyItems: 'start', paddingBlock: 'clamp(24px, 6vw, 72px)' }}>
        <p className="fg-label">Partners</p>
        <h1 className="fg-h1">A partner programme, <Em>when we have one to show.</Em></h1>
        <p className="fg-body">
          We will publish technology and consulting partners here once there are agreements we can name. Until then, if you
          build payment infrastructure or advise CBN-regulated institutions and want to work with us, write to us through the
          contact page.
        </p>
        <div className="fg-btn-row">
          <ButtonLink href="/contact" location="partners-stub">Contact us</ButtonLink>
          <ButtonLink href="/founding-partners" variant="secondary" location="partners-stub">Founding Partners programme</ButtonLink>
        </div>
      </div>
    </Section>
  )
}
