#!/usr/bin/env node
// Prints the /baseline-ready/checklist route to public/downloads/baseline-ready-checklist.pdf.
// Usage: start the site (npm run build && npx next start -p 4403), then
//   node scripts/build-checklist-pdf.mjs [--base=http://localhost:4403] [--png=<path to a print-media screenshot>]
// Uses the installed Google Chrome, so no browser download. Commit the PDF it writes.
import { mkdirSync, statSync } from 'node:fs'
import { dirname } from 'node:path'
import { chromium } from 'playwright'

const args = process.argv.slice(2)
const base = (args.find((a) => a.startsWith('--base='))?.slice(7) ?? 'http://localhost:4403').replace(/\/$/, '')
const png = args.find((a) => a.startsWith('--png='))?.slice(6)
const out = 'public/downloads/baseline-ready-checklist.pdf'

const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 } })
  // Record a "reject non-essential" choice first so the cookie banner never prints into the PDF
  // and no analytics fire from this build step.
  await page.addInitScript(() => {
    localStorage.setItem('fintegrity_consent_v1', JSON.stringify({ analytics: 'denied', advertising: 'denied', savedAt: Date.now() }))
  })
  const res = await page.goto(`${base}/baseline-ready/checklist`, { waitUntil: 'networkidle' })
  if (!res || !res.ok()) throw new Error(`Checklist route answered ${res?.status() ?? 'nothing'}`)
  await page.emulateMedia({ media: 'print' })
  await page.evaluate(() => document.fonts.ready)
  if (png) await page.screenshot({ path: png, fullPage: true })
  mkdirSync(dirname(out), { recursive: true })
  await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true, margin: { top: '0', right: '0', bottom: '0', left: '0' } })
  // The sheet is one A4 page with overflow hidden; fail loudly if its content no longer fits.
  const overflow = await page.evaluate(() => {
    const el = document.querySelector('article')
    return el ? el.scrollHeight - el.clientHeight : 0
  })
  if (overflow > 1) throw new Error(`Checklist content is ${overflow}px taller than one A4 page; tighten the layout.`)
  console.log(`Wrote ${out} (${Math.round(statSync(out).size / 1024)} KB, one A4 page)`)
} finally {
  await browser.close()
}
