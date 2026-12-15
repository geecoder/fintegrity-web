import type { Metadata } from 'next'
import Link from 'next/link'
import Section from '@/components/ui/Section'
import Em from '@/components/ui/Em'
import StatePill from '@/components/ui/StatePill'
import BrowserFrame from '@/components/ui/BrowserFrame'
import WhatWeDo from '@/components/ui/WhatWeDo'
import { WHAT_WE_DO_ROWS } from '@/components/product/what-we-do'
import CtaBand from '@/components/ui/CtaBand'
import BreadcrumbJsonLd from '@/components/json-ld/BreadcrumbJsonLd'
import SoftwareAppJsonLd from '@/components/json-ld/SoftwareAppJsonLd'
import ProductHero from '@/components/product/ProductHero'
import ExaminerQuestion from '@/components/product/ExaminerQuestion'
import RelatedReading, { READING } from '@/components/product/RelatedReading'
import CodePair, { CodeBlock } from '@/components/product/CodeSample'
import ApiSteps from '@/components/product/ApiSteps'
import ButtonLink from '@/components/ui/ButtonLink'
import DocsLink from '@/components/product/DocsLink'
import { DECISION_ACTIONS, SANDBOX_HOST, TOKEN_REQUEST, TOKEN_RESPONSE, TX_REQUEST_CURL, TX_RESPONSE_HELD } from '@/components/product/api-samples'
import ProdTransactionMonitoring from '@/components/illustrations/ProdTransactionMonitoring'
import IsoSteps from '@/components/illustrations/IsoSteps'
import AlertQueue from '@/components/portal/AlertQueue'
import CaseView from '@/components/portal/CaseView'
import EvidencePack from '@/components/portal/EvidencePack'
import { ALERT_ROWS, CASE, EVIDENCE } from '@/components/portal/fixtures'
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/config'
import p from '@/components/product/product.module.css'

const PATH = '/products/transaction-monitoring'
const TITLE = 'AML Transaction Monitoring Software for Nigeria'
const DESCRIPTION = 'Real-time AML transaction monitoring for CBN-regulated fintechs: every transaction checked before it settles, one decision back, and a record an examiner can follow.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE], title: `${TITLE} | Fintegrity`, description: DESCRIPTION, url: `${SITE_URL}${PATH}` },
}

const STEPS = [
  { title: 'Send the transaction', tag: 'POST /v1/transactions', body: 'Your payment system sends it before it settles, with the customer and the counterparty.' },
  { title: 'Your rules run', tag: 'config_version', body: 'Rules, thresholds and actions per currency and customer segment, set by your compliance team without code changes.' },
  { title: 'One decision returns', tag: 'decision · system_action', body: 'When several rules fire, the strongest wins: Blocked, then Held for review, then Flagged, then Clear.' },
  { title: 'Analysts review', tag: 'alert.state_changed', body: 'Alerts land in one queue. A held payment waits until a person clears or confirms it.' },
  { title: 'The record stays', tag: 'screening_id', body: 'Every screening, alert and case is recorded before the answer returns to your system.' },
]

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
  { state: 'In Review', payment: 'Keep holding' },
  { state: 'Escalated', payment: 'Keep holding' },
  { state: 'Rejected (false positive)', payment: 'Release once every alert on it is cleared' },
  { state: 'Accepted (suspicious)', payment: 'Do not release. Reject or return it under your procedure' },
]

const EVENTS = ['transaction.decision', 'alert.created', 'alert.state_changed', 'case.state_changed', 'verification.completed', 'verification.batch.completed']

