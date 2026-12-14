#!/usr/bin/env node
// Fails a production build while any {{CONFIRM: …}} placeholder remains in
// content that production would serve. Elsewhere it only reports them.
//
// A placeholder is any of:  {{CONFIRM: …}}   [CONFIRM: …]   <Confirm>…</Confirm>
// Blog articles that production hides (contentType: regulatory and
// reviewStatus other than approved) are skipped: they never build for production.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = process.cwd()
const DIRS = ['src', 'content']
const EXT = /\.(tsx?|mdx?|json)$/
const PATTERN = /\{\{CONFIRM|\[CONFIRM|<Confirm[\s>]/
// Files that define placeholders, or pages production never serves.
const SKIP_FILES = new Set(['src/components/ui/Confirm.tsx', 'src/app/(app)/(site)/styleguide/page.tsx'])

const production = process.env.VERCEL_ENV === 'production' || process.env.FG_STRICT_PLACEHOLDERS === '1'

function walk(dir, out = []) {
  let entries = []
  try { entries = readdirSync(dir) } catch { return out }
  for (const name of entries) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p, out)
    else if (EXT.test(name)) out.push(p)
  }
  return out
}

function hiddenInProduction(text) {
  const fm = text.match(/^---\n([\s\S]*?)\n---/)
  if (!fm) return false
  const regulatory = /^contentType:\s*regulatory\s*$/m.test(fm[1])
  const approved = /^reviewStatus:\s*approved\s*$/m.test(fm[1])
  return regulatory && !approved
}

const hits = []
for (const d of DIRS) {
  for (const file of walk(join(ROOT, d))) {
    const rel = relative(ROOT, file)
    if (SKIP_FILES.has(rel)) continue
    const text = readFileSync(file, 'utf8')
    if (!PATTERN.test(text)) continue
    const hidden = file.endsWith('.mdx') && hiddenInProduction(text)
    text.split('\n').forEach((line, i) => {
      if (PATTERN.test(line)) hits.push({ rel, line: i + 1, text: line.trim().slice(0, 140), hidden })
    })
  }
}

const live = hits.filter((h) => !h.hidden)
const held = hits.length - live.length
console.log(`Placeholders: ${live.length} in served content, ${held} in articles held back from production.`)
for (const h of live) console.log(`  ${h.rel}:${h.line}  ${h.text}`)

if (production && live.length > 0) {
  console.error('\nProduction build stopped: answer every {{CONFIRM}} above first.')
  process.exit(1)
}
