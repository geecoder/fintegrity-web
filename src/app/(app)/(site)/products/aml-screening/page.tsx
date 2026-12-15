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
import DocsLink from '@/components/product/DocsLink'
import ProdAmlScreening from '@/components/illustrations/ProdAmlScreening'
import IsoSteps from '@/components/illustrations/IsoSteps'
import ScreeningDemo from '@/components/screening/ScreeningDemo'
import WatchlistHits from '@/components/portal/WatchlistHits'
import CustomerRecord from '@/components/portal/CustomerRecord'
import { HITS } from '@/components/portal/fixtures'
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/config'
import p from '@/components/product/product.module.css'

const PATH = '/products/aml-screening'
const TITLE = 'Sanctions and PEP Screening, Nigeria'
const DESCRIPTION = 'Screen customers and counterparties against sanctions, PEP and adverse-media lists. Every possible match waits in one queue for a named person to decide.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE], title: `${TITLE} | Fintegrity`, description: DESCRIPTION, url: `${SITE_URL}${PATH}` },
}

const STEPS = [
  { title: 'Screen a name', tag: 'POST /v1/screenings', body: 'Any person or business, on demand from the portal or through the API, at onboarding or later.' },
  { title: 'Score against the lists', tag: 'match_score', body: 'Sanctions, politically exposed persons and adverse media. The best match is scored from 0 to 100.' },
  { title: 'Possible matches queue', tag: 'POSSIBLE_MATCH', body: 'Anything at or above your threshold goes to the watch-list hits queue. The default threshold is 60.' },
  { title: 'A named person decides', tag: 'Cleared · Escalated', body: 'The hit stays in the queue until someone clears or escalates it. Who, when and why are recorded.' },
  { title: 'It joins the record', tag: 'customer record', body: 'The result belongs to the customer’s record, beside verification, risk rating and monitoring.' },
]

export default function AmlScreeningPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'AML screening', href: PATH }]} />
      <SoftwareAppJsonLd
        name="Fintegrity AML Screening"
        path={PATH}
        description={DESCRIPTION}
        features={['Name screening for individuals and businesses (POST /v1/screenings)', 'Sanctions, PEP and adverse-media lists', 'Match scores with a configurable threshold', 'Watch-list hits queue with recorded decisions', 'Counterparty checks inside transaction monitoring']}
      />

      <ProductHero
        surface="navy"
        product="AML screening"
        title={<>Every possible match waits for <Em>a decision</Em>.</>}
        lead="Screen customers and counterparties against sanctions, PEP and adverse-media lists. Each possible match stays in one queue until a named person clears or escalates it."
        art={<ProdAmlScreening />}
        primary={{ href: '/demo', label: 'Book a demo' }}
        secondary={{ href: '#portal', label: 'See it in the portal' }}
        location="aml-hero"
      />

      {/* NEEDS COMPLIANCE REVIEW: examiner question and the Standards' screening expectation (sanctions, PEP, adverse media) */}
      <ExaminerQuestion index="01" episode="06" question="When was this customer last screened, and who cleared the match?" article={READING.rescreening}>
        <p>Pick a customer you onboarded a year ago. If the answers are “at onboarding” and “not sure”, that is the gap.</p>
        <p>Lists change. A person who was not listed in January may be listed in June, and a payment has two ends: the person receiving the money matters too.</p>
      </ExaminerQuestion>

      <Section surface="ledger" index="02" label="How it works">
        <div className={p.head}>
          <h2 className="fg-h2">Screened, scored, <Em>decided by a person</Em>.</h2>
          <p className="fg-body">Most possible matches are false: a shared name, a similar date of birth. The point is that each one ends in a recorded decision.</p>
        </div>
        <IsoSteps steps={STEPS} label="How AML screening works" />
      </Section>

      <Section surface="navy" index="03" label="Customers and counterparties" texture>
        <div className={p.splitEven}>
          <div className={p.stack}>
            <h2 className="fg-h2">Both ends of <Em>the payment</Em>.</h2>
            <p className="fg-body">Customer screening checks the people and businesses you onboard. Payment screening checks the other side: counterparties in each transaction are checked by monitoring rules such as Prohibited Country, High-Risk Country and High-Risk VASP, against reference lists your compliance team can change.</p>
          </div>
          <ol className={p.flow} aria-label="What is screened">
            <li><b>Customers</b><span>Individuals and businesses, by name, with date of birth, nationality or country to sharpen the match.</span></li>
            <li><b>Counterparties</b><span>Checked inside transaction monitoring, before the payment settles. A prohibited-country counterparty is Blocked.</span></li>
            <li><b>Lists covered</b><span>Sanctions, PEP and adverse-media lists, both local (Nigerian) and global. Update schedule: <Confirm>how often each list is updated</Confirm></span></li>
            <li><b>Ongoing monitoring</b><span>Switch it on and your existing customers are screened again as the lists change. Someone who was clear at onboarding is not assumed clear forever. It is your call, set in your account.</span></li>
          </ol>
        </div>
      </Section>

      <Section surface="white" index="04" label="For engineers">
        <div className={p.head}>
          <h2 className="fg-h2">Screen a name <Em>in one call</Em>.</h2>
          <p className="fg-body">The same Idempotency-Key and request return the original screening instead of screening again. A MATCH or POSSIBLE_MATCH is also queued for your analysts in the portal.</p>
          <DocsLink location="aml-engineers" />
        </div>
        <ScreeningDemo location="aml-screening" />
      </Section>

      <Section surface="ledger" index="05" label="In the portal" id="portal">
        <div className={p.views}>
          <div className={p.viewRow}>
            <div><h3 className="fg-h3">Watch-list hits</h3><p className="fg-body">One queue for every possible match. Nothing leaves it without a decision.</p></div>
            <BrowserFrame><WatchlistHits rows={HITS} active={1} /></BrowserFrame>
          </div>
          <div className={p.viewRow}>
            <div><h3 className="fg-h3">On the customer record</h3><p className="fg-body">The screening result sits with the customer’s identity checks and risk rating, not in a separate tool.</p></div>
            <BrowserFrame>
              <CustomerRecord
                name="Ifeoma A. Nnaji" initials="IN" customerId="Customer ending 5180"
                facts={[{ label: 'Type', value: 'Retail' }, { label: 'Tier', value: 'Tier 3' }, { label: 'Risk level', value: 'High' }, { label: 'PEP', value: 'Possible match' }]}
                checks={[{ label: 'NIN', result: 'Cleared' }, { label: 'BVN', result: 'Cleared' }, { label: 'PEP screening', result: 'Waiting' }, { label: 'Sanctions screening', result: 'Cleared' }]}
              />
            </BrowserFrame>
          </div>
        </div>
      </Section>

      <Section surface="white">
        <WhatWeDo rows={WHAT_WE_DO_ROWS} />
      </Section>

      <Section surface="ledger" label="Related reading">
        <RelatedReading items={[READING.rescreening, READING.inside, READING.hub]} />
      </Section>

      <CtaBand
        title={<>See your own names <Em>screened</Em>.</>}
        body="Walk through the screening queue with the people who build it."
        primary={{ href: '/demo', label: 'Book a demo' }}
        secondary={{ href: '/sandbox', label: 'Get sandbox access' }}
        location="aml-cta"
      />
    </>
  )
}
