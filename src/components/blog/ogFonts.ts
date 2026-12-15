import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

/**
 * Lora and Inter for next/og (Satori needs TTF, OTF or WOFF, not WOFF2).
 * The files and their OFL licences are in ./og-fonts, downloaded once from
 * fonts.gstatic.com. next.config.ts lists this folder (and content/blog) in
 * outputFileTracingIncludes so the OG image route can re-render on Vercel.
 */
export async function ogFonts() {
  const dir = join(process.cwd(), 'src', 'components', 'blog', 'og-fonts')
  const [lora600, loraItalic, inter500, inter600, inter800] = await Promise.all([
    readFile(join(dir, 'Lora-600.ttf')),
    readFile(join(dir, 'Lora-500-italic.ttf')),
    readFile(join(dir, 'Inter-500.ttf')),
    readFile(join(dir, 'Inter-600.ttf')),
    readFile(join(dir, 'Inter-800.ttf')),
  ])
  return [
    { name: 'Lora', data: lora600, weight: 600 as const, style: 'normal' as const },
    { name: 'Lora', data: loraItalic, weight: 500 as const, style: 'italic' as const },
    { name: 'Inter', data: inter500, weight: 500 as const, style: 'normal' as const },
    { name: 'Inter', data: inter600, weight: 600 as const, style: 'normal' as const },
    { name: 'Inter', data: inter800, weight: 800 as const, style: 'normal' as const },
  ]
}
