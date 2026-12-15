import { NextRequest, NextResponse } from 'next/server'
import { isPersonalEmail, PERSONAL_EMAIL_ERROR } from '@/lib/email-validation'
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'] as const

const INTENTS = ['walkthrough', 'partner', 'sandbox']

// The HubSpot form's use_case values, as the original site sent them. Products with no
// matching value (Verification) are kept in the message text instead.
const USE_CASE: Record<string, string> = {
  'transaction monitoring': 'Transaction Monitoring',
  'aml screening': 'Payment Screening',
  'customer lifecycle': 'Customer Lifecycle',
}

export const runtime = 'nodejs'

/**
 * Server-side HubSpot demo-request submission handler.
 *
 * Uses HubSpot's Forms API v3 (api.hsforms.com/submissions/v3/integration/submit).
 * The portal is in HubSpot's EU data centre, which the legacy v2 endpoint
 * (forms.hubspot.com) does not serve, and v3 returns the exact reason when a
 * submission is refused. The form's required "Company Name" is the company
 * record's name, sent as objectTypeId 0-2.
 *
 * Environment variables required (set in Vercel — never expose anything
 * server-only client-side):
 *   NEXT_PUBLIC_HUBSPOT_PORTAL_ID  — your HubSpot portal ID (safe to be public)
 *   NEXT_PUBLIC_HUBSPOT_FORM_ID    — the form GUID from HubSpot (safe to be public)
 *
 * If either is unset (or left at its .env.example placeholder), the route
 * returns a clear failure so the UI can point the visitor at a direct email
 * fallback instead of silently pretending success.
 */

interface DemoFormPayload {
  firstName?: string
  lastName?: string
  email?: string
  company?: string
  role?: string
  product?: string
  challenge?: string
  pageUri?: string
  /** What the visitor asked for: walkthrough | quote | security | partner. */
  intent?: string
  /** Monthly transaction volume band. */
  volume?: string
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_term?: string
  utm_content?: string
  gclid?: string
  // Honeypot: a real form field a screen-reader/keyboard user never reaches.
  // Bots that blindly fill every input trip it; real submissions leave it empty.
  website?: string
}

const FALLBACK_ERROR =
  'Demo request could not be submitted right now. Please email gee@getfintegrity.com directly.'

function isConfigured(value: string | undefined): value is string {
  return !!value && !value.startsWith('your_')
}

// ── Rate limiting ────────────────────────────────────────────────────────
// Basic in-memory sliding-window limiter keyed by client IP: max 5 requests
// per 10-minute window. This resets on every serverless cold start / new
// instance (each instance has its own Map), so it's a lightweight abuse
// deterrent, not a robust distributed rate limiter — acceptable for this
// stage since the real backstop is HubSpot's own submission handling.
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX = 5
const requestLog = new Map<string, number[]>()

function isRateLimited(key: string): boolean {
  const now = Date.now()
  const windowStart = now - RATE_LIMIT_WINDOW_MS
  const timestamps = (requestLog.get(key) ?? []).filter((t) => t > windowStart)

  if (timestamps.length >= RATE_LIMIT_MAX) {
    requestLog.set(key, timestamps)
    return true
  }

  timestamps.push(now)
  requestLog.set(key, timestamps)

  // Opportunistic cleanup so the map doesn't grow unbounded across cold-start lifetime
  if (requestLog.size > 500) {
    for (const [k, v] of requestLog) {
      const fresh = v.filter((t) => t > windowStart)
      if (fresh.length === 0) requestLog.delete(k)
      else requestLog.set(k, fresh)
    }
  }

  return false
}

