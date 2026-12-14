import type { Metadata } from 'next'
import Section from '@/components/ui/Section'
import Em from '@/components/ui/Em'
import BrowserFrame from '@/components/ui/BrowserFrame'
import WhatWeDo from '@/components/ui/WhatWeDo'
import { WHAT_WE_DO_ROWS } from '@/components/product/what-we-do'
import CtaBand from '@/components/ui/CtaBand'
import Confirm from '@/components/ui/Confirm'
import BreadcrumbJsonLd from '@/components/json-ld/BreadcrumbJsonLd'
import SoftwareAppJsonLd from '@/components/json-ld/SoftwareAppJsonLd'
import ProductHero from '@/components/product/ProductHero'
import ExaminerQuestion from '@/components/product/ExaminerQuestion'
import RelatedReading, { READING } from '@/components/product/RelatedReading'
import { CodeBlock } from '@/components/product/CodeSample'
import DocsLink from '@/components/product/DocsLink'
import { json } from '@/components/product/api-samples'
import ProdCustomerLifecycle from '@/components/illustrations/ProdCustomerLifecycle'
import IsoSteps from '@/components/illustrations/IsoSteps'
import CustomerRecord from '@/components/portal/CustomerRecord'
import ReviewSchedule from '@/components/portal/ReviewSchedule'
import { REVIEWS } from '@/components/portal/fixtures'
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/config'
import p from '@/components/product/product.module.css'

const PATH = '/products/customer-lifecycle'
const TITLE = 'Customer Risk Rating and Reviews'
const DESCRIPTION = 'One risk rating per customer from a model your team controls, a policy for each level, scheduled reviews, and a rating every transaction decision uses.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE], title: `${TITLE} | Fintegrity`, description: DESCRIPTION, url: `${SITE_URL}${PATH}` },
}

const STEPS = [
  { title: 'Start from a verified identity', tag: 'Verification', body: 'The rating begins with who the customer is, not with a form they filled in.' },
  { title: 'Rate with your model', tag: 'risk model', body: 'A risk model your team controls produces the rating. Change the model, and you can see what changed.' },
  { title: 'Apply a policy', tag: 'tier · limits', body: 'A policy sets how customers at each level are treated: their tier, and the thresholds that apply to them.' },
  { title: 'Schedule the review', tag: 'next review', body: 'Every rating gets a review date, so it is revisited instead of left to age.' },
  { title: 'Use it in every decision', tag: 'customer_risk_level', body: 'Risk level and tier travel with each transaction, and the rules apply that segment’s thresholds.' },
]

const BREAKS = [
  { title: 'Limits kept outside the payment path', fix: 'Tier and risk level are fields on every transaction, so a rule can hold or stop a payment that breaches them.' },
  { title: 'Ratings that never change', fix: 'Each rating has a review date, and due reviews are listed in the portal instead of surfacing in an audit.' },
  { title: 'Upgrades with no evidence', fix: 'Sensitive changes go through approvals, so a second person signs off and the record shows who and when.' },
]

// Customer object fields as named in the published data dictionary.
const CUSTOMER = json({ customer: { customer_id: '59615030-49260694', customer_name: 'Adaeze Okonkwo', customer_risk_level: 'Medium', customer_type: 'Retail', customer_tier: 'Tier 2', customer_onboarding_date: '2025-11-02', customer_pep: false } })
const ALERT = json({ alert_reference: 'ALT-20260114-7Q4ZK2', rule_code: 'STR-OUT', rule_name: 'Structuring - Outbound', decision: 'HELD_FOR_REVIEW', segment: 'Medium Risk', edd_required: false })

