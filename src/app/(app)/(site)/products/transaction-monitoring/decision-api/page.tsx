import type { Metadata } from 'next'
import Link from 'next/link'
import Section from '@/components/ui/Section'
import Em from '@/components/ui/Em'
import StatePill from '@/components/ui/StatePill'
import WhatWeDo from '@/components/ui/WhatWeDo'
import { WHAT_WE_DO_ROWS } from '@/components/product/what-we-do'
import CtaBand from '@/components/ui/CtaBand'
import BreadcrumbJsonLd from '@/components/json-ld/BreadcrumbJsonLd'
import SoftwareAppJsonLd from '@/components/json-ld/SoftwareAppJsonLd'
import ProductHero from '@/components/product/ProductHero'
import RelatedReading, { READING } from '@/components/product/RelatedReading'
import CodePair, { CodeBlock } from '@/components/product/CodeSample'
import DocsLink from '@/components/product/DocsLink'
import {
  DECISION_ACTIONS, ENDPOINTS, SANDBOX_HOST, TOKEN_REQUEST, TOKEN_RESPONSE, TX_REQUEST_CURL, TX_RESPONSE_HELD,
} from '@/components/product/api-samples'
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/config'
import p from '@/components/product/product.module.css'

const PATH = '/products/transaction-monitoring/decision-api'
const TITLE = 'Decision API for Real-time AML Screening'
const DESCRIPTION = 'POST /v1/transactions before a payment settles. Get CLEAR, FLAGGED, HELD_FOR_REVIEW or BLOCKED and a system_action your payment system enforces.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE], title: `${TITLE} | Fintegrity`, description: DESCRIPTION, url: `${SITE_URL}${PATH}` },
}

const SWITCH = `switch (result.system_action) {
  case 'COMPLETE':
    return payments.complete(payment.id)
  case 'HOLD_UNTIL_CLEARED':
    return payments.hold(payment.id)
  case 'REJECT':
    return payments.reject(payment.id)
  default:
    return payments.hold(payment.id) // unknown value: fail safe
}`

const ALERT_STATES = [
  { state: 'In Review', meaning: 'Waiting for an analyst', payment: 'Keep holding' },
  { state: 'Escalated', meaning: 'Passed to a senior reviewer', payment: 'Keep holding' },
  { state: 'Rejected', meaning: 'Cleared as a false positive', payment: 'Release once every alert on the payment is cleared' },
  { state: 'Accepted', meaning: 'Confirmed as suspicious', payment: 'Do not release. Reject or return it under your procedure' },
]

const EVENTS = ['transaction.decision', 'alert.created', 'alert.state_changed', 'case.state_changed', 'verification.completed', 'verification.batch.completed']

