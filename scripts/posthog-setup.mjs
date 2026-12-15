#!/usr/bin/env node
/**
 * Creates the Fintegrity website dashboards in PostHog and switches on session replay,
 * heatmaps, web vitals and exception capture for the project.
 *
 * Run it yourself, with your own personal API key (never commit it):
 *
 *   POSTHOG_PERSONAL_API_KEY=phx_… node scripts/posthog-setup.mjs
 *
 * Make the key in PostHog → Settings → Personal API keys, with these scopes:
 *   project:write, dashboard:write, insight:write
 *
 * Optional: POSTHOG_PROJECT_ID (default 402001), POSTHOG_HOST (default https://eu.posthog.com),
 * DRY_RUN=1 to print what it would do. Safe to run again: dashboards that already exist
 * by name are skipped, never changed or deleted.
 */

const KEY = process.env.POSTHOG_PERSONAL_API_KEY
const PROJECT = process.env.POSTHOG_PROJECT_ID || '402001'
const HOST = (process.env.POSTHOG_HOST || 'https://eu.posthog.com').replace(/\/$/, '')
const DRY = process.env.DRY_RUN === '1'

if (!KEY && !DRY) {
  console.error('Set POSTHOG_PERSONAL_API_KEY (a phx_ personal key with project:write, dashboard:write, insight:write).')
  process.exit(1)
}

async function api(method, path, body) {
  if (DRY) { console.log(`[dry run] ${method} ${path}`); return { id: 0, results: [] } }
  const res = await fetch(`${HOST}${path}`, {
    method,
    headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  })
  const text = await res.text()
  if (!res.ok) throw new Error(`${method} ${path} → ${res.status}: ${text.slice(0, 300)}`)
  return text ? JSON.parse(text) : {}
}

// ── Query builders ─────────────────────────────────────────────────────────
const last = (d = '-30d') => ({ date_from: d })
const ev = (event, extra = {}) => ({ kind: 'EventsNode', event, name: event, ...extra })
const prop = (key, value, operator = 'exact') => ({ key, value, operator, type: 'event' })

const trend = (series, { breakdown, display = 'ActionsLineGraph', interval = 'day', date = '-30d', filters } = {}) => ({
  kind: 'InsightVizNode',
  source: {
    kind: 'TrendsQuery',
    series,
    interval,
    dateRange: last(date),
    trendsFilter: { display },
    ...(breakdown ? { breakdownFilter: { breakdown, breakdown_type: 'event', breakdown_limit: 15 } } : {}),
    ...(filters ? { properties: filters } : {}),
    filterTestAccounts: true,
  },
})

const funnel = (steps, { date = '-30d', windowDays = 14, breakdown } = {}) => ({
  kind: 'InsightVizNode',
  source: {
    kind: 'FunnelsQuery',
    series: steps,
    dateRange: last(date),
    funnelsFilter: { funnelWindowInterval: windowDays, funnelWindowIntervalUnit: 'day', funnelVizType: 'steps' },
    ...(breakdown ? { breakdownFilter: { breakdown, breakdown_type: 'event' } } : {}),
    filterTestAccounts: true,
  },
})

