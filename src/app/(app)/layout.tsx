import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Suspense } from 'react'
import localFont from 'next/font/local'
import ConsentBanner from '@/components/consent/ConsentBanner'
import PageViewTracker from '@/components/analytics/PageViewTracker'
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/config'
import './globals.css'

// ── Fonts ──────────────────────────────────────────────────────────────────
// Self-hosted from ./fonts (latin subset, woff2, SIL Open Font Licence), so the build never
// fetches from Google Fonts. Only the weights the brand sheet uses.
// Lora: headlines (600) and the one italic emerald phrase (italic 400/500).
// Inter (variable): text (400/500), labels (600), figures (800). JetBrains Mono: labels, code.
const lora = localFont({ src: './fonts/lora-600.woff2', weight: '600', style: 'normal', variable: '--font-lora', display: 'swap', adjustFontFallback: 'Times New Roman' })
// Italic is a separate instance so its file is preloaded too: hero lead lines are italic.
const loraItalic = localFont({ src: './fonts/lora-italic-400-500.woff2', weight: '400 500', style: 'italic', variable: '--font-lora-italic', display: 'swap', preload: true, adjustFontFallback: 'Times New Roman' })
const inter = localFont({ src: './fonts/inter-400-800.woff2', weight: '400 800', style: 'normal', variable: '--font-inter', display: 'swap', adjustFontFallback: 'Arial' })
const jetbrainsMono = localFont({ src: './fonts/jetbrains-mono-500.woff2', weight: '500', style: 'normal', variable: '--font-mono', display: 'swap', adjustFontFallback: false })

// ── GTM ────────────────────────────────────────────────────────────────────
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID

const CONSENT_DEFAULTS_SCRIPT = `
document.documentElement.classList.add('fg-js');
try { var fgc = JSON.parse(localStorage.getItem('fintegrity_consent_v1') || 'null'); if (fgc && Date.now() - fgc.savedAt < 31536000000) document.documentElement.classList.add('fg-consented'); } catch (e) {}
window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
window.gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  wait_for_update: 500
});
`.trim()

const gtmScript = (id: string) => `
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${id}');
`.trim()

// ── Viewport ───────────────────────────────────────────────────────────────
export const viewport: Viewport = {
  themeColor: '#0A1F44',
}

// ── Root metadata ──────────────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Real-time AML Monitoring for Nigerian Fintechs | Fintegrity',
    template: '%s | Fintegrity',
  },
  description:
    'Verification, AML screening and transaction monitoring for CBN-regulated fintechs. One decision before money moves, with the evidence to show for it.',
  openGraph: {
    type: 'website',
    siteName: 'Fintegrity',
    locale: 'en_NG',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: 'summary_large_image', images: [DEFAULT_OG_IMAGE.url] },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon_16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon_32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon_48.png', sizes: '48x48', type: 'image/png' },
    ],
    apple: [{ url: '/favicon_180.png', sizes: '180x180' }],
  },
  manifest: '/site.webmanifest',
}

// ── Root layout ────────────────────────────────────────────────────────────
// HTML shell, fonts, consent and analytics for every route. Nav and footer
// live in (site)/layout.tsx so a chrome-less route could sit outside it.
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${lora.variable} ${loraItalic.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULTS_SCRIPT }} />
        {GTM_ID && (
          <script dangerouslySetInnerHTML={{ __html: gtmScript(GTM_ID) }} />
        )}
      </head>
      <body>
        {GTM_ID && (
          <noscript
            dangerouslySetInnerHTML={{
              __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
            }}
          />
        )}

        {children}

        <ConsentBanner />
        <Suspense fallback={null}>
          <PageViewTracker />
        </Suspense>
      </body>
    </html>
  )
}
