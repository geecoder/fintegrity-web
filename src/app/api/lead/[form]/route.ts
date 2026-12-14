import { NextRequest, NextResponse } from 'next/server'
import { isPersonalEmail, PERSONAL_EMAIL_ERROR } from '@/lib/email-validation'
import { LEAD_FORMS, UTM_KEYS, isLeadFormKey } from '@/lib/leads'
import { CONTACT_EMAIL, SITE_URL } from '@/lib/config'

export const runtime = 'nodejs'

// Lightweight per-instance rate limit: 5 submissions per IP per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000
const MAX = 5
const log = new Map<string, number[]>()
function limited(key: string): boolean {
  const now = Date.now()
  const recent = (log.get(key) ?? []).filter((t) => t > now - WINDOW_MS)
  if (recent.length >= MAX) { log.set(key, recent); return true }
  recent.push(now)
  log.set(key, recent)
  if (log.size > 500) for (const [k, v] of log) if (!v.some((t) => t > now - WINDOW_MS)) log.delete(k)
  return false
}

const FALLBACK = `This form could not be sent just now. Please email ${CONTACT_EMAIL}.`

export async function POST(req: NextRequest, ctx: { params: Promise<{ form: string }> }): Promise<NextResponse> {
  const { form } = await ctx.params
  if (!isLeadFormKey(form)) return NextResponse.json({ ok: false, error: 'Unknown form' }, { status: 404 })
  const spec = LEAD_FORMS[form]

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? req.headers.get('x-real-ip') ?? 'unknown'
  if (limited(`${form}:${ip}`)) return NextResponse.json({ ok: false, error: 'Too many requests. Try again in a few minutes.' }, { status: 429 })

  let body: Record<string, unknown>
  try { body = (await req.json()) as Record<string, unknown> } catch { return NextResponse.json({ ok: false, error: 'Invalid request' }, { status: 400 }) }

  // Honeypot: real visitors never fill it. Answer as if it worked.
  if (typeof body.website === 'string' && body.website.trim() !== '') return NextResponse.json({ ok: true, mode: 'ignored' })

  const errors: Record<string, string> = {}
  const values: Record<string, string> = {}
  for (const f of spec.fields) {
    const raw = typeof body[f.name] === 'string' ? (body[f.name] as string).trim() : ''
    if (f.required && !raw) { errors[f.name] = 'Required'; continue }
    if (f.max && raw.length > f.max) { errors[f.name] = 'Too long'; continue }
    if (f.hubspot === 'email' && raw && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw)) { errors[f.name] = 'Enter a valid email address'; continue }
    if (f.workEmail && raw && isPersonalEmail(raw)) { errors[f.name] = PERSONAL_EMAIL_ERROR; continue }
    if (raw) values[f.hubspot] = raw
  }
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 400 })

  // Server-side count so visitors who decline cookies are still counted, without tracking them.
  // Logs the form name only: no names, emails or companies.
  console.info(JSON.stringify({ evt: 'lead_form_submitted', form, at: new Date().toISOString() }))

  const portalId = process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID
  const formId = process.env[spec.env]
  const configured = (v: string | undefined): v is string => !!v && !v.startsWith('your_')
  if (!configured(portalId) || !configured(formId)) return NextResponse.json({ ok: true, mode: 'unconfigured' })

  const params = new URLSearchParams()
  for (const [k, v] of Object.entries(values)) params.set(k, v)
  for (const k of UTM_KEYS) {
    const v = typeof body[k] === 'string' ? (body[k] as string).slice(0, 200) : ''
    if (v) params.set(k, v)
  }
  const pageUri = typeof body.pageUri === 'string' && body.pageUri.startsWith(SITE_URL) ? body.pageUri : SITE_URL
  const hutk = req.cookies.get('hubspotutk')?.value
  params.set('hs_context', JSON.stringify({ pageName: `${spec.pageName} | Fintegrity`, pageUri, ...(hutk ? { hutk } : {}) }))

  try {
    const res = await fetch(`https://forms.hubspot.com/uploads/form/v2/${portalId}/${formId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString(),
    })
    if (!res.ok) {
      console.error(`[api/lead/${form}] HubSpot rejected submission: ${res.status}`)
      return NextResponse.json({ ok: false, error: FALLBACK }, { status: 502 })
    }
    return NextResponse.json({ ok: true, mode: 'hubspot' })
  } catch {
    console.error(`[api/lead/${form}] HubSpot request failed`)
    return NextResponse.json({ ok: false, error: FALLBACK }, { status: 502 })
  }
}
