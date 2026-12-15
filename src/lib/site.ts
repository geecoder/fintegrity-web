/**
 * Facts the whole site shares. Change a fact here and every page follows.
 * Anything not confirmed by Genesis is a CONFIRM placeholder string and is listed in
 * docs/rebuild/OPEN-QUESTIONS.md; the production build fails while any remain
 * in served content (scripts/check-placeholders.mjs).
 */

export const COMPANY = {
  name: 'Fintegrity',
  legalName: 'Fintegrity Technologies Limited',
  rcNumber: '9642721',
  city: 'Lagos',
  country: 'Nigeria',
} as const

/**
 * Co-founders (D4), confirmed by Genesis on 14 December 2026. The bios were drafted at Genesis's
 * request from what the site already states (roles, who runs demos); they claim no past employers
 * or credentials. Swap in career detail whenever you like.
 */
export const FOUNDERS = [
  {
    slug: 'genesis-enwenyeokwu', name: 'Genesis Enwenyeokwu', role: 'Co-founder & CEO', initials: 'GE',
    bio: 'Genesis leads Fintegrity’s direction, partnerships and the conversations with the institutions we serve, and runs every demo call. The aim is simple: compliance a regulated team can prove to an examiner, not just describe.',
  },
  {
    slug: 'daniel-adebeshin', name: 'Daniel Adebeshin', role: 'Co-founder & CTO', initials: 'DA',
    bio: 'Daniel leads engineering: the decision engine, the API and the portal compliance teams work in. Daniel’s rule for the platform is that every check runs before money moves and leaves a record anyone can follow.',
  },
] as const

/**
 * CBN Baseline Standards for Automated AML Solutions — dates as used in the
 * Baseline Ready series. NEEDS COMPLIANCE REVIEW against the CBN text.
 */
export const BASELINE = {
  issued: '2026-03-10',
  roadmapsDue: '2026-06-10',
  banksDeadline: '2027-09-10',
  othersDeadline: '2028-03-10',
} as const

/** Founding Partners: five seats, ninety days. Change seatsOpen as seats fill. */
export const FOUNDING_PARTNERS = {
  seats: 5,
  seatsOpen: 5,
  days: 90,
  applicationsOpen: '2027-01-12',
} as const

export type ProductKey = 'transaction-monitoring' | 'aml-screening' | 'verification' | 'customer-lifecycle'

export const PRODUCTS: {
  key: ProductKey
  href: string
  name: string
  line: string
  illustration: string
}[] = [
  { key: 'verification', href: '/products/verification', name: 'Verification', line: 'Know who your customer is, and prove you checked.', illustration: 'product-verification' },
  { key: 'aml-screening', href: '/products/aml-screening', name: 'AML screening', line: 'Customers and counterparties against sanctions and PEP lists, then rescreened.', illustration: 'product-aml-screening' },
  { key: 'transaction-monitoring', href: '/products/transaction-monitoring', name: 'Transaction monitoring', line: 'A decision before the money moves.', illustration: 'product-transaction-monitoring' },
  { key: 'customer-lifecycle', href: '/products/customer-lifecycle', name: 'Customer lifecycle', line: 'One risk rating per customer, reviewed on time.', illustration: 'product-customer-lifecycle' },
]

export type SegmentKey =
  | 'digital-wallets'
  | 'fintechs'
  | 'payment-service-providers'
  | 'remittance-companies'
  | 'banks'
  | 'crypto-businesses'

export const SEGMENTS: { key: SegmentKey; href: string; name: string; line: string }[] = [
  { key: 'digital-wallets', href: '/solutions/digital-wallets', name: 'Digital wallets and super apps', line: 'Mule accounts, rapid in-and-out, tier limits enforced at the payment.' },
  { key: 'fintechs', href: '/solutions/fintechs', name: 'Fintechs and digital banks', line: 'Onboarding at speed without losing the thread on risk.' },
  { key: 'payment-service-providers', href: '/solutions/payment-service-providers', name: 'Payment service providers', line: 'Merchant risk and payment screening at processing volume.' },
  { key: 'remittance-companies', href: '/solutions/remittance-companies', name: 'Remittance and cross-border', line: 'Corridor risk, counterparties and the other side of the payment.' },
  { key: 'banks', href: '/solutions/banks', name: 'Banks and microfinance banks', line: 'Real-time controls beside the core, evidence an examiner can follow.' },
  { key: 'crypto-businesses', href: '/solutions/crypto-businesses', name: 'Crypto and digital assets', line: 'Fiat on- and off-ramps checked before money moves.' },
]

/** Decision states. Code: the constant. Prose: the label. Never HELD alone. */
export const DECISIONS = [
  { code: 'CLEAR', label: 'Clear', tone: 'clear' },
  { code: 'FLAGGED', label: 'Flagged', tone: 'flagged' },
  { code: 'HELD_FOR_REVIEW', label: 'Held for review', tone: 'held' },
  { code: 'BLOCKED', label: 'Blocked', tone: 'blocked' },
] as const

export type DecisionCode = (typeof DECISIONS)[number]['code']
