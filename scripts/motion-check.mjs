// Scrolls each page like a visitor (motion on) and fails if any revealed
// element is still hidden at the end. Usage: node scripts/motion-check.mjs [--base=http://localhost:4317] [--only=/a,/b] [--out=dir]
import { chromium } from 'playwright'

const arg = (k, d) => (process.argv.find((a) => a.startsWith(`--${k}=`)) ?? `=${d}`).split('=').slice(1).join('=')
const base = arg('base', 'http://localhost:4317')
const out = arg('out', '')
const only = arg('only', '')
const ROUTES = only ? only.split(',') : [
  '/', '/about', '/pricing', '/security', '/demo', '/sandbox', '/contact', '/partners', '/founding-partners',
  '/baseline-standards', '/solutions', '/solutions/fintechs', '/solutions/digital-wallets',
  '/products/verification', '/products/aml-screening', '/products/transaction-monitoring',
  '/products/customer-lifecycle', '/blog', '/blog/real-time-vs-batch-aml', '/blog/inside-fintegrity-one-customer-onboarding-to-report', '/blog/alert-fatigue-control-failure', '/solutions/banks', '/solutions/crypto-businesses',
]

const browser = await chromium.launch({ channel: 'chrome' })
let failed = 0
for (const width of [1440, 390]) {
  const ctx = await browser.newContext({ viewport: { width, height: width > 500 ? 900 : 844 } })
  const page = await ctx.newPage()
  for (const route of ROUTES) {
    await page.goto(base + route, { waitUntil: 'networkidle' })
    const h = await page.evaluate(() => document.documentElement.scrollHeight)
    for (let y = 0; y < h; y += 400) { await page.mouse.wheel(0, 400); await page.waitForTimeout(60) }
    await page.waitForTimeout(1400)
    const stuck = await page.evaluate(() => [...document.querySelectorAll('[data-rv="0"],[data-rv-item="0"]')].map((e) => e.tagName + '.' + (e.className || '').toString().slice(0, 40)))
    const hiddenNow = await page.evaluate(() => [...document.querySelectorAll('[data-rv]')].filter((e) => getComputedStyle(e).opacity !== '1').length)
    if (stuck.length || hiddenNow) { failed++; console.log(`✗ ${route} @${width}: ${stuck.length} never revealed, ${hiddenNow} not opaque`, stuck.slice(0, 3)) }
    else console.log(`✓ ${route} @${width}`)
    if (out && width === 1440) await page.screenshot({ path: `${out}/${route.replace(/\//g, '_') || 'home'}.png`, fullPage: true })
  }
  await ctx.close()
}
await browser.close()
process.exit(failed ? 1 : 0)
