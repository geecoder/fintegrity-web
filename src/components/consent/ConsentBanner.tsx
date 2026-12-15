'use client'

/**
 * Lightweight consent banner implementing Google Consent Mode v2.
 * Structured so the UI can be replaced by CookieYes / OneTrust:
 *   - Replace the JSX and call saveConsent() + applyAndDispatch() on user choice.
 *   - The lib/consent.ts module handles storage, GTM Consent Mode, and broadcasting.
 *
 * On first visit: banner appears.
 * After choice: banner hides. Preferences reopen from the footer "Cookie Settings" link
 * and /cookie-settings (the floating button overlapped footer and mobile content).
 */

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  getStoredConsent,
  saveConsent,
  applyAndDispatch,
  OPEN_COOKIE_SETTINGS_EVENT,
  type ConsentPreferences,
  type ConsentAction,
} from '@/lib/consent'
import { initMixpanel, attachConsentListener } from '@/lib/mixpanel'
import { attachPostHogConsentListener } from '@/lib/posthog'
import styles from './ConsentBanner.module.css'

type Panel = 'banner' | 'customize' | 'hidden'

export default function ConsentBanner() {
  // The banner is in the server HTML so it paints at once (it is often the largest
  // element on first view). The head script adds `fg-consented` to <html> before
  // paint when a choice is stored, and CSS hides it; on mount it is removed for real.
  const [panel, setPanel] = useState<Panel>('banner')
  const [analyticsOn, setAnalyticsOn] = useState(false)
  const [advertisingOn, setAdvertisingOn] = useState(false)

  // Hydrate consent state on mount
  useEffect(() => {
    attachConsentListener()
    attachPostHogConsentListener()

    const stored = getStoredConsent()
    if (stored) {
      // Re-apply stored consent to GTM (in case page was refreshed)
      applyAndDispatch(stored)
      if (stored.analytics === 'granted') initMixpanel()
      // Toggle state is re-read from storage in openSettings() when the panel opens.
      // Stored consent is only readable in the browser, after mount.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPanel('hidden')
    } else {
      document.documentElement.classList.remove('fg-consented')
    }
  }, [])

  // Let other parts of the app (e.g. the /cookie-settings page) open the
  // same customize panel this banner already owns, instead of building a
  // second consent UI.
  useEffect(() => {
    function handleOpenRequest() {
      openSettings()
    }
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenRequest)
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenRequest)
  }, [])

  function accept(analytics: boolean, advertising: boolean, action: ConsentAction) {
    const prefs: ConsentPreferences = {
      analytics: analytics ? 'granted' : 'denied',
      advertising: advertising ? 'granted' : 'denied',
      savedAt: Date.now(),
    }
    saveConsent(prefs)
    // Send the consent update — and the cookie_consent_updated dataLayer event —
    // before hiding the banner or navigating anywhere.
    applyAndDispatch(prefs, action)
    if (analytics) initMixpanel()
    setAnalyticsOn(analytics)
    setAdvertisingOn(advertising)
    setPanel('hidden')
  }

  function openSettings() {
    const stored = getStoredConsent()
    if (stored) {
      setAnalyticsOn(stored.analytics === 'granted')
      setAdvertisingOn(stored.advertising === 'granted')
    }
    setPanel('customize')
  }

  // Lets the footer's "Cookie Settings" link (and any other page) reopen the
  // customize panel without lifting this component's state elsewhere.
  useEffect(() => {
    window.addEventListener('open-cookie-settings', openSettings)
    return () => window.removeEventListener('open-cookie-settings', openSettings)
  }, [])

  return (
    <>
      {/* ── Consent banner ── */}
      {panel === 'banner' && (
        <div className={`${styles.banner} fg-consent-banner fg-no-print`} role="dialog" aria-label="Cookie consent" aria-modal="true">
          <div className={`${styles.inner} ${styles.bannerInner}`}>
            <p className={styles.text}>
              We use cookies to understand how people use Fintegrity and to improve the site.
              Non-essential cookies are only used with your consent.{' '}
              <Link href="/cookie-policy" className={styles.link}>Cookie Policy</Link>
            </p>
            <div className={styles.btns}>
              <button className={styles.btn} onClick={() => setPanel('customize')}>
                Customize
              </button>
              <button className={styles.btn} onClick={() => accept(false, false, 'rejected_all')}>
                Reject non-essential
              </button>
              <button className={`${styles.btn} ${styles.btnAccept}`} onClick={() => accept(true, true, 'accepted_all')}>
                Accept all
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Customize panel ── */}
      {panel === 'customize' && (
        <div className={`${styles.banner} ${styles.customize} fg-no-print`} role="dialog" aria-label="Cookie preferences" aria-modal="true">
          <div className={styles.inner}>
            <div className={styles.head}>
              <span className={styles.title}>Cookie preferences</span>
              <button
                className={styles.close}
                aria-label="Close cookie preferences"
                onClick={() => {
                  const stored = getStoredConsent()
                  setPanel(stored ? 'hidden' : 'banner')
                }}
              >
                ✕
              </button>
            </div>
            <div className={styles.toggles}>
              {/* Essential — always on */}
              <div className={styles.toggleRow}>
                <div>
                  <div className={styles.toggleLabel}>Essential cookies</div>
                  <div className={styles.toggleDesc}>Required for the site to function. Cannot be disabled.</div>
                </div>
                <div className={styles.toggleOn} aria-label="Essential cookies always active">Always on</div>
              </div>
              {/* Analytics */}
              <div className={styles.toggleRow}>
                <div>
                  <div className={styles.toggleLabel}>Analytics cookies</div>
                  <div className={styles.toggleDesc}>Help us understand how visitors use Fintegrity (Mixpanel, GA4 via GTM).</div>
                </div>
                <button
                  role="switch"
                  aria-checked={analyticsOn}
                  className={`${styles.switch}${analyticsOn ? ` ${styles.on}` : ''}`}
                  onClick={() => setAnalyticsOn((v) => !v)}
                  aria-label="Toggle analytics cookies"
                >
                  <span className={styles.switchThumb} />
                </button>
              </div>
              {/* Advertising */}
              <div className={styles.toggleRow}>
                <div>
                  <div className={styles.toggleLabel}>Advertising cookies</div>
                  <div className={styles.toggleDesc}>Used for targeted ads and conversion measurement (Google Ads, LinkedIn, Clarity via GTM).</div>
                </div>
                <button
                  role="switch"
                  aria-checked={advertisingOn}
                  className={`${styles.switch}${advertisingOn ? ` ${styles.on}` : ''}`}
                  onClick={() => setAdvertisingOn((v) => !v)}
                  aria-label="Toggle advertising cookies"
                >
                  <span className={styles.switchThumb} />
                </button>
              </div>
            </div>
            <div className={styles.customizeFooter}>
              <button className={styles.btn} onClick={() => accept(false, false, 'rejected_all')}>
                Reject all
              </button>
              <button className={`${styles.btn} ${styles.btnAccept}`} onClick={() => accept(analyticsOn, advertisingOn, 'customised')}>
                Save preferences
              </button>
            </div>
          </div>
        </div>
      )}

    </>
  )
}
