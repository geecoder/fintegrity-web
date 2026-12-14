/**
 * Fictional data for the illustrative portal views. Every view that uses it
 * sits inside BrowserFrame, which captions it "Illustrative data". Rule codes,
 * states and field values follow the published API reference; people,
 * companies and references are invented.
 */
import type { AlertQueueRow } from './AlertQueue'
import type { CaseViewProps } from './CaseView'
import type { EvidencePackProps } from './EvidencePack'
import type { WatchlistHitRow } from './WatchlistHits'
import type { VerificationRow } from './VerificationHistory'
import type { ReviewRow } from './ReviewSchedule'

export const ALERT_ROWS: AlertQueueRow[] = [
  { reference: 'ALT-20270114-7Q4ZK2', rule: 'Structuring - Outbound', ruleCode: 'STR-OUT', decision: 'HELD_FOR_REVIEW', customer: 'Customer ending 0694', segment: 'Medium Risk', age: '4m', state: 'In Review' },
  { reference: 'ALT-20270114-R8N2VA', rule: 'Payment Limit - Inbound', ruleCode: 'PL-IN', decision: 'HELD_FOR_REVIEW', customer: 'Customer ending 2215', segment: 'Low Risk', age: '11m', state: 'Escalated' },
  { reference: 'ALT-20270114-K2M8QD', rule: 'High Value Outlier', ruleCode: 'HVO', decision: 'FLAGGED', customer: 'Customer ending 0334', segment: 'Medium Risk', age: '26m', state: 'In Review' },
  { reference: 'ALT-20270114-P7T3XW', rule: 'Prohibited Country', ruleCode: 'PCOU', decision: 'BLOCKED', customer: 'Customer ending 5521', segment: 'All Transactions', age: '38m', state: 'In Review' },
  { reference: 'ALT-20270113-M4C9TE', rule: 'First Transaction', ruleCode: 'FIRST-TX', decision: 'FLAGGED', customer: 'Customer ending 8817', segment: 'High Risk', age: '1d', state: 'Rejected' },
]

export const CASE: CaseViewProps = {
  reference: 'CASE-2027-000318',
  state: 'Investigating',
  customer: { name: 'Tolu Bankole', initials: 'TB', id: 'Customer ending 0694', risk: 'Medium', tier: 'Tier 2' },
  alerts: [
    { reference: 'ALT-20270114-7Q4ZK2', rule: 'Structuring - Outbound', decision: 'HELD_FOR_REVIEW' },
    { reference: 'ALT-20270112-4D2A8F', rule: 'High Value Outlier', decision: 'FLAGGED' },
  ],
  timeline: [
    { time: '12:03', who: 'System', text: 'opened the case from two alerts on one customer.' },
    { time: '12:10', who: 'A. Musa', text: 'took the case and requested source of funds.' },
    { time: '14:42', who: 'A. Musa', text: 'attached three supplier invoices and a contract.' },
    { time: '15:20', who: 'A. Musa', text: 'recommended closing: not suspicious.' },
  ],
  actions: ['Close: not suspicious', 'Escalate', 'Prepare STR'],
}

export const EVIDENCE: EvidencePackProps = {
  reference: 'tx 4191-5238-7462-0109',
  subject: 'Outbound NIP transfer, NGN 4,950,000, customer ending 0694',
  lines: [
    { label: 'Decision', value: 'HELD_FOR_REVIEW' },
    { label: 'System action', value: 'HOLD_UNTIL_CLEARED' },
    { label: 'Rule fired', value: 'STR-OUT · config v3' },
    { label: 'Screened at', value: '14 Jan 2027, 12:07:31 WAT' },
    { label: 'Alert outcome', value: 'Rejected: cleared, false positive' },
    { label: 'Reviewed by', value: 'A. Musa, then K. Obi' },
    { label: 'Payment', value: 'Released 12:42 WAT' },
  ],
  chain: [
    { label: 'Screened', hash: '9f2c…41ab' },
    { label: 'Alert', hash: 'c71e…0d93' },
    { label: 'Reviewed', hash: '3ab8…e612' },
    { label: 'Released', hash: 'e04d…7c25' },
  ],
  footer: 'Every entry recorded before the next one',
}

export const HITS: WatchlistHitRow[] = [
  { name: 'Kestrel Freight Ltd', entity: 'Business', listType: 'Sanctions', score: 88, match: 'MATCH', state: 'Waiting', age: '6m' },
  { name: 'Ifeoma A. Nnaji', entity: 'Individual', listType: 'PEP', score: 74, match: 'POSSIBLE_MATCH', state: 'Waiting', age: '22m' },
  { name: 'Babatunde Ogun', entity: 'Individual', listType: 'Adverse media', score: 63, match: 'POSSIBLE_MATCH', state: 'Escalated', age: '2h' },
  { name: 'Northgate Agro Ventures', entity: 'Business', listType: 'PEP', score: 61, match: 'POSSIBLE_MATCH', state: 'Cleared', age: '1d' },
]

export const VERIFICATIONS: VerificationRow[] = [
  { reference: 'onb-20417', type: 'NIN', subject: 'Individual · details sent', status: 'VERIFIED', match: 'Name, date of birth', when: '10:15' },
  { reference: 'onb-20418', type: 'BVN', subject: 'Individual · details sent', status: 'VERIFIED', match: 'Name only', when: '10:16' },
  { reference: 'kyb-00981', type: 'CAC', subject: 'Business · RC number', status: 'PENDING', match: 'Waiting for source', when: '10:21' },
  { reference: 'onb-20419', type: 'NIN', subject: 'Individual · details sent', status: 'NOT_FOUND', match: 'No record', when: '10:24' },
]

export const REVIEWS: ReviewRow[] = [
  { customer: 'Halima Danjuma', risk: 'High', lastReview: '14 Oct 2026', due: '14 Jan 2027', state: 'Due' },
  { customer: 'Eko Logistics Ltd', risk: 'Medium', lastReview: '02 Jul 2026', due: '02 Jan 2027', state: 'Overdue' },
  { customer: 'Chidi Okeke', risk: 'Low', lastReview: '20 Jan 2026', due: '20 Jan 2027', state: 'On schedule' },
]
