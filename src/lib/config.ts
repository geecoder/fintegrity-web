export const SITE_URL = 'https://www.getfintegrity.com'
export const CONTACT_EMAIL = 'contact@getfintegrity.com'
export const LINKEDIN_URL = 'https://www.linkedin.com/company/getfintegrity/'

// One docs URL everywhere (D3). www.api.getfintegrity.com does not resolve
// (Dec 2026); the published docs that load live here and list
// POST /oauth/token and POST /v1/transactions.
export const API_DOCS_URL = 'https://api.dev.getfintegrity.com/docs'
/** @deprecated use API_DOCS_URL — kept so older imports still resolve to the same URL. */
export const DEVELOPER_DOCS_URL = API_DOCS_URL

// The raw calendar link is only used on /thank-you after the demo form (one booking flow).
export const BOOKING_URL = 'https://calendar.app.google/LFgyb9Bj2fe5VqJw8'

/** Default share image (1200×630). Pages that set their own openGraph must include it. */
export const DEFAULT_OG_IMAGE = { url: '/og/default', width: 1200, height: 630, alt: 'Fintegrity: prove every transaction was checked.' }
