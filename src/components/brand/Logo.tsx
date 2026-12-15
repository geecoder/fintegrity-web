/**
 * Fintegrity lockup as used across the campaign kit: the bracket-and-tick
 * mark with the wordmark set in Inter. `tone` follows the surface.
 */
export function Mark({ tone = 'light', size = 24 }: { tone?: 'light' | 'dark'; size?: number }) {
  const ink = tone === 'light' ? '#0A1F44' : '#EEF3EC'
  return (
    <svg viewBox="0 0 96 96" width={size} height={size} aria-hidden="true" focusable="false">
      <rect x="14" y="10" width="13" height="76" fill={ink} />
      <rect x="14" y="10" width="54" height="13" fill={ink} />
      <path d="M35 57L48 70L76 39" fill="none" stroke="#489D72" strokeWidth="13" />
    </svg>
  )
}

export default function Logo({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
      <Mark tone={tone} />
      <span
        style={{
          fontFamily: 'var(--fg-font-sans)',
          fontWeight: 800,
          fontSize: 20,
          letterSpacing: '-0.03em',
          color: tone === 'light' ? '#0A1F44' : '#EEF3EC',
          lineHeight: 1,
        }}
      >
        Fintegrity
      </span>
    </span>
  )
}
