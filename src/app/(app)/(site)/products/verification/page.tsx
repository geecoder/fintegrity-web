import type { Metadata } from 'next'
import Section from '@/components/ui/Section'
import Em from '@/components/ui/Em'
import BrowserFrame from '@/components/ui/BrowserFrame'
import WhatWeDo from '@/components/ui/WhatWeDo'
import { WHAT_WE_DO_ROWS } from '@/components/product/what-we-do'
import CtaBand from '@/components/ui/CtaBand'
import LeadForm from '@/components/forms/LeadForm'
import BreadcrumbJsonLd from '@/components/json-ld/BreadcrumbJsonLd'
import SoftwareAppJsonLd from '@/components/json-ld/SoftwareAppJsonLd'
import ProductHero from '@/components/product/ProductHero'
import ExaminerQuestion from '@/components/product/ExaminerQuestion'
import RelatedReading, { READING } from '@/components/product/RelatedReading'
import CodePair from '@/components/product/CodeSample'
import DocsLink from '@/components/product/DocsLink'
import VerificationJourney from '@/components/product/VerificationJourney'
import { VERIFY_REQUEST, VERIFY_RESPONSE } from '@/components/product/api-samples'
import IdentityCard from '@/components/illustrations/IdentityCard'
import ProdVerification from '@/components/illustrations/ProdVerification'
import VerificationHistory from '@/components/portal/VerificationHistory'
import { VERIFICATIONS } from '@/components/portal/fixtures'
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/config'
import p from '@/components/product/product.module.css'
import s from './page.module.css'

const PATH = '/products/verification'
const TITLE = 'KYC and KYB Verification in Nigeria and Across Africa'
const DESCRIPTION = 'All KYC and KYB verifications in Nigeria, including NIN, BVN and CAC, and in other African countries, at onboarding: one customer or a whole file, with every result on one customer record.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE], title: `${TITLE} | Fintegrity`, description: DESCRIPTION, url: `${SITE_URL}${PATH}` },
}

