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

const LABELS: Record<DemoIntent, string> = {
  walkthrough: 'Book a demo', quote: 'Request a quote', security: 'Security review',
  partner: 'Founding Partners', sandbox: 'Sandbox access', coverage: 'Verification coverage',
}

const CALL = `A 30-minute call with ${CEO.name}, our co-founder and CEO.`

/** What happens next, in the visitor's terms, for each request type. */
const FACTS: Record<DemoIntent, { k: string; v: string }[]> = {
  walkthrough: [
    { k: 'On the call', v: 'We run transactions like yours through the platform and watch the decision, the rules that fired and the evidence appear.' },
    { k: 'Who and how long', v: `${CALL} No slide deck.` },
    { k: 'After you send this', v: 'You pick a time on the next page.' },
  ],
  quote: [
    { k: 'What we need', v: 'Your monthly volume and the products you want. Rough numbers are fine.' },
    { k: 'Who and how long', v: CALL },
    { k: 'What you get', v: 'A written quote with every line explained, so finance and compliance can check it.' },
  ],
  security: [
    { k: 'On the call', v: 'We take your reviewer through hosting, access, encryption and data protection, and answer the questionnaire.' },
    { k: 'Who and how long', v: CALL },
    { k: 'What you get', v: 'The security pack, sent after the call.' },
  ],
  partner: [
    { k: 'The programme', v: 'Five seats, ninety days, with our founders working alongside your team to get Baseline Ready.' },
    { k: 'The fit call', v: `${CALL} We look at your licence, your deadline and your team.` },
    { k: 'After you send this', v: 'You pick a time for the fit call on the next page.' },
  ],
  sandbox: [
    { k: 'What you get', v: 'Sandbox credentials sent to your work email, with a link to the API docs.' },
    { k: 'What you can do', v: 'Get a token, send test transactions and read back the decision and the rules behind it. Nothing touches real money.' },
    { k: 'Want to talk too?', v: 'Pick a time on the next page, or skip it.' },
  ],
  coverage: [
    { k: 'Tell us', v: 'Which countries your customers are in. Use the message box.' },
    { k: 'What you get', v: 'Which KYC and KYB checks we can run in each country, on the same API and customer record.' },
    { k: 'Want to talk too?', v: 'Pick a time on the next page, or skip it.' },
  ],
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
          <div className={styles.side}>
            <div className={styles.head}>
              <p className="fg-label">{LABELS[intent]}</p>
              <h1 className="fg-h1">{h.pre}<Em>{h.em}</Em></h1>
              <p className="fg-body">{h.lede}</p>
            </div>
            <dl className={styles.facts}>
              {FACTS[intent].map((f) => (
                <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>
              ))}
            </dl>
            <div className={styles.host}>
              <span className={styles.mono} aria-hidden="true">GE</span>
              <p>You speak with <b>{CEO.name}</b>, co-founder and CEO. Not a sales rep.</p>
            </div>
          </div>
          <div className={`fg-surface-white ${styles.formPanel}`}>
            <DemoForm initialIntent={intent} />
          </div>
        </div>
      </section>
    </>
  )
}
