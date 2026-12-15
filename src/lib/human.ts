/** API constants in words, for anything a person reads: HELD_FOR_REVIEW → "Held for review". */
const WORDS: Record<string, string> = {
  CLEAR: 'Clear', FLAGGED: 'Flagged', HELD_FOR_REVIEW: 'Held for review', BLOCKED: 'Blocked',
  COMPLETE: 'Complete', HOLD_UNTIL_CLEARED: 'Hold until cleared', REJECT: 'Reject',
  MATCH: 'Match', POSSIBLE_MATCH: 'Possible match', NO_MATCH: 'No match',
  VERIFIED: 'Verified', NOT_VERIFIED: 'Not verified', NOT_FOUND: 'Not found', PENDING: 'Pending', FAILED: 'Failed',
  ALLOW: 'Allow',
}

export function human(code: string): string {
  if (WORDS[code]) return WORDS[code]
  const s = code.replace(/^[a-z]+\./, '').replace(/_/g, ' ').toLowerCase()
  return s.charAt(0).toUpperCase() + s.slice(1)
}
