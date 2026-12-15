/**
 * API samples for marketing pages, copied field for field from the published
 * Fintegrity API reference (API_DOCS_URL, OpenAPI 3.1 "Fintegrity API" 1.0.0,
 * fetched 14 December 2026). Field names, enum values, ids and timestamps come
 * from the docs' own examples; nothing here is invented.
 *
 * Deliberate omissions, listed in docs/rebuild/questions-home-products.md:
 *  - `legacy_decision` on transaction results: deprecated in the docs on
 *    2026-10-23 (removed 2027-04-30) and its values (ALLOW/HELD) break the
 *    site's decision-name rule.
 *  - Credentials: samples read them from environment variables; no secret,
 *    client id or full access token appears on the site.
 *
 * Name screening (`POST /v1/screenings`) returns `decision` as ALLOW / REVIEW /
 * BLOCK in the docs. Those values are shown as the docs show them and raised
 * as a question; the site's prose still uses Clear / Flagged / Held for review / Blocked.
 */
import type { DecisionCode } from '@/lib/site'

export const SANDBOX_HOST = 'https://api.staging.getfintegrity.com'

export const json = (v: unknown) => JSON.stringify(v, null, 2)

/* ── POST /oauth/token ──────────────────────────────────────────────── */
export const TOKEN_REQUEST = `curl ${SANDBOX_HOST}/oauth/token \\
  -u "$FINTEGRITY_CLIENT_ID:$FINTEGRITY_CLIENT_SECRET" \\
  -d grant_type=client_credentials`

export const TOKEN_RESPONSE = json({
  access_token: 'eyJhbGciOi…',
  token_type: 'Bearer',
  expires_in: 3600,
  scope: 'tm.transactions',
  environment: 'QA',
})

/* ── POST /v1/transactions ──────────────────────────────────────────── */
const CUSTOMER = {
  customer_id: '59615030-49260694',
  customer_name: 'Adaeze Okonkwo',
  customer_risk_level: 'Medium',
  customer_type: 'Retail',
  customer_tier: 'Tier 2',
}

interface TxScenario {
  key: string
  decision: DecisionCode
  tab: string
  /** One plain sentence about what happened. */
  note: string
  /** What the money does. */
  money: string
  request: Record<string, unknown>
  response: Record<string, unknown>
}

function envelope(tx: { tx_id: string; tx_date_time: string; amount: number; direction?: string }, counterparty: Record<string, string>) {
  return {
    source_format: 'Fintegrity (NGN)',
    transaction: {
      tx_id: tx.tx_id,
      tx_date_time: tx.tx_date_time,
      tx_direction: tx.direction ?? 'Outbound',
      tx_type: 'Transfer',
      tx_base_currency: 'NGN',
      tx_base_amount: tx.amount,
      tx_currency: 'NGN',
      tx_amount: tx.amount,
      tx_scheme: 'NIP',
    },
    customer: CUSTOMER,
    counterparty,
  }
}

