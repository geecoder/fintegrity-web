#!/usr/bin/env node
// Screenshots every route at 390, 768 and 1440 px and reports horizontal overflow.
// Usage: start the site (npm run build && npm start), then
//   node scripts/shots.mjs [label] [--base=http://localhost:3000] [--only=/,/blog]
// Saves to .shots/<label>/. Uses the installed Google Chrome, so no browser download.
import { mkdirSync } from 'node:fs'
import { chromium } from 'playwright'

const args = process.argv.slice(2)
const label = args.find((a) => !a.startsWith('--')) ?? 'latest'
const base = (args.find((a) => a.startsWith('--base='))?.slice(7) ?? 'http://localhost:3000').replace(/\/$/, '')
const only = args.find((a) => a.startsWith('--only='))?.slice(7).split(',')
const WIDTHS = [390, 768, 1440]
// Routes that are deliberately not in the sitemap but still need checking.
const EXTRA = ['/case-studies', '/partners', '/thank-you', '/baseline-ready', '/styleguide', '/demo', '/sandbox', '/not-a-page']

async function routes() {
  if (only) return only
  const xml = await (await fetch(`${base}/sitemap.xml`)).text()
  const found = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
  return [...new Set([...found, ...EXTRA])]
}

const out = `.shots/${label}`
mkdirSync(out, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome' })
const problems = []
for (const route of await routes()) {
  for (const width of WIDTHS) {
    const page = await browser.newPage({ viewport: { width, height: 900 } })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const res = await page.goto(base + route, { waitUntil: 'networkidle' }).catch(() => null)
    await page.waitForTimeout(300)
    const scrollW = await page.evaluate(() => document.documentElement.scrollWidth)
    if (scrollW > width) problems.push(`${route} @${width}: page is ${scrollW}px wide`)
    if (res && res.status() >= 400 && route !== '/not-a-page') problems.push(`${route}: HTTP ${res.status()}`)
    const name = (route === '/' ? 'home' : route.slice(1).replace(/\//g, '__')) + `-${width}.png`
    await page.screenshot({ path: `${out}/${name}`, fullPage: true })
    await page.close()
  }
  process.stdout.write('.')
}
await browser.close()
console.log(`\nSaved to ${out}/`)
if (problems.length) { console.log('Problems:'); problems.forEach((p) => console.log('  ' + p)) }
else console.log('No overflow or HTTP errors.')
