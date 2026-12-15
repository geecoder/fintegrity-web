/**
 * A fact that still needs confirming. Renders visibly so nobody mistakes it
 * for final copy. scripts/check-placeholders.mjs counts every use and fails
 * the production build while any remain in served pages.
 */
export default function Confirm({ children }: { children: string }) {
  return <span className="fg-confirm">{`{{CONFIRM: ${children}}}`}</span>
}

/** Renders a site fact; if it is still a {{CONFIRM: …}} string, shows it as a placeholder. */
export function Fact({ value }: { value: string }) {
  const m = value.match(/^\{\{CONFIRM:\s*([\s\S]*)\}\}$/)
  if (m) return <span className="fg-confirm">{value}</span>
  return <>{value}</>
}
