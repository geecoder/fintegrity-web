import type { Metadata } from 'next'
import BreadcrumbJsonLd from '@/components/json-ld/BreadcrumbJsonLd'
import Em from '@/components/ui/Em'
import DemoForm from '@/components/demo/DemoForm'
import { isIntent, type DemoIntent } from '@/components/demo/intents'
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/config'
import { FOUNDERS } from '@/lib/site'
import styles from './page.module.css'

const CEO = FOUNDERS[0]

const TITLE = 'Book a Demo'
const DESCRIPTION = 'See Fintegrity decide, enforce and prove on transaction shapes like yours. A 30-minute call with the team that builds it.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/demo` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE], title: 'Book a Fintegrity demo', description: DESCRIPTION, url: `${SITE_URL}/demo` },
}

const HEADLINES: Record<DemoIntent, { pre: string; em: string; lede: string }> = {
  walkthrough: { pre: 'See a decision on ', em: 'your own transactions.', lede: 'Tell us about your business and we will show you how Fintegrity decides, enforces and proves, against transactions shaped like yours.' },
  quote: { pre: 'A quote built on ', em: 'your volume.', lede: 'Pricing is quoted. Tell us your volume and which products you need, and we will come back with a number built around your business.' },
  security: { pre: 'The security pack, ', em: 'and the people who wrote it.', lede: 'Ask for the security pack and a review call. We walk your security reviewer through hosting, access, encryption and data protection.' },
  partner: { pre: 'Talk to us about ', em: 'a Founding Partner seat.', lede: 'Five seats, ninety days, founders on call. Tell us about your institution and we will set up a fit call.' },
  sandbox: { pre: 'Sandbox access for ', em: 'your engineers.', lede: 'Tell us who you are and we will send sandbox credentials to your work email, with a link to the docs.' },
  coverage: { pre: 'Verification in ', em: 'your countries.', lede: 'Tell us where your customers are, in the message box below, and we will confirm which checks are available in each country.' },
}

export default async function DemoPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams
  const intent: DemoIntent = isIntent(sp.intent) ? sp.intent : 'walkthrough'
  const h = HEADLINES[intent]
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Book a demo', href: '/demo' }]} />
      <section className={`fg-surface-ledger ${styles.page}`}>
        <div className={`fg-container ${styles.grid}`}>
          <div className={styles.head}>
            <p className="fg-label">Book a demo</p>
            <h1 className="fg-h1">{h.pre}<Em>{h.em}</Em></h1>
            <p className="fg-body">{h.lede}</p>
          </div>
          <div className={`fg-surface-white ${styles.formPanel}`}>
            <DemoForm initialIntent={intent} />
          </div>
          <dl className={styles.facts}>
            <div>
              <dt>What happens on the call</dt>
              <dd>We run transactions like yours through the platform and watch the decision, the rules that fired and the evidence appear.</dd>
            </div>
            <div>
              <dt>How long it takes</dt>
              <dd>30 minutes, one call. No slide deck.</dd>
            </div>
            <div>
              <dt>Who you speak to</dt>
              <dd>{CEO.name}, our co-founder and CEO, not a sales rep.</dd>
            </div>
            <div>
              <dt>What happens after you send this</dt>
              <dd>You pick a time on the next page.</dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  )
}
