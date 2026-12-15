'use client'

import { useId, useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { CONTACT_EMAIL } from '@/lib/config'
import { trackMarketingEvent, getUtmProperties } from '@/lib/analytics'
import { isPersonalEmail, PERSONAL_EMAIL_ERROR } from '@/lib/email-validation'
import { INTENTS, type DemoIntent } from './intents'

const ROLES = ['Head of compliance or MLRO', 'Compliance analyst', 'Founder or CEO', 'CTO or engineering lead', 'Head of risk', 'Product', 'Other']

const VOLUMES = [
  { value: 'under_10k', label: 'Under 10,000 a month' },
  { value: '10k_100k', label: '10,000 to 100,000 a month' },
  { value: '100k_1m', label: '100,000 to 1 million a month' },
  { value: '1m_10m', label: '1 million to 10 million a month' },
  { value: 'over_10m', label: 'Over 10 million a month' },
]

const PRODUCTS = ['Verification', 'AML screening', 'Transaction monitoring', 'Customer lifecycle']

const SUBMIT: Record<DemoIntent, string> = {
  walkthrough: 'Send and pick a time',
  quote: 'Request my quote',
  security: 'Request the security review',
  partner: 'Send my application',
  sandbox: 'Request sandbox access',
  coverage: 'Check my countries',
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
type FieldName = 'firstName' | 'lastName' | 'email' | 'company' | 'role' | 'volume' | 'intent'
type Errors = Partial<Record<FieldName, string>>
const ORDER: FieldName[] = ['intent', 'firstName', 'lastName', 'email', 'company', 'role', 'volume']

/**
 * Book a demo. Posts to /api/demo (HubSpot), then sends the visitor to
 * /thank-you to pick a time. The intent from the CTA (?intent=…) arrives
 * preselected so a quote request and a security review don't look identical.
 */
export default function DemoForm({ initialIntent = 'walkthrough' }: { initialIntent?: DemoIntent }) {
  const uid = useId()
  const router = useRouter()
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const [intent, setIntent] = useState<DemoIntent>(initialIntent)
  const started = useRef(false)

  function onStart() {
    if (started.current) return
    started.current = true
    trackMarketingEvent('Demo Form Started', { location: 'demo-page' })
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const v = (k: string) => (typeof fd.get(k) === 'string' ? (fd.get(k) as string).trim() : '')
    const products = fd.getAll('products').filter((x): x is string => typeof x === 'string')

    const next: Errors = {}
    if (!v('intent')) next.intent = 'Choose what you would like'
    if (!v('firstName')) next.firstName = 'Enter your first name'
    if (!v('lastName')) next.lastName = 'Enter your last name'
    if (!EMAIL_RE.test(v('email'))) next.email = 'Enter a valid work email'
    else if (isPersonalEmail(v('email'))) next.email = PERSONAL_EMAIL_ERROR
    if (!v('company')) next.company = 'Enter your company name'
    if (!v('role')) next.role = 'Choose your role'
    if (!v('volume')) next.volume = 'Choose a volume band'
    setErrors(next)
    const first = ORDER.find((f) => next[f])
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus()
      return
    }

    setStatus('sending')
    setMessage('')
    const intent = v('intent')
    const volumeLabel = VOLUMES.find((x) => x.value === v('volume'))?.label ?? v('volume')
    const intentLabel = INTENTS.find((x) => x.value === intent)?.label ?? intent
    const challenge = [`Request: ${intentLabel}`, `Monthly transaction volume: ${volumeLabel}`, v('message')].filter(Boolean).join('\n\n')
    const utm = getUtmProperties()
    const utmFields: Record<string, string> = {}
    for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid']) {
      const u = utm[k]
      if (typeof u === 'string') utmFields[k] = u
    }

    try {
      const res = await fetch('/api/demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: v('firstName'),
          lastName: v('lastName'),
          email: v('email'),
          company: v('company'),
          role: v('role'),
          product: products.join(', '),
          intent,
          volume: v('volume'),
          challenge,
          pageUri: window.location.href.split('#')[0],
          website: v('website'),
          ...utmFields,
        }),
      })
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; mode?: string }
      if (!res.ok || !json.ok) throw new Error(json.error ?? `This form could not be sent just now. Please email ${CONTACT_EMAIL}.`)
      // No personal data in events: intent, role band and volume band only.
      trackMarketingEvent('Demo Form Submitted', { location: 'demo-page', intent, role: v('role'), volume: v('volume'), product_count: products.length, crm_mode: json.mode ?? 'unknown' })
      router.push(`/thank-you?intent=${encodeURIComponent(intent)}`)
    } catch (err) {
      setStatus('error')
      setMessage(err instanceof Error ? err.message : `This form could not be sent just now. Please email ${CONTACT_EMAIL}.`)
    }
  }

  const id = (f: string) => `${uid}-${f}`
  const err = (f: FieldName) => errors[f] ? <span id={`${id(f)}-err`} className="fg-field-error">{errors[f]}</span> : null
  const aria = (f: FieldName, hint?: boolean) => ({
    'aria-invalid': !!errors[f],
    'aria-describedby': [hint ? `${id(f)}-hint` : '', errors[f] ? `${id(f)}-err` : ''].filter(Boolean).join(' ') || undefined,
  })

  return (
    <form className="fg-form" noValidate onSubmit={onSubmit} onFocus={onStart}>
      <div className="fg-field">
        <label className="fg-field-label" htmlFor={id('intent')}>What would you like?</label>
        <select
          id={id('intent')} name="intent" className="fg-select" value={intent} {...aria('intent')}
          onChange={(e) => {
            const next = e.target.value as DemoIntent
            setIntent(next)
            // Keep the page's headline and "what happens next" in step with the choice.
            router.replace(`/demo?intent=${next}`, { scroll: false })
          }}
        >
          {INTENTS.map((i) => <option key={i.value} value={i.value}>{i.label}</option>)}
        </select>
        {err('intent')}
      </div>

      <div className="fg-form-row">
        <div className="fg-field">
          <label className="fg-field-label" htmlFor={id('firstName')}>First name</label>
          <input id={id('firstName')} name="firstName" className="fg-input" autoComplete="given-name" {...aria('firstName')} />
          {err('firstName')}
        </div>
        <div className="fg-field">
          <label className="fg-field-label" htmlFor={id('lastName')}>Last name</label>
          <input id={id('lastName')} name="lastName" className="fg-input" autoComplete="family-name" {...aria('lastName')} />
          {err('lastName')}
        </div>
      </div>

      <div className="fg-form-row">
        <div className="fg-field">
          <label className="fg-field-label" htmlFor={id('email')}>Work email</label>
          <input id={id('email')} name="email" type="email" className="fg-input" autoComplete="email" {...aria('email')} />
          {err('email')}
        </div>
        <div className="fg-field">
          <label className="fg-field-label" htmlFor={id('company')}>Company</label>
          <input id={id('company')} name="company" className="fg-input" autoComplete="organization" {...aria('company')} />
          {err('company')}
        </div>
      </div>

      <div className="fg-form-row">
        <div className="fg-field">
          <label className="fg-field-label" htmlFor={id('role')}>Role</label>
          <select id={id('role')} name="role" className="fg-select" defaultValue="" {...aria('role')}>
            <option value="" disabled>Choose one</option>
            {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
          {err('role')}
        </div>
        <div className="fg-field">
          <label className="fg-field-label" htmlFor={id('volume')}>Transactions a month</label>
          <select id={id('volume')} name="volume" className="fg-select" defaultValue="" {...aria('volume', true)}>
            <option value="" disabled>Choose a band</option>
            {VOLUMES.map((x) => <option key={x.value} value={x.value}>{x.label}</option>)}
          </select>
          <span id={`${id('volume')}-hint`} className="fg-field-hint">So we bring examples at your scale.</span>
          {err('volume')}
        </div>
      </div>

      <fieldset className="fg-field" style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}>
        <legend className="fg-field-label" style={{ padding: 0, marginBottom: 7 }}>Products of interest <span className="fg-field-hint">(optional)</span></legend>
        <div className="fg-checks">
          {PRODUCTS.map((p) => (
            <label key={p} className="fg-check">
              <input type="checkbox" name="products" value={p} />
              <span>{p}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="fg-field">
        <label className="fg-field-label" htmlFor={id('message')}>Anything we should cover? <span className="fg-field-hint">(optional)</span></label>
        <textarea id={id('message')} name="message" className="fg-textarea" rows={3} />
      </div>

      <div className="fg-honeypot" aria-hidden="true">
        <label htmlFor={id('website')}>Website</label>
        <input id={id('website')} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="fg-consent">
        We use these details to arrange the call and, now and then, send related updates. See our <Link href="/privacy">privacy policy</Link>.
      </p>
      <div>
        <button type="submit" className="fg-btn fg-btn-primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : <>{SUBMIT[intent]} <span aria-hidden="true">→</span></>}
        </button>
      </div>
      <p role="alert" className="fg-field-error" style={{ minHeight: '1em' }}>{status === 'error' ? message : ''}</p>
    </form>
  )
}