export default function DecisionApiPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Transaction monitoring', href: '/products/transaction-monitoring' }, { name: 'Decision API', href: PATH }]} />
      <SoftwareAppJsonLd
        name="Fintegrity Decision API"
        path={PATH}
        description={DESCRIPTION}
        features={['OAuth 2.0 client credentials (POST /oauth/token)', 'Real-time screening with POST /v1/transactions', 'Decisions: CLEAR, FLAGGED, HELD_FOR_REVIEW, BLOCKED', 'System actions: COMPLETE, HOLD_UNTIL_CLEARED, REJECT', 'Idempotent retries with Idempotency-Key', 'Signed webhooks for decisions, alerts and cases']}
      />

      <ProductHero
        surface="navy"
        product="Decision API · for engineers"
        title={<>One call. <Em>One instruction.</Em></>}
        lead="Send each transaction before it settles. Fintegrity returns a decision and the system_action your payment system must follow."
        art={<CodeBlock label="Your payment handler" meta="Node.js" code={SWITCH} />}
        primary={{ href: '/sandbox', label: 'Get sandbox access' }}
        secondary={{ href: '#authenticate', label: 'See the steps' }}
        note={<>Everything on this page matches the published API reference. <DocsLink location="decision-api-hero">Open the docs</DocsLink></>}
        location="decision-api-hero"
      />

      <Section surface="white" index="01" label="Authenticate" id="authenticate">
        <div className={p.split}>
          <div className={p.stack}>
            <h2 className="fg-h2">Exchange your credential for <Em>a token</Em>.</h2>
            <p className="fg-body">OAuth 2.0 client credentials at <code className={p.codeInline}>POST /oauth/token</code>. The token lasts an hour. The credential decides the environment: sandbox secrets start <code className={p.codeInline}>fk_test_</code>, production secrets <code className={p.codeInline}>fk_live_</code>.</p>
          </div>
          <CodePair method="POST" path="/oauth/token" request={TOKEN_REQUEST} response={TOKEN_RESPONSE} stacked />
        </div>
      </Section>

      <Section surface="ledger" index="02" label="Screen a payment">
        <div className={p.split}>
          <div className={p.stack}>
            <h2 className="fg-h2">Send the transaction <Em>before it settles</Em>.</h2>
            <p className="fg-body">The body has three objects: <code className={p.codeInline}>transaction</code>, <code className={p.codeInline}>customer</code> and <code className={p.codeInline}>counterparty</code>. Your currency stream decides which fields are required; the data dictionary lists them. Amounts are in major units: naira, not kobo.</p>
            <p className="fg-body">Retries with the same <code className={p.codeInline}>Idempotency-Key</code> and body return the original result. The screening, its alerts and any case are recorded before the response returns.</p>
          </div>
          <CodePair method="POST" path="/v1/transactions" request={TX_REQUEST_CURL} response={TX_RESPONSE_HELD} stacked source="The docs’ own example: a structuring rule holds an outbound NIP transfer in the sandbox." />
        </div>
      </Section>

      <Section surface="white" index="03" label="Act on system_action">
        <div className={p.head}>
          <h2 className="fg-h2">Your system reads <Em>one field</Em>.</h2>
          <p className="fg-body">When several rules fire, the decision resolves by fixed precedence: BLOCKED, then HELD_FOR_REVIEW, then FLAGGED, then CLEAR. Treat any value you do not recognise as a hold.</p>
        </div>
        <div className="fg-table-wrap">
          <table className="fg-table">
            <thead><tr><th scope="col">decision</th><th scope="col">system_action</th><th scope="col">Your payment system must</th><th scope="col">What happens at Fintegrity</th></tr></thead>
            <tbody>
              {DECISION_ACTIONS.map((d) => (
                <tr key={d.decision}><td><StatePill state={d.decision} /></td><td className={p.tableCode}>{d.action}</td><td>{d.you}</td><td>{d.us}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section surface="ledger" index="04" label="Hold and release">
        <div className={p.split}>
          <div className={p.stack}>
            <h2 className="fg-h2">A release comes from <Em>a person</Em>.</h2>
            <p className="fg-body">A held payment waits for your analysts. Fintegrity sends <code className={p.codeInline}>alert.state_changed</code> on every move. Release when every alert on the payment is Rejected; if any is Accepted, the payment is not released. If you miss events, <code className={p.codeInline}>GET /v1/alerts/{'{alert_id}'}</code> always has the current state.</p>
            <p className="fg-label">Webhook events</p>
            <ul className={p.links} style={{ padding: 0, margin: 0, gap: 8 }} aria-label="Webhook events">
              {EVENTS.map((e) => <li key={e} style={{ listStyle: 'none' }}><code className={p.codeInline}>{e}</code></li>)}
            </ul>
          </div>
          <div className="fg-table-wrap">
            <table className="fg-table">
              <thead><tr><th scope="col">Alert state</th><th scope="col">Meaning</th><th scope="col">Your held payment</th></tr></thead>
              <tbody>
                {ALERT_STATES.map((a) => (<tr key={a.state}><td>{a.state}</td><td>{a.meaning}</td><td>{a.payment}</td></tr>))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      <Section surface="navy" index="05" label="When something fails" texture>
        <div className={p.split}>
          <div className={p.stack}>
            <h2 className="fg-h2">Fail closed <Em>by default</Em>.</h2>
            {/* NEEDS COMPLIANCE REVIEW: examiner question lifted from Baseline Ready episode 5 */}
            <p className={p.big}>“When the monitoring service times out, what happens to the transaction?”</p>
            <p className="fg-body">Set a client timeout agreed during onboarding. On a timeout, a 429 or a 5xx, hold the payment as if the decision were HELD_FOR_REVIEW, and keep retrying with the same Idempotency-Key. Never release a held payment because of a timeout.</p>
            <Link href="/products/transaction-monitoring#fail-closed" className="fg-arrow-link">Why we fail closed <span aria-hidden="true">→</span></Link>
          </div>
          <ol className={p.flow} aria-label="Fail-closed sequence">
            <li><b>Timeout, 429 or 5xx</b><span>Apply your agreed fail policy.</span></li>
            <li><b>Hold</b><span>As if the decision were <code>HELD_FOR_REVIEW</code>.</span></li>
            <li><b>Retry with the same key</b><span>The real result is recorded and alerts are raised.</span></li>
            <li><b>Act on the real decision</b><span>If it differs from what your fail policy chose.</span></li>
          </ol>
        </div>
      </Section>

      <Section surface="white" index="06" label="Environments and endpoints">
        <div className={p.splitEven}>
          <div className={p.stack}>
            <h2 className="fg-h2">Build in the sandbox. <Em>Go live on purpose.</Em></h2>
            <div className="fg-table-wrap" style={{ width: '100%' }}>
              <table className="fg-table">
                <thead><tr><th scope="col">Environment</th><th scope="col">Host</th><th scope="col">Secret prefix</th></tr></thead>
                <tbody>
                  <tr><td>Sandbox (QA)</td><td className={p.tableCode}>{SANDBOX_HOST.replace('https://', '')}</td><td className={p.tableCode}>fk_test_</td></tr>
                  <tr><td>Production (PROD)</td><td className={p.tableCode}>api.getfintegrity.com</td><td className={p.tableCode}>fk_live_</td></tr>
                </tbody>
              </table>
            </div>
            <p className="fg-body">Each host accepts only its own credentials. Rule configuration is built in the sandbox and promoted to production explicitly.</p>
          </div>
          <div className="fg-table-wrap">
            <table className="fg-table">
              <thead><tr><th scope="col">Endpoint</th><th scope="col">What it does</th></tr></thead>
              <tbody>
                {ENDPOINTS.map((e) => (<tr key={e.method + e.path}><td className={p.tableCode}>{e.method} {e.path}</td><td>{e.what}</td></tr>))}
              </tbody>
            </table>
          </div>
        </div>
        <div className={p.links} style={{ marginTop: 40 }}>
          <DocsLink location="decision-api-endpoints">Read the full API reference</DocsLink>
        </div>
      </Section>

      <Section surface="ledger">
        <WhatWeDo rows={WHAT_WE_DO_ROWS} />
      </Section>

      <Section surface="white" label="Related reading">
        <RelatedReading items={[READING.failClosed, READING.realtime, READING.alerts, READING.hub]} />
      </Section>

      <CtaBand
        title={<>Get a sandbox credential and <Em>screen a payment</Em>.</>}
        body="Request access, and we will issue sandbox credentials for your team."
        primary={{ href: '/sandbox', label: 'Get sandbox access' }}
        secondary={{ href: '/demo', label: 'Book a demo' }}
        location="decision-api-cta"
      />
    </>
  )
}
