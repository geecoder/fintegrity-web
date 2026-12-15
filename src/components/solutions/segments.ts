import type { DecisionCode, SegmentKey } from '@/lib/site'

/**
 * Segment copy for /solutions and /solutions/[segment]. The failure patterns
 * and rules are carried over from the 2026 ModelSwitcher, now rendered on the
 * server. The unverified stat tiles (latency, filing windows) were dropped.
 * Portal rows are fictional and only ever shown inside BrowserFrame.
 */

export interface Rule { name: string; note: string }
export interface Reading { href: string; title: string; kind: 'Baseline Ready' | 'Guide' }
export interface QueueRow { ref: string; customer: string; amount: string; rule: string; state: DecisionCode; age: string }

export interface SegmentCopy {
  key: SegmentKey
  /** Short name for lists. */
  short: string
  /** Who this page is for, in the audience's words. */
  audience: string
  metaTitle: string
  metaDescription: string
  headline: string
  headlineEm: string
  lede: string
  risks: [string, string, string]
  riskNotes: [string, string, string]
  rules: [Rule, Rule, Rule]
  portal: { title: string; filter: string; rows: QueueRow[] }
  reading: [Reading, Reading]
}

export const SEGMENT_COPY: SegmentCopy[] = [
  {
    key: 'digital-wallets',
    short: 'Digital wallets',
    audience: 'Digital wallets and super apps',
    metaTitle: 'AML Monitoring for Digital Wallets in Nigeria',
    metaDescription: 'Mule accounts, bursts under static limits and KYC tiers never enforced: the rules Fintegrity runs for wallets before money moves.',
    headline: 'High volume, ',
    headlineEm: 'high fraud exposure.',
    lede: 'Mule networks move fast. Your limits are static; the abuse is not.',
    risks: ['Mule accounts opened at scale', 'Small transfer bursts under static limits', 'KYC tiers collected, never enforced'],
    riskNotes: [
      'Fresh accounts are opened in batches, funded once and used to pass money on before anyone looks.',
      'Each transfer stays under the limit. The pattern only shows when you count them together.',
      'The tier is on the customer record, but the payment path never reads it.',
    ],
    rules: [
      { name: 'New account, burst in 24 hours', note: 'Bursts on fresh accounts' },
      { name: 'Tier limit exceeded', note: 'Hard stop at the decision layer' },
      { name: 'Money in and straight out', note: 'In and swept out in minutes' },
    ],
    portal: {
      title: 'Alert queue',
      filter: 'Wallet · last 24 hours',
      rows: [
        { ref: 'TXN-48213', customer: 'Customer ending 7714', amount: '₦49,500', rule: 'New account, burst in 24 hours', state: 'HELD_FOR_REVIEW', age: '2 min' },
        { ref: 'TXN-48207', customer: 'Customer ending 0392', amount: '₦310,000', rule: 'Tier limit exceeded', state: 'BLOCKED', age: '6 min' },
        { ref: 'TXN-48199', customer: 'Customer ending 5521', amount: '₦18,000', rule: 'Money in and straight out', state: 'FLAGGED', age: '11 min' },
        { ref: 'TXN-48188', customer: 'Customer ending 2046', amount: '₦7,250', rule: 'No rule fired', state: 'CLEAR', age: '14 min' },
      ],
    },
    reading: [
      { href: '/blog/kyc-collected-vs-kyc-enforced', title: 'KYC collected vs KYC enforced: wiring customer risk into every decision', kind: 'Baseline Ready' },
      { href: '/blog/transaction-monitoring-rules-digital-wallets', title: 'Transaction-monitoring rules every digital wallet should consider', kind: 'Guide' },
    ],
  },
  {
    key: 'fintechs',
    short: 'Fintechs',
    audience: 'Fintechs and digital banks',
    metaTitle: 'AML and Customer Risk for Nigerian Fintechs',
    metaDescription: 'One customer, many products. How Fintegrity keeps one risk state per customer across products and checks every payment against it.',
    headline: 'Multi-product risk, ',
    headlineEm: 'one customer.',
    lede: 'One customer, many products. Risk has to travel with them.',
    risks: ['Risk siloed per product line', 'Onboarding fraud resurfacing later', 'Inconsistent thresholds across teams'],
    riskNotes: [
      'The savings product knows something the transfers product does not, and neither tells the other.',
      'A weak onboarding check is forgotten until the account starts moving money months later.',
      'Two teams tune the same rule differently, and nobody can say which version applied.',
    ],
    rules: [
      { name: 'Unusual for the last 90 days', note: 'Measured against a 90-day baseline' },
      { name: 'Blocked customer, hard stop', note: 'Blocked state stops before rules run' },
      { name: 'Concentration on one counterparty', note: 'Flags concentration across products' },
    ],
    portal: {
      title: 'Customer record',
      filter: 'All products · one risk state',
      rows: [
        { ref: 'Savings', customer: 'Customer ending 4408', amount: '₦1,200,000', rule: 'Unusual for the last 90 days', state: 'FLAGGED', age: '1 h' },
        { ref: 'Transfers', customer: 'Customer ending 4408', amount: '₦850,000', rule: 'Concentration on one counterparty', state: 'HELD_FOR_REVIEW', age: '1 h' },
        { ref: 'Cards', customer: 'Customer ending 4408', amount: '₦42,000', rule: 'No rule fired', state: 'CLEAR', age: '3 h' },
        { ref: 'Loans', customer: 'Customer ending 4408', amount: '₦0', rule: 'Blocked customer, hard stop', state: 'BLOCKED', age: '3 h' },
      ],
    },
    reading: [
      { href: '/blog/inside-fintegrity-one-customer-onboarding-to-report', title: 'Inside Fintegrity: one customer, from onboarding to report', kind: 'Baseline Ready' },
      { href: '/blog/real-time-vs-batch-transaction-monitoring', title: 'Real-time vs batch transaction monitoring: what “near real time” means in practice', kind: 'Baseline Ready' },
    ],
  },
  {
    key: 'payment-service-providers',
    short: 'Payment service providers',
    audience: 'PSPs and processors',
    metaTitle: 'Merchant Risk and AML Monitoring for PSPs',
    metaDescription: 'Sub-merchant abuse, category mismatch and refund cycling hide inside settlement totals. The rules Fintegrity runs per merchant.',
    headline: 'Aggregated risk, hidden beneath ',
    headlineEm: 'one merchant of record.',
    lede: 'Sub-merchant abuse disappears inside settlement totals.',
    risks: ['Sub-merchant abuse inside aggregates', 'Category mismatch laundering', 'Refund cycling to move value'],
    riskNotes: [
      'Portfolio totals look normal while one sub-merchant does something it never should.',
      'A merchant declares one business and settles like another.',
      'A charge and a matching refund move value without any goods changing hands.',
    ],
    rules: [
      { name: 'Merchant category mismatch', note: 'Settlement vs declared category' },
      { name: 'Refund cycling', note: 'Paired charge and refund' },
      { name: 'Velocity per sub-merchant', note: 'Per-merchant, not portfolio' },
    ],
    portal: {
      title: 'Merchant alerts',
      filter: 'Sub-merchants · today',
      rows: [
        { ref: 'MER-2291', customer: 'Sub-merchant ending 118', amount: '₦2,400,000', rule: 'Merchant category mismatch', state: 'HELD_FOR_REVIEW', age: '4 min' },
        { ref: 'MER-2240', customer: 'Sub-merchant ending 093', amount: '₦96,000', rule: 'Refund cycling', state: 'FLAGGED', age: '19 min' },
        { ref: 'MER-2217', customer: 'Sub-merchant ending 552', amount: '₦640,000', rule: 'Velocity per sub-merchant', state: 'FLAGGED', age: '32 min' },
        { ref: 'MER-2203', customer: 'Sub-merchant ending 271', amount: '₦15,500', rule: 'No rule fired', state: 'CLEAR', age: '40 min' },
      ],
    },
    reading: [
      { href: '/blog/alert-fatigue-control-failure', title: 'Alert fatigue is a control failure: how to measure and fix a noisy monitoring queue', kind: 'Baseline Ready' },
      { href: '/blog/reduce-aml-false-positives-nigerian-psps', title: 'How Nigerian PSPs can reduce AML false positives', kind: 'Guide' },
    ],
  },
  {
    key: 'remittance-companies',
    short: 'Remittance companies',
    audience: 'Remittance and cross-border payments',
    metaTitle: 'AML Screening and Monitoring for Remittance',
    metaDescription: 'Both legs of a corridor carry risk. How Fintegrity screens sender and recipient and tunes thresholds per corridor before payout.',
    headline: 'Cross-border reach, ',
    headlineEm: 'cross-border risk.',
    lede: 'Both legs of the corridor carry obligations. Both get screened.',
    risks: ['Sanctions reach on both legs', 'Payouts split across beneficiaries', 'Value moved via unseen intermediaries'],
    riskNotes: [
      'The sender clears; the recipient is never checked against the same lists.',
      'One transfer becomes five payouts to beneficiaries who share an account or a device.',
      'The money passes through someone you never onboarded and never see.',
    ],
    rules: [
      { name: 'Corridor risk score', note: 'Thresholds per corridor' },
      { name: 'Linked beneficiaries', note: 'Shared account or device' },
      { name: 'Screened in both countries', note: 'Sender and recipient at once' },
    ],
    portal: {
      title: 'Payout review',
      filter: 'Inbound corridors · today',
      rows: [
        { ref: 'PAY-7781', customer: 'Beneficiary ending 3310', amount: '₦1,850,000', rule: 'Screened in both countries', state: 'HELD_FOR_REVIEW', age: '3 min' },
        { ref: 'PAY-7776', customer: 'Beneficiary ending 9024', amount: '₦420,000', rule: 'Linked beneficiaries', state: 'FLAGGED', age: '9 min' },
        { ref: 'PAY-7769', customer: 'Beneficiary ending 6157', amount: '₦3,100,000', rule: 'Corridor risk score', state: 'BLOCKED', age: '21 min' },
        { ref: 'PAY-7752', customer: 'Beneficiary ending 4480', amount: '₦95,000', rule: 'No rule fired', state: 'CLEAR', age: '25 min' },
      ],
    },
    reading: [
      { href: '/blog/aml-rescreening-counterparties-decision-trail', title: 'Screening is not a one-time event: rescreening, counterparties and the decision trail', kind: 'Baseline Ready' },
      { href: '/blog/monitor-cross-border-remittance-transactions', title: 'How to monitor cross-border remittance transactions', kind: 'Guide' },
    ],
  },
  {
    key: 'banks',
    short: 'Banks',
    audience: 'Banks and microfinance banks',
    metaTitle: 'Real-time AML Controls for Banks and MFBs',
    metaDescription: 'The examiner asks for the record. How Fintegrity writes it at decision time, beside the core, for banks and microfinance banks.',
    headline: 'Examiner-grade evidence, ',
    headlineEm: 'written as it happens.',
    lede: 'The examiner asks for the record. It has to already exist.',
    risks: ['Batch reviews after money moved', 'Reconstructed narratives as evidence', 'Manual case files across spreadsheets'],
    riskNotes: [
      'The overnight run finds the transaction a day after it settled.',
      'The story of why a payment went through is written weeks later, from memory.',
      'Each analyst keeps a spreadsheet, and no two match.',
    ],
    rules: [
      { name: 'Evidence written once, never edited', note: 'Written at decision time, not after' },
      { name: 'Every risk-state change logged', note: 'Every risk-state change logged' },
      { name: 'Currency transaction report threshold', note: 'Currency transaction reporting threshold tracked' },
    ],
    portal: {
      title: 'Evidence log',
      filter: 'Branch and digital · this week',
      rows: [
        { ref: 'EVD-31107', customer: 'Customer ending 8820', amount: '₦6,000,000', rule: 'Currency transaction report threshold', state: 'FLAGGED', age: '12 min' },
        { ref: 'EVD-31102', customer: 'Customer ending 1139', amount: '₦240,000', rule: 'Every risk-state change logged', state: 'HELD_FOR_REVIEW', age: '28 min' },
        { ref: 'EVD-31094', customer: 'Customer ending 7702', amount: '₦58,000', rule: 'Evidence written once, never edited', state: 'CLEAR', age: '41 min' },
        { ref: 'EVD-31088', customer: 'Customer ending 3365', amount: '₦1,400,000', rule: 'Every risk-state change logged', state: 'BLOCKED', age: '1 h' },
      ],
    },
    reading: [
      { href: '/blog/24-hour-evidence-test-aml', title: 'The 24-hour evidence test: can your AML system prove what it did?', kind: 'Baseline Ready' },
      { href: '/blog/cbn-baseline-standards-automated-aml', title: 'The CBN Baseline Standards for Automated AML: what they require, and by when', kind: 'Baseline Ready' },
    ],
  },
  {
    key: 'crypto-businesses',
    short: 'Crypto businesses',
    audience: 'Crypto and digital asset businesses',
    metaTitle: 'AML Monitoring for Crypto On- and Off-Ramps',
    metaDescription: 'Fiat on- and off-ramps checked before money moves: rapid conversion, counterparty risk lists and rolling volume, with a decision record.',
    headline: 'Fiat on-ramps ',
    headlineEm: 'under scrutiny.',
    lede: 'The on-ramp is where the regulator looks first.',
    risks: ['On-ramp exposure to illicit flows', 'Rapid conversion and withdrawal', 'Counterparty risk you inherit'],
    riskNotes: [
      'Naira comes in from accounts you know little about and leaves as something harder to follow.',
      'Deposit, convert, withdraw: the whole cycle takes minutes.',
      'The exchange or wallet on the other side carries a risk that becomes yours.',
    ],
    rules: [
      { name: 'Money in and straight out', note: 'Deposit to withdrawal in minutes' },
      { name: 'Counterparty on a risk list', note: 'Exchange and wallet risk lists' },
      { name: 'Rolling 24-hour volume', note: 'Rolling 24h on-ramp volume' },
    ],
    portal: {
      title: 'On-ramp decisions',
      filter: 'Fiat deposits and withdrawals · today',
      rows: [
        { ref: 'RMP-5530', customer: 'Customer ending 6612', amount: '₦2,750,000', rule: 'Money in and straight out', state: 'HELD_FOR_REVIEW', age: '1 min' },
        { ref: 'RMP-5524', customer: 'Customer ending 0985', amount: '₦480,000', rule: 'Counterparty on a risk list', state: 'BLOCKED', age: '8 min' },
        { ref: 'RMP-5519', customer: 'Customer ending 2273', amount: '₦1,100,000', rule: 'Rolling 24-hour volume', state: 'FLAGGED', age: '15 min' },
        { ref: 'RMP-5507', customer: 'Customer ending 5840', amount: '₦60,000', rule: 'No rule fired', state: 'CLEAR', age: '22 min' },
      ],
    },
    reading: [
      { href: '/blog/fail-open-or-fail-closed-aml', title: 'Fail open or fail closed: the AML design decision nobody writes down', kind: 'Baseline Ready' },
      { href: '/blog/build-buy-or-wait-automated-aml', title: 'Build, buy or wait: choosing an automated AML system before the CBN deadline', kind: 'Baseline Ready' },
    ],
  },
]

export function getSegment(key: string): SegmentCopy | undefined {
  return SEGMENT_COPY.find((s) => s.key === key)
}
