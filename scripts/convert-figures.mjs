#!/usr/bin/env node
// Converts the Baseline Ready boards in handoff/graphics/ into the web files the
// blog serves from public/blog/baseline-ready/.
//
//   In-article figures → <name>-1080.webp and <name>-2160.webp
//   Text-heavy figures (ported to HTML) also keep <name>.png as the fallback download
//   Episode cards      → cards/epNN.webp (1080 wide) and cards/epNN.png (original)
//
// Usage: node scripts/convert-figures.mjs
// Safe to re-run; it overwrites the outputs.
import { copyFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'

const SRC = 'handoff/graphics'
const OUT = 'public/blog/baseline-ready'
const CARDS = join(OUT, 'cards')

// source file (without .png) → served name
const FIGURES = {
  'infographic-four-dates': 'four-dates',
  'infographic-eight-requirements': 'eight-requirements',
  'infographic-full-history': 'full-history',
  'infographic-four-answers': 'four-answers',
  'product-verification': 'product-verification',
  'product-aml-screening': 'product-aml-screening',
  'product-transaction-monitoring': 'product-transaction-monitoring',
  'product-customer-lifecycle': 'product-customer-lifecycle',
}
// Ported to responsive HTML in src/components/blog/figures; the PNG stays as the fallback.
const KEEP_PNG = new Set(['four-dates', 'eight-requirements', 'full-history'])

mkdirSync(CARDS, { recursive: true })

for (const [src, name] of Object.entries(FIGURES)) {
  const input = join(SRC, `${src}.png`)
  for (const width of [1080, 2160]) {
    await sharp(input).resize({ width, withoutEnlargement: true }).webp({ quality: 84 }).toFile(join(OUT, `${name}-${width}.webp`))
  }
  if (KEEP_PNG.has(name)) copyFileSync(input, join(OUT, `${name}.png`))
  console.log(`figure  ${name}`)
}

for (let n = 1; n <= 10; n++) {
  const ep = `ep${String(n).padStart(2, '0')}`
  const input = join(SRC, `${ep}.png`)
  await sharp(input).resize({ width: 1080 }).webp({ quality: 86 }).toFile(join(CARDS, `${ep}.webp`))
  copyFileSync(input, join(CARDS, `${ep}.png`))
  console.log(`card    ${ep}`)
}
console.log(`Done. Files are in ${OUT}/`)