export default function CustomerLifecyclePage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Customer lifecycle', href: PATH }]} />
      <SoftwareAppJsonLd
        name="Fintegrity Customer Lifecycle"
        path={PATH}
        description={DESCRIPTION}
        features={['Customer risk rating from a configurable risk model', 'Policies per risk level', 'Scheduled customer reviews', 'Risk level and tier used in transaction decisions']}
      />

      <ProductHero
        surface="navy"
        product="Customer lifecycle"
        title={<>One risk rating per customer, <Em>reviewed on time</Em>.</>}
        lead="Rated, reviewed and kept current, so the rating is a setting your controls use, not a note in a file."
        art={<ProdCustomerLifecycle />}
        primary={{ href: '/demo', label: 'Book a demo' }}
        secondary={{ href: '#portal', label: 'See it in the portal' }}
        note={<Confirm>availability of Customer lifecycle to customers today (D5)</Confirm>}
        location="lifecycle-hero"
      />

      {/* NEEDS COMPLIANCE REVIEW: examiner question (episode 3) and risk-assessment expectation */}
      <ExaminerQuestion index="01" episode="03" question="Did your payment flow hold a single transaction last month because of a customer’s risk rating?" article={READING.kyc}>
        <p>If the answer is “not sure” or “no”, the rating lives in a document, not in the payment path.</p>
        <p>A customer rated low risk at onboarding stays low risk for years, whatever they do, unless something prompts a review.</p>
      </ExaminerQuestion>

      <Section surface="ledger" index="02" label="How it works">
        <div className={p.head}>
          <h2 className="fg-h2">A rating that <Em>does something</Em>.</h2>
        </div>
        <IsoSteps steps={STEPS} label="How customer lifecycle works" />
      </Section>

      <Section surface="navy" index="03" label="Where enforcement breaks" texture>
        <div className={p.head}>
          <h2 className="fg-h2">Three places a rating <Em>stops working</Em>.</h2>
        </div>
        <ol className={p.flow}>
          {BREAKS.map((b) => (<li key={b.title}><b>{b.title}</b><span>{b.fix}</span></li>))}
        </ol>
      </Section>

      <Section surface="ledger" index="04" label="In the portal" id="portal">
        <div className={p.views}>
          <div className={p.viewRow}>
            <div><h3 className="fg-h3">The customer</h3><p className="fg-body">Identity checks, screening, rating, tier and the next review date on one record.</p></div>
            <BrowserFrame>
              <CustomerRecord
                name="Halima Danjuma" initials="HD" customerId="Customer ending 7781"
                facts={[{ label: 'Type', value: 'Retail' }, { label: 'Tier', value: 'Tier 3' }, { label: 'Risk level', value: 'High' }, { label: 'Next review', value: '14 Jan 2027' }]}
                checks={[{ label: 'NIN', result: 'Cleared' }, { label: 'BVN', result: 'Cleared' }, { label: 'Sanctions and PEP', result: 'Cleared' }, { label: 'Periodic review', result: 'Due' }]}
                decisions={[{ tx: 'NIP transfer · NGN 1,850,000', when: 'Yesterday 16:40', decision: 'FLAGGED' }]}
              />
            </BrowserFrame>
          </div>
          <div className={p.viewRow}>
            <div><h3 className="fg-h3">The reviews</h3><p className="fg-body">Due and overdue reviews in one list, highest risk first.</p></div>
            <BrowserFrame><ReviewSchedule rows={REVIEWS} /></BrowserFrame>
          </div>
        </div>
      </Section>

      <Section surface="white" index="05" label="For engineers">
        <div className={p.split}>
          <div className={p.stack}>
            <h2 className="fg-h2">The rating travels <Em>with the payment</Em>.</h2>
            <p className="fg-body">Each transaction carries the customer’s <code className={p.codeInline}>customer_risk_level</code> and <code className={p.codeInline}>customer_tier</code>. Alerts name the <code className={p.codeInline}>segment</code> whose thresholds applied, and <code className={p.codeInline}>edd_required</code> says when a rule routes the customer to enhanced due diligence.</p>
            <DocsLink location="lifecycle-engineers" />
          </div>
          <div className={p.stack} style={{ width: '100%' }}>
            <div style={{ width: '100%' }}><CodeBlock label="Request · customer object" meta="POST /v1/transactions" code={CUSTOMER} /></div>
            <div style={{ width: '100%' }}><CodeBlock label="Response · alerts[0]" meta="200 OK" code={ALERT} /></div>
          </div>
        </div>
      </Section>

      <Section surface="ledger">
        <WhatWeDo rows={WHAT_WE_DO_ROWS} />
      </Section>

      <Section surface="white" label="Related reading">
        <RelatedReading items={[READING.kyc, READING.inside, READING.hub]} />
      </Section>

      <CtaBand
        title={<>Make the rating <Em>a control</Em>.</>}
        body="See how a rating, a policy and a review date reach the payment path."
        primary={{ href: '/demo', label: 'Book a demo' }}
        secondary={{ href: '/products/verification', label: 'Start with verification' }}
        location="lifecycle-cta"
      />
    </>
  )
}
