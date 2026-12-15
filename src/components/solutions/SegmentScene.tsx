'use client'

import type { CSSProperties, ReactNode } from 'react'
import { useLoopStep } from '@/components/motion/useLoopStep'
import type { SegmentKey } from '@/lib/site'
import s from './SegmentScene.module.css'

/**
 * One animated hero scene per business model, each showing that segment's own
 * failure pattern and the rule that catches it (cause and effect, brief §4.7).
 * Built on useLoopStep: the server render, no-JS and reduced motion show the
 * finished scene; the loop pauses off-screen and when the tab is hidden.
 * All figures are illustrative.
 */

type On = (k: number) => '' | undefined

interface SceneDef {
  title: string
  rule: string
  /** Screen-reader description of the whole sequence. */
  alt: string
  last: number
  wait: (step: number) => number
  draw: (on: On, step: number) => ReactNode
}

const MONO = { fontFamily: 'var(--fg-font-mono)' }
const SANS = { fontFamily: 'var(--fg-font-sans)' }

const TONE = {
  clear: { bg: '#E2F2EA', fg: '#0A6E4D', dot: '#0E9F6E' },
  flagged: { bg: '#F5EEDB', fg: '#7E5F18', dot: '#B48A2E' },
  held: { bg: '#FBEEE7', fg: '#9A3A22', dot: '#D9632F' },
  blocked: { bg: '#F4E1E1', fg: '#9B2C2C', dot: '#B83A3A' },
}

/** A decision pill drawn in SVG, stamped in when `on`. */
function Pill({ x, y, tone, label, on }: { x: number; y: number; tone: keyof typeof TONE; label: string; on: '' | undefined }) {
  const t = TONE[tone]
  const w = label.length * 8.4 + 34
  return (
    <g className={s.stamp} data-on={on} style={{ transformOrigin: `${x + w / 2}px ${y + 13}px` } as CSSProperties}>
      <rect x={x} y={y} width={w} height={26} rx={13} fill={t.bg} />
      <circle cx={x + 15} cy={y + 13} r={4} fill={t.dot} />
      <text x={x + 26} y={y + 17.5} fontSize={12.5} fontWeight={600} fill={t.fg} style={MONO}>{label}</text>
    </g>
  )
}

const flat = (n: number) => (step: number) => (step === 0 ? 450 : step === n ? 3400 : 700)