/** Four NGN sandbox transactions, one per decision. Amounts are in naira (major units), as the docs specify. */
export const TX_SCENARIOS: TxScenario[] = [
  {
    key: 'clear',
    decision: 'CLEAR',
    tab: 'Routine transfer',
    note: 'No rule fired. The screening is still recorded before the answer returns.',
    money: 'The money moves.',
    request: envelope(
      { tx_id: '4191-5238-7462-0110', tx_date_time: '2026-01-14T11:09:02Z', amount: 250000 },
      { counterparty_id: '31884520-11902231', counterparty_name: 'Ibrahim Musa', counterparty_country: 'NG' },
    ),
    response: {
      screening_id: 'e0a4c7b2-6d19-4f5e-8b3c-71d2f9a0c4e8',
      tx_id: '4191-5238-7462-0110',
      environment: 'QA',
      mode: 'REALTIME',
      source_format: 'Fintegrity (NGN)',
      stream: 'NGN',
      decision: 'CLEAR',
      system_action: 'COMPLETE',
      action: null,
      risk_score: 9,
      alerts: [],
      monitored: [],
      edd_required: false,
      case_id: null,
      warnings: [],
      config_version: 3,
      screened_at: '2026-01-14T11:09:02.661Z',
      latency_ms: 12,
    },
  },
  {
    key: 'flagged',
    decision: 'FLAGGED',
    tab: 'Unusual amount',
    note: 'A behavioural rule fired. The payment completes and an alert waits for review.',
    money: 'The money moves. A review is queued.',
    request: envelope(
      { tx_id: '4191-5238-7462-0111', tx_date_time: '2026-01-14T11:12:40Z', amount: 1850000 },
      { counterparty_id: '56808483-34731279', counterparty_name: 'Chukwuemeka Eze Ventures Ltd', counterparty_country: 'NG' },
    ),
    response: {
      screening_id: 'c4d81e2f-0b7a-4f3c-a6e9-2d5b8c1f7e90',
      tx_id: '4191-5238-7462-0111',
      environment: 'QA',
      mode: 'REALTIME',
      source_format: 'Fintegrity (NGN)',
      stream: 'NGN',
      decision: 'FLAGGED',
      system_action: 'COMPLETE',
      action: 'Flagged',
      risk_score: 41,
      alerts: [
        {
          alert_id: '1e6f3b9a-7c2d-4e85-b0a1-9f4c2d7e8b36',
          alert_reference: 'ALT-20260114-K2M8QD',
          rule_code: 'HVO',
          rule_name: 'High Value Outlier',
          typology: 'Behavioural',
          action: 'Flagged',
          decision: 'FLAGGED',
          segment: 'Medium Risk',
          edd_required: false,
        },
      ],
      monitored: [],
      edd_required: false,
      case_id: null,
      warnings: [],
      config_version: 3,
      screened_at: '2026-01-14T11:12:40.912Z',
      latency_ms: 21,
    },
  },
  {
    key: 'held',
    decision: 'HELD_FOR_REVIEW',
    tab: 'Structuring pattern',
    note: 'A structuring rule fired. The funds wait until an analyst clears the alert.',
    money: 'The money waits for a person.',
    request: envelope(
      { tx_id: '4191-5238-7462-0109', tx_date_time: '2026-01-14T11:07:31Z', amount: 4950000 },
      { counterparty_id: '56808483-34731279', counterparty_name: 'Chukwuemeka Eze Ventures Ltd', counterparty_country: 'NG' },
    ),
    response: {
      screening_id: '3f1c9a7e-5b2d-4c8f-9e61-0a7d2b4c8e13',
      tx_id: '4191-5238-7462-0109',
      environment: 'QA',
      mode: 'REALTIME',
      source_format: 'Fintegrity (NGN)',
      stream: 'NGN',
      decision: 'HELD_FOR_REVIEW',
      system_action: 'HOLD_UNTIL_CLEARED',
      action: 'Held for Review',
      risk_score: 72,
      alerts: [
        {
          alert_id: '9b7e2c41-6d3a-4f1e-8c5b-2a9d0e7f4b16',
          alert_reference: 'ALT-20260114-7Q4ZK2',
          rule_code: 'STR-OUT',
          rule_name: 'Structuring - Outbound',
          typology: 'Structuring',
          action: 'Held for Review',
          decision: 'HELD_FOR_REVIEW',
          segment: 'Medium Risk',
          edd_required: false,
        },
      ],
      monitored: [{ rule_code: 'HVO', rule_name: 'High Value Outlier', segment: 'All Transactions' }],
      edd_required: false,
      case_id: null,
      warnings: [],
      config_version: 3,
      screened_at: '2026-01-14T11:07:31.204Z',
      latency_ms: 18,
    },
  },
  {
    key: 'blocked',
    decision: 'BLOCKED',
    tab: 'Prohibited country',
    note: 'The counterparty sits in a prohibited country. A hard stop that is never released automatically.',
    money: 'The money stops.',
    request: envelope(
      { tx_id: '4191-5238-7462-0112', tx_date_time: '2026-01-14T11:15:00Z', amount: 980000 },
      { counterparty_id: 'CP-IR-0091', counterparty_name: 'Pars Trading Co.', counterparty_country: 'IR' },
    ),
    response: {
      screening_id: '5b9d2f71-3e0c-4a8b-9c64-e1f7a3d0b582',
      tx_id: '4191-5238-7462-0112',
      environment: 'QA',
      mode: 'REALTIME',
      source_format: 'Fintegrity (NGN)',
      stream: 'NGN',
      decision: 'BLOCKED',
      system_action: 'REJECT',
      action: 'Blocked',
      risk_score: 96,
      alerts: [
        {
          alert_id: '8c3a1d0e-5f27-4b9e-a6d4-0e2b7c9f1a53',
          alert_reference: 'ALT-20260114-P7T3XW',
          rule_code: 'PCOU',
          rule_name: 'Prohibited Country',
          typology: 'Geography',
          action: 'Blocked',
          decision: 'BLOCKED',
          segment: 'All Transactions',
          edd_required: false,
        },
      ],
      monitored: [],
      edd_required: false,
      case_id: null,
      warnings: [],
      config_version: 3,
      screened_at: '2026-01-14T11:15:00.207Z',
      latency_ms: 19,
    },
  },
]

const HELD = TX_SCENARIOS[2]

/** The docs' own curl sample for POST /v1/transactions. */
export const TX_REQUEST_CURL = `curl ${SANDBOX_HOST}/v1/transactions \\
  -H "Authorization: Bearer $ACCESS_TOKEN" \\
  -H "Content-Type: application/json" \\
  -H "Idempotency-Key: 4191-5238-7462-0109" \\
  -d '${json(HELD.request).replace(/\n/g, '\n  ')}'`

