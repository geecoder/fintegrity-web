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
import CodePair from '@/components/product/CodeSample'
import DocsLink from '@/components/product/DocsLink'
import { DECISION_ACTIONS, TX_REQUEST_CURL, TX_RESPONSE_HELD } from '@/components/product/api-samples'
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

export default function TransactionMonitoringPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Transaction monitoring', href: PATH }]} />
      <SoftwareAppJsonLd
        name="Fintegrity Transaction Monitoring"
        path={PATH}
        description={DESCRIPTION}
        features={['Pre-settlement screening with POST /v1/transactions', 'Four decisions: CLEAR, FLAGGED, HELD_FOR_REVIEW, BLOCKED', 'Rules and thresholds per currency stream and customer segment', 'Alert queue and case management', 'Webhooks for decisions, alerts and cases', 'Batch screening for settled transactions']}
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

      <Section surface="white" index="06" label="For engineers">
        <div className={p.split}>
          <div className={p.stack}>
            <h2 className="fg-h2">The request and <Em>the response</Em>.</h2>
            <p className="fg-body">Authenticate with OAuth client credentials, send three objects (transaction, customer, counterparty), and act on <code className={p.codeInline}>system_action</code>. Retries with the same Idempotency-Key return the original result.</p>
            <div className={p.links}>
              <Link href={`${PATH}/decision-api`} className="fg-arrow-link">The decision API, step by step <span aria-hidden="true">→</span></Link>
              <DocsLink location="tm-engineers" />
            </div>
          </div>
          <CodePair method="POST" path="/v1/transactions" request={TX_REQUEST_CURL} response={TX_RESPONSE_HELD} stacked source="From the published API reference. Sandbox host, NGN stream, amounts in naira." />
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