export default function VerificationPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Verification', href: PATH }]} />
      <SoftwareAppJsonLd
        name="Fintegrity Verification"
        path={PATH}
        description={DESCRIPTION}
        features={['All KYC and KYB verifications for Nigeria, including NIN, BVN and CAC, and for other African countries (POST /v1/verifications)', 'Single checks from the portal', 'Bulk upload of a customer file', 'Detail matching against what the customer gave you', 'Searchable history of every check']}
      />

      {/* 1 · Hero */}
      <ProductHero
        surface="navy"
        product="Verification"
        title={<>Know who they are. <Em>Prove you checked.</Em></>}
        lead="Run all your KYC and KYB checks, in Nigeria and in other African countries, and keep every result on one customer record."
        art={
          <IdentityCard
            name="Amaka Eze" initials="AE" subtitle="Customer ending 3307 · Eze Provisions"
            checks={[
              { label: 'NIN', detail: 'Name and date of birth match', result: 'Verified' },
              { label: 'BVN', detail: 'Name matches', result: 'Verified' },
              { label: 'CAC', detail: 'Business name matches', result: 'Verified' },
            ]}
            status="Verified · ready for decisions"
          />
        }
        primary={{ href: '/demo', label: 'Book a demo' }}
        secondary={{ href: '#how-it-works', label: 'See it in the portal' }}
        location="verification-hero"
      />

      {/* 2 · The problem. NEEDS COMPLIANCE REVIEW: examiner question (episode 3) */}
      <ExaminerQuestion index="01" label="The problem" episode="03" question="Is your KYC a record, or a control?" article={READING.kyc}>
        <p>A customer signs up. Their BVN is checked, their ID is verified, and the result is stored. Onboarding is complete, and often that is where it ends.</p>
        <p>The tier sits in one system and the payment flow runs in another. Verification is worth most when its result changes what a customer is allowed to do.</p>
      </ExaminerQuestion>

      {/* 3 · How it works */}
      <Section surface="ledger" index="02" label="How it works" id="how-it-works">
        <div className={p.head}>
          <h2 className="fg-h2">From sign-up to <Em>ready for decisions</Em>.</h2>
          <p className="fg-body">Choose a step to see the customer record change.</p>
        </div>
        <VerificationJourney />
      </Section>

      {/* 4 · Three ways in */}
      <Section surface="white" index="03" label="Three ways in">
        <div className={p.head}>
          <h2 className="fg-h2">One customer, or <Em>a whole file</Em>.</h2>
        </div>
        <div className={s.ways}>
          <div className={s.wayBulk}>
            <h3 className="fg-h3">Bulk upload</h3>
            <p className="fg-body">Upload a file to verify many customers at once, for back-books and migrations. Each row runs the same check and lands in the same history.</p>
            <ProdVerification className={s.art} />
          </div>
          <div className={s.way}>
            <h3 className="fg-h3">Single check</h3>
            <p className="fg-body">Run one check from the portal while the customer is on the phone. The result is kept with the customer.</p>
          </div>
          <div className={s.way}>
            <h3 className="fg-h3">API</h3>
            <p className="fg-body">Call <code className={p.codeInline}>POST /v1/verifications</code> from your onboarding flow, with the customer’s consent.</p>
            <DocsLink location="verification-ways" />
          </div>
          <div className={s.wayWide}>
            <BrowserFrame caption="Every check in one searchable history.">
              <VerificationHistory rows={VERIFICATIONS} />
            </BrowserFrame>
          </div>
        </div>
      </Section>

      {/* 5 · What is checked */}
      <Section surface="navy" index="04" label="What is checked" texture>
        <div className={p.splitEven}>
          <div className={p.stack}>
            <h2 className="fg-h2">Nigeria, <Em>and across Africa.</Em></h2>
            {/* D5, confirmed by Genesis on 15 December 2026: all KYC and KYB verifications, in Nigeria and in other African countries. */}
            <ul className={s.checks}>
              <li><b>KYC</b><span>All identity verifications for individuals, including NIN and BVN in Nigeria.</span></li>
              <li><b>KYB</b><span>All business verifications, including CAC registration by RC or BN number in Nigeria.</span></li>
              <li><b>Beyond Nigeria</b><span>KYC and KYB checks in other African countries, so customers outside Nigeria onboard the same way.</span></li>
            </ul>
            <p className={s.note}>Every KYC and KYB check, in every country, runs through the same API and lands on the same customer record.</p>
          </div>
          <div className={s.waitlist}>
            <h3 className="fg-h3">Check your countries</h3>
            <p className="fg-body">Tell us where your customers are. We will confirm which checks are available in each country.</p>
            <LeadForm
              form="verification-waitlist"
              event="Waitlist Joined"
              location="verification-waitlist"
              submitLabel="Check coverage"
              fields={[
                { name: 'email', label: 'Work email', type: 'email', autoComplete: 'email', required: true },
                { name: 'company', label: 'Company', autoComplete: 'organization', required: true },
                { name: 'countries', label: 'Countries your customers are in', required: true, hint: 'For example: Ghana, Kenya' },
              ]}
              success={<p className="fg-body">Thank you. We will write back with the checks available in your countries.</p>}
            />
          </div>
        </div>
      </Section>

      {/* 6 · One record */}
      <Section surface="ledger" index="05" label="One record">
        <div className={p.split}>
          <div className={p.stack}>
            <h2 className="fg-h2">One result, <Em>used everywhere</Em>.</h2>
            <p className="fg-body">The verification result is not filed away. It feeds screening, the customer’s risk rating and every monitoring decision that follows.</p>
          </div>
          <ol className={s.record} aria-label="Where the verification result goes">
            <li className={s.recordSource}><b>Verification result</b><span>NIN, BVN or CAC, matched against what the customer gave you</span></li>
            <li><b>AML screening</b><span>The verified name is what gets screened</span></li>
            <li><b>Customer lifecycle</b><span>Tier and risk rating start from the verified identity</span></li>
            <li><b>Transaction monitoring</b><span>Tier and risk level travel with every transaction</span></li>
          </ol>
        </div>
      </Section>

      {/* 7 · What we do, and for engineers */}
      <Section surface="white" index="06" label="For engineers">
        <div className={p.split}>
          <div className={p.stack}>
            <h2 className="fg-h2">A fact about an ID, <Em>not a decision</Em>.</h2>
            <p className="fg-body"><code className={p.codeInline}>VERIFIED</code> means the ID exists. The <code className={p.codeInline}>match</code> flags say whether it matches what your customer gave you. Whether to onboard them stays with you.</p>
            <DocsLink location="verification-engineers" />
          </div>
          <CodePair method="POST" path="/v1/verifications" request={VERIFY_REQUEST} response={VERIFY_RESPONSE} stacked source="From the published API reference. Sandbox test IDs only; the phone number is always masked." />
        </div>
        <div className={s.whatWeDo}><WhatWeDo rows={WHAT_WE_DO_ROWS} /></div>
      </Section>

      <Section surface="ledger" label="Related reading">
        <RelatedReading items={[READING.kyc, READING.inside, READING.hub]} />
      </Section>

      {/* 8 · CTA */}
      <CtaBand
        title={<>See a customer go from sign-up to <Em>verified</Em>.</>}
        body="Walk through a single check, a bulk upload and the record they leave."
        primary={{ href: '/demo', label: 'Book a demo' }}
        secondary={{ href: '/sandbox', label: 'Get sandbox access' }}
        location="verification-cta"
      />
    </>
  )
}