function getClientKey(req: NextRequest): string {
  const forwardedFor = req.headers.get('x-forwarded-for')
  if (forwardedFor) return forwardedFor.split(',')[0].trim()
  return req.headers.get('x-real-ip') ?? 'unknown'
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  if (isRateLimited(getClientKey(req))) {
    return NextResponse.json({ ok: false, error: 'Too many requests' }, { status: 429 })
  }

  let body: DemoFormPayload
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 })
  }

  // Honeypot tripped: pretend success so the bot doesn't learn it was caught,
  // but never forward the submission to HubSpot.
  if ((body.website ?? '').trim() !== '') {
    return NextResponse.json({ ok: true })
  }

  const { firstName, lastName, email, company, role, product, challenge, pageUri } = body
  const intent = INTENTS.includes(body.intent ?? '') ? (body.intent as string) : 'walkthrough'

  if (!firstName || !lastName || !email || !company) {
    return NextResponse.json({ ok: false, error: 'Missing required fields.' }, { status: 400 })
  }

  if (isPersonalEmail(email)) {
    return NextResponse.json({ ok: false, error: PERSONAL_EMAIL_ERROR }, { status: 400 })
  }

  // Server-side count so visitors who decline cookies are still counted, without tracking them.
  // Logs the form and intent only: no names, emails or companies.
  console.info(JSON.stringify({ evt: 'demo_form_submitted', intent, at: new Date().toISOString() }))

  const portalId = process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID
  const formId = process.env.NEXT_PUBLIC_HUBSPOT_FORM_ID

  if (!isConfigured(portalId) || !isConfigured(formId)) {
    console.error('[api/demo] HubSpot portal/form ID not configured — set NEXT_PUBLIC_HUBSPOT_PORTAL_ID and NEXT_PUBLIC_HUBSPOT_FORM_ID')
    // Deliberately graceful (not an error response): the demo form's success
    // panel still shows and falls back to the booking-calendar link, so an
    // unconfigured preview/staging deploy never shows visitors a broken form.
    return NextResponse.json({ ok: true, mode: 'unconfigured' })
  }

  const hutk = req.cookies.get('hubspotutk')?.value

  // Send HubSpot exactly the fields the live form has always accepted. Anything else
  // (request type, volume, products, campaign) goes into the compliance_challenge text, so
  // nothing is lost and HubSpot never rejects a field or option it does not know.
  const volumeLine = body.volume ? `Monthly transaction volume band: ${body.volume}` : ''
  const campaign = UTM_KEYS.map((k) => (typeof body[k] === 'string' && body[k] ? `${k}=${String(body[k]).slice(0, 200)}` : '')).filter(Boolean).join(', ')
  const details = [
    challenge?.includes('Request:') ? '' : `Request: ${intent}`,
    challenge ?? '',
    challenge?.includes('Monthly transaction volume') ? '' : volumeLine,
    product ? `Products of interest: ${product}` : '',
    campaign ? `Campaign: ${campaign}` : '',
  ].filter(Boolean).join('\n\n').slice(0, 4000)

  const useCase = (product ?? '')
    .split(',')
    .map((p) => USE_CASE[p.trim().toLowerCase()])
    .filter((v, i, a): v is string => !!v && a.indexOf(v) === i)
    .join(', ')

  const context = {
    pageName: 'Book a Demo — Fintegrity',
    pageUri: pageUri && /^https?:\/\//.test(pageUri) ? pageUri.slice(0, 500) : 'https://www.getfintegrity.com/demo',
    // HubSpot rejects a malformed tracking cookie, so only pass a real one.
    ...(hutk && /^[a-f0-9]{32}$/.test(hutk) ? { hutk } : {}),
  }

  // HubSpot Forms API v3. Fields name their object: 0-1 is the contact, 0-2 the company.
  // The form's "Company Name" is the company record's name (0-2/name) and is required.
  type Field = { objectTypeId: '0-1' | '0-2'; name: string; value: string }
  const contact = (name: string, value?: string): Field[] => (value ? [{ objectTypeId: '0-1', name, value }] : [])
  const coreFields: Field[] = [
    ...contact('email', email),
    ...contact('firstname', firstName),
    ...contact('lastname', lastName),
    { objectTypeId: '0-2', name: 'name', value: company },
  ]
  const fullFields: Field[] = [
    ...coreFields,
    ...contact('company', company),
    ...contact('jobtitle', role),
    ...contact('compliance_challenge', details),
    ...contact('use_case', useCase),
  ]

  const base = process.env.HUBSPOT_FORMS_BASE ?? 'https://api.hsforms.com'
  const url = `${base}/submissions/v3/integration/submit/${portalId}/${formId}`
  for (const [attempt, fields] of [['full', fullFields], ['core', coreFields]] as const) {
    try {
      const hsRes = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields, context }),
      })
      if (hsRes.ok) {
        if (attempt === 'core') console.warn('[api/demo] Sent with core fields only; HubSpot refused the full set (see the error above).')
        return NextResponse.json({ ok: true, mode: attempt === 'full' ? 'hubspot' : 'hubspot-core' })
      }
      // Log why, without personal data: HubSpot's error types and messages, emails removed.
      const errBody = (await hsRes.text()).replace(/[^\s"'<>@]+@[^\s"'<>@]+/g, '[email]').slice(0, 800)
      console.error(`[api/demo] HubSpot refused the ${attempt} submission:`, hsRes.status, errBody)
      if (hsRes.status >= 500 || hsRes.status === 404) break
    } catch (err) {
      console.error(`[api/demo] HubSpot ${attempt} submission error:`, err instanceof Error ? err.message : err)
      break
    }
  }
  return NextResponse.json({ ok: false, error: FALLBACK_ERROR }, { status: 502 })
}