// ── Dashboards ─────────────────────────────────────────────────────────────
const DASHBOARDS = [
  {
    name: 'Website · Overview',
    description: 'Who comes to getfintegrity.com, from where, and what they read. Visitors are anonymous.',
    insights: [
      { name: 'Unique visitors per day', query: trend([ev('$pageview', { math: 'dau' })]) },
      { name: 'Page views per day', query: trend([ev('$pageview')]) },
      { name: 'Top pages', query: trend([ev('$pageview')], { breakdown: '$pathname', display: 'ActionsBarValue' }) },
      { name: 'Traffic sources', query: trend([ev('$pageview', { math: 'dau' })], { breakdown: '$referring_domain', display: 'ActionsBarValue' }) },
      { name: 'Countries', query: trend([ev('$pageview', { math: 'dau' })], { breakdown: '$geoip_country_name', display: 'ActionsBarValue' }) },
      { name: 'Device type', query: trend([ev('$pageview', { math: 'dau' })], { breakdown: '$device_type', display: 'ActionsPie' }) },
      { name: 'Landing pages (first page of a visit)', query: trend([ev('Landing Page Viewed')], { breakdown: 'page', display: 'ActionsBarValue' }) },
    ],
  },
  {
    name: 'Website · Demo funnel',
    description: 'From first visit to a demo request and a booked time. The one form on the site is /demo.',
    insights: [
      {
        name: 'Visit → CTA → form → request → booking',
        query: funnel([ev('$pageview'), ev('Primary CTA Clicked'), ev('Demo Form Started'), ev('Demo Form Submitted'), ev('Demo Booking Started')]),
      },
      { name: 'Demo requests per week', query: trend([ev('Demo Form Submitted')], { interval: 'week', date: '-90d', display: 'ActionsBar' }) },
      { name: 'Demo requests by request type', query: trend([ev('Demo Form Submitted')], { breakdown: 'intent', display: 'ActionsBarValue', date: '-90d' }) },
      { name: 'Demo requests by monthly volume', query: trend([ev('Demo Form Submitted')], { breakdown: 'volume', display: 'ActionsBarValue', date: '-90d' }) },
      { name: 'Demo requests by role', query: trend([ev('Demo Form Submitted')], { breakdown: 'role', display: 'ActionsBarValue', date: '-90d' }) },
      { name: 'Which CTA brings people to the form', query: trend([ev('Primary CTA Clicked')], { breakdown: 'location', display: 'ActionsBarValue' }) },
      { name: 'Form started but not sent', query: funnel([ev('Demo Form Started'), ev('Demo Form Submitted')]) },
    ],
  },
  {
    name: 'Website · Campaigns',
    description: 'Paid and campaign traffic, and the demo requests it produces.',
    insights: [
      { name: 'Visits by campaign source', query: trend([ev('Landing Page Viewed')], { breakdown: 'utm_source', display: 'ActionsBarValue' }) },
      { name: 'Visits by campaign', query: trend([ev('Landing Page Viewed')], { breakdown: 'utm_campaign', display: 'ActionsBarValue' }) },
      { name: 'Google Ads clicks per day', query: trend([ev('Search Ad Clicked')]) },
      { name: 'Demo requests by campaign source', query: trend([ev('Demo Form Submitted')], { breakdown: 'utm_source', display: 'ActionsBarValue', date: '-90d' }) },
      { name: 'Demo requests by campaign', query: trend([ev('Demo Form Submitted')], { breakdown: 'utm_campaign', display: 'ActionsBarValue', date: '-90d' }) },
    ],
  },
  {
    name: 'Website · Content and products',
    description: 'Which products, solutions and articles get read, and what engineers do.',
    insights: [
      { name: 'Product page views', query: trend([ev('$pageview')], { breakdown: '$pathname', display: 'ActionsBarValue', filters: [prop('$pathname', '/products/', 'icontains')] }) },
      { name: 'Solution page views', query: trend([ev('$pageview')], { breakdown: '$pathname', display: 'ActionsBarValue', filters: [prop('$pathname', '/solutions/', 'icontains')] }) },
      { name: 'Blog article views', query: trend([ev('$pageview')], { breakdown: '$pathname', display: 'ActionsBarValue', filters: [prop('$pathname', '/blog/', 'icontains')] }) },
      { name: 'Baseline Standards hub views', query: trend([ev('$pageview')], { filters: [prop('$pathname', '/baseline-standards')] }) },
      { name: 'Pricing page views', query: trend([ev('$pageview')], { filters: [prop('$pathname', '/pricing')] }) },
      { name: 'Decision demo plays, by scenario', query: trend([ev('Decision Demo Interacted')], { breakdown: 'scenario', display: 'ActionsBarValue' }) },
      { name: 'Docs clicks, by place', query: trend([ev('Docs Link Clicked'), ev('API Documentation CTA Clicked')], { breakdown: 'location', display: 'ActionsBarValue' }) },
      { name: 'Sandbox page → sandbox request', query: funnel([ev('$pageview', { properties: [prop('$pathname', '/sandbox')] }), ev('Demo Form Submitted', { properties: [prop('intent', 'sandbox')] })]) },
      { name: 'Email link clicks', query: trend([ev('Contact Link Clicked')], { breakdown: 'location', display: 'ActionsBarValue' }) },
    ],
  },
  {
    name: 'Website · Quality',
    description: 'Speed and errors as visitors experience them.',
    insights: [
      { name: 'Largest contentful paint (p75, ms)', query: trend([ev('$web_vitals', { math: 'p75', math_property: '$web_vitals_LCP_value' })]) },
      { name: 'Cumulative layout shift (p75)', query: trend([ev('$web_vitals', { math: 'p75', math_property: '$web_vitals_CLS_value' })]) },
      { name: 'Interaction to next paint (p75, ms)', query: trend([ev('$web_vitals', { math: 'p75', math_property: '$web_vitals_INP_value' })]) },
      { name: 'Slowest pages by LCP (p75)', query: trend([ev('$web_vitals', { math: 'p75', math_property: '$web_vitals_LCP_value' })], { breakdown: '$pathname', display: 'ActionsBarValue' }) },
      { name: 'Browser errors per day', query: trend([ev('$exception')]) },
      { name: 'Rage clicks by page', query: trend([ev('$rageclick')], { breakdown: '$pathname', display: 'ActionsBarValue' }) },
    ],
  },
]

// ── Project settings ───────────────────────────────────────────────────────
const SITE = ['https://www.getfintegrity.com', 'https://getfintegrity.com']
const SETTINGS = {
  session_recording_opt_in: true,
  capture_console_log_opt_in: false,
  capture_performance_opt_in: true,
  autocapture_web_vitals_opt_in: true,
  autocapture_exceptions_opt_in: true,
  heatmaps_opt_in: true,
  recording_domains: SITE,
  app_urls: SITE,
}

async function main() {
  console.log(`PostHog project ${PROJECT} at ${HOST}${DRY ? ' (dry run)' : ''}`)

  try {
    await api('PATCH', `/api/environments/${PROJECT}/`, SETTINGS)
  } catch {
    await api('PATCH', `/api/projects/${PROJECT}/`, SETTINGS)
  }
  console.log('✓ Session replay, heatmaps, web vitals and exception capture switched on; site domains authorised')

  const existing = new Set((await api('GET', `/api/projects/${PROJECT}/dashboards/?limit=200`)).results?.map((d) => d.name) ?? [])
  for (const d of DASHBOARDS) {
    if (existing.has(d.name)) { console.log(`• ${d.name}: already there, skipped`); continue }
    const dash = await api('POST', `/api/projects/${PROJECT}/dashboards/`, { name: d.name, description: d.description, pinned: true })
    for (const i of d.insights) {
      await api('POST', `/api/projects/${PROJECT}/insights/`, { name: i.name, query: i.query, dashboards: [dash.id] })
    }
    console.log(`✓ ${d.name}: ${d.insights.length} reports`)
  }
  console.log(`\nOpen ${HOST}/project/${PROJECT}/dashboard to see them.`)
}

main().catch((e) => { console.error(e.message); process.exit(1) })
