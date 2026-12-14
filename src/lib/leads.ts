/**
 * Lead forms other than Book a demo and the newsletter. Each has its own
 * HubSpot form GUID in an env var; when it is unset the route answers
 * { ok: true, mode: 'unconfigured' } so previews still work end to end.
 *
 * Env vars (Vercel → Settings → Environment Variables):
 *   NEXT_PUBLIC_HUBSPOT_PORTAL_ID              shared portal ID (already set for the demo form)
 *   HUBSPOT_CHECKLIST_FORM_ID                  /baseline-ready, hub and series checklist forms
 *   HUBSPOT_SANDBOX_FORM_ID                    /sandbox
 *   HUBSPOT_FOUNDING_PARTNERS_FORM_ID          /founding-partners
 *   HUBSPOT_VERIFICATION_WAITLIST_FORM_ID      /products/verification "Tell us where you operate"
 */

export type LeadFormKey = 'checklist' | 'sandbox' | 'founding-partners' | 'verification-waitlist'

export interface LeadFieldSpec {
  /** Field name sent from the browser. */
  name: string
  /** HubSpot contact property it maps to. */
  hubspot: string
  required?: boolean
  workEmail?: boolean
  max?: number
}

export const LEAD_FORMS: Record<LeadFormKey, { env: string; pageName: string; fields: LeadFieldSpec[] }> = {
  checklist: {
    env: 'HUBSPOT_CHECKLIST_FORM_ID',
    pageName: 'Baseline Ready checklist',
    fields: [
      { name: 'firstName', hubspot: 'firstname', required: true, max: 80 },
      { name: 'lastName', hubspot: 'lastname', required: true, max: 80 },
      { name: 'email', hubspot: 'email', required: true, workEmail: true, max: 160 },
      { name: 'company', hubspot: 'company', required: true, max: 160 },
    ],
  },
  sandbox: {
    env: 'HUBSPOT_SANDBOX_FORM_ID',
    pageName: 'Sandbox access request',
    fields: [
      { name: 'email', hubspot: 'email', required: true, workEmail: true, max: 160 },
      { name: 'company', hubspot: 'company', required: true, max: 160 },
      { name: 'role', hubspot: 'jobtitle', required: true, max: 120 },
    ],
  },
  'founding-partners': {
    env: 'HUBSPOT_FOUNDING_PARTNERS_FORM_ID',
    pageName: 'Founding Partners application',
    fields: [
      { name: 'firstName', hubspot: 'firstname', required: true, max: 80 },
      { name: 'lastName', hubspot: 'lastname', required: true, max: 80 },
      { name: 'email', hubspot: 'email', required: true, workEmail: true, max: 160 },
      { name: 'company', hubspot: 'company', required: true, max: 160 },
      { name: 'role', hubspot: 'jobtitle', required: true, max: 120 },
      { name: 'licence', hubspot: 'cbn_licence_type', required: true, max: 120 },
      { name: 'stage', hubspot: 'aml_current_setup', max: 200 },
      { name: 'notes', hubspot: 'message', max: 2000 },
    ],
  },
  'verification-waitlist': {
    env: 'HUBSPOT_VERIFICATION_WAITLIST_FORM_ID',
    pageName: 'Verification regions waitlist',
    fields: [
      { name: 'email', hubspot: 'email', required: true, workEmail: true, max: 160 },
      { name: 'company', hubspot: 'company', required: true, max: 160 },
      { name: 'countries', hubspot: 'countries_of_operation', required: true, max: 300 },
    ],
  },
}

export function isLeadFormKey(v: string): v is LeadFormKey {
  return v in LEAD_FORMS
}

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'] as const
export { UTM_KEYS }
