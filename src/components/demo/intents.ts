/** What a visitor wants from /demo. Carried from the CTA as ?intent=… and preselected. */
export const INTENTS = [
  { value: 'walkthrough', label: 'A demo of the platform' },
  { value: 'partner', label: 'A Founding Partner seat' },
  { value: 'sandbox', label: 'Sandbox access' },
] as const
export type DemoIntent = (typeof INTENTS)[number]['value']

export function isIntent(v: unknown): v is DemoIntent {
  return typeof v === 'string' && INTENTS.some((i) => i.value === v)
}