export default function TransactionMonitoringPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Transaction monitoring', href: PATH }]} />
      <SoftwareAppJsonLd
        name="Fintegrity Transaction Monitoring"
        path={PATH}
        description={DESCRIPTION}
        features={['Decision API: OAuth 2.0 client credentials and POST /v1/transactions', 'System actions: COMPLETE, HOLD_UNTIL_CLEARED, REJECT', 'Idempotent retries with Idempotency-Key', 'Pre-settlement screening with POST /v1/transactions', 'Four decisions: CLEAR, FLAGGED, HELD_FOR_REVIEW, BLOCKED', 'Rules and thresholds per currency stream and customer segment', 'Alert queue and case management', 'Signed webhooks for decisions, alerts and cases', 'Batch screening for settled transactions']}
      />

      <ProductHero
        surface="ledger"
        product="Transaction monitoring"
        title={<>A decision before the <Em>money moves</Em>.</>}
        lead="Every transaction is checked against your rules before it settles, and comes back Clear, Flagged, Held for review or Blocked, with the record to prove it."
        art={<ProdTransactionMonitoring />}
        primary={{ href: '/demo', label: 'Book a demo' }}
        secondary={{ href: '#portal', label: 'See it in the portal' }}
        location="tm-hero"
      />

      {/* NEEDS COMPLIANCE REVIEW: the examiner question and the "real time or near real time" expectation */}
      <ExaminerQuestion index="01" episode="02" question="Does your monitoring look before the money moves?" article={READING.realtime}>
        <p>Pick yesterday’s largest outgoing transaction. Find the moment your monitoring first looked at it. Was that before or after the money moved?</p>
        <p>If it was after, you have a reporting tool, not a control. The Baseline Standards expect monitoring in real time or near real time, and a report that runs the next day is neither.</p>
      </ExaminerQuestion>

      <Section surface="ledger" index="02" label="How it works">
        <div className={p.head}>
          <h2 className="fg-h2">One call in the payment path. <Em>One answer back.</Em></h2>
          <p className="fg-body">Fintegrity decides and records. It never moves money: your payment system completes, holds or rejects the payment based on the answer.</p>
        </div>
        <IsoSteps steps={STEPS} label="How transaction monitoring works" />
      </Section>

      <Section surface="white" index="03" label="Four answers">
        <div className={p.head}>
          <h2 className="fg-h2">Four answers. <Em>Every transaction.</Em></h2>
          <p className="fg-body">Two let the money move. Two do not. Your system acts on one field, <code className={p.codeInline}>system_action</code>.</p>
        </div>
        <div className="fg-table-wrap">
          <table className="fg-table">
            <thead><tr><th scope="col">Decision</th><th scope="col">system_action</th><th scope="col">Your payment system</th><th scope="col">At Fintegrity</th></tr></thead>
            <tbody>
              {DECISION_ACTIONS.map((d) => (
                <tr key={d.decision}>
                  <td><StatePill state={d.decision} /></td>
                  <td className={p.tableCode}>{d.action}</td>
                  <td>{d.you}</td>
                  <td>{d.us}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section surface="navy" index="04" label="When something fails" texture id="fail-closed">
        <div className={p.split}>
          <div className={p.stack}>
            <h2 className="fg-h2">Held for review. <Em>Never Clear.</Em></h2>
            <p className="fg-body">
              Every system fails sometimes. The question is which way. If your payment system cannot get an answer in time, the default policy is to fail closed: hold the payment as if the decision were Held for review. It is never treated as Clear.
            </p>
            <p className="fg-body">
              Held payments are recorded, so when service returns your team can see exactly what waited and release it in order. Fail open is possible only as a policy you choose and write down.
            </p>
            <Link href={READING.failClosed.href} className="fg-arrow-link">Read: fail open or fail closed <span aria-hidden="true">→</span></Link>
          </div>
          <ol className={p.flow} aria-label="What happens on a timeout">
            <li><b>A timeout, a 429 or a 5xx</b><span>Your client stops waiting at the budget agreed during onboarding.</span></li>
            <li><b>Hold the payment</b><span>Treat it as <code>HELD_FOR_REVIEW</code>. The customer sees “being reviewed”, not an error.</span></li>
            <li><b>Retry with the same key</b><span>Send the same <code>Idempotency-Key</code>. The screening is recorded and alerts are raised.</span></li>
            <li><b>Act on the real decision</b><span>Release, keep holding or reject when the answer arrives. A release always comes from a decision, never from a timeout.</span></li>
          </ol>
        </div>
      </Section>

      <Section surface="ledger" index="05" label="In the portal" id="portal">
        <div className={p.head}>
          <h2 className="fg-h2">What your compliance team <Em>actually sees</Em>.</h2>
        </div>
        <div className={p.views}>
          <div className={p.viewRow}>
            <div><h3 className="fg-h3">The queue</h3><p className="fg-body">Held payments first, because the money is waiting. Flagged items are reviewed after the fact.</p></div>
            <BrowserFrame><AlertQueue rows={ALERT_ROWS} active={0} /></BrowserFrame>
          </div>
          <div className={p.viewRow}>
            <div><h3 className="fg-h3">The case</h3><p className="fg-body">Related alerts on one customer become a case. Each step is recorded with who took it and when.</p></div>
            <BrowserFrame><CaseView {...CASE} /></BrowserFrame>
          </div>
          <div className={p.viewRow} id="evidence">
            <div><h3 className="fg-h3">The evidence</h3><p className="fg-body">The decision, the rule and its configuration version, the review and the release, in the order they happened.</p></div>
            <BrowserFrame><EvidencePack {...EVIDENCE} /></BrowserFrame>
          </div>
        </div>
      </Section>

      {/* The Decision API lives here: /products/transaction-monitoring/decision-api redirects to #decision-api. */}
      <Section surface="white" index="06" label="Decision API · for engineers" id="decision-api">
        <div className={p.head}>
          <h2 className="fg-h2">One call. <Em>One instruction.</Em></h2>
          <p className="fg-body">
            Integrate once: the same API and credential serve all four products, so adding verification or screening later needs no new
            integration. Send each transaction before it settles and act on the <code className={p.codeInline}>system_action</code> that comes
            back. Four steps, all from the published API reference.
          </p>
        </div>
        <ApiSteps
          steps={[
            {
              label: 'Authenticate', tag: 'POST /oauth/token',
              title: <>Exchange your credential for <Em>a token</Em>.</>,
              body: <p>OAuth 2.0 client credentials. The token lasts an hour. The credential decides the environment: sandbox secrets start <code>fk_test_</code>, production secrets <code>fk_live_</code>.</p>,
              panel: <CodePair method="POST" path="/oauth/token" request={TOKEN_REQUEST} response={TOKEN_RESPONSE} stacked />,
            },
            {
              label: 'Send the payment', tag: 'POST /v1/transactions',
              title: <>Send it <Em>before it settles</Em>.</>,
              body: <><p>Three objects: <code>transaction</code>, <code>customer</code> and <code>counterparty</code>. Amounts are in naira, not kobo.</p><p>Retries with the same <code>Idempotency-Key</code> return the original result. The screening, its alerts and any case are recorded before the response returns.</p></>,
              panel: <CodePair method="POST" path="/v1/transactions" request={TX_REQUEST_CURL} response={TX_RESPONSE_HELD} stacked source="The docs’ own example: a structuring rule holds an outbound NIP transfer in the sandbox." />,
            },
            {
              label: 'Act on the answer', tag: 'system_action',
              title: <>Your system reads <Em>one field</Em>.</>,
              body: <><p>When several rules fire, the strongest wins: BLOCKED, then HELD_FOR_REVIEW, then FLAGGED, then CLEAR.</p><p>Treat any value you do not recognise as a hold.</p></>,
              panel: <CodeBlock label="Your payment handler" meta="Node.js" code={SWITCH} />,
            },
            {
              label: 'Release from a person', tag: 'alert.state_changed',
              title: <>A release comes from <Em>a person</Em>.</>,
              body: <><p>A held payment waits for your analysts. Release when every alert on it is Rejected; if any is Accepted, it is not released.</p><p>Missed a webhook? <code>GET /v1/alerts/{'{alert_id}'}</code> always has the current state.</p></>,
              panel: (
                <div className="fg-table-wrap">
                  <table className="fg-table">
                    <thead><tr><th scope="col">Alert state</th><th scope="col">Your held payment</th></tr></thead>
                    <tbody>{ALERT_STATES.map((a) => (<tr key={a.state}><td>{a.state}</td><td>{a.payment}</td></tr>))}</tbody>
                  </table>
                </div>
              ),
            },
          ]}
        />
        <div className={p.envStrip}>
          <dl className={p.envList}>
            <div><dt>Sandbox</dt><dd><code>{SANDBOX_HOST.replace('https://', '')}</code> · <code>fk_test_</code></dd></div>
            <div><dt>Production</dt><dd><code>api.getfintegrity.com</code> · <code>fk_live_</code></dd></div>
            <div><dt>Webhooks</dt><dd>{EVENTS.length} signed events, from <code>transaction.decision</code> to <code>case.state_changed</code></dd></div>
          </dl>
          <div className={p.links}>
            <ButtonLink href="/sandbox" location="tm-api">Get sandbox access</ButtonLink>
            <DocsLink location="tm-api">Read the full API reference</DocsLink>
          </div>
        </div>
      </Section>

      <Section surface="ledger">
        <WhatWeDo rows={WHAT_WE_DO_ROWS} />
      </Section>

      <Section surface="white" label="Related reading">
        <RelatedReading items={[READING.realtime, READING.alerts, READING.failClosed, READING.hub]} />
      </Section>

      <CtaBand
        title={<>See a decision on <Em>your own transactions</Em>.</>}
        body="Talk to the people who build it. Bring a payment flow and we will walk it through the rules."
        primary={{ href: '/demo', label: 'Book a demo' }}
        secondary={{ href: '/sandbox', label: 'Get sandbox access' }}
        location="tm-cta"
      />
    </>
  )
}
