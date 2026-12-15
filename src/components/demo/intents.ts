/** What a visitor wants from /demo. Carried from the CTA as ?intent=… and preselected. */
export const INTENTS = [
  { value: 'walkthrough', label: 'A walkthrough of the platform' },
  { value: 'quote', label: 'A quote for our volume' },
  { value: 'security', label: 'The security pack and a security review' },
  { value: 'partner', label: 'The Founding Partners programme' },
  { value: 'sandbox', label: 'Sandbox access for our engineers' },
  { value: 'coverage', label: 'Verification in our countries' },
] as const
export type DemoIntent = (typeof INTENTS)[number]['value']

export function isIntent(v: unknown): v is DemoIntent {
  return typeof v === 'string' && INTENTS.some((i) => i.value === v)
}
