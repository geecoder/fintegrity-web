/**
 * Baseline Ready content shared by the hub, the checklist landing page, the
 * printable checklist and the segment pages. Wording follows the Baseline
 * Ready articles (handoff/content/baseline-ready-articles.md).
 *
 * NEEDS COMPLIANCE REVIEW: the eight capability areas, their plain-language
 * descriptions and the "typical owner" column summarise public commentary on
 * the CBN Baseline Standards, not the CBN text. Listed in docs/compliance/pages.md.
 */

export interface Episode {
  n: number
  slug: string
  title: string
  question: string
}

/** The ten Baseline Ready episodes, in publishing order. */
export const EPISODES: Episode[] = [
  { n: 1, slug: 'cbn-baseline-standards-automated-aml', title: 'The CBN Baseline Standards for Automated AML: what they require, and by when', question: 'What do the Baseline Standards require, and by when?' },
  { n: 2, slug: 'real-time-vs-batch-transaction-monitoring', title: 'Real-time vs batch transaction monitoring: what “near real time” means in practice', question: 'Does your monitoring look before the money moves?' },
  { n: 3, slug: 'kyc-collected-vs-kyc-enforced', title: 'KYC collected vs KYC enforced: wiring customer risk into every decision', question: 'Is your KYC a record or a control?' },
  { n: 4, slug: 'alert-fatigue-control-failure', title: 'Alert fatigue is a control failure: how to measure and fix a noisy monitoring queue', question: 'What happened to your last 100 alerts?' },
  { n: 5, slug: 'fail-open-or-fail-closed-aml', title: 'Fail open or fail closed: the AML design decision nobody writes down', question: 'What does your system do when it fails?' },
  { n: 6, slug: 'aml-rescreening-counterparties-decision-trail', title: 'Screening is not a one-time event: rescreening, counterparties and the decision trail', question: 'Who is on the other side of the payment?' },
  { n: 7, slug: '24-hour-evidence-test-aml', title: 'The 24-hour evidence test: can your AML system prove what it did?', question: 'Can you prove it in 24 hours?' },
  { n: 8, slug: 'build-buy-or-wait-automated-aml', title: 'Build, buy or wait: choosing an automated AML system before the CBN deadline', question: 'Build, buy, or wait?' },
  { n: 9, slug: 'inside-fintegrity-one-customer-onboarding-to-report', title: 'Inside Fintegrity: one customer, from onboarding to report', question: 'Can you follow one customer from onboarding to report?' },
  { n: 10, slug: 'baseline-ready-scorecard', title: 'The Baseline Ready scorecard: 10 questions, 12 months to go', question: 'One year in: are you Baseline Ready?' },
]

export const SERIES_HREF = '/blog/series/baseline-ready'

/** The ten checklist questions, from article 10. `ep` is the episode that explains each. */
export const CHECKLIST: { q: string; ep: number; short: string }[] = [
  { q: 'Do you know which parts of the Standards you already meet?', ep: 1, short: 'Gap map done' },
  { q: 'Does monitoring look at a transaction before it settles?', ep: 2, short: 'Monitoring before settlement' },
  { q: 'Are customer limits enforced in the payment path?', ep: 3, short: 'Limits enforced at payment' },
  { q: 'Does every alert have an outcome?', ep: 4, short: 'Every alert has an outcome' },
  { q: 'Do payments wait when a check fails?', ep: 5, short: 'Payments wait when a check fails' },
  { q: 'Are customers rescreened, and counterparties screened?', ep: 6, short: 'Counterparties screened' },
  { q: 'Can you produce one customer’s full history in 24 hours?', ep: 7, short: 'Full history in 24 hours' },
  { q: 'Have you decided to build or buy, with a date?', ep: 8, short: 'Build or buy decided' },
  { q: 'Can you follow one customer from onboarding to report, in one place?', ep: 9, short: 'One customer, one place' },
  { q: 'Is there a named owner and a budget for all of the above?', ep: 10, short: 'Owner and budget named' },
]

export interface Area {
  n: number
  name: string
  plain: string
  /** Who usually owns it inside a regulated institution (typical, not advice). */
  owner: string
  /** Where it sits in Fintegrity; null means "Ask us". */
  product: string | null
  href?: string
}

export const AREAS: Area[] = [
  { n: 1, name: 'Customer identification and verification', plain: 'Know who the customer is, with checks that run as they onboard.', owner: 'Compliance sets the policy; product and onboarding run it.', product: 'Verification', href: '/products/verification' },
  { n: 2, name: 'Risk assessment', plain: 'Rate customers and business lines by risk, and reflect those ratings in how the system is configured.', owner: 'Compliance, with the risk function.', product: 'Customer lifecycle', href: '/products/customer-lifecycle' },
  { n: 3, name: 'Sanctions screening', plain: 'Screen against sanctions lists, politically exposed person databases and adverse media.', owner: 'Compliance, reviewing possible matches.', product: 'AML screening', href: '/products/aml-screening' },
  { n: 4, name: 'Transaction and fraud monitoring', plain: 'Watch transactions across every channel, in real time or near real time.', owner: 'Compliance owns the rules; engineering owns the integration.', product: 'Transaction monitoring', href: '/products/transaction-monitoring' },
  { n: 5, name: 'Case management', plain: 'Create, assign, prioritise and track cases automatically, with a record of each step.', owner: 'Compliance analysts and the MLRO.', product: 'Alerts, reviews, approvals', href: '/products/transaction-monitoring' },
  { n: 6, name: 'Reporting', plain: 'Produce suspicious transaction and currency transaction reports in the formats regulators require.', owner: 'The MLRO, who makes the filing.', product: 'NFIU reporting', href: '/products/transaction-monitoring' },
  { n: 7, name: 'Audit and governance', plain: 'Keep a tamper-proof trail of system and user activity, under a documented governance framework.', owner: 'Compliance, internal audit and the board.', product: 'Approvals and history', href: '/products/customer-lifecycle' },
  { n: 8, name: 'Data protection', plain: 'Handle all of it in line with the Nigeria Data Protection Act.', owner: 'The data protection officer.', product: null },
]
