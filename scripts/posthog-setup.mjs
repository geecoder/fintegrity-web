#!/usr/bin/env node
/**
 * Builds the Fintegrity website analytics in PostHog: project settings (session replay,
 * heatmaps, web vitals, exceptions, authorised domains) and seven dashboards of reports.
 *
 * Run it yourself, with your own personal API key. Never commit the key or paste it anywhere.
 *
 *   POSTHOG_PERSONAL_API_KEY=phx_… node scripts/posthog-setup.mjs            # build everything
 *   POSTHOG_PERSONAL_API_KEY=phx_… CHECK_ONLY=1 node scripts/posthog-setup.mjs   # run every report, create nothing
 *
 * Key scopes needed: project:write, dashboard:write, insight:write, query:read.
 * Optional: POSTHOG_PROJECT_ID (default 402001), POSTHOG_HOST (default https://eu.posthog.com).
 *
 * Safe to run again: a dashboard that already exists by name is skipped. Nothing is ever
 * edited or deleted. Each report is test-run first; one that fails is reported and skipped,
 * and the rest carry on.
 */

const KEY = process.env.POSTHOG_PERSONAL_API_KEY
const PROJECT = process.env.POSTHOG_PROJECT_ID || '402001'
const HOST = (process.env.POSTHOG_HOST || 'https://eu.posthog.com').replace(/\/$/, '')
const CHECK_ONLY = process.env.CHECK_ONLY === '1'
const DRY = process.env.DRY_RUN === '1'

if (!KEY && !DRY) {
  console.error('Set POSTHOG_PERSONAL_API_KEY (a phx_ personal key). See the header of this file.')
  process.exit(1)
}

async function api(method, path, body) {
  if (DRY) return { id: 0, results: [] }
  const res = await fetch(`${HOST}${path}`, {
    method,
    headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  })
  const text = await res.text()
  if (!res.ok) throw new Error(`${res.status}: ${text.replace(/phx_[A-Za-z0-9]+/g, 'phx_…').slice(0, 300)}`)
  return text ? JSON.parse(text) : {}
}

// ── Query builders ─────────────────────────────────────────────────────────
const range = (d = '-30d') => ({ date_from: d })
const ev = (event, extra = {}) => ({ kind: 'EventsNode', event, name: event, ...extra })
const p = (key, value, operator = 'exact') => ({ key, value, operator, type: 'event' })
const viz = (source) => ({ kind: 'InsightVizNode', source })
const DEMO = 'Demo Form Submitted'

const trend = (series, o = {}) => viz({
  kind: 'TrendsQuery',
  series,
  interval: o.interval ?? 'day',
  dateRange: range(o.date),
  trendsFilter: { display: o.display ?? 'ActionsLineGraph', ...(o.formula ? { formula: o.formula } : {}), ...(o.percent ? { aggregationAxisFormat: 'percentage' } : {}) },
  ...(o.breakdown ? { breakdownFilter: { breakdown: o.breakdown, breakdown_type: o.breakdownType ?? 'event', breakdown_limit: o.limit ?? 15 } } : {}),
  ...(o.filters ? { properties: o.filters } : {}),
  ...(o.compare ? { compareFilter: { compare: true } } : {}),
  filterTestAccounts: true,
})

const funnel = (steps, o = {}) => viz({
  kind: 'FunnelsQuery',
  series: steps,
  dateRange: range(o.date ?? '-90d'),
  funnelsFilter: {
    funnelWindowInterval: o.windowDays ?? 14,
    funnelWindowIntervalUnit: 'day',
    funnelVizType: o.vizType ?? 'steps',
    ...(o.order ? { funnelOrderType: o.order } : {}),
  },
  ...(o.breakdown ? { breakdownFilter: { breakdown: o.breakdown, breakdown_type: 'event', breakdown_limit: 10 } } : {}),
  filterTestAccounts: true,
})

const retention = (o = {}) => viz({
  kind: 'RetentionQuery',
  dateRange: range(o.date ?? '-8w'),
  retentionFilter: {
    period: 'Week',
    totalIntervals: 8,
    retentionType: 'retention_first_time',
    targetEntity: { id: '$pageview', type: 'events', name: '$pageview' },
    returningEntity: { id: o.returning ?? '$pageview', type: 'events', name: o.returning ?? '$pageview' },
  },
  filterTestAccounts: true,
})

