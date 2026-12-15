import { ImageResponse } from 'next/og'
import { ogFonts } from '@/components/blog/ogFonts'
import { daysUntil } from '@/components/ui/DaysLeft'
import { BASELINE } from '@/lib/site'

export const OG_SIZE = { width: 1200, height: 630 }

/**
 * Share image in the campaign style: navy, Lora headline with one italic
 * emerald phrase, the live days figure. `title` is split around `em`.
 */
export async function brandOg({ kicker, title, em, sub }: { kicker: string; title: string; em?: string; sub?: string }) {
  const fonts = await ogFonts()
  const days = daysUntil(BASELINE.othersDeadline)
  // Word by word so wrapping is natural; words inside `em` are italic emerald.
  const emWords = new Set((em ?? '').split(/\s+/).filter(Boolean))
  const words = title.split(/\s+/).map((w) => ({ w, em: emWords.has(w.replace(/[.,!?:;]+$/, '')) }))
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#0A1F44', padding: '64px 64px 56px', fontFamily: 'Inter' }}>
        <div style={{ display: 'flex', flexDirection: 'column', width: 690 }}>
          <div style={{ display: 'flex', fontFamily: 'Lora', fontStyle: 'italic', fontWeight: 500, fontSize: 28, color: '#EEF3EC', paddingBottom: 22, borderBottom: '2px solid rgba(238,243,236,0.2)' }}>{kicker}</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', marginTop: 56, fontFamily: 'Lora', fontWeight: 600, fontSize: 62, lineHeight: 1.06, letterSpacing: '-0.02em', color: '#EEF3EC', columnGap: 16 }}>
            {words.map(({ w, em: isEm }, k) => {
              const m = w.match(/^(.*?)([.,!?:;]*)$/) ?? [w, w, '']
              return isEm ? (
                <span key={k} style={{ display: 'flex' }}>
                  <span style={{ fontStyle: 'italic', fontWeight: 500, color: '#45D9A4' }}>{m[1]}</span>
                  <span>{m[2]}</span>
                </span>
              ) : (
                <span key={k}>{w}</span>
              )
            })}
          </div>
          {sub && <div style={{ display: 'flex', marginTop: 24, fontSize: 25, color: '#A9B8D3', fontWeight: 500 }}>{sub}</div>}
          <div style={{ display: 'flex', alignItems: 'center', marginTop: 'auto', gap: 14 }}>
            <svg width="40" height="40" viewBox="0 0 96 96"><rect x="14" y="10" width="13" height="76" fill="#EEF3EC" /><rect x="14" y="10" width="54" height="13" fill="#EEF3EC" /><path d="M35 57L48 70L76 39" fill="none" stroke="#489D72" strokeWidth="13" /></svg>
            <span style={{ fontWeight: 800, fontSize: 36, letterSpacing: '-0.03em', color: '#EEF3EC' }}>Fintegrity</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', marginLeft: 'auto', width: 380 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <span style={{ fontWeight: 800, fontSize: 150, lineHeight: 0.85, letterSpacing: '-0.05em', color: '#EEF3EC' }}>{days}</span>
            <span style={{ fontFamily: 'Lora', fontStyle: 'italic', fontWeight: 500, fontSize: 40, color: '#45D9A4', marginLeft: 10 }}>days</span>
          </div>
          <div style={{ display: 'flex', height: 6, background: '#0E9F6E', marginTop: 22, marginRight: -64 }} />
          <div style={{ display: 'flex', marginTop: 16, fontSize: 22, fontWeight: 600, color: '#A9B8D3' }}>to 10 March 2028</div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts },
  )
}
