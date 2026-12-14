import { ImageResponse } from 'next/og'
import { notFound } from 'next/navigation'
import { getBlogPost } from '@/lib/blog'
import { getAllSlugs } from '@/lib/blog-posts'
import { getMdxPost } from '@/lib/mdx'
import { BASELINE } from '@/lib/site'
import { episodeLabel } from '@/lib/blog-series'
import { daysUntil, formatDate } from '@/components/ui/DaysLeft'
import { ogFonts } from '@/components/blog/ogFonts'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Fintegrity blog'
// The cover carries the live day count.
export const revalidate = 3600
export const dynamicParams = false

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

const NAVY = '#0A1F44'
const PAPER = '#EEF3EC'
const MIST = '#A9B8D3'
const SLATE = '#4A5B7A'

function Logo({ ink }: { ink: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
      <svg width="35" height="38" viewBox="0 0 32 35">
        <path d="M0 0H25.5V6H6V35H0Z" fill={ink} />
        <path d="M10.5 23L16.2 28.7L28.5 15" fill="none" stroke="#489D72" strokeWidth="5.5" strokeLinejoin="miter" />
      </svg>
      <span style={{ fontFamily: 'Inter', fontSize: 31, fontWeight: 600, letterSpacing: '-0.025em', color: ink }}>Fintegrity</span>
    </div>
  )
}

function Title({ title, emphasis, accent, fontSize }: { title: string; emphasis?: string; accent: string; fontSize: number }) {
  // Satori lays words out as flex items: build each word from plain and emphasised pieces
  // so punctuation stays attached to the italic phrase.
  const start = emphasis ? title.indexOf(emphasis) : -1
  const end = start === -1 || !emphasis ? -1 : start + emphasis.length
  const words: { text: string; em: boolean }[][] = []
  let pos = 0
  for (const w of title.split(' ')) {
    const pieces: { text: string; em: boolean }[] = []
    for (let k = 0; k < w.length; k++) {
      const em = pos + k >= start && pos + k < end
      const last = pieces[pieces.length - 1]
      if (last && last.em === em) last.text += w[k]
      else pieces.push({ text: w[k], em })
    }
    words.push(pieces)
    pos += w.length + 1
  }
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', fontFamily: 'Lora', fontWeight: 600, fontSize, lineHeight: 1.06, letterSpacing: '-0.022em' }}>
      {words.map((pieces, n) => (
        <div key={n} style={{ display: 'flex', marginRight: '0.24em' }}>
          {pieces.map((p, m) => (
            <span key={m} style={p.em ? { fontStyle: 'italic', fontWeight: 500, color: accent } : {}}>
              {p.text}
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const mdx = getMdxPost(slug)
  const legacy = mdx ? undefined : getBlogPost(slug)
  // Posts held back by the publishing gate get no share image either.
  if (!mdx && !legacy) notFound()
  const title = mdx?.title ?? legacy?.title ?? 'Fintegrity blog'
  const navy = !mdx || mdx.tone === 'navy'
  const bg = navy ? NAVY : PAPER
  const ink = navy ? PAPER : NAVY
  const sub = navy ? MIST : SLATE
  const accent = navy ? '#45D9A4' : '#0A7A55'
  const days = daysUntil(BASELINE.othersDeadline)
  const kicker = mdx?.episode ? `Baseline Ready, ${episodeLabel(mdx.episode)}` : `Fintegrity blog · ${legacy?.category ?? mdx?.category ?? ''}`
  const fontSize = title.length > 80 ? 44 : title.length > 60 ? 50 : 56

  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: 'flex', padding: '56px 64px', background: bg, color: ink, fontFamily: 'Inter' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: mdx?.episode ? 640 : 1072 }}>
          <div style={{ display: 'flex', fontFamily: 'Lora', fontStyle: 'italic', fontWeight: 500, fontSize: 26, paddingBottom: 16, borderBottom: `2px solid ${navy ? 'rgba(238,243,236,0.2)' : 'rgba(10,31,68,0.18)'}` }}>
            {kicker}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <Title title={title} emphasis={mdx?.emphasis} accent={accent} fontSize={fontSize} />
            {mdx?.question && (
              <div style={{ display: 'flex', marginTop: 18, fontSize: 24, fontWeight: 500, lineHeight: 1.4, color: sub }}>{mdx.question}</div>
            )}
          </div>
          <Logo ink={ink} />
        </div>
        {mdx?.episode ? (
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', marginLeft: 56, flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, marginRight: -64 }}>
              <span style={{ fontSize: days > 999 ? 140 : 184, fontWeight: 800, letterSpacing: '-0.065em', lineHeight: 0.74 }}>{days}</span>
              <span style={{ fontFamily: 'Lora', fontStyle: 'italic', fontWeight: 500, fontSize: 36, color: accent, paddingBottom: 6 }}>days</span>
            </div>
            <div style={{ display: 'flex', height: 6, background: '#0E9F6E', margin: '18px -64px 0 0' }} />
            <div style={{ display: 'flex', fontSize: 19, fontWeight: 600, color: sub, marginTop: 16 }}>to {formatDate(BASELINE.othersDeadline)}</div>
          </div>
        ) : null}
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  )
}