const SCENES: Record<SegmentKey, SceneDef> = {
  /* ── Digital wallets: bursts under a static limit on a fresh account ───────── */
  'digital-wallets': {
    title: 'Five transfers, each under the limit',
    rule: 'New account, burst in 24 hours',
    alt: 'A wallet opened two hours ago receives five transfers of ₦49,500. Each one is under the per-transfer limit, but the 24-hour total crosses the pattern threshold, so the next payment is held for review.',
    last: 7,
    wait: flat(7),
    draw: (on, step) => {
      const n = Math.min(step, 5)
      return (
        <>
          {/* Phone */}
          <rect x="22" y="26" width="132" height="262" rx="20" fill="#0A1F44" />
          <rect x="30" y="46" width="116" height="226" rx="8" fill="#F9FBF7" />
          <text x="40" y="68" fontSize="11" fill="#4A5B7A" style={MONO}>NEW WALLET</text>
          <text x="40" y="84" fontSize="11.5" fill="#0A1F44" style={SANS}>Opened 2 h ago</text>
          {[0, 1, 2, 3, 4].map((k) => (
            <g key={k} className={s.rise} data-on={on(k + 1)}>
              <rect x="38" y={98 + k * 33} width="100" height="26" rx="4" fill="#FFFFFF" stroke="#D5DED4" />
              <text x="46" y={115 + k * 33} fontSize="11" fill="#0A1F44" style={MONO}>+ ₦49,500</text>
            </g>
          ))}
          {/* Per-transfer bars under a dashed limit */}
          <line x1="182" y1="140" x2="346" y2="140" stroke="#0A1F44" strokeDasharray="5 5" strokeWidth="1.5" />
          <text x="182" y="130" fontSize="10.5" fill="#4A5B7A" style={MONO}>LIMIT PER TRANSFER</text>
          {[0, 1, 2, 3, 4].map((k) => (
            <rect key={k} className={s.grow} data-on={on(k + 1)} x={188 + k * 32} y="176" width="20" height="94" fill="#45D9A4" />
          ))}
          <line x1="180" y1="270" x2="460" y2="270" stroke="#0A1F44" strokeWidth="2" />
          {/* 24 h total */}
          <line x1="356" y1="118" x2="460" y2="118" stroke="#D9632F" strokeDasharray="5 5" strokeWidth="1.5" />
          <text x="378" y="112" textAnchor="end" fontSize="10.5" fill="#9A3A22" style={MONO}>PATTERN</text>
          <rect
            className={`${s.bar} ${n >= 4 ? s.barHot : ''}`}
            x="384" y="70" width="52" height="200"
            style={{ transform: `scaleY(${n / 5})` }}
          />
          <text x="374" y="290" fontSize="10.5" fill="#4A5B7A" style={MONO}>24 H TOTAL</text>
          <Pill x={190} y={40} tone="held" label="Held for review" on={on(6)} />
        </>
      )
    },
  },

  /* ── Fintechs and digital banks: one customer across products ───────────────── */
  fintechs: {
    title: 'One customer, four products, one risk state',
    rule: 'Blocked customer, hard stop',
    alt: 'One customer holds savings, transfers, cards and loans. Signals from each product feed a single risk state that rises from low to high; once the customer is blocked, every product stops at once.',
    last: 6,
    wait: flat(6),
    draw: (on, step) => {
      const nodes = [
        { x: 92, y: 66, label: 'Savings' },
        { x: 388, y: 66, label: 'Transfers' },
        { x: 92, y: 254, label: 'Cards' },
        { x: 388, y: 254, label: 'Loans' },
      ]
      const fill = Math.min(step, 4) / 4
      const blocked = step >= 5
      const risk = step >= 4 ? 'HIGH' : step >= 2 ? 'MEDIUM' : 'LOW'
      return (
        <>
          {nodes.map((p, k) => (
            <g key={p.label}>
              <line x1={p.x} y1={p.y} x2="240" y2="160" stroke="#D5DED4" strokeWidth="2" />
              <line
                className={s.trace} data-on={on(k + 1)} pathLength={1}
                x1={p.x} y1={p.y} x2="240" y2="160"
                stroke={blocked ? '#B83A3A' : '#0E9F6E'} strokeWidth="3"
              />
              <rect x={p.x - 58} y={p.y - 20} width="116" height="40" rx="6" fill={blocked ? '#F4E1E1' : '#FFFFFF'} stroke={blocked ? '#B83A3A' : '#0A1F44'} strokeWidth="1.5" className={s.tint} />
              <text x={p.x} y={p.y + 5} textAnchor="middle" fontSize="13" fontWeight={600} fill={blocked ? '#9B2C2C' : '#0A1F44'} style={SANS}>
                {blocked ? 'Blocked' : p.label}
              </text>
            </g>
          ))}
          <circle cx="240" cy="160" r="50" fill="#F9FBF7" stroke="#D5DED4" strokeWidth="8" />
          <circle
            className={s.ring} cx="240" cy="160" r="50" fill="none" pathLength={1}
            stroke={step >= 4 ? '#D9632F' : '#0E9F6E'} strokeWidth="8"
            style={{ strokeDashoffset: 1 - fill, transform: 'rotate(-90deg)', transformOrigin: '240px 160px' }}
          />
          <text x="240" y="158" textAnchor="middle" fontSize="22" fontWeight={600} fill="#0A1F44" style={{ fontFamily: 'var(--fg-font-serif)' }}>TB</text>
          <text x="240" y="178" textAnchor="middle" fontSize="10" fill={step >= 4 ? '#9A3A22' : '#4A5B7A'} style={MONO}>RISK {risk}</text>
          <Pill x={170} y={290} tone="blocked" label="Blocked" on={on(5)} />
        </>
      )
    },
  },

  /* ── PSPs: one sub-merchant cycling refunds inside a normal-looking portfolio ─ */
  'payment-service-providers': {
    title: 'The portfolio looks normal. One merchant does not.',
    rule: 'Refund cycling',
    alt: 'An aggregator portfolio of twelve sub-merchants. Total volume looks flat and normal, but one sub-merchant is pairing charges with refunds. Measured per merchant, the pattern shows and the merchant is flagged.',
    last: 6,
    wait: flat(6),
    draw: (on, step) => {
      const hot = { r: 1, c: 2 }
      const zig = 'M330 238 L350 206 L370 238 L390 206 L410 238 L430 206 L450 238'
      return (
        <>
          <rect x="20" y="40" width="276" height="232" rx="6" fill="#FFFFFF" stroke="#0A1F44" strokeWidth="1.5" />
          <text x="34" y="62" fontSize="10.5" fill="#4A5B7A" style={MONO}>AGGREGATOR · 12 SUB-MERCHANTS</text>
          {Array.from({ length: 12 }, (_, i) => {
            const r = Math.floor(i / 4), c = i % 4
            const isHot = r === hot.r && c === hot.c
            const x = 34 + c * 64, y = 76 + r * 62
            return (
              <g key={i}>
                <rect x={x} y={y} width="54" height="52" rx="4" fill={isHot && step >= 5 ? '#F5EEDB' : '#EEF3EC'} stroke={isHot && step >= 5 ? '#B48A2E' : 'transparent'} strokeWidth="2.5" className={s.tint} />
                {!isHot && <circle cx={x + 27} cy={y + 26} r="5" fill="#0E9F6E" className={s.twinkle} style={{ animationDelay: `${(i * 370) % 2400}ms` } as CSSProperties} />}
                {isHot && (
                  <>
                    <text x={x + 27} y={y + 24} textAnchor="middle" fontSize="13" fontWeight={700} fill="#0A6E4D" className={s.fade} data-on={step % 2 === 1 ? '' : undefined} style={MONO}>+₦</text>
                    <text x={x + 27} y={y + 42} textAnchor="middle" fontSize="13" fontWeight={700} fill="#9B2C2C" className={s.fade} data-on={step > 0 && step % 2 === 0 ? '' : undefined} style={MONO}>−₦</text>
                  </>
                )}
              </g>
            )
          })}
          {/* Portfolio: flat */}
          <text x="320" y="66" fontSize="10.5" fill="#4A5B7A" style={MONO}>PORTFOLIO VOLUME</text>
          <path d="M330 120 C350 112 370 124 390 116 S430 122 450 116" fill="none" stroke="#4A5B7A" strokeWidth="2.5" />
          <text x="320" y="146" fontSize="11.5" fill="#4A5B7A" style={SANS}>Looks normal</text>
          {/* Per merchant: zigzag */}
          <text x="320" y="186" fontSize="10.5" fill="#4A5B7A" style={MONO}>THIS MERCHANT</text>
          <path d={zig} fill="none" stroke="#EEF3EC" strokeWidth="2.5" />
          <path className={s.trace} data-on={on(1)} pathLength={1} d={zig} fill="none" stroke="#B48A2E" strokeWidth="2.5"
            style={{ strokeDashoffset: 1 - Math.min(step, 4) / 4 } as CSSProperties} />
          <text x="320" y="262" fontSize="11.5" fill="#7E5F18" style={SANS} className={s.fade} data-on={on(4)}>Charge, refund, repeat</text>
          <Pill x={320} y={30} tone="flagged" label="Flagged" on={on(5)} />
        </>
      )
    },
  },

  /* ── Remittance: both legs screened, then a split payout sharing one device ─── */
  'remittance-companies': {
    title: 'Both legs screened. Then the payout splits.',
    rule: 'Linked beneficiaries',
    alt: 'A cross-border transfer: the sender and the recipient are screened at the same time. The payout then splits across three beneficiaries who turn out to share one device, so the payout is held for review.',
    last: 6,
    wait: flat(6),
    draw: (on, step) => {
      const bens = [78, 160, 242]
      const coin = step >= 1 ? { x: 236, y: 160 } : { x: 64, y: 160 }
      return (
        <>
          {/* Corridor */}
          <path d="M64 160 Q150 60 236 160" fill="none" stroke="#D5DED4" strokeWidth="2.5" strokeDasharray="6 6" />
          <circle cx="64" cy="160" r="30" fill="#0A1F44" />
          <text x="64" y="165" textAnchor="middle" fontSize="11" fill="#EEF3EC" style={MONO}>SEND</text>
          <circle cx="236" cy="160" r="30" fill="#0A1F44" />
          <text x="236" y="165" textAnchor="middle" fontSize="11" fill="#EEF3EC" style={MONO}>PAY</text>
          <text x="150" y="232" textAnchor="middle" fontSize="10.5" fill="#4A5B7A" style={MONO}>CORRIDOR · OTHER COUNTRY → NG</text>
          {/* Dual screening */}
          {[64, 236].map((x) => (
            <g key={x} className={s.pop} data-on={on(2)} style={{ transformOrigin: `${x + 24}px 124px` } as CSSProperties}>
              <circle cx={x + 24} cy="126" r="12" fill="#E2F2EA" stroke="#0E9F6E" strokeWidth="2" />
              <path d={`M${x + 18} 126 l4 4 l8 -8`} fill="none" stroke="#0A6E4D" strokeWidth="2.5" />
            </g>
          ))}
          <text x="150" y="44" textAnchor="middle" fontSize="10.5" fill="#0A6E4D" style={MONO} className={s.fade} data-on={on(2)}>SENDER AND RECIPIENT SCREENED</text>
          <circle className={s.coin} cx="0" cy="0" r="9" fill="#45D9A4" stroke="#0A6E4D" strokeWidth="2" style={{ transform: `translate(${coin.x}px, ${coin.y}px)` }} />
          {/* Split payout */}
          {bens.map((y, k) => (
            <g key={y}>
              <path className={s.trace} data-on={on(3)} pathLength={1} d={`M266 160 C310 160 310 ${y} 352 ${y}`} fill="none" stroke="#0E9F6E" strokeWidth="2.5" />
              <g className={s.fade} data-on={on(3)}>
                <rect x="352" y={y - 18} width="64" height="36" rx="4" fill="#FFFFFF" stroke="#0A1F44" strokeWidth="1.5" />
                <text x="384" y={y + 4} textAnchor="middle" fontSize="11" fill="#0A1F44" style={MONO}>BEN {k + 1}</text>
              </g>
              <path className={s.trace} data-on={on(4)} pathLength={1} d={`M416 ${y} C440 ${y} 440 160 452 160`} fill="none" stroke="#D9632F" strokeWidth="2" strokeDasharray="0" />
            </g>
          ))}
          <g className={s.pop} data-on={on(4)} style={{ transformOrigin: '462px 160px' } as CSSProperties}>
            <rect x="450" y="146" width="22" height="30" rx="4" fill="#FBEEE7" stroke="#D9632F" strokeWidth="2" />
            <circle cx="461" cy="170" r="2" fill="#D9632F" />
          </g>
          <text x="462" y="200" textAnchor="end" fontSize="10.5" fill="#9A3A22" style={MONO} className={s.fade} data-on={on(4)}>ONE DEVICE</text>
          <Pill x={300} y={282} tone="held" label="Held for review" on={on(5)} />
        </>
      )
    },
  },

  /* ── Banks and MFBs: the case file written at decision time, not rebuilt ───── */
  banks: {
    title: 'The case file writes itself, as it happens',
    rule: 'Evidence written once, never edited',
    alt: 'A large cash deposit is decided in real time. Instead of rebuilding the story later in spreadsheets, each page of the case file is written at the moment it happens: the decision, the rule and its version, the review, and the currency transaction report.',
    last: 6,
    wait: flat(6),
    draw: (on) => {
      const pages = [
        { t: '14:02:11', k: 'Decision', v: 'Held' },
        { t: '14:02:11', k: 'Rule', v: 'CTR v9' },
        { t: '14:20:47', k: 'Review', v: 'Analyst AO' },
        { t: '14:21:03', k: 'Report', v: 'CTR queued' },
      ]
      return (
        <>
          {/* The old way */}
          <g className={s.dim} data-on={on(1)}>
            {Array.from({ length: 6 }, (_, r) => Array.from({ length: 4 }, (_, c) => (
              <rect key={`${r}-${c}`} x={22 + c * 40} y={70 + r * 26} width="38" height="24" fill="#FFFFFF" stroke="#D5DED4" />
            )))}
            <text x="22" y="58" fontSize="10.5" fill="#4A5B7A" style={MONO}>SPREADSHEET, NEXT WEEK</text>
          </g>
          <line x1="22" y1="140" x2="180" y2="140" stroke="#B83A3A" strokeWidth="2.5" className={s.trace} data-on={on(1)} pathLength={1} />
          <text x="22" y="252" fontSize="12" fill="#0A1F44" style={SANS}>Cash deposit · ₦12,400,000</text>
          <text x="22" y="270" fontSize="10.5" fill="#4A5B7A" style={MONO}>DECIDED IN REAL TIME</text>
          {/* Case file */}
          <path d="M228 66 h70 l12 14 h152 v206 h-234 z" fill="#0A1F44" />
          <text x="242" y="102" fontSize="10.5" fill="#A9B8D3" style={MONO}>CASE FILE · APPEND-ONLY</text>
          {pages.map((p, k) => (
            <g key={p.k} className={s.rise} data-on={on(k + 1)}>
              <rect x="242" y={114 + k * 40} width="206" height="34" rx="3" fill="#F9FBF7" />
              <text x="252" y={135 + k * 40} fontSize="10" fill="#4A5B7A" style={MONO}>{p.t}</text>
              <text x="310" y={135 + k * 40} fontSize="12" fontWeight={600} fill="#0A1F44" style={SANS}>{p.k}</text>
              <text x="440" y={135 + k * 40} textAnchor="end" fontSize="10" fill="#0A6E4D" style={MONO}>{p.v}</text>
            </g>
          ))}
          <g className={s.stamp} data-on={on(5)} style={{ transformOrigin: '345px 28px' } as CSSProperties}>
            <rect x="258" y="16" width="174" height="26" rx="3" fill="#FFFFFF" stroke="#0A6E4D" strokeWidth="2" transform="rotate(-3 345 29)" />
            <text x="345" y="33" textAnchor="middle" fontSize="11" fontWeight={600} fill="#0A6E4D" style={MONO} transform="rotate(-3 345 29)">WRITTEN AT DECISION TIME</text>
          </g>
        </>
      )
    },
  },

  /* ── Crypto: deposit, convert, withdraw in minutes, to a wallet on a risk list ─ */
  'crypto-businesses': {
    title: 'In and out in minutes, towards a risky wallet',
    rule: 'Counterparty on a risk list',
    alt: 'Naira is deposited, converted to a digital asset and sent towards an external wallet within minutes. The destination wallet is on a risk list, so the withdrawal is blocked before it leaves.',
    last: 6,
    wait: flat(6),
    draw: (on, step) => {
      const coinX = step >= 3 ? 318 : step >= 2 ? 240 : 70
      const token = step >= 2
      const mins = ['0 min', '1 min', '3 min', '4 min'][Math.min(step, 3)]
      return (
        <>
          {/* Timer */}
          <circle cx="240" cy="66" r="34" fill="#F9FBF7" stroke="#D5DED4" strokeWidth="6" />
          <circle className={s.ring} cx="240" cy="66" r="34" fill="none" stroke="#D9632F" strokeWidth="6" pathLength={1}
            style={{ strokeDashoffset: 1 - Math.min(step, 3) / 4, transform: 'rotate(-90deg)', transformOrigin: '240px 66px' }} />
          <text x="240" y="71" textAnchor="middle" fontSize="13" fontWeight={700} fill="#0A1F44" style={MONO}>{mins}</text>
          {/* Rail */}
          <line x1="70" y1="196" x2="410" y2="196" stroke="#D5DED4" strokeWidth="3" />
          {[{ x: 70, t: 'DEPOSIT ₦' }, { x: 240, t: 'CONVERT' }, { x: 410, t: 'WITHDRAW' }].map((n) => (
            <g key={n.t}>
              <circle cx={n.x} cy="196" r="26" fill="#0A1F44" />
              <text x={n.x} y="246" textAnchor="middle" fontSize="10.5" fill="#4A5B7A" style={MONO}>{n.t}</text>
            </g>
          ))}
          <text x="410" y="264" textAnchor="middle" fontSize="10.5" fill="#0A1F44" style={MONO}>0x9f…c1</text>
          <g className={s.fade} data-on={on(4)}>
            <rect x="352" y="274" width="116" height="22" rx="3" fill="#F4E1E1" />
            <text x="410" y="289" textAnchor="middle" fontSize="10" fontWeight={600} fill="#9B2C2C" style={MONO}>ON A RISK LIST</text>
          </g>
          {/* Coin, naira then token */}
          <g className={s.coin} style={{ transform: `translate(${coinX}px, 196px)` }}>
            {token
              ? <polygon points="0,-13 11,-6.5 11,6.5 0,13 -11,6.5 -11,-6.5" fill="#45D9A4" stroke="#0A6E4D" strokeWidth="2" />
              : <circle r="12" fill="#45D9A4" stroke="#0A6E4D" strokeWidth="2" />}
            <text y="4.5" textAnchor="middle" fontSize="11" fontWeight={700} fill="#0A1F44" style={MONO}>{token ? '◆' : '₦'}</text>
          </g>
          {/* Barrier */}
          <rect className={s.drop} data-on={on(4)} x="348" y="160" width="8" height="72" fill="#B83A3A" />
          <Pill x={60} y={128} tone="blocked" label="Blocked" on={on(5)} />
        </>
      )
    },
  },
}

export default function SegmentScene({ segment }: { segment: SegmentKey }) {
  const def = SCENES[segment]
  const [ref, step] = useLoopStep<HTMLDivElement>(def.last, def.wait)
  const on: On = (k) => (step >= k ? '' : undefined)
  return (
    <figure className={s.wrap}>
      <p className="fg-visually-hidden">{def.alt}</p>
      <div ref={ref} className={s.card} aria-hidden="true">
        <div className={s.head}>
          <span>{def.title}</span>
        </div>
        <svg viewBox="0 0 480 310" className={s.svg}>{def.draw(on, step)}</svg>
      </div>
      <figcaption className={s.caption}>
        <span className={s.rule}>{def.rule}</span>
        <span>Illustrative data</span>
      </figcaption>
    </figure>
  )
}
