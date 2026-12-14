'use client'

import { useId, useState, type FormEvent } from 'react'
import { trackMarketingEvent } from '@/lib/analytics'
import styles from './NewsletterForm.module.css'

type Status = 'idle' | 'submitting' | 'success' | 'error'

/** Email-only subscribe form posting to /api/newsletter. Fires 'Newsletter Subscribed' on success. */
export default function NewsletterForm({ location = 'blog' }: { location?: string }) {
  const uid = useId()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const trimmed = email.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error')
      setError('Enter a valid email address.')
      return
    }
    setStatus('submitting')
    setError('')
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed, pageUri: window.location.href.split('#')[0] }),
      })
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
      if (!res.ok || !data.ok) {
        setStatus('error')
        setError(data.error ?? 'Something went wrong. Try again.')
        return
      }
      trackMarketingEvent('Newsletter Subscribed', { location })
      setStatus('success')
    } catch {
      setStatus('error')
      setError('Something went wrong. Try again.')
    }
  }

  if (status === 'success') {
    return (
      <p className={styles.success} role="status">
        Subscribed. The next article will come to your inbox.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form} noValidate>
      <label htmlFor={`${uid}-email`} className="fg-visually-hidden">Work email</label>
      <div className={styles.row}>
        <input
          id={`${uid}-email`}
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={status === 'error'}
          aria-describedby={status === 'error' ? `${uid}-err` : undefined}
          className={`fg-input ${styles.input}`}
          disabled={status === 'submitting'}
        />
        <button type="submit" className="fg-btn fg-btn-primary" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Subscribing…' : 'Subscribe'}
        </button>
      </div>
      <p id={`${uid}-err`} role="alert" className="fg-field-error">{status === 'error' ? error : ''}</p>
    </form>
  )
}
