'use client'

import { useSyncExternalStore } from 'react'
import { getPostHog, onFlagsLoaded } from './posthog'

/**
 * Read a PostHog feature flag in a client component.
 *
 *   const variant = useFeatureFlag('home-hero-copy')   // 'control' | 'test' | true | false | undefined
 *
 * Returns undefined until PostHog has loaded (no consent, or still loading), so always
 * render the current site as the fallback: visitors who decline cookies see the default.
 */
export function useFeatureFlag(key: string): string | boolean | undefined {
  return useSyncExternalStore(
    onFlagsLoaded,
    () => getPostHog()?.getFeatureFlag(key),
    () => undefined,
  )
}