const paths = (o = {}) => viz({
  kind: 'PathsQuery',
  dateRange: range(o.date ?? '-30d'),
  pathsFilter: {
    includeEventTypes: ['$pageview'],
    ...(o.start ? { startPoint: o.start } : {}),
    ...(o.end ? { endPoint: o.end } : {}),
    stepLimit: o.steps ?? 5,
    edgeLimit: 50,
  },
  filterTestAccounts: true,
})

const sql = (query) => ({ kind: 'DataVisualizationNode', source: { kind: 'HogQLQuery', query } })

// ── Dashboards ─────────────────────────────────────────────────────────────
const DASHBOARDS = [
  {
    name: 'Website · 1. Overview',
    description: 'Headline traffic for getfintegrity.com. Visitors are anonymous; only those who accept analytics cookies are counted.',
    insights: [
      { name: 'Unique visitors per day (vs previous period)', query: trend([ev('$pageview', { math: 'dau' })], { compare: true }) },
      { name: 'Visitors per week', query: trend([ev('$pageview', { math: 'dau' })], { interval: 'week', date: '-90d', display: 'ActionsBar' }) },
      { name: 'Sessions per day', query: trend([ev('$pageview', { math: 'unique_session' })]) },
      { name: 'Page views per day', query: trend([ev('$pageview')]) },
      { name: 'Pages per session', query: trend([ev('$pageview'), ev('$pageview', { math: 'unique_session' })], { formula: 'A / B' }) },
      { name: 'Top pages', query: trend([ev('$pageview')], { breakdown: '$pathname', display: 'ActionsTable', limit: 25 }) },
      { name: 'Entry pages (first page of a visit)', query: trend([ev('Landing Page Viewed')], { breakdown: 'page', display: 'ActionsTable', limit: 25 }) },
      { name: 'Traffic sources (referring site)', query: trend([ev('$pageview', { math: 'unique_session' })], { breakdown: '$referring_domain', display: 'ActionsBarValue' }) },
      { name: 'Countries', query: trend([ev('$pageview', { math: 'dau' })], { breakdown: '$geoip_country_name', display: 'WorldMap' }) },
      { name: 'Nigerian cities', query: trend([ev('$pageview', { math: 'dau' })], { breakdown: '$geoip_city_name', display: 'ActionsBarValue', filters: [p('$geoip_country_code', 'NG')] }) },
      { name: 'Device type', query: trend([ev('$pageview', { math: 'dau' })], { breakdown: '$device_type', display: 'ActionsPie' }) },
      { name: 'Browser', query: trend([ev('$pageview', { math: 'dau' })], { breakdown: '$browser', display: 'ActionsPie' }) },
      { name: 'Returning visitors (weekly retention)', query: retention() },
    ],
  },
  {
    name: 'Website · 2. Demo funnel',
    description: 'From first visit to a demo request and a booked time. /demo is the one form on the site; every request type goes through it.',
    insights: [
      { name: 'Visit → CTA → form → request → booking', query: funnel([ev('$pageview'), ev('Primary CTA Clicked'), ev('Demo Form Started'), ev(DEMO), ev('Demo Booking Started')]) },
      { name: 'Demo page → request sent', query: funnel([ev('$pageview', { properties: [p('$pathname', '/demo')] }), ev('Demo Form Started'), ev(DEMO)]) },
      { name: 'Form started but not sent (drop-off)', query: funnel([ev('Demo Form Started'), ev(DEMO)]) },
      { name: 'Request → booking opened', query: funnel([ev(DEMO), ev('Demo Booking Started')], { windowDays: 3 }) },
      { name: 'Time from first visit to request', query: funnel([ev('$pageview'), ev(DEMO)], { vizType: 'time_to_convert' }) },
      { name: 'Visit-to-request conversion over time', query: funnel([ev('$pageview'), ev(DEMO)], { vizType: 'trends' }) },
      { name: 'Demo requests per week', query: trend([ev(DEMO)], { interval: 'week', date: '-180d', display: 'ActionsBar' }) },
      { name: 'Demo requests, total this period', query: trend([ev(DEMO)], { display: 'BoldNumber', compare: true }) },
      { name: 'Requests by type (walkthrough, quote, security, partner, sandbox, coverage)', query: trend([ev(DEMO)], { breakdown: 'intent', display: 'ActionsPie', date: '-90d' }) },
      { name: 'Requests by monthly volume', query: trend([ev(DEMO)], { breakdown: 'volume', display: 'ActionsBarValue', date: '-90d' }) },
      { name: 'Requests by role', query: trend([ev(DEMO)], { breakdown: 'role', display: 'ActionsBarValue', date: '-90d' }) },
      { name: 'Which button brought people to the form', query: trend([ev('Primary CTA Clicked')], { breakdown: 'location', display: 'ActionsTable', limit: 30 }) },
      { name: 'Requests that reached HubSpot', query: trend([ev(DEMO)], { breakdown: 'crm_mode', display: 'ActionsBarValue', date: '-90d' }) },
      { name: 'Pages viewed before a demo request', query: paths({ end: '/demo', steps: 6 }) },
    ],
  },
  {
    name: 'Website · 3. Campaigns and attribution',
    description: 'Paid and campaign traffic, and the demo requests it produces. UTM tags and gclid are carried through the visit.',
    insights: [
      { name: 'Visits by source (utm_source)', query: trend([ev('Landing Page Viewed')], { breakdown: 'utm_source', display: 'ActionsBarValue' }) },
      { name: 'Visits by medium (utm_medium)', query: trend([ev('Landing Page Viewed')], { breakdown: 'utm_medium', display: 'ActionsPie' }) },
      { name: 'Visits by campaign (utm_campaign)', query: trend([ev('Landing Page Viewed')], { breakdown: 'utm_campaign', display: 'ActionsTable' }) },
      { name: 'Google Ads clicks per day', query: trend([ev('Search Ad Clicked')]) },
      { name: 'Google Ads click → demo request', query: funnel([ev('Search Ad Clicked'), ev(DEMO)], { windowDays: 30 }) },
      { name: 'Demo requests by source', query: trend([ev(DEMO)], { breakdown: 'utm_source', display: 'ActionsBarValue', date: '-90d' }) },
      { name: 'Demo requests by campaign', query: trend([ev(DEMO)], { breakdown: 'utm_campaign', display: 'ActionsTable', date: '-90d' }) },
      { name: 'Visit → request conversion by source', query: funnel([ev('Landing Page Viewed'), ev(DEMO)], { breakdown: 'utm_source' }) },
      { name: 'Demo requests by referring site', query: trend([ev(DEMO)], { breakdown: '$referring_domain', display: 'ActionsBarValue', date: '-90d' }) },
    ],
  },
  {
    name: 'Website · 4. Products and solutions',
    description: 'Which products and business types people look at, and whether that leads to a request.',
    insights: [
      { name: 'Product page views', query: trend([ev('$pageview')], { breakdown: '$pathname', display: 'ActionsBarValue', filters: [p('$pathname', '/products/', 'icontains')] }) },
      { name: 'Solution page views', query: trend([ev('$pageview')], { breakdown: '$pathname', display: 'ActionsBarValue', filters: [p('$pathname', '/solutions/', 'icontains')] }) },
      { name: 'Product page → demo request', query: funnel([ev('$pageview', { properties: [p('$pathname', '/products/', 'icontains')] }), ev(DEMO)]) },
      { name: 'Solution page → demo request', query: funnel([ev('$pageview', { properties: [p('$pathname', '/solutions/', 'icontains')] }), ev(DEMO)]) },
      { name: 'Pricing page → quote request', query: funnel([ev('$pageview', { properties: [p('$pathname', '/pricing')] }), ev(DEMO, { properties: [p('intent', 'quote')] })]) },
      { name: 'Security page → security pack request', query: funnel([ev('$pageview', { properties: [p('$pathname', '/security')] }), ev(DEMO, { properties: [p('intent', 'security')] })]) },
      { name: 'Founding Partners page → partner request', query: funnel([ev('$pageview', { properties: [p('$pathname', '/founding-partners')] }), ev(DEMO, { properties: [p('intent', 'partner')] })]) },
      { name: 'Verification page → coverage request', query: funnel([ev('$pageview', { properties: [p('$pathname', '/products/verification')] }), ev(DEMO, { properties: [p('intent', 'coverage')] })]) },
      { name: 'Decision demo plays, by scenario', query: trend([ev('Decision Demo Interacted')], { breakdown: 'scenario', display: 'ActionsBarValue' }) },
      { name: 'Decision demo → demo request', query: funnel([ev('Decision Demo Interacted'), ev(DEMO)]) },
      { name: 'Where visitors go after a product page', query: paths({ start: '/products/transaction-monitoring', steps: 4 }) },
    ],
  },
  {
    name: 'Website · 5. Content and engineers',
    description: 'The blog, the Baseline Standards hub, and the developer journey to the sandbox.',
    insights: [
      { name: 'Blog article views', query: trend([ev('$pageview')], { breakdown: '$pathname', display: 'ActionsTable', limit: 30, filters: [p('$pathname', '/blog/', 'icontains')] }) },
      { name: 'Blog readers per week', query: trend([ev('$pageview', { math: 'dau', properties: [p('$pathname', '/blog', 'icontains')] })], { interval: 'week', date: '-180d', display: 'ActionsBar' }) },
      { name: 'Baseline Standards hub visitors', query: trend([ev('$pageview', { math: 'dau', properties: [p('$pathname', '/baseline-standards')] })]) },
      { name: 'Blog → demo request', query: funnel([ev('$pageview', { properties: [p('$pathname', '/blog/', 'icontains')] }), ev(DEMO)], { windowDays: 30 }) },
      { name: 'Average scroll depth by page (%)', query: trend([ev('$pageleave', { math: 'avg', math_property: '$prev_pageview_max_scroll_percentage' })], { breakdown: '$pathname', display: 'ActionsTable', limit: 25 }) },
      { name: 'Average time on page (seconds)', query: trend([ev('$pageleave', { math: 'avg', math_property: '$prev_pageview_duration' })], { breakdown: '$pathname', display: 'ActionsTable', limit: 25 }) },
      { name: 'Docs clicks, by place', query: trend([ev('Docs Link Clicked'), ev('API Documentation CTA Clicked')], { breakdown: 'location', display: 'ActionsBarValue' }) },
      { name: 'Sandbox page → sandbox request', query: funnel([ev('$pageview', { properties: [p('$pathname', '/sandbox')] }), ev(DEMO, { properties: [p('intent', 'sandbox')] })]) },
      { name: 'Email link clicks, by place', query: trend([ev('Contact Link Clicked')], { breakdown: 'location', display: 'ActionsBarValue' }) },
      { name: 'Outbound link clicks', query: trend([ev('Outbound Link Clicked')], { breakdown: 'location', display: 'ActionsBarValue' }) },
    ],
  },
  {
    name: 'Website · 6. Experience and quality',
    description: 'Speed, errors and frustration, as visitors experience them. Watch the recordings linked from rage clicks.',
    insights: [
      { name: 'Largest contentful paint, p75 (ms)', query: trend([ev('$web_vitals', { math: 'p75', math_property: '$web_vitals_LCP_value' })]) },
      { name: 'Interaction to next paint, p75 (ms)', query: trend([ev('$web_vitals', { math: 'p75', math_property: '$web_vitals_INP_value' })]) },
      { name: 'Cumulative layout shift, p75', query: trend([ev('$web_vitals', { math: 'p75', math_property: '$web_vitals_CLS_value' })]) },
      { name: 'First contentful paint, p75 (ms)', query: trend([ev('$web_vitals', { math: 'p75', math_property: '$web_vitals_FCP_value' })]) },
      { name: 'Slowest pages by LCP, p75 (ms)', query: trend([ev('$web_vitals', { math: 'p75', math_property: '$web_vitals_LCP_value' })], { breakdown: '$pathname', display: 'ActionsTable', limit: 25 }) },
      { name: 'LCP on mobile vs desktop, p75 (ms)', query: trend([ev('$web_vitals', { math: 'p75', math_property: '$web_vitals_LCP_value' })], { breakdown: '$device_type' }) },
      { name: 'Browser errors per day', query: trend([ev('$exception')]) },
      { name: 'Errors by type', query: trend([ev('$exception')], { breakdown: '$exception_type', display: 'ActionsTable' }) },
      { name: 'Rage clicks by page', query: trend([ev('$rageclick')], { breakdown: '$pathname', display: 'ActionsTable' }) },
      { name: 'Dead clicks by page', query: trend([ev('$dead_click')], { breakdown: '$pathname', display: 'ActionsTable' }) },
    ],
  },
  {
    name: 'Website · 7. Weekly summary',
    description: 'One screen for the Monday check-in.',
    insights: [
      { name: 'Visitors this week', query: trend([ev('$pageview', { math: 'dau' })], { date: '-7d', display: 'BoldNumber', compare: true }) },
      { name: 'Demo requests this week', query: trend([ev(DEMO)], { date: '-7d', display: 'BoldNumber', compare: true }) },
      { name: 'Bookings opened this week', query: trend([ev('Demo Booking Started')], { date: '-7d', display: 'BoldNumber', compare: true }) },
      { name: 'Visit → request conversion this week', query: funnel([ev('$pageview'), ev(DEMO)], { date: '-7d' }) },
      {
        name: 'Last 50 demo requests (type, volume, role, source; no names)',
        query: sql(`SELECT timestamp, properties.intent AS type, properties.volume AS volume, properties.role AS role,
  coalesce(properties.utm_source, properties.$referring_domain, 'direct') AS source
FROM events WHERE event = '${DEMO}' ORDER BY timestamp DESC LIMIT 50`),
      },
      {
        name: 'Top pages this week',
        query: sql(`SELECT properties.$pathname AS page, count() AS views, count(DISTINCT person_id) AS visitors
FROM events WHERE event = '$pageview' AND timestamp > now() - INTERVAL 7 DAY
GROUP BY page ORDER BY views DESC LIMIT 20`),
      },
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

async function check(i) {
  const q = i.query.kind === 'InsightVizNode' ? i.query.source : i.query.source ?? i.query
  await api('POST', `/api/projects/${PROJECT}/query/`, { query: q })
}

async function main() {
  console.log(`PostHog project ${PROJECT} at ${HOST}${CHECK_ONLY ? ' (check only: nothing is created)' : ''}${DRY ? ' (dry run)' : ''}`)
  const total = DASHBOARDS.reduce((n, d) => n + d.insights.length, 0)
  console.log(`${DASHBOARDS.length} dashboards, ${total} reports\n`)

  // 1. Test-run every report first.
  const bad = new Set()
  for (const d of DASHBOARDS) for (const i of d.insights) {
    try { await check(i) } catch (e) { bad.add(i); console.log(`✗ ${d.name} › ${i.name}: ${e.message}`) }
  }
  console.log(bad.size ? `\n${bad.size} report(s) failed the test run and will be skipped.\n` : '✓ Every report ran\n')
  if (CHECK_ONLY || DRY) return

  // 2. Project settings.
  try {
    try { await api('PATCH', `/api/environments/${PROJECT}/`, SETTINGS) } catch { await api('PATCH', `/api/projects/${PROJECT}/`, SETTINGS) }
    console.log('✓ Session replay, heatmaps, web vitals and exception capture on; site domains authorised')
  } catch (e) {
    console.log(`✗ Project settings: ${e.message}. Switch them on in PostHog → Settings instead.`)
  }

  // 3. Dashboards.
  const existing = new Set((await api('GET', `/api/projects/${PROJECT}/dashboards/?limit=500`)).results?.filter((d) => !d.deleted).map((d) => d.name) ?? [])
  for (const d of DASHBOARDS) {
    if (existing.has(d.name)) { console.log(`• ${d.name}: already there, skipped`); continue }
    const dash = await api('POST', `/api/projects/${PROJECT}/dashboards/`, { name: d.name, description: d.description, pinned: true })
    let made = 0
    for (const i of d.insights) {
      if (bad.has(i)) continue
      try { await api('POST', `/api/projects/${PROJECT}/insights/`, { name: i.name, query: i.query, dashboards: [dash.id], saved: true }); made++ }
      catch (e) { console.log(`  ✗ ${i.name}: ${e.message}`) }
    }
    console.log(`✓ ${d.name}: ${made} of ${d.insights.length} reports`)
  }
  console.log(`\nOpen ${HOST}/project/${PROJECT}/dashboard`)
}

main().catch((e) => { console.error(e.message); process.exit(1) })
