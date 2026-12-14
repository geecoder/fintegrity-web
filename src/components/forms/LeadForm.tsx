'use client'

import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import Link from 'next/link'
import { trackMarketingEvent, getUtmProperties, type MarketingEventName } from '@/lib/analytics'
import type { LeadFormKey } from '@/lib/leads'

export interface LeadField {
  name: string
  label: string
  type?: 'text' | 'email' | 'select' | 'textarea'
  autoComplete?: string
  required?: boolean
  options?: string[]
  hint?: string
  placeholder?: string
  /** Put two half-width fields side by side. */
  half?: boolean
}

interface LeadFormProps {
  form: LeadFormKey
  fields: LeadField[]
  submitLabel: string
  event: MarketingEventName
  /** Shown in place of the form after a successful submit. */
  success: ReactNode
  location: string
  consentNote?: ReactNode
}

type Status = 'idle' | 'sending' | 'done' | 'error'

/**
 * Accessible lead form posting to /api/lead/<form>. Keyboard and screen
 * reader friendly; errors are announced and linked to their fields. Analytics
 * go through the existing consent-gated helper only.
 */
export default function LeadForm({ form, fields, submitLabel, event, success, location, consentNote }: LeadFormProps) {
  const uid = useId()
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [message, setMessage] = useState('')
  const doneRef = useRef<HTMLDivElement>(null)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const payload: Record<string, string> = {}
    fd.forEach((v, k) => { if (typeof v === 'string') payload[k] = v })

    const local: Record<string, string> = {}
    for (const f of fields) {
      const v = (payload[f.name] ?? '').trim()
      if (f.required && !v) local[f.name] = `Enter your ${f.label.toLowerCase()}`
      else if (f.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) local[f.name] = 'Enter a valid email address'
    }
    setErrors(local)
    if (Object.keys(local).length) {
      const first = fields.find((f) => local[f.name])
      if (first) document.getElementById(`${uid}-${first.name}`)?.focus()
      return
    }

    setStatus('sending')
    setMessage('')
    const utm = getUtmProperties()
    for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid']) {
      const v = utm[k]
      if (typeof v === 'string') payload[k] = v
    }
    payload.pageUri = window.location.href.split('#')[0]

    try {
      const res = await fetch(`/api/lead/${form}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: Record<string, string>; error?: string }
      if (res.ok && json.ok) {
        trackMarketingEvent(event, { location, form })
        setStatus('done')
        requestAnimationFrame(() => doneRef.current?.focus())
        return
      }
      if (json.errors) setErrors(json.errors)
      setMessage(json.error ?? 'Please check the highlighted fields.')
      setStatus('error')
    } catch {
      setMessage('This form could not be sent just now. Please try again, or email contact@getfintegrity.com.')
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" aria-live="polite" style={{ outline: 'none' }}>
        {success}
      </div>
    )
  }

  const rows: LeadField[][] = []
  for (let i = 0; i < fields.length; i++) {
    const f = fields[i]
    if (f.half && fields[i + 1]?.half) { rows.push([f, fields[i + 1]]); i++ } else rows.push([f])
  }

  return (
    <form className="fg-form" noValidate onSubmit={onSubmit}>
      {rows.map((row) => (
        <div key={row.map((f) => f.name).join('-')} className={row.length > 1 ? 'fg-form-row' : undefined}>
          {row.map((f) => {
            const id = `${uid}-${f.name}`
            const err = errors[f.name]
            const describedBy = [f.hint ? `${id}-hint` : '', err ? `${id}-err` : ''].filter(Boolean).join(' ') || undefined
            return (
              <div className="fg-field" key={f.name}>
                <label className="fg-field-label" htmlFor={id}>
                  {f.label}{!f.required && <span className="fg-field-hint"> (optional)</span>}
                </label>
                {f.type === 'select' ? (
                  <select id={id} name={f.name} className="fg-select" required={f.required} aria-invalid={!!err} aria-describedby={describedBy} defaultValue="">
                    <option value="" disabled>Choose one</option>
                    {f.options?.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                ) : f.type === 'textarea' ? (
                  <textarea id={id} name={f.name} className="fg-textarea" required={f.required} aria-invalid={!!err} aria-describedby={describedBy} placeholder={f.placeholder} />
                ) : (
                  <input id={id} name={f.name} type={f.type ?? 'text'} className="fg-input" autoComplete={f.autoComplete} required={f.required} aria-invalid={!!err} aria-describedby={describedBy} placeholder={f.placeholder} />
                )}
                {f.hint && <span id={`${id}-hint`} className="fg-field-hint">{f.hint}</span>}
                {err && <span id={`${id}-err`} className="fg-field-error">{err}</span>}
              </div>
            )
          })}
        </div>
      ))}
      <div className="fg-honeypot" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input id={`${uid}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="fg-consent">
        {consentNote ?? <>We use your details to send what you asked for and, now and then, related updates. Unsubscribe any time. See our <Link href="/privacy">privacy policy</Link>.</>}
      </p>
      <div>
        <button type="submit" className="fg-btn fg-btn-primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : submitLabel}
          {status !== 'sending' && <span aria-hidden="true">→</span>}
        </button>
      </div>
      <p role="alert" className="fg-field-error" style={{ minHeight: '1em' }}>{status === 'error' ? message : ''}</p>
    </form>
  )
}
