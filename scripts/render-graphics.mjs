#!/usr/bin/env node
// Re-renders the campaign boards from their HTML sources.
// Opens each handoff/graphics-src/*.dc.html at the size given in canvas.json,
// device scale 2, and saves a PNG. The design tool's support.js is not in the
// pack; requests for it are answered with an empty script and the board
// renders from its inline styles.
//
// Usage: node scripts/render-graphics.mjs [--out=.shots/graphics] [--only=BlogHeader,Info1]
// Uses the installed Google Chrome (channel: 'chrome'), so no browser download.
import { existsSync, mkdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'

const args = process.argv.slice(2)
const out = args.find((a) => a.startsWith('--out='))?.slice(6) ?? '.shots/graphics'
const only = args.find((a) => a.startsWith('--only='))?.slice(7).split(',')
const SRC = 'handoff/graphics-src'

const canvas = JSON.parse(readFileSync(join(SRC, 'canvas.json'), 'utf8'))
const boards = Object.entries(canvas.boards)
  .filter(([file]) => existsSync(join(SRC, file)))
  .filter(([file]) => !only || only.includes(file.replace(/\.dc\.html$/, '')))

mkdirSync(out, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome' })
let failed = 0
for (const [file, { w, h }] of boards) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 })
  await page.route('**/support.js', (route) => route.fulfill({ status: 200, contentType: 'text/javascript', body: '' }))
  try {
    await page.goto(pathToFileURL(resolve(SRC, file)).href, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    const name = file.replace(/\.dc\.html$/, '')
    await page.screenshot({ path: join(out, `${name}.png`), clip: { x: 0, y: 0, width: w, height: h } })
    process.stdout.write('.')
  } catch (err) {
    failed++
    console.error(`\n${file}: ${err instanceof Error ? err.message : err}`)
  }
  await page.close()
}
await browser.close()
console.log(`\n${boards.length - failed} boards saved to ${out}/`)
if (failed) process.exit(1)
