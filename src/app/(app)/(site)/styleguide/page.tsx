import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Section from '@/components/ui/Section'
import Em from '@/components/ui/Em'
import ButtonLink from '@/components/ui/ButtonLink'
import CountdownChip from '@/components/ui/CountdownChip'
import DaysLeft from '@/components/ui/DaysLeft'
import StatePill from '@/components/ui/StatePill'
import BrowserFrame from '@/components/ui/BrowserFrame'
import Callout from '@/components/ui/Callout'
import WhatWeDo from '@/components/ui/WhatWeDo'
import CtaBand from '@/components/ui/CtaBand'
import Confirm from '@/components/ui/Confirm'
import Reveal from '@/components/ui/Reveal'
import type { Surface } from '@/components/ui/Section'

export const metadata: Metadata = { title: 'Style guide', robots: { index: false, follow: false } }
export const revalidate = 3600

const SURFACES: Surface[] = ['ledger', 'white', 'navy']

export default function StyleguidePage() {
  // Private: never served in production.
  if (process.env.VERCEL_ENV === 'production') notFound()
  return (
    <>
      {SURFACES.map((s, i) => (
        <Section key={s} surface={s} index={`0${i + 1}`} label={`Surface: ${s}`} texture={s === 'navy'}>
          <div style={{ display: 'grid', gap: 36 }}>
            <CountdownChip />
            <span className="fg-eyebrow"><span className="fg-eyebrow-dot" />Eyebrow tag</span>
            <h1 className="fg-display">Prove every transaction was <Em>checked</Em>.</h1>
            <h2 className="fg-h2">Eight requirements. <Em>One platform.</Em></h2>
            <h3 className="fg-h3">A sub-section heading in Lora</h3>
            <p className="fg-lead">One question an examiner could ask you.</p>
            <p className="fg-body">Body text in Inter at 18px with a 1.6 line height. Money moves in seconds. Most monitoring looks the next morning. <a className="fg-link" href="#">An inline link</a>.</p>
            <p className="fg-figure"><DaysLeft /></p>
            <p className="fg-label">Mono label · 12px · 0.08em</p>
            <div className="fg-btn-row">
              <ButtonLink href="/demo" location="styleguide">Book a demo</ButtonLink>
              <ButtonLink href="/baseline-standards#checklist" variant="secondary" location="styleguide">Get the checklist</ButtonLink>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <StatePill state="CLEAR" /><StatePill state="FLAGGED" /><StatePill state="HELD_FOR_REVIEW" /><StatePill state="BLOCKED" />
              <StatePill state="HELD_FOR_REVIEW" as="prose" />
            </div>
            <Callout title="Callout">A short aside that matters to the argument.</Callout>
            <div className="fg-table-wrap">
              <table className="fg-table">
                <thead><tr><th>Date</th><th>What happens</th></tr></thead>
                <tbody>
                  <tr><td>10 March 2026</td><td>The Standards are issued</td></tr>
                  <tr><td>10 March 2028</td><td>Deadline for everyone else</td></tr>
                </tbody>
              </table>
            </div>
            <form className="fg-form" style={{ maxWidth: 480 }}>
              <div className="fg-field"><label className="fg-field-label" htmlFor={`sg-${s}`}>Work email</label><input id={`sg-${s}`} className="fg-input" placeholder="you@company.com" /></div>
            </form>
            <BrowserFrame><div style={{ padding: 24, minHeight: 120 }}>Portal view goes here</div></BrowserFrame>
            <p>Placeholder: <Confirm>an example of a fact to confirm</Confirm></p>
            <Reveal><p className="fg-body">This paragraph reveals on scroll.</p></Reveal>
          </div>
        </Section>
      ))}
      <Section surface="white"><WhatWeDo /></Section>
      <CtaBand title={<>Five seats. <Em>Ninety days.</Em></>} body="A short supporting line." primary={{ href: '/founding-partners', label: 'Apply' }} secondary={{ href: '/demo', label: 'Book a demo' }} location="styleguide" />
    </>
  )
}
