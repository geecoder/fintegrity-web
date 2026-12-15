/**
 * PostHog: product analytics, session replay, heatmaps, web vitals and feature flags.
 *
 * Same rules as Mixpanel (lib/mixpanel.ts):
 * - Nothing loads until the visitor grants analytics consent. Withdrawing consent stops
 *   capture and recording at once.
 * - No identities. The site has no login, and we never call identify() with a name or
 *   email; visitors stay anonymous.
 * - Session replay masks every input and anything marked data-ph-mask, so what someone
 *   types into the demo form is never recorded.
 *
 * Traffic goes through /ingest on our own domain (rewrites in next.config.ts), so ad
 * blockers do not drop events. The project lives in PostHog's EU region.
 */

import type { PostHog } from 'posthog-js'
import type { ConsentPreferences } from './consent'

const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY
const UI_HOST = 'https://eu.posthog.com'

let instance: PostHog | undefined
let loading: Promise<PostHog | undefined> | undefined
const flagListeners = new Set<() => void>()

/** Start PostHog. Call only after analytics consent is granted. Safe to call repeatedly. */
export function initPostHog(): Promise<PostHog | undefined> {
  if (typeof window === 'undefined' || !KEY) return Promise.resolve(undefined)
  if (instance) {
    if (instance.has_opted_out_capturing()) instance.opt_in_capturing()
    instance.startSessionRecording()
    return Promise.resolve(instance)
  }
  loading ??= import('posthog-js').then(({ default: posthog }) => {
    posthog.init(KEY, {
      api_host: '/ingest',
      ui_host: UI_HOST,
      defaults: '2025-05-24',
      person_profiles: 'identified_only',
      capture_pageview: 'history_change',
      capture_pageleave: true,
      autocapture: true,
      capture_performance: { web_vitals: true },
      capture_exceptions: true,
      enable_heatmaps: true,
      persistence: 'localStorage+cookie',
      session_recording: {
        maskAllInputs: true,
        maskTextSelector: '[data-ph-mask]',
      },
      loaded: (ph) => {
        if (process.env.NODE_ENV === 'development') ph.debug(false)
        ph.onFeatureFlags(() => flagListeners.forEach((fn) => fn()))
      },
    })
    instance = posthog
    ;(window as Window & { __ph?: PostHog }).__ph = posthog
    return posthog
  })
  return loading
}

/** Stop capture and recording when consent is withdrawn. */
export function stopPostHog(): void {
  if (!instance) return
  instance.stopSessionRecording()
  instance.opt_out_capturing()
}

/** The live instance, or undefined before consent. */
export function getPostHog(): PostHog | undefined {
  return instance
}

/** React to consent changes from the banner or the cookie settings page. */
export function attachPostHogConsentListener(): void {
  if (typeof window === 'undefined') return
  window.addEventListener('fintegrity:consent', ((e: CustomEvent<ConsentPreferences>) => {
    if (e.detail.analytics === 'granted') void initPostHog()
    else stopPostHog()
  }) as EventListener)
}

/** Subscribe to feature flag loads. Returns an unsubscribe function. */
export function onFlagsLoaded(fn: () => void): () => void {
  flagListeners.add(fn)
  return () => flagListeners.delete(fn)
}