export const TX_REQUEST_JSON = json(HELD.request)
export const TX_RESPONSE_HELD = json(HELD.response)

/** decision → system_action, as the "Handle decisions" guide states it. */
export const DECISION_ACTIONS: { decision: DecisionCode; action: string; you: string; us: string }[] = [
  { decision: 'CLEAR', action: 'COMPLETE', you: 'Complete the payment.', us: 'Nothing to review. Any Monitor / Log only hits are recorded.' },
  { decision: 'FLAGGED', action: 'COMPLETE', you: 'Complete the payment.', us: 'Alerts are raised and reviewed after the fact.' },
  { decision: 'HELD_FOR_REVIEW', action: 'HOLD_UNTIL_CLEARED', you: 'Hold the funds. Do not complete, do not reverse.', us: 'Alerts go to your analysts. A webhook tells you when they decide.' },
  { decision: 'BLOCKED', action: 'REJECT', you: 'Decline the payment. Never release it automatically.', us: 'Alerts are raised for your compliance team.' },
]

/* ── POST /v1/verifications ─────────────────────────────────────────── */
export const VERIFY_REQUEST = json({
  type: 'NIN',
  country: 'NG',
  reference: 'client-ref-00123',
  subject: { id_number: '12345678901', first_name: 'Ada', last_name: 'Okafor', date_of_birth: '1990-01-21' },
  consent: { obtained: true, obtained_at: '2026-12-01T10:15:00Z' },
})

export const VERIFY_RESPONSE = json({
  id: '0c4f6f0e-6a55-4d38-9d1e-2f0f8a2b9c11',
  reference: 'client-ref-00123',
  type: 'NIN',
  country: 'NG',
  environment: 'QA',
  status: 'VERIFIED',
  match: { first_name: true, last_name: true, date_of_birth: true },
  data: {
    first_name: 'ADA',
    middle_name: 'N',
    last_name: 'OKAFOR',
    date_of_birth: '1990-01-21',
    gender: 'F',
    phone: '0703****002',
  },
  error: null,
  created_at: '2026-12-01T10:15:01Z',
  completed_at: '2026-12-01T10:15:03Z',
})

/* ── POST /v1/screenings ────────────────────────────────────────────── */
export const SCREEN_REQUEST = json({
  name: 'Viktor Petrov',
  entity_type: 'individual',
  date_of_birth: '1971-03-02',
  nationality: 'RU',
  reference: 'onb-00123',
})

export const SCREEN_RESPONSE = json({
  id: '5b1f3c2e-8a44-4f0e-9b7d-1c2d3e4f5a6b',
  reference: 'onb-00123',
  environment: 'PROD',
  name: 'Viktor Petrov',
  entity_type: 'individual',
  date_of_birth: '1971-03-02',
  country: null,
  nationality: 'RU',
  threshold: 60,
  match_status: 'MATCH',
  match_score: 96,
  decision: 'BLOCK',
  reasons: ['Sanctions match: "Viktor Petrov" on OFAC_SDN (country: RU) — score 96/100', 'SANCTIONS_MATCH'],
  matches: [{ list_entry: 'Viktor Petrov', list_type: 'SANCTIONS', list_name: 'OFAC SDN', entry_country: 'RU', match_score: 96 }],
  created_at: '2026-12-01T10:15:01Z',
})

/** Endpoints listed in the published API reference. */
export const ENDPOINTS: { method: string; path: string; what: string }[] = [
  { method: 'POST', path: '/oauth/token', what: 'Get a one-hour access token' },
  { method: 'POST', path: '/v1/transactions', what: 'Screen a transaction before it settles' },
  { method: 'POST', path: '/v1/transactions/batch', what: 'Screen up to 500 settled transactions' },
  { method: 'GET', path: '/v1/transactions/{tx_id}', what: 'Retrieve a screening result' },
  { method: 'GET', path: '/v1/alerts/{alert_id}', what: 'Retrieve an alert and its review state' },
  { method: 'GET', path: '/v1/cases/{case_id}', what: 'Retrieve a case' },
  { method: 'GET', path: '/v1/rules', what: 'List active rules and their required fields' },
  { method: 'GET', path: '/v1/data-dictionary', what: 'The canonical fields of the envelope' },
  { method: 'POST', path: '/v1/screenings', what: 'Screen a person or business by name' },
  { method: 'POST', path: '/v1/verifications', what: 'Verify a NIN, BVN or CAC registration' },
  { method: 'POST', path: '/v1/webhooks/subscriptions', what: 'Subscribe to decisions, alerts and cases' },
]
